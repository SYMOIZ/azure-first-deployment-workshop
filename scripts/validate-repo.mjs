#!/usr/bin/env node
// Repository checks for the Azure First Deployment Workshop. No dependencies (Node.js 18+).
//
//   node scripts/validate-repo.mjs
//
// Checks:
//   1. Every relative Markdown link and image points to a file that exists.
//   2. Every #anchor link points to a heading that exists (GitHub heading rules).
//   3. Every image in Markdown has alt text.
//   4. Every .json file parses.
//   5. No obvious secrets (keys, tokens, private keys) are committed.
//   6. The required repository structure exists.

import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, dirname, relative, resolve, extname, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const ignoredDirs = new Set([".git", "node_modules", ".swa"]);
const errors = [];
const warnings = [];

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    if (ignoredDirs.has(name)) continue;
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

const rel = (p) => relative(root, p).split(sep).join("/");
const files = walk(root);
const markdownFiles = files.filter((f) => extname(f).toLowerCase() === ".md");

// ---------- GitHub-style heading anchors ----------
function slugify(text) {
  return text
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1") // [text](url) -> text
    .replace(/<[^>]+>/g, "")                // inline HTML
    .replace(/[`*~]/g, "")                  // code / emphasis markers
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s_-]/gu, "")      // drop punctuation and emoji
    .replace(/\s/g, "-");
}

function stripCodeBlocks(text) {
  return text.replace(/^(```|~~~)[\s\S]*?^\1/gm, "");
}

const anchorCache = new Map();
function anchorsOf(file) {
  if (anchorCache.has(file)) return anchorCache.get(file);
  const text = stripCodeBlocks(readFileSync(file, "utf8"));
  const counts = new Map();
  const anchors = new Set();
  for (const line of text.split(/\r?\n/)) {
    const m = /^(#{1,6})\s+(.*?)\s*#*\s*$/.exec(line);
    if (!m) continue;
    const base = slugify(m[2]);
    const n = counts.get(base) || 0;
    anchors.add(n === 0 ? base : `${base}-${n}`);
    counts.set(base, n + 1);
  }
  anchorCache.set(file, anchors);
  return anchors;
}

// ---------- 1-3. Links, images, alt text ----------
let linkCount = 0;
let imageCount = 0;
for (const file of markdownFiles) {
  const text = stripCodeBlocks(readFileSync(file, "utf8"))
    .replace(/`[^`\n]*`/g, ""); // ignore inline code
  const linkRe = /(!?)\[([^\]]*)\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g;
  let m;
  while ((m = linkRe.exec(text)) !== null) {
    const [, bang, label, target] = m;
    const isImage = bang === "!";
    if (isImage) {
      imageCount++;
      if (!label.trim()) errors.push(`${rel(file)}: image without alt text -> ${target}`);
    } else {
      linkCount++;
    }
    if (/^(https?:|mailto:)/i.test(target)) continue;

    const [pathPart, anchor] = target.split("#");
    const targetFile = pathPart ? resolve(dirname(file), decodeURIComponent(pathPart)) : file;

    if (!existsSync(targetFile)) {
      errors.push(`${rel(file)}: broken ${isImage ? "image" : "link"} -> ${target}`);
      continue;
    }
    if (anchor && extname(targetFile).toLowerCase() === ".md") {
      if (!anchorsOf(targetFile).has(anchor.toLowerCase())) {
        errors.push(`${rel(file)}: missing anchor #${anchor} in ${rel(targetFile)}`);
      }
    }
  }
}

// ---------- 4. JSON ----------
for (const file of files.filter((f) => extname(f).toLowerCase() === ".json")) {
  try {
    JSON.parse(readFileSync(file, "utf8"));
  } catch (e) {
    errors.push(`${rel(file)}: invalid JSON (${e.message})`);
  }
}

// ---------- 5. Secret patterns ----------
const secretPatterns = [
  ["GitHub token", new RegExp("\\b(gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,})")],
  ["AWS access key", new RegExp("\\bAKIA[0-9A-Z]{16}\\b")],
  ["Private key", new RegExp("-----BEGIN [A-Z ]*PRIVATE KEY-----")],
  ["Azure storage connection string", new RegExp("AccountKey=[A-Za-z0-9+/=]{40,}")],
  ["Azure client secret", new RegExp("\\b[A-Za-z0-9_~.-]{3}8Q~[A-Za-z0-9_~.-]{31,34}\\b")],
];
const textExtensions = new Set([".md", ".html", ".css", ".js", ".mjs", ".json", ".yml", ".yaml", ".ps1", ".sh", ".txt", ""]);
for (const file of files) {
  if (!textExtensions.has(extname(file).toLowerCase())) continue;
  if (rel(file) === "scripts/validate-repo.mjs") continue;
  const text = readFileSync(file, "utf8");
  for (const [name, re] of secretPatterns) {
    if (re.test(text)) errors.push(`${rel(file)}: possible secret found (${name})`);
  }
}
for (const file of files) {
  const base = rel(file).split("/").pop();
  if (/^\.env(\..*)?$/.test(base) && base !== ".env.example") {
    errors.push(`${rel(file)}: .env files must not be committed`);
  }
}

// ---------- 6. Required structure ----------
const required = [
  "README.md", "LICENSE", ".gitignore",
  "account-setup/README.md", "account-setup/azure-for-students.md", "account-setup/azure-free-trial.md",
  "prerequisites/windows-setup.md", "prerequisites/install-azure-cli.md", "prerequisites/connect-azure-cli.md",
  "application/index.html", "application/style.css", "application/script.js", "application/staticwebapp.config.json",
  "deployment/azure-static-web-apps.md", "deployment/azure-cli-deployment.md",
  "scripts/verify-azure-cli.ps1", "scripts/verify-azure-cli.sh",
  "screenshots/account-setup", "screenshots/azure-students", "screenshots/azure-free-trial",
  "screenshots/cli-installation", "screenshots/cli-login", "screenshots/deployment",
];
for (const p of required) {
  if (!existsSync(join(root, p))) errors.push(`missing required path: ${p}`);
}

// ---------- 7. Screenshots not referenced anywhere (warning only) ----------
const allMarkdown = markdownFiles.map((f) => readFileSync(f, "utf8")).join("\n");
for (const file of files.filter((f) => rel(f).startsWith("screenshots/") && /\.(png|jpe?g|gif|webp)$/i.test(f))) {
  const name = rel(file).replace(/^screenshots\//, "");
  if (!allMarkdown.includes(name)) warnings.push(`unused screenshot: ${rel(file)}`);
}

// ---------- Report ----------
console.log(`Checked ${markdownFiles.length} Markdown files, ${linkCount} links, ${imageCount} images.`);
for (const w of warnings) console.log(`WARN  ${w}`);
if (errors.length) {
  for (const e of errors) console.error(`ERROR ${e}`);
  console.error(`\n${errors.length} problem(s) found.`);
  process.exit(1);
}
console.log("All checks passed.");
