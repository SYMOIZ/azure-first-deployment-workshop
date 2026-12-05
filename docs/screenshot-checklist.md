# Screenshot checklist (for maintainers)

[⬅ Main README](../README.md)

This repository must **never** contain fake screenshots that pretend to show a real Azure account.

- **✅ Real capture**: a real screenshot of a **public** page or of the sample app, taken while building this repository (December 2026).
- **⏳ Placeholder**: a clearly labelled image that says *SCREENSHOT PLACEHOLDER: NOT A REAL SCREENSHOT*. It describes what must be captured. A maintainer must replace it with a real screenshot taken from a real account.

**Status:** 4 real captures, **35 placeholders still need manual capture**.

## How to capture and replace a screenshot

1. Use a **dedicated workshop/demo account**, not your personal one, if possible.
2. Set browser zoom to 100% and the window to about **1280 × 800**.
3. Use **Windows + Shift + S** (Snipping Tool) to capture the window or region.
4. **Hide sensitive information** listed in the "Blur / hide" column. Do **not** use a highlighter pen (it is see-through). Use a solid rectangle or a strong blur in an editor (for example Paint: draw a filled rectangle). Then check the result zoomed in.
5. Optionally add a red rectangle to highlight the button or field the step talks about.
6. Save as **PNG** with **exactly the same file name and folder** as the placeholder (overwrite it). The guides already link to these paths, so no Markdown changes are needed.
7. Update the **Status** column in this file from ⏳ to ✅.
8. Run `node scripts/validate-repo.mjs` to confirm all image paths still resolve.

### Never include

- Passwords, verification codes, QR codes for MFA.
- Deployment tokens (do not open **Manage deployment token** while capturing), access tokens, keys.
- Full subscription IDs or tenant IDs.
- Card numbers, billing addresses, phone numbers, dates of birth.
- Private emails, names of real participants, browser bookmarks/tabs with private data.

## Checklist

