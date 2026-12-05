# Guide A: Azure for Students

[⬅ Back to account setup](README.md) · [Main README](../README.md)

**Official page:** <https://azure.microsoft.com/en-us/free/students/>

> **Facts checked:** December 2026, against the official page above. Microsoft can change the offer at any time. If anything here disagrees with the official page, **the official page is correct**.

---

## Contents

1. [What is Azure for Students?](#1-what-is-azure-for-students)
2. [Who is eligible?](#2-who-is-eligible)
3. [What benefits does it offer?](#3-what-benefits-does-it-offer)
4. [Does it require a credit card?](#4-does-it-require-a-credit-card)
5. [What student verification is required?](#5-what-student-verification-is-required)
6. [Register using your university email](#6-register-using-your-university-email)
7. [Verify your student eligibility](#7-verify-your-student-eligibility)
8. [Activate the subscription](#8-activate-the-subscription)
9. [Access the Azure Portal](#9-access-the-azure-portal)
10. [Confirm the subscription is active](#10-confirm-the-subscription-is-active)
11. [What if something goes wrong?](#11-what-if-something-goes-wrong)

---

## 1. What is Azure for Students?

Azure for Students is a free offer from Microsoft for students. It gives you:

- some **credit** (money you can spend on Azure services), and
- **free monthly amounts** of popular services,

so you can learn cloud computing without paying and **without a credit card**.

Think of it like a prepaid learning card: when the credit is used up or the time runs out, things stop. You are not charged unless you deliberately choose to upgrade.

## 2. Who is eligible?

According to the official page, the offer is **"available only to full-time university students"**, and it is **one account per person**.

In practice that means:

- You are currently enrolled **full-time** at an accredited college or university.
- You can prove it, usually with your **school email address** (for example `name@university.edu`).
- You meet the minimum age set in the offer terms (check the official page and offer terms for your country).
- The offer is available in your country/region (not every country is supported; the sign-up page tells you).

> ⚠️ **Microsoft decides eligibility, not this workshop.**
> Having a university email address **does not guarantee** approval. Some schools are not recognized automatically, some email domains are not accepted, and some countries are not supported. If you are not approved, use [Guide B: Azure free account](azure-free-trial.md) instead.

## 3. What benefits does it offer?

As shown on the official page in December 2026:

| Benefit | Details |
|---|---|
| Credit | **US$100** to use on Azure services **within 12 months** |
| Renewal | Renew **every year** while you are still a student |
| Popular services | Free monthly amounts of **20+ popular services for 12 months** (new Azure customers only) |
| Always-free services | Free monthly amounts of **65+ always-free services** |
| Developer tools | Free developer tools through the **Azure Education Hub** |

Examples of always-free amounts listed for students include Azure Static Web Apps (the service we use in this workshop), Azure Functions and App Service, each with limits. See the [free services page](https://azure.microsoft.com/en-us/pricing/free-services/) for the current list and limits.

**What happens when the credit runs out or 12 months pass?** Microsoft emails you so you can decide whether to move to pay-as-you-go. If you do not, your subscription and its resources are **disabled** (not charged).

**What the credit cannot be used for:** Azure Marketplace offers (third-party products) cannot be paid for with the credit.

## 4. Does it require a credit card?

**No.** The official page states "No credit card required".

If a sign-up screen asks you for a card, stop and check: you may have opened the regular free account page by mistake. Go back to <https://azure.microsoft.com/en-us/free/students/>.

## 5. What student verification is required?

Microsoft needs to confirm you are a student. The usual method is:

1. You enter your **school email address**.
2. Microsoft sends a **verification email** (or code) to that address.
3. You open the email and click the link (or type the code).

If Microsoft cannot verify you by email, the sign-up page may offer other options (for example uploading proof of enrollment), depending on your country and school. Follow what the page shows; this workshop cannot bypass it.

You also need a **mobile phone** for a text-message or call verification code.

---

## 6. Register using your university email

| | |
|---|---|
| **What are we doing?** | Creating (or signing in to) a Microsoft account and starting the Azure for Students sign-up. |
| **Why?** | Azure subscriptions belong to a Microsoft account. |
| **Where do we go?** | <https://azure.microsoft.com/en-us/free/students/> |

**What should we click?**

1. Open a modern browser (Microsoft Edge, Chrome or Firefox).
2. Go to <https://azure.microsoft.com/en-us/free/students/>.
3. Click the **Start free** (or similarly named sign-up) button.

![Azure for Students official landing page with the sign-up button](../screenshots/azure-students/01-landing-page.png)

4. A Microsoft sign-in page opens.
   - **Have a Microsoft account?** Sign in with it.
   - **No account?** Click **Create one** and follow the steps. You can create it with your school email or a personal email.

![Microsoft sign-in page with the email field and Create one link](../screenshots/azure-students/02-sign-in.png)

**What information should we enter?**

- Your email address and a strong password you have **not** used elsewhere.
- Any verification code Microsoft sends to that email.

**What should we expect?** After signing in, you are taken to the Azure for Students sign-up page, which asks about you and your school.

**How do we verify success?** The page shows your name or email in the top-right corner and a form titled with "Azure for Students" or student verification.

> 💡 **Tip: which email should I sign in with?** Your school email is the simplest. However, if your school later deletes that email, you may lose access. If the sign-up page lets you sign in with a personal Microsoft account and verify your school email separately, that is a good long-term choice.

## 7. Verify your student eligibility

| | |
|---|---|
| **What are we doing?** | Proving to Microsoft that you are a student. |
| **Why?** | The offer is only for verified students. |
| **Where?** | The Azure for Students sign-up page you reached in step 6. |

**What should we click / enter?**

1. Fill in the **About you** / profile form: country/region, name, date of birth (if asked), and school name.
2. Enter your **school email address** in the verification field (if it is not already your sign-in email).
3. Click **Verify** (or **Send verification email**).

![Student verification form asking for school email address](../screenshots/azure-students/03-verification.png)

4. Open your **school mailbox** (for example Outlook on the web for your university).
5. Find the email from Microsoft (check **Junk/Spam** too). Click the verification link or copy the code into the sign-up page.
6. Complete the **phone verification**: choose text or call, enter your mobile number, then type the code you receive.

![Profile form with country, name and phone verification fields](../screenshots/azure-students/04-profile-form.png)

**What should we expect?** The page confirms your student status and shows the offer agreement.

**How do we verify success?** You see a message that verification succeeded, or you move to the agreement step automatically.

**What if it fails?**

| Problem | What to do |
|---|---|
| "We couldn't verify your academic status" | Your school may not be recognized automatically. Use any alternative verification the page offers. If none, use [Guide B](azure-free-trial.md). |
| Verification email never arrives | Wait 10 minutes, check Junk/Spam, check you typed the address correctly, ask your school IT whether external emails are filtered. |
| "Offer not available in your country/region" | The offer is not available where you are. Use Guide B. |
| "You already have an account / not eligible" | You may have used a free Azure offer before. Sign in to the [Azure Portal](https://portal.azure.com) to see if a subscription already exists. |

## 8. Activate the subscription

| | |
|---|---|
| **What are we doing?** | Accepting the offer agreement to create the subscription. |
| **Why?** | The subscription is only created after you agree to the terms. |

1. Read the **offer agreement** and **privacy statement** (links on the page).
2. Tick the agreement box.
3. Click **Sign up** (or **Next** / **Submit**, depending on the page).
4. Wait. Setting up the subscription can take a few minutes. **Do not close the page.**

![Sign-up completion page confirming the Azure for Students subscription is ready](../screenshots/azure-students/05-activation-complete.png)

**What should we expect?** A confirmation page with a button such as **Go to Azure portal**.

**What if it hangs for more than 15 minutes?** Open <https://portal.azure.com> in a new tab and check step 10. The subscription often exists even if the confirmation page did not load.

## 9. Access the Azure Portal

1. Go to <https://portal.azure.com>.
2. Sign in with the **same account** you used in step 6.
3. If asked "Stay signed in?", choose **No** on shared/lab computers.
4. You may see a welcome tour. You can skip it.

![Azure Portal home page after signing in](../screenshots/account-setup/01-portal-home.png)

## 10. Confirm the subscription is active

| | |
|---|---|
| **What are we doing?** | Checking that the subscription exists and is usable. |
| **Why?** | You cannot create anything without an active subscription. |

**Method 1: Subscriptions page**

1. In the search bar at the top of the Azure Portal, type **Subscriptions** and select it.
2. You should see a subscription named **Azure for Students**.
3. The **Status** column should say **Active**.

![Subscriptions page showing an Azure for Students subscription with status Active](../screenshots/account-setup/02-subscriptions-page.png)

**Method 2: Education Hub (shows remaining credit)**

1. In the search bar, type **Education** and open **Education** (the Azure Education Hub).
2. The overview shows your **credit remaining** and the date it expires.

![Azure Education Hub overview showing remaining student credit](../screenshots/azure-students/06-education-hub.png)

**How do we verify success?** ✅ The subscription is listed and its status is **Active**.

Write down (privately) the **Subscription name**. You will choose it in Azure CLI later. You do **not** need to share the subscription ID with anyone.

## 11. What if something goes wrong?

| Symptom | Likely cause | Fix |
|---|---|---|
| No subscription in the list | You signed in with a different account | Click your profile picture (top right) → **Switch directory** or **Sign out**, then sign in with the account you registered with. |
| Status **Disabled** | Credit used up, 12 months passed, or offer not renewed | Open the Education Hub and check credit/renewal. See [Troubleshooting](../docs/troubleshooting.md#subscription-disabled). |
| Status **Warned** | Credit almost used or expiring | Delete unused resources. See [Cost and security](../docs/cost-and-security.md). |
| Not eligible | Microsoft could not verify you | Use [Guide B: Azure free account](azure-free-trial.md). |

More help: [Troubleshooting guide](../docs/troubleshooting.md).

---

✅ **Done!** Next: [Windows setup](../prerequisites/windows-setup.md).
