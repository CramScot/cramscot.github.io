const GITHUB_USER = "cramscot";
const EXAM_YEARS = [2026, 2025, 2024, 2023, 2022, 2021, 2019, 2018, 2017, 2016, 2015, 2014];

const TWO_PAPER_IDS = new Set([
  "n5-applications-of-maths", "n5-english", "n5-mathematics",
  "h-english", "h-mathematics",
  "ah-english", "ah-mathematics"
]);


const EXTRA_CONFIG = {
  "n5-graphic-communication": { label: "Supplement", suffix: "Supplement" },
  "h-graphic-communication":  { label: "Supplement", suffix: "Supplement" },
  "ah-graphic-communication": { label: "Supplement", suffix: "Supplement" },
  "n5-music":                 { label: "Excerpts",   suffix: "Excerpts" },
  "h-music":                  { label: "Excerpts",   suffix: "Excerpts" },
  "ah-music":                 { label: "Excerpts",   suffix: "Excerpts" },
  "n5-music-technology":      { label: "Excerpts",   suffix: "Excerpts" },
  "h-music-technology":       { label: "Excerpts",   suffix: "Excerpts" },
  "ah-business":              { label: "Case Study", suffix: "Case_Study" },
  "n5-geography":             { label: "OS Map",     suffix: "Map" },
  "h-geography":              { label: "OS Map",     suffix: "Map" },
  "ah-geography":             { label: "OS Map",     suffix: "Map" },
  "h-photography":			  { label: "Supplement",  suffix: "Supplement" },
  "h-english":				  { label: "RUAE Passage", suffix: "Text1" }
};

const GEO_TWO_MAP_YEARS = new Set([2026, 2025, 2024, 2023, 2022, 2019, 2018]);

function toFileSubject(name) {
  const map = {
    "Applications of Maths": "Apps",
    "Classical Studies": "Classical_Studies",
    "Computing Science": "Computing",
    "Design and Manufacture": "D&M",
    "Engineering Science": "Engineering",
    "Graphic Communication": "Graphics",
    "Health and Food Tech": "Food_Tech",
    "Human Biology": "Human_Bio",
    "Modern Studies": "Mody",
    "Music Technology": "Music_Tech",
	"Mathematics": "Maths"
  };
  return map[name] || name.replace(/\s+/g, "_");
}

// Helper function to replace native alert()
function showCustomAlert(title, message) {
  const alertModal = document.getElementById("customAlert");
  document.getElementById("alertTitle").textContent = title;
  document.getElementById("alertMessage").textContent = message;
  alertModal.showModal();
}

document.getElementById("closeAlertBtn")?.addEventListener("click", () => {
  document.getElementById("customAlert").close();
});

function createDefaultYears(id, level, levelCode, fileSubject, isTwoPaper, extraCfg, isGeo) {
  const repo = level === "nat5" ? "cramscot-nat5" : (level === "higher" ? "cramscot-higher" : "cramscot-advh");
  const base = `https://${GITHUB_USER}.github.io/${repo}/${levelCode}_${fileSubject}`;

  return EXAM_YEARS.map(yr => {
    let extras = [];
    if (isGeo) {
      if (GEO_TWO_MAP_YEARS.has(yr)) {
        extras = [
          { label: "Map A", url: `${base}_${yr}_MapA.pdf` },
          { label: "Map B", url: `${base}_${yr}_MapB.pdf` }
        ];
      } else {
        extras = [{ label: "OS Map", url: `${base}_${yr}_Map.pdf` }];
      }
    } else if (extraCfg) {
      extras = [{ label: extraCfg.label, url: `${base}_${yr}_${extraCfg.suffix}.pdf` }];
    }

    if (isTwoPaper) {
      const p1Suffix = id === "h-english" ? "Questions1" : "Paper1";
      return {
        year: yr, twoPaper: true,
        p1qp: `${base}_${yr}_${p1Suffix}.pdf`, p1ms: `${base}_${yr}_Marking1.pdf`,
        p2qp: `${base}_${yr}_Paper2.pdf`, p2ms: `${base}_${yr}_Marking2.pdf`,
        extras, a: "70%", b: "60%", c: "50%"
      };
    }
    return {
      year: yr, twoPaper: false,
      qp: `${base}_${yr}_Paper.pdf`, ms: `${base}_${yr}_Marking.pdf`,
      extras, a: "70%", b: "60%", c: "50%"
    };
  });
}


