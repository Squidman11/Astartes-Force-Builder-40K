const chapters = {
  codex: "Codex: Space Marines",
  ultramarines: "Ultramarines",
  imperial_fists: "Imperial Fists",
  salamanders: "Salamanders",
  raven_guard: "Raven Guard",
  iron_hands: "Iron Hands",
  white_scars: "White Scars",
  dark_angels: "Dark Angels",
  blood_angels: "Blood Angels",
  space_wolves: "Space Wolves",
  black_templars: "Black Templars",
  deathwatch: "Deathwatch"
};

const symbolMarkup = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  book: '<path d="M12 6c-3-2-6-2-9-1v13c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1z"/><path d="M12 6v13M6 8h3M15 8h3M6 11h3M15 11h3"/>',
  shield: '<path d="M12 3 20 6v5c0 5-3.3 8.3-8 10-4.7-1.7-8-5-8-10V6z"/>',
  command: '<path d="M12 3 20 6v5c0 5-3.3 8.3-8 10-4.7-1.7-8-5-8-10V6z"/><path d="m12 7 1.4 2.8 3.1.5-2.2 2.1.5 3.1-2.8-1.5-2.8 1.5.5-3.1-2.2-2.1 3.1-.5z"/>',
  infantry: '<circle cx="12" cy="7" r="3"/><path d="M5 21c.7-4.1 3.1-6.5 7-6.5s6.3 2.4 7 6.5"/><path d="m8 15 4 3 4-3"/>',
  vehicle: '<path d="M3 13h18l-2 5H5z"/><path d="M7 13V9h8l4 4M13 9V6h6v3M2 20h20"/><circle cx="8" cy="18.5" r="1.5"/><circle cx="16" cy="18.5" r="1.5"/>',
  cavalry: '<circle cx="15" cy="5" r="2"/><path d="m13 8-3 3 3 2 2-2 3 2M10 11l-4 1-2 4M13 13l-2 4-4 3M15 13l3 3 3 1"/>',
  epic: '<path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  laurel: '<circle cx="12" cy="12" r="5"/><path d="M7 5C3 8 3 15 7 19M17 5c4 3 4 10 0 14M5 8l3 1M4 12l3 1M5 16l3-1M19 8l-3 1M20 12l-3 1M19 16l-3-1"/>',
  fist: '<path d="M6 11V7a1.5 1.5 0 0 1 3 0v3-5a1.5 1.5 0 0 1 3 0v5-4a1.5 1.5 0 0 1 3 0v4-2a1.5 1.5 0 0 1 3 0v7c0 4-2.5 6-6 6h-2c-2 0-3.5-1-4.5-2.5L4 15a1.5 1.5 0 0 1 2-2l2 2"/>',
  flame: '<path d="M12 22c4.1 0 7-2.8 7-6.5 0-3-1.8-5.2-4.5-8.5-.2 2.2-1.1 3.7-2.5 4.7C11.8 8 9.8 5.4 7.5 4 8 8.5 5 10.7 5 15.5 5 19.2 7.9 22 12 22z"/><path d="M12 18c1.7-1.1 2-2.4 1.7-4.1-2.5 1.4-3.2 2.6-3.2 4.1"/>',
  wing: '<path d="M4 19c4-7 9-11 16-14-2 7-6 12-13 15l-3-1z"/><path d="m8 16 1 4M11 13l2 4M14 10l3 3"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9 7 7M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',
  bolt: '<path d="M13 2 5 13h6l-1 9 9-12h-6z"/>',
  sword: '<path d="m14 4 6-2-2 6-9 9-4-4zM5 14l5 5M3 21l4-4"/>',
  wings: '<path d="M12 10c-3-5-7-6-10-6 1 5 4 9 9 10M12 10c3-5 7-6 10-6-1 5-4 9-9 10M12 10v11M5 8l4 5M19 8l-4 5"/>',
  claw: '<path d="M5 20c1-5 2-9 4-13M10 20c0-6 1-11 2-16M15 20c-1-5-1-9 0-13M20 20c-2-4-3-7-3-10"/>',
  cross: '<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',
  skull: '<path d="M12 3a8 8 0 0 0-5 14v4h10v-4a8 8 0 0 0-5-14z"/><circle cx="9" cy="11" r="1.3"/><circle cx="15" cy="11" r="1.3"/><path d="M10 17v2M14 17v2"/>',
  flag: '<path d="M5 21V4M5 5c5-3 9 3 14 0v9c-5 3-9-3-14 0"/>',
  burst: '<path d="m12 2 2 6 6-3-3 6 6 2-6 2 3 6-6-3-2 6-2-6-6 3 3-6-6-2 6-2-3-6 6 3z"/>',
  eye: '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="2.5"/>',
  target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="m14 10 7-7M17 3h4v4"/>',
  enhancement: '<path d="m12 3 2.3 6.7L21 12l-6.7 2.3L12 21l-2.3-6.7L3 12l6.7-2.3z"/>',
  leader: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c.5-3.4 2.4-5.2 6-5.2s5.5 1.8 6 5.2M14 15c3.8-.6 6.1 1.1 7 4"/>'
};

const chapterSymbols = {
  codex: "book",
  ultramarines: "laurel",
  imperial_fists: "fist",
  salamanders: "flame",
  raven_guard: "wing",
  iron_hands: "gear",
  white_scars: "bolt",
  dark_angels: "sword",
  blood_angels: "wings",
  space_wolves: "claw",
  black_templars: "cross",
  deathwatch: "skull"
};

const dispositionSymbols = {
  take_and_hold: "shield",
  purge_the_foe: "flame",
  disruption: "burst",
  reconnaissance: "eye",
  priority_assets: "target"
};

function createSymbol(name, className) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.8");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.classList.add("ui-symbol");
  if (className) svg.classList.add(className);
  svg.innerHTML = symbolMarkup[name] || symbolMarkup.shield;
  return svg;
}

function getUnitSymbolName(unit) {
  if (unit.isEpicHero) return "epic";
  if (unit.role === "HQ") return "command";
  if (unit.role === "Battleline") return "shield";
  if (unit.role === "Vehicle") return "vehicle";
  if (unit.role === "Cavalry") return "cavalry";
  return "infantry";
}

function getFilterSymbolName(role) {
  if (role === "all") return "grid";
  if (role === "HQ") return "command";
  if (role === "Battleline") return "shield";
  if (role === "Vehicle") return "vehicle";
  if (role === "Cavalry") return "cavalry";
  if (role === "EpicHero") return "epic";
  return "infantry";
}

const chapterThemes = {
  codex: { primary: "#2563eb", primaryHover: "#1d4ed8", accent: "#eab308", accentHover: "#ca8a04", background: "#0b0f19", panel: "#1e293b", inner: "#0f172a", hover: "#131d35", selected: "#14223a", border: "#334155", borderMuted: "#475569", heading: "#cbd5e1" },
  ultramarines: { primary: "#1675c1", primaryHover: "#105d9c", accent: "#d4b35e", accentHover: "#b8943d", background: "#091522", panel: "#132b40", inner: "#0b1d2d", hover: "#10263a", selected: "#173653", border: "#29465d", borderMuted: "#3b5c73", heading: "#d7e6f0" },
  imperial_fists: { primary: "#d69e16", primaryHover: "#ad7e0e", accent: "#f1cc55", accentHover: "#d2a92d", background: "#171307", panel: "#302812", inner: "#1d190d", hover: "#3a3014", selected: "#423416", border: "#534520", borderMuted: "#67572b", heading: "#f2e8c8" },
  salamanders: { primary: "#16854a", primaryHover: "#116838", accent: "#e26d36", accentHover: "#bd5125", background: "#09150e", panel: "#153324", inner: "#0c2116", hover: "#123421", selected: "#18432b", border: "#28543a", borderMuted: "#3b684e", heading: "#d4eadb" },
  raven_guard: { primary: "#4b5563", primaryHover: "#374151", accent: "#8fb7d8", accentHover: "#6b99bd", background: "#0b0e12", panel: "#202833", inner: "#121922", hover: "#242f3c", selected: "#293746", border: "#374453", borderMuted: "#4a5a69", heading: "#dbe4ec" },
  iron_hands: { primary: "#687684", primaryHover: "#515f6b", accent: "#d2753e", accentHover: "#ae5728", background: "#0d1114", panel: "#252b30", inner: "#161c20", hover: "#2a343a", selected: "#303c43", border: "#3b454c", borderMuted: "#515d65", heading: "#dce2e6" },
  white_scars: { primary: "#a8b5c0", primaryHover: "#8796a2", accent: "#c94b4b", accentHover: "#a93434", background: "#101316", panel: "#292f33", inner: "#191f23", hover: "#333b40", selected: "#3c464c", border: "#424c52", borderMuted: "#59666e", heading: "#edf0f2" },
  dark_angels: { primary: "#276449", primaryHover: "#1d4d37", accent: "#b6a15c", accentHover: "#938044", background: "#09120e", panel: "#17271f", inner: "#0e1b15", hover: "#1b3025", selected: "#203a2c", border: "#2b4838", borderMuted: "#3f5d4c", heading: "#d9e6dc" },
  blood_angels: { primary: "#a92332", primaryHover: "#841b27", accent: "#d4b35e", accentHover: "#b8943d", background: "#180b0e", panel: "#35171d", inner: "#211014", hover: "#401a22", selected: "#4b2029", border: "#572a32", borderMuted: "#70404a", heading: "#f0dfe1" },
  space_wolves: { primary: "#66849a", primaryHover: "#4e6b80", accent: "#c8ab70", accentHover: "#a88b54", background: "#0c1217", panel: "#202c35", inner: "#131e26", hover: "#293946", selected: "#304352", border: "#3b4e5b", borderMuted: "#526775", heading: "#dbe5eb" },
  black_templars: { primary: "#9b3035", primaryHover: "#772329", accent: "#d8d8d2", accentHover: "#b8bab7", background: "#101011", panel: "#262627", inner: "#181819", hover: "#303032", selected: "#38383a", border: "#414144", borderMuted: "#5b5b5f", heading: "#e5e5e2" },
  deathwatch: { primary: "#6b7280", primaryHover: "#525966", accent: "#bd4545", accentHover: "#963434", background: "#0b0c0f", panel: "#202226", inner: "#131519", hover: "#292c31", selected: "#32363d", border: "#3b3f46", borderMuted: "#555a63", heading: "#dfe1e5" }
};

function applyChapterTheme(chapterId) {
  const theme = chapterThemes[chapterId] || chapterThemes.codex;
  const root = document.documentElement;
  root.dataset.chapter = chapterId;
  root.style.setProperty("--primary", theme.primary);
  root.style.setProperty("--primary-hover", theme.primaryHover);
  root.style.setProperty("--accent", theme.accent);
  root.style.setProperty("--accent-hover", theme.accentHover);
  root.style.setProperty("--bg-color", theme.background);
  root.style.setProperty("--panel-bg", theme.panel);
  root.style.setProperty("--inner-bg", theme.inner);
  root.style.setProperty("--card-hover", theme.hover);
  root.style.setProperty("--selected-bg", theme.selected);
  root.style.setProperty("--border-color", theme.border);
  root.style.setProperty("--border-muted", theme.borderMuted);
  root.style.setProperty("--panel-heading", theme.heading);
}

const chapterExclusiveUnits = {
  ultramarines: ["guilliman", "calgar", "captain_titus", "uriel_ventris", "wardens_ultramar", "tigris", "cato_sicarius", "victrix_guard"],
  imperial_fists: ["lysander", "tor_garadon"],
  salamanders: ["adrax_agatone"],
  raven_guard: ["aethon_shaan", "kayvaan_shrike"],
  iron_hands: ["iron_father_feirros"],
  white_scars: ["suboden_khan"],
  blood_angels: masterUnits.filter(unit => unit.chapter === "blood_angels").map(unit => unit.id),
  dark_angels: masterUnits.filter(unit => unit.chapter === "dark_angels").map(unit => unit.id),
  black_templars: masterUnits.filter(unit => unit.chapter === "black_templars").map(unit => unit.id),
  space_wolves: masterUnits.filter(unit => unit.chapter === "space_wolves").map(unit => unit.id)
};

const unitInfo = {
  guilliman: "A named Ultramarines commander. His datasheet represents a powerful close-range combatant and army-support leader.",
  calgar: "An Ultramarines Chapter Master accompanied by Victrix Honour Guard; his roster entry includes his bodyguard models.",
  uriel_ventris: "Ultramarines Epic Hero; his roster entry can be attached to eligible infantry units.",
  wardens_ultramar: "Custom Ultramarines roster entry for the Wardens of Ultramar. Points value set to 115 as requested.",
  int_sq: "Battleline infantry for holding objectives.",
  ass_int: "Close-combat Battleline infantry suited to taking objectives.",
  hv_int: "Durable Gravis Battleline infantry.",
  aggressors: "Gravis assault infantry suited to close-range engagements.",
  eliminators: "Phobos marksmen suited to precision fire support.",
  eradicators: "Gravis infantry suited to engaging heavily armoured targets.",
  hellblasters: "Elite infantry that provides specialised fire support.",
  infiltrators: "Phobos screening infantry suited to forward deployment and denying enemy reinforcements near their position.",
  infil_sq: "Phobos screening infantry suited to forward deployment and denying enemy reinforcements near their position.",
  incursors: "Phobos reconnaissance infantry suited to forward operations and target marking.",
  scout_sq: "Light infantry that can screen, scout, and hold forward positions.",
  incept_sq: "Mobile jump-pack infantry suited to rapid deployment.",
  term_sq: "Heavily armoured infantry suited to holding key positions.",
  ball_dr: "Long-range fire-support Dreadnought.",
  red_dr: "A versatile Dreadnought that can support a range of battlefield roles.",
  land_raider: "A heavily armoured transport."
};

let currentRoster = [];
let currentRosterNotes = "";
let selectedInstanceId = null;
let draftRestoreFailed = false;
let undoHistory = [];
let redoHistory = [];
let pendingTextEdit = null;
let savedRosters = [];
let appDialogOnConfirm = null;
let appDialogOnCancel = null;
let appDialogReturnFocus = null;
let activeRoleFilter = "all";
let selectedDetachments = ["gladius_task_force"];
let currentChapter = "codex";
let currentForceDisposition = "take_and_hold";
let currentPointsLimit = 2000;

