const checklistItems = [
  { text: "MongoDB Atlas account ক্লায়েন্টের ইমেইলে তৈরি করো", tag: "critical" },
  { text: "Database cluster setup করো (M0 বা Flex)", tag: "critical" },
  { text: "Connection string .env ফাইলে সেট করো", tag: "critical" },
  { text: "GitHub repo ক্লায়েন্টকে transfer করো বা invite করো", tag: "critical" },
  { text: "Vercel-এ frontend deploy করো (GitHub connect)", tag: "important" },
  { text: "Render-এ backend deploy করো", tag: "important" },
  { text: "Domain কিনে Vercel/Render-এ DNS point করো", tag: "important" },
  { text: "SSL certificate verify করো (auto হওয়ার কথা)", tag: "standard" },
  { text: "Environment variables production-এ সেট করো", tag: "critical" },
  { text: "ক্লায়েন্টকে সব platform-এর login credentials দাও", tag: "important" },
  { text: "মাসিক খরচের invoice/agreement তৈরি করো", tag: "important" },
  { text: "Final testing করো এবং ক্লায়েন্টকে walkthrough দাও", tag: "standard" },
];

const checkedItems = new Array(checklistItems.length).fill(false);

function showTab(name, btn) {
  document.querySelectorAll(".panel").forEach((panel) => panel.classList.remove("active"));
  document.querySelectorAll(".tab-btn").forEach((button) => button.classList.remove("active"));

  document.getElementById(`panel-${name}`).classList.add("active");
  btn.classList.add("active");
}

function calculate() {
  const frontend = +document.getElementById("c-frontend").value;
  const backend = +document.getElementById("c-backend").value;
  const db = +document.getElementById("c-db").value;
  const domain = +document.getElementById("c-domain").value;
  const rate = +document.getElementById("c-rate").value || 110;
  const maint = +document.getElementById("c-maintenance").value || 0;
  const markup = +document.getElementById("c-markup").value;

  const subtotal = frontend + backend + db + domain;
  const markupAmt = (subtotal * markup) / 100;
  const totalUsd = subtotal + markupAmt;
  const totalBdt = Math.round(totalUsd * rate);
  const grand = totalBdt + maint;

  document.getElementById("o-frontend").textContent = `$${frontend}`;
  document.getElementById("o-backend").textContent = `$${backend}`;
  document.getElementById("o-db").textContent = `$${db}`;
  document.getElementById("o-domain").textContent = `$${domain}`;
  document.getElementById("o-subtotal").textContent = `$${subtotal}`;
  document.getElementById("o-markup-pct").textContent = markup;
  document.getElementById("o-markup").textContent = `$${markupAmt.toFixed(2)}`;
  document.getElementById("o-bdt").textContent = `৳${totalBdt.toLocaleString("bn-BD")}`;
  document.getElementById("o-maintenance").textContent = `৳${maint.toLocaleString("bn-BD")}`;
  document.getElementById("o-total").textContent = `৳${grand.toLocaleString("bn-BD")}`;
  document.getElementById("o-note").textContent =
    `Infrastructure খরচ: $${subtotal}/মাস → ৳${Math.round(subtotal * rate).toLocaleString()} + ${markup}% markup = ৳${totalBdt.toLocaleString()}। তার উপর maintenance ৳${maint.toLocaleString()}।`;
}

function renderChecklist() {
  const container = document.getElementById("checklist-container");
  const tagLabel = { critical: "Critical", important: "Important", standard: "Standard" };
  const tagClass = { critical: "tag-critical", important: "tag-important", standard: "tag-standard" };

  container.innerHTML = checklistItems.map((item, index) => `
    <div class="check-item ${checkedItems[index] ? "done" : ""}" data-check-index="${index}" role="checkbox" aria-checked="${checkedItems[index]}">
      <div class="check-box"></div>
      <div class="check-text">${item.text}</div>
      <span class="check-tag ${tagClass[item.tag]}">${tagLabel[item.tag]}</span>
    </div>
  `).join("");

  const done = checkedItems.filter(Boolean).length;
  const pct = Math.round((done / checklistItems.length) * 100);
  document.getElementById("progress-fill").style.width = `${pct}%`;
  document.getElementById("progress-text").textContent = `${done} / ${checklistItems.length} done`;
}

function toggleItem(index) {
  checkedItems[index] = !checkedItems[index];
  renderChecklist();
}

function getPreferredTheme() {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme) return savedTheme;
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

function updateThemeButton(theme) {
  const button = document.getElementById("theme-toggle");
  const icon = document.getElementById("theme-toggle-icon");
  const text = document.getElementById("theme-toggle-text");
  const isDark = theme === "dark";

  icon.textContent = isDark ? "☀️" : "🌙";
  text.textContent = isDark ? "Light" : "Dark";
  button.setAttribute("aria-label", isDark ? "Switch to light" : "Switch to dark");
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("theme", theme);
  updateThemeButton(theme);
}

function initTheme() {
  const theme = getPreferredTheme();
  document.documentElement.dataset.theme = theme;
  updateThemeButton(theme);

  document.getElementById("theme-toggle").addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
  });
}

function initTabs() {
  document.querySelectorAll(".tab-btn").forEach((button) => {
    button.addEventListener("click", () => showTab(button.dataset.tab, button));
  });
}

function initCalculator() {
  document.querySelectorAll("#panel-calculator select, #panel-calculator input").forEach((field) => {
    field.addEventListener("input", calculate);
    field.addEventListener("change", calculate);
  });

  calculate();
}

function initChecklist() {
  document.getElementById("checklist-container").addEventListener("click", (event) => {
    const item = event.target.closest("[data-check-index]");
    if (!item) return;
    toggleItem(+item.dataset.checkIndex);
  });

  renderChecklist();
}

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initTabs();
  initCalculator();
  initChecklist();
});

window.showTab = showTab;
window.calculate = calculate;
window.toggleItem = toggleItem;
