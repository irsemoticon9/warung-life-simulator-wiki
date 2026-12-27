(() => {
  const content = document.getElementById("guideContent");
  const sideNav = document.getElementById("sideNav");
  const toc = document.getElementById("toc");
  const searchInput = document.getElementById("searchInput");
if (searchInput) searchInput.setAttribute("aria-label", "Cari di panduan");
  const searchResults = document.getElementById("searchResults");
const topActions = document.querySelector(".top-actions");
if (searchInput && searchResults && topActions) {
  const wrapCari = document.createElement("div");
  wrapCari.className = "top-search";
  topActions.prepend(wrapCari);
  wrapCari.appendChild(searchInput.closest(".search-box") || searchInput);
  wrapCari.appendChild(searchResults);
}
const sideNavTop = document.querySelector(".side-nav");
if (sideNavTop) { sideNavTop.tabIndex = 0; sideNavTop.setAttribute("aria-label", "Navigasi panduan"); }
if (sideNavTop) {
  let dragX = 0, dragL = 0, dragging = false;
  sideNavTop.addEventListener("pointerdown", (e) => { if (e.pointerType === "mouse") { dragging = true; dragX = e.clientX; dragL = sideNavTop.scrollLeft; } });
  sideNavTop.addEventListener("pointermove", (e) => { if (dragging) sideNavTop.scrollLeft = dragL - (e.clientX - dragX); });
  window.addEventListener("pointerup", () => { dragging = false; });
}
  const crumb = document.getElementById("crumbCurrent");
  const sidebar = document.getElementById("sidebar");
  const backdrop = document.getElementById("backdrop");
  const menuBtn = document.getElementById("menuBtn");
  const themeBtn = document.getElementById("themeToggle");
  const themeIcon = themeBtn ? themeBtn.querySelector(".theme-icon") : null;
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const THEME_KEY = "warungwiki-theme";
  const lightQuery = window.matchMedia("(prefers-color-scheme: light)");

  function storedTheme() {
    try { const v = localStorage.getItem(THEME_KEY); return v === "light" || v === "dark" ? v : null; }
    catch (_) { return null; }
  }
  function systemTheme() { return lightQuery.matches ? "light" : "dark"; }
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    if (themeBtn) {
      themeBtn.setAttribute("aria-pressed", String(theme === "light"));
      themeBtn.setAttribute("aria-label", theme === "light" ? "Ganti ke tema gelap" : "Ganti ke tema terang");
      if (themeIcon) themeIcon.textContent = theme === "light" ? "☾" : "☀";
    }
    if (themeMeta) themeMeta.setAttribute("content", getComputedStyle(document.documentElement).getPropertyValue("--bg").trim());
  }
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = (document.documentElement.getAttribute("data-theme") || systemTheme()) === "light" ? "dark" : "light";
      try { localStorage.setItem(THEME_KEY, next); } catch (_) {}
      applyTheme(next);
    });
    lightQuery.addEventListener("change", () => { if (!storedTheme()) applyTheme(systemTheme()); });
    applyTheme(storedTheme() || "light");
