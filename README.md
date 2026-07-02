# ✨ Happy Birthday Website

A minimalist and elegant birthday website built with **React + Vite**, designed to feel warm, personal, and intentional.

Created as a small digital experience for someone special — focusing on simplicity, emotional pacing, subtle animation, and mobile-first presentation.

## 🌙 Features

* ✨ Minimal & elegant visual design
* 🌌 Soft galaxy / starry atmosphere
* 🎵 Background music with toggle control
* 📱 Mobile-first responsive experience
* ♑ Hidden zodiac constellation detail
* 💫 Subtle micro-animations & sparkle accents
* 💌 Personalized message flow
* 🌙 Smooth scene transition experience
* 🚀 Auto deploy with GitHub Pages

---

## 🛠 Tech Stack

* **React**
* **Vite**
* **Framer Motion**
* **Tailwind CSS**

----

## 📂 Project Structure

```txt
├── public
│   ├── music
│   │   └── happy.mp3
│   ├── favicon.svg
│   └── icons.svg
│
├── src
│   ├── components
│   │   ├── effects
│   │   │   └── GalaxyBackground.jsx
│   │   └── ui
│   │       ├── CapricornConstellation.jsx
│   │       ├── FloatingSparkle.jsx
│   │       ├── MusicToggle.jsx
│   │       └── SceneDivider.jsx
│   │
│   ├── config
│   │   └── birthday.config.jsx
│   │
│   ├── hooks
│   │   └── useBackgroundMusic.js
│   │
│   ├── scenes
│   │   ├── CoverScene.jsx
│   │   ├── RevealScene.jsx
│   │   ├── AgeScene.jsx
│   │   ├── MessageScene.jsx
│   │   └── EndingScene.jsx
│   │
│   ├── utils
│   │   ├── calculateAge.js
│   │   └── formatDate.js
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .github
│   └── workflows
│       └── deploy.yml
│
├── package.json
├── vite.config.js
└── README.md
```

---

## ⚙️ Configuration

Most personalized content can be edited inside:

```txt
src/config/birthday.config.jsx
```

You can customize:

* Name
* Birthday date
* Personalized message
* Music
* Ending text
* Quote / verse
* Theme settings

---

## 🚀 Local Development

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

---

## 🌍 Deployment

This project is configured for **GitHub Pages** deployment using **GitHub Actions**.

Every push to:

```txt
main
```

will automatically trigger deployment.

---

## 📄 License

This project is open for personal inspiration and learning.
Please do not reuse personalized content without permission.