const SUBJECT_LISTS = {
  nat5: [
    "Applications of Maths", "Art",
    "Biology", "Business", "Chemistry",
    "Computing Science", "Dance", "Design and Manufacture", "Drama",
    "Economics", "Engineering Science", "English", "Geography",
    "Graphic Communication", "Health and Food Tech", "History",
    "Mathematics", "Media", "Modern Studies", "Music",
    "Music Technology", "Philosophy", "Physics", "Psychology", "RMPS",
  ],
  higher: [
    "Art", "Admin",
    "Biology", "Business", "Chemistry", "Childcare",
    "Computing Science", "Dance", "Design and Manufacture",
    "Drama", "Economics", "Engineering Science", "English",
    "Geography", "Graphic Communication", "Health and Food Tech",
    "History", "Human Biology", "Mathematics", "Media",
    "Modern Studies", "Music", "Music Technology", "PE",
    "Photography", "Physics", "Psychology"
  ],
  advh: [
    "Biology", "Business", "Chemistry",
    "Computing Science", "Engineering Science",
    "English", "Geography", "Graphic Communication",
    "Health and Food Tech", "History", "Mathematics",
    "Modern Studies", "Music", "Physics", "RMPS"
  ]
};

const LEVEL_META = {
  nat5: { label: "Nat 5", prefix: "n5" },
  higher: { label: "Higher", prefix: "h" },
  advh: { label: "Adv H", prefix: "ah" }
};

const SUBJECTS = [];
for (const [level, names] of Object.entries(SUBJECT_LISTS)) {
  const { label, prefix } = LEVEL_META[level];
  const levelCode = prefix.toUpperCase();
  names.forEach((name) => {
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    const id = `${prefix}-${slug}`;
    const isTwoPaper = TWO_PAPER_IDS.has(id);
    const extraCfg = EXTRA_CONFIG[id] || null;
    const fileSubject = toFileSubject(name);
    SUBJECTS.push({
      id,
      name,
      level,
      levelLabel: label,
      isTwoPaper,
      years: createDefaultYears(id, level, levelCode, fileSubject, isTwoPaper, extraCfg, name === "Geography")
    });
  });
}


// 1. Light / Dark Mode Toggle
const themeBtn = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("cramscot-theme") || "dark";
document.documentElement.setAttribute("data-theme", savedTheme);
if (themeBtn) themeBtn.textContent = savedTheme === "dark" ? "☀️" : "🌙";

themeBtn?.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("cramscot-theme", next);
  themeBtn.textContent = next === "dark" ? "☀️" : "🌙";
});

// 2. Live 2027 SQA/QS Exam Countdown
const cdDays = document.getElementById("cd-days");
if (cdDays) {
  const examDate = new Date("2027-04-26T09:00:00").getTime();
  function updateCountdown() {
    const diff = examDate - Date.now();
    if (diff <= 0) return;
    document.getElementById("cd-days").textContent = Math.floor(diff / (1000 * 60 * 60 * 24));
    document.getElementById("cd-hours").textContent = String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(2, "0");
    document.getElementById("cd-mins").textContent = String(Math.floor((diff / 1000 / 60) % 60)).padStart(2, "0");
  }
  updateCountdown();
  setInterval(updateCountdown, 60000);
}

// 2b. Persistent Visit Counter (Abacus API)
const visitEl = document.getElementById("visitCount");
if (visitEl) {
  const isLive = window.location.hostname === "cramscot.github.io";
  const alreadyCounted = sessionStorage.getItem("cramscot-counted");
  const endpoint = (isLive && !alreadyCounted) ? "/hit/" : "/get/";

  fetch("https://abacus." + "jasoncameron.dev" + endpoint + "cramscot.github.io/live-visits")
    .then(res => res.json())
    .then(data => {
      if (isLive) sessionStorage.setItem("cramscot-counted", "1");
      visitEl.textContent = Number(data.value || 0).toLocaleString();
    })
    .catch(() => {
      visitEl.textContent = "—";
    });
}




// 3. Quick Grade Percentage Calculator
const userScore = document.getElementById("userScore");
const maxScore = document.getElementById("maxScore");
const gradeResult = document.getElementById("gradeResult");