const versionPill = document.querySelector(".version-pill");
const brandEl = document.querySelector(".brand");
if (versionPill && brandEl) brandEl.after(versionPill);
const sidebarEl = document.querySelector(".sidebar");
if (sidebarEl && themeBtn && !document.querySelector(".header-actions")) {
  const headerActions = document.createElement("div");
  headerActions.className = "header-actions";
  sidebarEl.appendChild(headerActions);
  headerActions.appendChild(themeBtn);
}
  }

  const slugify = (text) => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\w\s-]/g, "").trim().replace(/\s+/g, "-");
  const plain = (el) => (el.textContent || "").replace(/\s+/g, " ").trim();

  const PAGE_FILES = {
    "beranda": "index.html",
    "daftar-npc-pelanggan": "daftar-npc-pelanggan.html",
    "quest-level": "quest-level.html",
    "cerita-utama": "cerita-utama.html",
    "epilog": "epilog.html",
    "quest-warga": "quest-warga.html",
    "daftar-kejadian-acak": "daftar-kejadian-acak.html",
    "karakter-kasbon": "karakter-kasbon.html",
    "daftar-harga": "daftar-harga.html",
    "daftar-upgrade": "daftar-upgrade.html",
    "panduan-mini-game": "panduan-mini-game.html",
    "kalender": "kalender.html",
    "tips-trik": "tips-trik.html",
    "papan-peringkat": "leaderboard.html",
    "fitur-1-4": "fitur-1-4.html",
    "lemari-baju": "lemari-baju.html",
    "change-log": "change-log.html"
  };
  const PAGE_TITLES = {
    "beranda": "Warung Life Simulator Wiki: Panduan v2.0",
    "daftar-npc-pelanggan": "Warung Life Simulator Wiki: Daftar NPC & Pelanggan v2.0",
    "quest-level": "Warung Life Simulator Wiki: Quest Level v2.0",
    "cerita-utama": "Warung Life Simulator Wiki: Cerita Utama v2.0",
    "epilog": "Warung Life Simulator Wiki: Epilog v2.0",
    "quest-warga": "Warung Life Simulator Wiki: Quest Warga v2.0",
    "daftar-kejadian-acak": "Warung Life Simulator Wiki: Daftar Kejadian Acak v2.0",
    "karakter-kasbon": "Warung Life Simulator Wiki: Karakter Kasbon (Hutang) v2.0",
    "daftar-harga": "Warung Life Simulator Wiki: Daftar Harga v2.0",
    "daftar-upgrade": "Warung Life Simulator Wiki: Daftar Upgrade v2.0",
    "panduan-mini-game": "Warung Life Simulator Wiki: Panduan Mini-Game v2.0",
    "kalender": "Warung Life Simulator Wiki: Kalender v2.0",
    "tips-trik": "Warung Life Simulator Wiki: Tips & Trik v2.0",
    "papan-peringkat": "Warung Life Simulator Wiki: Papan Peringkat v2.0",
    "fitur-1-4": "Warung Life Simulator Wiki: Fitur Baru v2.0",
    "lemari-baju": "Warung Life Simulator Wiki: Lemari Baju dan Kostum v2.0",
    "change-log": "Warung Life Simulator Wiki: Change Log v2.0"
  };
  const PAGE_LABELS = {
    "beranda": "Beranda",
    "daftar-npc-pelanggan": "Daftar NPC & Pelanggan",
    "quest-level": "Quest Level",
    "cerita-utama": "Cerita Utama",
    "epilog": "Epilog: Tiga Tahun Kemudian",
    "quest-warga": "Quest Warga",
    "daftar-kejadian-acak": "Daftar Kejadian Acak",
    "karakter-kasbon": "Karakter Kasbon (Hutang)",
    "daftar-harga": "Daftar Harga",
    "daftar-upgrade": "Daftar Upgrade",
    "panduan-mini-game": "Panduan Mini-Game",
    "kalender": "Kalender",
    "lemari-baju": "Lemari Baju & Kostum",
    "tips-trik": "Tips & Trik",
    "papan-peringkat": "Papan Peringkat",
    "fitur-1-4": "Fitur Baru v2.0",
    "change-log": "Change Log"
  };
  const PAGE_MATCH = {
    "beranda": (h) => /^Isi$/i.test(plain(h)),
    "daftar-npc-pelanggan": (h) => /^1\.\s*Daftar NPC/i.test(plain(h)),
    "quest-level": (h) => /^2\.\s*Quest Level/i.test(plain(h)),
    "cerita-utama": (h) => /^3\.\s*Cerita Utama/i.test(plain(h)),
    "epilog": (h) => /^4\.\s*Epilog/i.test(plain(h)),
    "quest-warga": (h) => /^5\.\s*Quest Warga/i.test(plain(h)),
    "daftar-kejadian-acak": (h) => /^6\.\s*Daftar Kejadian/i.test(plain(h)),
    "karakter-kasbon": (h) => /^7\.\s*Karakter Kasbon/i.test(plain(h)),
    "daftar-harga": (h) => /^8\.\s*Daftar Harga/i.test(plain(h)),
    "daftar-upgrade": (h) => /^9\.\s*Daftar Upgrade/i.test(plain(h)),
    "panduan-mini-game": (h) => /^10\.\s*Panduan Mini/i.test(plain(h)),
    "kalender": (h) => /^11\.\s*Kalender/i.test(plain(h)),
    "tips-trik": (h) => /^12\.\s*Tips/i.test(plain(h)),
    "papan-peringkat": (h) => /^13\.\s*Papan Peringkat/i.test(plain(h)),
    "fitur-1-4": (h) => /^17\.\s*(Rincian\s+)?Fitur Baru v2/i.test(plain(h)),
    "lemari-baju": (h) => /^15\.\s*Lemari Baju/i.test(plain(h)),
    "change-log": (h) => /^16\.\s*Change Log/i.test(plain(h))
  };
  const SLUG_TO_PAGE = {
    "isi": "index.html",
    "1-daftar-npc-pelanggan": "daftar-npc-pelanggan.html",
    "2-quest-level": "quest-level.html",
    "3-cerita-utama": "cerita-utama.html",
    "4-epilog": "epilog.html",
    "4-quest-warga": "quest-warga.html",
    "5-quest-warga": "quest-warga.html",
    "5-daftar-kejadian-acak": "daftar-kejadian-acak.html",
    "6-daftar-kejadian-acak": "daftar-kejadian-acak.html",
    "7-karakter-kasbon": "karakter-kasbon.html",
    "7-karakter-kasbon-hutang": "karakter-kasbon.html",
    "8-daftar-harga": "daftar-harga.html",
    "9-daftar-upgrade": "daftar-upgrade.html",
    "10-panduan-mini-game": "panduan-mini-game.html",
    "11-kalender": "kalender.html",
    "12-tips-trik": "tips-trik.html",
    "13-papan-peringkat": "leaderboard.html",
    "13-papan-peringkat-supporter-badge": "leaderboard.html",
    "13-papan-peringkat--supporter-badge": "leaderboard.html",
        "17-rincian-fitur-baru-v20": "fitur-1-4.html",
    "17-rincian-fitur-baru-v2-0": "fitur-1-4.html",
    "17-fitur-baru-v20": "fitur-1-4.html",
    "17-fitur-baru-v2-0": "fitur-1-4.html",
        "17-fitur-baru": "fitur-1-4.html",
    "15-lemari-baju-kostum": "lemari-baju.html",
    "15-lemari-baju": "lemari-baju.html",
    "16-change-log": "change-log.html",
    "15-change-log": "change-log.html",
    "14-change-log": "change-log.html",
    "6-daftar-harga": "daftar-harga.html",
    "7-daftar-harga": "daftar-harga.html",
    "7-daftar-upgrade": "daftar-upgrade.html",
    "8-daftar-upgrade": "daftar-upgrade.html",
    "8-panduan-mini-game": "panduan-mini-game.html",
    "9-panduan-mini-game": "panduan-mini-game.html",
    "9-kalender": "kalender.html",
    "10-kalender": "kalender.html",
    "10-tips-trik": "tips-trik.html",
    "11-tips-trik": "tips-trik.html",
    "11-papan-peringkat": "leaderboard.html",
    "12-papan-peringkat": "leaderboard.html",
    "12-papan-peringkat--supporter-badge": "leaderboard.html",
    "12-change-log": "change-log.html",
    "13-change-log": "change-log.html"
  };
  const currentPageKey = () => {
    if (window.GUIDE_PAGE) return window.GUIDE_PAGE;
    const name = (location.pathname.split("/").pop() || "index.html").toLowerCase().split("?")[0];
    for (const key in PAGE_FILES) if (PAGE_FILES[key] === name) return key;
    return "beranda";
  };
  const pageFile = (key) => PAGE_FILES[key] || "index.html";

  function runPageTransition(update) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      update();
      return;
    }
    if (document.startViewTransition) {
      document.startViewTransition(() => update());
      return;
    }
    const el = document.getElementById("guideContent");
    if (!el) {
      update();
      return;
    }
    el.classList.add("is-switching");
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        update();
        el.classList.remove("is-switching");
      });
    });
  }

  function scrollBehavior() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
  }

  function navigateToPage(key, hash, push = true) {
    window.GUIDE_PAGE = key;
    if (push) {
      history.pushState({ page: key }, "", pageFile(key) + (hash ? "#" + hash : ""));
    }
    document.title = PAGE_TITLES[key] || document.title;
    runPageTransition(() => {
      showOnlyCurrentSection();
      buildNavigation();
      updateCrumb();
      if (sidebar) sidebar.classList.remove("open");
      if (backdrop) backdrop.classList.remove("show");
      if (searchResults) {
        searchResults.hidden = true;
        searchResults.innerHTML = "";
      }
      if (searchInput) searchInput.value = "";
      if (hash) revealTarget(hash);
      else window.scrollTo({ top: 0, behavior: scrollBehavior() });
    });
  }

  function setupSoftNavigation() {
    document.addEventListener("click", (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest("a[href]");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const href = a.getAttribute("href") || "";
      if (href.startsWith("#")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname.endsWith("/data/guide.md")) return;
      const file = url.pathname.split("/").pop() || "index.html";
      const key = Object.keys(PAGE_FILES).find((k) => PAGE_FILES[k] === file);
      if (!key) return;
      e.preventDefault();
      navigateToPage(key, url.hash.slice(1), true);
    });
    window.addEventListener("popstate", () => {
      const file = location.pathname.split("/").pop() || "index.html";
      const key = Object.keys(PAGE_FILES).find((k) => PAGE_FILES[k] === file) || "beranda";
      navigateToPage(key, location.hash.slice(1), false);
    });
  }

  const sectionPageOf = (el) => {
    const h2 = (el && el.tagName === "H2") ? el : (el ? el.previousElementSibling : null);
    let node = el;
    while (node && node.tagName !== "H2") node = node.previousElementSibling;
    if (!node) {
      node = el && el.parentElement ? el.parentElement.previousElementSibling : null;
      while (node && node.tagName !== "H2") node = node && node.previousElementSibling;
    }
    for (const key in PAGE_MATCH) if (node && PAGE_MATCH[key](node)) return pageFile(key);
    return pageFile(currentPageKey());
  };

  function escapeHtml(s) { return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }

  let searchIndex = [];

  async function init() {
    try {
      const response = await fetch("data/guide.md", { cache: "no-store" });
      if (!response.ok) throw new Error("HTTP " + response.status);
      const markdown = await response.text();
      if (!window.marked) throw new Error("Library Markdown tidak berhasil dimuat. Periksa koneksi internet lalu muat ulang.");
      marked.setOptions({ gfm: true, breaks: false });
      const raw = marked.parse(markdown);
      const doc = new DOMParser().parseFromString(raw, "text/html");
      content.innerHTML = doc.body.innerHTML;
      formatOutcomeColumns();
      formatDialogues();
      formatPlaceholders();
      formatQuestAccordions();
      formatPlayerTipsAccordions();
      formatChangelogAccordions();
      buildNavigation();
      bindAnchors();
      buildSearchIndex();
      watchHeadings();
      rewriteSectionLinks();
      showOnlyCurrentSection();
      setupSearch();
      setupMobileNav();
      setupSoftNavigation();
      updateCrumb();
      initPapanWidget();
      goToHash();
    } catch (e) {
      console.error(e); content.innerHTML = `<p>Panduan gagal dimuat. Periksa koneksi internet, lalu muat ulang halaman.</p>`;
    }
  }

  function formatOutcomeColumns() {
    const hasilOf = (el) => {
      if (!el || el.tagName !== "P") return null;
      const st = el.querySelector("strong");
      if (!st) return null;
      const m = (st.textContent || "").trim().match(/^HASIL\s*-\s*(.+?)\s*:?$/i);
      return m ? m[1].trim() : null;
    };
    const sapaanOf = (el) =>
      !!el && el.tagName === "P" && /Sapaan warga setelah cerita selesai/i.test(el.textContent || "");
    const isStop = (el) => !el || ["H2", "H3", "H4", "HR"].includes(el.tagName);
    const POS = ["BANTU", "JUJUR", "MAAFKAN", "KERJA", "SETUJU", "TOLONG"];
    const NEG = ["TOLAK", "MENOLAK", "BELUM BISA", "TETAP BELUM BISA", "AMBIL UANG", "MINTA IMBALAN", "MARAH", "MENGELAK"];
    const kindOf = (name) => {
      const up = name.toUpperCase();
      if (POS.some((p) => up.startsWith(p))) return "accept";
      if (NEG.some((p) => up.startsWith(p))) return "reject";
      return "alt";
    };
    const norm = (s) => s.toLowerCase().replace(/[^a-z0-9 ]/g, "").trim();
    const matchCard = (cabang, groups) => {
      const key = norm(cabang) === "menolak" ? "tolak" : norm(cabang);
      if (!key) return -1;
      return groups.findIndex((g) => {
        const n = norm(g.name.replace(/\([^)]*\)/g, ""));
        return n === key || n.startsWith(key) || key.startsWith(n);
      });
    };

    let guard = 0;
    while (guard++ < 200) {
      const start = [...content.querySelectorAll("p")].find(
        (el) => hasilOf(el) && !el.closest(".outcome-card")
      );
      if (!start) return;

      const groups = [];
      let cur = null;
      let n = start;
      while (n && !isStop(n) && !sapaanOf(n)) {
        const h = hasilOf(n);
        if (h) {
          cur = { label: n, name: h, content: [] };
          groups.push(cur);
        } else if (cur) {
          cur.content.push(n);
        }
        n = n.nextElementSibling;
      }

      const sapaanByCard = groups.map(() => []);
      const sapaanLeft = [];
      let sapaanLabel = null;
      let afterSapaan = null;
      if (sapaanOf(n)) {
        sapaanLabel = n;
        n = n.nextElementSibling;
        let target = -1;
        while (n && !isStop(n)) {
          const em = n.tagName === "P" ? n.querySelector("em") : null;
          const cm = em && (em.textContent || "").trim().match(/^Cabang\s+(.+?):$/i);
          if (cm) target = matchCard(cm[1], groups);
          else if (target >= 0) sapaanByCard[target].push(n);
          else sapaanLeft.push(n);
          n = n.nextElementSibling;
        }
        afterSapaan = n;
        if (!sapaanLeft.length) sapaanLabel.remove();
      }

      const grid = document.createElement("div");
      grid.className = "outcome-grid" + (groups.length === 1 ? " single" : "");
      grid.style.setProperty("--oc", String(groups.length >= 2 ? 2 : 1));
      groups.forEach((g, idx) => {
        const rawKind = kindOf(g.name);
        const kind = groups.length > 2 && rawKind !== "reject" ? "alt" : rawKind;
        const card = document.createElement("div");
        card.className = "outcome-card " + kind;
        if (groups.length > 2 && kind === "reject") card.style.gridColumn = "1 / -1";
        const label = document.createElement("p");
        label.className = "outcome-label";
        const icon = document.createElement("span");
        icon.setAttribute("aria-hidden", "true");
        icon.textContent = kind === "accept" ? "✓" : kind === "reject" ? "✗" : "•";
        const txt = document.createElement("span");
        txt.textContent = g.name;
        label.append(icon, txt);
        card.appendChild(label);
        g.content.forEach((el) => card.appendChild(el));
        if (sapaanByCard[idx].length) {
          const head = document.createElement("p");
          head.className = "outcome-sapaan-title";
          head.textContent = "Sapaan setelah cerita selesai";
          card.appendChild(head);
          sapaanByCard[idx].forEach((el) => card.appendChild(el));
        }
        grid.appendChild(card);
      });

      const parent = start.parentElement;
      if (!parent) return;
      parent.insertBefore(grid, start);
      groups.forEach((g) => g.label.remove());
      sapaanLeft.forEach((el) => {
        if (afterSapaan && afterSapaan.parentElement === parent) parent.insertBefore(el, afterSapaan);
        else parent.appendChild(el);
      });
    }
  }


  const DIALOGUE_CHARS = new Set(["Abah Karta","Agus","Bu Ida","Dimas","Haji Doni","Kang Asep","Kang Dadan","Kang Fadil","Kang Hasan","Mang Ujang","Mas Fariz","Mba Giska","Nenek Sumi","Neng Shinta","Pak Misran","Pak RT","Pak Rudi","Ucup","Warga","Arab","Bu Guru","Bu Ningsih","Bu RT","Bu Yati","Mas Fajar","Pak Darto","Pak Slamet","Nenek","Shinta"]);

  // Frasa yang menandakan sebuah "Nama:" adalah label bagian, bukan penutur dialog.
  const LABEL_WORDS = /(dialog|setelah|pertanyaan|pilihan|hasil|sapaan|balasan|barang|sewa|lembar|pop-up|catatan|syarat|target|batas|level|keperluan|tahap|reputasi|bonus|harga|modal|efek|interaksi|aksi|alur|kesimpulan|ringkasan)/i;

  function isSpeakerName(name, sayText, allowAnyName) {
    if (!sayText) return false;
    if (DIALOGUE_CHARS.has(name)) return true;
    if (!allowAnyName) return false;
    if (name.length > 22) return false;
    if (LABEL_WORDS.test(name)) return false;
    return true;
  }

  function formatDialogues() {
    // Satu paragraf markdown bisa memuat banyak baris dialog (tanpa baris kosong).
    // Pecah per penutur: setiap <strong>Nama:</strong> di awal baris jadi satu .dlg-line,
    // baris miring (*narasi*) jadi .dlg-note. Hasilnya satu baris = satu penutur.
    const h2s = [...content.querySelectorAll("h2")];
    const sectionOf = (node) => {
      let title = "";
      for (const h of h2s) {
        if (h.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_FOLLOWING) title = h.textContent.trim();
        else break;
      }
      return title;
    };

    const paragraphs = [...content.querySelectorAll("p, li")];
    paragraphs.forEach((p) => {
      if (!p.isConnected || p.closest(".dlg")) return;
      // Paragraf kutipan/tautan (mis. "Status data") bukan dialog; jangan ratakan tautannya.
      if (p.closest("blockquote") || p.querySelector("a")) return;

      const nameStrongs = [...p.querySelectorAll(":scope > strong")].filter((s) =>
        /^[^:]{1,80}:$/.test(s.textContent.trim())
      );
      if (!nameStrongs.length) return;

      const inStory = /^[34]\./.test(sectionOf(p));

      // Butir daftar hanya diproses kalau memang dialog: penutur di awal butir.
      // Butir metadata (Keperluan, Target, Batas, dan sejenisnya) dibiarkan apa adanya.
      if (p.tagName === "LI") {
        if (nameStrongs[0] !== p.firstElementChild) return;
        const first = nameStrongs[0];
        const firstName = first.textContent.trim().replace(/:$/, "").trim();
        const firstSay = (first.nextSibling?.textContent || "").trim();
        if (!isSpeakerName(firstName, firstSay, inStory)) return;
        // Di daftar sapaan warga, dua penutur dipisah " / " dalam satu bullet.
        // Ganti pemisah itu jadi batas baris supaya tiap penutur dapat barisnya sendiri.
        [...p.childNodes].forEach((n) => {
          if (n.nodeType === 3) n.nodeValue = n.nodeValue.replace(/\s+\/\s+/g, "\n");
        });
      }

      const segments = [];
      let cur = null;
      const flush = () => {
        if (!cur) return;
        cur.text = (cur.text || "")
          .replace(/[\t\u00a0]+/g, " ")
          .replace(/\s*\n\s*/g, " ")
          .replace(/\s{2,}/g, " ")
          .trim();
        if (cur.name || cur.text) segments.push(cur);
        cur = null;
      };

      [...p.childNodes].forEach((node) => {
        if (node.nodeType === 3) {
          if (!cur) cur = { name: "", text: "", narration: false };
          cur.text += node.nodeValue;
          return;
        }
        if (node.nodeType !== 1) return;

        if (node.tagName === "STRONG") {
          const t = node.textContent.trim();
          const m = t.match(/^([^:]{1,80}):$/);
          if (m && (!cur || !cur.text.trim() || /\n\s*$/.test(cur.text))) {
            flush();
            cur = { name: m[1].trim(), text: "", narration: false };
            return;
          }
        }

        if (node.tagName === "EM") {
          const t = (node.textContent || "").trim();
          const atLineStart = !cur || !cur.text.trim() || /\n\s*$/.test(cur.text);
          if (t && atLineStart) {
            flush();
            cur = { name: "", text: t, narration: true };
            return;
          }
        }

        if (!cur) cur = { name: "", text: "", narration: false };
        cur.text += node.textContent || "";
      });
      flush();

      if (!segments.some((s) => s.name || s.narration)) return;

      const dlg = document.createElement("div");
      dlg.className = "dlg";

      segments.forEach((seg) => {
        if (seg.narration) {
          const note = document.createElement("p");
          note.className = "dlg-note";
          note.textContent = seg.text;
          dlg.appendChild(note);
          return;
        }
        if (!seg.name) {
          const note = document.createElement("p");
          note.className = "dlg-note";
          note.textContent = seg.text;
          dlg.appendChild(note);
          return;
        }
        if (isSpeakerName(seg.name, seg.text, inStory)) {
          const line = document.createElement("p");
          line.className = "dlg-line";
          const who = document.createElement("span");
          who.className = "dlg-who";
          who.textContent = seg.name;
          const say = document.createElement("span");
          say.className = "dlg-say";
          say.textContent = seg.text;
          line.appendChild(who);
          line.appendChild(say);
          dlg.appendChild(line);
        } else {
          const label = document.createElement("p");
          label.className = "dlg-label";
          const strong = document.createElement("strong");
          strong.textContent = seg.name + ":";
          label.appendChild(strong);
          if (seg.text) {
            const span = document.createElement("span");
            span.textContent = " " + seg.text;
            label.appendChild(span);
          }
          dlg.appendChild(label);
        }
      });

      if (p.tagName === "LI") {
        // Pertahankan <li> agar penanda daftar tetap tampil; isinya jadi blok dialog.
        p.textContent = "";
        p.classList.add("dlg-li");
        p.appendChild(dlg);
      } else {
        p.replaceWith(dlg);
      }
    });
  }

  // Angka/nominal di dokumen memakai placeholder seperti {target} atau {batas}.
  // Beri gaya token supaya tidak terbaca seperti salah tulis, tanpa mengubah teksnya.
  function formatPlaceholders() {
    const walker = document.createTreeWalker(content, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || node.nodeValue.indexOf("{") === -1) return NodeFilter.FILTER_REJECT;
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        if (parent.closest("code, pre, script, style, .dlg-who, .var-token")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    nodes.forEach((node) => {
      const text = node.nodeValue;
      const re = /\{([^{}\n]{1,30})\}/g;
      let m;
      let last = 0;
      let changed = false;
      const frag = document.createDocumentFragment();
      while ((m = re.exec(text))) {
        changed = true;
        frag.appendChild(document.createTextNode(text.slice(last, m.index)));
        const span = document.createElement("span");
        span.className = "var-token";
        span.textContent = "{" + m[1].trim() + "}";
        span.title = "Nilai mengikuti progres permainan";
        frag.appendChild(span);
        last = m.index + m[0].length;
      }
      if (!changed) return;
      frag.appendChild(document.createTextNode(text.slice(last)));
      node.parentNode.replaceChild(frag, node);
    });
  }

  function formatQuestAccordions() {
    // Wrap quest and bab sections in <details> elements
    const headings = [...content.querySelectorAll("h3")];
    headings.forEach((h) => {
      const text = plain(h);
      // Match: Bab X, quest sections (X.Y ID), and quest warga headings
      const isBab = /^Bab\s+\d+/i.test(text);
      const isQuest = /^4\.\d+\s/i.test(text);
      if (!isBab && !isQuest) return;
      // Wrap from this heading until the next h2 or h3
      const group = [];
      group.push(h);
      let n = h.nextElementSibling;
      while (n && n.tagName !== "H2" && n.tagName !== "H3") {
        group.push(n);
        n = n.nextElementSibling;
      }
      // Create details element
      const details = document.createElement("details");
      details.className = isBab ? "quest bab" : "quest";
      const summary = document.createElement("summary");
      summary.className = "quest-summary";
      const h3 = document.createElement("h3");
      h3.textContent = text;
      summary.appendChild(h3);
      details.appendChild(summary);
      const body = document.createElement("div");
      body.className = "quest-body";
      group.slice(1).forEach(el => body.appendChild(el));
      details.appendChild(body);
      // Replace heading with details
      const parent = h.parentElement;
      parent.insertBefore(details, h);
      h.remove();
    });
  }

  function formatPlayerTipsAccordions() {
    const headings = [...content.querySelectorAll("h3")];
    headings.forEach((h) => {
      const text = plain(h);
      const isPlayerTips = /^Tips dari Pemain Leaderboard/i.test(text);
      if (!isPlayerTips) return;

      // Collect all sibling nodes after this h3 until next h2/h3 or <hr> separator
      const group = [];
      let n = h.nextElementSibling;
      while (n && n.tagName !== "H2" && n.tagName !== "H3" && n.tagName !== "HR") {
        group.push(n);
        n = n.nextElementSibling;
      }
      if (group.length === 0) return;

      // Wrap in the same model as Cerita Utama (Bab X): heading inside summary
      const details = document.createElement("details");
      details.className = "quest player-tips";
      const summary = document.createElement("summary");
      summary.className = "quest-summary";
      const h3 = document.createElement("h3");
      h3.textContent = "Leaderboard #3";
      summary.appendChild(h3);
      details.appendChild(summary);
      const body = document.createElement("div");
      body.className = "quest-body";
      group.forEach(el => body.appendChild(el));
      details.appendChild(body);

      // Insert after the h3 (h3 stays visible as section title)
      const parent = h.parentElement;
      parent.insertBefore(details, h.nextElementSibling);
    });
  }

  function formatChangelogAccordions() {
    // Wrap each version (### v0.XX) in the Change Log section in a <details> element
    const h2s = [...content.querySelectorAll("h2")];
    const changelogH2 = h2s.find((h) => /^\d+\.\s*Change Log/i.test(plain(h)));
    if (!changelogH2) return;
    const h3s = [];
    let n = changelogH2.nextElementSibling;
    while (n && n.tagName !== "H2") {
      if (n.tagName === "H3") h3s.push(n);
      n = n.nextElementSibling;
    }
    const collectUntil = (start, stop) => {
      const out = [];
      let m = start.nextElementSibling;
      while (m && m !== stop && m.tagName !== "H2" && m.tagName !== "H3") {
        out.push(m);
        m = m.nextElementSibling;
      }
      return out;
    };
    let first = true;
    let intro = null;
    h3s.forEach((h) => {
      const text = plain(h);
      // "Ringkasan Fitur & Perubahan vX" intro merges into that version's accordion.
      if (/^Ringkasan\b/i.test(text)) { intro = h; return; }
      if (!/^v\d/i.test(text)) return;
      const bodyEls = intro ? collectUntil(intro, h) : [];
      bodyEls.push(...collectUntil(h, null));
      const details = document.createElement("details");
      details.className = "changelog-version";
      if (first) { details.open = true; first = false; }
      const summary = document.createElement("summary");
      summary.className = "changelog-summary";
      const h3 = document.createElement("h3");
      h3.textContent = text;
      summary.appendChild(h3);
      details.appendChild(summary);
      const body = document.createElement("div");
      body.className = "changelog-body";
      bodyEls.forEach(el => body.appendChild(el));
      details.appendChild(body);
      const parent = h.parentElement;
      parent.insertBefore(details, intro || h);
      if (intro) intro.remove();
      intro = null;
      h.remove();
    });
  }

  function buildNavigation() {
    const headings = [...content.querySelectorAll("h2")];
    headings.forEach((heading, index) => { heading.id = slugify(plain(heading)) || `section-${index}`; });
    const usedIds = new Set(headings.map((h) => h.id));
    content.querySelectorAll("h3, h4").forEach((h, index) => {
      let id = h.id || slugify(plain(h)) || `sub-${index}`;
      if (usedIds.has(id)) { let k = 2; while (usedIds.has(id + "-" + k)) k++; id = id + "-" + k; }
      usedIds.add(id);
      h.id = id;
    });
    const items = [
      { key: "beranda", icon: "", label: "Beranda" },
      { key: "daftar-npc-pelanggan", icon: "", label: "Daftar NPC & Pelanggan" },
      { key: "quest-level", icon: "", label: "Quest Level" },
      { key: "cerita-utama", icon: "", label: "Cerita Utama" },
      { key: "epilog", icon: "", label: "Epilog: Tiga Tahun Kemudian" },
      { key: "quest-warga", icon: "", label: "Quest Warga" },
      { key: "daftar-kejadian-acak", icon: "", label: "Daftar Kejadian Acak" },
      { key: "karakter-kasbon", icon: "", label: "Karakter Kasbon (Hutang)" },
      { key: "daftar-harga", icon: "", label: "Daftar Harga" },
      { key: "daftar-upgrade", icon: "", label: "Daftar Upgrade" },
      { key: "panduan-mini-game", icon: "", label: "Panduan Mini-Game" },
      { key: "kalender", icon: "", label: "Kalender" },
      { key: "lemari-baju", icon: "", label: "Lemari Baju & Kostum" },
      { key: "tips-trik", icon: "", label: "Tips & Trik" },
      { key: "papan-peringkat", icon: "", label: "Papan Peringkat" },
      { key: "fitur-1-4", icon: "", label: "Fitur Baru v2.0" },
      { key: "change-log", icon: "", label: "Change Log" }
    ];
    const byKey = Object.fromEntries(items.map((it) => [it.key, it]));
    const cur = currentPageKey();
    const groups = [
      { label: "Panduan", keys: ["beranda", "daftar-npc-pelanggan", "quest-level", "cerita-utama", "epilog", "panduan-mini-game"] },
      { label: "Cerita & Warga", keys: ["quest-warga", "daftar-kejadian-acak", "karakter-kasbon"] },
      { label: "Warung", keys: ["daftar-harga", "daftar-upgrade", "kalender"] },
      { label: "Ekstra", keys: ["lemari-baju", "tips-trik"] },
      { label: "Versi", keys: ["fitur-1-4", "change-log"] }
    ];
    const linkItem = (k) => `<a class="nav-link${k === cur ? " active" : ""}" href="${pageFile(k)}"><span></span>${escapeHtml(byKey[k].label)}</a>`;
    sideNav.innerHTML = groups.map((g) =>
      `<div class="nav-group${g.keys.includes(cur) ? " has-active" : ""}">` +
      `<button type="button" class="nav-btn" aria-expanded="false" aria-haspopup="true">${escapeHtml(g.label)}<span class="nav-caret" aria-hidden="true">▾</span></button>` +
      `<div class="nav-menu">${g.keys.map(linkItem).join("")}</div></div>`
    ).join("") + `<a class="nav-link nav-direct${cur === "papan-peringkat" ? " active" : ""}" href="${pageFile("papan-peringkat")}"><span></span>Papan Peringkat</a>`;
    sideNav.querySelectorAll(".nav-group").forEach((grp) => {
      const btn = grp.querySelector(".nav-btn");
      const hoverDesktop = () => window.matchMedia("(hover:hover) and (min-width:761px)").matches;
      grp.addEventListener("pointerenter", () => { if (hoverDesktop()) btn.setAttribute("aria-expanded", "true"); });
      grp.addEventListener("pointerleave", () => { if (hoverDesktop()) btn.setAttribute("aria-expanded", "false"); });
      btn.addEventListener("click", () => {
        if (hoverDesktop()) return;
        const open = grp.classList.contains("open");
        sideNav.querySelectorAll(".nav-group.open").forEach((g) => { g.classList.remove("open"); g.querySelector(".nav-btn").setAttribute("aria-expanded", "false"); });
        if (!open) { grp.classList.add("open"); btn.setAttribute("aria-expanded", "true"); }
      });
    });
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".nav-group")) sideNav.querySelectorAll(".nav-group.open").forEach((g) => { g.classList.remove("open"); g.querySelector(".nav-btn").setAttribute("aria-expanded", "false"); });
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") sideNav.querySelectorAll(".nav-group.open").forEach((g) => { g.classList.remove("open"); g.querySelector(".nav-btn").setAttribute("aria-expanded", "false"); });
    });

    const matchedH2 = headings.filter((h) => PAGE_MATCH[cur] && PAGE_MATCH[cur](h));
    const h3s = [];
    matchedH2.forEach((h2) => {
      let n = h2.nextElementSibling;
      while (n && n.tagName !== "H2") {
        if (n.tagName === "H3") h3s.push(n);
        // Accordion (quest/bab/changelog) menyembunyikan h3 di dalam <details>.
        else if (n.matches && n.matches("details:not(.player-tips)")) h3s.push(...n.querySelectorAll(":scope > summary > h3"));
        n = n.nextElementSibling;
      }
    });
    toc.innerHTML = h3s.length
      ? h3s.map((h) => `<a href="#${h.id}">${escapeHtml(plain(h))}</a>`).join("")
      : matchedH2.map((h) => `<a href="#${h.id}">${escapeHtml(plain(h))}</a>`).join("");
  }

  function buildSearchIndex() {
    const all = [...content.querySelectorAll("h2,h3,h4,p,li,tr,blockquote")];
    let currentH2 = null;
    searchIndex = all.map((el, index) => {
      if (el.tagName === "H2") currentH2 = el;
      if (!el.id) el.id = `entry-${index}`;
      return { id: el.id, text: plain(el), heading: currentH2 ? plain(currentH2) : "", tag: el.tagName, page: pageForH2(currentH2) };
    }).filter(item => item.text.length > 2);
  }

  function pageForH2(h2) {
    if (!h2) return pageFile(currentPageKey());
    for (const key in PAGE_MATCH) if (PAGE_MATCH[key](h2)) return pageFile(key);
    return SLUG_TO_PAGE[h2.id] || pageFile(currentPageKey());
  }

  function bindAnchors() {
    document.addEventListener("click", (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      const targetId = anchor.getAttribute("href").slice(1);
      const target = document.getElementById(targetId);
      if (target) {
        let parent = target.parentElement;
        while (parent) {
          if (parent.tagName === "DETAILS") parent.open = true;
          parent = parent.parentElement;
        }
        target.scrollIntoView({ behavior: scrollBehavior() });
      }
    });
  }

  function watchHeadings() {
    const headings = [...content.querySelectorAll("h2")];
    headings.forEach((h) => {
      h.addEventListener("click", () => {
        window.location.hash = h.id;
      });
    });
  }

  function rewriteSectionLinks() {
    const pageById = new Map();
    let file = null;
    [...content.children].forEach((el) => {
      if (el.tagName === "H2") {
        file = null;
        for (const key in PAGE_MATCH) if (PAGE_MATCH[key](el)) { file = pageFile(key); break; }
      }
      if (!file) return;
      if (el.id) pageById.set(el.id, file);
      el.querySelectorAll("[id]").forEach((x) => pageById.set(x.id, file));
    });
    content.querySelectorAll('a[href^="#"]').forEach((a) => {
      const slug = (a.getAttribute("href") || "").slice(1);
      if (!slug) return;
      if (SLUG_TO_PAGE[slug]) { a.setAttribute("href", SLUG_TO_PAGE[slug] + "#" + slug); return; }
      const page = pageById.get(slug);
      if (page && page !== pageFile(currentPageKey())) a.setAttribute("href", page + "#" + slug);
    });
    document.querySelectorAll(".quick-stats a[href^='#']").forEach((a) => {
      const slug = a.getAttribute("href").slice(1);
      if (SLUG_TO_PAGE[slug]) a.setAttribute("href", SLUG_TO_PAGE[slug]);
    });
  }

  function showOnlyCurrentSection() {
    const cur = currentPageKey();
    const isBeranda = cur === "beranda";
    const announce = document.querySelector(".announce");
    if (announce) announce.style.display = isBeranda ? "" : "none";
    // Beranda sudah punya h1 hero; halaman isi memakai nama halamannya sebagai h1.
    const guideH1 = content.querySelector("h1");
    const guideLead = guideH1 && guideH1.nextElementSibling && guideH1.nextElementSibling.tagName === "BLOCKQUOTE" ? guideH1.nextElementSibling : null;
    if (guideLead) guideLead.style.display = "none";
    if (guideH1) {
      guideH1.style.display = isBeranda ? "none" : "";
      if (!isBeranda) guideH1.textContent = PAGE_LABELS[cur] || guideH1.textContent;
    }
    const layout = document.querySelector(".content-layout");
    if (layout) layout.style.display = isBeranda ? "none" : "";
    const toolbar = document.querySelector(".content-toolbar");
    if (toolbar) toolbar.style.display = isBeranda ? "" : "none";
    const brand = document.querySelector(".brand");
    if (brand) brand.setAttribute("href", isBeranda ? "#top" : "index.html");
    const headings = [...content.querySelectorAll("h2")];
    const navGroups = document.querySelector(".nav-groups");
    if (cur === "beranda") {
      // On beranda, hide all guide sections (navigation via icon buttons)
      headings.forEach((h) => {
        const group = [h];
        let n = h.nextElementSibling;
        while (n && n.tagName !== "H2") { group.push(n); n = n.nextElementSibling; }
        group.forEach((el) => { el.style.display = "none"; });
      });
      // Hide the content layout's article but keep search working
      const hero = document.querySelector(".hero");
      const qs = document.querySelector(".quick-stats");
      if (hero) hero.style.display = "";
      if (qs) qs.style.display = "";
      if (navGroups) navGroups.style.display = "";
      return;
    }
    headings.forEach((h) => {
      const isCurrent = PAGE_MATCH[cur] ? PAGE_MATCH[cur](h) : false;
      const group = [h];
      let n = h.nextElementSibling;
      while (n && n.tagName !== "H2") { group.push(n); n = n.nextElementSibling; }
      group.forEach((el) => { el.style.display = isCurrent ? "" : "none"; });
    });
    const hero = document.querySelector(".hero");
    const qs = document.querySelector(".quick-stats");
    if (hero) hero.style.display = "none";
    if (qs) qs.style.display = "none";
    if (navGroups) navGroups.style.display = "none";
  }

  function revealTarget(id) {
    const target = document.getElementById(id);
    if (!target) return false;
    // Open any parent details
    let parent = target.parentElement;
    while (parent) {
      if (parent.tagName === "DETAILS") parent.open = true;
      parent = parent.parentElement;
    }
    target.scrollIntoView({ behavior: scrollBehavior(), block: "center" });
    return true;
  }

  function goToHash() {
    const hash = location.hash.slice(1);
    if (!hash) return;
    // Try to find the element
    setTimeout(() => {
      revealTarget(hash);
    }, 300);
  }

  function setupSearch() {
    if (!searchInput || !searchResults) return;
    searchInput.addEventListener("input", () => {
      const q = searchInput.value.trim().toLowerCase();
      if (q.length < 2) { searchResults.innerHTML = ""; searchResults.hidden = true; return; }
      const hits = searchIndex.filter(item => item.text.toLowerCase().includes(q));
      const TAG_LABELS = { H2: "Bagian", H3: "Subbagian", H4: "Subbagian", P: "Paragraf", LI: "Daftar", TR: "Tabel", BLOCKQUOTE: "Catatan" };
      const shown = hits.slice(0, 20);
      searchResults.hidden = false;
      searchResults.innerHTML = shown.length
        ? shown.map(hit => {
            const targetPage = hit.page || pageFile(currentPageKey());
            const href = (targetPage === pageFile(currentPageKey())) ? `#${hit.id}` : `${targetPage}#${hit.id}`;
            return `<a class="result-item" href="${href}"><b>${escapeHtml(hit.text.slice(0, 110))}${hit.text.length > 110 ? "…" : ""}</b><small>${TAG_LABELS[hit.tag] || "Teks"} · Klik untuk menuju bagian</small></a>`;
          }).join("")
          + (hits.length > shown.length ? `<div class="muted">Menampilkan 20 dari ${hits.length} hasil. Persempit kata kunci untuk melihat sisanya.</div>` : "")
        : `<div class="muted">Tidak ada hasil. Coba kata kunci lain.</div>`;
    });
    searchResults.addEventListener("click", (e) => {
      const a = e.target.closest("a.result-item");
      if (!a) return;
      const [file, hash] = (a.getAttribute("href") || "").split("#");
      if (file && file !== pageFile(currentPageKey())) return; // navigasi ke halaman lain
      e.preventDefault();
      if (hash) revealTarget(hash);
      searchResults.hidden = true;
    });
  }

  function setupMobileNav() {
    if (sidebar && menuBtn && menuBtn.parentElement !== sidebar) sidebar.appendChild(menuBtn);
    if (!menuBtn || !sidebar || !backdrop) return;
    menuBtn.addEventListener("click", () => {
      sidebar.classList.toggle("open");
      backdrop.classList.toggle("show");
    });
    backdrop.addEventListener("click", () => {
      sidebar.classList.remove("open");
      backdrop.classList.remove("show");
    });
  }

  function initPapanWidget() {
    const WIDGET = document.getElementById("papanWidget");
    if (!WIDGET) return;

    const API_BASE = "https://vfeihrxdwynivqcksxwl.supabase.co/rest/v1/rpc/";
    const API_KEY = "sb_publishable_bGjm_-NNAqleprvQoE3dLA_IVYxzKmr";

    const TABS = [
      { id: "semua", label: "Sepanjang Masa", note: "Kumulatif sejak warung pertama dibuka" },
      { id: "minggu", label: "Mingguan", note: "Mulai dari nol lagi saat periode minggu berganti" },
      { id: "bulan", label: "Bulanan", note: "Mulai dari nol lagi setiap tanggal 1" },
      { id: "adu", label: "Adu Laris", note: "Duel 1 menit. Juara Duel = menang +3, seri +1. Paling Laris = rata-rata omzet 3 duel terbaik minggu ini." }
    ];

    const BULAN = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];

    function fmtNum(n) { return (n||0).toLocaleString("id-ID"); }

    async function rpc(fungsi, isi) {
      const r = await fetch(API_BASE + fungsi, {
        method: "POST",
        headers: { "apikey": API_KEY, "Content-Type": "application/json" },
        body: JSON.stringify(isi)
      });
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    }

    // ambil_papan2 memberi kolom jempol; ambil_papan dipakai kalau server lama.
    function fetchData(jenis) {
      return rpc("ambil_papan2", { p_jenis: jenis, p_id: "", p_hp: "" })
        .catch(() => rpc("ambil_papan", { p_jenis: jenis, p_id: "" }));
    }

    // Dua daftar kode warung: pendukung (emas) dan Warga Peduli (platinum).
    function fetchBadges() {
      return rpc("ambil_warga_baik_hati", { p_id: "" }).then((d) => ({
        emas: new Set(Array.isArray(d.kode) ? d.kode.map(String) : []),
        platinum: new Set(Array.isArray(d.peduli) ? d.peduli.map(String) : [])
      }));
    }

    function bulanLabel(bulan) {
      const parts = String(bulan || "").split("-");
      if (parts.length !== 2) return bulan || "";
      return BULAN[parseInt(parts[1], 10) - 1] + " " + parts[0];
    }

    function badgeFor(kode, badge) {
      if (!badge || !kode) return null;
      const k = String(kode);
      if (badge.platinum.has(k)) return { kelas: "platinum", label: "★ Peduli", judul: "Warga Peduli (platinum)" };
      if (badge.emas.has(k)) return { kelas: "gold", label: "★ Pendukung", judul: "Pendukung Awal / Warga Baik Hati (emas)" };
      return null;
    }

    function buildTable(daftar, badge) {
      const thead = "<tr><th>#</th><th>Nama Warung</th><th>Pembeli</th><th>Bintang</th><th>Level</th><th>Jempol</th></tr>";
      const tbody = daftar.map((row, i) => {
        const rank = i + 1;
        const [name, total, kode, stars, level, , jempol] = row;
        const kelas = rank <= 3 ? ` class="rank-${rank}"` : "";
        const b = badgeFor(kode, badge);
        const nama = `<span class="papan-name${b ? " " + b.kelas : ""}">${escapeHtml(String(name || "—"))}</span>`;
        const chip = b ? ` <span class="badge-chip ${b.kelas}" title="${b.judul}">${b.label}</span>` : "";
        const suka = jempol == null ? "—" : fmtNum(jempol);
        return `<tr><td${kelas}>${rank}</td><td class="papan-cell-name">${nama}${chip}</td><td class="num">${fmtNum(total)}</td><td>${Number(stars) || 0} ★</td><td>${Number(level) || 0}</td><td class="num">${suka}</td></tr>`;
      }).join("");
      const legend = '<div class="papan-legend"><span class="papan-name gold">emas</span> = pendukung (★ Pendukung Awal / ★ Warga Baik Hati) · <span class="papan-name platinum">platinum</span> = ★ Warga Peduli</div>';
      return `<div class="leaderboard-table-wrap"><table class="leaderboard-table"><thead>${thead}</thead><tbody>${tbody}</tbody></table></div>${legend}`;
    }

    // Adu Laris: data publik papan.neopawstudio.com (adu13), diambil ulang tiap segarkan.
    const URL_ADU = "https://papan.neopawstudio.com/papan.json";
    const SUB_ADU = [["juara", "Juara Duel"], ["laris", "Paling Laris"]];
    let aduCache = null;
    let aduSub = "juara";

    function fetchAdu(fresh) {
      if (aduCache && !fresh) return Promise.resolve(aduCache);
      return fetch(URL_ADU, { cache: "no-store" })
        .then((r) => {
          if (!r.ok) throw new Error("HTTP " + r.status);
          return r.json();
        })
        .then((d) => {
          if (!d.adu13) throw new Error("data adu tidak tersedia");
          aduCache = d.adu13;
          return aduCache;
        });
    }

    function tanggalLabel(iso) {
      const p = String(iso || "").split("-");
      if (p.length !== 3) return iso || "—";
      return parseInt(p[2], 10) + " " + BULAN[parseInt(p[1], 10) - 1] + " " + p[0];
    }

    // Baris adu: [nama, nilai, kode, menang, kalah, seri, omzet, pembeli, level, foto].
    function buildAduTable(daftar, sub, badge) {
      const juara = sub === "juara";
      const thead = juara
        ? "<tr><th>#</th><th>Nama Warung</th><th>Poin</th><th>Menang</th><th>Kalah</th><th>Seri</th><th>Level</th></tr>"
        : "<tr><th>#</th><th>Nama Warung</th><th>Omzet Rata-rata</th><th>Menang</th><th>Kalah</th><th>Level</th></tr>";
      const tbody = daftar.map((row, i) => {
        const rank = i + 1;
        const [name, nilai, kode, menang, kalah, seri, omzet, , level] = row;
        const kelas = rank <= 3 ? ` class="rank-${rank}"` : "";
        const b = badgeFor(kode, badge);
        const nama = `<span class="papan-name${b ? " " + b.kelas : ""}">${escapeHtml(String(name || "—"))}</span>`;
        const chip = b ? ` <span class="badge-chip ${b.kelas}" title="${b.judul}">${b.label}</span>` : "";
        const kolom = juara
          ? `<td class="num">${fmtNum(nilai)}</td><td class="num">${fmtNum(menang)}</td><td class="num">${fmtNum(kalah)}</td><td class="num">${fmtNum(seri)}</td>`
          : `<td class="num">${fmtNum(omzet)}</td><td class="num">${fmtNum(menang)}</td><td class="num">${fmtNum(kalah)}</td>`;
        return `<tr><td${kelas}>${rank}</td><td class="papan-cell-name">${nama}${chip}</td>${kolom}<td>${Number(level) || 0}</td></tr>`;
      }).join("");
      return `<div class="leaderboard-table-wrap"><table class="leaderboard-table"><thead>${thead}</thead><tbody>${tbody}</tbody></table></div>`;
    }

    // Tabel panjang: tampilkan 10 baris, sisanya discroll di dalam kotak.
    function batasiBaris(wrap) {
      if (!wrap) return;
      const rows = [...wrap.querySelectorAll("tbody tr")];
      if (rows.length <= 10 || !wrap.querySelector("thead")) return;
      // Ukur jarak dari tepi atas kotak ke dasar baris ke-10, tanpa batas tinggi.
      wrap.style.maxHeight = "none";
      const kotak = wrap.getBoundingClientRect();
      const baris10 = rows[9].getBoundingClientRect();
      const butuh = Math.ceil(baris10.bottom - kotak.top + wrap.scrollTop) + 1;
      wrap.style.maxHeight = butuh + "px";
    }

    // Ukur ulang tiap kali tabel berubah tinggi (font, badge, atau layar berganti).
    let pengamatBaris = null;
    function siapkanBaris() {
      body.querySelectorAll(".leaderboard-table-wrap").forEach((w) => {
        batasiBaris(w);
        const tabel = w.querySelector("table");
        if (tabel && pengamatBaris) pengamatBaris.observe(tabel);
      });
      // Ukur sekali lagi sesudah layout tenang (font/gambar bisa mengubah tinggi baris).
      setTimeout(() => body.querySelectorAll(".leaderboard-table-wrap").forEach((w) => {
        w.style.maxHeight = "";
        batasiBaris(w);
      }), 400);
    }

    function tampilError(pesan, id) {
      body.innerHTML = `<div class="papan-error">Papan tidak bisa dimuat: ${escapeHtml(pesan)}.<br>Periksa koneksi internet, lalu <button class="papan-retry" type="button">muat ulang</button>.</div>`;
      body.querySelector(".papan-retry").addEventListener("click", () => loadTab(id, true));
    }

    const cache = {};
    let badgeCache = null;
    let current = "semua";

    function loadTab(id, fresh) {
      buttons.forEach((b) => {
        const on = b.dataset.tab === id;
        b.classList.toggle("active", on);
        b.setAttribute("aria-selected", on ? "true" : "false");
        b.tabIndex = on ? 0 : -1;
      });
      body.innerHTML = '<div class="papan-status muted"><div class="spinner"></div>Memuat papan…</div>';
      const badgeJob = (badgeCache && !fresh)
        ? Promise.resolve(badgeCache)
        : fetchBadges().then((b) => { badgeCache = b; return b; }).catch(() => null);

      if (id === "adu") {
        const job = fetchAdu(fresh).catch((e) => ({ error: e.message }));
        return Promise.all([job, badgeJob]).then(([data, badge]) => {
          if (current !== id) return;
          if (data.error) { tampilError(data.error, id); return; }
          const blok = data[aduSub] || {};
          const daftar = blok.daftar || [];
          const subBar = `<div class="papan-tabs papan-subtabs">` + SUB_ADU.map(([k, label]) =>
            `<button class="papan-tab${k === aduSub ? " active" : ""}" data-sub="${k}" type="button">${label}</button>`).join("") + `</div>`;
          const totalAdu = blok.jumlah_warung != null ? fmtNum(blok.jumlah_warung) : "";
          const status = `Top ${daftar.length} dari ${totalAdu} warung · minggu ${tanggalLabel(data.minggu)} · diperbarui ${data.jam || "—"}`;
          body.innerHTML = `<div class="papan-status muted">${status}</div>` + subBar +
            buildAduTable(daftar, aduSub, badge) +
            (daftar.length > 10 ? '<div class="papan-scroll-hint muted">Geser tabel untuk melihat peringkat berikutnya.</div>' : "");
          body.querySelectorAll("[data-sub]").forEach((b) => b.addEventListener("click", () => {
            aduSub = b.dataset.sub;
            loadTab("adu");
          }));
          siapkanBaris();
        });
      }

      const job = (fresh || !cache[id])
        ? fetchData(id).then((d) => { cache[id] = d; return d; })
            .catch((e) => { cache[id] = { error: e.message }; return cache[id]; })
        : Promise.resolve(cache[id]);
      return Promise.all([job, badgeJob]).then(([data, badge]) => {
        if (current !== id) return;
        if (data.error) { tampilError(data.error, id); return; }
        const totalWarung = data.jumlah_warung != null ? fmtNum(data.jumlah_warung) : "";
        const status = `Top 50 dari ${totalWarung} warung · ${bulanLabel(data.bulan)}`;
        body.innerHTML = `<div class="papan-status muted">${status}</div>` + buildTable(data.daftar || [], badge) +
          ((data.daftar || []).length > 10 ? '<div class="papan-scroll-hint muted">Geser tabel untuk melihat peringkat berikutnya.</div>' : "");
        siapkanBaris();
      });
    }

    WIDGET.innerHTML = `<div class="papan-head"><div class="papan-tabs" role="tablist" aria-label="Kategori papan peringkat">${TABS.map((t) => `<button class="papan-tab${t.id === current ? " active" : ""}" data-tab="${t.id}" role="tab" id="papan-tab-${t.id}" aria-selected="${t.id === current}" aria-controls="papanBody" tabindex="${t.id === current ? "0" : "-1"}" type="button">${t.label}</button>`).join("")}</div><button class="papan-refresh" id="papanRefresh" type="button" title="Ambil data papan terbaru">↻ Segarkan</button></div><div class="papan-note muted">${TABS.find((t) => t.id === current).note}</div><div class="papan-body" id="papanBody" role="tabpanel"></div>`;

    const buttons = [...WIDGET.querySelectorAll(".papan-tab")];
    const note = WIDGET.querySelector(".papan-note");
    const body = WIDGET.querySelector(".papan-body");
    const refreshBtn = WIDGET.querySelector("#papanRefresh");
    const tablist = WIDGET.querySelector('[role="tablist"]');
    if (tablist) tablist.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const i = buttons.indexOf(document.activeElement);
      if (i < 0) return;
      e.preventDefault();
      const next = buttons[(i + (e.key === "ArrowRight" ? 1 : -1) + buttons.length) % buttons.length];
      next.focus();
      next.click();
    });

    buttons.forEach((b) => b.addEventListener("click", () => {
      current = b.dataset.tab;
      note.textContent = TABS.find((t) => t.id === current).note;
      loadTab(current);
    }));

    refreshBtn.addEventListener("click", () => {
      if (refreshBtn.disabled) return;
      refreshBtn.disabled = true;
      refreshBtn.textContent = "Memuat…";
      loadTab(current, true).finally(() => {
        refreshBtn.disabled = false;
        refreshBtn.textContent = "↻ Segarkan";
      });
    });

    if (window.ResizeObserver) {
      pengamatBaris = new ResizeObserver(() => siapkanBaris());
    }

    function ukurUlang() {
      body.querySelectorAll(".leaderboard-table-wrap").forEach((w) => {
        w.style.maxHeight = "";
        batasiBaris(w);
      });
    }

    window.addEventListener("resize", ukurUlang);
    // Font web bisa datang sesudah render dan mengubah tinggi baris.
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(ukurUlang).catch(() => {});

    loadTab(current);
  }

  function updateCrumb() {
    if (!crumb) return;
    const cur = currentPageKey();
    crumb.textContent = PAGE_LABELS[cur] || cur;
  }

  function initInstallUI() {
    const SEEN_KEY = "warungwiki-install-seen";
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const shell = document.querySelector(".app-shell");
    let deferredPrompt = null;
    let dialog = null;
    let lastTrigger = null;

    function seen() {
      try { return localStorage.getItem("warungwiki-install-seen") === "1"; }
      catch (_) { return false; }
    }
    function markSeen() {
      try { localStorage.setItem("warungwiki-install-seen", "1"); } catch (_) {}
    }

    function onKeydown(e) {
      if (e.key === "Escape") closeDialog();
    }

    function closeDialog() {
      if (!dialog) return;
      markSeen();
      dialog.remove();
      dialog = null;
      if (shell) shell.inert = false;
      document.removeEventListener("keydown", onKeydown);
      if (lastTrigger && lastTrigger.isConnected) lastTrigger.focus();
      lastTrigger = null;
    }

    function dialogHtml() {
      if (isIOS) {
        return `
          <h2 id="installDialogTitle">Pasang wiki di iPhone</h2>
          <p>Buka panduan ini seperti aplikasi dari layar utama.</p>
          <ol class="install-steps">
            <li>Tekan tombol <strong>Share</strong> (kotak dengan panah ke atas).</li>
            <li>Pilih <strong>Add to Home Screen</strong>.</li>
            <li>Tekan <strong>Add</strong>.</li>
          </ol>
          <p class="install-hint">Setelah itu ikon wiki muncul di layar utama.</p>
          <div class="install-dialog-actions">
            <button class="install-dismiss" type="button">Nanti</button>
            <button class="install-primary" type="button">Mengerti</button>
          </div>`;
      }
      return `
        <h2 id="installDialogTitle">Pasang wiki ini?</h2>
        <p>Buka panduan seperti aplikasi dari layar utama, juga saat tanpa internet.</p>
        <p class="install-hint">Kalau tombol Pasang tidak merespons, buka menu browser (titik tiga) lalu pilih \u201cInstal aplikasi\u201d atau \u201cTambahkan ke Layar Utama\u201d.</p>
        <div class="install-dialog-actions">
          <button class="install-dismiss" type="button">Nanti</button>
          <button class="install-primary" type="button">Pasang</button>
        </div>`;
    }

    function openDialog(trigger) {
      if (dialog) return;
      lastTrigger = trigger || null;
      const overlay = document.createElement("div");
      overlay.className = "install-overlay";
      overlay.innerHTML = `<div class="install-dialog" role="dialog" aria-modal="true" aria-labelledby="installDialogTitle"><button class="install-close" type="button" aria-label="Tutup">×</button>${dialogHtml()}</div>`;
      const box = overlay.firstElementChild;
      document.body.appendChild(overlay);
      dialog = overlay;
      if (shell) shell.inert = true;

      overlay.addEventListener("click", (e) => { if (e.target === overlay) closeDialog(); });
      box.querySelector(".install-close").addEventListener("click", closeDialog);
      box.querySelector(".install-dismiss").addEventListener("click", closeDialog);
      box.querySelector(".install-primary").addEventListener("click", async () => {
        if (!isIOS && deferredPrompt) {
          try { await deferredPrompt.prompt(); } catch (_) {}
          deferredPrompt = null;
        }
        closeDialog();
      });
      document.addEventListener("keydown", onKeydown);
      const firstButton = box.querySelector("button");
      if (firstButton) firstButton.focus();
    }

    const actions = document.querySelector(".header-actions") || document.querySelector(".top-actions");
    if (!actions || (document.documentElement.isConnected === false)) return;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "install-button";
    button.id = "installButton";
    button.hidden = true;
    button.setAttribute("aria-label", isIOS ? "Unduh wiki — lihat cara pasang" : "Install wiki");
    button.innerHTML = `<span class="install-icon" aria-hidden="true">↓</span><span class="install-button-label">${isIOS ? "Unduh wiki" : "Install wiki"}</span>`;
    actions.appendChild(button);

    function showButton() {
      button.hidden = false;
      if (!seen()) {
        setTimeout(() => openDialog(button), 500);
      }
    }

    if (isIOS) {
      if (!window.navigator.standalone) showButton();
      button.addEventListener("click", () => openDialog(button));
    } else {
      if (!window.matchMedia("(display-mode: standalone)").matches) button.hidden = false;
      window.addEventListener("beforeinstallprompt", (e) => {
        e.preventDefault();
        deferredPrompt = e;
        showButton();
      });
      button.addEventListener("click", async () => {
        if (!deferredPrompt) { openDialog(button); return; }
        const promptEvent = deferredPrompt;
        deferredPrompt = null;
        try { await promptEvent.prompt(); } catch (_) {}
      });
      window.addEventListener("appinstalled", () => {
        deferredPrompt = null;
        button.hidden = true;
        markSeen();
        closeDialog();
      });
    }

    if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
  }

  initInstallUI();
  init();
})();