// DOM Elements
const catalogListEl = document.getElementById("catalogList");
const rosterListEl = document.getElementById("rosterList");
const configuratorWorkspaceEl = document.getElementById("configuratorWorkspace");
const searchBarEl = document.getElementById("searchBar");
const ptsTotalEl = document.getElementById("ptsTotal");
const unitTotalEl = document.getElementById("unitTotal");
const importFileEl = document.getElementById("importFile");
const selectedDetachmentListEl = document.getElementById("selectedDetachmentList");
const detachmentBudgetEl = document.getElementById("detachmentBudget");
const addDetachmentSelectEl = document.getElementById("addDetachmentSelect");
const detachmentInfoTitleEl = document.getElementById("detachmentInfoTitle");
const detachmentInfoDescriptionEl = document.getElementById("detachmentInfoDescription");
const chapterSelectEl = document.getElementById("chapterSelect");
const forceDispositionSelectEl = document.getElementById("forceDispositionSelect");
const chapterSymbolEl = document.getElementById("chapterSymbol");
const forceDispositionSymbolEl = document.getElementById("forceDispositionSymbol");
const armySetupSummaryEl = document.getElementById("armySetupSummary");
const unitOptionsHeadingEl = document.getElementById("unitOptionsHeading");
const customPointsLimitEl = document.getElementById("customPointsLimit");
const customLimitControlsEl = document.getElementById("customLimitControls");
const pointsLimitEl = document.getElementById("ptsLimit");
const relativeInfoContentEl = document.getElementById("relativeInfoContent");
const rosterRequirementsEl = document.getElementById("rosterRequirements");
const currentArmySummaryEl = document.getElementById("currentArmySummary");
const catalogSortEl = document.getElementById("catalogSort");
const hideAddedUnitsEl = document.getElementById("hideAddedUnits");
const rosterNotesEl = document.getElementById("rosterNotes");
const printRosterNotesEl = document.getElementById("printRosterNotes");
const draftStatusEl = document.getElementById("draftStatus");
const printRosterMetaEl = document.getElementById("printRosterMeta");
const savedRosterSelectEl = document.getElementById("savedRosterSelect");
const undoButtonEl = document.getElementById("btnUndo");
const redoButtonEl = document.getElementById("btnRedo");
const appDialogEl = document.getElementById("appDialog");
const appDialogMessageEl = document.getElementById("appDialogMessage");
const appDialogInputLabelEl = document.getElementById("appDialogInputLabel");
const appDialogInputLabelTextEl = document.getElementById("appDialogInputLabelText");
const appDialogInputEl = document.getElementById("appDialogInput");
const appDialogErrorEl = document.getElementById("appDialogError");
const appDialogConfirmButtonEl = document.getElementById("appDialogConfirm");
const appDialogCancelButtonEl = document.getElementById("appDialogCancel");

const DRAFT_STORAGE_KEY = "whDataArmyBuilderDraft";
const ROSTER_LIBRARY_KEY = "whDataSavedRosters";
const HISTORY_LIMIT = 50;

function init() {
  loadDraft();
  loadRosterLibrary();
  applyChapterTheme(currentChapter);
  Object.entries(chapters).forEach(([id, name]) => {
    const option = document.createElement("option");
    option.value = id;
    option.textContent = name;
    chapterSelectEl.appendChild(option);
  });
  chapterSelectEl.value = currentChapter;
  Object.entries(forceDispositions).forEach(([id, name]) => {
    const option = document.createElement("option");
    option.value = id;
    option.textContent = name;
    forceDispositionSelectEl.appendChild(option);
  });
  forceDispositionSelectEl.value = currentForceDisposition;
  updateSetupSymbols();

  syncSelectedDetachments();
  syncGameModeControls();
  pointsLimitEl.textContent = currentPointsLimit;
  renderRoster();
  renderConfigurator();
  
  // Event Listeners
  searchBarEl.addEventListener("input", filterUnits);
  catalogSortEl.addEventListener("change", filterUnits);
  hideAddedUnitsEl.addEventListener("change", filterUnits);
  rosterNotesEl.value = currentRosterNotes;
  rosterNotesEl.addEventListener("focus", beginTextEdit);
  rosterNotesEl.addEventListener("blur", finishTextEdit);
  rosterNotesEl.addEventListener("keydown", event => {
    if (event.key === "Escape") rosterNotesEl.blur();
  });
  rosterNotesEl.addEventListener("input", () => {
    currentRosterNotes = rosterNotesEl.value;
    saveDraft();
  });
  document.getElementById("btnSaveRoster").addEventListener("click", saveCurrentToLibrary);
  document.getElementById("btnLoadRoster").addEventListener("click", loadSelectedRoster);
  document.getElementById("btnDuplicateRoster").addEventListener("click", duplicateSelectedRoster);
  document.getElementById("btnDeleteRoster").addEventListener("click", deleteSelectedRoster);
  savedRosterSelectEl.addEventListener("change", updateRosterLibraryButtons);
  appDialogConfirmButtonEl.addEventListener("click", confirmAppDialog);
  appDialogCancelButtonEl.addEventListener("click", cancelAppDialog);
  appDialogEl.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      event.preventDefault();
      cancelAppDialog();
    } else if (event.key === "Enter" && event.target === appDialogInputEl) {
      event.preventDefault();
      confirmAppDialog();
    }
  });
  undoButtonEl.addEventListener("click", undoRosterChange);
  redoButtonEl.addEventListener("click", redoRosterChange);
  document.getElementById("btnExportJson").addEventListener("click", () => exportData('json'));
  document.getElementById("btnExportText").addEventListener("click", () => exportData('text'));
  document.getElementById("btnImportJson").addEventListener("click", () => importFileEl.click());
  document.getElementById("btnClearRoster").addEventListener("click", startNewRoster);
  document.getElementById("btnPrintRoster").addEventListener("click", () => window.print());
  importFileEl.addEventListener("change", importData);
  addDetachmentSelectEl.addEventListener("change", addSelectedDetachment);
  chapterSelectEl.addEventListener("change", changeChapter);
  forceDispositionSelectEl.addEventListener("change", changeForceDisposition);
  document.querySelectorAll(".game-mode-btn").forEach(button => {
    button.addEventListener("click", () => selectGameMode(button.dataset.limit));
  });
  document.getElementById("applyCustomLimit").addEventListener("click", applyCustomLimit);

  // Setup Filtering Tab click handlers
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach(btn => {
    btn.prepend(createSymbol(getFilterSymbolName(btn.dataset.role), "filter-symbol"));
    btn.addEventListener("click", function() {
      filterBtns.forEach(b => b.classList.remove("active"));
      this.classList.add("active");
      activeRoleFilter = this.getAttribute("data-role");
      filterUnits();
    });
  });

  document.querySelectorAll(".mobile-nav-btn").forEach(button => {
    button.addEventListener("click", () => activateMobilePanel(button.dataset.panel));
  });
  activateMobilePanel("panel-roster");
  window.setTimeout(() => {
    document.body.classList.add("header-shining");
    window.setTimeout(() => document.body.classList.remove("header-shining"), 900);
  }, 1000);
  window.setTimeout(() => document.body.classList.add("header-dismissed"), 2000);
}

function captureBuilderState() {
  return {
    chapter: currentChapter,
    forceDisposition: currentForceDisposition,
    selectedDetachments: [...selectedDetachments],
    pointsLimit: currentPointsLimit,
    rosterNotes: currentRosterNotes,
    selectedInstanceId,
    units: currentRoster.map(item => ({
      ...item,
      enhancement: item.enhancement ? { ...item.enhancement } : null,
      wargearSelections: cloneWargearSelections(item.wargearSelections)
    }))
  };
}

function getLeaderKeywordTypes(unitId) {
  return Object.entries(leaderKeywordTypes)
    .filter(([, unitIds]) => unitIds.includes(unitId))
    .map(([type]) => type);
}

function normalizeWargearName(name) {
  return String(name).toLowerCase().replace(/[^a-z0-9]/g, "");
}

function hasConflictingWargearSelection(item, group, selections = item.wargearSelections || {}) {
  return (group.exclusiveWith || []).some(groupId =>
    selections[groupId] && selections[groupId].option
  );
}

function getLeaderWargearLoadout(item, selections = item.wargearSelections || {}) {
  const inventory = leaderWargearInventory[item.unitId];
  if (!inventory) return { ranged: [], melee: [], other: [] };

  const groups = unitWargearOptions[item.unitId] || [];
  const replacedGear = new Set();
  groups.forEach(group => (group.replaces || []).forEach(name => {
    replacedGear.add(normalizeWargearName(name));
  }));
  const equipment = {
    ranged: (inventory.ranged || []).filter(name => !replacedGear.has(normalizeWargearName(name))),
    melee: (inventory.melee || []).filter(name => !replacedGear.has(normalizeWargearName(name))),
    other: (inventory.other || []).filter(name => !replacedGear.has(normalizeWargearName(name)))
  };
  const selectionItem = { ...item, wargearSelections: selections };

  groups.forEach(group => {
    if (hasConflictingWargearSelection(selectionItem, group, selections)) return;
    const selection = selections[group.id];
    const option = selection ? selection.option : group.defaultOption;
    const profile = group.loadouts && group.loadouts[option];
    if (!profile) {
      throw new Error("Missing leader wargear profile for " + option + " on " + item.unitId + ".");
    }
    ["ranged", "melee", "other"].forEach(category => {
      equipment[category].push(...(profile[category] || []));
    });
  });

  return equipment;
}

function getLeaderEquippedWargear(item, selections = item.wargearSelections || {}) {
  const equipment = getLeaderWargearLoadout(item, selections);
  return [...equipment.ranged, ...equipment.melee, ...equipment.other];
}

function canJoinAnotherLeader(firstUnitId, secondUnitId, bodyguardUnitId) {
  const firstRules = leaderEligibility[firstUnitId];
  const secondRules = leaderEligibility[secondUnitId];
  const firstTypes = getLeaderKeywordTypes(firstUnitId);
  const secondTypes = getLeaderKeywordTypes(secondUnitId);
  const firstAllowsPairing = firstRules && firstRules.canJoinWith &&
    firstRules.canJoinWith.some(type => secondTypes.includes(type));
  const secondAllowsPairing = secondRules && secondRules.canJoinWith &&
    secondRules.canJoinWith.some(type => firstTypes.includes(type));
  const firstAllowsSpecificPairing = firstRules && firstRules.canJoinWithSpecific &&
    firstRules.canJoinWithSpecific.some(pair =>
      pair.leaderUnitId === secondUnitId && pair.bodyguardUnitIds.includes(bodyguardUnitId)
    );
  const secondAllowsSpecificPairing = secondRules && secondRules.canJoinWithSpecific &&
    secondRules.canJoinWithSpecific.some(pair =>
      pair.leaderUnitId === firstUnitId && pair.bodyguardUnitIds.includes(bodyguardUnitId)
    );
  return Boolean(
    firstAllowsPairing ||
    secondAllowsPairing ||
    firstAllowsSpecificPairing ||
    secondAllowsSpecificPairing
  );
}

function canAttachLeaderToBodyguard(leader, bodyguard, alreadyAttachedLeaders = []) {
  const rules = leaderEligibility[leader.unitId];
  if (!rules || !rules.bodyguardUnitIds.includes(bodyguard.unitId) || leader === bodyguard) {
    return false;
  }
  const requirement = rules.bodyguardRequirements &&
    rules.bodyguardRequirements[bodyguard.unitId];
  if (requirement) {
    const requiredWargear = normalizeWargearName(requirement.requiredWargear);
    if (!getLeaderEquippedWargear(leader).some(name =>
      normalizeWargearName(name).includes(requiredWargear)
    )) return false;
  }
  if (alreadyAttachedLeaders.length === 0) return true;
  return alreadyAttachedLeaders.length === 1 &&
    canJoinAnotherLeader(leader.unitId, alreadyAttachedLeaders[0].unitId, bodyguard.unitId);
}

function sanitizeLeaderAttachments(roster) {
  const acceptedLeaders = new Map();
  roster.forEach(leader => {
    if (!leader.attachedToInstanceId) return;
    const bodyguard = roster.find(item => item.instanceId === leader.attachedToInstanceId);
    const alreadyAttached = bodyguard
      ? acceptedLeaders.get(bodyguard.instanceId) || []
      : [];
    if (!bodyguard || !canAttachLeaderToBodyguard(leader, bodyguard, alreadyAttached)) {
      leader.attachedToInstanceId = null;
      return;
    }
    alreadyAttached.push(leader);
    acceptedLeaders.set(bodyguard.instanceId, alreadyAttached);
  });
}

function updateHistoryButtons() {
  undoButtonEl.disabled = undoHistory.length === 0;
  redoButtonEl.disabled = redoHistory.length === 0;
  undoButtonEl.title = undoButtonEl.disabled ? "Make a roster change to enable Undo." : "Undo the last roster change.";
  redoButtonEl.title = redoButtonEl.disabled ? "Undo a change to enable Redo." : "Redo the undone roster change.";
}

function openAppDialog(message, options) {
  const settings = options || {};
  appDialogReturnFocus = document.activeElement;
  appDialogMessageEl.textContent = message;
  appDialogInputLabelEl.hidden = !settings.inputLabel;
  appDialogInputLabelTextEl.textContent = settings.inputLabel || "";
  appDialogInputEl.value = settings.initialValue || "";
  appDialogErrorEl.textContent = "";
  appDialogErrorEl.hidden = true;
  appDialogConfirmButtonEl.textContent = settings.confirmLabel || "Continue";
  appDialogCancelButtonEl.hidden = settings.showCancel === false;
  appDialogOnConfirm = settings.onConfirm;
  appDialogOnCancel = settings.onCancel || null;
  appDialogEl.hidden = false;
  if (settings.inputLabel) {
    appDialogInputEl.focus();
    appDialogInputEl.select();
  } else {
    appDialogConfirmButtonEl.focus();
  }
}

