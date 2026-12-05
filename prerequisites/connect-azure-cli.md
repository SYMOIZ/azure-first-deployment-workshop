# Connect Azure CLI to your Azure account

[⬅ Install Azure CLI](install-azure-cli.md) · Next: [Deploy the application](../deployment/azure-static-web-apps.md)

**Official documentation:**
- [Sign in interactively with Azure CLI](https://learn.microsoft.com/en-us/cli/azure/authenticate-azure-cli-interactively)
- [Manage Azure subscriptions with Azure CLI](https://learn.microsoft.com/en-us/cli/azure/manage-azure-subscriptions-azure-cli)

> 🔒 **Golden rule:** Azure CLI never needs you to type your password into the terminal, and **no one** (including instructors) will ever ask for your password, verification codes, access tokens or deployment tokens. If someone asks, say no.

---

## What are we doing?

Signing in to Azure from PowerShell, then choosing which **subscription** Azure CLI should use.

## Why are we doing it?

Azure CLI must know **who you are** and **which subscription** to create things in. If you have more than one subscription (for example a student one and a work one), choosing the wrong one could put resources, and costs, in the wrong place.

## Key words

| Term | What it means | Example (fake) |
|---|---|---|
| **Tenant ID** | The ID of your "home" directory in Microsoft Entra ID (Microsoft's identity system). A personal account gets its own tenant. A university has its own tenant. | `00000000-0000-0000-0000-000000000000` |
| **Subscription ID** | The unique ID of your subscription (your billing container). | `11111111-1111-1111-1111-111111111111` |
| **Subscription name** | A friendly name, which you can change. | `Azure for Students` or `Azure subscription 1` |
| **Subscription state** | Whether you can use it. `Enabled` = usable. `Warned` = close to a limit. `Disabled` = cannot create or run resources. `PastDue` / `Deleted` = billing problem or removed. | `Enabled` |
| **Default subscription** | The one Azure CLI uses when you do not say otherwise (`IsDefault = True`). | |

> IDs are not passwords, but treat them as **private**: they make phishing and targeted attacks easier. Blur them in screenshots.

---

## Step 1: Open PowerShell or the Antigravity terminal

- **PowerShell:** Windows key → type `PowerShell` → open it.
- **Antigravity:** menu **Terminal → New Terminal**.

Check Azure CLI works:

```powershell
az version
```

If this fails, go back to [Install Azure CLI](install-azure-cli.md).

## Step 2: Log in

```powershell
az login
```

## Step 3: The browser (or Windows) sign-in process

What happens next depends on your computer:

- **Windows (Azure CLI 2.61.0 or newer):** a **Windows sign-in window** appears (this is the *Web Account Manager*, WAM). It may list accounts already on your computer.
- **Other systems or older versions:** your **web browser** opens a Microsoft sign-in page.

Then:

1. **Choose the account** you used to create your Azure subscription. If it is not listed, choose **Use another account** / **Work or school account** and type the email.
2. Enter your password **in the Microsoft window/page** (never in the terminal).
3. Complete **multi-factor authentication (MFA)** if asked (an app notification or code). Microsoft requires MFA for Azure CLI sign-ins.
4. If the browser was used, it shows **"You have logged into Microsoft Azure!"**. You can close that tab.

![Microsoft sign-in window opened by az login](../screenshots/cli-login/01-az-login-browser.png)

5. **Back in PowerShell.** If you have access to more than one subscription, Azure CLI (2.61.0+) shows a numbered list and asks:

   ```text
   [Tenant and subscription selection]

   No     Subscription name     Subscription ID                       Tenant
   -----  --------------------  ------------------------------------  -----------------
   [1] *  Azure for Students    11111111-1111-1111-1111-111111111111  Default Directory

   The default is marked with an *; the default tenant is 'Default Directory' and subscription is 'Azure for Students' (11111111-1111-1111-1111-111111111111).

   Select a subscription and tenant (Type a number or Enter for no changes):
   ```

   Type the **number** next to your workshop subscription and press **Enter** (or just press **Enter** if the `*` default is already correct).

![PowerShell showing the az login subscription selector](../screenshots/cli-login/02-subscription-selector.png)

**No browser and no window appeared?** Use device-code sign-in:

```powershell
az login --use-device-code
```

It prints a short code and the address <https://aka.ms/devicelogin>. Open that address in any browser (even on your phone), type the code, and sign in.

> ⚠️ Only type a device code that **you** generated in **your** terminal. Attackers sometimes send people device codes to steal access ("device code phishing").

## Step 4: Verify the authenticated account

```powershell
az account show
```

**Expected output** (values here are fake):

```json
{
  "environmentName": "AzureCloud",
  "homeTenantId": "00000000-0000-0000-0000-000000000000",
  "id": "11111111-1111-1111-1111-111111111111",
  "isDefault": true,
  "managedByTenants": [],
  "name": "Azure for Students",
  "state": "Enabled",
  "tenantDefaultDomain": "contoso.onmicrosoft.com",
  "tenantDisplayName": "Default Directory",
  "tenantId": "00000000-0000-0000-0000-000000000000",
  "user": {
    "name": "student@example.edu",
    "type": "user"
  }
}
```

Check:

- `user.name` is the account you expect.
- `name` is your workshop subscription.
- `state` is `Enabled`.

![Output of az account show with IDs and email blurred](../screenshots/cli-login/03-az-account-show.png)

## Step 5: List subscriptions

```powershell
az account list --output table
```

**Expected output** (fake values):

```text
Name                CloudName    SubscriptionId                        TenantId                              State    IsDefault
------------------  -----------  ------------------------------------  ------------------------------------  -------  -----------
Azure for Students  AzureCloud   11111111-1111-1111-1111-111111111111  00000000-0000-0000-0000-000000000000  Enabled  True
```

![Output of az account list as a table with IDs blurred](../screenshots/cli-login/04-account-list-table.png)

## Step 6: Select the correct subscription

Copy the **SubscriptionId** of your workshop subscription from the table, then:

```powershell
az account set --subscription "<SUBSCRIPTION_ID>"
```

Replace `<SUBSCRIPTION_ID>` (including the `< >`) with the ID. You can also use the subscription **name** in quotes:

```powershell
az account set --subscription "Azure for Students"
```

No output means success.

## Step 7: Verify the active subscription

```powershell
az account show --output table
```

**Expected output** (fake values):

```text
EnvironmentName    HomeTenantId                          IsDefault    Name                State    TenantId
-----------------  ------------------------------------  -----------  ------------------  -------  ------------------------------------
AzureCloud         00000000-0000-0000-0000-000000000000  True         Azure for Students  Enabled  00000000-0000-0000-0000-000000000000
```

✅ **Success:** `Name` is your workshop subscription and `State` is `Enabled`.

Shortcut: run `.\scripts\verify-azure-cli.ps1` to check all of this at once (it never prints your IDs in full).

---

## Multiple subscriptions: how to pick the right one

You might see several subscriptions if you belong to a university or company tenant, or if you have both a trial and a student subscription.

- **Pick by name and offer.** Your workshop subscription is the one called `Azure for Students`, `Free Trial` or `Azure subscription 1` that **you** created.
- **Do not use** subscriptions belonging to your employer or university IT unless your instructor tells you to. Costs go to them.
- **Not sure?** In the [Azure Portal](https://portal.azure.com), search **Subscriptions**, click each one, and check **Offer** on the Overview page (for example *Azure for Students* or *Free Trial*).
- Subscriptions in a different **tenant**: sign in to that tenant explicitly:

  ```powershell
  az login --tenant "<TENANT_ID_OR_DOMAIN>"
  ```

  The official docs note that some environments need `az config set core.login_experience_v2=off` first.

## How to log out

```powershell
az logout
```

Do this at the end of the workshop on **shared or lab computers**. To also clear all saved accounts and subscriptions:

```powershell
az account clear
```

(After `az account clear` you must run `az login` again.)

---

## Troubleshooting login problems

| Problem | What to try |
|---|---|
| Nothing opens after `az login` | Look for a sign-in window **behind** other windows or on the taskbar. Otherwise use `az login --use-device-code`. |
| Wrong account signed in automatically | Run `az logout`, then `az login` and pick **Use another account**. If the Windows window keeps choosing the wrong account, you can switch to browser sign-in: `az account clear`, then `az config set core.enable_broker_on_windows=false`, then `az login`. |
| `No subscriptions found for <email>` | You signed in with the wrong account, or the subscription is still being created, or it is in another tenant. See below. |
| Browser says "AADSTS..." error | Read the message. Common causes: wrong tenant, MFA not completed, conditional access policy (school/work accounts). Try `az login --use-device-code` or a personal account. |
| Corporate network/proxy blocks sign-in | Try another network (phone hotspot). |
| Subscription selector did not appear | Normal if you only have one subscription. Use `az account set` as shown above. |

### Subscription not visible

1. Sign in to the [Azure Portal](https://portal.azure.com) with the same account. Search **Subscriptions**.
2. In the Subscriptions page, check the **filter**: make sure "all" subscriptions/directories are selected.
3. Click your profile picture (top right) → **Switch directory**. If your subscription appears in another directory, note its **Tenant ID** (search **Microsoft Entra ID** → Overview) and run `az login --tenant "<TENANT_ID>"`.
4. Just signed up? Wait 15 minutes and try `az login` again.
5. Still nothing? You may not have completed sign-up. Repeat the account guide ([Students](../account-setup/azure-for-students.md) / [Free account](../account-setup/azure-free-trial.md)).

### Subscription disabled

`State` shows `Disabled` when the credit is used up, the offer period has ended, or there is a billing issue.

- **Students:** search **Education** in the Azure Portal to check credit and renewal.
- **Free account:** the 30 days or US$200 credit has ended. You would need to move to pay-as-you-go to continue. **Do not do this just for the workshop**; ask your instructor for alternatives (for example pairing with another participant).
- More: [Troubleshooting: subscription disabled](../docs/troubleshooting.md#subscription-disabled).

---

✅ **Done!** Next: [Deploy the application](../deployment/azure-static-web-apps.md).
