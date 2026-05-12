# Atomic Habits App — Deploy to Vercel

Get your habit app live on the web in ~15 minutes. Free forever for personal use.

---

## What you'll get

- A real URL like `your-habits.vercel.app`
- Works on phone, tablet, computer
- Add to home screen → looks like a native app
- Habits save permanently in your browser
- AI coach powered by Claude Sonnet
- Free hosting via Vercel

---

## Before you start — you need 3 free accounts

1. **GitHub account** — https://github.com/signup (stores your code)
2. **Vercel account** — https://vercel.com/signup (hosts your app — sign in with GitHub)
3. **Anthropic API key** — https://console.anthropic.com/settings/keys (powers the AI coach)
   - You'll need to add ~$5 of credit to your Anthropic account
   - Each coach conversation costs ~$0.01–0.03
   - $5 lasts hundreds of conversations

---

## Step 1 — Get the code on your computer

**Option A: If you have basic terminal experience**

1. Open Terminal (Mac) or Command Prompt (Windows)
2. Navigate to where you want to keep the project, e.g.:
   ```
   cd ~/Desktop
   ```
3. Copy the entire `atomic-habits-deploy` folder there

**Option B: Easier — use GitHub Desktop**

1. Download GitHub Desktop: https://desktop.github.com
2. Sign in with your GitHub account
3. We'll come back to it in Step 2

---

## Step 2 — Push your code to GitHub

1. Go to https://github.com/new
2. Repository name: `atomic-habits` (or whatever you want)
3. Set to **Private** (your code stays yours)
4. Click **Create repository**
5. GitHub will show you setup commands — use the section that says **"…or push an existing repository from the command line"**

In your terminal, inside the `atomic-habits-deploy` folder, run:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/atomic-habits.git
git push -u origin main
```

(Replace `YOUR-USERNAME` with your actual GitHub username.)

**If you used GitHub Desktop instead:**
1. File → Add Local Repository → choose the `atomic-habits-deploy` folder
2. It'll say "this isn't a git repo yet" — click **Create a repository**
3. Click **Publish repository** at the top
4. Set to private, click Publish

---

## Step 3 — Deploy to Vercel

1. Go to https://vercel.com/new
2. Click **Import Git Repository**
3. Authorize Vercel to access GitHub if asked
4. Find your `atomic-habits` repo — click **Import**
5. **Important** — before clicking Deploy, expand **Environment Variables** and add:
   - **Name:** `ANTHROPIC_API_KEY`
   - **Value:** paste your API key from Anthropic
6. Click **Deploy**
7. Wait ~1 minute. Done. ✓

You'll get a URL like `atomic-habits-yourname.vercel.app`. Open it.

---

## Step 4 — Add to your phone home screen

**iPhone (Safari):**
1. Open your Vercel URL in Safari
2. Tap the **Share** button (square with arrow)
3. Scroll down → tap **Add to Home Screen**
4. Name it "Atomic Habits" → tap Add
5. Now it lives on your home screen, opens fullscreen, looks native

**Android (Chrome):**
1. Open your Vercel URL in Chrome
2. Tap the menu (three dots)
3. Tap **Add to Home screen**
4. Confirm

---

## How to update the app later

Anything you change locally:

```bash
git add .
git commit -m "what you changed"
git push
```

Vercel auto-deploys within 30 seconds. No manual redeploy needed.

---

## File structure (so you know what's what)

```
atomic-habits-deploy/
├── api/
│   └── coach.js          ← AI coach backend (server-side, secret API key)
├── src/
│   ├── App.jsx           ← The whole app
│   └── main.jsx          ← React entry point
├── index.html            ← Page shell
├── package.json          ← Dependencies
├── vite.config.js        ← Build config
├── vercel.json           ← Deploy config
├── .gitignore            ← Files git ignores
└── README.md             ← This file
```

---

## Troubleshooting

**"Module not found" or build error on Vercel**
- Make sure all files were committed: `git status` should say "nothing to commit"
- Try: `git add . && git commit -m "fix" && git push`

**AI coach doesn't respond**
- Check Vercel → your project → Settings → Environment Variables → make sure `ANTHROPIC_API_KEY` is set
- After adding env vars, you must redeploy: Deployments → top deployment → ⋯ → Redeploy

**Habits don't save**
- localStorage is per-browser. If you switch browsers, you start fresh.
- Private/incognito mode disables localStorage — habits won't persist there.

**Want to test locally before deploying?**
```bash
npm install
npm run dev
```
Then open http://localhost:5173 in your browser.
(Note: the AI coach won't work locally without extra setup. Test that part live on Vercel.)

---

## Costs

- **Vercel hosting:** $0 (free tier covers personal use easily)
- **Domain:** $0 (use the free `.vercel.app` subdomain). Want a custom domain like `myhabits.com`? ~$12/year via Vercel.
- **AI coach (Anthropic):** ~$0.01–0.03 per conversation. $5 lasts a long time.

---

## What's next

Once it's live:
- Use it daily for a week
- Notice what's missing or annoying
- Tell Claude what to change → push the update → live in 30 seconds

Enjoy.
