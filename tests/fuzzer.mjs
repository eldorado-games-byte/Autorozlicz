import fs from "node:fs";
import vm from "node:vm";

const ITERATIONS = Number(process.env.ITERATIONS || 50000);
const SEED = Number(process.env.SEED || 20261210);
const html = fs.readFileSync("./index.html", "utf8");

// Wyciągamy główny blok <script> z index.html
const scripts = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/gi)].map(m => m[1]);
const appCode = scripts.sort((a, b) => b.length - a.length)[0];
if (!appCode) throw new Error("Nie znaleziono skryptu w index.html");

// Atrapa DOM + pamięć przeglądarki + minimalny IndexedDB
const makeEl = () => new Proxy({
  value: "", textContent: "", innerHTML: "", checked: false, disabled: false, readOnly: false,
   dataset: {}, style: { setProperty() {}, removeProperty() {} }, clientWidth: 200, scrollWidth: 100, offsetWidth: 44, offsetParent: {},
  parentElement: null, parentNode: null, nextSibling: null, children: [], options: [],
  classList: { add() {}, remove() {}, toggle() {}, contains: cls => cls === "hidden" },
  addEventListener() {}, removeEventListener() {},
  querySelector: () => makeEl(), querySelectorAll: () => [],
  appendChild() {}, insertBefore() {}, remove() {}, focus() {}, blur() {},
  scrollIntoView() {}, closest: () => null, setAttribute() {}, setPointerCapture() {}
}, { get: (t, p) => (p in t ? t[p] : () => {}) });

const memLS = new Map();
const memIDB = new Map();

const fakeIndexedDB = {
  open() {
    const req = {};
    queueMicrotask(() => {
      const db = {
        objectStoreNames: { contains: () => true },
        createObjectStore() {},
        transaction() {
          return {
            objectStore() {
              return {
                put(v) { const r = {}; memIDB.set(v.name || v.ts, v); queueMicrotask(() => r.onsuccess && r.onsuccess()); return r; },
                get(k) { const r = { result: memIDB.get(k) }; queueMicrotask(() => r.onsuccess && r.onsuccess()); return r; },
                delete(k) { const r = {}; memIDB.delete(k); queueMicrotask(() => r.onsuccess && r.onsuccess()); return r; },
                getAll() { const r = { result: [...memIDB.values()] }; queueMicrotask(() => r.onsuccess && r.onsuccess()); return r; },
                getAllKeys() { const r = { result: [...memIDB.keys()] }; queueMicrotask(() => r.onsuccess && r.onsuccess()); return r; }
              };
            }
          };
        }
      };
      req.result = db;
      if (req.onsuccess) req.onsuccess();
    });
    return req;
  }
};

const sandbox = {
  console, Math, Date, JSON, Number, String, Boolean, Array, Object, Map, Set, RegExp, Error, Promise,
  Intl, encodeURIComponent, decodeURIComponent, parseFloat, parseInt, isNaN, isFinite, queueMicrotask,
  setTimeout: () => 0, clearTimeout: () => {}, setInterval: () => 0, clearInterval: () => {},
  confirm: () => true, prompt: () => "zepsuty", alert: () => {}, scrollTo: () => {},
  Image: class { set src(_) {} },
  getComputedStyle: () => ({ fontSize: "14px" }),
  navigator: {},
  indexedDB: fakeIndexedDB,
  localStorage: {
    getItem: k => (memLS.has(k) ? memLS.get(k) : null),
    setItem: (k, v) => memLS.set(k, String(v)),
    removeItem: k => memLS.delete(k),
    clear: () => memLS.clear()
  },
  document: {
    getElementById: () => makeEl(),
    querySelector: () => makeEl(),
    querySelectorAll: () => [],
    createElement: () => makeEl(),
    createTextNode: () => ({}),
    createTreeWalker: () => ({ nextNode: () => false }),
    addEventListener() {},
    documentElement: makeEl(),
    body: makeEl(),
    activeElement: null,
    visibilityState: "visible"
  },
  location: { protocol: "https:", hostname: "localhost", reload() {} },
  addEventListener() {},
  NodeFilter: { SHOW_TEXT: 4 }
};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;