function closeAppDialog() {
  appDialogEl.hidden = true;
  appDialogOnConfirm = null;
  appDialogOnCancel = null;
  if (appDialogReturnFocus && appDialogReturnFocus.isConnected) {
    appDialogReturnFocus.focus();
  }
}

function confirmAppDialog() {
  const value = appDialogInputLabelEl.hidden ? null : appDialogInputEl.value.trim();
  if (appDialogInputLabelEl.hidden === false && !value) {
    appDialogErrorEl.textContent = "Enter a name to continue.";
    appDialogErrorEl.hidden = false;
    appDialogInputEl.focus();
    return;
  }
  const onConfirm = appDialogOnConfirm;
  closeAppDialog();
  if (onConfirm) onConfirm(value);
}

function cancelAppDialog() {
  const onCancel = appDialogOnCancel;
  closeAppDialog();
  if (onCancel) onCancel();
}

function requestAppConfirmation(message, confirmLabel, onConfirm, onCancel) {
  openAppDialog(message, { confirmLabel, onConfirm, onCancel });
}

function showAppMessage(message) {
  openAppDialog(message, { confirmLabel: "OK", showCancel: false });
}

function pushUndoSnapshot(snapshot = captureBuilderState()) {
  undoHistory.push(snapshot);
  if (undoHistory.length > HISTORY_LIMIT) undoHistory.shift();
  redoHistory = [];
  updateHistoryButtons();
}

function beginTextEdit() {
  pendingTextEdit = captureBuilderState();
}

function finishTextEdit() {
  if (!pendingTextEdit) return;
  const previous = pendingTextEdit;
  pendingTextEdit = null;
  if (JSON.stringify(previous) !== JSON.stringify(captureBuilderState())) {
    pushUndoSnapshot(previous);
  }
}

function restoreBuilderState(state) {
  currentChapter = state.chapter;
  currentForceDisposition = Object.prototype.hasOwnProperty.call(forceDispositions, state.forceDisposition)
    ? state.forceDisposition
    : "take_and_hold";
  selectedDetachments = sanitizeSelectedDetachments(
    state.selectedDetachments || [state.detachment || getDefaultDetachmentForChapter(currentChapter)],
    currentChapter
  );
  currentPointsLimit = state.pointsLimit;
  currentRosterNotes = state.rosterNotes;
  currentRoster = state.units.map(item => {
    const enhancementDetachmentId = getEnhancementDetachmentId(item.enhancement);
    const unit = masterUnits.find(option => option.id === item.unitId);
    const unitSize = unit ? getUnitModelCountData(unit, item.modelCount) : {};
    return {
      ...item,
      ...unitSize,
      enhancement: item.enhancement
        ? { ...item.enhancement, detachmentId: enhancementDetachmentId }
        : null,
      wargearSelections: normalizeWargearSelections(
        item.unitId,
        item.wargearSelections,
        unitSize.modelCount || item.modelCount
      )
    };
  });
  sanitizeLeaderAttachments(currentRoster);
  selectedInstanceId = currentRoster.some(item => item.instanceId === state.selectedInstanceId)
    ? state.selectedInstanceId
    : currentRoster.length ? currentRoster[0].instanceId : null;
  chapterSelectEl.value = currentChapter;
  forceDispositionSelectEl.value = currentForceDisposition;
  applyChapterTheme(currentChapter);
  updateSetupSymbols();
  syncSelectedDetachments();
  customPointsLimitEl.value = String(currentPointsLimit);
  syncGameModeControls();
  pointsLimitEl.textContent = currentPointsLimit;
  rosterNotesEl.value = currentRosterNotes;
  renderRoster();
  renderConfigurator();
}

function undoRosterChange() {
  if (undoHistory.length === 0) return;
  redoHistory.push(captureBuilderState());
  restoreBuilderState(undoHistory.pop());
  updateHistoryButtons();
}

function redoRosterChange() {
  if (redoHistory.length === 0) return;
  undoHistory.push(captureBuilderState());
  restoreBuilderState(redoHistory.pop());
  updateHistoryButtons();
}

function activateMobilePanel(panelId) {
  document.querySelectorAll(".mobile-nav-btn").forEach(button => {
    const active = button.dataset.panel === panelId;
    button.classList.toggle("active", active);
    button.setAttribute("aria-selected", String(active));
  });
  document.querySelectorAll(".main-layout > .panel").forEach(panel => {
    panel.classList.toggle("mobile-panel-active", panel.id === panelId);
  });
}

function showSelectedUnitOptions() {
  if (window.matchMedia("(max-width: 1100px)").matches) {
    activateMobilePanel("panel-options");
  }
}

function getRosterLibraryState() {
  return captureBuilderState();
}

function saveRosterLibrary() {
  try {
    localStorage.setItem(ROSTER_LIBRARY_KEY, JSON.stringify(savedRosters));
    showDraftStatus("Saved roster library updated.");
    return true;
  } catch (error) {
    showDraftStatus("Could not save roster library: " + error.message, true);
    return false;
  }
}

function loadRosterLibrary() {
  try {
    const stored = localStorage.getItem(ROSTER_LIBRARY_KEY);
    if (!stored) {
      renderRosterLibraryOptions();
      return;
    }
    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) throw new Error("The saved roster library is malformed.");
    savedRosters = parsed.filter(item =>
      item && typeof item.id === "string" && typeof item.name === "string" &&
      item.state && Array.isArray(item.state.units)
    );
    renderRosterLibraryOptions();
  } catch (error) {
    showDraftStatus("Could not load saved rosters: " + error.message, true);
    renderRosterLibraryOptions();
  }
}

function renderRosterLibraryOptions(selectedId = savedRosterSelectEl.value) {
  savedRosterSelectEl.innerHTML = "";
  if (savedRosters.length === 0) {
    savedRosterSelectEl.add(new Option("No saved rosters", ""));
    savedRosterSelectEl.disabled = true;
  } else {
    savedRosterSelectEl.disabled = false;
    savedRosters.forEach(roster => {
      savedRosterSelectEl.add(new Option(roster.name, roster.id));
    });
    if (savedRosters.some(roster => roster.id === selectedId)) {
      savedRosterSelectEl.value = selectedId;
    }
  }
  updateRosterLibraryButtons();
}

function updateRosterLibraryButtons() {
  const hasSavedRoster = savedRosters.some(roster => roster.id === savedRosterSelectEl.value);
  ["btnLoadRoster", "btnDuplicateRoster", "btnDeleteRoster"].forEach(id => {
    const button = document.getElementById(id);
    button.disabled = !hasSavedRoster;
    button.title = hasSavedRoster ? "" : "Save a roster first.";
  });
  document.getElementById("rosterLibraryHint").textContent = hasSavedRoster
    ? "Save Current stores a named copy. Loading replaces the active draft; use Undo to restore it."
    : "Save Current asks for a roster name. Save a roster to enable Load, Duplicate, and Delete.";
}

function saveCurrentToLibrary() {
  const suggestedName = savedRosterSelectEl.selectedOptions[0] &&
    savedRosterSelectEl.selectedOptions[0].value
    ? savedRosterSelectEl.selectedOptions[0].textContent + " copy"
    : "My Space Marine Roster";
  openAppDialog("Name this saved roster:", {
    inputLabel: "Roster name",
    initialValue: suggestedName,
    confirmLabel: "Save roster",
    onConfirm: name => addRosterToLibrary(name)
  });
}

function addRosterToLibrary(name) {
  const id = "roster_" + Date.now() + "_" + Math.floor(Math.random() * 10000);
  savedRosters.push({ id, name, state: getRosterLibraryState() });
  if (saveRosterLibrary()) renderRosterLibraryOptions(id);
  else savedRosters.pop();
}

function loadSelectedRoster() {
  const saved = savedRosters.find(roster => roster.id === savedRosterSelectEl.value);
  if (!saved) {
    showDraftStatus("Select a saved roster to load.", true);
    return;
  }
  requestAppConfirmation(
    "Load \"" + saved.name + "\"? This replaces the active draft. You can use Undo to restore it.",
    "Load roster",
    () => {
      pushUndoSnapshot();
      draftRestoreFailed = false;
      restoreBuilderState(saved.state);
      showDraftStatus("Loaded saved roster: " + saved.name + ".");
    }
  );
}

function duplicateSelectedRoster() {
  const saved = savedRosters.find(roster => roster.id === savedRosterSelectEl.value);
  if (!saved) {
    showDraftStatus("Select a saved roster to duplicate.", true);
    return;
  }
  openAppDialog("Name the duplicate roster:", {
    inputLabel: "Roster name",
    initialValue: saved.name + " copy",
    confirmLabel: "Create duplicate",
    onConfirm: name => addRosterDuplicate(saved, name)
  });
}

function addRosterDuplicate(saved, name) {
  const id = "roster_" + Date.now() + "_" + Math.floor(Math.random() * 10000);
  const instanceIds = new Map(saved.state.units.map((item, index) => [
    item.instanceId,
    id + "_unit_" + index
  ]));
  const state = {
    ...saved.state,
    units: saved.state.units.map(item => ({
      ...item,
      instanceId: instanceIds.get(item.instanceId),
      attachedToInstanceId: instanceIds.get(item.attachedToInstanceId) || null
    }))
  };
  savedRosters.push({ id, name, state });
  if (saveRosterLibrary()) renderRosterLibraryOptions(id);
  else savedRosters.pop();
}

function deleteSelectedRoster() {
  const saved = savedRosters.find(roster => roster.id === savedRosterSelectEl.value);
  if (!saved) {
    showDraftStatus("Select a saved roster to delete.", true);
    return;
  }
  requestAppConfirmation(
    "Delete the saved roster \"" + saved.name + "\"? This cannot be undone.",
    "Delete roster",
    () => {
      const index = savedRosters.findIndex(roster => roster.id === saved.id);
      if (index < 0) return;
      const [removed] = savedRosters.splice(index, 1);
      if (saveRosterLibrary()) {
        renderRosterLibraryOptions();
      } else {
        savedRosters.splice(index, 0, removed);
        renderRosterLibraryOptions(removed.id);
      }
    }
  );
}

function showDraftStatus(message, isError = false) {
  draftStatusEl.textContent = message;
  draftStatusEl.classList.toggle("has-error", isError);
}

function loadDraft() {
  try {
    const savedDraft = localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!savedDraft) return;

    const draft = JSON.parse(savedDraft);
    if (draft.version !== 1 || !Array.isArray(draft.units)) {
      throw new Error("The saved draft has an unsupported format.");
    }

    currentChapter = Object.prototype.hasOwnProperty.call(chapters, draft.chapter)
      ? draft.chapter
      : "codex";
    currentForceDisposition = Object.prototype.hasOwnProperty.call(forceDispositions, draft.forceDisposition)
      ? draft.forceDisposition
      : "take_and_hold";
    selectedDetachments = sanitizeSelectedDetachments(
      draft.selectedDetachments || [draft.detachment || getDefaultDetachmentForChapter(currentChapter)],
      currentChapter
    );
    currentPointsLimit = Number.isSafeInteger(draft.pointsLimit) && draft.pointsLimit > 0
      ? draft.pointsLimit
      : 2000;
    customPointsLimitEl.value = String(currentPointsLimit);
    currentRosterNotes = typeof draft.rosterNotes === "string" ? draft.rosterNotes : "";

    const assignedEnhancements = new Set();
    currentRoster = draft.units.reduce((restored, savedItem, index) => {
      const unit = masterUnits.find(option => option.id === savedItem.unitId);
      if (!unit || !isUnitAvailableForChapter(unit.id, currentChapter)) return restored;

      const canBeWarlord = unit.role === "HQ" || unit.canBeWarlord === true;
      const canTakeEnhancement = unit.role === "HQ" && !unit.isEpicHero;
      const unitSize = getUnitModelCountData(unit, savedItem.modelCount);
      const enhancementDetachmentId = getEnhancementDetachmentId(savedItem.enhancement);
      const enhancement = canTakeEnhancement && savedItem.enhancement &&
        selectedDetachments.includes(enhancementDetachmentId)
        ? detachments[enhancementDetachmentId].enhancements.find(option =>
          option.name === savedItem.enhancement.name && !assignedEnhancements.has(option.name)
        )
        : null;
      if (enhancement) assignedEnhancements.add(enhancement.name);

      restored.push({
        instanceId: typeof savedItem.instanceId === "string" && savedItem.instanceId
          ? savedItem.instanceId
          : "draft_" + Date.now() + "_" + index,
        unitId: unit.id,
        ...unitSize,
        role: unit.role,
        canBeWarlord,
        canTakeEnhancement,
        chapter: unit.chapter || null,
        isWarlord: canBeWarlord && savedItem.isWarlord === true,
        enhancement: enhancement
          ? { ...enhancement, detachmentId: enhancementDetachmentId }
          : null,
        wargearSelections: normalizeWargearSelections(
          unit.id,
          savedItem.wargearSelections,
          unitSize.modelCount
        ),
        notes: typeof savedItem.notes === "string" ? savedItem.notes : "",
        attachedToInstanceId: typeof savedItem.attachedToInstanceId === "string"
          ? savedItem.attachedToInstanceId
          : null
      });
      return restored;
    }, []);

    const firstWarlord = currentRoster.findIndex(item => item.isWarlord);
    currentRoster.forEach((item, index) => {
      item.isWarlord = item.canBeWarlord && index === firstWarlord;
    });
    sanitizeLeaderAttachments(currentRoster);
    selectedInstanceId = currentRoster.some(item => item.instanceId === draft.selectedInstanceId)
      ? draft.selectedInstanceId
      : currentRoster.length > 0 ? currentRoster[0].instanceId : null;
    showDraftStatus("Saved draft restored.");
  } catch (error) {
    currentRoster = [];
    currentRosterNotes = "";
    selectedInstanceId = null;
    draftRestoreFailed = true;
    showDraftStatus("Could not restore the saved draft: " + error.message, true);
  }
}

