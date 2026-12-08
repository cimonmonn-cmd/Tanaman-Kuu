(function () {
  let currentCategory = "all";
  let searchQuery = "";
  let filteredDocs = [...GARDEN_DOCS];
  let activeDocIndex = 0;

  const docListEl = document.getElementById("docList");
  const searchInput = document.getElementById("searchInput");
  const clearSearchBtn = document.getElementById("clearSearch");
  const searchStatusEl = document.getElementById("searchStatus");
  const categoryPills = document.getElementById("categoryPills");
  const themeSelect = document.getElementById("themeSelect");
  const fontSelect = document.getElementById("fontSelect");

  const viewMateri = document.getElementById("viewMateri");
  const viewTools = document.getElementById("viewTools");
  const mainTabs = document.querySelectorAll(".main-tab");

  const readerModal = document.getElementById("readerModal");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const closeModalBtn = document.getElementById("closeModal");
  const modalCategoryEl = document.getElementById("modalCategory");
  const modalBodyEl = document.getElementById("modalBody");
  const prevDocBtn = document.getElementById("prevDocBtn");
  const nextDocBtn = document.getElementById("nextDocBtn");

  const potSelect = document.getElementById("potSelect");
  const calcOutput = document.getElementById("calcOutput");
  const eggYearSelect = document.getElementById("eggYearSelect");
  const eggMonthSelect = document.getElementById("eggMonthSelect");
  const eggScheduleOutput = document.getElementById("eggScheduleOutput");
  const symptomSelect = document.getElementById("symptomSelect");
  const symptomOutput = document.getElementById("symptomOutput");
  const monthSelect = document.getElementById("monthSelect");
  const sunOutput = document.getElementById("sunOutput");

  // 6 Themes: light, dark, green, lightblue, red, purple
  const VALID_THEMES = ["light", "dark", "green", "lightblue", "red", "purple"];

  function applyTheme(themeId) {
    const chosen = VALID_THEMES.includes(themeId) ? themeId : "light";
    VALID_THEMES.forEach((t) => document.body.classList.remove(`theme-${t}`));
    if (chosen !== "light") {
      document.body.classList.add(`theme-${chosen}`);
    }
    themeSelect.value = chosen;
    localStorage.setItem("kebun_theme_v3", chosen);
  }

  const savedTheme = localStorage.getItem("kebun_theme_v3") || "light";
  applyTheme(savedTheme);

  themeSelect.addEventListener("change", (e) => {
    applyTheme(e.target.value);
  });

  // 2 Font modes: normal, cursive (tegak bersambung)
  function applyFont(fontMode) {
    const chosen = fontMode === "cursive" ? "cursive" : "normal";
    document.body.classList.toggle("font-cursive", chosen === "cursive");
    fontSelect.value = chosen;
    localStorage.setItem("kebun_font_v3", chosen);
  }

  const savedFont = localStorage.getItem("kebun_font_v3") || "normal";
  applyFont(savedFont);

  fontSelect.addEventListener("change", (e) => {
    applyFont(e.target.value);
  });

  // Main Tabs
  mainTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      mainTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      const target = tab.dataset.view;
      if (target === "materi") {
        viewMateri.classList.remove("hidden");
        viewTools.classList.add("hidden");
      } else {
        viewMateri.classList.add("hidden");
        viewTools.classList.remove("hidden");
      }
    });
  });

  // Category filter
  categoryPills.addEventListener("click", (e) => {
    const btn = e.target.closest(".pill");
    if (!btn) return;
    document.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    currentCategory = btn.dataset.cat;
    renderDocList();
  });

  // Search input
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value.trim();
    clearSearchBtn.classList.toggle("hidden", searchQuery.length === 0);

    if (searchQuery.length > 0 && viewMateri.classList.contains("hidden")) {
      mainTabs[0].click();
    }
    renderDocList();
  });

  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    searchQuery = "";
    clearSearchBtn.classList.add("hidden");
    renderDocList();
    searchInput.focus();
  });

  function stripHtml(html) {
    const div = document.createElement("div");
    div.innerHTML = html;
    return div.textContent || div.innerText || "";
  }

  function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function highlightText(htmlText, query) {
    if (!query) return htmlText;
    const regex = new RegExp(`(${escapeRegex(query)})`, "gi");
    return htmlText.replace(/(<[^>]+>)|([^<]+)/g, (match, tag, text) => {
      if (tag) return tag;
      return text.replace(regex, "<mark>$1</mark>");
    });
  }

  function getDocPlainText(doc) {
    let parts = [doc.title, doc.sourceFile, doc.summary, doc.tags.join(" ")];
    doc.sections.forEach((sec) => {
      parts.push(sec.heading);
      if (sec.type === "list" || sec.type === "steps") {
        sec.items.forEach((it) => parts.push(stripHtml(it)));
      } else if (sec.type === "table") {
        parts.push(sec.headers.join(" "));
        sec.rows.forEach((r) => r.forEach((cell) => parts.push(stripHtml(cell))));
      }
    });
    return parts.join(" • ");
  }

  function findMatchSnippet(doc, query) {
    if (!query) return "";
    const qLower = query.toLowerCase();
    const lines = [];
    doc.sections.forEach((sec) => {
      if (sec.type === "list" || sec.type === "steps") {
        sec.items.forEach((it) => lines.push(stripHtml(it)));
      } else if (sec.type === "table") {
        sec.rows.forEach((r) => lines.push(r.map(stripHtml).join(" — ")));
      }
    });
    const matched = lines.find((line) => line.toLowerCase().includes(qLower));
    if (!matched) return "";
    const idx = matched.toLowerCase().indexOf(qLower);
    const start = Math.max(0, idx - 45);
    const end = Math.min(matched.length, idx + query.length + 75);
    let snippet = matched.slice(start, end);
    if (start > 0) snippet = "..." + snippet;
    if (end < matched.length) snippet = snippet + "...";
    return highlightText(snippet, query);
  }

  function renderDocList() {
    const qLower = searchQuery.toLowerCase();
    filteredDocs = GARDEN_DOCS.filter((doc) => {
      const catMatch = currentCategory === "all" || doc.category === currentCategory;
      if (!catMatch) return false;
      if (!qLower) return true;
      return getDocPlainText(doc).toLowerCase().includes(qLower);
    });

    if (searchQuery) {
      searchStatusEl.classList.remove("hidden");
      searchStatusEl.textContent = `Ditemukan ${filteredDocs.length} dari ${GARDEN_DOCS.length} materi untuk kata kunci "${searchQuery}"`;
    } else {
      searchStatusEl.classList.add("hidden");
    }

    if (filteredDocs.length === 0) {
      docListEl.innerHTML = `<div class="empty-state">Tidak ada catatan yang cocok dengan <strong>"${searchQuery}"</strong>.<br/>Coba kata kunci lain seperti <em>air tirtanadi, aerator batu, cangkang telur, bunga zinnia, atau cacing tanah</em>.</div>`;
      return;
    }

    docListEl.innerHTML = filteredDocs
      .map((doc, idx) => {
        const snippet = findMatchSnippet(doc, searchQuery);
        return `
          <article class="doc-card" data-idx="${idx}">
            <div class="doc-card-top">
              <div class="doc-icon">${doc.icon}</div>
              <div class="doc-meta">
                <div class="doc-cat-label">${doc.categoryLabel}</div>
                <h3 class="doc-title">${highlightText(doc.title, searchQuery)}</h3>
                <p class="doc-summary">${highlightText(doc.summary, searchQuery)}</p>
                ${snippet ? `<div class="doc-snippet">${snippet}</div>` : ""}
                <span class="doc-file-tag">📄 ${doc.sourceFile}</span>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  docListEl.addEventListener("click", (e) => {
    const card = e.target.closest(".doc-card");
    if (!card) return;
    const idx = Number(card.dataset.idx);
    openReader(idx);
  });

  function openReaderById(docId) {
    currentCategory = "all";
    searchQuery = "";
    searchInput.value = "";
    clearSearchBtn.classList.add("hidden");
    document.querySelectorAll(".pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.cat === "all");
    });
    renderDocList();
    const foundIdx = filteredDocs.findIndex((d) => d.id === docId);
    if (foundIdx !== -1) {
      openReader(foundIdx);
    }
  }

  function openReader(idx) {
    activeDocIndex = idx;
    const doc = filteredDocs[idx];
    if (!doc) return;

    modalCategoryEl.textContent = `${doc.icon} ${doc.categoryLabel}`;

    const sectionsHtml = doc.sections
      .map((sec) => {
        let contentHtml = "";
        if (sec.type === "list") {
          contentHtml = `<ul class="reader-list">${sec.items
            .map((it) => `<li>${highlightText(it, searchQuery)}</li>`)
            .join("")}</ul>`;
        } else if (sec.type === "steps") {
          contentHtml = `<ol class="reader-steps">${sec.items
            .map((it) => `<li>${highlightText(it, searchQuery)}</li>`)
            .join("")}</ol>`;
        } else if (sec.type === "table") {
          contentHtml = `
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>${sec.headers.map((h) => `<th>${highlightText(h, searchQuery)}</th>`).join("")}</tr>
                </thead>
                <tbody>
                  ${sec.rows
                    .map(
                      (row) =>
                        `<tr>${row.map((cell) => `<td>${highlightText(cell, searchQuery)}</td>`).join("")}</tr>`
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
          `;
        }
        return `
          <div class="reader-section">
            <h3>${highlightText(sec.heading, searchQuery)}</h3>
            ${contentHtml}
          </div>
        `;
      })
      .join("");

    modalBodyEl.innerHTML = `
      <h2 class="reader-title">${highlightText(doc.title, searchQuery)}</h2>
      <div class="reader-source">Sumber arsip: ${doc.sourceFile}</div>
      ${sectionsHtml}
    `;

    modalBodyEl.scrollTop = 0;
    prevDocBtn.disabled = idx <= 0;
    nextDocBtn.disabled = idx >= filteredDocs.length - 1;
    readerModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeReader() {
    readerModal.classList.add("hidden");
    document.body.style.overflow = "";
  }

  closeModalBtn.addEventListener("click", closeReader);
  modalBackdrop.addEventListener("click", closeReader);
  prevDocBtn.addEventListener("click", () => {
    if (activeDocIndex > 0) openReader(activeDocIndex - 1);
  });
  nextDocBtn.addEventListener("click", () => {
    if (activeDocIndex < filteredDocs.length - 1) openReader(activeDocIndex + 1);
  });

  // Calculator logic
  const potConfigs = {
    besar: {
      waterLabel: "1.500 – 1.800 ml",
      waterSub: "Siram 1x sehari (setiap sore)",
      eggLabel: "2 SDM (±25–30 gram)",
      eggSub: "1 bulan sekali, aduk kedalaman 2–3 cm",
      liters: 1.0,
      note: "Takaran larutan berdasarkan kocoran 1 Liter (500 ml air + 500 ml pupuk)"
    },
    sedang: {
      waterLabel: "700 – 900 ml",
      waterSub: "Siram 1x sehari (setiap sore)",
      eggLabel: "1 SDM (±10–15 gram)",
      eggSub: "1 bulan sekali, tabur melingkar pinggir pot",
      liters: 0.5,
      note: "Takaran larutan untuk 500 ml siraman (200 ml air + 300 ml pupuk)"
    },
    kecilA: {
      waterLabel: "180 – 250 ml",
      waterSub: "Siram 1x sehari (setiap sore)",
      eggLabel: "1 SDT (±5 gram)",
      eggSub: "1 bulan sekali, buat parit kecil di pinggir pot",
      liters: 0.2,
      note: "Takaran larutan untuk 200 ml siraman (100 ml air + 100 ml pupuk)"
    },
    kecilB: {
      waterLabel: "220 – 300 ml",
      waterSub: "Siram 1x sehari (setiap sore)",
      eggLabel: "1 SDT (±5 gram)",
      eggSub: "1 bulan sekali, buat parit kecil di pinggir pot",
      liters: 0.2,
      note: "Takaran larutan untuk 200 ml siraman (100 ml air + 100 ml pupuk)"
    },
    w500: {
      waterLabel: "500 ml (0,5 Liter)",
      waterSub: "Kapasitas botol semprot / takar sedang",
      eggLabel: "Sesuaikan ukuran pot",
      eggSub: "Besar: 2 sdm | Sedang: 1 sdm | Kecil: 1 sdt",
      liters: 0.5,
      note: "Perhitungan untuk 500 ml air bersih"
    },
    w1000: {
      waterLabel: "1.000 ml (1 Liter)",
      waterSub: "Takaran standar 1 Liter",
      eggLabel: "Sesuaikan ukuran pot",
      eggSub: "Besar: 2 sdm | Sedang: 1 sdm | Kecil: 1 sdt",
      liters: 1.0,
      note: "Perhitungan untuk 1.000 ml air bersih"
    },
    w2000: {
      waterLabel: "2.000 ml (2 Liter)",
      waterSub: "Kapasitas gayung / botol besar 2L",
      eggLabel: "Sesuaikan ukuran pot",
      eggSub: "Besar: 2 sdm | Sedang: 1 sdm | Kecil: 1 sdt",
      liters: 2.0,
      note: "Perhitungan untuk 2.000 ml air bersih"
    }
  };

  function renderCalculator() {
    const cfg = potConfigs[potSelect.value];
    const L = cfg.liters;
    const pocVegSdm = +(2 * L).toFixed(2);
    const pocVegMl = Math.round(30 * L);
    const pocGenSdm = +(3 * L).toFixed(2);
    const pocGenMl = Math.round(45 * L);
    const garlicPrev = Math.round(50 * L);
    const garlicCur = Math.round(100 * L);

    calcOutput.innerHTML = `
      <div class="calc-item">
        <div class="calc-item-label">💧 Kebutuhan Air / Volume</div>
        <div class="calc-item-val">${cfg.waterLabel}</div>
        <div class="calc-item-sub">${cfg.waterSub}</div>
      </div>
      <div class="calc-item">
        <div class="calc-item-label">🥚 Tepung Cangkang Telur</div>
        <div class="calc-item-val">${cfg.eggLabel}</div>
        <div class="calc-item-sub">${cfg.eggSub}</div>
      </div>
      <div class="calc-item">
        <div class="calc-item-label">🧪 POC 2 Vegetatif (Daun)</div>
        <div class="calc-item-val">${pocVegSdm} sdm (${pocVegMl} ml)</div>
        <div class="calc-item-sub">Tiap 14 hari (${cfg.note})</div>
      </div>
      <div class="calc-item">
        <div class="calc-item-label">🌶️ POC 2 Generatif (Bunga/Buah)</div>
        <div class="calc-item-val">${pocGenSdm} sdm (${pocGenMl} ml)</div>
        <div class="calc-item-sub">Tiap 7–10 hari pagi hari</div>
      </div>
      <div class="calc-item">
        <div class="calc-item-label">🧄 Biang Bawang Putih (Cegah)</div>
        <div class="calc-item-val">${garlicPrev} ml biang</div>
        <div class="calc-item-sub">Rasio 1:20 • Semprot 1x/minggu</div>
      </div>
      <div class="calc-item">
        <div class="calc-item-label">🛡️ Biang Bawang Putih (Serangan)</div>
        <div class="calc-item-val">${garlicCur} ml biang</div>
        <div class="calc-item-sub">Rasio 1:10 • Semprot 2–3x/minggu</div>
      </div>
    `;
  }

  potSelect.addEventListener("change", renderCalculator);

  // Eggshell Saturday Schedule Logic
  const nowObj = new Date();
  const defaultYear = String(nowObj.getFullYear()) in EGGSHELL_SCHEDULE ? String(nowObj.getFullYear()) : "2026";
  eggYearSelect.value = defaultYear;

  EGGSHELL_SCHEDULE["2026"].forEach((item, idx) => {
    const opt = document.createElement("option");
    opt.value = idx;
    opt.textContent = item.month;
    eggMonthSelect.appendChild(opt);
  });
  eggMonthSelect.value = nowObj.getMonth();

  function renderEggSchedule() {
    const yr = eggYearSelect.value;
    const mIdx = Number(eggMonthSelect.value);
    const entry = EGGSHELL_SCHEDULE[yr][mIdx];

    eggScheduleOutput.innerHTML = `
      <div class="egg-dates-banner">
        📅 Pilihan 2 Sabtu Akhir Bulan: ${entry.label}
      </div>
      <div class="calc-grid">
        <div class="calc-item">
          <div class="calc-item-label">🌶️ Umur Mulai Tabur (Cabai)</div>
          <div class="calc-item-val">14 – 21 HST</div>
          <div class="calc-item-sub">Saat 6–8 daun sejati, lanjut 1x/bulan</div>
        </div>
        <div class="calc-item">
          <div class="calc-item-label">🌻 Umur Mulai Tabur (Zinnia)</div>
          <div class="calc-item-val">14 HST Pindah Pot</div>
          <div class="calc-item-sub">Agar batang berongga kokoh, lanjut 1x/bulan</div>
        </div>
        <div class="calc-item">
          <div class="calc-item-label">🪴 Pot Besar &amp; Sedang</div>
          <div class="calc-item-val">Besar: 2 sdm | Sedang: 1 sdm</div>
          <div class="calc-item-sub">Aduk kedalaman 2–3 cm di pinggir pot</div>
        </div>
        <div class="calc-item">
          <div class="calc-item-label">🌱 Pot Kecil (A &amp; B)</div>
          <div class="calc-item-val">1 SDT (±5 gram)</div>
          <div class="calc-item-sub">Buat parit melingkar pinggir &amp; tutup tanah</div>
        </div>
      </div>
    `;
  }

  eggYearSelect.addEventListener("change", renderEggSchedule);
  eggMonthSelect.addEventListener("change", renderEggSchedule);

  // Symptom Diagnosis Logic
  const SYMPTOM_DIAGNOSES = [
    {
      label: "Daun muda keriting melengkung ke atas seperti sendok",
      cause: "Serangan hama mikro <strong>Tungau (Mites)</strong> atau <strong>Thrips</strong> di balik daun muda akibat cuaca panas terik.",
      fix: "Pangkas daun yang keriting parah, lalu semprot <strong>biang bawang putih dosis 1:10 (100 ml/L)</strong> tepat ke sisi bawah daun 2–3x seminggu sore hari.",
      docId: "hama-tungau-thrips-keriting"
    },
    {
      label: "Daun pucuk hijau gelap, kaku & melengkung ke bawah",
      cause: "<strong>Kelebihan Nitrogen / Overdosis POC</strong> (terlalu pekat atau terlalu sering dikocor).",
      fix: "Hentikan pemberian POC selama 2 minggu dan siram sore dengan <strong>air Tirtanadi endapan + aerator batu</strong> saja.",
      docId: "diagnosis-nutrisi-daun"
    },
    {
      label: "Daun tua paling bawah menguning merata lalu rontok",
      cause: "Kekurangan unsur <strong>Nitrogen (N)</strong> atau penuaan alami daun bawah di bawah cabang Y.",
      fix: "Rempel daun tua bawah yang menguning dan beri <strong>POC 2 vegetatif (2 sdm/L)</strong> atau tabur kompos matang ampas POC.",
      docId: "diagnosis-nutrisi-daun"
    },
    {
      label: "Daun layu terkulai siang hari, tetapi segar kembali sore hari",
      cause: "<strong>Heat Stress (Stres Panas)</strong> akibat pantulan atap seng & lantai beton teras lantai 2 Medan (32–35°C).",
      fix: "Jangan disiram jam 12 siang! Pasang <strong>mulsa sekam 1–2 cm</strong>, beri alas di bawah pot, dan siram rutin sore hari.",
      docId: "ancaman-heat-stress-layu-siang"
    },
    {
      label: "Daun mendadak layu permanen padahal tanah pot basah",
      cause: "Infeksi <strong>Busuk Akar / Pangkal Batang (Phytophthora)</strong> atau <strong>Layu Bakteri</strong> akibat media terlalu becek.",
      fix: "Hentikan siram sementara jika pot kena tampias hujan, pastikan lubang pot & cacing tanah aktif, dan pisahkan pot sakit.",
      docId: "penyakit-busuk-akar-phytophthora"
    },
    {
      label: "Ujung bawah buah cabai menghitam dan mengempis",
      cause: "<strong>Busuk Ujung Buah (Blossom End Rot)</strong> akibat kekurangan Kalsium atau telat siram sore.",
      fix: "Petik buah yang menghitam, tabur <strong>tepung cangkang telur halus</strong> (Besar: 2 sdm | Sedang: 1 sdm), dan jaga siram sore teratur.",
      docId: "masalah-busuk-ujung-buah"
    },
    {
      label: "Bercak cekung hitam/oranye di samping tubuh buah cabai",
      cause: "Penyakit jamur <strong>Patek / Antraknosa</strong> akibat kelembapan tinggi dan percikan air hujan.",
      fix: "Segera petik buah berbercak ke plastik sampah, pangkas daun rimbun, siram ke tanah saja, dan semprot <strong>larutan baking soda</strong> pagi cerah.",
      docId: "penyakit-patek-antraknosa"
    },
    {
      label: "Bercak putih seperti taburan bedak tepung di daun Zinnia / Cabai",
      cause: "Infeksi jamur <strong>Embun Tepung (Powdery Mildew)</strong> karena daun lembap di sore/malam hari.",
      fix: "Gunting daun berjamur parah, jangan basahi daun saat siram sore, dan semprot <strong>1 sdt baking soda + ½ sdt sabun cair per 1 L air</strong> pagi hari.",
      docId: "jamur-embun-tepung"
    },
    {
      label: "Kuncup & bunga cabai rontok sebelum jadi buah",
      cause: "Fluktuasi air (telat siram sore), panas terik &gt;34°C, atau kekurangan <strong>Kalium &amp; Fosfor</strong>.",
      fix: "Disiplin siram sore, pasang mulsa sekam, dan kocor <strong>POC 2 generatif (3 sdm/L)</strong> tiap 7–10 hari pagi hari.",
      docId: "masalah-bunga-cabai-rontok"
    },
    {
      label: "Tanah pot mulai memadat & air siraman sore menggenang",
      cause: "Porositas media menurun sehingga oksigen akar berkurang.",
      fix: "Masukkan <strong>cacing tanah</strong> ke Pot Besar (4–6 ekor) / Sedang (2–3 ekor), tutup mulsa lembap, dan siram pakai <strong>air Tirtanadi beraerator batu</strong>.",
      docId: "cacing-tanah-gembur-drainase"
    }
  ];

  SYMPTOM_DIAGNOSES.forEach((item, idx) => {
    const opt = document.createElement("option");
    opt.value = idx;
    opt.textContent = item.label;
    symptomSelect.appendChild(opt);
  });

  function renderSymptomDiagnosis() {
    const item = SYMPTOM_DIAGNOSES[Number(symptomSelect.value)];
    symptomOutput.innerHTML = `
      <div class="diag-cause"><strong>🔍 Penyebab Utama:</strong> ${item.cause}</div>
      <div class="diag-fix"><strong>🌿 Solusi Organik:</strong> ${item.fix}</div>
      <button type="button" class="open-doc-btn" data-doc-id="${item.docId}">📖 Baca Materi Lengkapnya</button>
    `;
  }

  symptomSelect.addEventListener("change", renderSymptomDiagnosis);
  symptomOutput.addEventListener("click", (e) => {
    const btn = e.target.closest(".open-doc-btn");
    if (!btn) return;
    openReaderById(btn.dataset.docId);
  });

  // Sun calendar logic
  SUN_CALENDAR.forEach((item, idx) => {
    const opt = document.createElement("option");
    opt.value = idx;
    opt.textContent = `${item.month} (${item.dir} • ${item.angle})`;
    monthSelect.appendChild(opt);
  });

  monthSelect.value = nowObj.getMonth();

  function renderSunInfo() {
    const item = SUN_CALENDAR[Number(monthSelect.value)];
    sunOutput.innerHTML = `
      <div class="sun-badges">
        <span class="sun-badge">Arah: ${item.dir}</span>
        <span class="sun-badge alt">Sudut: ${item.angle}</span>
        <span class="sun-badge alt">${item.status}</span>
      </div>
      <p style="font-size: 0.85rem;">${item.desc}</p>
    `;
  }

  monthSelect.addEventListener("change", renderSunInfo);

  // Initial render
  renderDocList();
  renderCalculator();
  renderEggSchedule();
  renderSymptomDiagnosis();
  renderSunInfo();
})();
