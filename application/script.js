// Azure First Deployment Workshop - page behaviour
// Plain JavaScript, no libraries. Nothing is sent to any server.

(function () {
  "use strict";

  // ---------- 1. Welcome message ----------
  var form = document.getElementById("greeting-form");
  var nameInput = document.getElementById("participant-name");
  var errorBox = document.getElementById("form-error");
  var messageBox = document.getElementById("welcome-message");

  var greetings = [
    "Welcome to the cloud, {name}! ☁️ Your first Azure deployment is live.",
    "Great job, {name}! 🎉 You just deployed a website with Microsoft Azure.",
    "Hello {name}! 🚀 This page is served by Azure Static Web Apps."
  ];

  function showError(text) {
    errorBox.textContent = text;
    errorBox.hidden = false;
    messageBox.hidden = true;
    nameInput.setAttribute("aria-invalid", "true");
    nameInput.focus();
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var name = nameInput.value.trim();

    if (name.length === 0) {
      showError("Please type your name first.");
      return;
    }

    if (name.length > 50) {
      showError("Please use 50 characters or fewer.");
      return;
    }

    errorBox.hidden = true;
    nameInput.removeAttribute("aria-invalid");

    var template = greetings[Math.floor(Math.random() * greetings.length)];

    // textContent (not innerHTML) so that anything typed is shown as plain text, never run as code.
    messageBox.textContent = template.replace("{name}", name);
    messageBox.hidden = false;
  });

  // ---------- 2. Workshop checklist (saved in this browser only) ----------
  var STORAGE_KEY = "azure-workshop-checklist";
  var checkboxes = document.querySelectorAll("#checklist input[type='checkbox']");
  var progressText = document.getElementById("progress-text");

  function loadChecklist() {
    try {
      return JSON.parse(window.localStorage.getItem(STORAGE_KEY)) || {};
    } catch (e) {
      return {};
    }
  }

  function saveChecklist(state) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Storage can be blocked (for example in some private windows). The page still works.
    }
  }

  function updateProgress() {
    var done = 0;
    checkboxes.forEach(function (box) {
      if (box.checked) {
        done += 1;
      }
    });
    progressText.textContent = done + " of " + checkboxes.length + " complete" +
      (done === checkboxes.length ? " 🎉" : "");
  }

  var saved = loadChecklist();
  checkboxes.forEach(function (box) {
    box.checked = saved[box.dataset.step] === true;
    box.addEventListener("change", function () {
      saved[box.dataset.step] = box.checked;
      saveChecklist(saved);
      updateProgress();
    });
  });
  updateProgress();

  // ---------- 3. Deployment information ----------
  var host = window.location.hostname;
  var protocol = window.location.protocol;
  var badge = document.getElementById("environment-badge");
  var platform;

  if (host.endsWith(".azurestaticapps.net")) {
    platform = "Azure Static Web Apps";
    badge.textContent = "Live on Azure";
    badge.classList.add("is-azure");
  } else if (protocol === "file:") {
    platform = "Your computer (opened as a file)";
    badge.textContent = "Local preview";
  } else if (host === "localhost" || host === "127.0.0.1") {
    platform = "Your computer (local web server)";
    badge.textContent = "Local preview";
  } else {
    platform = "A web server (custom domain or other host)";
    badge.textContent = "Online";
  }

  document.getElementById("info-host").textContent = host || "(local file)";
  document.getElementById("info-platform").textContent = platform;
  document.getElementById("info-protocol").textContent =
    protocol === "https:" ? "HTTPS (encrypted) 🔒" : protocol.replace(":", "").toUpperCase();
  document.getElementById("info-time").textContent = new Date().toLocaleString();
})();