function saveDraft() {
  if (draftRestoreFailed) {
    showDraftStatus("Saved draft could not be read. Use New Roster or import a roster to replace it.", true);
    return;
  }

  try {
    localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify({
      version: 1,
      chapter: currentChapter,
      forceDisposition: currentForceDisposition,
      selectedDetachments,
      pointsLimit: currentPointsLimit,
      rosterNotes: currentRosterNotes,
      selectedInstanceId,
      units: currentRoster.map(item => ({
        instanceId: item.instanceId,
        unitId: item.unitId,
        modelCount: item.modelCount,
        isWarlord: item.isWarlord,
        enhancement: item.enhancement,
        wargearSelections: cloneWargearSelections(item.wargearSelections),
        notes: item.notes || "",
        attachedToInstanceId: item.attachedToInstanceId || null
      }))
    }));
    showDraftStatus("Draft saved in this browser.");
  } catch (error) {
    showDraftStatus("Could not save this draft: " + error.message, true);
  }
}

function renderCatalog(unitArray) {
  catalogListEl.innerHTML = "";
  const addedUnitIds = new Set(currentRoster.map(item => item.unitId));
  const visibleUnits = unitArray
    .filter(unit => !hideAddedUnitsEl.checked || !addedUnitIds.has(unit.id))
    .sort((a, b) => {
      if (catalogSortEl.value === "points-asc") {
        return a.points - b.points || a.name.localeCompare(b.name);
      }
      if (catalogSortEl.value === "points-desc") {
        return b.points - a.points || a.name.localeCompare(b.name);
      }
      return a.name.localeCompare(b.name);
    });

  if (visibleUnits.length === 0) {
    catalogListEl.innerHTML = '<p class="placeholder-text">No units match these filters.</p>';
    return;
  }

  visibleUnits.forEach(unit => {
    const div = document.createElement("div");
    div.className = "unit-card";
    div.addEventListener("click", () => addToRoster(unit));
    
    // Determine the raw label text first
    let rawLabel = unit.role;
    if (unit.isEpicHero) {
      rawLabel = "Epic Hero";
    } else if (unit.role === "HQ") {
      rawLabel = "Command";
    }

    // .toUpperCase() forces uniform, crisp uppercase styling across all tags
    const cleanLabel = rawLabel.toUpperCase();

    const heading = document.createElement("h3");
    heading.textContent = unit.name;
    const meta = document.createElement("div");
    meta.className = "meta";
    const roleTag = document.createElement("span");
    roleTag.className = "unit-role-tag";
    roleTag.appendChild(createSymbol(getUnitSymbolName(unit), "unit-role-symbol"));
    roleTag.appendChild(document.createTextNode("[" + cleanLabel + "]"));
    const points = document.createElement("strong");
    points.textContent = unit.points + " pts";
    meta.appendChild(roleTag);
    meta.appendChild(points);
    div.appendChild(heading);
    div.appendChild(meta);
    if (Array.isArray(unit.modelCounts)) {
      const sizeHint = document.createElement("p");
      sizeHint.className = "model-count-hint";
      sizeHint.textContent = "Available sizes: " + unit.modelCounts.join(" or ") + " models";
      div.appendChild(sizeHint);
    }
    if (addedUnitIds.has(unit.id)) {
      const addedLabel = document.createElement("span");
      addedLabel.className = "catalog-added-label";
      addedLabel.textContent = "In roster";
      div.appendChild(addedLabel);
    }
    catalogListEl.appendChild(div);
  });
}

function filterUnits() {
  const term = searchBarEl.value.toLowerCase();
  
  const filtered = getAvailableUnits().filter(u => {
    // 1. Text Search Filter
    const matchesText = u.name.toLowerCase().includes(term);
    
    // 2. Role Category Filter
    let matchesRole = false;
    if (activeRoleFilter === "all") {
      matchesRole = true;
    } else if (activeRoleFilter === "Infantry") {
      matchesRole = ["Elite", "Infiltrator", "Fast Attack", "Infantry"].includes(u.role);
    } else if (activeRoleFilter === "EpicHero") {
      matchesRole = u.isEpicHero === true;
    } else if (activeRoleFilter.includes("/")) {
      // Handles bundled "Infiltrator/Elite/Fast Attack" category
      matchesRole = activeRoleFilter.split("/").includes(u.role);
    } else {
      matchesRole = (u.role === activeRoleFilter);
    }

    return matchesText && matchesRole;
  });

  renderCatalog(filtered);
}

function getAvailableUnits() {
  const allChapterUnitIds = Object.values(chapterExclusiveUnits).flat();
  return masterUnits.filter(unit => {
    if (currentChapter === "codex") {
      return !unit.chapter && !allChapterUnitIds.includes(unit.id);
    }
    const selectedChapterUnits = chapterExclusiveUnits[currentChapter] || [];
    return !unit.chapter && !allChapterUnitIds.includes(unit.id) ||
      unit.chapter === currentChapter ||
      selectedChapterUnits.includes(unit.id);
  });
}

function isDetachmentAvailableForChapter(detachmentId, chapterId) {
  const detachment = detachments[detachmentId];
  return Boolean(detachment && (!detachment.chapter || detachment.chapter === chapterId));
}

function getDefaultDetachmentForChapter(chapterId) {
  if (isDetachmentAvailableForChapter("gladius_task_force", chapterId)) {
    return "gladius_task_force";
  }
  const availableDetachment = Object.keys(detachments).find(id => isDetachmentAvailableForChapter(id, chapterId));
  return availableDetachment || "";
}

function getDetachmentPointsLimit() {
  return currentPointsLimit <= 1000 ? 2 : 3;
}

function getUnitModelCountData(unit, requestedModelCount) {
  if (!Array.isArray(unit.modelCounts)) {
    return { name: unit.name, points: unit.points };
  }
  const defaultModelCount = unit.defaultModelCount;
  const modelCount = unit.modelCounts.includes(Number(requestedModelCount))
    ? Number(requestedModelCount)
    : defaultModelCount;
  if (
    !Number.isSafeInteger(defaultModelCount) ||
    defaultModelCount <= 0 ||
    !unit.modelCounts.includes(defaultModelCount) ||
    !Number.isSafeInteger(modelCount) ||
    !Number.isFinite(unit.points)
  ) {
    throw new Error("Invalid model-count data for " + unit.name + ".");
  }
  const scaledPoints = Math.round(unit.points * modelCount / defaultModelCount);
  const points = unit.modelCountPoints &&
    Object.prototype.hasOwnProperty.call(unit.modelCountPoints, modelCount)
    ? unit.modelCountPoints[modelCount]
    : scaledPoints;
  if (!Number.isSafeInteger(points) || points < 0) {
    throw new Error("Invalid model-count point cost for " + unit.name + ".");
  }
  return {
    modelCount,
    name: unit.name,
    points
  };
}

function getMaxWargearSelectionCount(item, group, selections = item.wargearSelections || {}) {
  if (group.modelIndex && group.modelIndex > item.modelCount) return 0;

  const configuredMaximum = group.maxSelectionsByModelCount;
  let maximum = configuredMaximum &&
    Number.isSafeInteger(configuredMaximum[item.modelCount])
    ? configuredMaximum[item.modelCount]
    : 1;

  if (group.selectionPool) {
    const poolMaximums = group.poolMaxSelectionsByModelCount;
    const poolMaximum = poolMaximums &&
      Number.isSafeInteger(poolMaximums[item.modelCount])
      ? poolMaximums[item.modelCount]
      : maximum;
    const groups = unitWargearOptions[item.unitId] || [];
    const otherSelections = groups.reduce((total, otherGroup) => {
      if (otherGroup.id === group.id || otherGroup.selectionPool !== group.selectionPool) return total;
      const selection = selections[otherGroup.id];
      return total + (selection && Number.isSafeInteger(selection.count) ? selection.count : 0);
    }, 0);
    maximum = Math.min(maximum, Math.max(0, poolMaximum - otherSelections));
  }

  return maximum;
}

function normalizeWargearSelections(unitId, selections, modelCount) {
  if (!selections || typeof selections !== "object" || Array.isArray(selections)) return {};

  const item = { unitId, modelCount, wargearSelections: {} };
  (unitWargearOptions[unitId] || []).forEach(group => {
    const selection = selections[group.id];
    if (
      !selection ||
      typeof selection.option !== "string" ||
      !group.options.includes(selection.option) ||
      hasConflictingWargearSelection(item, group)
    ) return;

    const count = Number.isSafeInteger(selection.count) ? selection.count : 1;
    const maximum = getMaxWargearSelectionCount(item, group, item.wargearSelections);
    if (count < 1 || count > maximum) return;
    item.wargearSelections[group.id] = { option: selection.option, count };
    if (hasInvalidWargearSelections(item, modelCount)) {
      delete item.wargearSelections[group.id];
    }
  });
  return item.wargearSelections;
}

function cloneWargearSelections(selections) {
  return Object.keys(selections || {}).reduce((copy, groupId) => {
    copy[groupId] = { ...selections[groupId] };
    return copy;
  }, {});
}

function hasInvalidWargearSelections(item, modelCount) {
  const selections = item.wargearSelections || {};
  const resizedItem = { ...item, modelCount };
  const groups = unitWargearOptions[item.unitId] || [];
  if (groups.some(group =>
    selections[group.id] && hasConflictingWargearSelection(resizedItem, group, selections)
  )) return true;
  if (groups.some(group => {
    const selection = selections[group.id];
    return selection && (
      !group.options.includes(selection.option) ||
      !Number.isSafeInteger(selection.count) ||
      selection.count < 1 ||
      selection.count > getMaxWargearSelectionCount(resizedItem, group, selections)
    );
  })) return true;

  const inventory = leaderWargearInventory[item.unitId];
  if (!inventory || !inventory.maxGearCounts) return false;
  const equipment = getLeaderEquippedWargear(resizedItem, selections)
    .map(normalizeWargearName);
  return Object.entries(inventory.maxGearCounts).some(([name, maximum]) => {
    const gearName = normalizeWargearName(name);
    return equipment.filter(equippedName => equippedName.includes(gearName)).length > maximum;
  });
}

function getWargearSelectionSummary(item) {
  return (unitWargearOptions[item.unitId] || [])
    .map(group => {
      const selection = item.wargearSelections && item.wargearSelections[group.id];
      return selection
        ? group.name + " -> " + selection.option +
          (selection.count > 1 ? " (" + selection.count + " models)" : "")
        : "";
    })
    .filter(Boolean);
}

function createWargearControls(group, item) {
  const currentSelection = item.wargearSelections &&
    item.wargearSelections[group.id];
  const maximum = getMaxWargearSelectionCount(item, group);
  const controls = document.createElement("div");
  controls.className = "wargear-controls";
  const optionSelect = document.createElement("select");
  optionSelect.setAttribute("aria-label", group.name);
  optionSelect.add(new Option(group.defaultOption || "Choose an option", ""));
  group.options.forEach(optionName => {
    optionSelect.add(new Option(optionName, optionName, false,
      Boolean(currentSelection && currentSelection.option === optionName)));
  });
  optionSelect.disabled = (maximum === 0 && !currentSelection) ||
    (hasConflictingWargearSelection(item, group) && !currentSelection);
  optionSelect.addEventListener("change", event => {
    const existingCount = currentSelection ? currentSelection.count : 0;
    updateWargearSelection(
      item.instanceId,
      group.id,
      event.target.value,
      group.maxSelectionsByModelCount ? Math.max(existingCount, 1) : 1
    );
  });
  controls.appendChild(optionSelect);

  if (maximum > 1) {
    const countLabel = document.createElement("label");
    countLabel.className = "wargear-count";
    countLabel.textContent = "Models";
    const countInput = document.createElement("input");
    countInput.type = "number";
    countInput.min = "0";
    countInput.max = String(maximum);
    countInput.step = "1";
    countInput.value = String(currentSelection ? currentSelection.count : 0);
    countInput.disabled = !currentSelection;
    countInput.setAttribute("aria-label", "Models using " + group.name);
    countInput.addEventListener("change", event => {
      const count = Number(event.target.value);
      updateWargearSelection(
        item.instanceId,
        group.id,
        count === 0 ? "" : currentSelection && currentSelection.option,
        count
      );
    });
    countLabel.appendChild(countInput);
    controls.appendChild(countLabel);
  }

  return controls;
}

function renderVehicleWargearItem(item, entry, groupsById) {
  const row = document.createElement("li");
  if (typeof entry === "string") {
    row.className = "vehicle-wargear-fixed";
    row.textContent = entry;
    return row;
  }

  const group = groupsById[entry.groupId];
  if (!group) {
    throw new Error("Missing vehicle wargear group " + entry.groupId + " for " + item.unitId + ".");
  }
  if (group.modelIndex && group.modelIndex > item.modelCount) return null;

  row.className = "vehicle-wargear-choice";
  const groupLabel = document.createElement("span");
  groupLabel.className = "vehicle-wargear-slot-label";
  groupLabel.textContent = group.name;
  row.appendChild(groupLabel);
  if (group.rule) {
    const rule = document.createElement("small");
    rule.className = "wargear-rule";
    rule.textContent = group.rule;
    row.appendChild(rule);
  }
  row.appendChild(createWargearControls(group, item));
  return row;
}

