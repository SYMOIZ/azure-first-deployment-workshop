# Guide B: Azure free account (free trial)

[⬅ Back to account setup](README.md) · [Main README](../README.md)

**Official page:** <https://azure.microsoft.com/en-us/pricing/purchase-options/azure-account>

> **Facts checked:** December 2026, against the official page above and the [free services page](https://azure.microsoft.com/en-us/pricing/free-services/). Offers, amounts and periods change. If anything here disagrees with the official pages, **the official pages are correct**.

---

## Contents

1. [What is an Azure free account?](#1-what-is-an-azure-free-account)
2. [Who can register?](#2-who-can-register)
3. [What benefits are included?](#3-what-benefits-are-included)
4. [What is the $200 introductory credit?](#4-what-is-the-200-introductory-credit)
5. [How does the 30-day credit period work?](#5-how-does-the-30-day-credit-period-work)
6. [Credits vs free monthly amounts vs pay-as-you-go](#6-credits-vs-free-monthly-amounts-vs-pay-as-you-go)
7. [What services have free allowances?](#7-what-services-have-free-allowances)
8. [Why is payment card verification required?](#8-why-is-payment-card-verification-required)
9. [Register step by step](#9-register-step-by-step)
10. [Complete identity verification](#10-complete-identity-verification)
11. [Activate the subscription](#11-activate-the-subscription)
12. [Access the Azure Portal](#12-access-the-azure-portal)
13. [Check subscription status](#13-check-subscription-status)
14. [Monitor spending and avoid unexpected charges](#14-monitor-spending-and-avoid-unexpected-charges)
15. [What if something goes wrong?](#15-what-if-something-goes-wrong)

---

## 1. What is an Azure free account?

The Azure free account is Microsoft's trial for **new Azure customers**. It gives you a short-term **credit** to try almost any service, plus **free monthly amounts** of some services, so you can learn without paying.

The official page describes it as a way to "try Azure free for up to 30 days".

## 2. Who can register?

- **New Azure customers only.** If you have had an Azure free account or a paid Azure subscription before, you are usually not eligible again.
- You need:
  - a **Microsoft account** or **GitHub account** to sign in,
  - a **mobile phone number**,
  - a **credit or debit card** in your name. **Prepaid cards are not accepted.** In some countries only credit cards are accepted (for example Hong Kong and Brazil, per the official page).
- The offer must be available in your country/region.

One free account per person.

## 3. What benefits are included?

As shown on the official page in December 2026:

| Benefit | Details |
|---|---|
| Introductory credit | **US$200** to use on Azure services **within 30 days** |
| Popular services | Free monthly amounts of **20+ popular services for 12 months** (new customers only) |
| Always-free services | Free monthly amounts of **65+ always-free services** |
| Spending protection | Your card is **not charged** unless you choose to move to pay-as-you-go |

> ⚠️ **Important footnote from Microsoft:** customers on the free trial **must move to pay-as-you-go within 30 days** to keep receiving the 12-months-free services. If you do not upgrade, your trial subscription is disabled after the 30 days or when the credit is used, whichever comes first.
>
> **For this workshop you do NOT need to upgrade.** The Static Web Apps Free plan works within the trial.

## 4. What is the $200 introductory credit?

It is a **balance of US$200** (or the equivalent in your currency) that Azure subtracts from as you use paid services.

- Example: if you create a virtual machine that costs US$0.50 per hour and leave it running for 10 hours, US$5 is taken from the credit.
- The credit is **not cash**. You cannot withdraw it.
- Unused credit **expires** at the end of the 30 days.
- The credit cannot be used for Azure Marketplace third-party products.

## 5. How does the 30-day credit period work?

```text
Day 0           You sign up. US$200 credit added.
Day 1 to 30     Use services. Paid usage is taken from the credit.
                Free monthly amounts are used first, where they apply.
Day 30, OR      Whichever happens FIRST:
credit = $0     → Spending stops. Microsoft notifies you.
                → You choose: move to pay-as-you-go, or do nothing.
Do nothing      → Subscription and its resources are DISABLED.
                  Your card is NOT charged.
Upgrade         → Pay-as-you-go: your card is charged for usage
                  beyond free amounts. (Not needed for this workshop.)
```

## 6. Credits vs free monthly amounts vs pay-as-you-go

These three are often confused. They are **different things**:

| Term | What it is | Example | Who pays? |
|---|---|---|---|
| **Credit** | A balance that pays for usage | US$200 for 30 days | Microsoft, until the credit runs out or expires |
| **Free monthly amount** (free allowance) | A limited amount of a specific service that is free every month | Azure Functions: 1 million requests per month | Nobody, as long as you stay under the limit |
| **Pay-as-you-go** | Normal billing: you pay for what you use | A database billed per hour | **You**, charged to your card |

Key points:

- **Not every service has a free monthly amount.** Many services only consume credit.
- **Free monthly amounts have limits.** Going over the limit uses credit (or, on pay-as-you-go, costs money).
- **"Free account" never means "every Azure service is free".**
- On the free trial, the credit plus the **spending limit** protects you: when credit runs out, resources stop instead of charging your card.

## 7. What services have free allowances?

Examples from the official [free services page](https://azure.microsoft.com/en-us/pricing/free-services/) (December 2026):

| Service | Always-free amount (per month, unless stated) |
|---|---|
| **Azure Static Web Apps** (used in this workshop) | 100 GB bandwidth per subscription, 2 custom domains, 0.5 GB storage per app |
| Azure App Service | Up to 10 web or API apps with 1 GB storage and 1 hour per day |
| Azure Functions | 1 million requests |

The list is long and changes. **Always check the free services page and the [pricing calculator](https://azure.microsoft.com/en-us/pricing/calculator/) before creating a resource.**

## 8. Why is payment card verification required?

Microsoft uses the card to **confirm your identity** and to prevent people from creating many free accounts. According to the official page:

- A **temporary authorization of about US$1** (or local equivalent) may appear on your card. It is **reversed** after verification.
- Your card is **not charged** unless you choose to move to pay-as-you-go.

Some banks block this kind of check. If it fails, see [section 15](#15-what-if-something-goes-wrong).

> 🔒 **Security:** Type your card details only on Microsoft's own sign-up page (the address bar should show a `microsoft.com` or `azure.com` address). Never send card details to anyone, including instructors.

---

## 9. Register step by step

| | |
|---|---|
| **What are we doing?** | Starting the Azure free account sign-up. |
| **Why?** | To get a subscription with credit for the workshop. |
| **Where do we go?** | <https://azure.microsoft.com/en-us/pricing/purchase-options/azure-account> |

**What should we click?**

1. Open a modern browser.
2. Go to <https://azure.microsoft.com/en-us/pricing/purchase-options/azure-account>.
3. In the **Azure free account** (Try Azure for free) column, click the **Try Azure for free** / **Start free** button. Do **not** choose the pay-as-you-go button.

![Azure free account official page with the free trial button](../screenshots/azure-free-trial/01-landing-page.png)

4. Sign in with a Microsoft account or a GitHub account, or click **Create one** to make a new Microsoft account.

![Microsoft sign-in page for the Azure free account sign-up](../screenshots/azure-free-trial/02-sign-in.png)

**What information should we enter?**

- Email and a strong, unique password.
- The code Microsoft emails you (if you are creating a new account).

**What should we expect?** A form titled something like **Your profile** or **About you**.

5. Fill in the profile form: **Country/Region** (must match your card's billing country), **first name**, **last name**, **email**, **phone**. Optional company fields can be left empty.

![Profile form with country, name and contact details](../screenshots/azure-free-trial/03-profile.png)

## 10. Complete identity verification

| | |
|---|---|
| **What are we doing?** | Proving you are a real person. |
| **Why?** | Prevents abuse of free offers. |

**Phone verification**

1. Choose **Text me** or **Call me**.
2. Enter your mobile number with the correct country code.
3. Type the code you receive and click **Verify code**.

![Phone verification step with country code and code field](../screenshots/azure-free-trial/04-identity-phone.png)

**Card verification**

1. Enter the cardholder name, card number, expiry date and security code.
2. Enter the billing address exactly as your bank has it.
3. Click **Next** / **Sign up**.
4. Your bank app may ask you to approve the check (for example 3-D Secure). Approve it.

![Card verification step on Microsoft's sign-up page](../screenshots/azure-free-trial/05-card-verification.png)

**How do we verify success?** The page moves on to the agreement step without an error.

## 11. Activate the subscription

1. Read the **customer agreement**, **offer details** and **privacy statement** (links on the page).
2. Tick the agreement box. The marketing emails box is optional.
3. Click **Sign up**.
4. Wait a few minutes. **Do not close the page** while it says it is setting up your account.

![Agreement step with the terms checkbox and Sign up button](../screenshots/azure-free-trial/06-agreement.png)

**What should we expect?** A message that you are ready to start, with a button such as **Go to Azure portal**.

## 12. Access the Azure Portal

1. Click **Go to Azure portal**, or open <https://portal.azure.com>.
2. Sign in with the same account.
3. Skip or follow the welcome tour.

![Azure Portal welcome page for a new free account](../screenshots/azure-free-trial/07-portal-welcome.png)

## 13. Check subscription status

1. In the top search bar, type **Subscriptions** and select it.
2. Look for a subscription named something like **Azure subscription 1** or **Free Trial**.
3. Status should be **Active**.
4. Click the subscription name. The **Overview** page shows the offer type and, for trials, the **credit remaining** and **days remaining** (may also appear as a banner).

![Subscriptions page showing a free trial subscription with status Active](../screenshots/account-setup/02-subscriptions-page.png)

![Subscription overview showing remaining credit and days left](../screenshots/azure-free-trial/08-credits-remaining.png)

✅ **Verify success:** status is **Active** and you can see remaining credit.

## 14. Monitor spending and avoid unexpected charges

Do these **today**:

1. **Check credit regularly.** Subscription → **Overview**, or search **Cost Management** → **Cost analysis**.

   ![Cost Management cost analysis view](../screenshots/account-setup/03-cost-management.png)

2. **Create a budget alert** so Azure emails you when spending reaches an amount you choose:
   1. Search **Cost Management** → **Budgets** → **+ Add**.
   2. Scope: your subscription. Name: `workshop-budget`. Amount: for example `10` (in your currency). Reset period: Monthly.
   3. Add an alert condition at 50% and 90% (Actual), and your email address.
   4. Click **Create**.

   ![Create budget form with amount and alert thresholds](../screenshots/azure-free-trial/09-budget-alert.png)

   > A budget **warns** you; it does **not** stop spending by itself. On the free trial, the credit limit is what stops spending.

3. **Only create what the guides tell you to.** Check the price first for anything else.
4. **Do not click "Upgrade" / "Move to pay-as-you-go"** unless you have decided you want paid billing. This workshop does not need it.
5. **Delete resources when finished.** See [Cleanup](../docs/cost-and-security.md#5-cleanup-delete-everything-you-created).

Official guidance: [Avoid charges with your Azure free account](https://learn.microsoft.com/en-us/azure/cost-management-billing/manage/avoid-charges-free-account) and [Create a budget](https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/tutorial-acm-create-budgets).

## 15. What if something goes wrong?

| Problem | What to do |
|---|---|
| "Card declined" or verification fails | Check the billing address matches your bank. Make sure it is not a prepaid/virtual card. Ask your bank to allow international online verification. Try another card in your name. |
| "You're not eligible for an Azure free account" | You (or your card/phone) may have used a free account before. Sign in to the [Azure Portal](https://portal.azure.com) to check for an existing subscription. Students can try [Guide A](azure-for-students.md). |
| Phone code never arrives | Check the country code, try **Call me**, wait a few minutes. |
| Stuck on "setting up your account" | Wait 15 minutes, then open <https://portal.azure.com> and check Subscriptions. |
| Subscription **Disabled** | The 30 days ended or the credit was used. See [Troubleshooting](../docs/troubleshooting.md#subscription-disabled). |

More help: [Troubleshooting guide](../docs/troubleshooting.md).

---

✅ **Done!** Next: [Windows setup](../prerequisites/windows-setup.md).
