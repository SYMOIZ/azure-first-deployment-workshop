# Cost and security guide

[⬅ Main README](../README.md)

> This section is **mandatory reading** for every participant.

---

## 1. "Free" does not mean "everything is free"

Azure has three different money concepts. Do not mix them up:

| Concept | Plain meaning | Example | Can it cost you money? |
|---|---|---|---|
| **Credit** | A balance Microsoft gives you to spend | Azure for Students: US$100 for 12 months. Free account: US$200 for 30 days. (December 2026; check official pages.) | No, as long as you do not upgrade. When it runs out, resources stop. |
| **Free monthly amounts** | Some services include a small free amount every month | Static Web Apps Free plan; Azure Functions 1 million requests | Using **more** than the free amount uses credit (or costs money on pay-as-you-go). |
| **Pay-as-you-go** | Normal billing to your card | Any usage beyond free amounts after upgrading | **Yes.** |

Important facts:

- **Many Azure services have no free amount at all.** They use credit from the first minute.
- **Some services need paid billing** and cannot be created on student or trial subscriptions (for example some GPU virtual machines or marketplace products).
- **Costs often continue while a resource exists**, even if nobody is using it (for example virtual machines, databases, IP addresses, storage).
- **This workshop only uses Azure Static Web Apps on the Free plan.** It has no charge within its limits.
- **Nothing in this workshop requires upgrading to pay-as-you-go.** Do not upgrade unless you have a specific need and understand the costs.

Official references:
- [Azure free services](https://azure.microsoft.com/en-us/pricing/free-services/)
- [Azure pricing calculator](https://azure.microsoft.com/en-us/pricing/calculator/)
- [Static Web Apps pricing](https://azure.microsoft.com/en-us/pricing/details/app-service/static/)
- [Avoid charges with your Azure free account](https://learn.microsoft.com/en-us/azure/cost-management-billing/manage/avoid-charges-free-account)

## 2. Check pricing before creating anything

Before you create **any** resource not described in these guides:

1. Find the service on the [pricing calculator](https://azure.microsoft.com/en-us/pricing/calculator/) or its pricing page.
2. Check whether it appears on the [free services list](https://azure.microsoft.com/en-us/pricing/free-services/), and what the **limit** is.
3. Choose the **smallest / free** tier (look for words like *Free*, *F1*, *Basic*).
4. Plan when you will **delete** it.

## 3. Check your remaining credit

**Azure for Students**

- Azure Portal → search **Education** → **Overview** shows credit remaining and the expiry date.

**Azure free account**

- Azure Portal → **Subscriptions** → your subscription → **Overview** (credit and days remaining), or
- Azure Portal → **Cost Management** → **Cost analysis**.

![Cost Management cost analysis view](../screenshots/account-setup/03-cost-management.png)

**Set a budget alert** (both account types): see [Free account guide, section 14](../account-setup/azure-free-trial.md#14-monitor-spending-and-avoid-unexpected-charges). A budget sends emails; it does not stop resources by itself.

## 4. Security rules

### Never share

- Passwords, verification codes, MFA codes.
- Access tokens (for example from `az account get-access-token`).
- Static Web Apps **deployment tokens**.
- GitHub personal access tokens.
- Card details.

Instructors will **never** ask for these. If someone does, it is a scam.

### Never commit secrets to GitHub

- Do not put passwords, keys or tokens in any file in your repository, **even in a private repository**.
- Do not upload `.env` files containing secrets. This repository's [`.gitignore`](../.gitignore) blocks `.env` files, but check `git status` before every commit.
- Store deployment tokens only in **GitHub repository secrets** (Settings → Secrets and variables → Actions). The Azure Portal does this for you automatically.
- If you committed a secret by mistake: **assume it is stolen**. Reset it immediately (for a Static Web Apps token: Azure Portal → your app → **Manage deployment token** → **Reset token**), then remove it from the repository. Deleting the file in a new commit is **not** enough, because it stays in Git history.

### Screenshots

Before sharing any screenshot, blur or crop:

- email addresses and names,
- subscription IDs and tenant IDs,
- deployment tokens and keys,
- card details, phone numbers, addresses,
- browser tabs/bookmarks showing private information.

### Accounts

- Turn on multi-factor authentication for your Microsoft and GitHub accounts.
- Sign out (`az logout`, and sign out of the Portal and GitHub) on shared or lab computers.

## 5. Cleanup: delete everything you created

| | |
|---|---|
| **What are we doing?** | Deleting the workshop resources. |
| **Why?** | So nothing keeps using your credit, and to practise good cloud habits. |
| **When?** | At the end of the workshop (or when you no longer need the site). |

### Option A: Azure Portal

1. Go to <https://portal.azure.com>.
2. Search **Resource groups** and open it.
3. Click **rg-azure-workshop**.
4. Check the list of resources inside: it should only contain your Static Web App(s).
5. Click **Delete resource group**.
6. Type `rg-azure-workshop` to confirm, then click **Delete**.
7. Wait for the notification (bell icon, top right) saying the deletion succeeded.

![Delete resource group confirmation dialog in the Azure Portal](../screenshots/deployment/12-delete-resource-group.png)

### Option B: Azure CLI

```powershell
az group delete --name rg-azure-workshop --yes
```

> ⚠️ Deleting a resource group **permanently deletes everything inside it**. It cannot be undone. Double-check the name.

### Check for remaining billable resources

```powershell
# All resource groups in the active subscription
az group list --output table

# All resources in the active subscription
az resource list --output table
```

Empty output from `az resource list` means nothing is left in that subscription. If you have several subscriptions, repeat for each (`az account set --subscription "<SUBSCRIPTION_ID>"`).

In the Portal: search **All resources**. Remove the filters and check every subscription.

Note: some resource groups are created automatically by Azure (for example `NetworkWatcherRG`). Do not delete groups you did not create unless you know what they are; ask your instructor.

### Clean up GitHub (optional)

- Delete the workflow file Azure added (`.github/workflows/azure-static-web-apps-*.yml`), or
- delete the repository: GitHub → repository → **Settings** → **Danger Zone** → **Delete this repository**.
- Remove any secrets you added: **Settings** → **Secrets and variables** → **Actions**.

### Sign out

```powershell
az logout
```