function renderVehicleWargear(item, section) {
  const inventory = vehicleWargearInventory[item.unitId];
  if (!inventory) {
    throw new Error("Missing vehicle wargear inventory for " + item.unitId + ".");
  }

  const groupsById = (unitWargearOptions[item.unitId] || []).reduce((groups, group) => {
    groups[group.id] = group;
    return groups;
  }, {});
  const equipment = {
    ranged: (inventory.ranged || []).slice(),
    melee: (inventory.melee || []).slice(),
    other: (inventory.other || []).slice()
  };

  if (inventory.loadoutGroup) {
    const group = groupsById[inventory.loadoutGroup];
    if (!group || !group.loadouts) {
      throw new Error("Missing combined loadout data for " + item.unitId + ".");
    }
    const loadout = item.wargearSelections &&
      item.wargearSelections[group.id];
    const loadoutName = loadout ? loadout.option : group.defaultOption;
    const profile = group.loadouts[loadoutName];
    if (!profile) {
      throw new Error("Missing weapon profile for " + loadoutName + " on " + item.unitId + ".");
    }

    const loadoutSection = document.createElement("div");
    loadoutSection.className = "wargear-option-group vehicle-loadout-control";
    addInfoText(loadoutSection, "h4", group.name);
    loadoutSection.appendChild(createWargearControls(group, item));
    section.appendChild(loadoutSection);
    ["ranged", "melee", "other"].forEach(category => {
      equipment[category].push(...(profile[category] || []));
    });
  }

  [
    { key: "ranged", title: "Ranged weapons" },
    { key: "melee", title: "Melee weapons" },
    { key: "other", title: "Other wargear" }
  ].forEach(category => {
    const entries = equipment[category.key];
    if (category.key === "other" && entries.length === 0) return;

    addInfoText(section, "h4", category.title);
    const list = document.createElement("ul");
    list.className = "vehicle-wargear-list";
    if (entries.length === 0) {
      const emptyRow = document.createElement("li");
      emptyRow.className = "vehicle-wargear-empty";
      emptyRow.textContent = "None";
      list.appendChild(emptyRow);
    } else {
      entries.forEach(entry => {
        const row = renderVehicleWargearItem(item, entry, groupsById);
        if (row) list.appendChild(row);
      });
    }
    section.appendChild(list);
  });
}

function renderLeaderWargear(item, section) {
  const inventory = leaderWargearInventory[item.unitId];
  if (!inventory) {
    throw new Error("Missing leader wargear inventory for " + item.unitId + ".");
  }

  const equipment = getLeaderWargearLoadout(item);
  [
    { key: "ranged", title: "Ranged weapons" },
    { key: "melee", title: "Melee weapons" },
    { key: "other", title: "Other wargear" }
  ].forEach(category => {
    const entries = equipment[category.key];
    if (category.key === "other" && entries.length === 0) return;

    addInfoText(section, "h4", category.title);
    const list = document.createElement("ul");
    list.className = "vehicle-wargear-list";
    if (entries.length === 0) {
      const emptyRow = document.createElement("li");
      emptyRow.className = "vehicle-wargear-empty";
      emptyRow.textContent = "None";
      list.appendChild(emptyRow);
    } else {
      entries.forEach(entry => {
        const row = document.createElement("li");
        row.className = "vehicle-wargear-fixed";
        row.textContent = entry;
        list.appendChild(row);
      });
    }
    section.appendChild(list);
  });

  const groups = unitWargearOptions[item.unitId] || [];
  if (groups.length === 0) return;
  addInfoText(section, "h4", "Wargear options");
  groups.forEach(group => {
    const groupDiv = document.createElement("div");
    groupDiv.className = "wargear-option-group";
    addInfoText(groupDiv, "h4", group.name);
    if (group.rule) addInfoText(groupDiv, "small", group.rule, "wargear-rule");
    if (hasConflictingWargearSelection(item, group)) {
      addInfoText(groupDiv, "small", "Clear the other selected option before using this loadout.", "wargear-rule");
    }
    groupDiv.appendChild(createWargearControls(group, item));
    section.appendChild(groupDiv);
  });
}

function getDetachmentPointTotal(detachmentIds = selectedDetachments) {
  return detachmentIds.reduce((total, id) => total + detachmentPointCosts[id], 0);
}

function sanitizeSelectedDetachments(detachmentIds, chapterId) {
  const validDetachments = [];
  (Array.isArray(detachmentIds) ? detachmentIds : []).forEach(id => {
    if (
      Object.prototype.hasOwnProperty.call(detachments, id) &&
      isDetachmentAvailableForChapter(id, chapterId) &&
      !validDetachments.includes(id)
    ) {
      validDetachments.push(id);
    }
  });
  return validDetachments;
}

function getEnhancementDetachmentId(enhancement) {
  if (!enhancement) return "";
  const savedDetachmentId = enhancement.detachmentId;
  if (
    selectedDetachments.includes(savedDetachmentId) &&
    detachments[savedDetachmentId].enhancements.some(option => option.name === enhancement.name)
  ) {
    return savedDetachmentId;
  }
  return selectedDetachments.find(id =>
    detachments[id].enhancements.some(option => option.name === enhancement.name)
  ) || "";
}

function syncSelectedDetachments() {
  selectedDetachments = sanitizeSelectedDetachments(
    selectedDetachments,
    currentChapter
  );
  updateDetachmentInfo();
  renderDetachmentSelection();
  updateArmySetupSummary();
}

function updateArmySetupSummary() {
  const detachmentCount = selectedDetachments.length;
  armySetupSummaryEl.textContent = chapters[currentChapter] + " | " +
    forceDispositions[currentForceDisposition] + " | " +
    currentPointsLimit.toLocaleString() + " pts | " +
    detachmentCount + (detachmentCount === 1 ? " detachment" : " detachments");
}

function updateSetupSymbols() {
  chapterSymbolEl.replaceChildren(
    createSymbol(chapterSymbols[currentChapter] || "shield", "field-symbol-icon")
  );
  forceDispositionSymbolEl.replaceChildren(
    createSymbol(dispositionSymbols[currentForceDisposition] || "flag", "field-symbol-icon")
  );
}

function renderDetachmentSelection() {
  const pointsLimit = getDetachmentPointsLimit();
  const pointsUsed = getDetachmentPointTotal();
  detachmentBudgetEl.textContent = pointsUsed + " / " + pointsLimit + " detachment points";
  detachmentBudgetEl.classList.toggle("points-alert", pointsUsed > pointsLimit);
  detachmentBudgetEl.classList.toggle("points-good", pointsUsed <= pointsLimit);

  selectedDetachmentListEl.innerHTML = "";
  selectedDetachments.forEach(id => {
    const detachment = detachments[id];
    if (!detachment) return;
    const item = document.createElement("li");
    const name = document.createElement("span");
    name.textContent = detachment.name + " (" + detachmentPointCosts[id] + " DP)";
    item.appendChild(name);
    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.textContent = "Remove";
    removeButton.setAttribute("aria-label", "Remove " + detachment.name);
    removeButton.addEventListener("click", () => removeSelectedDetachment(id));
    item.appendChild(removeButton);
    selectedDetachmentListEl.appendChild(item);
  });

  addDetachmentSelectEl.innerHTML = "";
  addDetachmentSelectEl.add(new Option("Select a detachment to add", ""));
  const availableDetachments = Object.entries(detachments)
    .filter(([id]) =>
      isDetachmentAvailableForChapter(id, currentChapter) &&
      !selectedDetachments.includes(id)
    );
  availableDetachments.forEach(([id, detachment]) => {
    const option = new Option(
      detachment.name + " (" + detachmentPointCosts[id] + " DP)",
      id
    );
    option.disabled = pointsUsed + detachmentPointCosts[id] > pointsLimit;
    addDetachmentSelectEl.add(option);
  });
  addDetachmentSelectEl.disabled = !availableDetachments.some(([id]) =>
    pointsUsed + detachmentPointCosts[id] <= pointsLimit
  );
}

function updateDetachmentInfo() {
  detachmentInfoTitleEl.textContent = selectedDetachments.length
    ? selectedDetachments.length + " selected"
    : "None selected";
  detachmentInfoDescriptionEl.textContent = selectedDetachments.length
    ? selectedDetachments.map(id => detachments[id].name + ": " + detachmentDescriptions[id]).join(" ")
    : "Add at least one detachment to build a roster.";
}

function isUnitAvailableForChapter(unitId, chapterId) {
  const unit = masterUnits.find(option => option.id === unitId);
  if (!unit) return false;
  const exclusiveIds = Object.values(chapterExclusiveUnits).flat();
  if (chapterId === "codex") return !unit.chapter && !exclusiveIds.includes(unit.id);
  return (!unit.chapter && !exclusiveIds.includes(unit.id)) ||
    unit.chapter === chapterId ||
    (chapterExclusiveUnits[chapterId] || []).includes(unit.id);
}

function changeChapter(event) {
  const nextChapter = event.target.value;
  const removedUnits = currentRoster.filter(item => !isUnitAvailableForChapter(item.unitId, nextChapter));
  const unavailableSelectedDetachments = selectedDetachments.filter(id =>
    !isDetachmentAvailableForChapter(id, nextChapter)
  );
  const enhancementsFromUnavailableDetachments = currentRoster.filter(item =>
    item.enhancement &&
    !isDetachmentAvailableForChapter(
      getEnhancementDetachmentId(item.enhancement),
      nextChapter
    )
  );
  const changeDetails = [];
  if (removedUnits.length > 0) {
    changeDetails.push("remove " + removedUnits.length + " chapter-specific unit(s) unavailable in " + chapters[nextChapter]);
  }
  if (enhancementsFromUnavailableDetachments.length > 0) {
    changeDetails.push("remove enhancements from detachments unavailable in " + chapters[nextChapter]);
  }
  if (unavailableSelectedDetachments.length > 0) {
    changeDetails.push("remove " + unavailableSelectedDetachments.length + " detachment(s) unavailable in " + chapters[nextChapter]);
  }
  if (changeDetails.length > 0) {
    requestAppConfirmation(
      "Switching chapters will " + changeDetails.join(" and ") + ". Continue?",
      "Switch chapter",
      () => applyChapterChange(nextChapter),
      () => { chapterSelectEl.value = currentChapter; }
    );
    return;
  }

  applyChapterChange(nextChapter);
}

function applyChapterChange(nextChapter) {
  pushUndoSnapshot();
  currentChapter = nextChapter;
  applyChapterTheme(currentChapter);
  updateSetupSymbols();
  currentRoster.forEach(item => {
    if (
      item.enhancement &&
      !isDetachmentAvailableForChapter(
        getEnhancementDetachmentId(item.enhancement),
        currentChapter
      )
    ) {
      item.enhancement = null;
    }
  });
  currentRoster = currentRoster.filter(item => isUnitAvailableForChapter(item.unitId, currentChapter));
  sanitizeLeaderAttachments(currentRoster);
  syncSelectedDetachments();
  if (!currentRoster.some(item => item.instanceId === selectedInstanceId)) {
    selectedInstanceId = currentRoster.length > 0 ? currentRoster[0].instanceId : null;
    pointsLimitEl.textContent = currentPointsLimit;
  }
  filterUnits();
  renderRoster();
  renderConfigurator();
}

function changeForceDisposition(event) {
  const nextDisposition = event.target.value;
  if (!Object.prototype.hasOwnProperty.call(forceDispositions, nextDisposition) ||
      nextDisposition === currentForceDisposition) {
    forceDispositionSelectEl.value = currentForceDisposition;
    return;
  }
  pushUndoSnapshot();
  currentForceDisposition = nextDisposition;
  updateSetupSymbols();
  updateArmySetupSummary();
  saveDraft();
}

function selectGameMode(limit) {
  if (limit === "custom") {
    customLimitControlsEl.hidden = false;
    document.querySelectorAll(".game-mode-btn").forEach(button => {
      button.classList.toggle("active", button.dataset.limit === "custom");
    });
    customPointsLimitEl.focus();
    return;
  }

  pushUndoSnapshot();
  currentPointsLimit = Number(limit);
  syncGameModeControls();
  updatePointsDisplay();
}

function applyCustomLimit() {
  const customLimit = Number(customPointsLimitEl.value);
  if (!Number.isSafeInteger(customLimit) || customLimit < 1) {
    showInlineError("Enter a whole-number points limit greater than zero.");
    customPointsLimitEl.focus();
    return;
  }

  if (customLimit === currentPointsLimit) return;
  pushUndoSnapshot();
  currentPointsLimit = customLimit;
  syncGameModeControls();
  updatePointsDisplay();
}

function syncGameModeControls() {
  const limitValue = String(currentPointsLimit);
  const isCustom = !["1000", "2000"].includes(limitValue);
  customLimitControlsEl.hidden = !isCustom;
  document.querySelectorAll(".game-mode-btn").forEach(button => {
    button.classList.toggle("active", isCustom
      ? button.dataset.limit === "custom"
      : button.dataset.limit === limitValue);
  });
}

function updatePointsDisplay() {
  pointsLimitEl.textContent = currentPointsLimit;
  updateArmySetupSummary();
  renderDetachmentSelection();
  renderRoster();
}

function addSelectedDetachment() {
  const id = addDetachmentSelectEl.value;
  if (
    !id ||
    !isDetachmentAvailableForChapter(id, currentChapter) ||
    selectedDetachments.includes(id)
  ) {
    return;
  }
  const nextTotal = getDetachmentPointTotal() + detachmentPointCosts[id];
  if (nextTotal > getDetachmentPointsLimit()) {
    showInlineError("Adding " + detachments[id].name + " would exceed the " +
      getDetachmentPointsLimit() + " detachment-point budget.");
    return;
  }
  pushUndoSnapshot();
  selectedDetachments.push(id);
  syncSelectedDetachments();
  renderRoster();
}

function removeSelectedDetachment(id) {
  if (!selectedDetachments.includes(id)) return;
  const assignedEnhancements = currentRoster.filter(item =>
    item.enhancement && getEnhancementDetachmentId(item.enhancement) === id
  );
  if (assignedEnhancements.length > 0) {
    requestAppConfirmation(
      "Removing " + detachments[id].name + " will remove " + assignedEnhancements.length +
        " assigned enhancement(s). Continue?",
      "Remove detachment",
      () => applyRemoveSelectedDetachment(id)
    );
    return;
  }
  applyRemoveSelectedDetachment(id);
}

function applyRemoveSelectedDetachment(id) {
  if (!selectedDetachments.includes(id)) return;
  pushUndoSnapshot();
  selectedDetachments = selectedDetachments.filter(selectedId => selectedId !== id);
  currentRoster.forEach(item => {
    if (
      item.enhancement &&
      (item.enhancement.detachmentId === id ||
        (!item.enhancement.detachmentId && getEnhancementDetachmentId(item.enhancement) === id))
    ) {
      item.enhancement = null;
    }
  });
  syncSelectedDetachments();
  renderRoster();
  renderConfigurator();
}

