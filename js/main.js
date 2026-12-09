/**
 * ============================================================================
 * SKRIP INTERAKTIVITAS PORTOFOLIO FAHRIE (RietheDev)
 * ============================================================================
 * Pure Vanilla JavaScript (ES6+, zero dependencies, classic script).
 * Membaca data dari `window.PORTFOLIO_DATA` yang didefinisikan di `js/data.js`.
 * ============================================================================
 */

(function () {
  'use strict';

  const THEME_STORAGE_KEY = 'fahrie-theme';
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  // Aktifkan penanda progressive enhancement seawal mungkin
  document.documentElement.classList.add('js-ready');

  /**
   * Cek preferensi pengurangan animasi pengguna.
   */
  function prefersReducedMotion() {
    return Boolean(
      window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }

  /**
   * Helper aman untuk membaca localStorage (tahan terhadap mode privat/file://).
   */
  function readStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  /**
   * Helper aman untuk menulis localStorage.
   */
  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (_) {
      // Abaikan jika penyimpanan dibatasi oleh browser
    }
  }

  /**
   * Validasi URL aman agar tidak menerima skema berbahaya (mis. javascript:).
   */
  function getSafeUrl(url) {
    if (typeof url !== 'string') return null;
    const trimmed = url.trim();
    if (!trimmed) return null;
    if (
      trimmed.startsWith('https://') ||
      trimmed.startsWith('http://') ||
      trimmed.startsWith('#') ||
      trimmed.startsWith('./')
    ) {
      return trimmed;
    }
    return null;
  }

  /**
   * Tentukan tema awal dari localStorage, lalu fallback ke prefers-color-scheme atau "dark".
   */
  function resolveInitialTheme() {
    const saved = readStorage(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') {
      return saved;
    }
    if (window.matchMedia) {
      if (window.matchMedia('(prefers-color-scheme: light)').matches) {
        return 'light';
      }
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
    }
    return 'dark';
  }

  /**
   * Terapkan tema ke elemen root dan sinkronkan meta theme-color.
   */
  function applyRootTheme(theme) {
    document.documentElement.dataset.theme = theme;
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'light' ? '#f6f4ef' : '#0b0d12');
    }
  }

  // Terapkan tema awal segera agar menghindari kedipan warna sebelum DOM selesai
  const initialTheme = resolveInitialTheme();
  applyRootTheme(initialTheme);

  /**
   * Helper pembuat elemen SVG dengan atribut bersih.
   */
  function createSvgElement(tag, attrs) {
    const el = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach((key) => {
        el.setAttribute(key, String(attrs[key]));
      });
    }
    return el;
  }

  /**
   * Bangun ilustrasi SVG geometris ringan berdasarkan motif proyek.
   * Mendukung: "grid", "waves", "code", "layers", "terminal", "spark".
   */
  function buildMotifSvg(motif) {
    const svg = createSvgElement('svg', {
      viewBox: '0 0 320 180',
      preserveAspectRatio: 'xMidYMid slice',
      width: '100%',
      height: '100%',
      fill: 'none',
      'aria-hidden': 'true',
      focusable: 'false',
    });
    svg.style.display = 'block';
    svg.style.width = '100%';
    svg.style.height = '100%';

    const strokeSoft = 'rgba(255, 255, 255, 0.14)';
    const strokeMid = 'rgba(255, 255, 255, 0.28)';
    const strokeStrong = 'rgba(255, 255, 255, 0.45)';
    const fillGlass = 'rgba(255, 255, 255, 0.08)';
    const accentWarm = '#e8a857';
    const accentTeal = '#2dd4bf';

    switch (motif) {
      case 'grid': {
        for (let x = 32; x < 320; x += 32) {
          svg.appendChild(
            createSvgElement('line', {
              x1: x,
              y1: 0,
              x2: x,
              y2: 180,
              stroke: strokeSoft,
              'stroke-width': 1,
            })
          );
        }
        for (let y = 30; y < 180; y += 30) {
          svg.appendChild(
            createSvgElement('line', {
              x1: 0,
              y1: y,
              x2: 320,
              y2: y,
              stroke: strokeSoft,
              'stroke-width': 1,
            })
          );
        }
        // Tiga kolom kartu kanban abstrak
        const cols = [
          { x: 38, y: 42, w: 68, h: 96, h1: 28, h2: 36 },
          { x: 126, y: 32, w: 68, h: 112, h1: 42, h2: 32 },
          { x: 214, y: 50, w: 68, h: 88, h1: 26, h2: 30 },
        ];
        cols.forEach((col, index) => {
          svg.appendChild(
            createSvgElement('rect', {
              x: col.x,
              y: col.y,
              width: col.w,
              height: col.h,
              rx: 8,
              fill: fillGlass,
              stroke: strokeMid,
              'stroke-width': 1,
            })
          );
          svg.appendChild(
            createSvgElement('rect', {
              x: col.x + 8,
              y: col.y + 12,
              width: col.w - 16,
              height: col.h1,
              rx: 5,
              fill: index === 1 ? 'rgba(45, 212, 191, 0.22)' : 'rgba(255, 255, 255, 0.1)',
              stroke: index === 1 ? accentTeal : strokeSoft,
              'stroke-width': 1,
            })
          );
          svg.appendChild(
            createSvgElement('rect', {
              x: col.x + 8,
              y: col.y + 20 + col.h1,
              width: col.w - 16,
              height: col.h2,
              rx: 5,
              fill: 'rgba(255, 255, 255, 0.06)',
              stroke: strokeSoft,
              'stroke-width': 1,
            })
          );
        });
        svg.appendChild(
          createSvgElement('circle', { cx: 194, cy: 32, r: 4, fill: accentTeal })
        );
        break;
      }

      case 'waves': {
        const paths = [
          'M -10 128 C 60 88, 120 156, 190 112 C 245 78, 285 110, 330 86',
          'M -10 146 C 65 106, 130 172, 200 128 C 255 94, 290 126, 330 104',
          'M -10 106 C 55 70, 115 132, 185 90 C 242 56, 285 88, 330 66',
        ];
        paths.forEach((d, idx) => {
          svg.appendChild(
            createSvgElement('path', {
              d,
              stroke: idx === 2 ? accentWarm : strokeMid,
              'stroke-width': idx === 2 ? 2 : 1.2,
              'stroke-opacity': idx === 2 ? 0.85 : 0.6,
            })
          );
        });
        svg.appendChild(
          createSvgElement('circle', {
            cx: 244,
            cy: 64,
            r: 34,
            stroke: strokeSoft,
            'stroke-width': 1,
            'stroke-dasharray': '4 5',
          })
        );
        svg.appendChild(
          createSvgElement('circle', { cx: 185, cy: 90, r: 4.5, fill: accentWarm })
        );
        svg.appendChild(
          createSvgElement('circle', { cx: 244, cy: 64, r: 3.5, fill: strokeStrong })
        );
        break;
      }

      case 'layers': {
        const stack = [
          { x: 64, y: 28, w: 164, h: 98, fill: 'rgba(255,255,255,0.05)', stroke: strokeSoft },
          { x: 84, y: 44, w: 164, h: 98, fill: 'rgba(255,255,255,0.08)', stroke: strokeMid },
          { x: 104, y: 60, w: 164, h: 98, fill: 'rgba(255,255,255,0.11)', stroke: strokeStrong },
        ];
        stack.forEach((box) => {
          svg.appendChild(
            createSvgElement('rect', {
              x: box.x,
              y: box.y,
              width: box.w,
              height: box.h,
              rx: 10,
              fill: box.fill,
              stroke: box.stroke,
              'stroke-width': 1.2,
            })
          );
        });
        // Elemen token warna & garis tipografi pada kartu terdepan
        svg.appendChild(
          createSvgElement('rect', { x: 120, y: 78, width: 22, height: 22, rx: 5, fill: accentWarm, 'fill-opacity': 0.85 })
        );
        svg.appendChild(
          createSvgElement('rect', { x: 148, y: 78, width: 22, height: 22, rx: 5, fill: accentTeal, 'fill-opacity': 0.75 })
        );
        svg.appendChild(
          createSvgElement('rect', { x: 176, y: 78, width: 22, height: 22, rx: 5, fill: 'rgba(255,255,255,0.22)' })
        );
        svg.appendChild(
          createSvgElement('line', { x1: 120, y1: 118, x2: 244, y2: 118, stroke: strokeStrong, 'stroke-width': 2.5, 'stroke-linecap': 'round' })
        );
        svg.appendChild(
          createSvgElement('line', { x1: 120, y1: 132, x2: 206, y2: 132, stroke: strokeMid, 'stroke-width': 2, 'stroke-linecap': 'round' })
        );
        break;
      }

      case 'spark': {
        // Garis kisi editorial & grafik batang ringan
        svg.appendChild(
          createSvgElement('line', { x1: 36, y1: 142, x2: 284, y2: 142, stroke: strokeMid, 'stroke-width': 1 })
        );
        const bars = [
          { x: 54, h: 42 },
          { x: 84, h: 68 },
          { x: 114, h: 52 },
          { x: 144, h: 86 },
          { x: 174, h: 64 },
        ];
        bars.forEach((bar, idx) => {
          svg.appendChild(
            createSvgElement('rect', {
              x: bar.x,
              y: 142 - bar.h,
              width: 18,
              height: bar.h,
              rx: 4,
              fill: idx === 3 ? 'rgba(45, 212, 191, 0.35)' : fillGlass,
              stroke: idx === 3 ? accentTeal : strokeMid,
              'stroke-width': 1,
            })
          );
        });
        // Bintang geometris editorial (spark) di kanan atas
        svg.appendChild(
          createSvgElement('circle', {
            cx: 246,
            cy: 68,
            r: 32,
            stroke: strokeSoft,
            'stroke-width': 1,
            'stroke-dasharray': '3 4',
          })
        );
        svg.appendChild(
          createSvgElement('path', {
            d: 'M246 42 L252 62 L272 68 L252 74 L246 94 L240 74 L220 68 L240 62 Z',
            fill: 'rgba(232, 168, 87, 0.25)',
            stroke: accentWarm,
            'stroke-width': 1.4,
            'stroke-linejoin': 'round',
          })
        );
        break;
      }

      case 'terminal': {
        // Bingkai jendela terminal
        svg.appendChild(
          createSvgElement('rect', {
            x: 42,
            y: 30,
            width: 236,
            height: 122,
            rx: 10,
            fill: 'rgba(0, 0, 0, 0.24)',
            stroke: strokeMid,
            'stroke-width': 1.2,
          })
        );
        svg.appendChild(
          createSvgElement('line', { x1: 42, y1: 54, x2: 278, y2: 54, stroke: strokeSoft, 'stroke-width': 1 })
        );
        [58, 70, 82].forEach((cx, i) => {
          svg.appendChild(
            createSvgElement('circle', {
              cx,
              cy: 42,
              r: 3,
              fill: i === 0 ? accentWarm : strokeMid,
            })
          );
        });
        // Prompt chevron `>`
        svg.appendChild(
          createSvgElement('path', {
            d: 'M60 76 L70 83 L60 90',
            stroke: accentTeal,
            'stroke-width': 2,
            'stroke-linecap': 'round',
            'stroke-linejoin': 'round',
          })
        );
        // Baris perintah
        const lines = [
          { x1: 82, y: 83, x2: 196, color: strokeStrong, width: 2.5 },
          { x1: 60, y: 104, x2: 158, color: strokeMid, width: 2 },
          { x1: 60, y: 120, x2: 224, color: strokeSoft, width: 2 },
          { x1: 60, y: 136, x2: 122, color: accentWarm, width: 2.5 },
        ];
        lines.forEach((ln) => {
          svg.appendChild(
            createSvgElement('line', {
              x1: ln.x1,
              y1: ln.y,
              x2: ln.x2,
              y2: ln.y,
              stroke: ln.color,
              'stroke-width': ln.width,
              'stroke-linecap': 'round',
            })
          );
        });
        break;
      }

      case 'code':
      default: {
        // Lengkungan indikator performa + simbol kode `</>`
        svg.appendChild(
          createSvgElement('circle', {
            cx: 236,
            cy: 92,
            r: 44,
            stroke: strokeSoft,
            'stroke-width': 6,
          })
        );
        svg.appendChild(
          createSvgElement('path', {
            d: 'M 236 48 A 44 44 0 1 1 196 112',
            stroke: accentWarm,
            'stroke-width': 6,
            'stroke-linecap': 'round',
          })
        );
        // Simbol sudut kode kiri
        svg.appendChild(
          createSvgElement('path', {
            d: 'M84 68 L58 92 L84 116',
            stroke: strokeStrong,
            'stroke-width': 2.5,
            'stroke-linecap': 'round',
            'stroke-linejoin': 'round',
          })
        );
        svg.appendChild(
          createSvgElement('path', {
            d: 'M132 68 L158 92 L132 116',
            stroke: strokeStrong,
            'stroke-width': 2.5,
            'stroke-linecap': 'round',
            'stroke-linejoin': 'round',
          })
        );
        svg.appendChild(
          createSvgElement('line', {
            x1: 116,
            y1: 60,
            x2: 100,
            y2: 124,
            stroke: accentTeal,
            'stroke-width': 2.5,
            'stroke-linecap': 'round',
          })
        );
        break;
      }
    }

    return svg;
  }

  /**
   * Buat ikon panah eksternal kecil untuk tautan repositori.
   */
  function createExternalArrowIcon() {
    const svg = createSvgElement('svg', {
      viewBox: '0 0 20 20',
      width: '15',
      height: '15',
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': '1.8',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      'aria-hidden': 'true',
      focusable: 'false',
    });
    svg.appendChild(createSvgElement('path', { d: 'M6 14 14 6' }));
    svg.appendChild(createSvgElement('path', { d: 'M7.5 6H14v6.5' }));
    return svg;
  }

  /**
   * Inisialisasi seluruh modul UI setelah DOM siap.
   */
  function init() {
    const data = window.PORTFOLIO_DATA || {};
    const projects = Array.isArray(data.projects) ? data.projects : [];
    const skills = Array.isArray(data.skills) ? data.skills : [];
    const experience = Array.isArray(data.experience) ? data.experience : [];
    const roles = Array.isArray(data.roles) ? data.roles : [];
    const portfolioEmail =
      typeof data.email === 'string' && data.email.trim()
        ? data.email.trim()
        : 'fahrie@riethedev.dev';

    // ------------------------------------------------------------------------
    // 1. Toast Notification (#toast)
    // ------------------------------------------------------------------------
    const toastEl = document.getElementById('toast');
    let toastTimer = null;

    function showToast(message) {
      if (!toastEl || !message) return;
      toastEl.textContent = message;
      toastEl.classList.add('is-visible');
      if (toastTimer) {
        window.clearTimeout(toastTimer);
      }
      toastTimer = window.setTimeout(() => {
        toastEl.classList.remove('is-visible');
      }, 2600);
    }

    // ------------------------------------------------------------------------
    // 2. Progressive Reveal ([data-reveal])
    // ------------------------------------------------------------------------
    const reducedMotion = prefersReducedMotion();
    let revealObserver = null;

    if (!reducedMotion && 'IntersectionObserver' in window) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.05,
          rootMargin: '0px 0px -16px 0px',
        }
      );
    }

    function observeReveals(root) {
      const scope = root || document;
      const targets = scope.querySelectorAll('[data-reveal]');
      targets.forEach((el) => {
        if (el.classList.contains('is-revealed')) return;
        if (!revealObserver) {
          el.classList.add('is-revealed');
        } else {
          revealObserver.observe(el);
        }
      });
    }

    // ------------------------------------------------------------------------
    // 3. Theme Toggle (#theme-toggle)
    // ------------------------------------------------------------------------
    const themeToggle = document.getElementById('theme-toggle');

    function syncThemeControls(theme) {
      applyRootTheme(theme);
      if (themeToggle) {
        themeToggle.setAttribute('aria-pressed', String(theme === 'light'));
        themeToggle.setAttribute(
          'aria-label',
          theme === 'light' ? 'Beralih ke tema gelap' : 'Beralih ke tema terang'
        );
      }
    }

    syncThemeControls(document.documentElement.dataset.theme || initialTheme);

    if (themeToggle) {
      themeToggle.addEventListener('click', () => {
        const current = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
        const next = current === 'dark' ? 'light' : 'dark';
        syncThemeControls(next);
        writeStorage(THEME_STORAGE_KEY, next);
        showToast(next === 'light' ? 'Tema terang diaktifkan' : 'Tema gelap diaktifkan');
      });
    }

    // ------------------------------------------------------------------------
    // 4. Mobile Navigation (#nav-toggle, #nav-menu)
    // ------------------------------------------------------------------------
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = Array.from(document.querySelectorAll('.nav-link'));

    function setMobileNavOpen(isOpen, options) {
      if (!navToggle || !navMenu) return;
      navToggle.classList.toggle('is-open', isOpen);
      navMenu.classList.toggle('is-open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute(
        'aria-label',
        isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'
      );
      if (!isOpen && options && options.restoreFocus) {
        navToggle.focus();
      }
    }

    if (navToggle && navMenu) {
      navToggle.addEventListener('click', () => {
        const willOpen = !navMenu.classList.contains('is-open');
        setMobileNavOpen(willOpen);
      });

      navLinks.forEach((link) => {
        link.addEventListener('click', () => {
          if (navMenu.classList.contains('is-open')) {
            setMobileNavOpen(false);
          }
        });
      });

      document.addEventListener('click', (event) => {
        if (!navMenu.classList.contains('is-open')) return;
        if (!navMenu.contains(event.target) && !navToggle.contains(event.target)) {
          setMobileNavOpen(false);
        }
      });

      window.addEventListener('resize', () => {
        if (
          navMenu.classList.contains('is-open') &&
          window.getComputedStyle(navToggle).display === 'none'
        ) {
          setMobileNavOpen(false);
        }
      });
    }

    // ------------------------------------------------------------------------
    // 5. Scroll Progress, Header Scroll State, Back to Top, & Active Nav Spy
    // ------------------------------------------------------------------------
    const scrollProgress = document.getElementById('scroll-progress');
    const siteHeader = document.getElementById('site-header');
    const backToTopBtn = document.getElementById('back-to-top');

    const trackedSections = navLinks
      .map((link) => {
        const href = link.getAttribute('href') || '';
        if (!href.startsWith('#') || href.length < 2) return null;
        const section = document.getElementById(href.slice(1));
        return section ? { id: section.id, el: section } : null;
      })
      .filter(Boolean);

    function updateActiveNavLink() {
      if (!trackedSections.length || !navLinks.length) return;

      const headerOffset = siteHeader ? siteHeader.offsetHeight : 72;
      const scrollMarker = window.scrollY + headerOffset + 100;
      let activeId = trackedSections[0].id;

      for (let i = 0; i < trackedSections.length; i += 1) {
        if (trackedSections[i].el.offsetTop <= scrollMarker) {
          activeId = trackedSections[i].id;
        }
      }

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;
      if (nearBottom) {
        activeId = trackedSections[trackedSections.length - 1].id;
      }

      navLinks.forEach((link) => {
        const isActive = link.getAttribute('href') === `#${activeId}`;
        link.classList.toggle('active', isActive);
        if (isActive) {
          link.setAttribute('aria-current', 'page');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }

    function updateScrollUI() {
      const scrollY = window.scrollY || document.documentElement.scrollTop || 0;

      if (scrollProgress) {
        const maxScroll =
          document.documentElement.scrollHeight - window.innerHeight;
        const percent =
          maxScroll > 0 ? Math.min(100, Math.max(0, (scrollY / maxScroll) * 100)) : 0;
        scrollProgress.style.width = `${percent.toFixed(2)}%`;
      }

      if (siteHeader) {
        siteHeader.classList.toggle('scrolled', scrollY > 24);
      }

      if (backToTopBtn) {
        backToTopBtn.classList.toggle('is-visible', scrollY > 400);
      }

      updateActiveNavLink();
    }

    let scrollTicking = false;
    function scheduleScrollUpdate() {
      if (scrollTicking) return;
      scrollTicking = true;
      window.requestAnimationFrame(() => {
        updateScrollUI();
        scrollTicking = false;
      });
    }

    window.addEventListener('scroll', scheduleScrollUpdate, { passive: true });
    window.addEventListener('resize', scheduleScrollUpdate, { passive: true });
    updateScrollUI();

    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        });
      });
    }

    // ------------------------------------------------------------------------
    // 6. Typing / Role Rotator (#typing-role)
    // ------------------------------------------------------------------------
    const typingEl = document.getElementById('typing-role');

    if (typingEl && roles.length > 0) {
      typingEl.textContent = roles[0];

      if (!reducedMotion && roles.length > 1) {
        let roleIndex = 0;
        let charIndex = roles[0].length;
        let isDeleting = true;

        const tickTyping = () => {
          if (document.hidden) {
            window.setTimeout(tickTyping, 500);
            return;
          }

          const currentRole = roles[roleIndex];

          if (isDeleting) {
            charIndex -= 1;
            typingEl.textContent = currentRole.slice(0, Math.max(0, charIndex));

            if (charIndex <= 0) {
              isDeleting = false;
              roleIndex = (roleIndex + 1) % roles.length;
              window.setTimeout(tickTyping, 360);
              return;
            }
            window.setTimeout(tickTyping, 36);
          } else {
            charIndex += 1;
            typingEl.textContent = currentRole.slice(0, charIndex);

            if (charIndex >= currentRole.length) {
              isDeleting = true;
              window.setTimeout(tickTyping, 2200);
              return;
            }
            window.setTimeout(tickTyping, 68);
          }
        };

        // Tahan peran pertama terlebih dahulu sebelum mulai siklus
        window.setTimeout(tickTyping, 2200);
      }
    }

    // ------------------------------------------------------------------------
    // 7. Animated Stat Counters (.stat-number[data-count])
    // ------------------------------------------------------------------------
    const statNumbers = Array.from(
      document.querySelectorAll('.stat-number[data-count]')
    );

    function animateStatCounter(el) {
      if (el.dataset.counted === 'true') return;
      el.dataset.counted = 'true';

      const target = Number(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      if (!Number.isFinite(target)) return;

      if (reducedMotion) {
        el.textContent = `${target}${suffix}`;
        return;
      }

      const duration = 1100;
      const startTime = window.performance.now();
      const isDecimal = !Number.isInteger(target);

      function step(now) {
        const progress = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const currentValue = target * eased;
        const formatted = isDecimal
          ? currentValue.toFixed(1)
          : String(Math.round(currentValue));
        el.textContent = `${formatted}${suffix}`;

        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else {
          el.textContent = `${target}${suffix}`;
        }
      }

      el.textContent = `0${suffix}`;
      window.requestAnimationFrame(step);
    }

    if (statNumbers.length > 0) {
      if (reducedMotion || !('IntersectionObserver' in window)) {
        statNumbers.forEach(animateStatCounter);
      } else {
        const statObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                animateStatCounter(entry.target);
                statObserver.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.3 }
        );

        statNumbers.forEach((el) => statObserver.observe(el));
      }
    }

    // ------------------------------------------------------------------------
    // 8. Project Detail Modal (#project-modal)
    // ------------------------------------------------------------------------
    const modal = document.getElementById('project-modal');
    const modalPanel = modal ? modal.querySelector('.modal-panel') : null;
    const modalCloseBtn = document.getElementById('modal-close');
    const modalVisual = document.getElementById('modal-visual');
    const modalCategory = document.getElementById('modal-category');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-desc');
    const modalHighlights = document.getElementById('modal-highlights');
    const modalTags = document.getElementById('modal-tags');
    const modalLinks = document.getElementById('modal-links');

    let lastFocusedBeforeModal = null;

    function isModalOpen() {
      return Boolean(modal && modal.classList.contains('is-open'));
    }

    function closeProjectModal() {
      if (!modal || !isModalOpen()) return;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');

      if (
        lastFocusedBeforeModal &&
        typeof lastFocusedBeforeModal.focus === 'function' &&
        document.contains(lastFocusedBeforeModal)
      ) {
        lastFocusedBeforeModal.focus();
      }
      lastFocusedBeforeModal = null;
    }

    function openProjectModal(project, triggerEl) {
      if (!modal || !project) return;
      lastFocusedBeforeModal = triggerEl || document.activeElement;

      if (modalVisual) {
        modalVisual.style.background = project.accent || '';
        modalVisual.textContent = '';
        const patternWrap = document.createElement('div');
        patternWrap.className = 'project-thumb-pattern';
        patternWrap.setAttribute('aria-hidden', 'true');
        patternWrap.appendChild(buildMotifSvg(project.motif));
        modalVisual.appendChild(patternWrap);
      }

      if (modalCategory) {
        const metaParts = [project.categoryLabel, project.year].filter(Boolean);
        modalCategory.textContent = metaParts.join(' · ');
      }

      if (modalTitle) {
        modalTitle.textContent = project.title || '';
      }

      if (modalDesc) {
        modalDesc.textContent = project.fullDesc || project.shortDesc || '';
      }

      if (modalHighlights) {
        modalHighlights.textContent = '';
        const items = Array.isArray(project.highlights) ? project.highlights : [];
        items.forEach((highlight) => {
          const li = document.createElement('li');
          li.textContent = highlight;
          modalHighlights.appendChild(li);
        });
      }

      if (modalTags) {
        modalTags.textContent = '';
        const tags = Array.isArray(project.tags) ? project.tags : [];
        tags.forEach((tag) => {
          const span = document.createElement('span');
          span.className = 'tag';
          span.textContent = tag;
          modalTags.appendChild(span);
        });
      }

      if (modalLinks) {
        modalLinks.textContent = '';
        const safeRepo = getSafeUrl(project.repoUrl);
        const safeDemo = getSafeUrl(project.demoUrl);

        if (safeRepo) {
          const repoAnchor = document.createElement('a');
          repoAnchor.className = 'btn btn-primary';
          repoAnchor.href = safeRepo;
          if (/^https?:\/\//i.test(safeRepo)) {
            repoAnchor.target = '_blank';
            repoAnchor.rel = 'noopener noreferrer';
          }
          const labelSpan = document.createElement('span');
          labelSpan.textContent = 'Lihat Kode di GitHub';
          repoAnchor.appendChild(labelSpan);
          repoAnchor.appendChild(createExternalArrowIcon());
          modalLinks.appendChild(repoAnchor);
        }

        if (safeDemo) {
          const demoAnchor = document.createElement('a');
          demoAnchor.className = 'btn btn-secondary';
          demoAnchor.href = safeDemo;
          if (/^https?:\/\//i.test(safeDemo)) {
            demoAnchor.target = '_blank';
            demoAnchor.rel = 'noopener noreferrer';
          } else if (safeDemo.startsWith('#')) {
            demoAnchor.addEventListener('click', () => {
              closeProjectModal();
            });
          }
          demoAnchor.textContent = 'Pratinjau Proyek';
          modalLinks.appendChild(demoAnchor);
        }
      }

      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');

      if (modalCloseBtn) {
        window.requestAnimationFrame(() => {
          modalCloseBtn.focus();
        });
      }
    }

    if (modal) {
      if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', closeProjectModal);
      }

      modal.querySelectorAll('[data-modal-close]').forEach((closeTrigger) => {
        closeTrigger.addEventListener('click', closeProjectModal);
      });

      // Focus trap sederhana agar Tab tetap di dalam modal saat terbuka
      modal.addEventListener('keydown', (event) => {
        if (event.key !== 'Tab' || !modalPanel || !isModalOpen()) return;
        const focusables = Array.from(
          modalPanel.querySelectorAll(
            'button:not([disabled]), a[href], input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      });
    }

    // Penanganan tombol Escape terpadu (prioritaskan modal sebelum menu mobile)
    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      if (isModalOpen()) {
        closeProjectModal();
        return;
      }
      if (navMenu && navMenu.classList.contains('is-open')) {
        setMobileNavOpen(false, { restoreFocus: true });
      }
    });

    // ------------------------------------------------------------------------
    // 9. Projects Rendering & Filtering (#project-filters, #projects-grid)
    // ------------------------------------------------------------------------
    const projectsGrid = document.getElementById('projects-grid');
    const filtersContainer = document.getElementById('project-filters');
    const filterButtons = filtersContainer
      ? Array.from(filtersContainer.querySelectorAll('.filter-btn[data-filter]'))
      : [];

    function buildProjectCard(project) {
      const card = document.createElement('article');
      card.className = 'project-card';
      card.dataset.category = project.category || '';
      card.dataset.projectId = project.id || '';
      card.setAttribute('data-reveal', '');
      card.tabIndex = 0;

      // Bagian visual atas (.project-thumb)
      const thumb = document.createElement('div');
      thumb.className = 'project-thumb';
      if (project.accent) {
        thumb.style.background = project.accent;
      }

      const pattern = document.createElement('div');
      pattern.className = 'project-thumb-pattern';
      pattern.setAttribute('aria-hidden', 'true');
      pattern.appendChild(buildMotifSvg(project.motif));

      const metaTop = document.createElement('div');
      metaTop.className = 'project-meta-top';

      const badge = document.createElement('span');
      badge.className = 'project-badge';
      badge.textContent = project.categoryLabel || project.category || '';

      const year = document.createElement('span');
      year.className = 'project-year';
      year.textContent = project.year || '';

      metaTop.appendChild(badge);
      metaTop.appendChild(year);
      thumb.appendChild(pattern);
      thumb.appendChild(metaTop);

      // Bagian isi kartu (.project-body)
      const body = document.createElement('div');
      body.className = 'project-body';

      const title = document.createElement('h3');
      title.className = 'project-title';
      title.textContent = project.title || '';

      const desc = document.createElement('p');
      desc.className = 'project-desc';
      desc.textContent = project.shortDesc || '';

      const tagsWrap = document.createElement('div');
      tagsWrap.className = 'project-tags';
      const tags = Array.isArray(project.tags) ? project.tags : [];
      tags.forEach((tagText) => {
        const tag = document.createElement('span');
        tag.className = 'tag';
        tag.textContent = tagText;
        tagsWrap.appendChild(tag);
      });

      const actions = document.createElement('div');
      actions.className = 'project-actions';

      const detailBtn = document.createElement('button');
      detailBtn.type = 'button';
      detailBtn.className = 'btn-detail';
      detailBtn.dataset.projectId = project.id || '';
      detailBtn.textContent = 'Lihat Detail';
      detailBtn.addEventListener('click', () => {
        openProjectModal(project, detailBtn);
      });
      actions.appendChild(detailBtn);

      const safeRepo = getSafeUrl(project.repoUrl);
      if (safeRepo) {
        const repoLink = document.createElement('a');
        repoLink.className = 'project-link';
        repoLink.href = safeRepo;
        if (/^https?:\/\//i.test(safeRepo)) {
          repoLink.target = '_blank';
          repoLink.rel = 'noopener noreferrer';
        }
        repoLink.setAttribute('aria-label', `Buka repositori GitHub untuk ${project.title}`);
        const linkLabel = document.createElement('span');
        linkLabel.textContent = 'GitHub';
        repoLink.appendChild(linkLabel);
        repoLink.appendChild(createExternalArrowIcon());
        actions.appendChild(repoLink);
      }

      body.appendChild(title);
      body.appendChild(desc);
      body.appendChild(tagsWrap);
      body.appendChild(actions);

      card.appendChild(thumb);
      card.appendChild(body);

      // Buka modal saat menekan Enter langsung pada kartu yang terfokus
      card.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' && event.target === card) {
          event.preventDefault();
          openProjectModal(project, detailBtn);
        }
      });

      // Klik pada area thumbnail juga membuka detail proyek
      thumb.style.cursor = 'pointer';
      thumb.addEventListener('click', () => {
        openProjectModal(project, detailBtn);
      });

      return card;
    }

    function renderProjects(filter, options) {
      if (!projectsGrid) return;
      const activeFilter = filter || 'all';
      const filtered =
        activeFilter === 'all'
          ? projects
          : projects.filter((item) => item.category === activeFilter);

      projectsGrid.textContent = '';

      if (filtered.length === 0) {
        const empty = document.createElement('p');
        empty.className = 'project-desc';
        empty.textContent = 'Belum ada proyek pada kategori ini.';
        projectsGrid.appendChild(empty);
        return;
      }

      const fragment = document.createDocumentFragment();
      filtered.forEach((project) => {
        fragment.appendChild(buildProjectCard(project));
      });
      projectsGrid.appendChild(fragment);

      observeReveals(projectsGrid);

      // Saat filter diganti pengguna, pastikan kartu baru langsung muncul mulus
      if (options && options.fromFilter) {
        window.requestAnimationFrame(() => {
          projectsGrid.querySelectorAll('[data-reveal]').forEach((card) => {
            card.classList.add('is-revealed');
          });
        });
      }
    }

    renderProjects('all');

    if (filterButtons.length > 0) {
      filterButtons.forEach((btn, index) => {
        btn.addEventListener('click', () => {
          const selectedFilter = btn.dataset.filter || 'all';
          filterButtons.forEach((item) => {
            const active = item === btn;
            item.classList.toggle('is-active', active);
            item.setAttribute('aria-selected', String(active));
          });
          renderProjects(selectedFilter, { fromFilter: true });
        });

        // Navigasi panah kiri/kanan pada tablist filter proyek
        btn.addEventListener('keydown', (event) => {
          if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
          event.preventDefault();
          const delta = event.key === 'ArrowRight' ? 1 : -1;
          const nextIndex =
            (index + delta + filterButtons.length) % filterButtons.length;
          filterButtons[nextIndex].focus();
          filterButtons[nextIndex].click();
        });
      });
    }

    // ------------------------------------------------------------------------
    // 10. Skills Rendering (#skills-grid)
    // ------------------------------------------------------------------------
    const skillsGrid = document.getElementById('skills-grid');

    if (skillsGrid && skills.length > 0) {
      const fragment = document.createDocumentFragment();

      skills.forEach((group) => {
        const groupEl = document.createElement('div');
        groupEl.className = 'skill-group';
        groupEl.setAttribute('data-reveal', '');

        const heading = document.createElement('h3');
        heading.className = 'skill-group-title';
        heading.textContent = group.title || '';

        const list = document.createElement('ul');
        list.className = 'skill-list';

        const items = Array.isArray(group.items) ? group.items : [];
        items.forEach((skill) => {
          const numericLevel = Number(skill.level);
          const level = Number.isFinite(numericLevel)
            ? Math.min(100, Math.max(0, Math.round(numericLevel)))
            : 0;

          const itemEl = document.createElement('li');
          itemEl.className = 'skill-item';

          const header = document.createElement('div');
          header.className = 'skill-header';

          const nameSpan = document.createElement('span');
          nameSpan.className = 'skill-name';
          nameSpan.textContent = skill.name || '';

          const levelSpan = document.createElement('span');
          levelSpan.className = 'skill-level';
          levelSpan.textContent = `${level}%`;

          header.appendChild(nameSpan);
          header.appendChild(levelSpan);

          const bar = document.createElement('div');
          bar.className = 'skill-bar';
          bar.setAttribute('role', 'progressbar');
          bar.setAttribute('aria-valuenow', String(level));
          bar.setAttribute('aria-valuemin', '0');
          bar.setAttribute('aria-valuemax', '100');
          bar.setAttribute('aria-label', `${skill.name || 'Keahlian'} ${level}%`);

          const fill = document.createElement('div');
          fill.className = 'skill-bar-fill';
          fill.style.setProperty('--level', `${level}%`);

          bar.appendChild(fill);
          itemEl.appendChild(header);
          itemEl.appendChild(bar);
          list.appendChild(itemEl);
        });

        groupEl.appendChild(heading);
        groupEl.appendChild(list);
        fragment.appendChild(groupEl);
      });

      skillsGrid.textContent = '';
      skillsGrid.appendChild(fragment);
      observeReveals(skillsGrid);
    }

    // ------------------------------------------------------------------------
    // 11. Experience Rendering (#experience-timeline)
    // ------------------------------------------------------------------------
    const experienceTimeline = document.getElementById('experience-timeline');

    if (experienceTimeline && experience.length > 0) {
      const fragment = document.createDocumentFragment();

      experience.forEach((entry) => {
        const item = document.createElement('article');
        item.className = 'timeline-item';
        item.setAttribute('data-reveal', '');

        const dot = document.createElement('div');
        dot.className = 'timeline-dot';
        dot.setAttribute('aria-hidden', 'true');

        const content = document.createElement('div');
        content.className = 'timeline-content';

        const dateEl = document.createElement('span');
        dateEl.className = 'timeline-date';
        dateEl.textContent = entry.date || '';

        const roleEl = document.createElement('h3');
        roleEl.className = 'timeline-role';
        roleEl.textContent = entry.role || '';

        const orgEl = document.createElement('p');
        orgEl.className = 'timeline-org';
        orgEl.textContent = entry.org || '';

        const descEl = document.createElement('p');
        descEl.className = 'timeline-desc';
        descEl.textContent = entry.desc || '';

        content.appendChild(dateEl);
        content.appendChild(roleEl);
        content.appendChild(orgEl);
        content.appendChild(descEl);

        item.appendChild(dot);
        item.appendChild(content);
        fragment.appendChild(item);
      });

      experienceTimeline.textContent = '';
      experienceTimeline.appendChild(fragment);
      observeReveals(experienceTimeline);
    }

    // ------------------------------------------------------------------------
    // 12. Copy Email (#copy-email-btn)
    // ------------------------------------------------------------------------
    const copyEmailBtn = document.getElementById('copy-email-btn');

    function copyTextFallback(text) {
      const helper = document.createElement('textarea');
      helper.value = text;
      helper.setAttribute('readonly', '');
      helper.style.position = 'fixed';
      helper.style.opacity = '0';
      helper.style.pointerEvents = 'none';
      document.body.appendChild(helper);
      helper.select();
      let copied = false;
      try {
        copied = document.execCommand('copy');
      } catch (_) {
        copied = false;
      }
      document.body.removeChild(helper);
      return copied;
    }

    if (copyEmailBtn) {
      copyEmailBtn.dataset.email = portfolioEmail;
      const defaultBtnLabel = copyEmailBtn.textContent.trim() || 'Salin Email';
      let copyLabelTimer = null;

      // Sinkronkan tampilan email di panel kontak jika Fahrie mengubah js/data.js
      const contactChannels = document.querySelectorAll('.contact-channels .channel-value');
      contactChannels.forEach((node) => {
        if (node.textContent && node.textContent.includes('@')) {
          node.textContent = portfolioEmail;
        }
      });

      copyEmailBtn.addEventListener('click', () => {
        const emailToCopy = copyEmailBtn.dataset.email || portfolioEmail;

        const onCopied = () => {
          showToast(`Email disalin: ${emailToCopy}`);
          copyEmailBtn.textContent = 'Email Disalin!';
          if (copyLabelTimer) {
            window.clearTimeout(copyLabelTimer);
          }
          copyLabelTimer = window.setTimeout(() => {
            copyEmailBtn.textContent = defaultBtnLabel;
          }, 1800);
        };

        const onFallback = () => {
          const ok = copyTextFallback(emailToCopy);
          if (ok) {
            onCopied();
          } else {
            showToast(`Email: ${emailToCopy}`);
          }
        };

        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          navigator.clipboard
            .writeText(emailToCopy)
            .then(onCopied)
            .catch(onFallback);
        } else {
          onFallback();
        }
      });
    }

    // ------------------------------------------------------------------------
    // 13. Contact Form Validation & Mailto Builder (#contact-form)
    // ------------------------------------------------------------------------
    const contactForm = document.getElementById('contact-form');
    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const messageInput = document.getElementById('contact-message');
    const formStatus = document.getElementById('form-status');

    function getErrorElement(fieldName) {
      if (!contactForm) return null;
      return contactForm.querySelector(`.field-error[data-error-for="${fieldName}"]`);
    }

    function setFieldError(inputEl, fieldName, errorMessage) {
      const errorEl = getErrorElement(fieldName);
      const hasError = Boolean(errorMessage);
      if (errorEl) {
        errorEl.textContent = errorMessage || '';
      }
      if (inputEl) {
        inputEl.setAttribute('aria-invalid', String(hasError));
        inputEl.classList.toggle('is-invalid', hasError);
      }
    }

    function validateField(fieldName) {
      if (fieldName === 'name' && nameInput) {
        const value = nameInput.value.trim();
        if (value.length < 2) {
          setFieldError(nameInput, 'name', 'Nama wajib diisi (minimal 2 karakter).');
          return false;
        }
        setFieldError(nameInput, 'name', '');
        return true;
      }

      if (fieldName === 'email' && emailInput) {
        const value = emailInput.value.trim();
        if (!EMAIL_REGEX.test(value)) {
          setFieldError(emailInput, 'email', 'Masukkan alamat email yang valid.');
          return false;
        }
        setFieldError(emailInput, 'email', '');
        return true;
      }

      if (fieldName === 'message' && messageInput) {
        const value = messageInput.value.trim();
        if (value.length < 10) {
          setFieldError(
            messageInput,
            'message',
            'Pesan terlalu singkat (minimal 10 karakter).'
          );
          return false;
        }
        setFieldError(messageInput, 'message', '');
        return true;
      }

      return true;
    }

    if (contactForm) {
      [
        { el: nameInput, key: 'name' },
        { el: emailInput, key: 'email' },
        { el: messageInput, key: 'message' },
      ].forEach(({ el, key }) => {
        if (!el) return;
        el.addEventListener('input', () => {
          if (el.getAttribute('aria-invalid') === 'true') {
            validateField(key);
          }
        });
      });

      contactForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const isNameValid = validateField('name');
        const isEmailValid = validateField('email');
        const isMessageValid = validateField('message');

        if (!isNameValid || !isEmailValid || !isMessageValid) {
          if (formStatus) {
            formStatus.classList.remove('is-success');
            formStatus.classList.add('is-error');
            formStatus.textContent =
              'Mohon lengkapi seluruh kolom yang ditandai sebelum mengirim pesan.';
          }

          if (!isNameValid && nameInput) {
            nameInput.focus();
          } else if (!isEmailValid && emailInput) {
            emailInput.focus();
          } else if (!isMessageValid && messageInput) {
            messageInput.focus();
          }
          return;
        }

        const senderName = nameInput ? nameInput.value.trim() : '';
        const senderEmail = emailInput ? emailInput.value.trim() : '';
        const senderMessage = messageInput ? messageInput.value.trim() : '';

        const subject = encodeURIComponent(`Halo Fahrie — Pesan dari ${senderName}`);
        const body = encodeURIComponent(
          `Halo Fahrie,\n\nNama: ${senderName}\nEmail: ${senderEmail}\n\nPesan:\n${senderMessage}\n`
        );
        const mailtoHref = `mailto:${portfolioEmail}?subject=${subject}&body=${body}`;

        contactForm.reset();
        setFieldError(nameInput, 'name', '');
        setFieldError(emailInput, 'email', '');
        setFieldError(messageInput, 'message', '');

        if (formStatus) {
          formStatus.classList.remove('is-error');
          formStatus.classList.add('is-success');
          formStatus.textContent = '';

          const confirmText = document.createTextNode(
            `Terima kasih, ${senderName}! Draf pesan siap dikirim — `
          );
          const mailLink = document.createElement('a');
          mailLink.className = 'inline-link';
          mailLink.href = mailtoHref;
          mailLink.textContent = `buka aplikasi email (${portfolioEmail})`;

          formStatus.appendChild(confirmText);
          formStatus.appendChild(mailLink);
        }

        showToast('Draf pesan berhasil disiapkan!');
      });
    }

    // ------------------------------------------------------------------------
    // 14. Observe seluruh elemen [data-reveal] statis di dokumen
    // ------------------------------------------------------------------------
    observeReveals(document);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
