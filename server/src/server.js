import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json({ limit: "20kb" }));

const requiredEnvironment = ["JWT_SECRET", "ADMIN_EMAIL", "ADMIN_PASSWORD_HASH"];
const missingEnvironment = requiredEnvironment.filter((key) => !process.env[key]);
if (missingEnvironment.length) {
  throw new Error(`Missing required environment variables: ${missingEnvironment.join(", ")}`);
}

function asyncHandler(handler) {
  return (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);
}

function createRateLimiter({ windowMs, max, message }) {
  const attempts = new Map();

  return (req, res, next) => {
    const now = Date.now();
    const key = req.ip;
    const entry = attempts.get(key);
    const recentAttempts = entry && now - entry.startedAt < windowMs ? entry.count : 0;

    if (recentAttempts >= max) {
      res.set("Retry-After", String(Math.ceil((windowMs - (now - entry.startedAt)) / 1000)));
      return res.status(429).json({ message });
    }

    attempts.set(key, { count: recentAttempts + 1, startedAt: recentAttempts ? entry.startedAt : now });
    if (attempts.size > 10_000) {
      for (const [ip, attempt] of attempts) {
        if (now - attempt.startedAt >= windowMs) attempts.delete(ip);
      }
    }
    next();
  };
}

const contactRateLimit = createRateLimiter({
  windowMs: 60 * 60 * 1000,
  max: 10,
  message: "Too many messages from this address. Please try again later.",
});
const loginRateLimit = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: "Too many sign-in attempts. Please try again later.",
});

const inquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 254,
    },
    subject: { type: String, required: true, trim: true, maxlength: 200 },
    message: { type: String, required: true, trim: true, maxlength: 5000 },
    status: { type: String, enum: ["new", "read", "replied"], default: "new" },
  },
  { timestamps: true },
);
const Inquiry = mongoose.model("Inquiry", inquirySchema);

function requireAdmin(req, res, next) {
  const token = req.headers.authorization?.replace(/^Bearer\s+/i, "");
  try {
    const admin = jwt.verify(token, process.env.JWT_SECRET);
    if (
      !admin ||
      typeof admin === "string" ||
      admin.role !== "admin" ||
      admin.email !== process.env.ADMIN_EMAIL.toLowerCase()
    ) {
      throw new Error("Invalid admin token");
    }
    req.admin = admin;
    next();
  } catch {
    res.status(401).json({ message: "Admin authentication required." });
  }
}

app.get("/api/health", (_req, res) => {
  const connected = mongoose.connection.readyState === mongoose.ConnectionStates.connected;
  res.status(connected ? 200 : 503).json({ status: connected ? "ok" : "unavailable" });
});
app.post("/api/contact", contactRateLimit, asyncHandler(async (req, res) => {
    const { name, email, subject, message } = req.body || {};
    if (
      ![name, email, subject, message].every(
        (v) => typeof v === "string" && v.trim(),
      )
    )
      return res.status(400).json({ message: "Please complete every field." });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return res
        .status(400)
        .json({ message: "Please enter a valid email address." });
    const inquiry = await Inquiry.create({ name, email, subject, message });
    if (process.env.SMTP_HOST) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 587),
        secure: process.env.SMTP_SECURE === "true",
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      });
      try {
        await transporter.sendMail({
          from: process.env.MAIL_FROM || process.env.SMTP_USER,
          to: process.env.CONTACT_TO || "info@vibrantvisualsmedia.com",
          replyTo: email,
          subject: `Website contact: ${subject}`,
          text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
        });
      } catch (error) {
        console.error("Contact notification failed", error);
      }
    }
    res.status(201).json({ message: "Message received.", id: inquiry.id });
}));

app.post("/api/admin/login", loginRateLimit, asyncHandler(async (req, res) => {
  const { email, password } = req.body || {};
  const valid =
    email?.toLowerCase() === process.env.ADMIN_EMAIL?.toLowerCase() &&
    process.env.ADMIN_PASSWORD_HASH &&
    (await bcrypt.compare(password || "", process.env.ADMIN_PASSWORD_HASH));
  if (!valid)
    return res.status(401).json({ message: "Invalid email or password." });
  res.json({
    token: jwt.sign({ email: email.toLowerCase(), role: "admin" }, process.env.JWT_SECRET, { expiresIn: "8h" }),
  });
}));
app.get("/api/admin/inquiries", requireAdmin, asyncHandler(async (_req, res) => {
  const inquiries = await Inquiry.find().sort({ createdAt: -1 }).lean();
  res.json(inquiries);
}));
app.patch("/api/admin/inquiries/:id", requireAdmin, asyncHandler(async (req, res) => {
  const { status } = req.body;
  if (!["new", "read", "replied"].includes(status))
    return res.status(400).json({ message: "Invalid status." });
  if (!mongoose.isObjectIdOrHexString(req.params.id))
    return res.status(400).json({ message: "Invalid inquiry ID." });
  const inquiry = await Inquiry.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true },
  );
  if (!inquiry) return res.status(404).json({ message: "Inquiry not found." });
  res.json(inquiry);
}));

app.use((error, _req, res, _next) => {
  if (error.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Please provide valid JSON." });
  }
  if (error instanceof mongoose.Error.ValidationError || error instanceof mongoose.Error.CastError) {
    return res.status(400).json({ message: "Please provide valid inquiry details." });
  }
  console.error("Unhandled API error", error);
  res.status(500).json({ message: "The server could not complete your request. Please try again." });
});

const port = Number(process.env.PORT || 5000);
mongoose
  .connect(
    process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/vibrant_visuals",
  )
  .then(() => app.listen(port, () => console.log(`API listening on ${port}`)))
  .catch((error) => {
    console.error("MongoDB connection failed", error);
    process.exit(1);
  });
