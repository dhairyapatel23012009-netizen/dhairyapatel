# Dhairya Patel #DP — Portfolio

## 🚀 Getting Started

1. **Open** `index.html` in your browser — that's it! No build step required.
2. **Deploy** by uploading all files to GitHub Pages, Netlify, or Vercel as-is.

---

## 📁 File Structure

```
dp-portfolio/
├── index.html       ← Main HTML (all sections)
├── style.css        ← All styles + dark/light mode
├── script.js        ← All interactivity
├── README.md        ← This file
└── assets/
    ├── profile.jpg  ← ⬅ REPLACE with your photo (any square image)
    └── resume.pdf   ← ⬅ REPLACE with your actual resume
```

---

## 🖼️ How to Add Your Profile Photo

1. Place your photo in the `assets/` folder
2. Name it `profile.jpg` (or change the `src` in `index.html` line ~85)
3. Recommended: **square image, at least 400×400px**

---

## 📄 How to Add Your Resume

1. Export your resume as a PDF
2. Place it in `assets/` as `resume.pdf`
3. The "Download Resume" button will work automatically

---

## ✏️ Key Customizations

| What to change         | Where                              |
|------------------------|------------------------------------|
| Name, title, bio       | `index.html` — look for comments   |
| Email & location       | Contact section in `index.html`    |
| Social links           | Hero & Contact sections (href="#") |
| Projects               | `.project-card` blocks             |
| Skills & percentages   | `data-width` attributes            |
| Certificates           | `.cert-card` blocks                |
| Timeline events        | `.timeline-item` blocks            |
| Accent color           | `--accent` in `style.css :root`    |
| Fonts                  | Google Fonts link + CSS variables  |

---

## 🌙 Dark / Light Mode

- Click the toggle in the navbar
- Preference is saved to `localStorage` automatically
- Keyboard shortcut: `Ctrl/Cmd + D`

---

## 🔗 Contact Form

The form is currently set to simulate a submission.
To make it functional, replace the `setTimeout` block in `script.js` (section 14) with:
- [Formspree](https://formspree.io) — free, no backend
- [EmailJS](https://emailjs.com) — free tier available
- Your own backend endpoint

---

## ⚡ Performance Tips

- Compress your profile photo (use [Squoosh](https://squoosh.app))
- Host fonts locally for production
- Add `loading="lazy"` to any images you add

---

## 📦 Deployment

### GitHub Pages
```bash
git init
git add .
git commit -m "Initial portfolio"
git remote add origin https://github.com/yourusername/portfolio.git
git push -u origin main
# Enable Pages in repo Settings → Pages → Branch: main
```

### Netlify
Drag & drop the `dp-portfolio/` folder to [netlify.com/drop](https://netlify.com/drop)

### Vercel
```bash
npx vercel
```

---

Made with ♥ by Dhairya Patel