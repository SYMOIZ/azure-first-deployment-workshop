# Deploy with Azure CLI and the Static Web Apps CLI (alternative)

[⬅ Portal deployment guide](azure-static-web-apps.md) · [Main README](../README.md)

This is the **command-line** way to deploy the same application. It is optional. If you are a complete beginner, do the [Portal + GitHub guide](azure-static-web-apps.md) first.

**Official documentation:**
- [`az staticwebapp` command reference](https://learn.microsoft.com/en-us/cli/azure/staticwebapp)
- [`az staticwebapp secrets` command reference](https://learn.microsoft.com/en-us/cli/azure/staticwebapp/secrets)
- [Deploy a static web app with the Azure Static Web Apps CLI](https://learn.microsoft.com/en-us/azure/static-web-apps/static-web-apps-cli-deploy)
- [Static Web Apps CLI documentation](https://azure.github.io/static-web-apps-cli/)

> **Facts checked:** December 2026, against the pages above (Azure CLI 2.9x, Static Web Apps CLI 2.x).

---

## What are we doing?

1. Creating a **resource group** and a **Static Web App (Free plan)** with Azure CLI.
2. Getting the app's **deployment token** (a secret that allows uploads).
3. Uploading the `application` folder with the **Static Web Apps CLI** (`swa`).
4. (Optional) Doing the same upload from **GitHub Actions** with a manually started workflow.

## Why?

- You see exactly what the Portal does behind the scenes.
- Commands can be repeated, shared and automated.
- It works without connecting Azure to GitHub.

## Before you start

| Requirement | Check with |
|---|---|
| Azure CLI installed | `az version` ([guide](../prerequisites/install-azure-cli.md)) |
| Signed in, correct subscription | `az account show --output table` ([guide](../prerequisites/connect-azure-cli.md)) |
| Node.js 18 or newer (for the SWA CLI) | `node --version` ([install](../prerequisites/windows-setup.md#5-only-for-the-cli-deployment-guide-install-nodejs-lts)) |
| You are in the repository folder | `Test-Path .\application\index.html` returns `True` |

---

## Step 1: Choose names (variables)

| | |
|---|---|
| **What?** | Saving the names we will reuse in PowerShell variables. |
| **Why?** | Fewer typing mistakes. |

```powershell
$resourceGroup = "rg-azure-workshop"
$location      = "eastus2"
$appName       = "swa-cli-<yourname>"   # letters, numbers and hyphens only
```

Replace `<yourname>` (and the `< >`). Variables only last while this PowerShell window is open. If you open a new window, run these lines again.

**About the region:** Static Web Apps are only offered in some regions for the app's metadata (your site is still served worldwide). `eastus2`, `centralus`, `westus2`, `westeurope` and `eastasia` are commonly available. If you pick one that is not supported, the error message lists the allowed regions.

## Step 2: Create a resource group

```powershell
az group create --name $resourceGroup --location $location --output table
```

**Expected:**

```text
Location    Name
----------  -----------------
eastus2     rg-azure-workshop
```

If `rg-azure-workshop` already exists from the Portal guide, that is fine; it is reused.

## Step 3: Create the Static Web App (Free plan)

```powershell
az staticwebapp create `
  --name $appName `
  --resource-group $resourceGroup `
  --location $location `
  --sku Free `
  --output table
```

> The backtick `` ` `` at the end of a line means "the command continues on the next line" in PowerShell. Make sure there is **no space after it**. Or type it all on one line without the backticks.

We do **not** pass `--source`, so Azure does not connect to GitHub. We will upload the files ourselves.

**Expected:** a table with your app name and a `DefaultHostname` like `happy-sand-0a1b2c3d4.6.azurestaticapps.net`.

✅ **Verify:**

```powershell
az staticwebapp show --name $appName --resource-group $resourceGroup --query "{name:name, sku:sku.name, url:defaultHostname}" --output table
```

`Sku` must be **Free**.

## Step 4: Get the deployment token (keep it secret!)

```powershell
$env:SWA_CLI_DEPLOYMENT_TOKEN = az staticwebapp secrets list --name $appName --resource-group $resourceGroup --query "properties.apiKey" --output tsv
```

This stores the token in an **environment variable** for this window only. The Static Web Apps CLI reads `SWA_CLI_DEPLOYMENT_TOKEN` automatically, so the token never appears on screen or in your command history.

Check it was set **without printing it**:

```powershell
if ($env:SWA_CLI_DEPLOYMENT_TOKEN) { "Token is set" } else { "Token is EMPTY - check the app name" }
```

> 🔒 **Never** paste the token into chat, an issue, a screenshot, or a file you commit. Anyone with it can replace your website. If it leaks, reset it: Azure Portal → your Static Web App → **Overview** → **Manage deployment token** → **Reset token**.

## Step 5: Deploy with the Static Web Apps CLI

```powershell
npx --yes @azure/static-web-apps-cli@2 deploy ./application --env production
```

| Part | Meaning |
|---|---|
| `npx --yes` | Downloads and runs a Node.js tool without installing it permanently. |
| `@azure/static-web-apps-cli@2` | Microsoft's official Static Web Apps CLI, version 2.x. Its command name is `swa`. |
| `deploy ./application` | Upload the contents of the `application` folder. |
| `--env production` | Deploy to the live (production) site. Without it, the CLI deploys to a **preview** environment with a different URL. |

**Expected:** output ending with something like:

```text
✔ Project deployed to https://happy-sand-0a1b2c3d4.6.azurestaticapps.net 🚀
```

![PowerShell output of swa deploy showing the deployed URL](../screenshots/deployment/11-cli-deploy-output.png)

> Prefer installing once? `npm install -g @azure/static-web-apps-cli`, then use `swa deploy ./application --env production`.

## Step 6: Get the URL and test

```powershell
$url = "https://" + (az staticwebapp show --name $appName --resource-group $resourceGroup --query "defaultHostname" --output tsv)
$url
Start-Process $url
```

The site opens in your browser. Test it the same way as in the [Portal guide, step 12](azure-static-web-apps.md#12-test-the-deployed-application).

When finished with the token, remove it from the window:

```powershell
Remove-Item Env:\SWA_CLI_DEPLOYMENT_TOKEN
```

---

## Optional: deploy from GitHub Actions (manual workflow)

This repository includes [`.github/workflows/deploy-static-web-app-manual.yml`](../.github/workflows/deploy-static-web-app-manual.yml). It deploys the `application` folder to the app you created above, **only when you start it yourself**. It uses the official [`Azure/static-web-apps-deploy@v1`](https://github.com/Azure/static-web-apps-deploy) action.

It needs a repository secret named `AZURE_STATIC_WEB_APPS_API_TOKEN`.

**Set the secret with GitHub CLI** (install: `winget install --exact --id GitHub.cli`, then `gh auth login`). Run inside your repository folder:

```powershell
az staticwebapp secrets list --name $appName --resource-group $resourceGroup --query "properties.apiKey" --output tsv | gh secret set AZURE_STATIC_WEB_APPS_API_TOKEN
```

The token goes straight from Azure CLI into GitHub's encrypted secret store without being shown.

**Or set it in the browser:** Azure Portal → your Static Web App → **Overview** → **Manage deployment token** → copy. GitHub → your repository → **Settings** → **Secrets and variables** → **Actions** → **New repository secret** → Name `AZURE_STATIC_WEB_APPS_API_TOKEN` → paste → **Add secret**.

**Run the workflow:**

```powershell
gh workflow run deploy-static-web-app-manual.yml
gh run watch
```

Or in GitHub: **Actions** → **Deploy to Azure Static Web Apps (manual)** → **Run workflow** → **Run workflow**.

> ⚠️ Use **either** the Portal guide **or** this CLI guide for a given Static Web App. Each app has its own token. The Portal-created app uses the secret `AZURE_STATIC_WEB_APPS_API_TOKEN_<RANDOM_NAME>`; this manual workflow uses `AZURE_STATIC_WEB_APPS_API_TOKEN`.

---

## Clean up

Delete everything in the resource group (both the Portal and CLI apps, if you used the same group):

```powershell
az group delete --name $resourceGroup --yes
```

Delete only the CLI app:

```powershell
az staticwebapp delete --name $appName --resource-group $resourceGroup --yes
```

Check nothing is left:

```powershell
az resource list --resource-group $resourceGroup --output table
az group list --output table
```

If you added the GitHub secret, remove it:

```powershell
gh secret delete AZURE_STATIC_WEB_APPS_API_TOKEN
```

---

## What if something goes wrong?

| Error | Cause | Fix |
|---|---|---|
| `az : The term 'az' is not recognized` | CLI not installed or old window | [Install guide](../prerequisites/install-azure-cli.md); reopen PowerShell. |
| `Please run 'az login' to setup account.` | Not signed in | `az login` |
| `(LocationNotAvailableForResourceType)` | Region does not support Static Web Apps | Use a region from the error message, e.g. `$location = "westeurope"`. |
| `(ResourceGroupNotFound)` | Step 2 skipped or a typo | Run step 2; check `$resourceGroup`. |
| `The subscription ... is disabled` | Credit or offer ended | See [subscription disabled](../docs/troubleshooting.md#subscription-disabled). |
| Static Web App name already taken / invalid | Names must be valid and unique in the resource group | Choose another `$appName` using letters, numbers and hyphens. |
| `npx : The term 'npx' is not recognized` | Node.js not installed | Install Node.js LTS; reopen PowerShell. |
| `running scripts is disabled on this system` when running `npx` | PowerShell execution policy blocks `npx.ps1` | Use `npx.cmd --yes @azure/static-web-apps-cli@2 deploy ./application --env production`. |
| SWA CLI says the deployment token is missing/invalid | Variable empty, or new window | Repeat step 1 and step 4. |
| Site deployed to a different URL than expected | Missing `--env production` | Redeploy with `--env production`. |
| Workflow fails: *"AZURE_STATIC_WEB_APPS_API_TOKEN secret is not set"* | Secret missing | Set the secret as shown above. |

More: [Troubleshooting guide](../docs/troubleshooting.md).
