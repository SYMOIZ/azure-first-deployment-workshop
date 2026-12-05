<#
.SYNOPSIS
    Checks that the tools for the Azure First Deployment Workshop are ready.

.DESCRIPTION
    Read-only checks. This script does NOT create, change or delete anything in Azure.
    It checks: Azure CLI installed, Git installed, Node.js (optional), Azure sign-in,
    and the active subscription. Subscription and tenant IDs are masked in the output.

.EXAMPLE
    powershell -ExecutionPolicy Bypass -File .\scripts\verify-azure-cli.ps1
#>

[CmdletBinding()]
param()

$ErrorActionPreference = 'Continue'
$failures = 0

function Write-Pass([string]$Message) { Write-Host "[PASS] $Message" -ForegroundColor Green }
function Write-Fail([string]$Message) { Write-Host "[FAIL] $Message" -ForegroundColor Red; $script:failures++ }
function Write-Info([string]$Message) { Write-Host "[INFO] $Message" -ForegroundColor Cyan }
function Write-Warn([string]$Message) { Write-Host "[WARN] $Message" -ForegroundColor Yellow }

function Get-MaskedId([string]$Id) {
    if ([string]::IsNullOrEmpty($Id) -or $Id.Length -lt 8) { return '********' }
    return $Id.Substring(0, 4) + '****-****-****-********' + $Id.Substring($Id.Length - 4)
}

Write-Host ''
Write-Host '=== Azure First Deployment Workshop: environment check ===' -ForegroundColor White
Write-Host ''

# 1. Azure CLI installed?
$azCommand = Get-Command az -ErrorAction SilentlyContinue
if (-not $azCommand) {
    Write-Fail "Azure CLI ('az') was not found."
    Write-Info  "Install it:  winget install --exact --id Microsoft.AzureCLI"
    Write-Info  'Then CLOSE and REOPEN PowerShell and run this script again.'
    Write-Info  'Guide: prerequisites/install-azure-cli.md'
}
else {
    $versionJson = az version --output json 2>$null
    if ($LASTEXITCODE -eq 0 -and $versionJson) {
        $version = ($versionJson | Out-String | ConvertFrom-Json).'azure-cli'
        Write-Pass "Azure CLI is installed (version $version)."
    }
    else {
        Write-Fail "Azure CLI was found but 'az version' failed. Try reinstalling."
    }
}

# 2. Git installed?
$gitCommand = Get-Command git -ErrorAction SilentlyContinue
if ($gitCommand) {
    Write-Pass ("Git is installed (" + (git --version) + ").")
}
else {
    Write-Fail "Git was not found. Install it: winget install --exact --id Git.Git (then reopen PowerShell)."
}

# 3. Node.js (only needed for the CLI deployment guide)
$nodeCommand = Get-Command node -ErrorAction SilentlyContinue
if ($nodeCommand) {
    Write-Pass ("Node.js is installed (" + (node --version) + "). Only needed for the CLI deployment guide.")
}
else {
    Write-Info 'Node.js not found. That is OK unless you follow deployment/azure-cli-deployment.md.'
}

# 4. Signed in to Azure? (only if az exists)
if ($azCommand) {
    $accountJson = az account show --output json 2>$null
    if ($LASTEXITCODE -ne 0 -or -not $accountJson) {
        Write-Info "Not signed in to Azure yet. Run:  az login"
        Write-Info 'Guide: prerequisites/connect-azure-cli.md'
    }
    else {
        $account = $accountJson | Out-String | ConvertFrom-Json
        Write-Pass ("Signed in as: " + $account.user.name)
        Write-Info ("Active subscription name : " + $account.name)
        Write-Info ("Subscription ID (masked) : " + (Get-MaskedId $account.id))
        Write-Info ("Tenant ID (masked)       : " + (Get-MaskedId $account.tenantId))

        if ($account.state -eq 'Enabled') {
            Write-Pass "Subscription state is 'Enabled'."
        }
        elseif ($account.state -eq 'Warned') {
            Write-Warn "Subscription state is 'Warned' (credit or offer may be ending). Check the Azure Portal."
        }
        else {
            Write-Fail ("Subscription state is '" + $account.state + "'. See docs/troubleshooting.md#subscription-disabled")
        }

        # Count in PowerShell: special characters in --query can be mangled by az.cmd on Windows.
        $subscriptionCount = @(az account list --output json 2>$null | Out-String | ConvertFrom-Json).Count
        if ($subscriptionCount -gt 1) {
            Write-Warn "You have $subscriptionCount subscriptions. Make sure the active one above is your workshop subscription."
            Write-Info 'List them:   az account list --output table'
            Write-Info 'Switch:      az account set --subscription "<SUBSCRIPTION_ID>"'
        }
    }
}

Write-Host ''
if ($failures -eq 0) {
    Write-Host 'All required checks passed. You are ready for the next step!' -ForegroundColor Green
    exit 0
}
else {
    Write-Host "$failures check(s) failed. Fix the [FAIL] items above, then run this script again." -ForegroundColor Red
    exit 1
}