| Status | Screenshot | File path | What to capture | Must be visible | Blur / hide | Used in |
|---|---|---|---|---|---|---|
| ⏳ Placeholder | Azure Portal home | [`screenshots/account-setup/01-portal-home.png`](../screenshots/account-setup/01-portal-home.png) | https://portal.azure.com home page right after signing in | Top search bar, Azure services row, Resources section | Email address, name, profile picture, directory/tenant name (top right) | account-setup/README.md, azure-for-students.md |
| ⏳ Placeholder | Subscriptions list | [`screenshots/account-setup/02-subscriptions-page.png`](../screenshots/account-setup/02-subscriptions-page.png) | Portal > Subscriptions, with the workshop subscription | Subscription name, Status = Active, Offer column if shown | Subscription ID column, Email address, name, profile picture | azure-for-students.md, azure-free-trial.md |
| ⏳ Placeholder | Cost analysis | [`screenshots/account-setup/03-cost-management.png`](../screenshots/account-setup/03-cost-management.png) | Portal > Cost Management > Cost analysis for the subscription | Accumulated cost chart, scope selector | Subscription ID in the scope/breadcrumb, Email address, name, profile picture | azure-free-trial.md, docs/cost-and-security.md |
| ✅ Real capture | Azure for Students landing page | [`screenshots/azure-students/01-landing-page.png`](../screenshots/azure-students/01-landing-page.png) | https://azure.microsoft.com/en-us/free/students/ | Offer summary and the Start free button | Nothing sensitive (public page) | azure-for-students.md |
| ⏳ Placeholder | Microsoft sign-in | [`screenshots/azure-students/02-sign-in.png`](../screenshots/azure-students/02-sign-in.png) | Microsoft sign-in page reached from Start free | Email field and Create one link | Any pre-filled email address | azure-for-students.md |
| ⏳ Placeholder | Student verification | [`screenshots/azure-students/03-verification.png`](../screenshots/azure-students/03-verification.png) | Academic verification step asking for the school email | School email field and Verify button | School email address, school name if identifying | azure-for-students.md |
| ⏳ Placeholder | Student profile form | [`screenshots/azure-students/04-profile-form.png`](../screenshots/azure-students/04-profile-form.png) | About you / profile form with phone verification | Country, name and phone verification fields (empty or test values) | Name, date of birth, phone number | azure-for-students.md |
| ⏳ Placeholder | Sign-up complete | [`screenshots/azure-students/05-activation-complete.png`](../screenshots/azure-students/05-activation-complete.png) | Confirmation page after accepting the offer agreement | Success message and Go to Azure portal button | Email address, name, profile picture | azure-for-students.md |
| ⏳ Placeholder | Education Hub overview | [`screenshots/azure-students/06-education-hub.png`](../screenshots/azure-students/06-education-hub.png) | Portal > Education > Overview | Credit remaining and expiry date | Email address, name, profile picture, subscription ID, exact credit amount if preferred | azure-for-students.md |
| ✅ Real capture | Azure free account landing page | [`screenshots/azure-free-trial/01-landing-page.png`](../screenshots/azure-free-trial/01-landing-page.png) | https://azure.microsoft.com/en-us/pricing/purchase-options/azure-account | Free account vs pay-as-you-go columns and Try Azure for free button | Nothing sensitive (public page) | azure-free-trial.md |
| ⏳ Placeholder | Microsoft sign-in (free account) | [`screenshots/azure-free-trial/02-sign-in.png`](../screenshots/azure-free-trial/02-sign-in.png) | Sign-in page reached from Try Azure for free | Email field, Create one link, GitHub sign-in option | Any pre-filled email address | azure-free-trial.md |
| ⏳ Placeholder | Profile form | [`screenshots/azure-free-trial/03-profile.png`](../screenshots/azure-free-trial/03-profile.png) | Your profile step of the sign-up | Country/Region, name, email, phone fields | All personal values (use a blank form or blur) | azure-free-trial.md |
| ⏳ Placeholder | Phone verification | [`screenshots/azure-free-trial/04-identity-phone.png`](../screenshots/azure-free-trial/04-identity-phone.png) | Identity verification by phone step | Text me / Call me options, code field | Phone number, verification code | azure-free-trial.md |
| ⏳ Placeholder | Card verification | [`screenshots/azure-free-trial/05-card-verification.png`](../screenshots/azure-free-trial/05-card-verification.png) | Identity verification by card step | Card form layout and the explanation text about the temporary authorization | ALL card details and billing address (capture the EMPTY form only) | azure-free-trial.md |
| ⏳ Placeholder | Agreement | [`screenshots/azure-free-trial/06-agreement.png`](../screenshots/azure-free-trial/06-agreement.png) | Agreement step with checkbox and Sign up button | Agreement checkbox, links to terms, Sign up button | Email address, name, profile picture | azure-free-trial.md |
| ⏳ Placeholder | Portal welcome (new account) | [`screenshots/azure-free-trial/07-portal-welcome.png`](../screenshots/azure-free-trial/07-portal-welcome.png) | First visit to https://portal.azure.com after sign-up | Welcome dialog or Quickstart center | Email address, name, profile picture, tenant name | azure-free-trial.md |
| ⏳ Placeholder | Credit remaining | [`screenshots/azure-free-trial/08-credits-remaining.png`](../screenshots/azure-free-trial/08-credits-remaining.png) | Subscription > Overview showing free trial credit and days left | Credit remaining / days remaining banner | Subscription ID, Email address, name, profile picture | azure-free-trial.md |
| ⏳ Placeholder | Create budget | [`screenshots/azure-free-trial/09-budget-alert.png`](../screenshots/azure-free-trial/09-budget-alert.png) | Cost Management > Budgets > + Add form | Name, amount, reset period, alert conditions | Email recipients, subscription ID | azure-free-trial.md |
| ✅ Real capture | Azure CLI install docs | [`screenshots/cli-installation/01-docs-page.png`](../screenshots/cli-installation/01-docs-page.png) | https://learn.microsoft.com/en-us/cli/azure/install-azure-cli-windows | Page title and the install options | Nothing sensitive (public page) | install-azure-cli.md |
| ⏳ Placeholder | winget install | [`screenshots/cli-installation/02-winget-install.png`](../screenshots/cli-installation/02-winget-install.png) | PowerShell running: winget install --exact --id Microsoft.AzureCLI | Command and 'Successfully installed' | User name in the prompt path (C:\Users\<name>) if preferred | install-azure-cli.md |
| ⏳ Placeholder | az version | [`screenshots/cli-installation/03-az-version.png`](../screenshots/cli-installation/03-az-version.png) | PowerShell after reopening: az version | JSON output with azure-cli version | User name in the prompt path if preferred | install-azure-cli.md |
| ⏳ Placeholder | git --version | [`screenshots/cli-installation/04-git-version.png`](../screenshots/cli-installation/04-git-version.png) | PowerShell: git --version | Git version output | User name in the prompt path if preferred | windows-setup.md |
| ⏳ Placeholder | az login sign-in window | [`screenshots/cli-login/01-az-login-browser.png`](../screenshots/cli-login/01-az-login-browser.png) | Windows account picker (WAM) or browser sign-in opened by az login | Account selection screen | Email addresses, profile pictures | connect-azure-cli.md |
| ⏳ Placeholder | Subscription selector | [`screenshots/cli-login/02-subscription-selector.png`](../screenshots/cli-login/02-subscription-selector.png) | PowerShell subscription/tenant selector shown after az login | Numbered list and 'Select a subscription and tenant' prompt | Subscription IDs, tenant names | connect-azure-cli.md |
| ⏳ Placeholder | az account show | [`screenshots/cli-login/03-az-account-show.png`](../screenshots/cli-login/03-az-account-show.png) | PowerShell: az account show | name, state = Enabled, isDefault | id, tenantId, homeTenantId, user.name, tenantDefaultDomain | connect-azure-cli.md |
| ⏳ Placeholder | az account list table | [`screenshots/cli-login/04-account-list-table.png`](../screenshots/cli-login/04-account-list-table.png) | PowerShell: az account list --output table | Name, State, IsDefault columns | SubscriptionId and TenantId columns | connect-azure-cli.md |
| ✅ Real capture | Local preview of the app | [`screenshots/deployment/00-local-preview.png`](../screenshots/deployment/00-local-preview.png) | application/index.html opened in a browser | Whole page | Nothing sensitive | README.md |
| ⏳ Placeholder | GitHub new repository | [`screenshots/deployment/01-github-new-repo.png`](../screenshots/deployment/01-github-new-repo.png) | https://github.com/new with the name filled in | Repository name, Public, unticked README/.gitignore/license | Username/avatar if preferred | azure-static-web-apps.md |
| ⏳ Placeholder | Repository with files | [`screenshots/deployment/02-repo-pushed.png`](../screenshots/deployment/02-repo-pushed.png) | Repository page after git push | Folder list (application, deployment, ...) | Username/avatar if preferred | azure-static-web-apps.md |
| ⏳ Placeholder | Static Web Apps page | [`screenshots/deployment/03-create-static-web-app.png`](../screenshots/deployment/03-create-static-web-app.png) | Portal > Static Web Apps list with + Create | + Create button | Email address, name, profile picture | azure-static-web-apps.md |
| ⏳ Placeholder | Create Static Web App: Basics | [`screenshots/deployment/04-basics-tab.png`](../screenshots/deployment/04-basics-tab.png) | Basics tab filled in | Subscription, Resource group rg-azure-workshop, Name, Plan type Free, Source GitHub | Subscription ID if displayed, Email address, name, profile picture | azure-static-web-apps.md |
| ⏳ Placeholder | Authorize Azure Static Web Apps | [`screenshots/deployment/05-github-authorize.png`](../screenshots/deployment/05-github-authorize.png) | GitHub OAuth authorization screen | App name and Authorize button | GitHub username/avatar if preferred | azure-static-web-apps.md |
| ⏳ Placeholder | Build details | [`screenshots/deployment/06-build-details.png`](../screenshots/deployment/06-build-details.png) | Build Details section | Build Presets Custom, App location /application, empty Api and Output location | Organization name if preferred | azure-static-web-apps.md |
| ⏳ Placeholder | Review + create | [`screenshots/deployment/07-review-create.png`](../screenshots/deployment/07-review-create.png) | Review + create tab | Summary with Plan Free and App location | Subscription ID, Email address, name, profile picture | azure-static-web-apps.md |
| ⏳ Placeholder | GitHub Actions success | [`screenshots/deployment/08-github-actions-success.png`](../screenshots/deployment/08-github-actions-success.png) | Actions tab with a green Azure Static Web Apps CI/CD run | Workflow name, green tick, run duration | Username/avatar if preferred | azure-static-web-apps.md |
| ⏳ Placeholder | Static Web App overview URL | [`screenshots/deployment/09-overview-url.png`](../screenshots/deployment/09-overview-url.png) | Static Web App > Overview | URL field (highlight it), Status | Subscription ID, deployment token (never open Manage deployment token while capturing) | azure-static-web-apps.md |
| ⏳ Placeholder | Live application | [`screenshots/deployment/10-live-app.png`](../screenshots/deployment/10-live-app.png) | The deployed site on *.azurestaticapps.net | Address bar with https and the 'Live on Azure' badge | Participant name typed in the form if real | azure-static-web-apps.md |
| ⏳ Placeholder | swa deploy output | [`screenshots/deployment/11-cli-deploy-output.png`](../screenshots/deployment/11-cli-deploy-output.png) | PowerShell output of the swa deploy command | 'Project deployed to https://...' line | Any token (it should never be printed), user name in path | azure-cli-deployment.md |
| ⏳ Placeholder | Delete resource group | [`screenshots/deployment/12-delete-resource-group.png`](../screenshots/deployment/12-delete-resource-group.png) | Delete resource group confirmation panel | Typed name and Delete button | Subscription ID, Email address, name, profile picture | azure-static-web-apps.md, docs/cost-and-security.md |

## Folder layout

```text
screenshots/
├── account-setup/      Portal home, subscriptions, cost management
├── azure-students/     Azure for Students sign-up
├── azure-free-trial/   Azure free account sign-up
├── cli-installation/   Installing Azure CLI and Git
├── cli-login/          az login and subscription selection
└── deployment/         GitHub, Static Web App creation, GitHub Actions, live app, cleanup
```