const ctx = vm.createContext(sandbox);
vm.runInContext(
  appCode + `\n;globalThis.__API__ = {
    getSt: () => st, setSt: v => { st = v; },
    MACHINE_SPECS, CATALOG_MACHINES,
    computeRowNumbers, aggregateSettlementRows, computeTaxSettlement, computeTaxForTotals,
    taxContractorShare, docComparison, deductBreakdown, simRyczalt,
    collectMeterReversals, hasEndReading, hasMeterReversal, cleanNum,
    applyEstimatesToRecord, propagateCorrection, rebuildLastKnownFromRecords,
    computePrizeStockSummary, computePrizeFlow, computePointTotals,
    buildSettlementSnapshot, buildCsvString, buildBackupJson, importCsvText, importBackupJson,
    planRecordDateMove, deleteRecordById, performRemoval, uiEndSeason,
    getMachinesForPoint, getSlotSerial, normalizeLegacyMachineName
  };`,
  ctx
);

const api = ctx.__API__;
const models = Object.keys(api.MACHINE_SPECS);

let seed = SEED >>> 0;
const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 0x100000000; };
const pick = arr => arr[Math.floor(rnd() * arr.length)];
const rndInt = (min, max) => Math.floor(rnd() * (max - min + 1)) + min;
const rndMoney = (max = 8000) => Math.round(rnd() * max * 100) / 100;
const approxEq = (a, b, eps = 0.02) => Math.abs((Number(a) || 0) - (Number(b) || 0)) <= eps;

const failures = new Map();
const fail = (code, detail, sample) => {
  if (!failures.has(code)) failures.set(code, { count: 0, detail, sample });
  failures.get(code).count++;
};

// ===== 1. FUZZER POJEDYNCZYCH ODCZYTÓW =====
for (let i = 0; i < ITERATIONS; i++) {
  const model = pick(models);
  const spec = api.MACHINE_SPECS[model];
  const cardInCounter = rnd() < 0.5;
  const mult = pick([spec.mult, 1, 2, 5]);
  const sharePct = pick([40, 50, 60, 100]);

  const row = {
    machine: model,
    serial: spec.prefix + String(rndInt(1, 99)).padStart(2, "0"),
    phase: "end",
    pulseMult: mult,
    cardInCounter,
    sharePct,
    machineCard: rnd() < 0.7 ? rndMoney(4000) : 0,
    serviceDeduct: rnd() < 0.3 ? rndMoney(300) : 0,
    refundsDeduct: rnd() < 0.3 ? rndMoney(200) : 0,
    conflictChoice: pick(["mech", "elec"]),
    subCounters: []
  };

  const evil = rnd() < 0.06;
  const makePair = () => {
    const s = rnd() < 0.15 ? 0 : rndInt(0, 50000);
    const e = evil ? pick([s - rndInt(1, 50), -rndInt(1, 20)]) : s + rndInt(0, 3000);
    return [String(s), String(e)];
  };

  if (Array.isArray(spec.counters) && spec.counters.length > 0) {
    row.subCounters = spec.counters.map(label => {
      const [ms, me] = makePair();
      const [es, ee] = rnd() < 0.5 ? [ms, me] : makePair();
      return {
        label, mechStart: ms, mechEnd: me, elecStart: es, elecEnd: ee,
        prizeMechStart: "0", prizeMechEnd: String(rndInt(0, 40)),
        prizeElecStart: "0", prizeElecEnd: String(rndInt(0, 40)),
        choice: pick(["mech", "elec"])
      };
    });
  } else {
    const [ms, me] = makePair();
    const [es, ee] = rnd() < 0.5 ? [ms, me] : makePair();
    row.mechStart = ms; row.mechEnd = me;
    row.elecStart = es; row.elecEnd = ee;
  }

  if (spec.prizeTiers === 1) {
    const s = rndInt(0, 50);
    const l = rnd() < 0.05 ? s + rndInt(1, 4) : rndInt(0, s);
    row.spStart = String(s); row.spLeft = String(l); row.spIssued = String(s - l);
    row.spVal = String(spec.prizeDefs[0]?.val ?? 100);
  } else if (spec.prizeTiers >= 2) {
    for (let t = 1; t <= spec.prizeTiers; t++) {
      const s = rndInt(0, 100);
      const l = rnd() < 0.03 ? s + 2 : rndInt(0, s);
      row[`t${t}Start`] = String(s); row[`t${t}Left`] = String(l); row[`t${t}Issued`] = String(s - l);
      row[`t${t}Val`] = String(spec.prizeDefs[t - 1]?.val ?? 10);
    }
    if (spec.hasBanknotes) {
      const bs = rndInt(0, 2000);
      const bl = rndInt(0, bs);
      row.bnStart = String(bs); row.bnLeft = String(bl); row.bnSpent = String(bs - bl);
    }
  }

  const c = api.computeRowNumbers(row);

  if ([c.meterTurnoverAmount, c.machineTurnover, c.expectedCashOnPoint, c.prizesCost, c.machineTurnoverAfterPrizes, c.fiftyPercentTurnover].some(v => !Number.isFinite(v))) {
    fail("ROW_NAN", "NaN/Infinity w computeRowNumbers", { row, c });
  }
  if (!Array.isArray(spec.counters) && (Number(row.mechEnd) < 0 || Number(row.elecEnd) < 0) && !c.hasAnyReversal) {
    fail("NEGATIVE_END_BYPASS", "Ujemny licznik końcowy ominął blokadę cofnięcia", {
      mechStart: row.mechStart, mechEnd: row.mechEnd, elecStart: row.elecStart, elecEnd: row.elecEnd
    });
  }
  if (!c.requiresSelection && !c.hasAnyReversal) {
    if (!approxEq(c.machineTurnover, c.expectedCashOnPoint + c.cardAmount)) {
      fail("CASH_CARD_MISMATCH", "Obrót != gotówka + karta", { machineTurnover: c.machineTurnover, cash: c.expectedCashOnPoint, card: c.cardAmount });
    }
    if (!approxEq(c.machineTurnoverAfterPrizes, c.machineTurnover - c.prizesCost)) {
      fail("PRIZE_DEDUCT_MISMATCH", "Do podziału != obrót - nagrody", { row, c });
    }
  }
}

