# Motheeswaran K — Cosmic AI & Data Science Portfolio

Built with **React**, **Vite**, and **Tailwind CSS** — designed for easy local editing in **VS Code** or **IntelliJ IDEA** and instant deployment on **Vercel**.

---

## Quick Start (VS Code / IntelliJ IDEA)

1. Open the `motheeswaran-portfolio` folder in **VS Code** or **IntelliJ IDEA**.
2. Open the integrated terminal and install dependencies:
   ```bash
   npm install
   ```
3. Start the local development server:
   ```bash
   npm run dev
   ```
4. Open the local URL shown in the terminal (usually `http://localhost:5173`).

---

## How to Easily Replace Your Resume & Photos

Everything in `public/assets/` is served directly by the website without touching any React code:

### 1. Replace Your Resume (Zero Code Changes!)
- Copy your real resume PDF into `public/assets/`.
- Rename it to **`Motheeswaran_K_Resume.pdf`** (overwriting the starter placeholder).
- Every **Download Resume** and **View Resume** button will immediately use your new PDF.

### 2. Replace Your Profile Photo
- Drop your headshot (e.g., `profile.jpg` or `profile.png`) into `public/assets/`.
- Open `src/data/portfolioData.js` and change line 27:
  ```js
  photoUrl: "/assets/profile.jpg",
  ```

### 3. Add Project Screenshots or Achievement Certificates
- Drop images into `public/assets/` (e.g., `knowledgepilot.png`).
- Update the `image` field inside `src/data/portfolioData.js`.

---

## Push to GitHub & Deploy on Vercel

1. **Initialize Git & Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio build"
   git branch -M main
   git remote add origin https://github.com/Motheeswaran-K/portfolio.git
   git push -u origin main
   ```
2. **Host on Vercel:**
   - Go to [vercel.com](https://vercel.com) and sign in with your GitHub account.
   - Click **Add New Project** → select your `portfolio` repository.
   - Vercel automatically detects **Vite** (`npm run build`, output folder `dist`).
   - Click **Deploy**. Every future `git push` updates your live site automatically!
