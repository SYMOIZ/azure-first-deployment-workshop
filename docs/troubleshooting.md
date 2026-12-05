# Troubleshooting guide

[⬅ Main README](../README.md)

Find your problem in the list, then follow the steps **in order**. Stop as soon as it works.

- [Azure CLI command not recognized](#azure-cli-command-not-recognized)
- [Azure login not opening](#azure-login-not-opening)
- [Wrong Microsoft account selected](#wrong-microsoft-account-selected)
- [No subscription found](#no-subscription-found)
- [Subscription disabled](#subscription-disabled)
- [Git is not recognized](#git-is-not-recognized)
- [GitHub authentication issues](#github-authentication-issues)
- [Deployment workflow failure](#deployment-workflow-failure)
- [Azure Static Web Apps deployment errors](#azure-static-web-apps-deployment-errors)
- [Application URL not working](#application-url-not-working)
- [PowerShell says "running scripts is disabled"](#powershell-says-running-scripts-is-disabled)
- [Still stuck?](#still-stuck)

---

## Azure CLI command not recognized

**Symptom:**

```text
az : The term 'az' is not recognized as the name of a cmdlet, function, script file, or operable program.
```

**Fix:**

1. **Close every** PowerShell / Terminal window, including terminals inside Antigravity or VS Code. Open a new one and try `az version`.
2. Check the install folder exists:

   ```powershell
   Test-Path "C:\Program Files\Microsoft SDKs\Azure\CLI2\wbin\az.cmd"
   ```

   - `False` → Azure CLI is not installed. Follow [Install Azure CLI](../prerequisites/install-azure-cli.md).
   - `True` → the folder is not on your PATH yet. **Restart Windows**.
3. Still failing? Reinstall with the MSI: <https://aka.ms/installazurecliwindowsx64>.

## Azure login not opening

**Symptom:** `az login` waits, but no window or browser appears.

1. Look for a sign-in window hidden **behind** other windows or flashing on the taskbar.
2. Press **Ctrl+C** to cancel, then use device code sign-in:

   ```powershell
   az login --use-device-code
   ```

   Open <https://aka.ms/devicelogin> in any browser, enter the code shown in **your** terminal, sign in.
3. On Windows, if the Windows account window misbehaves, switch to browser sign-in:

   ```powershell
   az account clear
   az config set core.enable_broker_on_windows=false
   az login
   ```

4. On a school/company network, sign-in pages may be blocked. Try a phone hotspot.

## Wrong Microsoft account selected

**Symptom:** `az account show` shows a different email than expected, or the Portal shows someone else's directory.

**Azure CLI:**

```powershell
az logout
az login
```

In the sign-in window choose **Use another account** and type the correct email.

**Azure Portal:** profile picture (top right) → **Sign out**, then sign in again. Or use an **InPrivate/Incognito** window.

**Tip:** use a separate browser profile for each Microsoft account.

## No subscription found

**Symptom:** `No subscriptions found for <email>.` or an empty `az account list`.

1. Check you signed in with the account you **registered** with (see above).
2. Just registered? Wait 15 minutes, then `az login` again.
3. Your subscription may be in another tenant (directory):
   - Azure Portal → profile picture → **Switch directory** → see which directory shows your subscription.
   - Find its tenant ID: search **Microsoft Entra ID** → **Overview** → **Tenant ID**.
   - Run `az login --tenant "<TENANT_ID>"`.
4. Check the Portal's **Subscriptions** page with the filter set to all subscriptions.
5. Nothing there? Registration may not have finished. Repeat the [account guide](../account-setup/README.md).

## Subscription disabled

**Symptom:** `State` is `Disabled`, or errors such as `The subscription '...' is disabled and therefore marked as read only`.

Why it happens:

- **Azure for Students:** the US$100 credit is used up, the 12 months ended, or the yearly renewal was not completed.
- **Azure free account:** the 30 days ended or the US$200 credit is used up.
- Billing or verification issue.

What to do:

1. **Students:** Azure Portal → search **Education** → check credit/renewal. You may be able to renew if you are still a student.
2. **Free account:** Microsoft lets you move to pay-as-you-go. **Do not do this just for the workshop.** Ask the instructor about pairing with another participant.
3. Billing issues: Azure Portal → **Subscriptions** → your subscription → look for a banner explaining the reason, or **Help + support**.

Official: [Reactivate a disabled Azure subscription](https://learn.microsoft.com/en-us/azure/cost-management-billing/manage/subscription-disabled).

## Git is not recognized

**Symptom:** `git : The term 'git' is not recognized...`

1. Close and reopen PowerShell.
2. Install Git: `winget install --exact --id Git.Git`, or download from <https://git-scm.com/downloads/win>.
3. Restart Windows if it still fails.

## GitHub authentication issues

| Symptom | Fix |
|---|---|
| `git push` asks for a **password** and then fails with *"Support for password authentication was removed"* | GitHub does not accept account passwords for Git. Make sure Git for Windows is installed with **Git Credential Manager** (default). Run `git credential-manager --version`. Then `git push` again and choose **Sign in with your browser**. |
| Wrong GitHub account used | Windows: **Credential Manager** → **Windows Credentials** → remove entries for `git:https://github.com`, then push again. |
| `remote: Permission to <user>/<repo>.git denied` | You are pushing to someone else's repository. Check `git remote -v` and use `git remote set-url origin https://github.com/<YOUR_USERNAME>/azure-first-deployment-workshop.git`. |
| `! [rejected] main -> main (fetch first)` | GitHub has commits you do not have (Azure added a workflow). Run `git pull`, then `git push`. |
| `src refspec main does not match any` | Nothing committed yet, or your branch is called `master`. Run `git add .`, `git commit -m "Initial commit"`, `git branch -M main`, then push. |
| Azure Portal cannot see your repository | In GitHub: **Settings** → **Applications** → **Authorized OAuth Apps** → **Azure Static Web Apps** → grant access to the organization, or revoke and sign in again from the Portal. |

## Deployment workflow failure

Open GitHub → your repository → **Actions** → the failed run (❌) → **Build and Deploy Job** → expand the red step and read the **last 20 lines**.

| Message in the log | Fix |
|---|---|
| `App Directory Location: '...' is invalid` or `Could not detect the language from repo` | Wrong `app_location`. Edit `.github/workflows/azure-static-web-apps-*.yml`: `app_location: "/application"`, `api_location: ""`, `output_location: ""`. Commit and push. |
| `deployment_token was not provided` | The secret referenced in the workflow does not exist. Check the secret name in **Settings → Secrets and variables → Actions** matches the `secrets.` name in the workflow. |
| `No matching Static Web App was found or the api key was invalid` | Token was reset or belongs to another app. Copy a fresh token from the Portal (**Manage deployment token**) into the GitHub secret. |
| Workflow never starts | **Actions** tab → enable workflows (forks have them disabled by default). Check the workflow's `branches:` matches `main`. |
| `The AZURE_STATIC_WEB_APPS_API_TOKEN secret is not set` | You started the **manual** workflow without setting its secret. See [CLI deployment guide](../deployment/azure-cli-deployment.md#optional-deploy-from-github-actions-manual-workflow). |

To rerun: open the run → **Re-run jobs** → **Re-run failed jobs**.

## Azure Static Web Apps deployment errors

| Error | Fix |
|---|---|
| Cannot select **Free** plan / quota error | Your subscription has reached the limit of Free Static Web Apps. Delete unused ones (search **Static Web Apps** in the Portal). See [quotas](https://learn.microsoft.com/en-us/azure/static-web-apps/quotas). |
| `LocationNotAvailableForResourceType` | Choose a supported region (e.g. `eastus2`, `westeurope`, `eastasia`); the error lists allowed ones. |
| `RequestDisallowedByPolicy` | Your organization's Azure Policy blocks it. Use your personal subscription or ask your administrator. |
| `The subscription is not registered to use namespace 'Microsoft.Web'` | Run `az provider register --namespace Microsoft.Web`, wait a few minutes, retry. |
| App content too large | Free plan max app size is 250 MB. Remove large files. |

## Application URL not working

| What you see | Fix |
|---|---|
| "Congratulations on your new site" / waiting page | Deployment not finished or failed. Check the **Actions** tab. |
| 404 page | Files deployed from the wrong folder. Check `app_location` is `/application` (see above). |
| Old version of the page | Press **Ctrl+F5**, or open an InPrivate window. Wait for the latest workflow to finish. |
| "This site can't be reached" / DNS error | Check the URL is copied exactly from the Portal Overview page. New sites can take a minute or two. |
| Works on Wi-Fi but not at university | The network may block it. Try mobile data. |
| Button does nothing | Press **F12** → **Console** for errors. Make sure `script.js` was deployed (open `<your-url>/script.js`). |

## PowerShell says "running scripts is disabled"

**Symptom:** `... cannot be loaded because running scripts is disabled on this system.`

Run the workshop script like this (affects only this one run):

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\verify-azure-cli.ps1
```

For `npx`, use `npx.cmd` instead of `npx`.

## Still stuck?

1. Read the **exact** error message; search it on <https://learn.microsoft.com>.
2. Ask your instructor. Share the error **text**, but **remove** emails, IDs and tokens first.
3. Official Azure help: Azure Portal → **?** (Help + support).
