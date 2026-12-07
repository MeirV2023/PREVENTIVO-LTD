/* ==========================================================================
   PREVENTIVO LTD — 60FPS KINETIC ENGINE & INTERACTIVE MODULES
   Zero external dependencies · Reduced-motion safe · GPU-accelerated
   ========================================================================== */

(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const isLiteMobile = !isFinePointer || window.innerWidth <= 768;

  const clamp = (val, min, max) => Math.min(Math.max(val, min), max);
  const lerp = (start, end, factor) => start + (end - start) * factor;

  /* ========================================================================
     1. SCROLL-SCRUBBED WORD-BY-WORD HEADLINE SPLITTER (VIDEO 2 SIGNATURE)
     ======================================================================== */
  const scrubHeadlines = [];

  function initScrubHeadlines() {
    const nodes = document.querySelectorAll("[data-reveal-words]");
    nodes.forEach((el) => {
      const words = [];

      function wrapTextNodes(parent, inheritedClass = "") {
        const children = Array.from(parent.childNodes);
        children.forEach((child) => {
          if (child.nodeType === Node.TEXT_NODE) {
            const parts = child.textContent.split(/(\s+)/);
            const frag = document.createDocumentFragment();
            parts.forEach((part) => {
              if (!part) return;
              if (/^\s+$/.test(part)) {
                frag.appendChild(document.createTextNode(part));
              } else {
                const span = document.createElement("span");
                span.className = "scrub-word" + (inheritedClass ? " " + inheritedClass : "");
                span.textContent = part;
                if (prefersReducedMotion) span.classList.add("is-lit");
                words.push(span);
                frag.appendChild(span);
              }
            });
            parent.replaceChild(frag, child);
          } else if (child.nodeType === Node.ELEMENT_NODE) {
            let cls = inheritedClass;
            if (child.classList.contains("hl-vermilion")) cls = "is-vermilion";
            if (child.classList.contains("hl-cobalt")) cls = "is-cobalt";
            wrapTextNodes(child, cls);
          }
        });
      }

      wrapTextNodes(el);
      if (words.length > 0) {
        scrubHeadlines.push({ el, words });
      }
    });
  }

  function updateScrubHeadlines() {
    if (prefersReducedMotion) return;
    const vh = window.innerHeight;
    for (let i = 0; i < scrubHeadlines.length; i++) {
      const { el, words } = scrubHeadlines[i];
      const rect = el.getBoundingClientRect();
      // Illuminate smoothly across the lower-to-mid viewport so centered titles are crisp
      const raw = (vh * 0.94 - rect.top) / (vh * 0.38);
      const progress = clamp(raw, 0, 1);
      const litCount = Math.round(progress * words.length);
      for (let w = 0; w < words.length; w++) {
        words[w].classList.toggle("is-lit", w < litCount);
      }
    }
  }

  /* ========================================================================
     2. ADAPTIVE HEADER, PROGRESS BAR, MOBILE DRAWER & SMOOTH PARALLAX
     ======================================================================== */
  const header = document.getElementById("siteHeader");
  const progressBar = document.getElementById("scrollProgressBar");
  const darkSections = Array.from(document.querySelectorAll('[data-header-theme="dark"]'));
  const navLinks = Array.from(document.querySelectorAll(".header-pill__link"));
  const navSections = navLinks
    .map((link) => {
      const id = link.getAttribute("href")?.slice(1);
      const section = id ? document.getElementById(id) : null;
      return section ? { link, section } : null;
    })
    .filter(Boolean);

  const parallaxItems = Array.from(document.querySelectorAll("[data-parallax]")).map((el) => ({
    el,
    speed: parseFloat(el.dataset.parallax) || 0,
    mouseDepth: parseFloat(el.dataset.mouseDepth) || 0,
    currentY: 0,
    currentMX: 0,
    currentMY: 0,
  }));

  const glassChainImg = document.getElementById("glassChainImg");
  const chainShowcase = document.getElementById("chainShowcase");
  const hTrack = document.getElementById("hTrack");
  const hTrackViewport = document.getElementById("hTrackViewport");
  const counterpartiesSec = document.getElementById("counterparties");

  let mouseNormX = 0;
  let mouseNormY = 0;
  let cursorX = -500;
  let cursorY = -500;
  let auraX = -500;
  let auraY = -500;
  const cursorAura = document.getElementById("cursorAura");

  if (isFinePointer && !prefersReducedMotion) {
    window.addEventListener(
      "pointermove",
      (e) => {
        mouseNormX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseNormY = (e.clientY / window.innerHeight - 0.5) * 2;
        cursorX = e.clientX;
        cursorY = e.clientY;
        if (cursorAura && !cursorAura.classList.contains("is-visible")) {
          cursorAura.classList.add("is-visible");
        }
      },
      { passive: true }
    );
  }

  function updateHeaderAndProgress() {
    const scrollY = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (progressBar) {
      progressBar.style.transform = `scaleX(${clamp(scrollY / maxScroll, 0, 1)})`;
    }

    if (header) {
      header.classList.toggle("is-scrolled", scrollY > 24);
      const headerEdge = header.offsetHeight || 72;
      const onDark = darkSections.some((sec) => {
        const r = sec.getBoundingClientRect();
        return r.top <= headerEdge && r.bottom >= 24;
      });
      header.classList.toggle("is-dark", onDark);
    }

    // Active navigation pill indicator
    const probeY = window.innerHeight * 0.34;
    let activeFound = null;
    for (let i = 0; i < navSections.length; i++) {
      const r = navSections[i].section.getBoundingClientRect();
      if (r.top <= probeY && r.bottom >= probeY) {
        activeFound = navSections[i].link;
        break;
      }
    }
    navLinks.forEach((l) => l.classList.toggle("is-active", l === activeFound));
    revealVisibleElements();
  }

  let hTrackOffset = 0;

  function kineticFrame() {
    const vh = window.innerHeight;

    // Cursor aura lerp
    if (cursorAura && isFinePointer && !prefersReducedMotion) {
      auraX = lerp(auraX, cursorX, 0.12);
      auraY = lerp(auraY, cursorY, 0.12);
      cursorAura.style.transform = `translate3d(${auraX - 230}px, ${auraY - 230}px, 0)`;
    }

    // Smooth multi-layer parallax + mouse depth (desktop viewports only)
    if (!prefersReducedMotion) {
      const allowParallax = window.innerWidth > 900;
      for (let i = 0; i < parallaxItems.length; i++) {
        const item = parallaxItems[i];
        if (!allowParallax) {
          if (item.el.style.transform) item.el.style.transform = "";
          continue;
        }
        const rect = item.el.getBoundingClientRect();
        if (rect.bottom < -320 || rect.top > vh + 320) continue;

        const centerOffset = rect.top + rect.height * 0.5 - vh * 0.5;
        const targetY = clamp(centerOffset * item.speed, -110, 110);
        item.currentY = lerp(item.currentY, targetY, 0.12);

        let mx = 0;
        let my = 0;
        if (item.mouseDepth && isFinePointer) {
          item.currentMX = lerp(item.currentMX, mouseNormX * item.mouseDepth, 0.08);
          item.currentMY = lerp(item.currentMY, mouseNormY * (item.mouseDepth * 0.6), 0.08);
          mx = item.currentMX;
          my = item.currentMY;
        }
        item.el.style.transform = `translate3d(${mx.toFixed(2)}px, ${(item.currentY + my).toFixed(2)}px, 0)`;
      }

      // Video 2 Scroll-Zooming Liquid-Glass Chain
      if (glassChainImg && chainShowcase) {
        const r = chainShowcase.getBoundingClientRect();
        if (r.bottom > -100 && r.top < vh + 100) {
          const p = clamp((vh - r.top) / (vh + r.height), 0, 1);
          const scale = 1.15 - p * 0.13;
          const rot = -3.2 + p * 6.4;
          const ty = (0.5 - p) * 32;
          glassChainImg.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0) scale(${scale.toFixed(3)}) rotate(${rot.toFixed(2)}deg)`;
        }
      }

      // Video 2 Subtle Horizontal Scroll-Parallax on Counterparty Track (desktop only)
      if (hTrack && counterpartiesSec) {
        if (window.innerWidth > 900) {
          const r = counterpartiesSec.getBoundingClientRect();
          if (r.bottom > 0 && r.top < vh) {
            const p = clamp((vh - r.top) / (vh + r.height), 0, 1);
            const targetX = -p * 140;
            hTrackOffset = lerp(hTrackOffset, targetX, 0.1);
            hTrack.style.transform = `translate3d(${hTrackOffset.toFixed(1)}px, 0, 0)`;
          }
        } else if (hTrack.style.transform) {
          hTrackOffset = 0;
          hTrack.style.transform = "";
        }
      }
    }

    updateScrubHeadlines();
    requestAnimationFrame(kineticFrame);
  }

  /* Magnetic Button / Stamp Badge Physics */
  function initMagneticTargets() {
    if (!isFinePointer || prefersReducedMotion) return;
    document.querySelectorAll(".magnetic-target").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.22;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
        el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      el.addEventListener("pointerleave", () => {
        el.style.transform = "";
      });
    });
  }

  /* Mobile Drawer */
  function initMobileMenu() {
    const btn = document.getElementById("mobileMenuBtn");
    const drawer = document.getElementById("mobileDrawer");
    if (!btn || !drawer) return;

    const toggle = (forceState) => {
      const next = typeof forceState === "boolean" ? forceState : btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", String(next));
      drawer.hidden = !next;
    };

    btn.addEventListener("click", () => toggle());
    drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => toggle(false)));
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") toggle(false);
    });
  }

  /* ========================================================================
     3. INTERSECTION REVEALS (PILLARS, ECOSYSTEM CIRCUITS, CARDS)
     ======================================================================== */
  let pendingRevealEls = [];

  function revealVisibleElements() {
    if (!pendingRevealEls.length) return;
    const vh = window.innerHeight;
    pendingRevealEls = pendingRevealEls.filter((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.98) {
        el.classList.add("is-inview");
        return false;
      }
      return true;
    });
  }

  function initIntersectionReveals() {
    const revealEls = Array.from(document.querySelectorAll(".reveal-up, #ecosystemDiagram"));
    if (!("IntersectionObserver" in window) || prefersReducedMotion) {
      revealEls.forEach((el) => el.classList.add("is-inview"));
      return;
    }

    pendingRevealEls = revealEls;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-inview");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "120px 0px 120px 0px" }
    );

    revealEls.forEach((el) => obs.observe(el));
    revealVisibleElements();
  }

  /* ========================================================================
     4. INTERACTIVE INVESTMENT ADVISORY & PORTFOLIO ALLOCATION MODEL
     ======================================================================== */
  const SCENARIOS = {
    balanced: {
      badge: "Balanced Advisory Target",
      thresholdTop: "46%",
      bars: [
        { label: "Y1", base: 46, bridge: 12, baseVal: "€550K", bridgeVal: "+€450K", phase: "Year 01 · Initial Allocation" },
        { label: "Y2", base: 47, bridge: 16, baseVal: "€570K", bridgeVal: "+€500K", phase: "Year 02 · Dividend Reinvest" },
        { label: "Y3", base: 48, bridge: 20, baseVal: "€590K", bridgeVal: "+€560K", phase: "Year 03 · Core Rebalance" },
        { label: "Y4", base: 49, bridge: 24, baseVal: "€610K", bridgeVal: "+€620K", phase: "Year 04 · Global Diversification" },
        { label: "Y5", base: 50, bridge: 29, baseVal: "€635K", bridgeVal: "+€695K", phase: "Year 05 · Compounding Core" },
        { label: "Y6", base: 51, bridge: 33, baseVal: "€660K", bridgeVal: "+€765K", phase: "Year 06 · Yield & Equity Blend" },
        { label: "Y7", base: 52, bridge: 37, baseVal: "€685K", bridgeVal: "+€845K", phase: "Year 07 · Risk-Adjusted Growth" },
        { label: "Y8", base: 53, bridge: 41, baseVal: "€710K", bridgeVal: "+€930K", phase: "Year 08 · Mature Horizon" },
      ],
    },
    growth: {
      badge: "Equity Growth Strategy",
      thresholdTop: "42%",
      bars: [
        { label: "Y1", base: 34, bridge: 20, baseVal: "€300K", bridgeVal: "+€700K", phase: "Year 01 · Blue-Chip Entry" },
        { label: "Y2", base: 34, bridge: 26, baseVal: "€315K", bridgeVal: "+€785K", phase: "Year 02 · S&P 500 & Tech Core" },
        { label: "Y3", base: 35, bridge: 32, baseVal: "€330K", bridgeVal: "+€885K", phase: "Year 03 · Earnings Expansion" },
        { label: "Y4", base: 36, bridge: 38, baseVal: "€345K", bridgeVal: "+€995K", phase: "Year 04 · Sector Rebalance" },
        { label: "Y5", base: 37, bridge: 44, baseVal: "€360K", bridgeVal: "+€1.12M", phase: "Year 05 · Equity Compounding" },
        { label: "Y6", base: 38, bridge: 48, baseVal: "€375K", bridgeVal: "+€1.26M", phase: "Year 06 · Global Leaders" },
        { label: "Y7", base: 39, bridge: 52, baseVal: "€395K", bridgeVal: "+€1.41M", phase: "Year 07 · Long-Term Appreciation" },
        { label: "Y8", base: 40, bridge: 55, baseVal: "€415K", bridgeVal: "+€1.58M", phase: "Year 08 · Target Growth Horizon" },
      ],
    },
    income: {
      badge: "Capital Preservation Focus",
      thresholdTop: "49%",
      bars: [
        { label: "Y1", base: 52, bridge: 8, baseVal: "€750K", bridgeVal: "+€250K", phase: "Year 01 · Sovereign Bond Ladder" },
        { label: "Y2", base: 54, bridge: 10, baseVal: "€785K", bridgeVal: "+€270K", phase: "Year 02 · Coupon Reinvestment" },
        { label: "Y3", base: 56, bridge: 12, baseVal: "€820K", bridgeVal: "+€295K", phase: "Year 03 · Investment-Grade Yield" },
        { label: "Y4", base: 58, bridge: 14, baseVal: "€860K", bridgeVal: "+€320K", phase: "Year 04 · Duration Rollover" },
        { label: "Y5", base: 60, bridge: 16, baseVal: "€900K", bridgeVal: "+€345K", phase: "Year 05 · Steady Income Core" },
        { label: "Y6", base: 62, bridge: 18, baseVal: "€945K", bridgeVal: "+€375K", phase: "Year 06 · Dividend Cushion" },
        { label: "Y7", base: 64, bridge: 20, baseVal: "€990K", bridgeVal: "+€405K", phase: "Year 07 · Inflation Shield" },
        { label: "Y8", base: 66, bridge: 22, baseVal: "€1.04M", bridgeVal: "+€440K", phase: "Year 08 · Preserved Capital" },
      ],
    },
  };

  function initCapacityChart() {
    const panel = document.getElementById("capacityPanel");
    const barsRoot = document.getElementById("capacityBars");
    const tooltip = document.getElementById("capacityTooltip");
    const alertPill = document.getElementById("capacityAlertPill");
    const thresholdLine = document.getElementById("capacityThreshold");
    const tabs = document.querySelectorAll(".scenario-tab");
    if (!panel || !barsRoot) return;

    let currentScenario = "balanced";
    let chartInView = false;

    const showTooltip = (barEl, item) => {
      if (!tooltip) return;
      document.getElementById("tooltipPhase").textContent = item.phase;
      document.getElementById("tooltipBase").textContent = item.baseVal;
      document.getElementById("tooltipBridge").textContent = item.bridgeVal;

      const chartRect = barsRoot.getBoundingClientRect();
      const barRect = barEl.getBoundingClientRect();
      const relCenter = ((barRect.left + barRect.width / 2 - chartRect.left) / chartRect.width) * 100;
      tooltip.style.left = `${clamp(relCenter, 16, 84)}%`;
      tooltip.hidden = false;

      barsRoot.querySelectorAll(".cap-bar").forEach((b) => b.classList.toggle("is-highlighted", b === barEl));
    };

    const renderScenario = (key) => {
      currentScenario = key;
      const data = SCENARIOS[key];
      if (!data) return;

      if (alertPill) alertPill.textContent = data.badge;
      if (thresholdLine) thresholdLine.style.top = data.thresholdTop;

      barsRoot.innerHTML = "";
      data.bars.forEach((item, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "cap-bar";
        btn.setAttribute("aria-label", `${item.phase}: Defensive Core ${item.baseVal}, Active Securities ${item.bridgeVal}`);
        btn.innerHTML = `
          <span class="cap-bar__stack">
            <span class="cap-bar__bridge" data-h="${item.bridge}"></span>
            <span class="cap-bar__base" data-h="${item.base}"></span>
          </span>
          <span class="cap-bar__label">${item.label}</span>
        `;

        btn.addEventListener("pointerenter", () => showTooltip(btn, item));
        btn.addEventListener("focus", () => showTooltip(btn, item));
        btn.addEventListener("click", () => showTooltip(btn, item));
        barsRoot.appendChild(btn);

        // Animate heights cleanly on next frame once chart is visible
        const applyHeights = () => {
          const bridgeEl = btn.querySelector(".cap-bar__bridge");
          const baseEl = btn.querySelector(".cap-bar__base");
          if (bridgeEl) bridgeEl.style.height = `${item.bridge}%`;
          if (baseEl) baseEl.style.height = `${item.base}%`;
        };

        if (chartInView) {
          setTimeout(applyHeights, idx * 55);
        }
      });

      // Highlight a standout year bar automatically
      setTimeout(() => {
        const bars = barsRoot.querySelectorAll(".cap-bar");
        const focusIdx = key === "balanced" ? 4 : key === "growth" ? 5 : 4;
        if (bars[focusIdx] && data.bars[focusIdx]) {
          showTooltip(bars[focusIdx], data.bars[focusIdx]);
        }
      }, 520);
    };

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });
        chartInView = true;
        renderScenario(tab.dataset.scenario);
      });
    });

    if ("IntersectionObserver" in window && !prefersReducedMotion) {
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            chartInView = true;
            renderScenario(currentScenario);
            obs.disconnect();
          }
        },
        { threshold: 0.25 }
      );
      obs.observe(panel);
    } else {
      chartInView = true;
      renderScenario(currentScenario);
    }
  }

  /* ========================================================================
     5. OBSIDIAN 3D GLOBAL SECURITIES STAGE + VOLUMETRIC CANVAS (VIDEO 3)
     ======================================================================== */
  const SECURITIES_PROFILES = {
    spx: {
      code: "S&P 500 · INDEX ETF",
      title: "US Broad-Market Equity Benchmark",
      desc: "Core diversified exposure to 500 leading US large-cap corporations via highly liquid UCITS and US-listed index ETFs for disciplined long-term capital growth.",
    },
    aapl: {
      code: "AAPL · NASDAQ",
      title: "Apple Inc. — Global Consumer Tech Leader",
      desc: "Premier mega-cap US equity characterized by recurring ecosystem cash flows, global institutional liquidity, and disciplined capital return programs.",
    },
    msft: {
      code: "MSFT · NASDAQ",
      title: "Microsoft Corp. — Enterprise Cloud & AI",
      desc: "Foundational enterprise software and cloud infrastructure blue-chip equity widely held across institutional core-growth and dividend-growth allocations.",
    },
    nvda: {
      code: "NVDA · NASDAQ",
      title: "NVIDIA Corp. — AI Compute Infrastructure",
      desc: "High-liquidity global semiconductor leader representing targeted growth exposure within balanced risk-managed equity mandates.",
    },
    bonds: {
      code: "US / EU BONDS · FIXED INCOME",
      title: "Sovereign & Investment-Grade Fixed Income",
      desc: "US Treasury notes, European government bonds, and high-grade corporate issues structured for predictable coupon yield, capital preservation, and portfolio stability.",
    },
  };

  function initObsidianStage() {
    const section = document.getElementById("securities");
    const canvas = document.getElementById("obsidianCanvas");
    const matrix = document.getElementById("currencyMatrix");
    const tiles = Array.from(document.querySelectorAll(".coin-tile"));
    const codeEl = document.getElementById("telemetryCode");
    const titleEl = document.getElementById("telemetryTitle");
    const descEl = document.getElementById("telemetryDesc");
    if (!section || tiles.length === 0) return;

    const triggerFlip = (tile) => {
      if (tile.classList.contains("is-flipping")) {
        tile.classList.remove("is-flipping");
        requestAnimationFrame(() => tile.classList.add("is-flipping"));
      } else {
        tile.classList.add("is-flipping");
      }
    };

    const selectSecurity = (tile, withFlip = true) => {
      const key = tile.dataset.security;
      const info = SECURITIES_PROFILES[key];
      if (!info) return;

      tiles.forEach((t) => t.classList.toggle("is-selected", t === tile));
      if (withFlip && !prefersReducedMotion) triggerFlip(tile);
      if (codeEl) codeEl.textContent = info.code;
      if (titleEl) titleEl.textContent = info.title;
      if (descEl) descEl.textContent = info.desc;
    };

    tiles.forEach((tile) => {
      const coin3d = tile.querySelector(".coin-3d");
      coin3d?.addEventListener("animationend", () => {
        tile.classList.remove("is-flipping");
      });

      tile.addEventListener("click", () => selectSecurity(tile, true));
      if (isFinePointer) {
        tile.addEventListener("pointerenter", () => selectSecurity(tile, true));
      }
      tile.addEventListener("focus", () => selectSecurity(tile, false));
    });

    // Choreographed staggered 3D security tile flip wave (exact Video 3 rhythm, calmed on mobile)
    let stageVisible = false;
    const waveOrder = ["aapl", "spx", "bonds", "nvda", "msft"];
    let waveIdx = 0;

    if (!prefersReducedMotion) {
      const waveInterval = isLiteMobile ? 2500 : 1850;
      setInterval(() => {
        if (!stageVisible) return;
        const targetKey = waveOrder[waveIdx % waveOrder.length];
        const targetTile = tiles.find((t) => t.dataset.security === targetKey);
        if (targetTile) triggerFlip(targetTile);
        waveIdx++;
      }, waveInterval);
    }

    // 3D Mouse Perspective Tilt on Currency Matrix (desktop fine pointer only)
    if (matrix && isFinePointer && !prefersReducedMotion) {
      section.addEventListener(
        "pointermove",
        (e) => {
          const r = section.getBoundingClientRect();
          const nx = (e.clientX - r.left) / r.width - 0.5;
          const ny = (e.clientY - r.top) / r.height - 0.5;
          matrix.style.transform = `rotateY(${(nx * 14).toFixed(2)}deg) rotateX(${(-ny * 10).toFixed(2)}deg)`;
        },
        { passive: true }
      );
      section.addEventListener("pointerleave", () => {
        matrix.style.transform = "rotateY(0deg) rotateX(0deg)";
      });
    }

    // Volumetric God-Rays & Luminous Floating Particles on HTML5 Canvas
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let cw = 0;
    let ch = 0;
    let lastWidth = 0;
    let particles = [];

    const drawBackdropFrame = (timeVal) => {
      if (!cw || !ch) return;
      ctx.clearRect(0, 0, cw, ch);

      // Diagonal volumetric god-rays streaming from top-right (Video 3 atmosphere!)
      ctx.save();
      ctx.translate(cw * 0.88, -ch * 0.08);
      ctx.rotate(0.56);

      const beams = [
        { x: -160, w: 190, a: 0.055 + Math.sin(timeVal) * 0.014 },
        { x: 40, w: 260, a: 0.072 + Math.cos(timeVal * 0.8) * 0.016 },
        { x: 250, w: 130, a: 0.045 + Math.sin(timeVal * 1.3) * 0.012 },
      ];

      beams.forEach((b) => {
        const grad = ctx.createLinearGradient(0, 0, 0, ch * 1.45);
        grad.addColorStop(0, `rgba(215, 255, 236, ${b.a * 1.35})`);
        grad.addColorStop(0.45, `rgba(34, 229, 132, ${b.a * 0.48})`);
        grad.addColorStop(1, "rgba(5, 7, 9, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(b.x, 0, b.w, ch * 1.45);
      });
      ctx.restore();

      // Ambient emerald radial glow behind 3D currency constellation
      const orbGrad = ctx.createRadialGradient(cw * 0.72, ch * 0.48, 20, cw * 0.72, ch * 0.48, cw * 0.34);
      orbGrad.addColorStop(0, "rgba(34, 229, 132, 0.13)");
      orbGrad.addColorStop(0.55, "rgba(34, 229, 132, 0.035)");
      orbGrad.addColorStop(1, "rgba(5, 7, 9, 0)");
      ctx.fillStyle = orbGrad;
      ctx.fillRect(0, 0, cw, ch);

      // Drifting stardust particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReducedMotion && !isLiteMobile) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -10) p.x = cw + 10;
          if (p.y < -10) p.y = ch + 10;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.emerald
          ? `rgba(78, 255, 166, ${p.alpha})`
          : `rgba(255, 255, 255, ${p.alpha * 0.85})`;
        ctx.fill();
      }
    };

    const resizeCanvas = (force = false) => {
      const nextW = section.clientWidth;
      if (!force && isLiteMobile && Math.abs(nextW - lastWidth) < 8) return;
      lastWidth = nextW;

      const dpr = isLiteMobile ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      cw = nextW;
      ch = section.clientHeight;
      canvas.width = Math.floor(cw * dpr);
      canvas.height = Math.floor(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = isLiteMobile ? 22 : 44;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * cw,
        y: Math.random() * ch,
        r: Math.random() * 2 + 0.7,
        vx: -0.14 - Math.random() * 0.2,
        vy: -0.1 - Math.random() * 0.24,
        alpha: 0.16 + Math.random() * 0.55,
        emerald: Math.random() > 0.62,
      }));

      // Always render crisp frame immediately (static on mobile = zero GPU contention)
      drawBackdropFrame(0.6);
    };

    resizeCanvas(true);
    window.addEventListener("resize", () => resizeCanvas(false), { passive: true });

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          stageVisible = entries[0].isIntersecting;
        },
        { threshold: 0.05 }
      );
      obs.observe(section);
    } else {
      stageVisible = true;
    }

    // On mobile / coarse pointers, keep the volumetric backdrop crisp & static so 3D coin flips stay 60fps
    if (prefersReducedMotion || isLiteMobile) {
      return;
    }

    let t = 0;
    const renderCanvas = () => {
      if (stageVisible) {
        t += 0.008;
        drawBackdropFrame(t);
      }
      requestAnimationFrame(renderCanvas);
    };

    renderCanvas();
  }

  /* ========================================================================
     6. HUB-AND-SPOKE ECOSYSTEM CIRCUIT HIGHLIGHTER (VIDEO 2)
     ======================================================================== */
  function initEcosystemHub() {
    const nodes = document.querySelectorAll(".hub-node");
    const traces = document.querySelectorAll(".circuit-path");
    const status = document.getElementById("ecosystemStatus");
    if (!nodes.length) return;

    const defaultMsg = status ? status.textContent : "";

    const highlight = (nodeId, text) => {
      nodes.forEach((n) => n.classList.toggle("is-active", n.dataset.node === nodeId));
      traces.forEach((p) => p.classList.toggle("is-active", p.dataset.trace === nodeId));
      if (status) status.textContent = text || defaultMsg;
    };

    nodes.forEach((node) => {
      node.addEventListener("pointerenter", () => highlight(node.dataset.node, node.dataset.info));
      node.addEventListener("focus", () => highlight(node.dataset.node, node.dataset.info));
      node.addEventListener("click", () => highlight(node.dataset.node, node.dataset.info));
    });
  }

  /* ========================================================================
     7. VERTICAL PROGRESS RAIL CAPABILITIES (VIDEO 2 00:06–00:09)
     ======================================================================== */
  function initCapabilitiesRail() {
    const list = document.getElementById("railList");
    const indicator = document.getElementById("railIndicator");
    const items = Array.from(document.querySelectorAll(".rail-item"));
    if (!list || !indicator || !items.length) return;

    const moveIndicator = (target) => {
      const top = target.offsetTop + 6;
      const height = Math.max(46, target.offsetHeight - 12);
      indicator.style.transform = `translateY(${top}px)`;
      indicator.style.height = `${height}px`;
    };

    const activate = (target) => {
      items.forEach((item) => {
        const active = item === target;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", String(active));
      });
      requestAnimationFrame(() => moveIndicator(target));
      setTimeout(() => moveIndicator(target), 160);
      setTimeout(() => moveIndicator(target), 310);
    };

    items.forEach((item) => {
      item.addEventListener("click", () => activate(item));
      item.addEventListener("focus", () => activate(item));
    });

    moveIndicator(items[0]);
    window.addEventListener("resize", () => {
      const active = items.find((i) => i.classList.contains("is-active")) || items[0];
      moveIndicator(active);
    });
  }

  /* ========================================================================
     8. HORIZONTAL COUNTERPARTY TRACK CONTROLS & DRAG
     ======================================================================== */
  function initHorizontalTrack() {
    if (!hTrackViewport) return;
    const prevBtn = document.getElementById("trackPrev");
    const nextBtn = document.getElementById("trackNext");

    prevBtn?.addEventListener("click", () => {
      hTrackViewport.scrollBy({ left: -360, behavior: "smooth" });
    });
    nextBtn?.addEventListener("click", () => {
      hTrackViewport.scrollBy({ left: 360, behavior: "smooth" });
    });

    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;

    hTrackViewport.addEventListener("pointerdown", (e) => {
      isDown = true;
      startX = e.pageX - hTrackViewport.offsetLeft;
      scrollLeft = hTrackViewport.scrollLeft;
    });
    window.addEventListener("pointerup", () => {
      isDown = false;
    });
    hTrackViewport.addEventListener("pointermove", (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - hTrackViewport.offsetLeft;
      hTrackViewport.scrollLeft = scrollLeft - (x - startX) * 1.4;
    });
  }

  /* ========================================================================
     9. LIVE NICOSIA DESK CLOCK (CYPRUS TIMEZONE)
     ======================================================================== */
  function initNicosiaClock() {
    const el = document.getElementById("nicosiaTime");
    if (!el) return;

    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Nicosia",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      timeZoneName: "short",
    });

    const tick = () => {
      el.textContent = formatter.format(new Date());
    };
    tick();
    setInterval(tick, 1000);
  }

  /* ========================================================================
     10. SILKY FAQ ACCORDION (VIDEO 2 00:11–00:15)
     ======================================================================== */
  function initFaqAccordion() {
    const items = Array.from(document.querySelectorAll(".faq-item"));
    items.forEach((item) => {
      const btn = item.querySelector(".faq-trigger");
      if (!btn) return;
      btn.addEventListener("click", () => {
        const wasOpen = item.classList.contains("is-open");
        items.forEach((other) => {
          other.classList.remove("is-open");
          other.querySelector(".faq-trigger")?.setAttribute("aria-expanded", "false");
        });
        if (!wasOpen) {
          item.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  /* ========================================================================
     11. FORMS, ONE-CLICK EMAIL COPY & NATIVE <dialog> LEGAL MODALS
     ======================================================================== */
  function initFormsAndUtilities() {
    // One-click copy email
    const copyBtn = document.getElementById("copyEmailBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const text = copyBtn.dataset.copy || "info@preventivoltd.com";
        try {
          await navigator.clipboard.writeText(text);
          copyBtn.textContent = "Copied ✓";
          copyBtn.classList.add("is-copied");
          setTimeout(() => {
            copyBtn.textContent = "Copy";
            copyBtn.classList.remove("is-copied");
          }, 2200);
        } catch {
          window.location.href = `mailto:${text}`;
        }
      });
    }

    // Quick email bar -> smooth jump directly to Mandate Form & glow Corporate Email
    const quickForm = document.getElementById("quickEmailForm");
    const quickInput = document.getElementById("quickEmailInput");
    const fullEmail = document.getElementById("emailAddress");
    const emailFieldWrap = document.getElementById("emailAddressField");
    const formCard = document.querySelector(".contact-form-card");
    const prefillPill = document.getElementById("emailPrefillPill");

    quickForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!quickInput || !quickInput.checkValidity()) {
        quickInput?.reportValidity();
        return;
      }

      // Dismiss mobile keyboard cleanly before scrolling
      quickInput.blur();

      if (fullEmail) {
        fullEmail.value = quickInput.value.trim();
        fullEmail.classList.remove("is-prefilled-glow");
        fullEmail.classList.add("is-prefilled");
      }
      if (prefillPill) prefillPill.hidden = false;

      const isCompact = window.innerWidth <= 900;
      const scrollTarget = isCompact ? formCard || emailFieldWrap : formCard || document.getElementById("contact");

      // Brief delay lets iOS Safari finish closing the keyboard so smooth scroll lands accurately
      setTimeout(() => {
        scrollTarget?.scrollIntoView({
          behavior: "smooth",
          block: isCompact ? "start" : "center",
        });
      }, isFinePointer ? 0 : 75);

      setTimeout(() => {
        if (fullEmail) {
          if (isFinePointer) {
            fullEmail.focus({ preventScroll: true });
          }
          fullEmail.classList.remove("is-prefilled-glow");
          requestAnimationFrame(() => fullEmail.classList.add("is-prefilled-glow"));
        }
      }, 540);
    });

    fullEmail?.addEventListener("input", () => {
      if (!fullEmail.value.trim()) {
        fullEmail.classList.remove("is-prefilled", "is-prefilled-glow");
        if (prefillPill) prefillPill.hidden = true;
      }
    });

    // Full Institutional Mandate Form
    const mandateForm = document.getElementById("mandateForm");
    const feedback = document.getElementById("formFeedback");

    mandateForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!feedback) return;

      const name = document.getElementById("fullName")?.value.trim();
      const email = document.getElementById("emailAddress")?.value.trim();
      const entity = document.getElementById("companyName")?.value.trim();
      const focus = document.getElementById("mandateType")?.value || "Investment Inquiry";
      const message = document.getElementById("mandateMessage")?.value.trim();
      const confirmed = document.getElementById("professionalConfirm")?.checked;

      if (!name || !email || !entity || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        feedback.hidden = false;
        feedback.className = "form-feedback is-error";
        feedback.textContent = "Please complete all required fields with a valid email address.";
        return;
      }

      if (!confirmed) {
        feedback.hidden = false;
        feedback.className = "form-feedback is-error";
        feedback.textContent = "Please confirm the acknowledgment checkbox before submitting your inquiry.";
        return;
      }

      // Dismiss mobile keyboard cleanly before showing confirmation
      if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
      }

      feedback.hidden = false;
      feedback.className = "form-feedback is-success";
      feedback.textContent = "";

      const iconWrap = document.createElement("span");
      iconWrap.className = "form-feedback__icon";
      iconWrap.setAttribute("aria-hidden", "true");
      iconWrap.innerHTML =
        '<svg viewBox="0 0 16 16" fill="none"><path d="M3.2 8.4L6.4 11.6L12.8 4.8" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>';

      const contentWrap = document.createElement("div");
      contentWrap.className = "form-feedback__content";

      const title = document.createElement("strong");
      title.className = "form-feedback__title";
      title.textContent = "Your inquiry has been successfully sent.";

      const desc = document.createElement("p");
      desc.className = "form-feedback__text";
      desc.textContent = `Thank you, ${name} (${entity}). Our Nicosia investment desk has received your inquiry regarding ${focus} and will respond to ${email} under strict confidentiality.`;

      contentWrap.append(title, desc);
      feedback.append(iconWrap, contentWrap);

      // Reset form fields cleanly after submission
      mandateForm.reset();
      if (fullEmail) {
        fullEmail.classList.remove("is-prefilled", "is-prefilled-glow");
      }
      if (prefillPill) prefillPill.hidden = true;
      const defaultOpt = document.getElementById("mandateOpt0");
      if (defaultOpt) {
        const defaultVal = defaultOpt.dataset.value || "Securities Buy & Sell";
        const hiddenInput = document.getElementById("mandateType");
        const triggerText = document.getElementById("mandateTriggerText");
        if (hiddenInput) hiddenInput.value = defaultVal;
        if (triggerText) triggerText.textContent = defaultVal;
        document.querySelectorAll("#mandateListbox .custom-select__option").forEach((opt) => {
          const isDef = opt === defaultOpt;
          opt.classList.toggle("is-selected", isDef);
          opt.setAttribute("aria-selected", String(isDef));
        });
      }

      feedback.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    // Branded Glass Custom Select (Mandate Focus)
    const selectRoot = document.getElementById("mandateSelect");
    const selectTrigger = document.getElementById("mandateTrigger");
    const selectValueText = document.getElementById("mandateTriggerText");
    const selectMenu = document.getElementById("mandateListbox");
    const selectHiddenInput = document.getElementById("mandateType");
    const selectOptions = selectMenu ? Array.from(selectMenu.querySelectorAll(".custom-select__option")) : [];

    if (selectRoot && selectTrigger && selectMenu && selectHiddenInput && selectOptions.length) {
      let focusedIdx = 0;

      const setFocused = (idx) => {
        focusedIdx = (idx + selectOptions.length) % selectOptions.length;
        selectOptions.forEach((opt, i) => opt.classList.toggle("is-focused", i === focusedIdx));
        selectTrigger.setAttribute("aria-activedescendant", selectOptions[focusedIdx].id);
      };

      const openSelect = () => {
        if (selectRoot.classList.contains("is-open")) return;
        selectMenu.hidden = false;
        selectTrigger.setAttribute("aria-expanded", "true");
        const activeIdx = Math.max(0, selectOptions.findIndex((o) => o.classList.contains("is-selected")));
        setFocused(activeIdx);
        requestAnimationFrame(() => selectRoot.classList.add("is-open"));
      };

      const closeSelect = (returnFocus = false) => {
        if (!selectRoot.classList.contains("is-open") && selectMenu.hidden) return;
        selectRoot.classList.remove("is-open");
        selectTrigger.setAttribute("aria-expanded", "false");
        selectTrigger.removeAttribute("aria-activedescendant");
        setTimeout(() => {
          if (!selectRoot.classList.contains("is-open")) {
            selectMenu.hidden = true;
          }
        }, 220);
        if (returnFocus) selectTrigger.focus();
      };

      const chooseOption = (opt) => {
        const val = opt.dataset.value || "";
        selectHiddenInput.value = val;
        if (selectValueText) selectValueText.textContent = val;
        selectOptions.forEach((o) => {
          const sel = o === opt;
          o.classList.toggle("is-selected", sel);
          o.setAttribute("aria-selected", String(sel));
        });
        closeSelect(true);
      };

      selectTrigger.addEventListener("click", (e) => {
        e.stopPropagation();
        if (selectRoot.classList.contains("is-open")) {
          closeSelect(false);
        } else {
          openSelect();
        }
      });

      selectTrigger.addEventListener("keydown", (e) => {
        const isOpen = selectRoot.classList.contains("is-open");
        if (e.key === "ArrowDown") {
          e.preventDefault();
          if (!isOpen) openSelect();
          else setFocused(focusedIdx + 1);
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          if (!isOpen) openSelect();
          else setFocused(focusedIdx - 1);
        } else if (e.key === "Home" && isOpen) {
          e.preventDefault();
          setFocused(0);
        } else if (e.key === "End" && isOpen) {
          e.preventDefault();
          setFocused(selectOptions.length - 1);
        } else if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          if (!isOpen) openSelect();
          else chooseOption(selectOptions[focusedIdx]);
        } else if (e.key === "Escape" && isOpen) {
          e.preventDefault();
          closeSelect(true);
        } else if (e.key === "Tab" && isOpen) {
          closeSelect(false);
        }
      });

      selectOptions.forEach((opt, idx) => {
        opt.addEventListener("pointerenter", () => setFocused(idx));
        opt.addEventListener("click", (e) => {
          e.stopPropagation();
          chooseOption(opt);
        });
      });

      document.addEventListener("click", (e) => {
        if (!selectRoot.contains(e.target)) closeSelect(false);
      });
    }

    // Accessible legal modals — zero-jerk mobile bottom sheet, backdrop dismiss & swipe-down
    let activeModal = null;
    let lastModalTrigger = null;

    const syncBodyModalLock = () => {
      const anyOpen = Boolean(document.querySelector(".legal-modal:not([hidden])"));
      document.documentElement.classList.toggle("is-modal-open", anyOpen);
      document.body.classList.toggle("is-modal-open", anyOpen);
    };

    const openModal = (modal, triggerEl = null) => {
      if (!modal || !modal.hidden) return;
      clearTimeout(modal._closeTimer);
      lastModalTrigger = triggerEl;
      activeModal = modal;

      const box = modal.querySelector(".legal-dialog__box");
      if (box) {
        box.style.transition = "";
        box.style.transform = "";
      }

      // Reveal offscreen first, commit geometry, then trigger smooth GPU slide-up on next paint
      modal.hidden = false;
      void modal.getBoundingClientRect();
      requestAnimationFrame(() => {
        if (!modal.hidden) {
          modal.classList.add("is-open");
        }
      });
      syncBodyModalLock();

      // Keep keyboard accessibility without triggering iOS focus-scroll or unwanted close-button ring
      if (isFinePointer && box) {
        box.focus({ preventScroll: true });
      }
    };

    const closeModal = (modal) => {
      if (!modal || modal.hidden) return;
      clearTimeout(modal._closeTimer);
      const box = modal.querySelector(".legal-dialog__box");
      if (box) {
        box.style.transition = "";
        box.style.transform = "";
      }

      modal.classList.remove("is-open");
      const delay = prefersReducedMotion ? 0 : 320;
      modal._closeTimer = setTimeout(() => {
        modal.hidden = true;
        if (activeModal === modal) activeModal = null;
        syncBodyModalLock();
        if (isFinePointer && lastModalTrigger instanceof HTMLElement) {
          lastModalTrigger.focus({ preventScroll: true });
        }
        lastModalTrigger = null;
      }, delay);
    };

    document.querySelectorAll("[data-open-modal]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const modal = document.getElementById(trigger.dataset.openModal);
        openModal(modal, trigger);
      });
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && activeModal) {
        e.preventDefault();
        closeModal(activeModal);
      }
    });

    document.querySelectorAll(".legal-modal").forEach((modal) => {
      const box = modal.querySelector(".legal-dialog__box");
      const bodyScroll = modal.querySelector(".legal-dialog__body");
      const dragZone = modal.querySelector(".legal-dialog__handle");

      modal.querySelectorAll("[data-close-modal]").forEach((closer) => {
        closer.addEventListener("click", () => closeModal(modal));
      });

      // Prevent background scroll on touch devices without toggling html overflow (avoids iOS toolbar jump)
      modal.addEventListener(
        "touchmove",
        (e) => {
          if (!bodyScroll || !bodyScroll.contains(e.target)) {
            e.preventDefault();
            return;
          }
          if (bodyScroll.scrollHeight <= bodyScroll.clientHeight) {
            e.preventDefault();
          }
        },
        { passive: false }
      );

      // Mobile bottom-sheet swipe-down gesture on grab handle
      if (dragZone && box) {
        let startY = 0;
        let deltaY = 0;
        let dragging = false;

        dragZone.addEventListener(
          "touchstart",
          (e) => {
            if (window.innerWidth > 768 || e.touches.length !== 1) return;
            dragging = true;
            startY = e.touches[0].clientY;
            deltaY = 0;
            box.style.transition = "none";
          },
          { passive: true }
        );

        dragZone.addEventListener(
          "touchmove",
          (e) => {
            if (!dragging) return;
            deltaY = Math.max(0, e.touches[0].clientY - startY);
            box.style.transform = `translate3d(0, ${deltaY}px, 0)`;
          },
          { passive: true }
        );

        dragZone.addEventListener("touchend", () => {
          if (!dragging) return;
          dragging = false;
          box.style.transition = "";
          if (deltaY > 75) {
            closeModal(modal);
          } else {
            box.style.transform = "";
          }
        });
      }
    });
  }

  /* ========================================================================
     BOOTSTRAP
     ======================================================================== */
  initScrubHeadlines();
  initMagneticTargets();
  initMobileMenu();
  initIntersectionReveals();
  initCapacityChart();
  initObsidianStage();
  initEcosystemHub();
  initCapabilitiesRail();
  initHorizontalTrack();
  initNicosiaClock();
  initFaqAccordion();
  initFormsAndUtilities();

  updateHeaderAndProgress();
  updateScrubHeadlines();

  if (isFinePointer) {
    window.addEventListener("scroll", updateHeaderAndProgress, { passive: true });
    window.addEventListener("resize", updateHeaderAndProgress, { passive: true });
    requestAnimationFrame(kineticFrame);
  } else {
    // On mobile/touch devices, avoid an idle 60fps loop — run rAF-throttled updates on scroll/resize only
    let scrollTicking = false;
    const onTouchScrollOrResize = () => {
      if (scrollTicking) return;
      scrollTicking = true;
      requestAnimationFrame(() => {
        scrollTicking = false;
        updateHeaderAndProgress();
        updateScrubHeadlines();
      });
    };
    window.addEventListener("scroll", onTouchScrollOrResize, { passive: true });
    window.addEventListener("resize", onTouchScrollOrResize, { passive: true });
  }
})();
