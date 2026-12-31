// Theme toggle (persisted in localStorage)
const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");

const savedTheme = localStorage.getItem("theme") || "dark";
root.setAttribute("data-theme", savedTheme);
themeIcon.textContent = savedTheme === "dark" ? "☀" : "☾";

themeToggle.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
  themeIcon.textContent = next === "dark" ? "☀" : "☾";
});

// Subtle role rotator in hero
const roles = [
  "Data Scientist • Data Engineer",
  "Cybersecurity Analyst • CTF Player",
  "Polyglot Builder • AI & Systems"
];
const typedEl = document.getElementById("typed-role");
let roleIdx = 0;
let charIdx = roles[0].length;
let deleting = true;

function tickRole() {
  const current = roles[roleIdx];
  if (!deleting) {
    charIdx++;
    typedEl.textContent = current.slice(0, charIdx);
    if (charIdx === current.length) {
      deleting = true;
      return setTimeout(tickRole, 2200);
    }
    return setTimeout(tickRole, 48);
  } else {
    charIdx--;
    typedEl.textContent = current.slice(0, charIdx);
    if (charIdx === 0) {
      deleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      return setTimeout(tickRole, 280);
    }
    return setTimeout(tickRole, 24);
  }
}
setTimeout(tickRole, 2200);

// Domain filters for featured projects
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const target = btn.dataset.filter;
    projectCards.forEach((card) => {
      const cats = (card.dataset.category || "").split(" ");
      const show = target === "all" || cats.includes(target);
      card.classList.toggle("hidden", !show);
    });
  });
});

// Copy email helper
const copyBtn = document.getElementById("copy-email");
if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(copyBtn.dataset.email);
      const original = copyBtn.textContent;
      copyBtn.textContent = "Copied!";
      setTimeout(() => (copyBtn.textContent = original), 1600);
    } catch {
      copyBtn.textContent = copyBtn.dataset.email;
    }
  });
}

// Dynamic copyright year
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());
