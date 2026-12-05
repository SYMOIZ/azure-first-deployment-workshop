# Windows setup (Windows 10 and 11)

[⬅ Main README](../README.md) · Next: [Install Azure CLI](install-azure-cli.md)

In this guide you will install the tools needed for the workshop:

| Tool | Required? | What it is for |
|---|---|---|
| A modern web browser | Yes | Azure Portal, GitHub, signing in |
| Git | Yes | Uploading code to GitHub |
| Azure CLI | Yes | Controlling Azure with commands ([separate guide](install-azure-cli.md)) |
| Google Antigravity | Optional | An AI-assisted code editor with a built-in terminal |
| Node.js (LTS) | Only for the [CLI deployment guide](../deployment/azure-cli-deployment.md) | Runs the Static Web Apps CLI |

---

## Before you start: open PowerShell

Almost every command in this workshop is typed into **PowerShell**.

1. Press the **Windows key**.
2. Type `PowerShell`.
3. Click **Windows PowerShell** (or **Terminal**).
   - To run as administrator (needed for some installs): right-click it → **Run as administrator** → **Yes**.

You will see a window with a line like:

```text
PS C:\Users\YourName>
```

That is the **prompt**. Type a command after it and press **Enter**.

> 💡 You type only the command, **not** the `PS C:\...>` part.

### Check that winget is available

`winget` is the Windows Package Manager. It installs programs with one command. It is included in current Windows 10 (1809+) and Windows 11.

```powershell
winget --version
```

**Expected output** (your version number will differ):

```text
v1.x.xxxx
```

If you see `winget : The term 'winget' is not recognized`, open the **Microsoft Store**, search **App Installer**, and click **Update** (or **Get**). Then close and reopen PowerShell. If you still cannot use winget, use the **manual download** links below for each tool.

---

## 1. Install a modern web browser

| | |
|---|---|
| **What are we doing?** | Making sure you have an up-to-date browser. |
| **Why?** | Azure Portal and Microsoft sign-in need a modern browser. |
| **Where?** | Microsoft Edge is already installed on Windows 10/11. |

Microsoft Edge is fine. If you prefer another browser:

```powershell
# Google Chrome (optional)
winget install --exact --id Google.Chrome

# Mozilla Firefox (optional)
winget install --exact --id Mozilla.Firefox
```

**Verify:** open the browser and go to <https://portal.azure.com>. You should see a Microsoft sign-in page.

> 💡 **Tip:** If you have several Microsoft accounts (school, work, personal), use a separate **browser profile** or an **InPrivate/Incognito** window for the workshop. This avoids signing in with the wrong account.

---

## 2. Install Git

| | |
|---|---|
| **What are we doing?** | Installing Git, the tool that tracks and uploads code. |
| **Why?** | We push the sample application to GitHub, and Azure deploys from GitHub. |
| **Where?** | PowerShell, or <https://git-scm.com/downloads/win> |

**Option A: winget (recommended)**

```powershell
winget install --exact --id Git.Git
```

Accept any prompts (type `Y` if asked to agree to source terms). Windows may ask "Do you want to allow this app to make changes?" → **Yes**.

**Option B: manual download**

1. Go to <https://git-scm.com/downloads/win>.
2. Download **64-bit Git for Windows Setup**.
3. Run it. The default options are fine for this workshop. Click **Next** until **Install**, then **Finish**.

**Then: close PowerShell and open a new one.** New programs are only found in new windows.

**Verify:**

```powershell
git --version
```

**Expected output:**

```text
git version 2.xx.x.windows.x
```

![PowerShell window showing git --version output](../screenshots/cli-installation/04-git-version.png)

**Tell Git who you are** (this name and email appear on your commits, which are public on public repositories):

```powershell
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

> 🔒 **Privacy tip:** GitHub gives you a private "noreply" email you can use instead. On GitHub: **Settings → Emails → Keep my email addresses private**, then copy the `@users.noreply.github.com` address and use it above.

Check it:

```powershell
git config --global --list
```

---

## 3. Install Azure CLI

This has its own guide: 👉 [Install Azure CLI on Windows](install-azure-cli.md)

---

## 4. (Optional) Install Google Antigravity

| | |
|---|---|
| **What are we doing?** | Installing an optional code editor. |
| **Why?** | It gives you a file explorer, editor, built-in terminal and AI assistance in one window. **You can complete the whole workshop without it** using PowerShell and Notepad, or another editor such as Visual Studio Code. |
| **Where?** | <https://antigravity.google/download> |

1. Go to <https://antigravity.google/download>.
2. Download the **Windows** installer.
3. Run the installer and follow the prompts.
4. Open Antigravity and sign in with a Google account when asked (needed for its AI features).

**Open a terminal inside Antigravity:** use the menu **Terminal → New Terminal**. On Windows it opens PowerShell by default, so every command in this workshop works there too.

> ⚠️ **AI tools and secrets:** Never paste passwords, deployment tokens or card details into an AI chat. Review any command an AI assistant suggests before running it, especially commands that delete resources.

---

## 5. (Only for the CLI deployment guide) Install Node.js LTS

Skip this unless you will follow [Deploy with Azure CLI](../deployment/azure-cli-deployment.md).

```powershell
winget install --exact --id OpenJS.NodeJS.LTS
```

Close and reopen PowerShell, then:

```powershell
node --version
npm --version
```

**Expected:** `v22.x.x` or newer for Node.js (the Static Web Apps CLI needs Node.js 18 or newer).

---

## 6. Get the workshop files

You need a copy of this repository on your computer. The simplest way is with Git:

```powershell
cd $HOME\Documents
git clone https://github.com/<WORKSHOP_OWNER>/azure-first-deployment-workshop.git
cd azure-first-deployment-workshop
```

Replace `<WORKSHOP_OWNER>` with the GitHub username your instructor gives you. (The deployment guide shows how to create **your own copy** on GitHub; you do not need to clone first if you follow that route.)

---

## 7. Final check

Run the included check script from inside the repository folder:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\verify-azure-cli.ps1
```

`-ExecutionPolicy Bypass` lets this one script run without changing your computer's settings permanently.

---

## Troubleshooting

| Problem | Fix |
|---|---|
| `git : The term 'git' is not recognized` | Close **all** PowerShell windows and open a new one. If it still fails, reinstall Git, or restart Windows. See [Troubleshooting](../docs/troubleshooting.md#git-is-not-recognized). |
| `winget` not recognized | Update **App Installer** from the Microsoft Store, or use manual downloads. |
| "This app has been blocked by your administrator" | Your computer is managed (school/work). Ask IT, or use a personal computer. |
| Installer says "requires administrator" | Re-open PowerShell with **Run as administrator**. |
| `running scripts is disabled on this system` | Use the `-ExecutionPolicy Bypass -File` form shown in step 7. |

---

✅ **Done!** Next: [Install Azure CLI](install-azure-cli.md).
