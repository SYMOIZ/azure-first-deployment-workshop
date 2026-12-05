# Install Azure CLI on Windows

[⬅ Windows setup](windows-setup.md) · Next: [Connect Azure CLI](connect-azure-cli.md)

**Official documentation:** <https://learn.microsoft.com/en-us/cli/azure/install-azure-cli-windows>

> **Facts checked:** December 2026. The official page listed Azure CLI **2.94.0** as the current version. Your version may be newer; that is fine.

---

## What are we doing?

Installing **Azure CLI**, a free Microsoft program. After installing it you can type commands that start with `az` to sign in to Azure and manage resources.

## Why are we doing it?

- It lets you check your account and subscription quickly.
- The [CLI deployment guide](../deployment/azure-cli-deployment.md) and the [cleanup steps](../docs/cost-and-security.md#5-cleanup-delete-everything-you-created) use it.
- It is how professionals automate Azure.

## Where should we go?

PowerShell on your Windows computer. See [how to open PowerShell](windows-setup.md#before-you-start-open-powershell).

![Official Azure CLI installation page for Windows on Microsoft Learn](../screenshots/cli-installation/01-docs-page.png)

---

## Option A (recommended): install with winget

1. Open **PowerShell** (normal or administrator).
2. Type:

   ```powershell
   winget install --exact --id Microsoft.AzureCLI
   ```

   `--exact` makes sure winget installs the official Microsoft package, not a similarly named one.

3. If asked to agree to source agreements, type `Y` and press **Enter**.
4. If Windows asks "Do you want to allow this app to make changes to your device?", click **Yes**.

**What should we expect?** Download and install progress, ending with:

```text
Successfully installed
```

![PowerShell window showing winget installing Microsoft.AzureCLI](../screenshots/cli-installation/02-winget-install.png)

5. **Close every PowerShell window and open a new one.** Microsoft's documentation says you must close and reopen any active terminal window to use Azure CLI after installing.

---

## Option B: install with the MSI installer (click-through)

Use this if winget does not work.

1. Download the 64-bit installer: <https://aka.ms/installazurecliwindowsx64>
2. Open the downloaded `.msi` file.
3. Accept the license and click **Install**, then **Yes** to the Windows prompt, then **Finish**.
4. Close and reopen PowerShell.

---

## Option C: install with a PowerShell script

This is the official PowerShell method. **Open PowerShell as administrator** first, then paste:

```powershell
$ProgressPreference = 'SilentlyContinue'
Invoke-WebRequest -Uri https://aka.ms/installazurecliwindowsx64 -OutFile .\AzureCLI.msi
Start-Process msiexec.exe -Wait -ArgumentList '/I', 'AzureCLI.msi', '/quiet'
Remove-Item .\AzureCLI.msi
```

What each line does:

| Line | Meaning |
|---|---|
| `$ProgressPreference = 'SilentlyContinue'` | Hides the progress bar, which makes the download much faster. |
| `Invoke-WebRequest ...` | Downloads the official 64-bit installer from Microsoft. |
| `Start-Process msiexec.exe ...` | Runs the installer silently and waits for it to finish. |
| `Remove-Item .\AzureCLI.msi` | Deletes the downloaded installer file. |

Close and reopen PowerShell when it finishes.

---

## Verify the installation

In a **new** PowerShell window:

```powershell
az version
```

**Expected output** (numbers will differ):

```json
{
  "azure-cli": "2.94.0",
  "azure-cli-core": "2.94.0",
  "azure-cli-telemetry": "1.1.0",
  "extensions": {}
}
```

![PowerShell window showing az version output](../screenshots/cli-installation/03-az-version.png)

You may also see a line like `WARNING: You have 2 update(s) available.` That is normal. To update later:

```powershell
az upgrade
```

Or run the workshop check script (from the repository folder):

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\verify-azure-cli.ps1
```

**Expected:** green `[PASS]` lines for Azure CLI. Lines about login are `[INFO]` until you finish the [next guide](connect-azure-cli.md).

✅ **Success:** `az version` prints a version number.

---

## What if something goes wrong?

| Problem | Cause | Fix |
|---|---|---|
| `az : The term 'az' is not recognized as the name of a cmdlet...` | PowerShell window was open before the install | Close **all** PowerShell/Terminal windows (including inside Antigravity or VS Code) and open a new one. |
| Still not recognized after reopening | Install failed or PATH not updated | Restart Windows. Then check `Test-Path "C:\Program Files\Microsoft SDKs\Azure\CLI2\wbin\az.cmd"`. If it says `False`, reinstall with Option B. |
| `winget` not recognized | App Installer missing or old | Update **App Installer** from the Microsoft Store, or use Option B. |
| "This installation package could not be opened" / MSI error | Download corrupted or blocked | Download again. If on a managed computer, ask IT. |
| Error 1603 / access denied | No administrator rights | Run PowerShell as administrator, or ask IT. |
| `az version` is very slow the first time | First run builds a cache | Wait; it is faster afterwards. |
| Company proxy blocks downloads | Network restrictions | Try another network (phone hotspot) or ask IT. |

More: [Troubleshooting guide](../docs/troubleshooting.md#azure-cli-command-not-recognized) · [Official troubleshooting](https://learn.microsoft.com/en-us/cli/azure/install-azure-cli-windows#troubleshooting)

---

✅ **Done!** Next: [Connect Azure CLI to your account](connect-azure-cli.md).