function calcGrade() {
  const u = parseFloat(userScore?.value);
  const m = parseFloat(maxScore?.value);
  if ((!u && u !== 0) || !m || m <= 0 || u < 0) {
    gradeResult.textContent = "—";
    return;
  }
  const pct = Math.round((u / m) * 100);
  if (pct > 100) {
    gradeResult.textContent = "Nice Try.";
    return;
  }
  let grade = "No Award";
  if (pct >= 70) grade = "A";
  else if (pct >= 60) grade = "B";
  else if (pct >= 50) grade = "C";
  else if (pct >= 40) grade = "D";
  gradeResult.textContent = `${pct}% (${grade})`;
}
userScore?.addEventListener("input", calcGrade);
maxScore?.addEventListener("input", calcGrade);

// 4. Pinned Subjects
function getPinned() {
  return JSON.parse(localStorage.getItem("cramscot-pinned") || "[]");
}

function togglePin(id) {
  let pinned = getPinned();
  pinned = pinned.includes(id) ? pinned.filter(x => x !== id) : [...pinned, id];
  localStorage.setItem("cramscot-pinned", JSON.stringify(pinned));
}

const pinnedList = document.getElementById("pinnedList");
if (pinnedList) {
  const pinnedIds = getPinned();
  const pinnedSubjects = SUBJECTS.filter(s => pinnedIds.includes(s.id));
  if (pinnedSubjects.length > 0) {
    pinnedList.innerHTML = pinnedSubjects.map(s => `
      <a href="subject.html?id=${s.id}" class="pinned-chip">
        ★ ${s.levelLabel} ${s.name}
      </a>
    `).join("");
  }
}

// 5. Keyboard Command Search
const searchInput = document.getElementById("subjectSearch");
const searchDropdown = document.getElementById("searchResults");
let selectedIndex = -1;

if (searchInput && searchDropdown) {
  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement !== searchInput) {
      e.preventDefault();
      searchInput.focus();
    }
  });

  searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase().trim();
    selectedIndex = -1;
    if (!query) return searchDropdown.classList.add("hidden");

    const matches = SUBJECTS.filter(s => `${s.levelLabel} ${s.name}`.toLowerCase().includes(query)).slice(0, 8);
    searchDropdown.innerHTML = matches.length
      ? matches.map(s => `
          <a href="subject.html?id=${s.id}" class="search-item">
            <span>${s.name}</span>
            <span class="search-tag">${s.levelLabel}</span>
          </a>`).join("")
      : `<div class="search-item">No subjects found</div>`;
    searchDropdown.classList.remove("hidden");
  });

  searchInput.addEventListener("keydown", (e) => {
    const items = searchDropdown.querySelectorAll("a.search-item");
    if (!items.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      selectedIndex = (selectedIndex + 1) % items.length;
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      selectedIndex = (selectedIndex - 1 + items.length) % items.length;
    } else if (e.key === "Enter" && selectedIndex >= 0) {
      e.preventDefault();
      items[selectedIndex].click();
    }
    items.forEach((item, idx) => item.classList.toggle("selected", idx === selectedIndex));
  });
}

// 6. Browse Subjects Grid (papers.html)
const subjectsGrid = document.getElementById("subjectsGrid");
if (subjectsGrid) {
  const params = new URLSearchParams(window.location.search);
  const levelFilter = params.get("level");
  const pageHeading = document.getElementById("pageHeading");
  const filterInput = document.getElementById("filterInput");

  const levelNames = { nat5: "National 5 Subjects", higher: "Higher Subjects", advh: "Advanced Higher Subjects" };
  if (levelFilter && levelNames[levelFilter]) {
    pageHeading.textContent = levelNames[levelFilter];
    document.querySelector(`.nav-pill[data-level="${levelFilter}"]`)?.classList.add("active");
  }

  function renderSubjects(textFilter = "") {
    const pinned = getPinned();
    const filtered = SUBJECTS.filter(s =>
      (!levelFilter || s.level === levelFilter) &&
      s.name.toLowerCase().includes(textFilter.toLowerCase())
    );

    subjectsGrid.innerHTML = filtered.map(s => {
      const isPinned = pinned.includes(s.id);
      const docCount = s.years.length * (s.isTwoPaper ? 4 : 2);
      return `
        <div class="subject-card">
          <div class="subject-card-top">
            <span class="search-tag">${s.levelLabel}</span>
            <button class="pin-btn ${isPinned ? "pinned" : ""}" data-id="${s.id}" title="Pin to homepage">
              ${isPinned ? "★ Pinned" : "☆ Pin"}
            </button>
          </div>
          <a href="subject.html?id=${s.id}" class="subject-link">
            <h3>${s.name}</h3>
            <p>${docCount} Papers &amp; Marking Schemes${s.isTwoPaper ? " (P1 + P2)" : ""}</p>
          </a>
        </div>
      `;
    }).join("");

    document.querySelectorAll(".pin-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        togglePin(btn.dataset.id);
        renderSubjects(filterInput?.value || "");
      });
    });
  }

  renderSubjects();
  filterInput?.addEventListener("input", (e) => renderSubjects(e.target.value));
}

