(function () {
  const VISIT = {
    hours: "Open daily · 12:00 pm – 11:00 pm",
    address: "12 Cardamom Lane, Fort Kochi",
    phone: "+91 98470 00000",
  };

  const ICONS = {
    qr: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/></svg>`,
    utensils: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8"/><path d="M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7"/><path d="m2.1 21.8 6.4-6.3"/><path d="m19 5-7 7"/></svg>`,
    send: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/></svg>`,
    arrow: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
    clock: `<svg class="visit-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    pin: `<svg class="visit-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>`,
    phone: `<svg class="visit-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  };

  const STEPS = [
    {
      icon: ICONS.qr,
      title: "Scan your table",
      body: "Point your camera at the QR code on your table — it opens the menu with your table number already filled in.",
    },
    {
      icon: ICONS.utensils,
      title: "Pick your dishes",
      body: "Tap the plus button on anything you like. The bottom bar keeps a running count and total in rupees.",
    },
    {
      icon: ICONS.send,
      title: "Send to the kitchen",
      body: "One tap sends the order straight to our pass. The kitchen marks it preparing, then served.",
    },
  ];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderWelcomePage(container, menu, options) {
    const opts = options || {};
    const tableNumber = opts.tableNumber || null;
    const onPickTable = typeof opts.onPickTable === "function" ? opts.onPickTable : null;
    const onToggleTheme = typeof opts.onToggleTheme === "function" ? opts.onToggleTheme : null;

    const name = escapeHtml(menu.restaurantName || "Alpha");
    const currency = escapeHtml(menu.currency || "₹");
    const tableCount = Number(menu.tableCount) || 12;

    const highlights = [];
    for (const cat of menu.categories || []) {
      if (cat.items && cat.items[0]) {
        highlights.push({ category: cat.name, dish: cat.items[0] });
      }
    }

    const ctaHtml = tableNumber
      ? `<button type="button" class="btn btn-primary welcome-cta" data-pick-table="${tableNumber}">
           <span>Continue to Table ${tableNumber}</span>${ICONS.arrow}
         </button>`
      : `<a href="#tables" class="btn btn-primary welcome-cta">
           <span>Choose your table</span>${ICONS.arrow}
         </a>`;

    const stepsHtml = STEPS.map(
      (s, idx) => `
      <li class="card welcome-step">
        <div class="welcome-step-icon">${s.icon}</div>
        <div>
          <div class="welcome-step-label">Step ${idx + 1}</div>
          <h3>${escapeHtml(s.title)}</h3>
          <p>${escapeHtml(s.body)}</p>
        </div>
      </li>`
    ).join("");

    const highlightsHtml = highlights
      .map(
        ({ category, dish }) => `
      <article class="card welcome-highlight">
        <div class="welcome-highlight-cat">${escapeHtml(category)}</div>
        <h3>${escapeHtml(dish.name)}</h3>
        <p>${escapeHtml(dish.description)}</p>
        <p class="welcome-highlight-price">${currency}${dish.price}</p>
      </article>`
      )
      .join("");

    let tablesHtml = "";
    for (let n = 1; n <= tableCount; n++) {
      if (onPickTable) {
        tablesHtml += `<button type="button" class="table-btn" data-pick-table="${n}" aria-label="Order from table ${n}">${n}</button>`;
      } else {
        tablesHtml += `<a href="/?table=${n}" class="table-btn" aria-label="Order from table ${n}">${n}</a>`;
      }
    }

    container.innerHTML = `
      <div class="welcome-page">
        <header class="header">
          <div class="header-inner">
            <div>
              <h1 style="font-size:1.3rem;">${name}</h1>
              <div class="welcome-brand-sub">Kitchen &amp; Table</div>
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <a href="#tables" class="btn btn-primary btn-pill">Choose your table</a>
              <button type="button" class="btn" data-welcome-theme aria-label="Toggle theme">◐</button>
            </div>
          </div>
        </header>

        <main class="welcome-main">
          <section class="welcome-hero">
            <img
              src="/alpha-welcome-hero.jpg"
              alt="Copper thalis with butter chicken, dal makhani, rice and naan beside a mango lassi on a brass table"
              class="welcome-hero-img"
            />
            <div class="welcome-hero-scrim"></div>
            <div class="welcome-hero-content">
              <p class="welcome-eyebrow">Namaste · A warm table awaits</p>
              <h1 class="welcome-title">Welcome to ${name}</h1>
              <p class="welcome-lead">
                Clay-oven classics, overnight-simmered gravies and breads pulled fresh from the
                tandoor. Look through the menu, tap what you like, and send the order from your
                chair — no waiting for a server.
              </p>
              ${ctaHtml}
            </div>
          </section>

          <section class="welcome-section">
            <h2>How dinner works here</h2>
            <ol class="welcome-list">${stepsHtml}</ol>
          </section>

          <section class="welcome-section">
            <h2>What we're known for</h2>
            <p class="welcome-section-sub">A taste of each section — the full menu opens once you pick a table.</p>
            <div class="welcome-list">${highlightsHtml}</div>
          </section>

          <section id="tables" class="welcome-section welcome-tables">
            <h2>Where are you sitting?</h2>
            <p class="welcome-section-sub">Scan the QR code on your table, or tap your table number below.</p>
            <div class="table-grid">${tablesHtml}</div>
          </section>

          <section class="welcome-section">
            <div class="card">
              <h2>Find us</h2>
              <ul class="visit-list">
                <li class="visit-item">${ICONS.clock}<span>${escapeHtml(VISIT.hours)}</span></li>
                <li class="visit-item">${ICONS.pin}<span>${escapeHtml(VISIT.address)}</span></li>
                <li class="visit-item">${ICONS.phone}<span>${escapeHtml(VISIT.phone)}</span></li>
              </ul>
              <p class="visit-note">
                All prices in Indian rupees and include taxes. The kitchen receives your order the
                moment you tap send — tell a server if you need anything changed.
              </p>
            </div>
          </section>

          <footer class="welcome-footer">
            <div class="welcome-footer-bar">
              <strong style="font-family:Georgia,serif;">${name}</strong>
              <div class="welcome-footer-links">
                <a href="#tables" class="welcome-link-primary">Choose a table</a>
                <a href="/manager" class="welcome-link-muted">Manager</a>
              </div>
            </div>
          </footer>
        </main>
      </div>
    `;

    const themeBtn = container.querySelector("[data-welcome-theme]");
    if (themeBtn && onToggleTheme) {
      themeBtn.addEventListener("click", onToggleTheme);
    }

    container.querySelectorAll("[data-pick-table]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const n = Number(btn.getAttribute("data-pick-table"));
        if (onPickTable) {
          onPickTable(n);
        } else {
          location.href = `/?table=${n}`;
        }
      });
    });
  }

  window.renderWelcomePage = renderWelcomePage;
})();
