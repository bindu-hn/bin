# Bindu H N — Personal Portfolio

A modern, responsive, and accessible personal developer portfolio website built with clean vanilla HTML, CSS, and JavaScript — zero frameworks, zero dependencies.

## 📁 Project Structure

```
portfolio/
├── index.html          ← All page markup and content
├── style.css           ← All styling (design tokens, layout, components, responsive)
├── script.js           ← Interactivity (navbar, animations, form validation, photo fallback)
├── resume.pdf          ← Place your resume here (placeholder link in nav)
├── images/
│   └── profile.jpg     ← ⬅  Place YOUR photo here (see instructions below)
└── README.md           ← This file
```

---

## 🖼️ Adding Your Profile Photo

1. Take or export your best portrait photo (head and shoulders, natural lighting works best).
2. Rename the file to exactly **`profile.jpg`**.
3. Copy it into the **`images/`** folder inside `portfolio/`:
   ```
   portfolio/
   └── images/
       └── profile.jpg   ✅
   ```
4. Refresh the page — your photo will appear in the **Hero section** (4:5 portrait frame, right side) and as a small **circular avatar** in the About section.

**If you haven't placed the photo yet**, the site shows a clean "BH" initials placeholder with a dashed border so the layout never breaks.

**Tips for best results:**
- Portrait/square crop works best — the frame uses a 4:5 aspect ratio with `object-position: center top` to keep your face in frame.
- Recommended minimum size: **600 × 750 px** (the frame renders at up to ~360px wide on large screens).
- PNG is also fine — just rename it `profile.jpg` and the browser will handle it, or change the `src` in `index.html` to `./images/profile.png`.

---

## 🚀 Running Locally

No build step required. Just open `index.html` in a browser.

**Option A — Double-click**
Open `index.html` directly in Chrome, Edge, or Firefox.

**Option B — VS Code Live Server (recommended)**
1. Install the [Live Server extension](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer).
2. Right-click `index.html` → **Open with Live Server**.
3. The site opens at `http://127.0.0.1:5500`.

**Option C — Python one-liner**
```bash
# In the portfolio folder:
python -m http.server 3000
# Then visit http://localhost:3000
```

---

## 🌐 Deploying to GitHub Pages (Free)

1. **Create a repository** on GitHub named `bindu-hn.github.io`  
   (or any repo name, e.g. `portfolio`).

2. **Push these files** to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/bindu-hn/bindu-hn.github.io.git
   git push -u origin main
   ```

3. Go to **Settings → Pages**, set Source to `main` branch, root `/`.

4. Your site is live at `https://bindu-hn.github.io` within a few minutes.

---

## ⚡ Deploying to Vercel (Fastest)

1. Install Vercel CLI (optional) or just use the web UI.
2. Go to [vercel.com](https://vercel.com), click **New Project**.
3. Import your GitHub repo.
4. Leave all settings at defaults — Vercel auto-detects static sites.
5. Click **Deploy**. Done.

---

## 📄 Adding Your Resume

Replace the placeholder with your actual PDF:
1. Export your resume as `resume.pdf`.
2. Place it in the `portfolio/` folder (same level as `index.html`).
3. The "Download Resume" button in the navbar will automatically work.

---

## 🎨 Customisation Guide

### Update content
All content lives in `index.html` — just edit the text directly.

### Swap your photo
Replace `images/profile.jpg` with your own file. If you use a different filename or format, update the two `src` attributes in `index.html` (one in the hero, one in the about avatar).

### Change the photo shape
To make it **fully circular** instead of a rounded rectangle, find `.hero-photo-frame` in `style.css` and set `border-radius: 50%`.

### Change accent color
Open `style.css`, find the `:root` block at the top, and update:
```css
--clr-accent:       #4f46e5;   /* primary brand color */
--clr-accent-hover: #4338ca;   /* hover state */
--clr-accent-soft:  #eef2ff;   /* backgrounds */
--clr-accent-mid:   #c7d2fe;   /* borders */
```

### Add a new project card
Copy one of the `<article class="project-card">` blocks in `index.html`
and update the title, description, tags, and links.

### Connect the contact form
The form currently shows a simulated success state.
To make it functional, replace the `setTimeout` in `script.js` with a real API call.

**Recommended free options:**
- [Formspree](https://formspree.io) — add `action="https://formspree.io/f/YOUR_ID"` to `<form>`
- [Web3Forms](https://web3forms.com) — similar, free tier
- [EmailJS](https://www.emailjs.com) — client-side email sending

---

## ✅ Feature Checklist

- [x] Sticky navbar with active section highlighting
- [x] Mobile hamburger menu with keyboard/click-outside dismiss
- [x] Hero section with animated badge, CTA buttons, social links
- [x] **Profile photo in Hero** — 4:5 portrait frame, indigo ring, hover glow, responsive
- [x] **Circular avatar in About section** — mirrors hero photo with ring and fallback
- [x] **Initials fallback ("BH")** — shown automatically when `profile.jpg` hasn't been placed yet
- [x] About + Education card with VTU details
- [x] Project cards with tags, highlights, and external links
- [x] Skill bars with scroll-triggered fill animation
- [x] Achievements + "Currently Exploring" section
- [x] Contact form with client-side validation and success state
- [x] Scroll-reveal animations for all sections
- [x] Back-to-top button
- [x] Footer with nav links and social icons
- [x] Semantic HTML5 with ARIA labels and roles
- [x] Mobile-first responsive layout (phone → tablet → desktop → large)
- [x] Zero external dependencies (no jQuery, no Bootstrap, no frameworks)
- [x] Print stylesheet

---

Built by **Bindu H N** · Shivamogga, Karnataka, India
