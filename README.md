# Shridevi Krishna Badiger – Portfolio Website

A premium, fully responsive personal portfolio built with **React 18 · Vite 5 · Tailwind CSS 3 · Lucide React**.

---

## 📁 Project Structure

```
portfolio/
├── public/
│   ├── favicon.svg                          ← Browser tab icon
│   ├── profile.jpg                          ← YOUR PROFILE PHOTO (add this)
│   └── Shridevi_Krishna_Badiger_Resume.pdf  ← YOUR RESUME PDF (add this)
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Education.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Achievements.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   └── BackToTop.jsx
│   ├── hooks/
│   │   ├── useScrollAnimation.js
│   │   └── useTypewriter.js
│   ├── data.js          ← EDIT THIS FILE to update all content
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## 🚀 1. How to Run the Project

### Prerequisites
Install Node.js (version 18 or higher) from https://nodejs.org

### Steps
```bash
# 1. Open a terminal and navigate to the portfolio folder
cd "C:\Users\SHRIDEVI KRISHNA\Desktop\portfolio"

# 2. Install all dependencies (run this once)
npm install

# 3. Start the development server
npm run dev
```

Then open **http://localhost:5173** in your browser.

To build for production:
```bash
npm run build
```
The built files will be in the `dist/` folder.

---

## 📸 2. Where to Replace Your Profile Photo

1. Name your photo file **exactly**: `profile.jpg`
2. Place it in the `public/` folder:
   ```
   portfolio/public/profile.jpg
   ```
3. That's it — the Hero and About sections will display it automatically.

**Tips:**
- Use a square image, at least 400×400 px
- Formats supported: .jpg, .jpeg, .png, .webp
- If you use a different filename, update `personal.profilePhoto` in `src/data.js`

---

## 📄 3. Where to Replace Your Resume PDF

1. Name your resume file **exactly**: `Shridevi_Krishna_Badiger_Resume.pdf`
2. Place it in the `public/` folder:
   ```
   portfolio/public/Shridevi_Krishna_Badiger_Resume.pdf
   ```
3. The "Download Resume" buttons in the Hero and About sections will serve this file.

**To use a different filename:**
Open `src/data.js` and change:
```js
resumeFile: '/Shridevi_Krishna_Badiger_Resume.pdf',
```

---

## ➕ 4. How to Add New Projects

Open `src/data.js` and find the `projects` array. Copy this template:

```js
{
  id: 1,
  title: 'Your Project Name',
  description: 'A concise description of what this project does, the problem it solves, and what you learned.',
  tech: ['React', 'Node.js', 'MongoDB'],
  github: 'https://github.com/Shridevi-2067/repo-name',
  live: 'https://your-live-demo.com',  // use '#' if no live demo
  status: 'completed',
},
```

Add it before the existing placeholder cards. The project grid updates automatically.

---

## 🌐 5. How to Publish Online (GitHub + Vercel)

### Step 1 – Push to GitHub
```bash
git init
git add .
git commit -m "Initial portfolio commit"
git branch -M main
git remote add origin https://github.com/Shridevi-2067/portfolio.git
git push -u origin main
```

### Step 2 – Deploy on Vercel (Free)
1. Go to https://vercel.com and sign in with GitHub
2. Click **"Add New Project"** → Import your `portfolio` repository
3. Vercel auto-detects Vite — click **"Deploy"**
4. Your portfolio is live at `https://your-portfolio.vercel.app` in ~60 seconds

**Every future `git push` auto-redeploys your site.**

---

## ✏️ Other Quick Customisations

| What | Where |
|---|---|
| Update any personal info | `src/data.js` → `personal` object |
| Add skills | `src/data.js` → `skills` array |
| Add achievements/certificates | `src/data.js` → `achievements.certificates` |
| Update education school names | `src/data.js` → `education` array |
| Add LinkedIn URL | `src/data.js` → `personal.linkedin` |
| Connect contact form to email | `src/components/Contact.jsx` → uncomment Formspree fetch block |
| Change colours/theme | `tailwind.config.js` + `src/index.css` |

---

## 🔌 Making the Contact Form Send Real Emails

1. Sign up free at https://formspree.io
2. Create a new form → copy the endpoint URL (looks like `https://formspree.io/f/abcdefgh`)
3. Open `src/components/Contact.jsx`
4. Find the comment `// To make this form actually send emails:` and uncomment the `fetch` block
5. Replace `YOUR_ID` with your Formspree form ID

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| React | 18 | UI framework |
| Vite | 5 | Build tool & dev server |
| Tailwind CSS | 3 | Styling |
| Lucide React | latest | Icons |
| Google Fonts | – | Inter + JetBrains Mono |

---

© Shridevi Krishna Badiger · Personal Use Only
