document.addEventListener("DOMContentLoaded", () => {
  // Mobile nav toggle
  const toggle = document.getElementById("nav-toggle");
  const nav = document.getElementById("nav-content");
  toggle?.addEventListener("click", () => nav?.classList.toggle("hidden"));

  // Apps dropdown toggle
  const appsToggle = document.getElementById("apps-toggle");
  const appsMenu = document.getElementById("apps-menu");
  appsToggle?.addEventListener("click", (e) => {
    e.stopPropagation();
    appsMenu?.classList.toggle("hidden");
  });

  document.addEventListener("click", () => {
    appsMenu?.classList.add("hidden");
  });

  document.querySelectorAll("#nav-content a").forEach((link) => {
    link.addEventListener("click", () => {
      nav?.classList.add("hidden");
      appsMenu?.classList.add("hidden");
    });
  });

  // Cookie banner
  const COOKIE_KEY = "msmecodex_cookie_consent";
  const banner = document.getElementById("cookie-banner");
  if (!localStorage.getItem(COOKIE_KEY)) {
    banner?.classList.remove("hidden");
  }
  document.getElementById("cookie-accept")?.addEventListener("click", () => {
    localStorage.setItem(COOKIE_KEY, "accepted");
    banner?.classList.add("hidden");
  });
  document.getElementById("cookie-reject")?.addEventListener("click", () => {
    localStorage.setItem(COOKIE_KEY, "rejected");
    banner?.classList.add("hidden");
  });

  // Homepage live search & platform filter
  const searchInput = document.getElementById("app-search");
  const filterBtns = document.querySelectorAll("[data-platform-filter]");
  const appCards = document.querySelectorAll("[data-app-card]");
  const emptyState = document.getElementById("apps-empty");
  let activePlatform = "All";

  function filterApps() {
    if (!appCards.length) return;
    const q = (searchInput?.value || "").trim().toLowerCase();
    let visibleCount = 0;

    appCards.forEach((card) => {
      const name = (card.dataset.name || "").toLowerCase();
      const desc = (card.dataset.desc || "").toLowerCase();
      const platforms = (card.dataset.platforms || "").split(",");
      const matchesQuery = !q || name.includes(q) || desc.includes(q);
      const matchesPlatform = activePlatform === "All" || platforms.includes(activePlatform);

      if (matchesQuery && matchesPlatform) {
        card.classList.remove("hidden");
        visibleCount++;
      } else {
        card.classList.add("hidden");
      }
    });

    if (emptyState) {
      emptyState.classList.toggle("hidden", visibleCount > 0);
    }
  }

  searchInput?.addEventListener("input", filterApps);

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activePlatform = btn.dataset.platformFilter || "All";
      filterBtns.forEach((b) => {
        b.classList.remove("gradient", "text-white", "shadow");
        b.classList.add("bg-white", "text-gray-700", "border", "border-gray-200");
      });
      btn.classList.add("gradient", "text-white", "shadow");
      btn.classList.remove("bg-white", "text-gray-700", "border", "border-gray-200");
      filterApps();
    });
  });

  // Download Modal (supports relative prefix for subpages)
  const modal = document.getElementById("download-modal");
  const modalTitle = document.getElementById("modal-app-title");
  const modalVersion = document.getElementById("modal-app-version");
  const modalList = document.getElementById("modal-downloads-list");
  const modalClose = document.getElementById("modal-close");

  window.copyBrewCommand = function (btn, command = "brew install --cask msmecodex/tap/mobilev") {
    const finish = () => {
      if (!btn) return;
      const original = btn.dataset.originalLabel || btn.textContent;
      btn.dataset.originalLabel = original;
      btn.textContent = "Copied ✓";
      setTimeout(() => {
        btn.textContent = original;
      }, 2000);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(command).then(finish).catch(() => {
        fallbackCopy(command);
        finish();
      });
    } else {
      fallbackCopy(command);
      finish();
    }
  };

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "absolute";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch (_) {}
    document.body.removeChild(ta);
  }

  window.openDownloadModal = function (slug, rootPrefix = "") {
    const app = (window.MSME_APPS || []).find((a) => a.slug === slug);
    if (!app || !modal) return;

    modalTitle.textContent = `Download ${app.name}`;
    modalVersion.textContent = `${app.version} • ${app.category} • Official MSMECodex Release`;

    modalList.innerHTML = app.downloads
      .map((d) => {
        if (d.type === "playstore") {
          if (d.type === "command") {
          return `
            <div class="p-4 rounded-xl border border-gray-200 hover:border-pink-400 transition bg-gray-50 space-y-2.5">
              <div class="flex items-center justify-between gap-4">
                <div>
                  <div class="font-semibold text-gray-900">${d.os}</div>
                  <div class="text-xs text-gray-500 mt-0.5">${d.detail}</div>
                </div>
                <button type="button" onclick="copyBrewCommand(this, '${d.command}')"
                  class="px-5 py-2 rounded-full text-sm font-bold gradient text-white shadow btn-glow transition shrink-0 cursor-pointer">
                  ${d.cta}
                </button>
              </div>
              <pre class="bg-gray-900 text-emerald-300 text-xs rounded-lg px-3 py-2.5 overflow-x-auto select-all"><code>${d.command}</code></pre>
            </div>`;
        }
        return `
            <div class="flex items-center justify-between gap-4 p-4 rounded-xl border border-gray-200 hover:border-pink-400 transition bg-gray-50">
              <div>
                <div class="font-semibold text-gray-900">${d.os}</div>
                <div class="text-xs text-gray-500 mt-0.5">${d.detail}</div>
              </div>
              <a href="${d.url}" target="_blank" rel="noopener"
                class="px-5 py-2.5 rounded-full text-sm font-bold gradient text-white shadow btn-glow transition shrink-0">
                ${d.cta}
              </a>
            </div>`;
        }
        if (d.type === "direct") {
          if (d.type === "command") {
          return `
            <div class="p-4 rounded-xl border border-gray-200 hover:border-pink-400 transition bg-gray-50 space-y-2.5">
              <div class="flex items-center justify-between gap-4">
                <div>
                  <div class="font-semibold text-gray-900">${d.os}</div>
                  <div class="text-xs text-gray-500 mt-0.5">${d.detail}</div>
                </div>
                <button type="button" onclick="copyBrewCommand(this, '${d.command}')"
                  class="px-5 py-2 rounded-full text-sm font-bold gradient text-white shadow btn-glow transition shrink-0 cursor-pointer">
                  ${d.cta}
                </button>
              </div>
              <pre class="bg-gray-900 text-emerald-300 text-xs rounded-lg px-3 py-2.5 overflow-x-auto select-all"><code>${d.command}</code></pre>
            </div>`;
        }
        return `
            <div class="flex items-center justify-between gap-4 p-4 rounded-xl border border-gray-200 hover:border-pink-400 transition bg-gray-50">
              <div>
                <div class="font-semibold text-gray-900">${d.os}</div>
                <div class="text-xs text-gray-500 mt-0.5">${d.detail}</div>
              </div>
              <a href="${rootPrefix}${d.url}" download
                class="px-5 py-2.5 rounded-full text-sm font-bold gradient text-white shadow btn-glow transition shrink-0">
                ${d.cta}
              </a>
            </div>`;
        }
        if (d.type === "command") {
          return `
            <div class="p-4 rounded-xl border border-gray-200 hover:border-pink-400 transition bg-gray-50 space-y-2.5">
              <div class="flex items-center justify-between gap-4">
                <div>
                  <div class="font-semibold text-gray-900">${d.os}</div>
                  <div class="text-xs text-gray-500 mt-0.5">${d.detail}</div>
                </div>
                <button type="button" onclick="copyBrewCommand(this, '${d.command}')"
                  class="px-5 py-2 rounded-full text-sm font-bold gradient text-white shadow btn-glow transition shrink-0 cursor-pointer">
                  ${d.cta}
                </button>
              </div>
              <pre class="bg-gray-900 text-emerald-300 text-xs rounded-lg px-3 py-2.5 overflow-x-auto select-all"><code>${d.command}</code></pre>
            </div>`;
        }
        return `
          <div class="flex items-center justify-between gap-4 p-4 rounded-xl border border-dashed border-gray-200 bg-gray-50/60">
            <div>
              <div class="font-semibold text-gray-500">${d.os}</div>
              <div class="text-xs text-gray-400 mt-0.5">${d.detail}</div>
            </div>
            <span class="px-4 py-2 rounded-full text-xs font-semibold bg-gray-200 text-gray-600 shrink-0">${d.cta}</span>
          </div>`;
      })
      .join("");

    modal.classList.remove("hidden");
    modal.classList.add("flex");
  };

  modalClose?.addEventListener("click", () => {
    modal?.classList.add("hidden");
    modal?.classList.remove("flex");
  });

  modal?.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.add("hidden");
      modal.classList.remove("flex");
    }
  });
});
