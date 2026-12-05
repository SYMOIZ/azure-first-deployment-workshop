# Publish this repository to GitHub (for maintainers)

[⬅ Main README](../README.md)

These steps publish the workshop so participants can copy it.

## Option A: GitHub CLI (fastest)

Install and sign in once:

```powershell
winget install --exact --id GitHub.cli
gh auth login
```

From the repository folder:

```powershell
git init -b main
git add .
git commit -m "Initial commit: Azure First Deployment Workshop"
gh repo create azure-first-deployment-workshop --public --source . --remote origin --push --description "A complete beginner-friendly guide to creating an Azure account, configuring Azure CLI, connecting GitHub, and deploying your first application using Microsoft Azure."
```

Make it a **template** so participants get a clean copy with **Use this template**:

```powershell
gh repo edit --template
```

## Option B: GitHub website + Git

1. Go to <https://github.com/new>.
2. Name: `azure-first-deployment-workshop`. Description: as above. **Public**. Do **not** add README, .gitignore or license.
3. Click **Create repository**.
4. In PowerShell, from the repository folder:

   ```powershell
   git init -b main
   git add .
   git commit -m "Initial commit: Azure First Deployment Workshop"
   git remote add origin https://github.com/<YOUR_USERNAME>/azure-first-deployment-workshop.git
   git push -u origin main
   ```

5. On GitHub: **Settings** → **General** → tick **Template repository**.

## After publishing

- Check the **Actions** tab: the **Validate repository** workflow should pass (✅).
- If you publish under a different account, replace `SYMOIZ` in [prerequisites/windows-setup.md](../prerequisites/windows-setup.md#6-get-the-workshop-files) with your GitHub username.
- Replace placeholder screenshots: [screenshot checklist](screenshot-checklist.md).
- Re-check offers and prices on the official pages shortly before each workshop, and update the "Facts checked" dates.

## Before every workshop

```powershell
node scripts/validate-repo.mjs
```