function showInlineError(message) {
  let errorEl = document.getElementById("rosterStatusMonitor");
  if (!errorEl) {
    errorEl = document.createElement("div");
    errorEl.id = "rosterStatusMonitor";
    errorEl.style.backgroundColor = "rgba(239, 68, 68, 0.15)";
    errorEl.style.border = "1px solid var(--danger)";
    errorEl.style.color = "var(--danger)";
    errorEl.style.padding = "10px";
    errorEl.style.borderRadius = "4px";
    errorEl.style.marginBottom = "12px";
    errorEl.style.fontSize = "0.85rem";
    errorEl.style.fontWeight = "bold";
    errorEl.style.textAlign = "center";
    
    const statsBar = document.getElementById("statsBar");
    statsBar.parentNode.insertBefore(errorEl, statsBar);
  }
  
  errorEl.textContent = "⚠️ " + message;
  errorEl.style.display = "block";
  
  if (window.errorTimer) clearTimeout(window.errorTimer);
  window.errorTimer = setTimeout(() => {
    errorEl.style.display = "none";
  }, 4000);
}

function addToRoster(unit) {
  const existingError = document.getElementById("rosterStatusMonitor");
  if (existingError) existingError.style.display = "none";

  // Check 1: Selected game mode points limit
  let currentTotalPoints = currentRoster.reduce((sum, item) => sum + item.points + getEnhancementPoints(item), 0);
  if (currentTotalPoints + unit.points > currentPointsLimit) {
    showInlineError("Adding " + unit.name + " (" + unit.points + " pts) would exceed the " + currentPointsLimit + " points limit.");
    return;
  }

  // Check 2: Epic Hero Single Limit vs Standard Rule of 3 / 6
  let duplicateCount = currentRoster.filter(item => item.unitId === unit.id).length;
  
  if (unit.isEpicHero) {
    if (duplicateCount >= 1) {
      showInlineError("Command Error: You can only include a maximum of 1 instance of the Epic Hero " + unit.name + ".");
      return;
    }
  } else {
    let maxAllowed = (unit.role === "Battleline") ? 6 : 3;
    if (duplicateCount >= maxAllowed) {
      showInlineError("Deployment Error: You cannot field more than " + maxAllowed + " instances of " + unit.name + " in Matched Play.");
      return;
    }
  }

  pushUndoSnapshot();
  // Process Add Unit
  const newInstance = {
    instanceId: "inst_" + Date.now() + Math.floor(Math.random() * 1000),
    unitId: unit.id,
    ...getUnitModelCountData(unit),
    role: unit.role,
    canBeWarlord: unit.role === "HQ" || unit.canBeWarlord === true,
    canTakeEnhancement: unit.role === "HQ" && !unit.isEpicHero,
    chapter: unit.chapter || null,
    isWarlord: false,
    notes: "",
    wargearSelections: {},
    attachedToInstanceId: null
  };

  currentRoster.push(newInstance);
  selectedInstanceId = newInstance.instanceId;
  renderRoster();
  renderConfigurator();
  showSelectedUnitOptions();
}

function changeModelCount(instanceId, requestedModelCount) {
  const item = currentRoster.find(rosterItem => rosterItem.instanceId === instanceId);
  const unit = item && masterUnits.find(option => option.id === item.unitId);
  if (!item || !unit || !Array.isArray(unit.modelCounts)) return;

  const nextSize = getUnitModelCountData(unit, requestedModelCount);
  if (nextSize.modelCount === item.modelCount) return;
  if (hasInvalidWargearSelections(item, nextSize.modelCount)) {
    showInlineError("Reduce or clear this unit's wargear selections before changing its model count.");
    renderRoster();
    return;
  }
  const pointsWithoutItem = currentRoster.reduce((total, rosterItem) =>
    total + (rosterItem === item ? 0 : rosterItem.points + getEnhancementPoints(rosterItem)), 0
  );
  const nextTotal = pointsWithoutItem + nextSize.points + getEnhancementPoints(item);
  if (nextTotal > currentPointsLimit) {
    showInlineError("Changing " + item.name + " to " + nextSize.modelCount +
      " models would exceed the " + currentPointsLimit + " points limit.");
    renderRoster();
    return;
  }

  pushUndoSnapshot();
  item.modelCount = nextSize.modelCount;
  item.name = nextSize.name;
  item.points = nextSize.points;
  selectedInstanceId = item.instanceId;
  renderRoster();
  renderConfigurator();
}

function removeFromRoster(e, instanceId) {
  e.stopPropagation();
  pushUndoSnapshot();
  currentRoster = currentRoster.filter(item => item.instanceId !== instanceId);
  currentRoster.forEach(item => {
    if (item.attachedToInstanceId === instanceId) item.attachedToInstanceId = null;
  });
  if (selectedInstanceId === instanceId) {
    selectedInstanceId = null;
  }
  renderRoster();
  renderConfigurator();
}

function duplicateRosterUnit(instanceId) {
  const source = currentRoster.find(item => item.instanceId === instanceId);
  const unit = source && masterUnits.find(option => option.id === source.unitId);
  if (!source || !unit) return;

  const duplicateCount = currentRoster.filter(item => item.unitId === source.unitId).length;
  const maxAllowed = unit.isEpicHero ? 1 : unit.role === "Battleline" ? 6 : 3;
  if (duplicateCount >= maxAllowed) {
    showInlineError(unit.isEpicHero
      ? "Command Error: You can only include a maximum of 1 instance of the Epic Hero " + unit.name + "."
      : "Deployment Error: You cannot field more than " + maxAllowed + " instances of " + unit.name + " in Matched Play.");
    return;
  }

  const currentTotalPoints = currentRoster.reduce(
    (total, item) => total + item.points + getEnhancementPoints(item),
    0
  );
  if (currentTotalPoints + source.points > currentPointsLimit) {
    showInlineError("Duplicating " + source.name + " (" + source.points +
      " pts) would exceed the " + currentPointsLimit + " points limit.");
    return;
  }

  let newInstanceId;
  do {
    newInstanceId = "inst_" + Date.now() + Math.floor(Math.random() * 1000);
  } while (currentRoster.some(item => item.instanceId === newInstanceId));

  pushUndoSnapshot();
  currentRoster.push({
    ...source,
    instanceId: newInstanceId,
    isWarlord: false,
    enhancement: null,
    notes: "",
    wargearSelections: cloneWargearSelections(source.wargearSelections),
    attachedToInstanceId: null
  });
  selectedInstanceId = newInstanceId;
  renderRoster();
  renderConfigurator();
  showSelectedUnitOptions();
}

function selectRosterItem(instanceId) {
  selectedInstanceId = instanceId;
  renderRoster();
  renderConfigurator();
  showSelectedUnitOptions();
}

function updateWarlord(instanceId, isWarlord) {
  const selectedItem = currentRoster.find(item => item.instanceId === instanceId);
  if (!selectedItem || !selectedItem.canBeWarlord) return;

  if (selectedItem.isWarlord === isWarlord) return;
  pushUndoSnapshot();
  currentRoster.forEach(item => {
    if (item.instanceId === instanceId) {
      item.isWarlord = isWarlord;
    } else if (isWarlord) {
      item.isWarlord = false;
    }
  });
  renderRoster();
  renderRelativeInfo(selectedItem);
}

function updateEnhancement(instanceId, enhancementValue) {
  const item = currentRoster.find(rosterItem => rosterItem.instanceId === instanceId);
  if (!item || !item.canTakeEnhancement) return;

  const separatorIndex = enhancementValue.indexOf("::");
  const enhancementDetachmentId = separatorIndex >= 0
    ? enhancementValue.slice(0, separatorIndex)
    : "";
  const enhancementName = separatorIndex >= 0
    ? enhancementValue.slice(separatorIndex + 2)
    : "";
  const enhancement = selectedDetachments.includes(enhancementDetachmentId)
    ? detachments[enhancementDetachmentId].enhancements.find(option => option.name === enhancementName)
    : null;
  if (!enhancementValue) {
    if (!item.enhancement) return;
    pushUndoSnapshot();
    item.enhancement = null;
  } else if (!enhancement) {
    showInlineError("That enhancement is not available for the selected detachment.");
    renderConfigurator();
    return;
  } else if (currentRoster.filter(rosterItem => rosterItem.enhancement).length >= 3 && !item.enhancement) {
    showInlineError("You can include a maximum of 3 enhancements in your army.");
    renderConfigurator();
    return;
  } else if (currentRoster.some(rosterItem => rosterItem !== item && rosterItem.enhancement && rosterItem.enhancement.name === enhancement.name)) {
    showInlineError("You cannot include the same enhancement more than once.");
    renderConfigurator();
    return;
  } else if (currentRoster.reduce((sum, rosterItem) => sum + rosterItem.points + getEnhancementPoints(rosterItem), 0) +
      enhancement.points - getEnhancementPoints(item) > currentPointsLimit) {
    showInlineError("Adding " + enhancement.name + " would exceed the " + currentPointsLimit + " points deployment limit.");
    renderConfigurator();
    return;
  } else {
    pushUndoSnapshot();
    item.enhancement = { ...enhancement, detachmentId: enhancementDetachmentId };
  }

  renderRoster();
  renderConfigurator();
}

function updateWargearSelection(instanceId, groupId, optionName, requestedCount) {
  const item = currentRoster.find(rosterItem => rosterItem.instanceId === instanceId);
  const group = item && (unitWargearOptions[item.unitId] || [])
    .find(optionGroup => optionGroup.id === groupId);
  if (!item || !group) return;

  const nextSelections = cloneWargearSelections(item.wargearSelections);
  if (!optionName) {
    delete nextSelections[group.id];
  } else {
    if (!group.options.includes(optionName)) {
      showInlineError("That wargear option is not available for this unit.");
      renderConfigurator();
      return;
    }

    const count = group.maxSelectionsByModelCount
      ? Number(requestedCount)
      : 1;
    const maximum = getMaxWargearSelectionCount(item, group, item.wargearSelections);
    if (!Number.isSafeInteger(count) || count < 1 || count > maximum) {
      showInlineError("That wargear selection exceeds the number allowed for this unit.");
      renderConfigurator();
      return;
    }
    nextSelections[group.id] = { option: optionName, count };
    if (hasInvalidWargearSelections({ ...item, wargearSelections: nextSelections }, item.modelCount)) {
      showInlineError("That wargear selection exceeds this unit's wargear restrictions.");
      renderConfigurator();
      return;
    }
  }

  if (item.attachedToInstanceId) {
    const bodyguard = currentRoster.find(rosterItem =>
      rosterItem.instanceId === item.attachedToInstanceId
    );
    const otherAttachedLeaders = currentRoster.filter(rosterItem =>
      rosterItem !== item &&
      rosterItem.attachedToInstanceId === item.attachedToInstanceId
    );
    if (!bodyguard || !canAttachLeaderToBodyguard(
      { ...item, wargearSelections: nextSelections },
      bodyguard,
      otherAttachedLeaders
    )) {
      showInlineError("That wargear selection would make this leader ineligible for its attached unit.");
      renderConfigurator();
      return;
    }
  }

  if (JSON.stringify(item.wargearSelections || {}) === JSON.stringify(nextSelections)) return;
  pushUndoSnapshot();
  item.wargearSelections = nextSelections;
  renderRoster();
  renderConfigurator();
}

function getEnhancementPoints(item) {
  return item.enhancement ? item.enhancement.points : 0;
}