// ===== 2. FUZZER PODATKÓW =====
const TAX_ITERS = Math.floor(ITERATIONS / 2);
for (let i = 0; i < TAX_ITERS; i++) {
  const mode = pick(["card", "full"]);
  const doc = pick(["none", "rachunek", "fv"]);
  const G = rnd() < 0.04 ? -rndMoney(500) : rndMoney(25000);
  const C = rnd() < 0.15 ? 0 : rndMoney(Math.max(100, G));
  const P = rnd() < 0.1 ? rndMoney(Math.max(100, G * 1.3)) : rndMoney(Math.max(0, G * 0.5));
  const PB = rnd() < 0.3 ? rndMoney(P) : 0;
  const X = mode === "card" && rnd() < 0.25 ? rndMoney(Math.max(0, G - C)) : 0;
  const c = pick([0.4, 0.5, 0.6]);
  const docAmt = rnd() < 0.5 ? 0 : rndMoney(Math.max(100, Math.abs(G) * 0.6));
  const vatPct = pick([0, 50, 100]);

  const res = api.computeTaxSettlement({ G, C, X, P, PB, vatPct, c, mode, doc, docAmt }, { vat: 0.23, pit: 0.19, zdr: 0.049 });

  if ([res.client, res.ed, res.vatPay, res.pit, res.zdr, res.clientDeduct, res.due].some(v => !Number.isFinite(v))) {
    fail("TAX_NAN", "NaN/Infinity w computeTaxSettlement", { G, C, X, P, mode, doc, docAmt, res });
  }
  if (mode === "full" && G > 0 && G >= P) {
    const sumOut = res.client + res.ed + res.vatPay + res.taxInc;
    if (!approxEq(sumOut, G - P, 0.05)) {
      fail("TAX_FULL_CONSERVATION", "Rozjazd bilansu trybu 100% (client + ed + vatPay + taxInc != G - P)", {
        G, P, doc, docAmt, expected: api.cleanNum(G - P), got: api.cleanNum(sumOut)
      });
    }
  }
  if (res.clientDeduct < -0.01) {
    fail("TAX_NEGATIVE_DEDUCT", "Ujemne potrącenie podatkowe z części klienta", { G, C, P, mode, doc, docAmt, clientDeduct: res.clientDeduct });
  }
  if (doc !== "none" && res.docBr < -0.01) {
    fail("TAX_NEGATIVE_DOC", "Ujemna automatyczna kwota dokumentu przy ujemnej bazie", { G, C, P, mode, doc, docBr: res.docBr });
  }
  if (res.clientDeduct > 0) {
    const bd = api.deductBreakdown(res);
    if (!bd || !approxEq(bd.vat + bd.pit + bd.zdr, res.clientDeduct, 0.01)) {
      fail("TAX_BREAKDOWN_MISMATCH", "Rozbicie VAT+PIT+zdr != clientDeduct", { res, bd });
    }
  }
}