// 7. Live Student Reviews Section (Google Form & Sheet + 1-Hour Cooldown)
const SHEET_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vT4qLm3noWyoDwgS0utO3v_MmMGr6YA25Xc_4aJT3-aJRb9ZX45OfvEVGrDk2CtheOkC74euIhP9cNJ/pub?gid=79819010&single=true&output=csv";
const FORM_ACTION_URL = "https://docs.google.com/forms/d/e/1FAIpQLSekz5cZqB5RnW1GWNU-S01q5AwRq8uhr1juvLhjGS3LvcaRtw/formResponse";
const ENTRY_NAME_ID = "entry.399087037";
const ENTRY_YEAR_ID = "entry.680343627";
const ENTRY_REVIEW_ID = "entry.1404511331";
const ENTRY_RATING_ID = "entry.1581056589";

const FALLBACK_REVIEWS = [
  { name: "Callum • S4", rating: 5, text: "icl ts saved my higher prelims w" },
  { name: "Isla • S6", rating: 5, text: "Way cleaner than the official SQA site and actually loads on school Wi-Fi" },
  { name: "Ewan • S4", rating: 5, text: "the grade checker and split view clutched n5 maths" },
  { name: "Sophie", rating: 5, text: "best revision site in scotland right now" },
  { name: "Lewis", rating: 5, text: "w website useful in every way" }
];

function formatStars(num) {
  const n = Math.min(5, Math.max(1, parseInt(num, 10) || 5));
  return "★".repeat(n) + "☆".repeat(5 - n);
}

function parseCSV(csvText) {
  const rows = [];
  let row = [], cell = "", inQuotes = false;
  for (let i = 0; i < csvText.length; i++) {
    const c = csvText[i], next = csvText[i + 1];
    if (c === '"' && inQuotes && next === '"') { cell += '"'; i++; }
    else if (c === '"') { inQuotes = !inQuotes; }
    else if (c === ',' && !inQuotes) { row.push(cell.trim()); cell = ""; }
    else if ((c === '\n' || c === '\r') && !inQuotes) {
      if (cell || row.length) { row.push(cell.trim()); rows.push(row); }
      row = []; cell = "";
      if (c === '\r' && next === '\n') i++;
    } else { cell += c; }
  }
  if (cell || row.length) { row.push(cell.trim()); rows.push(row); }
  return rows;
}

function renderMarqueeReviews(reviews) {
  const track = document.querySelector(".marquee-track");
  if (!track || !reviews.length) return;

  const shuffled = [...reviews].sort(() => Math.random() - 0.5).slice(0, 10);
  const cardsHTML = shuffled.map(r => `
    <div class="review-card">
      <p>"${r.text.replace(/</g, "&lt;")}"</p>
      <div class="review-meta">
        <span>${r.name.replace(/</g, "&lt;")}</span>
        <span class="stars">${formatStars(r.rating)}</span>
      </div>
    </div>
  `).join("");

  track.innerHTML = cardsHTML + cardsHTML;
}

const SHEET_ID = "15ERyBg_MmMy5w7MR7PfsAjIL2uI4reH7jSJ4pIQTUX0";

