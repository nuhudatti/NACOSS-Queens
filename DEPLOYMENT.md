# GitHub Pages Deployment Guide

Your **index.html** and all site files are inside the **`public`** folder. GitHub Pages will still open the site correctly because a **GitHub Action** deploys the *contents* of `public` to a separate branch that GitHub Pages serves. Follow the steps below.

---

## How it works (why `public` still becomes the live site)

1. You push your code (including the `public` folder) to the **`main`** branch.
2. The workflow in **`.github/workflows/deploy.yml`** runs automatically.
3. It takes everything inside **`public`** and publishes it to the **`gh-pages`** branch (so on that branch, `index.html` is at the root).
4. You tell GitHub Pages to serve from the **`gh-pages`** branch.  
5. Visitors get: `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/` and the site opens with your landing page.

So: **you keep working in `public`** — you don’t move files. The Action makes GitHub Pages “see” the site at the root.

---

## Step-by-step (first time)

### 1. Push your project to GitHub

From your project root (where `public` is):

```bash
git init
git add .
git commit -m "NACOSS Queens - Identity Matrix & 12-Week Journey"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your GitHub username and repository name.

### 2. Turn on GitHub Pages and use the `gh-pages` branch

- Open your repo on GitHub.
- Go to **Settings** → **Pages** (left sidebar).
- Under **Build and deployment**:
  - **Source:** “Deploy from a branch”.
  - **Branch:** choose **`gh-pages`**.
  - **Folder:** choose **`/ (root)`**.
- Click **Save**.

GitHub does **not** offer a “/public” folder option here. Using **`gh-pages`** + **`/ (root)`** is correct, because the Action puts the contents of `public` at the root of `gh-pages`.

### 3. Let the first deployment run

- After you pushed to `main`, the “Deploy to GitHub Pages” workflow runs automatically.
- It creates or updates the **`gh-pages`** branch with the contents of **`public`**.
- Wait 1–2 minutes, then open:  
  **`https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`**

Your landing page (the one in `public/index.html`) will open at that URL.

---

## Every time you update the site

1. Edit files inside **`public`** as usual.
2. Commit and push to **`main`**:

   ```bash
   git add .
   git commit -m "Update site"
   git push
   ```

3. The same workflow runs again and updates **`gh-pages`**.  
4. After a short delay, your live site at `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/` will show the changes.

No need to change any GitHub Pages settings again.

---

## If the site doesn’t open or shows 404

- **Branch:** In **Settings → Pages**, make sure the branch is **`gh-pages`**, not `main`.
- **Workflow:** In the **Actions** tab, check that “Deploy to GitHub Pages” runs successfully after each push to `main`. If it fails, open the run and read the error.
- **First deploy:** The **`gh-pages`** branch is created by the first successful run. If you set Pages to `gh-pages` before that, the branch might not exist yet. Push to `main`, wait for the Action to finish, then the site should load.

---

## Testing locally (before pushing)

Run the site from the **`public`** folder so paths match the deployed site:

```bash
cd public
python -m http.server 8000
```

Then open: **http://localhost:8000**

Or with Node:

```bash
npx serve public
```

---

## Summary

| You have              | GitHub Pages uses     | Result                          |
|-----------------------|------------------------|---------------------------------|
| `public/index.html`   | `gh-pages` branch (root) | Site opens at repo’s GitHub Pages URL |

You keep **index and everything in `public`**; the workflow makes GitHub Pages “see” that as the site root.
