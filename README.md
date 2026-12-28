# vibrant-visuals
Official Website for Vibrant Visuals Media Private Limited



vibrant-visuals/
├── client/                 # React + Vite
│   ├── public/
│   │   └── images/
│   └── src/
│       ├── components/
│       │   ├── ui/
│       │   ├── layout/
│       │   └── shared/
│       ├── pages/
│       ├── sections/
│       ├── hooks/
│       ├── lib/
│       ├── services/
│       ├── routes/
│       └── App.jsx
│
├── server/                 # Express + Node
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   └── server.js
│
└── README.md

Indigo #45448D Primary
Green #62B744 Secondary
Yellow #FFCC00 Accent
Background	#F8F9FC
Surface	#FFFFFF
Heading	#20213B
Body text	#626579
Borders	#E8E9F1

## Contact API and admin dashboard

The client contact form posts to the Express API, which stores each inquiry in MongoDB and sends an email notification through SMTP/Nodemailer when configured. The admin dashboard is available at `/admin`; sign in with `ADMIN_EMAIL` and the password matching `ADMIN_PASSWORD_HASH`.

1. In `server/`, run `npm install` and copy `.env.example` to `.env`.
2. Set `MONGODB_URI`, a long random `JWT_SECRET`, admin email/password hash, and SMTP settings in `server/.env`. Generate a password hash with `node -e "console.log(require('bcryptjs').hashSync('your-password', 12))"`.
3. Run MongoDB, then start the API with `npm run dev` from `server/`.
4. Start the client with `npm run dev` from `client/`. Optionally set `VITE_API_URL` to the API origin (defaults to `http://localhost:5000`).

Routes: `POST /api/contact`, `POST /api/admin/login`, `GET /api/admin/inquiries`, and `PATCH /api/admin/inquiries/:id`. Configure SMTP to enable email notifications; submitted inquiries are saved even when SMTP is not configured.
