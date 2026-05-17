const SITE = {
  name: "Aidroidja Tech",
  email: "aidroidja@gmail.com",
  developer: "Aidroidja Tech",
  country: "India",
};

function applySiteEmail() {
  document.querySelectorAll("[data-site-email]").forEach((el) => {
    const mode = el.getAttribute("data-site-email");
    if (mode === "text") {
      el.textContent = SITE.email;
    } else if (mode === "mailto") {
      el.href = `mailto:${SITE.email}`;
    } else if (mode === "gmail") {
      el.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(SITE.email)}`;
    }
  });
}

function setYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

function setActiveNav() {
  const page = document.body.dataset.page;
  if (!page) return;
  document.querySelectorAll(".header-nav a[data-nav]").forEach((link) => {
    link.classList.toggle("is-active", link.dataset.nav === page);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  applySiteEmail();
  setYear();
  setActiveNav();
});
