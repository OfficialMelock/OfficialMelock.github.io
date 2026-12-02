(() => {
  const cfg = window.SITE_CONFIG;
  let lang = (navigator.language || "de").toLowerCase().startsWith("de") ? "de" : "en";
  let filter = "all";
  let query = "";
  let openAppId = null;
  let activeShotIndex = 0;
  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const counts = {
    all: cfg.apps.length,
    win: cfg.apps.filter((a) => a.platform === "windows").length,
    and: cfg.apps.filter((a) => a.platform === "android").length,
    top: cfg.apps.filter((a) => a.featured).length
  };

  const I18N = {
    de: {
      navApps: "Programme",
      navSupport: "Unterstützen",
      navGithub: "GitHub",
      heroBadge: "Open-Source Software von OfficialMelock · Windows & Android",
      heroTitle: "Starke Tools für Windows & Android — 100\u00A0% lokal, ohne Abo und ohne Werbung.",
      heroDesc:
        "Vom All-in-One PDF-Studio über das lokale Business-Cockpit bis zur Android-Datenschutz-Suite: Alle Programme sind Open Source, laufen lokal auf deinem Gerät und sind dauerhaft kostenlos nutzbar.",
      ctaExplore: "Programme entdecken",
      ctaSupport: "Auf Ko-fi unterstützen",
      trust1Title: "100 % Open Source",
      trust1Sub: "Quellcode öffentlich einsehbar (GPL / AGPL)",
      trust2Title: "Offline-First & Privat",
      trust2Sub: "Keine Werbung, kein Tracking, kein Konto",
      trust3Title: "Portabel & Schlank",
      trust3Sub: "Direkte .exe- & .apk-Releases",
      trust4Title: "Verifizierte Releases",
      trust4Sub: "Saubere Builds über GitHub Releases",
      appsTitle: "Programme & Downloads",
      appsSub: "Klicke auf eine App für alle Features, Lizenzdetails und den direkten GitHub-Release-Link.",
      filterAll: `Alle (${counts.all})`,
      filterWin: `Windows (${counts.win})`,
      filterAnd: `Android (${counts.and})`,
      filterTop: `Top-Hits (${counts.top})`,
      searchPlaceholder: "Programme durchsuchen...",
      empty: "Keine Programme für diesen Filter gefunden.",
      btnDetails: "Details",
      btnDownload: "Download",
      btnCode: "Quellcode (GitHub)",
      btnReleases: "Zu GitHub Releases",
      supportTag: "100 % freiwillig · Dauerhaft werbefrei",
      supportTitle: "Sparen dir diese Programme Zeit oder Geld?",
      supportDesc:
        "Alle Tools bleiben dauerhaft kostenlos und frei von Werbung. Wenn dir eine App hilft, freue ich mich über einen kleinen Kaffee auf Ko-fi — das unterstützt Weiterentwicklung, neue Features sowie Windows- & Android-Releases.",
      supportCardTitle: "Direkt & unkompliziert unterstützen",
      supportCardNote: "0 % Plattformgebühr bei Ko-fi · Einmalig oder nach Lust & Laune",
      modalFeatures: "Highlights & Funktionen",
      modalPkg: "Plattform & Paket",
      modalLicense: "Lizenz",
      modalRepo: "Repository",
      modalTrustNote:
        "Quellcode vollständig einsehbar · Jedes GitHub Release erscheint mit SHA-256-Prüfsumme zur Verifizierung.",
      modalKofi: "Gefällt dir diese App? Freiwillig auf Ko-fi unterstützen",
      ariaTheme: "Farbschema umschalten",
      ariaClose: "Schließen",
      footerRights: "Open-Source Software · Gehostet auf GitHub Pages"
    },
    en: {
      navApps: "Apps",
      navSupport: "Support",
      navGithub: "GitHub",
      heroBadge: "Open-Source Software by OfficialMelock · Windows & Android",
      heroTitle: "Powerful Windows & Android tools — 100% local, zero subscriptions, zero ads.",
      heroDesc:
        "From an all-in-one offline PDF Studio and local business cockpit to a modular Android privacy suite: every program is open source, runs locally on your device, and stays free to use.",
      ctaExplore: "Explore apps",
      ctaSupport: "Support on Ko-fi",
      trust1Title: "100% Open Source",
      trust1Sub: "Transparent source code (GPL / AGPL)",
      trust2Title: "Offline-First & Private",
      trust2Sub: "Zero ads, zero tracking, no account",
      trust3Title: "Portable & Clean",
      trust3Sub: "Ready-to-run .exe & .apk releases",
      trust4Title: "Verified Releases",
      trust4Sub: "Published via official GitHub Releases",
      appsTitle: "Programs & Downloads",
      appsSub: "Open any app to view full features, open-source license info, and direct GitHub Releases.",
      filterAll: `All (${counts.all})`,
      filterWin: `Windows (${counts.win})`,
      filterAnd: `Android (${counts.and})`,
      filterTop: `Top Picks (${counts.top})`,
      searchPlaceholder: "Search programs...",
      empty: "No programs match your filter.",
      btnDetails: "Details",
      btnDownload: "Download",
      btnCode: "Source Code (GitHub)",
      btnReleases: "Open GitHub Releases",
      supportTag: "100% voluntary · Always ad-free",
      supportTitle: "Do these tools save you time or money?",
      supportDesc:
        "Every app stays free and completely ad-free. If a tool makes your day easier, buying a coffee on Ko-fi helps fund ongoing maintenance, new features, and releases.",
      supportCardTitle: "Simple, voluntary support",
      supportCardNote: "0% platform fee on Ko-fi tips · PayPal & card supported",
      modalFeatures: "Highlights & Features",
      modalPkg: "Platform & Package",
      modalLicense: "License",
      modalRepo: "Repository",
      modalTrustNote:
        "Full open-source transparency · Every GitHub Release includes SHA-256 checksums for verification.",
      modalKofi: "Enjoying this app? Optional support on Ko-fi",
      ariaTheme: "Toggle color theme",
      ariaClose: "Close",
      footerRights: "Open-Source Software · Hosted on GitHub Pages"
    }
  };

  const repoUrl = (repo) => `https://github.com/${cfg.githubUser}/${repo}`;
  const releasesUrl = (repo) => `https://github.com/${cfg.githubUser}/${repo}/releases`;
  const kofiUrl = () => `https://ko-fi.com/${cfg.kofiHandle}`;
  const profileUrl = () => `https://github.com/${cfg.githubUser}`;

  function applyStaticLinks() {
    document.querySelectorAll("[data-kofi-link]").forEach((el) => { el.href = kofiUrl(); });
    document.querySelectorAll("[data-github-profile]").forEach((el) => { el.href = profileUrl(); });
    document.getElementById("brandNameText").textContent = cfg.brandName;
    document.getElementById("footerBrand").textContent = `© ${cfg.year} ${cfg.brandName}`;
  }

  function applyTranslations() {
    const t = I18N[lang];
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (t[k]) el.textContent = t[k];
    });
    document.getElementById("searchInput").placeholder = t.searchPlaceholder;
    document.getElementById("themeToggle").setAttribute("aria-label", t.ariaTheme);
    document.getElementById("closeModalBtn").setAttribute("aria-label", t.ariaClose);
    document.getElementById("langDe").classList.toggle("active", lang === "de");
    document.getElementById("langEn").classList.toggle("active", lang === "en");
    renderApps();
    if (openAppId) openModal(openAppId);
  }

  function renderApps() {
    const grid = document.getElementById("appsGrid");
    const empty = document.getElementById("emptyState");
    const t = I18N[lang];
    const q = query.trim().toLowerCase();

    const list = cfg.apps.filter((app) => {
      if (filter === "windows" && app.platform !== "windows") return false;
      if (filter === "android" && app.platform !== "android") return false;
      if (filter === "featured" && !app.featured) return false;
      if (!q) return true;
      const loc = app[lang];
      return (
        app.name.toLowerCase().includes(q) ||
        loc.tagline.toLowerCase().includes(q) ||
        loc.summary.toLowerCase().includes(q) ||
        loc.features.some((f) => f.toLowerCase().includes(q))
      );
    });

    if (!list.length) {
      grid.innerHTML = "";
      empty.hidden = false;
      return;
    }

    empty.hidden = true;
    grid.innerHTML = list
      .map((app) => {
        const loc = app[lang];
        return `
          <article class="card">
            <div class="card-watermark-layer" aria-hidden="true">
              <img class="card-watermark-img" src="${app.icon}" alt="" loading="lazy" />
            </div>
            <div class="card-body" data-open-app="${app.id}" role="button" tabindex="0" aria-label="${app.name} — ${t.btnDetails}">
              <div class="card-top">
                <img class="app-icon${app.fullBleedIcon ? " app-icon-full" : ""}" src="${app.icon}" alt="${app.name} Icon" loading="lazy" />
                <span class="badge">${loc.badge}</span>
              </div>
              <div class="card-title-row">
                <h3>${app.name}</h3>
                <span class="version">v${app.version}</span>
              </div>
              <p class="tagline">${loc.tagline}</p>
              <p class="summary">${loc.summary}</p>
              <ul class="feature-list">
                ${loc.features
                  .slice(0, 3)
                  .map((f) => `<li><span class="check">✓</span><span>${f}</span></li>`)
                  .join("")}
              </ul>
            </div>
            <div class="card-foot">
              <div class="meta-line">
                <span>${app.license}</span>
                <span>${app.platform === "android" ? "APK" : "Win x64"}</span>
              </div>
              <div class="card-actions">
                <button type="button" class="btn btn-secondary" data-open-app="${app.id}">${t.btnDetails}</button>
                <a class="btn btn-primary" href="${releasesUrl(app.repo)}" target="_blank" rel="noopener noreferrer">${t.btnDownload}</a>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-open-app]").forEach((el) => {
      const id = el.getAttribute("data-open-app");
      el.addEventListener("click", () => openModal(id));
      if (el.tagName !== "BUTTON") {
        el.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openModal(id);
          }
        });
      }
    });

    // Subtle pointer-tracking card spotlight + smooth reveal
    grid.querySelectorAll(".card").forEach((card, idx) => {
      if (!reducedMotion) {
        card.addEventListener("pointermove", (e) => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
          card.style.setProperty("--my", `${e.clientY - rect.top}px`);
        });
        card.classList.add("reveal");
        card.style.transitionDelay = `${Math.min(idx * 45, 220)}ms`;
        requestAnimationFrame(() => card.classList.add("is-visible"));
      }
    });
  }

  function renderModalGallery(app) {
    const galleryEl = document.getElementById("modalGallery");
    const shots = Array.isArray(app.screenshots) ? app.screenshots : [];
    if (!shots.length) {
      galleryEl.hidden = true;
      return;
    }

    galleryEl.hidden = false;
    activeShotIndex = Math.max(0, Math.min(activeShotIndex, shots.length - 1));
    const current = shots[activeShotIndex];
    const caption = (lang === "de" ? current.captionDe : current.captionEn) || current.caption || "";

    const mainImg = document.getElementById("galleryMainImg");
    mainImg.src = current.src;
    mainImg.alt = caption || `${app.name} Screenshot ${activeShotIndex + 1}`;
    document.getElementById("galleryCaption").textContent = caption;

    const multi = shots.length > 1;
    document.getElementById("galleryPrevBtn").hidden = !multi;
    document.getElementById("galleryNextBtn").hidden = !multi;

    const thumbsEl = document.getElementById("galleryThumbs");
    thumbsEl.innerHTML = multi
      ? shots
          .map(
            (s, i) => `
              <button type="button" class="gallery-thumb${i === activeShotIndex ? " active" : ""}" data-shot-idx="${i}" aria-label="Screenshot ${i + 1}">
                <img src="${s.src}" alt="" loading="lazy" />
              </button>
            `
          )
          .join("")
      : "";

    thumbsEl.querySelectorAll("[data-shot-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeShotIndex = Number(btn.getAttribute("data-shot-idx"));
        renderModalGallery(app);
      });
    });
  }

  function openLightbox() {
    const app = cfg.apps.find((a) => a.id === openAppId);
    if (!app || !Array.isArray(app.screenshots) || !app.screenshots.length) return;
    const current = app.screenshots[activeShotIndex] || app.screenshots[0];
    const caption = (lang === "de" ? current.captionDe : current.captionEn) || current.caption || "";
    document.getElementById("lightboxImg").src = current.src;
    document.getElementById("lightboxImg").alt = caption || app.name;
    document.getElementById("lightboxCaption").textContent = caption;
    document.getElementById("lightbox").hidden = false;
  }

  function closeLightbox() {
    document.getElementById("lightbox").hidden = true;
  }

  function openModal(id) {
    const app = cfg.apps.find((a) => a.id === id);
    if (!app) return;
    if (openAppId !== id) activeShotIndex = 0;
    openAppId = id;
    const loc = app[lang];
    const t = I18N[lang];

    const modalIcon = document.getElementById("modalIcon");
    modalIcon.src = app.icon;
    modalIcon.alt = `${app.name} Icon`;
    modalIcon.className = `app-icon${app.fullBleedIcon ? " app-icon-full" : ""}`;
    document.getElementById("modalTitle").textContent = app.name;
    document.getElementById("modalVersion").textContent = `v${app.version}`;
    document.getElementById("modalTagline").textContent = loc.tagline;
    document.getElementById("modalSummary").textContent = loc.summary;
    renderModalGallery(app);
    document.getElementById("modalPkg").textContent = app.packageType;
    document.getElementById("modalLicense").textContent = app.license;

    const repoLink = document.getElementById("modalRepoLink");
    repoLink.textContent = `${cfg.githubUser}/${app.repo}`;
    repoLink.href = repoUrl(app.repo);

    document.getElementById("modalFeatures").innerHTML = loc.features
      .map((f) => `<li><span class="check">✓</span><span>${f}</span></li>`)
      .join("");

    const dlBtn = document.getElementById("modalReleasesBtn");
    dlBtn.href = releasesUrl(app.repo);
    dlBtn.textContent = t.btnReleases;

    const codeBtn = document.getElementById("modalCodeBtn");
    codeBtn.href = repoUrl(app.repo);
    codeBtn.textContent = t.btnCode;

    document.getElementById("appModal").hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    closeLightbox();
    openAppId = null;
    document.getElementById("appModal").hidden = true;
    document.body.style.overflow = "";
  }

  // Event bindings
  document.getElementById("langDe").addEventListener("click", () => { lang = "de"; applyTranslations(); });
  document.getElementById("langEn").addEventListener("click", () => { lang = "en"; applyTranslations(); });

  document.querySelectorAll("[data-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      filter = btn.getAttribute("data-filter");
      document.querySelectorAll("[data-filter]").forEach((b) => b.classList.toggle("active", b === btn));
      renderApps();
    });
  });

  document.getElementById("searchInput").addEventListener("input", (e) => {
    query = e.target.value;
    renderApps();
  });

  const themeBtn = document.getElementById("themeToggle");
  function setTheme(mode) {
    document.documentElement.setAttribute("data-theme", mode);
    themeBtn.textContent = mode === "dark" ? "☀ Light" : "☾ Dark";
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", mode === "dark" ? "#070b14" : "#f8fafc");
    try { localStorage.setItem("om_theme", mode); } catch (_) {}
  }
  const savedTheme = (() => { try { return localStorage.getItem("om_theme"); } catch (_) { return null; } })();
  setTheme(savedTheme || "dark");
  themeBtn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    setTheme(next);
  });

  document.getElementById("closeModalBtn").addEventListener("click", closeModal);
  document.getElementById("appModal").addEventListener("click", (e) => {
    if (e.target.id === "appModal") closeModal();
  });
  document.getElementById("galleryMainImg").addEventListener("click", openLightbox);
  document.getElementById("galleryPrevBtn").addEventListener("click", () => {
    const app = cfg.apps.find((a) => a.id === openAppId);
    if (!app || !app.screenshots?.length) return;
    activeShotIndex = (activeShotIndex - 1 + app.screenshots.length) % app.screenshots.length;
    renderModalGallery(app);
  });
  document.getElementById("galleryNextBtn").addEventListener("click", () => {
    const app = cfg.apps.find((a) => a.id === openAppId);
    if (!app || !app.screenshots?.length) return;
    activeShotIndex = (activeShotIndex + 1) % app.screenshots.length;
    renderModalGallery(app);
  });
  document.getElementById("closeLightboxBtn").addEventListener("click", closeLightbox);
  document.getElementById("lightbox").addEventListener("click", (e) => {
    if (e.target.id === "lightbox") closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!document.getElementById("lightbox").hidden) {
        closeLightbox();
      } else if (openAppId) {
        closeModal();
      }
    }
  });

  // WOW Multi-Layer Cursor Glow: illuminated dot-grid + deep aurora halo + foreground light sheen + panel spotlights + click ripple
  const glowEl = document.getElementById("cursorGlow");
  const auraEl = document.getElementById("cursorAura");
  const gridBgEl = document.getElementById("cursorGrid");

  if (glowEl && auraEl && gridBgEl && !reducedMotion && window.matchMedia && window.matchMedia("(hover: hover)").matches) {
    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.3;
    let haloX = targetX;
    let haloY = targetY;
    let auraX = targetX;
    let auraY = targetY;
    let rafId = null;

    const tick = () => {
      // Halo trails slightly for liquid aurora feel; foreground aura snaps crisply to cursor
      haloX += (targetX - haloX) * 0.11;
      haloY += (targetY - haloY) * 0.11;
      auraX += (targetX - auraX) * 0.28;
      auraY += (targetY - auraY) * 0.28;

      glowEl.style.transform = `translate3d(${haloX - 210}px, ${haloY - 210}px, 0)`;
      auraEl.style.transform = `translate3d(${auraX - 130}px, ${auraY - 130}px, 0)`;
      gridBgEl.style.setProperty("--gx", `${auraX}px`);
      gridBgEl.style.setProperty("--gy", `${auraY}px`);

      const stillMoving =
        Math.abs(targetX - haloX) > 0.3 ||
        Math.abs(targetY - haloY) > 0.3 ||
        Math.abs(targetX - auraX) > 0.3 ||
        Math.abs(targetY - auraY) > 0.3;

      if (stillMoving) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    window.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType !== "mouse") return;
        targetX = e.clientX;
        targetY = e.clientY;
        glowEl.classList.add("is-active");
        auraEl.classList.add("is-active");
        gridBgEl.classList.add("is-active");
        if (!rafId) rafId = requestAnimationFrame(tick);
      },
      { passive: true }
    );

    document.addEventListener("pointerleave", () => {
      glowEl.classList.remove("is-active");
      auraEl.classList.remove("is-active");
      gridBgEl.classList.remove("is-active");
    });

    // Spotlight tracking on Hero, Support Box, and Trust Items as well
    document.querySelectorAll(".hero, .support-box, .trust-item").forEach((panel) => {
      panel.addEventListener("pointermove", (e) => {
        const rect = panel.getBoundingClientRect();
        panel.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        panel.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });

    // Subtle luminous click ripple
    window.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse") return;
      const ripple = document.createElement("span");
      ripple.className = "click-ripple";
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      document.body.appendChild(ripple);
      ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
    });
  }

  // Subtle one-time reveal for hero & support sections
  if (!reducedMotion && "IntersectionObserver" in window) {
    const targets = document.querySelectorAll(".hero, .support-box");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    targets.forEach((el) => {
      el.classList.add("reveal");
      io.observe(el);
    });
  }

  applyStaticLinks();
  applyTranslations();
})();