if (document.querySelector(".marquee-track")) {
  renderMarqueeReviews(FALLBACK_REVIEWS); // Show starter reviews while loading

  window.google = window.google || {};
  window.google.visualization = window.google.visualization || {};
  window.google.visualization.Query = {
    setResponse: function(json) {
      const approved = (json.table.rows || [])
        .filter(r => r.c && (r.c[5]?.v || "").toString().trim().toUpperCase() === "YES" && r.c[1]?.v && r.c[3]?.v)
        .map(r => ({
          name: r.c[2]?.v ? `${r.c[1].v} • ${r.c[2].v}` : String(r.c[1].v),
          text: String(r.c[3].v),
          rating: Number(r.c[4]?.v) || 5
        }));
      if (approved.length) renderMarqueeReviews(approved);
    }
  };

  const gvizScript = document.createElement("script");
  gvizScript.src = `https://docs.google.com/spreadsheets/d/15ERyBg_MmMy5w7MR7PfsAjIL2uI4reH7jSJ4pIQTUX0/gviz/tq?tqx=out:json`;
  document.body.appendChild(gvizScript);
}



let selectedRating = 5;
const starSpans = document.querySelectorAll("#starPicker span[data-star]");
const starLabel = document.getElementById("starLabel");

function updateStarPicker(val) {
  selectedRating = val;
  starSpans.forEach(s => {
    const sVal = Number(s.dataset.star);
    s.textContent = sVal <= val ? "★" : "☆";
    s.style.color = sVal <= val ? "var(--accent)" : "var(--text-muted)";
  });
  if (starLabel) starLabel.textContent = `${val} / 5`;
}

starSpans.forEach(s => {
  s.addEventListener("click", () => updateStarPicker(Number(s.dataset.star)));
});

const modal = document.getElementById("reviewModal");
const openReviewBtn = document.getElementById("openReviewModal");
const closeReviewBtn = document.getElementById("closeModal");
const submitReviewBtn = document.getElementById("submitReview");

openReviewBtn?.addEventListener("click", () => {
  const lastPost = Number(localStorage.getItem("cramscot-last-review") || 0);
  const minsLeft = Math.ceil((3600000 - (Date.now() - lastPost)) / 60000);
  if (minsLeft > 0) {
    showCustomAlert("Cooldown Active", `Slow down! You can drop another review in ${minsLeft} minute(s).`);
    return;
  }
  updateStarPicker(5);
  modal.classList.remove("hidden");
});

closeReviewBtn?.addEventListener("click", () => modal.classList.add("hidden"));

submitReviewBtn?.addEventListener("click", async () => {
  const nameVal = document.getElementById("reviewerName").value.trim();
  const yearVal = document.getElementById("reviewerYear").value;
  const textVal = document.getElementById("reviewerText").value.trim();

  if (!nameVal || !textVal) {
    showCustomAlert("Missing Details", "Please enter your name and a short review!");
    return;
  }

  const formData = new FormData();
  formData.append(ENTRY_NAME_ID, nameVal);
  formData.append(ENTRY_YEAR_ID, yearVal);
  formData.append(ENTRY_REVIEW_ID, textVal);
  formData.append(ENTRY_RATING_ID, String(selectedRating));

  try {
    await fetch(FORM_ACTION_URL, { method: "POST", mode: "no-cors", body: formData });
  } catch (e) {}

  localStorage.setItem("cramscot-last-review", String(Date.now()));
  document.getElementById("reviewerName").value = "";
  document.getElementById("reviewerYear").value = "";
  document.getElementById("reviewerText").value = "";
  modal.classList.add("hidden");
  showCustomAlert("Review Submitted", "Submitted! Once approved, it'll appear on the main page.");
});

