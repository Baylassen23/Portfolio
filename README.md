# 🚀 Portfolio — Elabed Baylassen

React + Vite portfolio with i18n (FR/EN/AR), Formspree contact form, resume download, and auto-deploy to Netlify via GitHub Actions.

---   

## ⚡ Quick start (local)

```bash
npm install
npm run dev
# → http://localhost:5173
```

---

## 📁 What to update (no code knowledge needed)

### Update your projects
Edit `src/data/projects.json` — each project has fields in fr/en/ar.
- Add `"previewUrl": "https://your-live-app.com"` to enable the Preview button
- Add `"githubUrl": "https://github.com/..."` for GitHub link

### Update your experience
Edit `src/data/experience.json` — same structure.

### Add your resume PDF
Place your resume at `public/resume.pdf` — the download button will work automatically.

---

## 🌐 Free Hosting on Netlify + CI/CD (step by step)

### Step 1 — Push to GitHub

```bash
git init
git add .
git commit -m "Initial portfolio"
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git push -u origin main
```

### Step 2 — Deploy to Netlify (first time, manual)

1. Go to https://app.netlify.com → Sign up (free)
2. Click **Add new site** → **Import an existing project**
3. Choose **GitHub** → authorize → select your repo
4. Build settings are auto-detected from `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Click **Deploy site**
6. Your site is live at `https://random-name.netlify.app`
7. Optional: Go to **Domain settings** → **Add custom domain** for a free `.netlify.app` subdomain like `elabed-baylassen.netlify.app`

### Step 3 — Set up GitHub Actions CI/CD

1. In Netlify: **User settings** → **Applications** → **Personal access tokens** → **New access token**
   - Copy the token (save it!)
2. In Netlify: Go to your site → **Site configuration** → **General** → copy the **Site ID**
3. In GitHub: Go to your repo → **Settings** → **Secrets and variables** → **Actions** → **New repository secret**
   - Add `NETLIFY_AUTH_TOKEN` = (your Netlify token)
   - Add `NETLIFY_SITE_ID` = (your site ID)

### Step 4 — Done! 🎉

From now on, every `git push` to `main` automatically:
- Runs `npm run build`
- Deploys to Netlify in ~60 seconds
- Posts a deploy comment on your PR

---

## ✉️ Set up Formspree (contact form → your email)

1. Go to https://formspree.io → Sign up (free — 50 submissions/month)
2. **+ New Form** → name it "Portfolio Contact"
3. Copy your **Form ID** (looks like `xpwzgkqr`)
4. Open `src/components/Contact.jsx`
5. Replace `YOUR_FORMSPREE_ID` with your actual ID:
   ```js
   const FORMSPREE_ID = 'xpwzgkqr'  // ← your ID here
   ```
6. Push to GitHub → auto-deploys
7. Every contact form submission now arrives in your inbox!

---

## 🌍 Languages

The portfolio supports French (default), English, and Arabic (RTL).
The language switcher is in the navbar. User preference is saved in localStorage.

---

## 📂 Project structure

```
src/
├── components/        # React components (one per section)
├── data/
│   ├── projects.json  # ← Edit this to update projects
│   └── experience.json # ← Edit this to update experience
├── i18n/
│   ├── fr.json        # French translations
│   ├── en.json        # English translations
│   └── ar.json        # Arabic translations
└── styles.css         # Global styles
public/
└── resume.pdf         # ← Place your CV here
```