// ===== 3. PROPAGACJA EDYCJI + ROUND-TRIP JSON/CSV =====
async function runStatefulAndBackupTests() {
  const pt = "Kołobrzeg Kemping";
  const slots = api.getMachinesForPoint(pt);
  const slot0 = slots[0];
  const m0 = api.normalizeLegacyMachineName(slot0.split("::")[0]);
  const sn0 = api.getSlotSerial(pt, slot0, m0);

  const rStart = { id: "t_s", year: 2026, date: "2026-06-01", ts: 1000, _seq: 101, machine: m0, serial: sn0, phase: "start", pulseMult: 1, cardInCounter: true, mechStart: "100", mechEnd: "", elecStart: "100", elecEnd: "" };
  const rEnd1 = { id: "t_e1", year: 2026, date: "2026-06-10", ts: 2000, _seq: 102, machine: m0, serial: sn0, phase: "end", pulseMult: 1, cardInCounter: true, mechStart: "100", mechEnd: "200", elecStart: "100", elecEnd: "200", machineCard: 50, frozenService: 0, frozenRefunds: 0 };
  const rEnd2 = { id: "t_e2", year: 2026, date: "2026-06-20", ts: 3000, _seq: 103, machine: m0, serial: sn0, phase: "end", pulseMult: 1, cardInCounter: true, mechStart: "200", mechEnd: "250", elecStart: "200", elecEnd: "250", machineCard: 0, frozenService: 0, frozenRefunds: 0 };

  api.getSt().records[pt] = [rStart, rEnd1, rEnd2];
  api.rebuildLastKnownFromRecords();

  const editedEnd1 = Object.assign({}, rEnd1, { mechEnd: "300", elecEnd: "300" });
  const prop = api.propagateCorrection(pt, rEnd1, editedEnd1, api.MACHINE_SPECS[m0]);
  const brokenNext = prop.changed.find(ch => Number(ch.mechEnd) < Number(ch.mechStart));
  if (brokenNext) {
    fail("PROPAGATE_CREATES_REVERSAL", "Edycja starszego odczytu zmieniła start następnego powyżej jego końca bez blokady", {
      nextStart: brokenNext.mechStart, nextEnd: brokenNext.mechEnd
    });
  }

  api.getSt().records[pt] = [rStart, rEnd1, rEnd2];
  api.getSt().eventsByPoint[pt] = [
    { id: "ev_1", type: "service", year: 2026, date: "2026-06-05 12:00", ts: 1500, _seq: 105, machine: m0, serial: sn0, amount: 20 }
  ];
  api.rebuildLastKnownFromRecords();
  const beforeTot = api.computePointTotals(pt, 2026);

  const jsonBackup = api.buildBackupJson();
  const csvBackup = api.buildCsvString();

  api.getSt().records[pt] = [];
  api.getSt().eventsByPoint[pt] = [];
  await api.importBackupJson(jsonBackup);
  const afterJsonTot = api.computePointTotals(pt, 2026);
  if (!approxEq(beforeTot.machineTurnover, afterJsonTot.machineTurnover) || !approxEq(beforeTot.halfProfit, afterJsonTot.halfProfit)) {
    fail("JSON_ROUNDTRIP_MISMATCH", "Sumy po wczytaniu kopii JSON nie zgadzają się ze stanem sprzed zapisu", { beforeTot, afterJsonTot });
  }

  api.getSt().records[pt] = [];
  api.getSt().eventsByPoint[pt] = [];
  await api.importCsvText(csvBackup);
  const afterCsvTot = api.computePointTotals(pt, 2026);
  if (!approxEq(beforeTot.machineTurnover, afterCsvTot.machineTurnover) || !approxEq(beforeTot.halfProfit, afterCsvTot.halfProfit)) {
    fail("CSV_ROUNDTRIP_MISMATCH", "Sumy po wczytaniu kopii CSV nie zgadzają się ze stanem sprzed zapisu", { beforeTot, afterCsvTot });
  }
}

await runStatefulAndBackupTests();

console.log(`\n=== RAPORT ROBOTA LOGICZNEGO (${ITERATIONS} odczytów + ${TAX_ITERS} podatków + kopia JSON/CSV, seed=${SEED}) ===`);
if (failures.size === 0) {
  console.log("OK — wszystkie testy przeszły czysto.");
} else {
  for (const [code, info] of failures.entries()) {
    console.log(`\n[BŁĄD] ${code} (trafień: ${info.count})`);
    console.log("Opis:", info.detail);
    console.log("Przykład:", JSON.stringify(info.sample));
  }
  process.exitCode = 1;
}
