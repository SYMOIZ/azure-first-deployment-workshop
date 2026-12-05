# Screenshot gallery

[⬅ Main README](../README.md) · [Screenshot checklist (for maintainers)](../docs/screenshot-checklist.md)

Every screenshot used in the workshop, on one page, in the order you meet them.

- **✅ Real**: a real capture (public pages and the sample app).
- **⏳ Placeholder**: a labelled image describing what will be captured from a real account. It is replaced as screenshots are taken.

**Status:** 4 real, 35 placeholders.

## Jump to

- [1. Azure Portal and subscription](#1-azure-portal-and-subscription)
- [2. Azure for Students sign-up](#2-azure-for-students-sign-up)
- [3. Azure free account sign-up](#3-azure-free-account-sign-up)
- [4. Installing Azure CLI and Git](#4-installing-azure-cli-and-git)
- [5. Signing in with Azure CLI](#5-signing-in-with-azure-cli)
- [6. Deploying the application](#6-deploying-the-application)

## 1. Azure Portal and subscription

### ⏳ Azure Portal home

https://portal.azure.com home page right after signing in. Used in: account-setup/README.md, azure-for-students.md.

![Azure Portal home: https://portal.azure.com home page right after signing in](account-setup/01-portal-home.png)

### ⏳ Subscriptions list

Portal > Subscriptions, with the workshop subscription. Used in: azure-for-students.md, azure-free-trial.md.

![Subscriptions list: Portal > Subscriptions, with the workshop subscription](account-setup/02-subscriptions-page.png)

### ⏳ Cost analysis

Portal > Cost Management > Cost analysis for the subscription. Used in: azure-free-trial.md, docs/cost-and-security.md.

![Cost analysis: Portal > Cost Management > Cost analysis for the subscription](account-setup/03-cost-management.png)

[⬆ Back to top](#screenshot-gallery)

## 2. Azure for Students sign-up

### ✅ Azure for Students landing page

https://azure.microsoft.com/en-us/free/students/. Used in: azure-for-students.md.

![Azure for Students landing page: https://azure.microsoft.com/en-us/free/students/](azure-students/01-landing-page.png)

### ⏳ Microsoft sign-in

Microsoft sign-in page reached from Start free. Used in: azure-for-students.md.

![Microsoft sign-in: Microsoft sign-in page reached from Start free](azure-students/02-sign-in.png)

### ⏳ Student verification

Academic verification step asking for the school email. Used in: azure-for-students.md.

![Student verification: Academic verification step asking for the school email](azure-students/03-verification.png)

### ⏳ Student profile form

About you / profile form with phone verification. Used in: azure-for-students.md.

![Student profile form: About you / profile form with phone verification](azure-students/04-profile-form.png)

### ⏳ Sign-up complete

Confirmation page after accepting the offer agreement. Used in: azure-for-students.md.

![Sign-up complete: Confirmation page after accepting the offer agreement](azure-students/05-activation-complete.png)

### ⏳ Education Hub overview

Portal > Education > Overview. Used in: azure-for-students.md.

![Education Hub overview: Portal > Education > Overview](azure-students/06-education-hub.png)

[⬆ Back to top](#screenshot-gallery)

## 3. Azure free account sign-up

### ✅ Azure free account landing page

https://azure.microsoft.com/en-us/pricing/purchase-options/azure-account. Used in: azure-free-trial.md.

![Azure free account landing page: https://azure.microsoft.com/en-us/pricing/purchase-options/azure-account](azure-free-trial/01-landing-page.png)

### ⏳ Microsoft sign-in (free account)

Sign-in page reached from Try Azure for free. Used in: azure-free-trial.md.

![Microsoft sign-in (free account): Sign-in page reached from Try Azure for free](azure-free-trial/02-sign-in.png)

### ⏳ Profile form

Your profile step of the sign-up. Used in: azure-free-trial.md.

![Profile form: Your profile step of the sign-up](azure-free-trial/03-profile.png)

### ⏳ Phone verification

Identity verification by phone step. Used in: azure-free-trial.md.

![Phone verification: Identity verification by phone step](azure-free-trial/04-identity-phone.png)

### ⏳ Card verification

Identity verification by card step. Used in: azure-free-trial.md.

![Card verification: Identity verification by card step](azure-free-trial/05-card-verification.png)

### ⏳ Agreement

Agreement step with checkbox and Sign up button. Used in: azure-free-trial.md.

![Agreement: Agreement step with checkbox and Sign up button](azure-free-trial/06-agreement.png)

### ⏳ Portal welcome (new account)

First visit to https://portal.azure.com after sign-up. Used in: azure-free-trial.md.

![Portal welcome (new account): First visit to https://portal.azure.com after sign-up](azure-free-trial/07-portal-welcome.png)

### ⏳ Credit remaining

Subscription > Overview showing free trial credit and days left. Used in: azure-free-trial.md.

![Credit remaining: Subscription > Overview showing free trial credit and days left](azure-free-trial/08-credits-remaining.png)

### ⏳ Create budget

Cost Management > Budgets > + Add form. Used in: azure-free-trial.md.

![Create budget: Cost Management > Budgets > + Add form](azure-free-trial/09-budget-alert.png)

[⬆ Back to top](#screenshot-gallery)

## 4. Installing Azure CLI and Git

### ✅ Azure CLI install docs

https://learn.microsoft.com/en-us/cli/azure/install-azure-cli-windows. Used in: install-azure-cli.md.

![Azure CLI install docs: https://learn.microsoft.com/en-us/cli/azure/install-azure-cli-windows](cli-installation/01-docs-page.png)

### ⏳ winget install

PowerShell running: winget install --exact --id Microsoft.AzureCLI. Used in: install-azure-cli.md.

![winget install: PowerShell running: winget install --exact --id Microsoft.AzureCLI](cli-installation/02-winget-install.png)

### ⏳ az version

PowerShell after reopening: az version. Used in: install-azure-cli.md.

![az version: PowerShell after reopening: az version](cli-installation/03-az-version.png)

### ⏳ git --version

PowerShell: git --version. Used in: windows-setup.md.

![git --version: PowerShell: git --version](cli-installation/04-git-version.png)

[⬆ Back to top](#screenshot-gallery)

## 5. Signing in with Azure CLI

### ⏳ az login sign-in window

Windows account picker (WAM) or browser sign-in opened by az login. Used in: connect-azure-cli.md.

![az login sign-in window: Windows account picker (WAM) or browser sign-in opened by az login](cli-login/01-az-login-browser.png)

### ⏳ Subscription selector

PowerShell subscription/tenant selector shown after az login. Used in: connect-azure-cli.md.

![Subscription selector: PowerShell subscription/tenant selector shown after az login](cli-login/02-subscription-selector.png)

### ⏳ az account show

PowerShell: az account show. Used in: connect-azure-cli.md.

![az account show: PowerShell: az account show](cli-login/03-az-account-show.png)

### ⏳ az account list table

PowerShell: az account list --output table. Used in: connect-azure-cli.md.

![az account list table: PowerShell: az account list --output table](cli-login/04-account-list-table.png)

[⬆ Back to top](#screenshot-gallery)

## 6. Deploying the application

### ✅ Local preview of the app

application/index.html opened in a browser. Used in: README.md.

![Local preview of the app: application/index.html opened in a browser](deployment/00-local-preview.png)

### ⏳ GitHub new repository

https://github.com/new with the name filled in. Used in: azure-static-web-apps.md.

![GitHub new repository: https://github.com/new with the name filled in](deployment/01-github-new-repo.png)

### ⏳ Repository with files

Repository page after git push. Used in: azure-static-web-apps.md.

![Repository with files: Repository page after git push](deployment/02-repo-pushed.png)

### ⏳ Static Web Apps page

Portal > Static Web Apps list with + Create. Used in: azure-static-web-apps.md.

![Static Web Apps page: Portal > Static Web Apps list with + Create](deployment/03-create-static-web-app.png)

### ⏳ Create Static Web App: Basics

Basics tab filled in. Used in: azure-static-web-apps.md.

![Create Static Web App: Basics: Basics tab filled in](deployment/04-basics-tab.png)

### ⏳ Authorize Azure Static Web Apps

GitHub OAuth authorization screen. Used in: azure-static-web-apps.md.

![Authorize Azure Static Web Apps: GitHub OAuth authorization screen](deployment/05-github-authorize.png)

### ⏳ Build details

Build Details section. Used in: azure-static-web-apps.md.

![Build details: Build Details section](deployment/06-build-details.png)

### ⏳ Review + create

Review + create tab. Used in: azure-static-web-apps.md.

![Review + create: Review + create tab](deployment/07-review-create.png)

### ⏳ GitHub Actions success

Actions tab with a green Azure Static Web Apps CI/CD run. Used in: azure-static-web-apps.md.

![GitHub Actions success: Actions tab with a green Azure Static Web Apps CI/CD run](deployment/08-github-actions-success.png)

### ⏳ Static Web App overview URL

Static Web App > Overview. Used in: azure-static-web-apps.md.

![Static Web App overview URL: Static Web App > Overview](deployment/09-overview-url.png)

### ⏳ Live application

The deployed site on *.azurestaticapps.net. Used in: azure-static-web-apps.md.

![Live application: The deployed site on *.azurestaticapps.net](deployment/10-live-app.png)

### ⏳ swa deploy output

PowerShell output of the swa deploy command. Used in: azure-cli-deployment.md.

![swa deploy output: PowerShell output of the swa deploy command](deployment/11-cli-deploy-output.png)

### ⏳ Delete resource group

Delete resource group confirmation panel. Used in: azure-static-web-apps.md, docs/cost-and-security.md.

![Delete resource group: Delete resource group confirmation panel](deployment/12-delete-resource-group.png)

[⬆ Back to top](#screenshot-gallery)

