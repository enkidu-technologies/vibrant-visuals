import { Mail, MapPin, Send } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/contact`, {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.message || "Unable to send your message.");
      setSubmitted(true);
      form.reset();
    } catch (err) { setError(err.message || "Unable to send your message. Please try again."); }
    finally { setLoading(false); }
  }

  return (
    <section className="px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">Contact</span>
        <div className="mt-5 grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-heading sm:text-5xl">
              Let&apos;s start a <span className="text-primary">conversation.</span>
            </h1>
            <p className="mt-6 max-w-md leading-8 text-body">
              Have a question, a publication idea or an opportunity to collaborate? We would be happy to hear from you.
            </p>

            <div className="mt-10 space-y-5">
              <a href="mailto:info@vibrantvisualsmedia.com" className="flex items-center gap-4 text-sm font-semibold text-heading">
                <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Mail size={20} />
                </span>
                info@vibrantvisualsmedia.com
              </a>
              <div className="flex items-center gap-4 text-sm font-semibold text-heading">
                <span className="flex size-11 items-center justify-center rounded-xl bg-secondary/15 text-secondary">
                  <MapPin size={20} />
                </span>
                India
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="rounded-[2rem] border border-border bg-white p-6 shadow-xl shadow-primary/5 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold text-heading">
                Name
                <input
                  required
                  name="name"
                  autoComplete="name"
                  maxLength="120"
                  className="h-12 rounded-xl border border-border bg-background px-4 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                  placeholder="Your name"
                />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-heading">
                Email
                <input
                  required
                  type="email"
                  name="email"
                  autoComplete="email"
                  maxLength="254"
                  className="h-12 rounded-xl border border-border bg-background px-4 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                  placeholder="you@example.com"
                />
              </label>
            </div>
            <label className="mt-5 grid gap-2 text-sm font-semibold text-heading">
              Subject
              <input
                required
                name="subject"
                maxLength="200"
                className="h-12 rounded-xl border border-border bg-background px-4 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                placeholder="How can we help?"
              />
            </label>
            <label className="mt-5 grid gap-2 text-sm font-semibold text-heading">
              Message
              <textarea
                required
                name="message"
                rows="6"
                maxLength="5000"
                className="resize-y rounded-xl border border-border bg-background px-4 py-3 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                placeholder="Tell us about your idea..."
              />
            </label>
            {submitted && (
              <p role="status" className="mt-5 rounded-xl bg-secondary/10 px-4 py-3 text-sm font-semibold text-heading">
                Thanks for your message. We’ll be in touch soon.
              </p>
            )}
            {error && <p role="alert" className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</p>}
            <button disabled={loading} aria-busy={loading} type="submit" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-4 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-primary/90 disabled:opacity-60">
              {loading ? "Sending…" : "Send Message"} <Send size={17} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
