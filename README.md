# Praveena Asapu — Portfolio Website

A clean, responsive personal portfolio for a CSE (AI & Autonomous Systems) student.

---

## 📁 Folder Structure

```
portfolio/
├── index.html     ← Main HTML page (all sections)
├── style.css      ← All visual styles, colours, layout
├── script.js      ← Interactions (navbar, animations, mobile menu)
├── resume.pdf     ← Your resume file (add this yourself!)
└── README.md      ← This file
```

---

## 🚀 How to Run Locally

1. Download or unzip all files into one folder
2. Open `index.html` in any browser (Chrome, Firefox, Edge)
3. That's it — no installation needed!

---

## 📤 How to Upload on GitHub Pages (Free Hosting)

### Step 1 — Create a GitHub Account
If you don't have one, sign up at https://github.com

### Step 2 — Create a New Repository
1. Click the **+** icon → **New repository**
2. Name it exactly: `yourusername.github.io`
   - Example: if your GitHub username is `AsapuPraveena`, name it `AsapuPraveena.github.io`
3. Set it to **Public**
4. Click **Create repository**

### Step 3 — Upload Your Files
**Option A — Using the GitHub website (easiest):**
1. Open your new repository
2. Click **Add file** → **Upload files**
3. Drag and drop `index.html`, `style.css`, `script.js`, and `resume.pdf`
4. Scroll down, add a commit message like "Add portfolio files"
5. Click **Commit changes**

**Option B — Using Git commands (if you have Git installed):**
```bash
git init
git add .
git commit -m "Initial portfolio commit"
git branch -M main
git remote add origin https://github.com/AsapuPraveena/AsapuPraveena.github.io.git
git push -u origin main
```

### Step 4 — Enable GitHub Pages
1. Go to your repository **Settings**
2. Scroll to the **Pages** section (left sidebar)
3. Under **Source**, select **Deploy from a branch**
4. Choose **main** branch → **/ (root)** folder
5. Click **Save**

### Step 5 — Visit Your Live Site
After 1–2 minutes, your portfolio will be live at:
```
https://AsapuPraveena.github.io
```

---

## ✏️ How to Customise

| What to change             | Where                         |
|----------------------------|-------------------------------|
| Your name / intro text     | `index.html` — Hero section   |
| Project descriptions       | `index.html` — Projects section |
| GitHub / LinkedIn links    | `index.html` — Contact section |
| Colours                    | `style.css` — `:root` variables at the top |
| Resume file                | Replace `resume.pdf` with your file |
| Add a real profile photo   | Replace the `.hero-avatar` div in HTML with an `<img>` tag |

---

## 🎨 Colour Variables (easy to change)

In `style.css`, find the `:root` block at the top:

```css
:root {
  --clr-bg:      #0d1117;   /* Page background */
  --clr-accent:  #4f9cf9;   /* Blue highlight colour */
  --clr-accent2: #38d9a9;   /* Teal highlight colour */
}
```

Change these hex values to instantly re-theme the whole site.

---

© 2026 Praveena Asapu
