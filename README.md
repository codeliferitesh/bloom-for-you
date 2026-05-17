# 🌸 Bloom For You

A soft, dreamy emotional healing web app that blooms flowers just for you.

---

## ✨ Features

- Personalized greeting with your name
- Animated SVG flowers blooming on screen
- Floating petals particle effect
- Soft ambient chord music (Web Audio API, no external file needed)
- Mute/unmute toggle
- 22+ uplifting messages
- Custom glowing cursor
- Glassmorphism UI with dark pastel theme
- Smooth Framer Motion transitions
- Loading animation before reveal
- Replay experience button
- Fully mobile responsive

---

## 🚀 Run Locally

### Prerequisites
- Node.js 18+
- npm or yarn

### Steps

```bash
# 1. Navigate into the project folder
cd bloom-for-you

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev

# 4. Open in browser
# http://localhost:3000
```

---

## 📦 Build for Production

```bash
npm run build
npm start
```

---

## ☁️ Deploy to Vercel

### Option 1: Vercel CLI (fastest)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy (run from project root)
vercel

# Follow the prompts — defaults are fine
# Your site will be live at: https://bloom-for-you-xxx.vercel.app
```

### Option 2: GitHub + Vercel Dashboard

1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repo
4. Leave all settings as default (Next.js auto-detected)
5. Click **Deploy**
6. Done! 🌸

---

## 🛠 Tech Stack

| Tech | Purpose |
|------|---------|
| Next.js 14 (App Router) | Framework |
| Tailwind CSS | Styling |
| Framer Motion | Animations |
| Web Audio API | Ambient music (no file needed) |
| Google Fonts | Playfair Display + Lato |

---

## 📁 Folder Structure

```
bloom-for-you/
├── src/
│   └── app/
│       ├── components/
│       │   ├── BloomReveal.tsx   # Post-submit reveal screen
│       │   ├── CustomCursor.tsx  # Glowing cursor
│       │   ├── FloatingPetals.tsx # Falling petal particles
│       │   ├── Flower.tsx        # Animated SVG flower
│       │   ├── Landing.tsx       # Name input landing page
│       │   └── MusicPlayer.tsx   # Ambient music toggle
│       ├── globals.css           # Global styles
│       ├── layout.tsx            # Root layout with fonts
│       └── page.tsx              # Main page / state manager
├── package.json
├── tailwind.config.js
├── next.config.js
├── tsconfig.json
└── README.md
```

---

Made with love by Ritesh 💖