function renderRoster() {
  rosterListEl.innerHTML = "";
  let totalPts = 0;

  if (currentRoster.length === 0) {
    rosterListEl.innerHTML = '<p class="placeholder-text">Click units on the left panel to construct your Strike Force.</p>';
  } else {
    currentRoster.forEach(item => {
      const enhancementPoints = getEnhancementPoints(item);
      const itemTotal = item.points + enhancementPoints;
      totalPts += itemTotal;
      const isSelected = item.instanceId === selectedInstanceId;
      const enhancementDetachment = item.enhancement
        ? detachments[getEnhancementDetachmentId(item.enhancement)]
        : null;
      const div = document.createElement("div");
      div.className = "roster-item" + (isSelected ? " selected" : "");
      div.dataset.instanceId = item.instanceId;
      div.addEventListener("click", () => selectRosterItem(item.instanceId));

      div.innerHTML = 
        '<h3>' + item.name + '</h3>' +
        (item.isWarlord ? '<span class="warlord-badge">WARLORD</span>' : '') +
        (item.enhancement ? '<div class="enhancement-summary">' + item.enhancement.name +
          ' (+' + enhancementPoints + ' pts, ' + enhancementDetachment.name + ')</div>' : '') +
        '<div class="actions">' +
          '<span style="font-size: 0.8rem; font-weight:bold; align-self:center; color: var(--accent); margin-right:auto;">' + itemTotal + ' pts</span>' +
          (item.canBeWarlord ? '<label class="warlord-toggle"><input type="checkbox" class="warlord-checkbox"' + (item.isWarlord ? ' checked' : '') + '> Warlord</label>' : '') +
          '<button type="button" class="duplicate-btn">Duplicate</button>' +
          '<button class="btn-danger remove-btn">Delete</button>' +
        '</div>';
      const unit = masterUnits.find(option => option.id === item.unitId);
      if (unit && Array.isArray(unit.modelCounts)) {
        const modelCountLabel = document.createElement("label");
        modelCountLabel.className = "model-count-control";
        modelCountLabel.textContent = "Model count";
        const modelCountSelect = document.createElement("select");
        modelCountSelect.setAttribute("aria-label", item.name + " model count");
        unit.modelCounts.forEach(modelCount => {
          const optionSize = getUnitModelCountData(unit, modelCount);
          const option = new Option(
            modelCount + (modelCount === 1 ? " model" : " models") +
              " (" + optionSize.points + " pts)",
            String(modelCount),
            false,
            modelCount === item.modelCount
          );
          modelCountSelect.add(option);
        });
        modelCountSelect.addEventListener("click", event => event.stopPropagation());
        modelCountSelect.addEventListener("change", event =>
          changeModelCount(item.instanceId, event.target.value)
        );
        modelCountLabel.appendChild(modelCountSelect);
        div.insertBefore(modelCountLabel, div.querySelector(".actions"));
      }
      const selectedWargear = getWargearSelectionSummary(item);
      if (selectedWargear.length > 0) {
        const wargearSummary = document.createElement("p");
        wargearSummary.className = "wargear-summary";
        wargearSummary.textContent = "Wargear: " + selectedWargear.join(", ");
        div.insertBefore(wargearSummary, div.querySelector(".actions"));
      }
      if (item.notes) {
        const notePreview = document.createElement("p");
        notePreview.className = "roster-item-note";
        notePreview.textContent = item.notes;
        div.appendChild(notePreview);
      }
        const attachments = currentRoster.filter(rosterItem =>
          rosterItem.attachedToInstanceId === item.instanceId
        );
        if (item.attachedToInstanceId) {
          const bodyguard = currentRoster.find(rosterItem =>
            rosterItem.instanceId === item.attachedToInstanceId
          );
          if (bodyguard) {
            const summary = document.createElement("p");
            summary.className = "attachment-summary";
            summary.textContent = "Attached to: " + bodyguard.name;
            div.appendChild(summary);
          }
        } else if (attachments.length > 0) {
          const summary = document.createElement("p");
          summary.className = "attachment-summary";
          summary.textContent = "Led by: " + attachments.map(leader => leader.name).join(", ");
          div.appendChild(summary);
        }
      
      const warlordCheckbox = div.querySelector(".warlord-checkbox");
      if (warlordCheckbox) {
        warlordCheckbox.addEventListener("click", e => e.stopPropagation());
        warlordCheckbox.addEventListener("change", e => updateWarlord(item.instanceId, e.target.checked));
      }
      div.querySelector(".duplicate-btn").addEventListener("click", e => {
        e.stopPropagation();
        duplicateRosterUnit(item.instanceId);
      });
      div.querySelector(".remove-btn").addEventListener("click", (e) => removeFromRoster(e, item.instanceId));
      const printedNote = document.createElement("p");
      printedNote.className = "print-only";
      printedNote.textContent = item.notes ? "Note: " + item.notes : "";
      div.appendChild(printedNote);
      rosterListEl.appendChild(div);
    });
  }

  ptsTotalEl.textContent = totalPts;
  ptsTotalEl.className = totalPts > currentPointsLimit ? "points-alert" : "points-good";
  unitTotalEl.textContent = currentRoster.length;
  currentArmySummaryEl.textContent = currentRoster.length + " units | " +
    totalPts + " / " + currentPointsLimit + " pts";
  updateRosterRequirements(totalPts);
  printRosterMetaEl.textContent = chapters[currentChapter] + " | " +
    selectedDetachments.map(id => detachments[id].name).join(", ") + " | " + totalPts + " / " +
    currentPointsLimit + " points | " + currentRoster.length + " units";
  rosterNotesEl.value = currentRosterNotes;
  printRosterNotesEl.textContent = currentRosterNotes ? "Roster notes: " + currentRosterNotes : "";
  filterUnits();
  saveDraft();
}

function validateRoster(totalPoints = currentRoster.reduce(
  (sum, item) => sum + item.points + getEnhancementPoints(item),
  0
)) {
  const errors = [];
  const warlordCount = currentRoster.filter(item => item.isWarlord && item.canBeWarlord).length;
  if (warlordCount !== 1) {
    errors.push(warlordCount === 0
      ? "Select an eligible unit as your Warlord."
      : "A roster must have exactly one Warlord.");
  }
  if (selectedDetachments.length === 0) {
    errors.push("Select at least one detachment.");
  }
  if (totalPoints > currentPointsLimit) {
    errors.push("Army total exceeds the " + currentPointsLimit + " point limit.");
  }
  if (getDetachmentPointTotal() > getDetachmentPointsLimit()) {
    errors.push("Detachment selection uses " + getDetachmentPointTotal() +
      " points, exceeding the " + getDetachmentPointsLimit() + " point budget.");
  }
  return errors;
}

function getRosterWarnings() {
  const warnings = [];
  const counts = new Map();
  currentRoster.forEach(item => counts.set(item.unitId, (counts.get(item.unitId) || 0) + 1));

  counts.forEach((count, unitId) => {
    const unit = masterUnits.find(option => option.id === unitId);
    if (!unit) return;
    const maximum = unit.isEpicHero ? 1 : unit.role === "Battleline" ? 6 : 3;
    if (count > maximum) {
      warnings.push(unit.name + " appears " + count + " times (listed limit: " + maximum + ").");
    } else if (count > 1) {
      warnings.push(unit.name + " is repeated; repeated-unit points tiers are not modeled.");
    }
  });

  currentRoster.forEach(item => {
    if (!isUnitAvailableForChapter(item.unitId, currentChapter)) {
      warnings.push(item.name + " is not available for " + chapters[currentChapter] + ".");
    }
  });

  const enhancements = currentRoster.filter(item => item.enhancement);
  if (enhancements.length > 3) {
    warnings.push("The roster has more than 3 enhancements.");
  }
  const enhancementCounts = new Map();
  enhancements.forEach(item => {
    enhancementCounts.set(item.enhancement.name, (enhancementCounts.get(item.enhancement.name) || 0) + 1);
  });
  enhancementCounts.forEach((count, name) => {
    if (count > 1) warnings.push(name + " is assigned more than once.");
  });

  return [...new Set(warnings)];
}

function updateRosterRequirements(totalPoints) {
  const errors = validateRoster(totalPoints);
  const warnings = getRosterWarnings();
  rosterRequirementsEl.classList.toggle("has-errors", errors.length > 0);
  rosterRequirementsEl.classList.toggle("has-warnings", errors.length === 0 && warnings.length > 0);
  rosterRequirementsEl.innerHTML = "";
  const heading = document.createElement("strong");
  heading.textContent = "Roster checks:";
  const list = document.createElement("ul");
  list.className = "check-list";
  const addCheck = (text, status) => {
    const item = document.createElement("li");
    item.textContent = text;
    item.className = status;
    list.appendChild(item);
  };
  const warlordCount = currentRoster.filter(item => item.isWarlord && item.canBeWarlord).length;
  const chapterWarnings = warnings.filter(warning => warning.includes(" is not available for "));
  const duplicateWarnings = warnings.filter(warning =>
    warning.includes(" appears ") || warning.includes(" is repeated;")
  );
  const otherWarnings = warnings.filter(warning =>
    !chapterWarnings.includes(warning) && !duplicateWarnings.includes(warning)
  );

  addCheck(
    warlordCount === 1 ? "Warlord: exactly one selected." : errors[0] || "Warlord: select one eligible unit.",
    warlordCount === 1 ? "check-pass" : "check-error"
  );
  addCheck(
    totalPoints <= currentPointsLimit
      ? "Points: " + totalPoints + " / " + currentPointsLimit + "."
      : "Points: " + totalPoints + " exceeds the " + currentPointsLimit + " limit.",
    totalPoints <= currentPointsLimit ? "check-pass" : "check-error"
  );
  const detachmentPoints = getDetachmentPointTotal();
  const detachmentPointsLimit = getDetachmentPointsLimit();
  addCheck(
    detachmentPoints <= detachmentPointsLimit
      ? "Detachments: " + detachmentPoints + " / " + detachmentPointsLimit + " points."
      : "Detachments: " + detachmentPoints + " exceeds the " + detachmentPointsLimit + " point budget.",
    detachmentPoints <= detachmentPointsLimit ? "check-pass" : "check-error"
  );
  addCheck(
    selectedDetachments.length > 0
      ? "Detachment selection: " + selectedDetachments.length + " selected."
      : "Detachment selection: select at least one.",
    selectedDetachments.length > 0 ? "check-pass" : "check-error"
  );
  addCheck(
    chapterWarnings.length === 0
      ? "Chapter: all selected units are available."
      : "Chapter: " + chapterWarnings.join(" "),
    chapterWarnings.length === 0 ? "check-pass" : "check-warning"
  );
  addCheck(
    duplicateWarnings.length === 0
      ? "Duplicates: within listed limits."
      : "Duplicates: " + duplicateWarnings.join(" "),
    duplicateWarnings.length === 0 ? "check-pass" : "check-warning"
  );
  otherWarnings.forEach(warning => addCheck(warning, "check-warning"));
  rosterRequirementsEl.append(heading, list);

  const disclaimer = document.createElement("small");
  disclaimer.className = "check-disclaimer";
  disclaimer.textContent = "Helpful checks only; this does not confirm full rules legality.";
  rosterRequirementsEl.appendChild(disclaimer);
}

function addInfoText(parent, tagName, text, className) {
  const element = document.createElement(tagName);
  element.textContent = text;
  if (className) element.className = className;
  parent.appendChild(element);
}

function renderRelativeInfo(item) {
  relativeInfoContentEl.innerHTML = "";
  if (!item) {
    addInfoText(relativeInfoContentEl, "p", "Select a unit to see its role and available rules notes.", "placeholder-text");
    return;
  }

  addInfoText(relativeInfoContentEl, "h3", item.name);
  addInfoText(relativeInfoContentEl, "p", "Role: " + item.role + " | Points: " + item.points + " pts.");
  const unitDescription = unitInfo[item.unitId];
  addInfoText(
    relativeInfoContentEl,
    "p",
    unitDescription || "This unit's special rules are not reproduced here. Check its current datasheet for abilities and rules."
  );

  const notesField = document.createElement("div");
  notesField.className = "unit-notes-field";
  const notesLabel = document.createElement("label");
  notesLabel.textContent = "Unit notes";
  const notesInput = document.createElement("textarea");
  notesInput.rows = 2;
  notesInput.placeholder = "Add a note for this unit...";
  notesInput.value = item.notes || "";
  notesInput.addEventListener("focus", beginTextEdit);
  notesInput.addEventListener("blur", finishTextEdit);
  notesInput.addEventListener("input", () => {
    item.notes = notesInput.value;
    const printedNote = rosterListEl.querySelector(
      '[data-instance-id="' + item.instanceId + '"] .print-only'
    );
    if (printedNote) printedNote.textContent = item.notes ? "Note: " + item.notes : "";
    let notePreview = rosterListEl.querySelector(
      '[data-instance-id="' + item.instanceId + '"] .roster-item-note'
    );
    if (item.notes && !notePreview) {
      notePreview = document.createElement("p");
      notePreview.className = "roster-item-note";
      rosterListEl.querySelector('[data-instance-id="' + item.instanceId + '"]').appendChild(notePreview);
    }
    if (notePreview) {
      notePreview.textContent = item.notes;
      notePreview.hidden = !item.notes;
    }
    saveDraft();
  });
  notesLabel.appendChild(notesInput);
  notesField.appendChild(notesLabel);
  const printedNote = document.createElement("p");
  printedNote.className = "print-only";
  printedNote.textContent = item.notes ? "Unit note: " + item.notes : "";
  notesField.appendChild(printedNote);
  relativeInfoContentEl.appendChild(notesField);

}

function renderConfigurator() {
  configuratorWorkspaceEl.innerHTML = "";

  const activeItem = currentRoster.find(i => i.instanceId === selectedInstanceId);
  if (!activeItem) {
    renderUnitOptionsHeading(null);
    configuratorWorkspaceEl.innerHTML = '<p class="placeholder-text">Select a unit to see its available options.</p>';
    renderRelativeInfo(null);
    return;
  }

  renderUnitOptionsHeading(activeItem);
  renderRelativeInfo(activeItem);

  const wargearSection = document.createElement("section");
  wargearSection.className = "unit-option-section";
  const activeUnit = masterUnits.find(unit => unit.id === activeItem.unitId);
  if (activeUnit && activeUnit.role === "Vehicle") {
    addInfoText(wargearSection, "h3", "Wargear");
    renderVehicleWargear(activeItem, wargearSection);
  } else if (leaderWargearInventory[activeItem.unitId]) {
    addInfoText(wargearSection, "h3", "Wargear");
    renderLeaderWargear(activeItem, wargearSection);
  } else {
    addInfoText(wargearSection, "h3", "Wargear options");
    const wargearGroups = unitWargearOptions[activeItem.unitId] || [];
    if (wargearGroups.length === 0) {
      addInfoText(wargearSection, "p", "This unit has no selectable wargear options.", "placeholder-text");
    } else {
      wargearGroups
        .filter(group => !group.modelIndex || group.modelIndex <= activeItem.modelCount)
        .forEach(group => {
      const groupDiv = document.createElement("div");
      groupDiv.className = "wargear-option-group";
      addInfoText(groupDiv, "h4", group.name);
      if (group.rule) addInfoText(groupDiv, "small", group.rule, "wargear-rule");

      groupDiv.appendChild(createWargearControls(group, activeItem));
      wargearSection.appendChild(groupDiv);
    });
    }
  }
  configuratorWorkspaceEl.appendChild(wargearSection);

  if (activeItem.canTakeEnhancement) {
    const enhancementDiv = document.createElement("div");
    enhancementDiv.className = "enhancement-option";

    const enhancementLabel = document.createElement("label");
    enhancementLabel.appendChild(createSymbol("enhancement", "option-symbol"));
    enhancementLabel.appendChild(document.createTextNode("ENHANCEMENT (SELECTED DETACHMENTS)"));

    const enhancementSelect = document.createElement("select");
    enhancementSelect.setAttribute("aria-label", "Enhancement");
    enhancementSelect.add(new Option("No enhancement", ""));
    selectedDetachments.forEach(detachmentId => {
      const detachment = detachments[detachmentId];
      const group = document.createElement("optgroup");
      group.label = detachment.name;
      detachment.enhancements.forEach(enhancement => {
        const value = detachmentId + "::" + enhancement.name;
        const option = new Option(
          enhancement.name + " (+" + enhancement.points + " pts)",
          value
        );
        option.selected = activeItem.enhancement &&
          getEnhancementDetachmentId(activeItem.enhancement) === detachmentId &&
          activeItem.enhancement.name === enhancement.name;
        group.appendChild(option);
      });
      enhancementSelect.appendChild(group);
    });
    enhancementSelect.addEventListener("change", event => updateEnhancement(activeItem.instanceId, event.target.value));

    enhancementDiv.appendChild(enhancementLabel);
    enhancementDiv.appendChild(enhancementSelect);
    configuratorWorkspaceEl.appendChild(enhancementDiv);
  }

  renderLeaderAttachment(activeItem);
  if (configuratorWorkspaceEl.childElementCount === 0) {
    const message = document.createElement("p");
    message.className = "placeholder-text";
    message.textContent = "This unit has no configurable options.";
    configuratorWorkspaceEl.appendChild(message);
  }
}

