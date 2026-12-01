# How to Run Your Portfolio — Step by Step

## STEP 1 — Install Node.js (one-time setup)

1. Open your browser and go to: https://nodejs.org
2. Click the **"LTS"** (Long Term Support) button — it downloads an installer
3. Run the downloaded `.msi` installer
4. Click **Next → Next → Install** (keep all default settings)
5. When done, click **Finish**
6. **Restart your computer** (or at least close and reopen your terminal)

---

## STEP 2 — Open a Terminal in the Portfolio Folder

**Option A — from File Explorer:**
1. Open File Explorer → navigate to your Desktop → open the `portfolio` folder
2. Click the address bar at the top, type `powershell`, press Enter

**Option B — from Windows Search:**
1. Press `Win + R`, type `powershell`, press Enter
2. Type this command and press Enter:
   ```
   cd "C:\Users\SHRIDEVI KRISHNA\Desktop\portfolio"
   ```

---

## STEP 3 — Install Dependencies (one-time setup)

In the terminal, type:
```
npm install
```
Wait for it to finish (it downloads React, Vite, Tailwind CSS etc. into a `node_modules` folder).

---

## STEP 4 — Start the Development Server

```
npm run dev
```

You will see output like:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
```

Open your browser and go to: **http://localhost:5173**

Your portfolio is now running! 🎉

Press `Ctrl + C` in the terminal to stop the server.

---

## STEP 5 — Build for Production (when ready to deploy)

```
npm run build
```

This creates a `dist/` folder with the optimised production files.

---

## Add Your Profile Photo

1. Take your photo and name it: `profile.jpg`
2. Copy it to: `portfolio/public/profile.jpg`
3. The photo appears automatically in the Hero and About sections.

## Add Your Resume

1. Name your resume file: `Shridevi_Krishna_Badiger_Resume.pdf`
2. Copy it to: `portfolio/public/Shridevi_Krishna_Badiger_Resume.pdf`
3. The Download Resume buttons will serve it automatically.

## Update Your LinkedIn

Open `src/data.js` and change:
```js
linkedin: '#',
```
to:
```js
linkedin: 'https://www.linkedin.com/in/YOUR-USERNAME',
```

## Add a New Project

Open `src/data.js`, find the `projects` array, and add before the placeholder entries:
```js
{
  id: 1,
  title: 'Your Project Name',
  description: 'What it does and what you built.',
  tech: ['React', 'Node.js'],
  github: 'https://github.com/Shridevi-2067/repo-name',
  live: 'https://your-demo.com',
  status: 'completed',
},
```

---

## Deploy Online (GitHub + Vercel — Free)

```bash
# In the portfolio folder:
git init
git add .
git commit -m "Portfolio launch"
git remote add origin https://github.com/Shridevi-2067/portfolio.git
git push -u origin main
```

Then go to **https://vercel.com** → sign in with GitHub → Add New Project → import your repo → Deploy.

Your site will be live at `https://your-portfolio.vercel.app` in under a minute.
Every future `git push` automatically redeploys the site.
