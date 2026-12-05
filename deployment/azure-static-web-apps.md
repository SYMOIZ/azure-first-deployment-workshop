# Deploy with Azure Static Web Apps and GitHub (Azure Portal)

[⬅ Connect Azure CLI](../prerequisites/connect-azure-cli.md) · [Main README](../README.md) · Alternative: [CLI deployment](azure-cli-deployment.md)

**Official documentation:**
- [What is Azure Static Web Apps?](https://learn.microsoft.com/en-us/azure/static-web-apps/overview)
- [Quickstart: Build your first static site in the Azure portal](https://learn.microsoft.com/en-us/azure/static-web-apps/get-started-portal)
- [Hosting plans (Free vs Standard)](https://learn.microsoft.com/en-us/azure/static-web-apps/plans)
- [Build configuration (GitHub Actions workflow)](https://learn.microsoft.com/en-us/azure/static-web-apps/build-configuration)

> **Facts checked:** December 2026.

---

## Contents

1. [What is Azure Static Web Apps?](#1-what-is-azure-static-web-apps)
2. [Why are we using it?](#2-why-are-we-using-it)
3. [Create a GitHub account](#3-create-a-github-account)
4. [Create your GitHub repository](#4-create-your-github-repository)
5. [Upload or push the application](#5-upload-or-push-the-application)
6. [Create an Azure Static Web App](#6-create-an-azure-static-web-app)
7. [Connect GitHub](#7-connect-github)
8. [Configure repository, branch and application location](#8-configure-repository-branch-and-application-location)
9. [Review and create (configure deployment)](#9-review-and-create-configure-deployment)
10. [Verify the GitHub Actions workflow](#10-verify-the-github-actions-workflow)
11. [Get the public URL](#11-get-the-public-url)
12. [Test the deployed application](#12-test-the-deployed-application)
13. [Make a change and watch it redeploy](#13-make-a-change-and-watch-it-redeploy)
14. [What if something goes wrong?](#14-what-if-something-goes-wrong)
15. [Clean up](#15-clean-up)

---

## 1. What is Azure Static Web Apps?

**Azure Static Web Apps** is an Azure service that hosts **static websites**: sites made only of files such as HTML, CSS, JavaScript and images.

When you connect it to a GitHub repository, it:

1. adds a **GitHub Actions workflow** file to your repository,
2. runs that workflow every time you push to your branch,
3. uploads your files to Azure, and
4. serves them on a public **HTTPS** address like `https://<random-words>.azurestaticapps.net`, from locations around the world.

## 2. Why are we using it?

| Reason | Details |
|---|---|
| **Free plan** | The Free plan is "for personal projects" and has no charge. Limits (December 2026): 250 MB max app size, 2 custom domains per app, 3 staging environments per app, no SLA. Always-free listing: 100 GB bandwidth per subscription. |
| **No server to manage** | No virtual machines, no operating system updates. |
| **Automatic HTTPS** | Free certificate, nothing to configure. |
| **Automatic deployments** | Push to GitHub → site updates. |
| **Beginner-friendly** | Everything can be done by clicking in the Azure Portal. |

> 💰 **Cost check:** Choose plan type **Free** in step 6. The **Standard** plan costs money. Check current prices: <https://azure.microsoft.com/en-us/pricing/details/app-service/static/>.

## Before you start

- ✅ Active Azure subscription ([account setup](../account-setup/README.md))
- ✅ Git installed ([Windows setup](../prerequisites/windows-setup.md))
- ✅ (Optional) Azure CLI connected ([connect guide](../prerequisites/connect-azure-cli.md)); not needed for this portal guide, but used for cleanup.

---

## 3. Create a GitHub account

| | |
|---|---|
| **What are we doing?** | Creating a free GitHub account. |
| **Why?** | Azure deploys your website from a GitHub repository. |
| **Where?** | <https://github.com/signup> |

Skip this if you already have one.

1. Go to <https://github.com/signup>.
2. Enter your email, a strong password, and a username. Your username is **public** and appears in URLs.
3. Solve the verification puzzle and enter the code GitHub emails you.
4. Choose the **Free** plan if asked.
5. **Turn on two-factor authentication (2FA):** profile picture → **Settings** → **Password and authentication** → **Enable two-factor authentication**. GitHub requires it for most accounts that contribute code.

✅ **Verify:** you can sign in at <https://github.com> and see your profile picture top right.

## 4. Create your GitHub repository

Choose **one** of these options.

### Option A (easiest): copy the workshop repository

If your instructor published this workshop as a **template repository**:

1. Open the workshop repository on GitHub.
2. Click **Use this template** → **Create a new repository**.
3. **Owner:** your username. **Repository name:** `azure-first-deployment-workshop`.
4. Choose **Public** (simplest; private repositories also work).
5. Click **Create repository**.

If there is no **Use this template** button, click **Fork** → **Create fork** instead.

Your repository already contains the application. **Skip to [step 6](#6-create-an-azure-static-web-app).**

### Option B: create an empty repository and push the files yourself

1. Go to <https://github.com/new>.
2. **Repository name:** `azure-first-deployment-workshop`.
3. **Description:** `My first Azure deployment`.
4. **Public**.
5. **Do not** tick "Add a README", ".gitignore" or "license" (the workshop files already have them).
6. Click **Create repository**.

![GitHub new repository page with the repository name filled in](../screenshots/deployment/01-github-new-repo.png)

GitHub shows a page with setup commands. Keep it open; you need the repository URL (`https://github.com/<YOUR_USERNAME>/azure-first-deployment-workshop.git`).

## 5. Upload or push the application

Only for **Option B**.

| | |
|---|---|
| **What are we doing?** | Copying the workshop files from your computer to your GitHub repository. |
| **Why?** | Azure can only deploy what is in GitHub. |
| **Where?** | PowerShell, inside the workshop folder. |

```powershell
# 1. Go to the folder that contains README.md, application\, deployment\ ...
cd $HOME\Documents\azure-first-deployment-workshop

# 2. If you downloaded a ZIP (no .git folder yet), start a new Git repository.
#    Skip this line if you cloned with git (it already is a repository).
git init -b main

# 3. Stage and commit all files
git add .
git commit -m "Initial commit: Azure first deployment workshop"

# 4. Point to YOUR GitHub repository (replace <YOUR_USERNAME>)
git remote add origin https://github.com/<YOUR_USERNAME>/azure-first-deployment-workshop.git
#    If you cloned the instructor's repo, "origin" already exists; use this instead:
#    git remote set-url origin https://github.com/<YOUR_USERNAME>/azure-first-deployment-workshop.git

# 5. Upload
git branch -M main
git push -u origin main
```

**What should we expect?** The first `git push` opens a **GitHub sign-in window** (Git Credential Manager). Click **Sign in with your browser** and authorize. You never type your GitHub password into PowerShell.

**Verify:** refresh your repository page on GitHub. You should see the folders `application`, `deployment`, `prerequisites` and so on.

![GitHub repository page showing the pushed workshop files](../screenshots/deployment/02-repo-pushed.png)

**No Git? Upload in the browser instead:** on your empty repository page click **uploading an existing file**, drag in the **contents** of the workshop folder (at least the `application` folder), and click **Commit changes**.

> 🔒 Before pushing, make sure you have not added any passwords, tokens or `.env` files. Run `git status` and read the list.

---

## 6. Create an Azure Static Web App

| | |
|---|---|
| **What are we doing?** | Creating the Static Web App resource in Azure. |
| **Why?** | This is the Azure service that will host the website. |
| **Where?** | <https://portal.azure.com> |

1. Sign in to the [Azure Portal](https://portal.azure.com).
2. In the top search bar type **Static Web Apps** and select it under **Services**.
3. Click **+ Create**.

![Azure Portal Static Web Apps page with the Create button](../screenshots/deployment/03-create-static-web-app.png)

4. Fill in the **Basics** tab, **Project details** and **Static Web App details**:

| Field | What to enter | Why |
|---|---|---|
| **Subscription** | Your workshop subscription (e.g. *Azure for Students*) | Decides who pays (your credit). |
| **Resource Group** | Click **Create new** → `rg-azure-workshop` → **OK** | A "folder" for everything we create. Deleting it later removes everything. |
| **Name** | `swa-first-deployment-<yourname>` (letters, numbers, hyphens) | The name of the app in Azure (not the URL). |
| **Plan type** | **Free** ⚠️ | No charge. Do **not** choose Standard. |
| **Region** (if shown, for example "Azure Functions and staging details") | The one closest to you | Only affects optional backend features. Your site is served globally either way. |
| **Source** | **GitHub** | We deploy from GitHub. |

![Basics tab of the Create Static Web App form with Free plan selected](../screenshots/deployment/04-basics-tab.png)

## 7. Connect GitHub

1. Under **Deployment details**, click **Sign in with GitHub**.
2. A GitHub window opens asking to **Authorize Azure Static Web Apps**. Check it is on `github.com`, then click **Authorize**.
3. If your repository is inside a GitHub **organization**, you may need to click **Grant** next to the organization (or ask its owner).

![GitHub authorization screen for Azure Static Web Apps](../screenshots/deployment/05-github-authorize.png)

**Why does Azure need this?** It will add a workflow file and a deployment **secret** to your repository for you.

## 8. Configure repository, branch and application location

After signing in, more fields appear:

| Field | What to choose |
|---|---|
| **Organization** | Your GitHub username |
| **Repository** | `azure-first-deployment-workshop` |
| **Branch** | `main` |

Then under **Build Details**:

| Field | What to enter | Why |
|---|---|---|
| **Build Presets** | **Custom** | Our app uses no framework (no React, Angular...). |
| **App location** | `/application` | The folder that contains `index.html`. ⚠️ Most common mistake! |
| **Api location** | *(leave empty)* | We have no backend API. |
| **Output location** | *(leave empty)* | Nothing is built; the files are served as they are. |

![Build Details with Custom preset, app location /application and empty api and output locations](../screenshots/deployment/06-build-details.png)

> 💡 You can open **Preview workflow file** to see the GitHub Actions file Azure will create.

## 9. Review and create (configure deployment)

1. Click **Review + create**.
2. Check: Plan **Free**, the right **subscription**, App location `/application`.
3. Click **Create**.

![Review and create page summarising the Static Web App settings](../screenshots/deployment/07-review-create.png)

**What happens now?**

- Azure creates the resource (about 1 minute). Click **Go to resource** when it finishes.
- Azure **commits a workflow file** to your repository at `.github/workflows/azure-static-web-apps-<random-name>.yml`.
- Azure **adds a repository secret** named like `AZURE_STATIC_WEB_APPS_API_TOKEN_<RANDOM_NAME>`. This is the deployment token. You never need to copy it.
- That commit triggers the first deployment.

> ⚠️ Because Azure commits to your repository, run `git pull` on your computer before you push your next change.

## 10. Verify the GitHub Actions workflow

| | |
|---|---|
| **What are we doing?** | Watching the deployment run. |
| **Why?** | If the workflow fails, the site will not appear. |
| **Where?** | Your repository on GitHub → **Actions** tab |

1. Open your repository on GitHub.
2. Click the **Actions** tab.
3. You will see a run named after the Azure commit, under a workflow called **Azure Static Web Apps CI/CD**.
   - 🟡 yellow circle = running
   - ✅ green tick = success
   - ❌ red cross = failed
4. Click the run, then the **Build and Deploy Job**, to see the log. A successful log ends with lines similar to:

   ```text
   Status: Succeeded. Time: 12.3(s)
   Deployment Complete :)
   Visit your site at: https://<random-words>.azurestaticapps.net
   ```

![GitHub Actions run of Azure Static Web Apps CI/CD with a green success tick](../screenshots/deployment/08-github-actions-success.png)

It usually takes 1 to 3 minutes.

> ℹ️ This repository also contains a workflow called **Validate repository**. It only checks the documentation and config files. It does not deploy anything. A second, optional workflow, **Deploy to Azure Static Web Apps (manual)**, only runs if you start it yourself and is used by the [CLI guide](azure-cli-deployment.md). You can ignore it here.

## 11. Get the public URL

1. Go back to the [Azure Portal](https://portal.azure.com) → your Static Web App (search for its name).
2. On the **Overview** page, find **URL** (for example `https://lively-river-0a1b2c3d4.6.azurestaticapps.net`).

![Static Web App overview page with the public URL highlighted](../screenshots/deployment/09-overview-url.png)

You can also get it with Azure CLI:

```powershell
az staticwebapp show --name swa-first-deployment-<yourname> --resource-group rg-azure-workshop --query "defaultHostname" --output tsv
```

## 12. Test the deployed application

1. Click the URL (or paste it into your browser).
2. Check:
   - ✅ The page **"Welcome to your first Azure deployment!"** appears.
   - ✅ The badge at the top right says **Live on Azure**.
   - ✅ Typing your name and clicking **Show welcome** shows a message.
   - ✅ The address starts with `https://` and shows a padlock.
   - ✅ Visiting `<your-url>/does-not-exist` shows the custom **404** page.
3. Open the URL on your phone too. The layout adapts to small screens.

![The deployed workshop application running on an azurestaticapps.net address](../screenshots/deployment/10-live-app.png)

🎉 **Congratulations! Your application is live on Microsoft Azure.**

## 13. Make a change and watch it redeploy

```powershell
git pull
```

Edit `application/index.html` (for example, change the `<h1>` text), save, then:

```powershell
git add application/index.html
git commit -m "Change the welcome heading"
git push
```

Watch the **Actions** tab. After the run succeeds, refresh your site (press **Ctrl+F5**).

---

## 14. What if something goes wrong?

| Symptom | Likely cause | Fix |
|---|---|---|
| Workflow fails with *"App Directory Location: '/application' is invalid"* or *"Could not find either 'build' or 'build:azure' node under 'scripts' in package.json"* | Wrong **App location**, or files not pushed | Make sure `application/index.html` exists in your GitHub repo. Edit the workflow file in `.github/workflows/azure-static-web-apps-*.yml`: set `app_location: "/application"` and `output_location: ""`. Commit; it reruns automatically. |
| Workflow fails with *"deployment_token was not provided"* or *"No matching Static Web App was found or the api key was invalid"* | The secret is missing or was reset | In the Azure Portal → your Static Web App → **Overview** → **Manage deployment token** → copy. In GitHub → **Settings** → **Secrets and variables** → **Actions** → update the `AZURE_STATIC_WEB_APPS_API_TOKEN_...` secret. Rerun the workflow. |
| No workflow run appears | Actions disabled (common on forks) | GitHub → **Actions** tab → **I understand my workflows, go ahead and enable them**. Then push any small change. |
| *"The content server has rejected the request with: BadRequest. Reason: The size of the app content was too large"* | App bigger than the Free plan limit (250 MB) | Not expected for this workshop. Remove large files. |
| Site shows *"Congratulations on your new site!"* / waiting page | First deployment not finished or failed | Check the **Actions** tab. |
| Site shows **404** | App location points at the wrong folder | Fix `app_location` as above. |
| Can't choose plan **Free** | Free plan quota reached in the subscription, or policy restrictions | Delete old Static Web Apps you do not need, or ask your instructor. |
| `git push` rejected (*"fetch first"*) | Azure committed the workflow file | Run `git pull`, then `git push`. |

More: [Troubleshooting guide](../docs/troubleshooting.md#deployment-workflow-failure) · [Official troubleshooting](https://learn.microsoft.com/en-us/azure/static-web-apps/troubleshooting)

## 15. Clean up

When the workshop is over:

1. Azure Portal → search **Resource groups** → `rg-azure-workshop` → **Delete resource group** → type the name to confirm → **Delete**.
2. (Optional) In GitHub, delete the workflow file Azure added, or delete the repository: **Settings** → bottom of page → **Delete this repository**.

![Delete resource group confirmation dialog](../screenshots/deployment/12-delete-resource-group.png)

Full cleanup instructions: [Cost and security guide](../docs/cost-and-security.md#5-cleanup-delete-everything-you-created).

---

✅ **Done!** Want to try the command-line way too? → [Deploy with Azure CLI](azure-cli-deployment.md)
