# Compilation Board

A personal Twitter-profile-style website where you create **compilations** (themed collections of posts) and **posts**. Each compilation has its own custom color theme.

## ✨ Features

- 📂 **Compilations** — Grouped collections of posts, each with its own color theme
- 📝 **Posts** — Markdown-supported content with images
- 🎨 **Per-compilation theming** — Each compilation gets a custom color palette (light + dark mode)
- 🔒 **Password locking** — Lock any compilation or post with a password
- 📱 **QR codes** — Every post/compilation gets a QR code and share buttons
- 🌙 **Dark / Light mode** — Toggle persisted in localStorage
- 🛡️ **Admin panel** — Only you can sign in and manage content

---

## 🚀 Setup

### 1. Install Node.js

Download and install from [nodejs.org](https://nodejs.org) (LTS version recommended).

### 2. Install dependencies

```bash
cd compilation-board
npm install
```

### 3. Set up the database

```bash
npm run db:push
```

This creates the SQLite database at `prisma/dev.db`.

### 4. Seed with sample data (optional)

```bash
npm run db:seed
```

### 5. Configure your admin credentials

Edit `.env.local`:

```env
ADMIN_USERNAME=admin
ADMIN_PASSWORD=your-password-here
NEXTAUTH_SECRET=generate-a-random-secret-here
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

> **Generate a secret:** Run `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` in your terminal.

### 6. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your site.

Admin panel: [http://localhost:3000/admin/login](http://localhost:3000/admin/login)

---

## 📁 Project Structure

```
compilation-board/
├── app/
│   ├── page.tsx              # Public profile home (Compilations + Posts tabs)
│   ├── c/[slug]/page.tsx     # Compilation view (with custom theme)
│   ├── p/[slug]/page.tsx     # Post view (markdown, QR, share)
│   ├── admin/                # Admin panel (login, dashboard, CRUD)
│   └── api/                  # API routes
├── components/               # UI components
├── prisma/schema.prisma      # Database schema
├── lib/                      # Auth, DB, theme utilities
└── types/index.ts            # TypeScript types + theme presets
```

---

## 🎨 Compilation Themes

When creating or editing a compilation in the admin panel, you can:
- Pick from **preset themes** (Rose, Ocean, Forest, Midnight, Citrus, Sakura)
- **Customize** every color with a color picker
- Set **separate dark-mode colors** for each theme

When a viewer opens a compilation, the entire page switches to that compilation's color palette.

---

## 🔒 Password Locking

- Lock any compilation or post in the admin panel
- Viewers see a password modal before accessing locked content
- Unlocked status is remembered per-session (sessionStorage)
- Passwords are stored **hashed** (bcrypt) in the database

---

## 📲 Sharing

Each post and compilation includes:
- **Share on X/Twitter** — Opens a pre-filled tweet
- **Copy Link** — Copies the full URL to clipboard
- **QR Code** — Displays and lets you download a PNG QR code

---

## 🚢 Deployment (Vercel)

1. Push to GitHub
2. Import on [vercel.com](https://vercel.com)
3. Set environment variables in Vercel dashboard:
   - `NEXTAUTH_SECRET`
   - `NEXTAUTH_URL` (your deployed URL)
   - `ADMIN_USERNAME`
   - `ADMIN_PASSWORD`
   - `NEXT_PUBLIC_SITE_URL`
   - `DATABASE_URL` → Switch to [Turso](https://turso.tech) (free SQLite-compatible cloud DB) or Vercel Postgres

> **Note:** Vercel has an ephemeral filesystem, so uploaded images won't persist between deployments. For production, use a cloud storage service (Cloudinary, Vercel Blob, etc.).
