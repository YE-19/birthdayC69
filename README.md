# 🎁 Birthday Gift Website — Digital Product (React + Vite)

A beautiful, shareable birthday gift website built with React, Vite, and TypeScript.
Each customer gets a personalized link like `yourdomain.com/gift/aya`.

---

## 🚀 Quick Start (Local)

```bash
npm install
npm run dev
# Open: http://localhost:5173/gift/aya
```

---

## 📁 Project Structure

```
birthday-gift/
├── index.html                  # HTML entry + Open Graph meta tags (og:image -> pic6.jpg)
├── vite.config.ts              # Vite config + @ alias + Vercel absolute OG URL transform
├── vercel.json                 # SPA rewrite rules for /gift/:id routes
├── public/
│   ├── audio/                  # Background song (/audio/song.mp3)
│   └── images/                 # Gallery photos (pic1.jpg - pic10.jpg, cover.jpg, etc.)
└── src/
    ├── main.tsx                # React entry point
    ├── App.tsx                 # React Router routes (/ and /gift/:id)
    ├── index.css               # All styles & animations
    ├── lib/
    │   └── giftData.ts         # ⭐ EDIT HERE — all customer data & message
    ├── pages/
    │   ├── GiftPage.tsx        # Dynamic gift route handler
    │   └── NotFound.tsx        # 404 page
    └── components/
        └── GiftClient.tsx      # Main interactive birthday gift experience
```
