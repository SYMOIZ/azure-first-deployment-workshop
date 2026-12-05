# Azure First Deployment Workshop

> A complete beginner-friendly guide to creating an Azure account, configuring Azure CLI, connecting GitHub, and deploying your first application using Microsoft Azure.

![Validate repository](https://img.shields.io/badge/level-beginner-0078D4) ![Platform](https://img.shields.io/badge/platform-Windows%2010%20%7C%2011-0078D4) ![Cost](https://img.shields.io/badge/target-Static%20Web%20Apps%20Free%20plan-107C10)

You have never used Microsoft Azure? Perfect. This repository was written for you.

By the end of this workshop you will have a real website running on the internet, hosted by Microsoft Azure, with a public URL you can share with friends.

| 📸 [**See every screenshot on one page**](screenshots/README.md) | 🎓 [**Get Microsoft and Azure certifications for free**](#16-free-microsoft-and-azure-certifications) |
|---|---|

---

## Table of contents

1. [What you will learn](#1-what-you-will-learn)
2. [How the workshop flows](#2-how-the-workshop-flows)
3. [Before you start (prerequisites)](#3-before-you-start-prerequisites)
4. [Step 1: Choose and create your Azure account](#4-step-1-choose-and-create-your-azure-account)
5. [Step 2: Set up your Windows computer](#5-step-2-set-up-your-windows-computer)
6. [Step 3: Install Azure CLI](#6-step-3-install-azure-cli)
7. [Step 4: Connect Azure CLI to your account](#7-step-4-connect-azure-cli-to-your-account)
8. [Step 5: Deploy the application](#8-step-5-deploy-the-application)
9. [Cost and security warnings (read this!)](#9-cost-and-security-warnings-read-this)
10. [Cleanup after the workshop](#10-cleanup-after-the-workshop)
11. [Troubleshooting](#11-troubleshooting)
12. [Repository structure](#12-repository-structure)
13. [Glossary: words you will hear today](#13-glossary-words-you-will-hear-today)
14. [Official documentation](#14-official-documentation)
15. [For workshop maintainers](#15-for-workshop-maintainers)
16. [Free Microsoft and Azure certifications](#16-free-microsoft-and-azure-certifications)
17. [Screenshot gallery](#17-screenshot-gallery)

---

## 1. What you will learn

By the end of this workshop you will be able to:

- Explain, in simple words, what Microsoft Azure is.
- Choose the right Azure account type for you: **Azure for Students** or the **Azure free account**.
- Find your way around the **Azure Portal** (Azure's website for managing everything).
- Install **Git** and **Azure CLI** on Windows.
- Sign in to Azure from the command line and pick the right **subscription**.
- Put code on **GitHub**.
- Deploy a website to **Azure Static Web Apps** on the **Free** plan.
- Watch an automatic deployment run in **GitHub Actions**.
- Check your credits, avoid surprise charges, and **delete** what you created.

**Time needed:** about 2 to 3 hours for a complete beginner (account verification can take longer; see the account guides).

---

## 2. How the workshop flows

```text
START
  |
  v
Choose Azure Account
  |
  |---- Azure for Students   (no credit card, needs student verification)
  |
  |---- Azure Free Trial     (credit/debit card needed for identity verification)
  |
  v
Access Azure Portal
  |
  v
Install Azure CLI
  |
  v
Connect Azure Account
  |
  v
Create GitHub Repository
  |
  v
Deploy Application
  |
  v
Get Live Application URL
  |
  v
Clean up (delete what you created)
```

Follow the guides **in order**. Each guide ends with a "How do we verify success?" check. Do not move on until that check passes.

---

## 3. Before you start (prerequisites)

You need:

| Item | Required? | Notes |
|---|---|---|
| A Windows 10 or Windows 11 computer | Yes | macOS/Linux users can follow along; command differences are noted. |
| Internet access | Yes | Some university or company networks block sign-in pages. A phone hotspot is a good backup. |
| A mobile phone | Yes | Used for verification codes. |
| A personal email address | Yes | Used for your Microsoft account. |
| A university email address | Only for Azure for Students | Must be able to receive email at it during the workshop. |
| A credit or debit card | Only for the Azure free account | Used for identity verification. Prepaid cards are not accepted. |
| A GitHub account | Yes | Free. You can create it during the workshop. |
| Administrator rights on your computer | Recommended | Needed to install software. |

> **Tip for instructors:** Ask participants to create their Azure account **before** the workshop. Student verification and card checks can take time.

---

## 4. Step 1: Choose and create your Azure account

There are two ways to get a free start on Azure. **Pick only one.**

### Decision guide

```text
Are you currently a full-time student at an accredited
university/college, with access to your school email?
        |
   +----+-----+
   |          |
  YES         NO
   |          |
   v          v
Azure for   Do you have a credit or debit card
Students    (not prepaid) in your name?
                  |
             +----+----+
             |         |
            YES        NO
             |         |
             v         v
        Azure free   Ask your instructor. You can still follow
        account      the GitHub parts, or pair with someone.
```

| | **Azure for Students** | **Azure free account** |
|---|---|---|
| Who is it for? | Full-time students at an accredited institution | New Azure customers |
| Credit card needed? | **No** | **Yes** (identity verification, temporary small authorization) |
| Credit | US$100 (at the time of writing) | US$200 (at the time of writing) |
| How long the credit lasts | Up to 12 months, renewable each year while you are a student | 30 days |
| Free monthly amounts of popular services | Yes (12 months, new customers) | Yes (12 months, new customers; requires moving to pay-as-you-go to keep them after 30 days) |
| Always-free services | Yes | Yes |
| Full guide | [Azure for Students guide](account-setup/azure-for-students.md) | [Azure free account guide](account-setup/azure-free-trial.md) |

Not sure? Read the [account setup overview](account-setup/README.md) first.

> **Important:** Microsoft decides eligibility. A university email address alone does **not** guarantee Azure for Students approval. Offers and amounts change: always check the official pages linked in each guide.

---

## 5. Step 2: Set up your Windows computer

Install Git, a modern browser and (optionally) the Google Antigravity code editor.

👉 [Windows setup guide](prerequisites/windows-setup.md)

---

## 6. Step 3: Install Azure CLI

Azure CLI is a free program that lets you control Azure by typing commands.

👉 [Install Azure CLI on Windows](prerequisites/install-azure-cli.md)

Quick version (PowerShell):

```powershell
winget install --exact --id Microsoft.AzureCLI
```

Then **close and reopen** PowerShell and run:

```powershell
az version
```

You can also run the included check script:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\verify-azure-cli.ps1
```

---

## 7. Step 4: Connect Azure CLI to your account

👉 [Connect Azure CLI to your Azure account](prerequisites/connect-azure-cli.md)

Quick version:

```powershell
az login
az account list --output table
az account set --subscription "<SUBSCRIPTION_ID>"
az account show --output table
```

> Never share your password, verification codes, access tokens or deployment tokens with anyone, including instructors.

---

## 8. Step 5: Deploy the application

The sample website lives in the [`application/`](application/) folder. It is plain HTML, CSS and JavaScript. No frameworks, no build step, no paid dependencies.

**Main path (recommended for beginners):**
👉 [Deploy with Azure Static Web Apps and GitHub (Azure Portal)](deployment/azure-static-web-apps.md)

**Alternative path (command line):**
👉 [Deploy with Azure CLI and the Static Web Apps CLI](deployment/azure-cli-deployment.md)

Want to see the app before deploying? Open `application/index.html` in your browser by double-clicking it.

![Sample application running locally in a browser](screenshots/deployment/00-local-preview.png)

---

## 9. Cost and security warnings (read this!)

👉 Full details: [Cost and security guide](docs/cost-and-security.md)

**Cost, in short**

- "Free account" does **not** mean every Azure service is free. Many services cost money as soon as you create them.
- There are three different things people call "free":
  1. **Credit**: a money balance (for example US$100 or US$200) that pays for services until it runs out or expires.
  2. **Free monthly amounts**: some services include a limited amount of free use every month (for example, a number of hours or requests).
  3. **Pay-as-you-go billing**: you pay for what you use, charged to your card. You only get this if you **choose** to upgrade.
- This workshop uses **Azure Static Web Apps on the Free plan**, which has no charge within its limits.
- **Always check the price** on the [Azure pricing calculator](https://azure.microsoft.com/en-us/pricing/calculator/) before creating anything not in this guide.
- Do **not** upgrade to pay-as-you-go for this workshop. Nothing here requires it.

**Security, in short**

- Never commit passwords, keys, tokens or `.env` files to GitHub. This repository's [`.gitignore`](.gitignore) blocks common secret files, but **you** are still responsible.
- Never paste deployment tokens into chat, screenshots, or issues.
- Blur email addresses, subscription IDs, tenant IDs and card details in any screenshot you share.

---

## 10. Cleanup after the workshop

When you are finished, delete what you created so nothing keeps using your credit.

**Easiest (deletes everything in the workshop resource group):**

```powershell
az group delete --name rg-azure-workshop --yes
```

Then confirm nothing is left:

```powershell
az resource list --output table
```

Portal method, screenshots and how to check for remaining billable resources: [Cost and security guide: cleanup](docs/cost-and-security.md#5-cleanup-delete-everything-you-created).

> Deleting a resource group deletes **everything inside it** and cannot be undone. Double-check the name.

---

## 11. Troubleshooting

👉 [Troubleshooting guide](docs/troubleshooting.md)

Covers: `az` not recognized, login window not opening, wrong Microsoft account, no subscription found, subscription disabled, `git` not recognized, GitHub sign-in problems, failed GitHub Actions workflows, Static Web Apps deployment errors, and a URL that does not load.

---

## 12. Repository structure

```text
azure-first-deployment-workshop/
│
├── README.md                          ← You are here
├── account-setup/
│   ├── README.md                      ← Which account should I choose?
│   ├── azure-for-students.md          ← Guide A
│   └── azure-free-trial.md            ← Guide B
├── prerequisites/
│   ├── windows-setup.md               ← Git, browser, Antigravity
│   ├── install-azure-cli.md
│   └── connect-azure-cli.md
├── application/                       ← The website we deploy
│   ├── index.html
│   ├── 404.html
│   ├── style.css
│   ├── script.js
│   └── staticwebapp.config.json       ← Azure Static Web Apps settings
├── deployment/
│   ├── azure-static-web-apps.md       ← Main deployment guide (Portal + GitHub)
│   └── azure-cli-deployment.md        ← Alternative deployment guide (CLI)
├── docs/
│   ├── cost-and-security.md
│   ├── troubleshooting.md
│   ├── screenshot-checklist.md        ← For maintainers
│   └── publish-this-repository.md     ← For maintainers
├── screenshots/                       ← Images used by the guides
├── scripts/
│   ├── verify-azure-cli.ps1           ← Windows check script
│   ├── verify-azure-cli.sh            ← macOS/Linux check script
│   └── validate-repo.mjs              ← Checks links and config files (used by CI)
├── .github/workflows/
│   ├── validate.yml                   ← Checks this repository on every push
│   └── deploy-static-web-app-manual.yml ← Optional manual deployment (CLI guide)
├── .gitignore
├── .gitattributes
└── LICENSE
```

---

## 13. Glossary: words you will hear today

| Word | Plain-English meaning |
|---|---|
| **Azure** | Microsoft's cloud: computers, storage and services you rent over the internet. |
| **Azure Portal** | The website (<https://portal.azure.com>) where you manage Azure with clicks. |
| **Azure CLI** | A program for managing Azure by typing commands. The command is `az`. |
| **Tenant** | Your organization's "home" in Microsoft's identity system (Microsoft Entra ID). A personal account gets its own tenant. |
| **Subscription** | A billing container. Everything you create belongs to one subscription, which decides who pays. |
| **Resource** | One thing you create in Azure, such as a website. |
| **Resource group** | A folder for resources. Deleting the folder deletes everything in it. |
| **Region** | The part of the world where Azure stores your resource (for example East US 2). |
| **Static website** | A website made only of files (HTML, CSS, JavaScript, images) with no server code. |
| **Azure Static Web Apps** | An Azure service that hosts static websites and deploys them from GitHub automatically. |
| **Git** | A tool that tracks changes to files. |
| **GitHub** | A website that stores Git projects (repositories) online. |
| **Repository (repo)** | A project folder tracked by Git. |
| **Branch** | A line of work in a repository. Ours is called `main`. |
| **GitHub Actions** | GitHub's automation. It runs a "workflow" (a list of steps) whenever you push code. |
| **Deployment token** | A secret password that allows uploading to your Static Web App. Never share it. |
| **Pay-as-you-go** | A billing type where your card is charged for what you use. |

---

## 14. Official documentation

All facts in this workshop were checked against official Microsoft documentation in **December 2026**. Offers, prices and limits change, so the official pages always win.

- Azure for Students: <https://azure.microsoft.com/en-us/free/students/>
- Azure free account: <https://azure.microsoft.com/en-us/pricing/purchase-options/azure-account>
- Azure free services list: <https://azure.microsoft.com/en-us/pricing/free-services/>
- Install Azure CLI on Windows: <https://learn.microsoft.com/en-us/cli/azure/install-azure-cli-windows>
- Sign in with Azure CLI: <https://learn.microsoft.com/en-us/cli/azure/authenticate-azure-cli-interactively>
- Manage subscriptions with Azure CLI: <https://learn.microsoft.com/en-us/cli/azure/manage-azure-subscriptions-azure-cli>
- Azure Static Web Apps overview: <https://learn.microsoft.com/en-us/azure/static-web-apps/overview>
- Azure Static Web Apps plans: <https://learn.microsoft.com/en-us/azure/static-web-apps/plans>
- Quickstart (Azure Portal): <https://learn.microsoft.com/en-us/azure/static-web-apps/get-started-portal>
- Deploy with the Static Web Apps CLI: <https://learn.microsoft.com/en-us/azure/static-web-apps/static-web-apps-cli-deploy>
- `az staticwebapp` reference: <https://learn.microsoft.com/en-us/cli/azure/staticwebapp>
- Static Web Apps configuration file: <https://learn.microsoft.com/en-us/azure/static-web-apps/configuration>
- Azure pricing calculator: <https://azure.microsoft.com/en-us/pricing/calculator/>

---

## 15. For workshop maintainers

- [Screenshot checklist](docs/screenshot-checklist.md): which screenshots are still placeholders, where to save them, and what to blur.
- [Publish this repository to GitHub](docs/publish-this-repository.md).
- Run the repository checks locally (requires Node.js 18+):

  ```powershell
  node scripts/validate-repo.mjs
  ```

---

## 16. Free Microsoft and Azure certifications

Finished the workshop? Your next step is a certification. **Azure Fundamentals (AZ-900)** is the usual first one, and it covers what you practised today.

Microsoft regularly runs offers that make certification exams free (for example through Microsoft Learn challenges, Virtual Training Days, Microsoft Learn Student Ambassadors and Azure for Students benefits). These offers change often, so they are collected and kept up to date in a separate repository:

### 👉 [Microsoft Free Certifications 2026](https://github.com/SYMOIZ/Microsoft-Free-Certifications-2026)

There you will find:

- current free certification and free exam voucher opportunities,
- which certification to start with,
- learning resources and study guides.

> Always register for exams and vouchers through official Microsoft pages (`microsoft.com` or `learn.microsoft.com`). Never pay anyone for a "free" voucher.

---

## 17. Screenshot gallery

Want to see what every step looks like before you start? All screenshots are on one page, grouped by step:

### 👉 [Open the screenshot gallery](screenshots/README.md)

Images marked ✅ are real captures. Images marked ⏳ are labelled placeholders that will be replaced with real screenshots.

---

## License

[MIT](LICENSE)