function renderUnitOptionsHeading(activeItem) {
  const unit = activeItem && masterUnits.find(option => option.id === activeItem.unitId);
  const symbol = createSymbol(
    unit ? getUnitSymbolName(unit) : "gear",
    "unit-options-heading-symbol"
  );
  unitOptionsHeadingEl.textContent = "";
  unitOptionsHeadingEl.appendChild(symbol);
  unitOptionsHeadingEl.appendChild(document.createTextNode(
    activeItem ? "Unit Options: " + activeItem.name : "Unit Options"
  ));
}

function renderLeaderAttachment(leader) {
  if (!leader.canBeWarlord || leader.role !== "HQ") return;

  const eligibility = leaderEligibility[leader.unitId];
  if (!eligibility) return;

  const section = document.createElement("div");
  section.className = "leader-attachment";
  const label = document.createElement("label");
  label.appendChild(createSymbol("leader", "option-symbol"));
  label.appendChild(document.createTextNode("Leader attachment"));
  section.appendChild(label);

  const select = document.createElement("select");
  select.setAttribute("aria-label", "Attach leader to unit");
  select.add(new Option("No attached unit", ""));
  const eligibleUnits = currentRoster.filter(item =>
    item.instanceId !== leader.instanceId &&
    canAttachLeaderToBodyguard(
      leader,
      item,
      currentRoster.filter(other =>
        other !== leader && other.attachedToInstanceId === item.instanceId
      )
    )
  );
  eligibleUnits.forEach(item => {
    select.add(new Option(item.name, item.instanceId));
  });
  select.value = leader.attachedToInstanceId || "";
  select.addEventListener("change", event => updateLeaderAttachment(leader.instanceId, event.target.value));
  section.appendChild(select);
  const note = document.createElement("small");
  note.textContent = "Leader eligibility and wargear options are based on 10th-edition datasheets; verify the current official rules and FAQs before play. Only units represented in this builder are listed, and second-Leader attachments are limited to listed exceptions.";
  const indexLink = document.createElement("a");
  indexLink.href = "https://wahapedia.ru/wh40k10ed/factions/space-marines/";
  indexLink.target = "_blank";
  indexLink.rel = "noopener noreferrer";
  indexLink.textContent = "Datasheets";
  note.appendChild(document.createTextNode(" "));
  note.appendChild(indexLink);
  const sourceLink = document.createElement("a");
  sourceLink.href = "https://www.warhammer-community.com/en-gb/downloads/warhammer-40000/";
  sourceLink.target = "_blank";
  sourceLink.rel = "noopener noreferrer";
  sourceLink.textContent = "Official rules and updates";
  note.appendChild(document.createTextNode(" "));
  note.appendChild(sourceLink);
  section.appendChild(note);
  configuratorWorkspaceEl.appendChild(section);
}

function updateLeaderAttachment(leaderInstanceId, bodyguardInstanceId) {
  const leader = currentRoster.find(item => item.instanceId === leaderInstanceId);
  if (!leader || !leaderEligibility[leader.unitId]) return;

  const bodyguard = bodyguardInstanceId
    ? currentRoster.find(item => item.instanceId === bodyguardInstanceId)
    : null;
  const alreadyAttached = bodyguard
    ? currentRoster.filter(item =>
      item !== leader && item.attachedToInstanceId === bodyguard.instanceId
    )
    : [];
  if (bodyguard && !canAttachLeaderToBodyguard(leader, bodyguard, alreadyAttached)) {
    showInlineError("That unit is not available for this leader attachment.");
    renderConfigurator();
    return;
  }

  if ((leader.attachedToInstanceId || "") === (bodyguardInstanceId || "")) return;
  pushUndoSnapshot();
  leader.attachedToInstanceId = bodyguard ? bodyguard.instanceId : null;
  renderRoster();
  renderConfigurator();
}

function startNewRoster() {
  const hasRosterState = currentRoster.length > 0 || currentRosterNotes || currentChapter !== "codex" ||
    currentForceDisposition !== "take_and_hold" ||
    selectedDetachments.length !== 1 ||
    selectedDetachments[0] !== getDefaultDetachmentForChapter("codex") ||
    currentPointsLimit !== 2000;
  if (hasRosterState) {
    requestAppConfirmation(
      "Start a new roster? This will replace the current saved draft.",
      "Start new roster",
      () => resetRoster(hasRosterState)
    );
    return;
  }

  resetRoster(false);
}

function resetRoster(hasRosterState) {
  if (hasRosterState) pushUndoSnapshot();
  currentRoster = [];
  currentRosterNotes = "";
  selectedInstanceId = null;
  draftRestoreFailed = false;
  currentChapter = "codex";
  currentForceDisposition = "take_and_hold";
  selectedDetachments = [getDefaultDetachmentForChapter(currentChapter)];
  currentPointsLimit = 2000;
  searchBarEl.value = "";
  activeRoleFilter = "all";
  document.querySelectorAll(".filter-btn").forEach(button => {
    button.classList.toggle("active", button.dataset.role === "all");
  });
  catalogSortEl.value = "name";
  hideAddedUnitsEl.checked = false;
  chapterSelectEl.value = currentChapter;
  forceDispositionSelectEl.value = currentForceDisposition;
  applyChapterTheme(currentChapter);
  updateSetupSymbols();
  syncSelectedDetachments();
  customPointsLimitEl.value = "1500";
  syncGameModeControls();
  pointsLimitEl.textContent = currentPointsLimit;
  rosterNotesEl.value = "";
  renderRoster();
  renderConfigurator();
}

function exportData(type) {
  if (currentRoster.length === 0) {
    showAppMessage("Roster is completely empty.");
    return;
  }
  const validationErrors = validateRoster();
  if (validationErrors.length > 0) {
    showAppMessage("Cannot export this roster:\n\n" + validationErrors.join("\n"));
    return;
  }

  if (type === 'json') {
    const exportRoster = {
      selectedDetachments: [...selectedDetachments],
      chapter: currentChapter,
      forceDisposition: currentForceDisposition,
      pointsLimit: currentPointsLimit,
      rosterNotes: currentRosterNotes,
      units: currentRoster.map(item => ({
        instanceId: item.instanceId,
        unitId: item.unitId,
        modelCount: item.modelCount,
        name: item.name,
        role: item.role,
        points: item.points,
        canBeWarlord: item.canBeWarlord,
        canTakeEnhancement: item.canTakeEnhancement,
        chapter: item.chapter,
        isWarlord: item.isWarlord,
        enhancement: item.enhancement,
        wargearSelections: cloneWargearSelections(item.wargearSelections),
        notes: item.notes || "",
        attachedToInstanceId: item.attachedToInstanceId || null
      }))
    };
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(exportRoster, null, 2));
    const dlAnchorElem = document.createElement('a');
    dlAnchorElem.setAttribute("href", dataStr);
    dlAnchorElem.setAttribute("download", "space_marine_roster.json");
    dlAnchorElem.click();
  } else {
    let textOutput = "=== ADEPTUS ASTARTES ROSTER ===\n";
    textOutput += "Detachments: " + selectedDetachments
      .map(id => detachments[id].name + " (" + detachmentPointCosts[id] + " DP)")
      .join(", ") + "\n";
    textOutput += "Detachment points: " + getDetachmentPointTotal() + " / " +
      getDetachmentPointsLimit() + "\n\n";
    textOutput += "Chapter: " + chapters[currentChapter] + "\n";
    textOutput += "Force disposition: " + forceDispositions[currentForceDisposition] + "\n";
    textOutput += "Points limit: " + currentPointsLimit + "\n\n";
    let total = 0;
    currentRoster.forEach((u, i) => {
      const enhancementPoints = getEnhancementPoints(u);
      total += u.points + enhancementPoints;
      textOutput += (i+1) + ". " + u.name + (u.isWarlord ? " (Warlord)" : "") + " [" + (u.points + enhancementPoints) + " pts]\n";
      if (u.enhancement) {
        textOutput += "   - Enhancement: " + u.enhancement.name + " (" + enhancementPoints +
          " pts, " + detachments[getEnhancementDetachmentId(u.enhancement)].name + ")\n";
      }
      getWargearSelectionSummary(u).forEach(selection => {
        textOutput += "   - Wargear: " + selection + "\n";
      });
      if (u.attachedToInstanceId) {
        const bodyguard = currentRoster.find(item => item.instanceId === u.attachedToInstanceId);
        if (bodyguard) textOutput += "   - Attached to: " + bodyguard.name + "\n";
      }
      if (u.notes) textOutput += "   - Note: " + u.notes + "\n";
      textOutput += "\n";
    });
    textOutput += "Total Army Cost: " + total + " points\n";
    if (currentRosterNotes) textOutput += "\nRoster notes: " + currentRosterNotes + "\n";

    const dataStr = "data:text/plain;charset=utf-8," + encodeURIComponent(textOutput);
    const dlAnchorElem = document.createElement('a');
    dlAnchorElem.setAttribute("href", dataStr);
    dlAnchorElem.setAttribute("download", "space_marine_roster.txt");
    dlAnchorElem.click();
  }
}

function importData(event) {
  const file = event.target.files;
  if (!file || file.length === 0) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const parsed = JSON.parse(e.target.result);
      const importedRoster = Array.isArray(parsed) ? parsed : parsed.units;
      if (Array.isArray(importedRoster)) {
        pushUndoSnapshot();
        draftRestoreFailed = false;
        currentChapter = Object.prototype.hasOwnProperty.call(chapters, parsed.chapter) ? parsed.chapter : currentChapter;
        chapterSelectEl.value = currentChapter;
        currentForceDisposition = Object.prototype.hasOwnProperty.call(forceDispositions, parsed.forceDisposition)
          ? parsed.forceDisposition
          : "take_and_hold";
        forceDispositionSelectEl.value = currentForceDisposition;
        applyChapterTheme(currentChapter);
        updateSetupSymbols();
        const legacyDetachment = Object.prototype.hasOwnProperty.call(detachments, parsed.detachment) &&
          isDetachmentAvailableForChapter(parsed.detachment, currentChapter)
          ? parsed.detachment
          : selectedDetachments[0] || getDefaultDetachmentForChapter(currentChapter);
        selectedDetachments = sanitizeSelectedDetachments(
          !Array.isArray(parsed) && Array.isArray(parsed.selectedDetachments)
            ? parsed.selectedDetachments
            : [legacyDetachment],
          currentChapter
        );
        syncSelectedDetachments();
        if (!Array.isArray(parsed) && Number.isSafeInteger(parsed.pointsLimit) && parsed.pointsLimit > 0) {
          currentPointsLimit = parsed.pointsLimit;
          customPointsLimitEl.value = String(parsed.pointsLimit);
          syncGameModeControls();
          updatePointsDisplay();
        }
        currentRosterNotes = !Array.isArray(parsed) && typeof parsed.rosterNotes === "string"
          ? parsed.rosterNotes
          : "";
        let enhancementCount = 0;
        const assignedEnhancements = new Set();
        currentRoster = importedRoster.map(item => {
          const unit = masterUnits.find(unitOption => unitOption.id === item.unitId);
          const canBeWarlord = unit ? unit.role === "HQ" || unit.canBeWarlord === true : false;
          const canTakeEnhancement = Boolean(unit && unit.role === "HQ" && !unit.isEpicHero);
          const enhancementDetachmentId = getEnhancementDetachmentId(item.enhancement);
          let enhancement = canTakeEnhancement && item.enhancement &&
            selectedDetachments.includes(enhancementDetachmentId)
            ? detachments[enhancementDetachmentId].enhancements.find(option =>
              option.name === item.enhancement.name
            ) || null
            : null;
          if (enhancement && (enhancementCount >= 3 || assignedEnhancements.has(enhancement.name))) {
            enhancement = null;
          }
          if (enhancement) {
            enhancementCount++;
            assignedEnhancements.add(enhancement.name);
          }
          return {
            instanceId: item.instanceId,
            unitId: item.unitId,
            ...getUnitModelCountData(unit || { name: item.name, points: item.points }, item.modelCount),
            role: item.role,
            canBeWarlord,
            canTakeEnhancement,
            chapter: unit && unit.chapter || null,
            enhancement: enhancement
              ? { ...enhancement, detachmentId: enhancementDetachmentId }
              : null,
            wargearSelections: normalizeWargearSelections(
              item.unitId,
              item.wargearSelections,
              item.modelCount
            ),
            isWarlord: canBeWarlord && item.isWarlord === true,
            notes: typeof item.notes === "string" ? item.notes : "",
            attachedToInstanceId: typeof item.attachedToInstanceId === "string"
              ? item.attachedToInstanceId
              : null
          };
        });
        currentRoster = currentRoster.filter(item => isUnitAvailableForChapter(item.unitId, currentChapter));
        sanitizeLeaderAttachments(currentRoster);
        const firstWarlord = currentRoster.findIndex(item => item.isWarlord);
        currentRoster.forEach((item, index) => {
          item.isWarlord = item.canBeWarlord && index === firstWarlord;
        });
        selectedInstanceId = currentRoster.length > 0 ? currentRoster[0].instanceId : null;
        renderRoster();
        renderConfigurator();
      } else {
        showAppMessage("Malformed roster structure.");
      }
    } catch (err) {
      showAppMessage("Failed to parse JSON file template.");
    } finally {
      importFileEl.value = "";
    }
  };
  reader.readAsText(file[0]);
}

document.addEventListener("DOMContentLoaded", init);