/* Kembang api Tahun Baru: aktif 24 Des - 3 Jan, atau paksa dengan ?kembangapi=1 */
(() => {
  const params = new URLSearchParams(location.search);
  const paksa = params.get("kembangapi");
  if (paksa === "0" || paksa === "mati" || paksa === "false") return;
  const sekarang = new Date();
  const musimTahunBaru = (sekarang.getMonth() === 11 && sekarang.getDate() >= 24) || (sekarang.getMonth() === 0 && sekarang.getDate() <= 3);
  if (!musimTahunBaru && paksa !== "1" && paksa !== "nyala") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const WARNA = ["#FFC61A", "#F26B1D", "#0F4DB5", "#FFF6E3", "#5EC8E6", "#FF7BAC"];
  const kanvas = document.createElement("canvas");
  kanvas.id = "kembangApiCanvas";
  kanvas.setAttribute("aria-hidden", "true");
  kanvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9998;";
  document.body.appendChild(kanvas);
  const ctx = kanvas.getContext("2d");

  const tombol = document.createElement("button");
  tombol.type = "button";
  tombol.id = "kembangApiToggle";
  tombol.textContent = "Kembang api: Nyala";
  tombol.setAttribute("aria-pressed", "true");
  tombol.style.cssText = "position:fixed;right:16px;bottom:16px;z-index:9999;padding:10px 14px;border-radius:999px;border:2px solid #FFC61A;background:#0A2A66;color:#FFF6E3;font:600 13px system-ui,sans-serif;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.35);";
  document.body.appendChild(tombol);

  let lebar = 0, tinggi = 0, aktif = true;
  const roket = [], partikel = [];
  function ukuran() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    lebar = window.innerWidth; tinggi = window.innerHeight;
    kanvas.width = lebar * dpr; kanvas.height = tinggi * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  ukuran();
  window.addEventListener("resize", ukuran);

  function ledak(x, y, warna) {
    const n = 55 + Math.floor(Math.random() * 35);
    for (let i = 0; i < n; i++) {
      const sudut = Math.random() * Math.PI * 2;
      const laju = (Math.random() * 0.75 + 0.25) * (3.6 + Math.random() * 4.2);
      partikel.push({ x, y, vx: Math.cos(sudut) * laju, vy: Math.sin(sudut) * laju, sisa: 1, lama: 65 + Math.random() * 50, warna: warna || WARNA[Math.floor(Math.random() * WARNA.length)], ukuran: 2.2 + Math.random() * 2.4, fase: Math.random() * 6.28 });
    }
  }
  function luncur(tx, ty) {
    if (partikel.length > 700) return;
    const x = tx != null ? tx : lebar * (0.12 + Math.random() * 0.76);
    const y = ty != null ? ty : tinggi * (0.14 + Math.random() * 0.32);
    roket.push({ x, y: tinggi + 8, tx: x, ty: y, warna: WARNA[Math.floor(Math.random() * WARNA.length)] });
  }

  let terakhir = 0, jadwalBerikutnya = 0;
  function gambar(waktu) {
    requestAnimationFrame(gambar);
    const dt = Math.min((waktu - terakhir) / 16.7 || 1, 3);
    terakhir = waktu;
    ctx.clearRect(0, 0, lebar, tinggi);
    if (!aktif || document.hidden) return;
    if (waktu > jadwalBerikutnya) {
      luncur();
      jadwalBerikutnya = waktu + 1100 + Math.random() * 1600;
    }
    for (let i = roket.length - 1; i >= 0; i--) {
      const r = roket[i];
      const dx = r.tx - r.x, dy = r.ty - r.y, jarak = Math.hypot(dx, dy) || 1;
      const langkah = 9 * dt;
      r.x += (dx / jarak) * langkah; r.y += (dy / jarak) * langkah;
      ctx.beginPath(); ctx.arc(r.x, r.y, 2.6, 0, 6.29); ctx.fillStyle = r.warna; ctx.fill();
      ctx.beginPath(); ctx.arc(r.x, r.y + 7, 1.5, 0, 6.29); ctx.fillStyle = "rgba(255,198,26,.75)"; ctx.fill();
      if (jarak <= langkah + 2) { roket.splice(i, 1); ledak(r.x, r.y, r.warna); }
    }
    for (let i = partikel.length - 1; i >= 0; i--) {
      const p = partikel[i];
      p.sisa -= dt / p.lama;
      if (p.sisa <= 0) { partikel.splice(i, 1); continue; }
      p.vy += 0.045 * dt; p.vx *= 0.985; p.vy *= 0.985;
      p.x += p.vx * dt; p.y += p.vy * dt;
      const berkelip = 0.75 + 0.25 * Math.sin(waktu / 90 + p.fase);
      ctx.globalAlpha = Math.max(p.sisa, 0) * berkelip;
      ctx.shadowBlur = 7; ctx.shadowColor = p.warna;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.ukuran, 0, 6.29); ctx.fillStyle = p.warna; ctx.fill();
      ctx.shadowBlur = 0;
    }
    ctx.globalAlpha = 1;
  }
  requestAnimationFrame(gambar);
  luncur(); setTimeout(() => luncur(), 450); setTimeout(() => luncur(), 950);

  window.addEventListener("pointerdown", (e) => {
    if (!aktif || e.target === tombol) return;
    ledak(e.clientX, e.clientY);
  }, { passive: true });

  tombol.addEventListener("click", () => {
    aktif = !aktif;
    tombol.textContent = aktif ? "Kembang api: Nyala" : "Kembang api: Mati";
    tombol.setAttribute("aria-pressed", String(aktif));
    if (!aktif) { roket.length = 0; partikel.length = 0; ctx.clearRect(0, 0, lebar, tinggi); }
    else { jadwalBerikutnya = 0; }
  });
})();