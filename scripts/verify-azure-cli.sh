#!/usr/bin/env bash
# Checks that the tools for the Azure First Deployment Workshop are ready (macOS / Linux / WSL / Git Bash).
# Read-only: this script does NOT create, change or delete anything in Azure.
#
# Usage:  bash scripts/verify-azure-cli.sh

set -u

failures=0
green='\033[0;32m'; red='\033[0;31m'; cyan='\033[0;36m'; yellow='\033[0;33m'; reset='\033[0m'

pass() { printf "${green}[PASS]${reset} %s\n" "$1"; }
fail() { printf "${red}[FAIL]${reset} %s\n" "$1"; failures=$((failures + 1)); }
info() { printf "${cyan}[INFO]${reset} %s\n" "$1"; }
warn() { printf "${yellow}[WARN]${reset} %s\n" "$1"; }

mask_id() {
  local id="${1:-}"
  if [ "${#id}" -lt 8 ]; then echo "********"; return; fi
  echo "${id:0:4}****-****-****-********${id: -4}"
}

echo
echo "=== Azure First Deployment Workshop: environment check ==="
echo

# 1. Azure CLI
if command -v az >/dev/null 2>&1; then
  az_version="$(az version --query '"azure-cli"' --output tsv 2>/dev/null)"
  if [ -n "$az_version" ]; then
    pass "Azure CLI is installed (version $az_version)."
  else
    fail "Azure CLI was found but 'az version' failed. Try reinstalling."
  fi
  have_az=1
else
  fail "Azure CLI ('az') was not found. See https://learn.microsoft.com/en-us/cli/azure/install-azure-cli"
  have_az=0
fi

# 2. Git
if command -v git >/dev/null 2>&1; then
  pass "Git is installed ($(git --version))."
else
  fail "Git was not found. See https://git-scm.com/downloads"
fi

# 3. Node.js (optional)
if command -v node >/dev/null 2>&1; then
  pass "Node.js is installed ($(node --version)). Only needed for the CLI deployment guide."
else
  info "Node.js not found. That is OK unless you follow deployment/azure-cli-deployment.md."
fi

# 4. Azure sign-in and subscription
if [ "$have_az" -eq 1 ]; then
  if ! az account show --output none >/dev/null 2>&1; then
    info "Not signed in to Azure yet. Run:  az login"
  else
    user_name="$(az account show --query 'user.name' --output tsv)"
    sub_name="$(az account show --query 'name' --output tsv)"
    sub_id="$(az account show --query 'id' --output tsv)"
    tenant_id="$(az account show --query 'tenantId' --output tsv)"
    state="$(az account show --query 'state' --output tsv)"

    pass "Signed in as: $user_name"
    info "Active subscription name : $sub_name"
    info "Subscription ID (masked) : $(mask_id "$sub_id")"
    info "Tenant ID (masked)       : $(mask_id "$tenant_id")"

    case "$state" in
      Enabled) pass "Subscription state is 'Enabled'." ;;
      Warned)  warn "Subscription state is 'Warned' (credit or offer may be ending). Check the Azure Portal." ;;
      *)       fail "Subscription state is '$state'. See docs/troubleshooting.md#subscription-disabled" ;;
    esac

    count="$(az account list --query '[].id' --output tsv 2>/dev/null | grep -c . || true)"
    if [ "${count:-0}" -gt 1 ]; then
      warn "You have $count subscriptions. Make sure the active one above is your workshop subscription."
      info "List them:  az account list --output table"
      info "Switch:     az account set --subscription \"<SUBSCRIPTION_ID>\""
    fi
  fi
fi

echo
if [ "$failures" -eq 0 ]; then
  printf "${green}All required checks passed. You are ready for the next step!${reset}\n"
  exit 0
else
  printf "${red}%s check(s) failed. Fix the [FAIL] items above, then run this script again.${reset}\n" "$failures"
  exit 1
fi