// 8. Subject Detail Page, Split Viewer, Exam Timer & Scratchpad (subject.html)
const subjTitle = document.getElementById("subjTitle");
if (subjTitle) {
  const params = new URLSearchParams(window.location.search);
  const subjId = params.get("id") || "h-mathematics";
  const subject = SUBJECTS.find(s => s.id === subjId) || SUBJECTS[0];

  document.title = `${subject.levelLabel} ${subject.name} Past Papers | CramScot`;
  subjTitle.textContent = subject.name;
  document.getElementById("subjLevelBadge").textContent = subject.levelLabel;
  document.getElementById("subjFormatBadge").textContent = subject.isTwoPaper
    ? "PAPER 1 + PAPER 2 FORMAT"
    : "SINGLE PAPER FORMAT";
  document.getElementById("backLink").href = `papers.html?level=${subject.level}`;

  const subjPinBtn = document.getElementById("subjPinBtn");
  function refreshPinBtn() {
    const isPinned = getPinned().includes(subject.id);
    subjPinBtn.textContent = isPinned ? "★ Pinned to Home" : "☆ Pin Subject";
    subjPinBtn.classList.toggle("pinned", isPinned);
  }
  refreshPinBtn();
  subjPinBtn.addEventListener("click", () => {
    togglePin(subject.id);
    refreshPinBtn();
  });

  const shareBtn = document.getElementById("shareSubjBtn");
  shareBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(window.location.href);
    const original = shareBtn.textContent;
    shareBtn.textContent = "✓ Link Copied!";
    setTimeout(() => (shareBtn.textContent = original), 2000);
  });

  const YEARS_DATA = subject.years;
  const doneKey = `cramscot-done-${subject.id}`;
  function getDoneYears() {
    return JSON.parse(localStorage.getItem(doneKey) || "[]");
  }

  function updateProgress() {
    const done = getDoneYears();
    const pct = Math.round((done.length / YEARS_DATA.length) * 100);
    document.getElementById("progressText").textContent = `${done.length} / ${YEARS_DATA.length} Years Completed (${pct}%)`;
    document.getElementById("progressBarFill").style.width = `${pct}%`;
  }

  const tableBody = document.getElementById("papersTableBody");
  const boundariesBody = document.getElementById("boundariesTableBody");
  const doneYears = getDoneYears();

  tableBody.innerHTML = YEARS_DATA.map(row => {
    const extraPill = (row.extras || [])
      .map(ex => `<a href="${ex.url}" target="_blank" class="doc-pill audio-pill">📎 ${ex.label}</a>`)
      .join("");

    if (row.twoPaper) {
      return `
        <tr>
          <td><input type="checkbox" class="done-checkbox" data-year="${row.year}" ${doneYears.includes(row.year) ? "checked" : ""} /></td>
          <td class="year-cell">${row.year}</td>
          <td>
            <div class="doc-group-row">
              <div class="doc-line">
                <span class="paper-tag">P1</span>
                <a href="${row.p1qp}" target="_blank" class="doc-pill">Paper 1</a>
                <a href="${row.p1ms}" target="_blank" class="doc-pill">Scheme 1</a>
              </div>
              <div class="doc-line">
                <span class="paper-tag">P2</span>
                <a href="${row.p2qp}" target="_blank" class="doc-pill">Paper 2</a>
                <a href="${row.p2ms}" target="_blank" class="doc-pill">Scheme 2</a>
                ${extraPill}
              </div>
            </div>
          </td>
          <td>
            <div class="split-btn-group">
              <button class="split-btn" data-year="${row.year}" data-paper="Paper 1" data-qp="${row.p1qp}" data-ms="${row.p1ms}">Split P1</button>
              <button class="split-btn" data-year="${row.year}" data-paper="Paper 2" data-qp="${row.p2qp}" data-ms="${row.p2ms}">Split P2</button>
            </div>
          </td>
        </tr>`;
    }

    return `
      <tr>
        <td><input type="checkbox" class="done-checkbox" data-year="${row.year}" ${doneYears.includes(row.year) ? "checked" : ""} /></td>
        <td class="year-cell">${row.year}</td>
        <td>
          <div class="doc-links">
            <a href="${row.qp}" target="_blank" class="doc-pill">Question Paper</a>
            <a href="${row.ms}" target="_blank" class="doc-pill">Marking Scheme</a>
            ${extraPill}
          </div>
        </td>
        <td>
          <button class="split-btn" data-year="${row.year}" data-paper="Full Paper" data-qp="${row.qp}" data-ms="${row.ms}">Split View</button>
        </td>
      </tr>`;
  }).join("");

  boundariesBody.innerHTML = YEARS_DATA.map(row => `
    <tr>
      <td class="year-cell">${row.year}</td>
      <td style="color: var(--accent); font-weight: 700;">${row.a}</td>
      <td>${row.b}</td>
      <td>${row.c}</td>
    </tr>
  `).join("");

  updateProgress();

  document.querySelectorAll(".done-checkbox").forEach(cb => {
    cb.addEventListener("change", () => {
      const yr = Number(cb.dataset.year);
      let current = getDoneYears();
      current = cb.checked ? [...new Set([...current, yr])] : current.filter(y => y !== yr);
      localStorage.setItem(doneKey, JSON.stringify(current));
      updateProgress();
    });
  });

  // Exam Timer Controls
  let timerSeconds = 5400;
  let timerInitial = 5400;
  let timerInterval = null;
  const timerDisplay = document.getElementById("examTimerDisplay");
  const timerStartPauseBtn = document.getElementById("timerStartPauseBtn");

  function renderTimer() {
    if (!timerDisplay) return;
    const hrs = Math.floor(timerSeconds / 3600);
    const mins = Math.floor((timerSeconds % 3600) / 60);
    const secs = timerSeconds % 60;
    timerDisplay.textContent = `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function stopTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
    if (timerStartPauseBtn) timerStartPauseBtn.textContent = "▶ Start";
  }

  document.querySelectorAll(".timer-preset").forEach(btn => {
    btn.addEventListener("click", () => {
      stopTimer();
      timerInitial = Number(btn.dataset.mins) * 60;
      timerSeconds = timerInitial;
      renderTimer();
    });
  });

  timerStartPauseBtn?.addEventListener("click", () => {
    if (timerInterval) {
      stopTimer();
    } else {
      timerStartPauseBtn.textContent = "⏸ Pause";
      timerInterval = setInterval(() => {
        if (timerSeconds > 0) {
          timerSeconds--;
          renderTimer();
        } else {
          stopTimer();
          alert("Time's up! Pens down.");
        }
      }, 1000);
    }
  });

  document.getElementById("timerResetBtn")?.addEventListener("click", () => {
    stopTimer();
    timerSeconds = timerInitial;
    renderTimer();
  });

  // Answer Scratchpad Controls
  const scratchpadBox = document.getElementById("scratchpadBox");
  const scratchpadInput = document.getElementById("scratchpadInput");
  let activeNoteKey = `cramscot-notes-${subject.id}`;

  document.getElementById("toggleScratchpadBtn")?.addEventListener("click", () => {
    scratchpadBox?.classList.toggle("hidden");
  });

  scratchpadInput?.addEventListener("input", () => {
    localStorage.setItem(activeNoteKey, scratchpadInput.value);
  });

  document.getElementById("clearScratchpadBtn")?.addEventListener("click", () => {
    if (scratchpadInput) {
      scratchpadInput.value = "";
      localStorage.removeItem(activeNoteKey);
    }
  });

  // Split-Screen Viewer Controls
  const viewerSection = document.getElementById("splitViewerSection");
  const qpFrame = document.getElementById("qpFrame");
  const msFrame = document.getElementById("msFrame");
  const msPane = document.getElementById("msPane");
  const splitFrames = document.getElementById("splitFrames");
  const toggleSchemeBtn = document.getElementById("toggleSchemeBtn");

  document.querySelectorAll(".split-btn").forEach(btn => {
    if (!btn.dataset.qp) return;
    btn.addEventListener("click", () => {
      document.getElementById("viewerYearTag").textContent = `${btn.dataset.year} • ${btn.dataset.paper.toUpperCase()}`;
      document.getElementById("viewerTitle").textContent = `${subject.levelLabel} ${subject.name}`;
      document.getElementById("qpPaneLabel").textContent = `📄 ${btn.dataset.paper}`;
      document.getElementById("msPaneLabel").textContent = `✅ ${btn.dataset.paper} Marking Scheme`;

      activeNoteKey = `cramscot-notes-${subject.id}-${btn.dataset.year}-${btn.dataset.paper}`;
      if (scratchpadInput) {
        scratchpadInput.value = localStorage.getItem(activeNoteKey) || "";
      }

      qpFrame.src = btn.dataset.qp;
      msFrame.src = btn.dataset.ms;

      viewerSection.classList.remove("hidden");
      viewerSection.scrollIntoView({ behavior: "smooth" });
    });
  });

  toggleSchemeBtn.addEventListener("click", () => {
    const isHidden = msPane.classList.toggle("hidden");
    splitFrames.classList.toggle("single-pane", isHidden);
    toggleSchemeBtn.textContent = isHidden ? "Show Marking Scheme" : "Hide Marking Scheme";
  });

  document.getElementById("closeViewerBtn").addEventListener("click", () => {
    stopTimer();
    viewerSection.classList.add("hidden");
    qpFrame.removeAttribute("src");
    msFrame.removeAttribute("src");
  });
}
