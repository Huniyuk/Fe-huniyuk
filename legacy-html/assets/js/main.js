document.addEventListener("DOMContentLoaded", () => {
  // Render ikon Lucide (<i data-lucide="...">)
  if (window.lucide) window.lucide.createIcons();

  // Toggle menu navigasi di layar kecil
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("mainNav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  // Tombol salin (mis. "Salin Sandi" Wi-Fi)
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const original = btn.textContent;
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        btn.textContent = "Tersalin!";
      } catch {
        btn.textContent = "Gagal menyalin";
      }
      setTimeout(() => (btn.textContent = original), 1500);
    });
  });

  // Login: pilih peran lalu arahkan ke dashboard yang sesuai (demo, tanpa backend)
  const loginForm = document.querySelector("[data-login-form]");
  if (loginForm) {
    const tabs = loginForm.querySelectorAll("[data-target]");
    let target = tabs[0]?.dataset.target;
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => {
          t.classList.toggle("is-active", t === tab);
          t.setAttribute("aria-selected", String(t === tab));
        });
        target = tab.dataset.target;
      });
    });
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (target) window.location.href = target;
    });
  }

  // Placeholder jika foto kamar belum ada di assets/img
  document.querySelectorAll("img[data-fallback]").forEach((img) => {
    const markMissing = () => img.closest(".room-photo")?.classList.add("is-missing");
    if (img.complete && img.naturalWidth === 0) markMissing();
    else img.addEventListener("error", markMissing);
  });
});
