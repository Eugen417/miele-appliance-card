import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const CARD_SOURCE = fs.readFileSync(path.join(ROOT_DIR, "miele-appliance-card.js"), "utf8");

function createMockDomElement(tag) {
  const el = {
    tagName: String(tag).toUpperCase(),
    className: "",
    hidden: false,
    value: "",
    checked: false,
    placeholder: "",
    src: "",
    textContent: "",
    _innerHTML: "",
    style: {
      _props: {},
      setProperty(k, v) { this._props[k] = String(v); },
      removeProperty(k) { delete this._props[k]; }
    },
    attributes: {},
    children: [],
    _listeners: {},
    setAttribute(k, v) { this.attributes[k] = String(v); },
    getAttribute(k) { return this.attributes[k] ?? null; },
    addEventListener(type, fn) { (this._listeners[type] = this._listeners[type] || []).push(fn); },
    click() { for (const fn of this._listeners.click || []) fn({ stopPropagation() {}, preventDefault() {} }); },
    appendChild(child) { this.children.push(child); return child; },
    append(...nodes) { this.children.push(...nodes); },
    prepend(child) { this.children.unshift(child); },
    querySelector() { return null; },
    querySelectorAll(sel) {
      if (sel === "[data-ref]") {
        const refs = [];
        const re = /data-ref="([^"]+)"/g;
        let m;
        while ((m = re.exec(this._innerHTML)) !== null) {
          const refEl = createMockDomElement("div");
          refEl.setAttribute("data-ref", m[1]);
          refs.push(refEl);
        }
        return refs;
      }
      return [];
    }
  };
  Object.defineProperty(el, "innerHTML", {
    get() { return this._innerHTML; },
    set(v) { this._innerHTML = String(v); }
  });
  return el;
}

function loadCardSandbox() {
  class MockHTMLElement {
    constructor() {
      this.style = {
        _props: {},
        setProperty(k, v) { this._props[k] = String(v); },
        removeProperty(k) { delete this._props[k]; }
      };
      this.shadowRoot = null;
      this._events = [];
    }
    attachShadow() {
      this.shadowRoot = createMockDomElement("shadow-root");
      return this.shadowRoot;
    }
    dispatchEvent(ev) {
      this._events.push(ev);
      return true;
    }
  }

  const ctx = {
    console,
    URL,
    HTMLElement: MockHTMLElement,
    CustomEvent: class {
      constructor(type, init = {}) {
        this.type = type;
        this.detail = init.detail;
      }
    },
    customElements: {
      _reg: new Map(),
      get(name) { return this._reg.get(name); },
      define(name, cls) { this._reg.set(name, cls); }
    },
    window: { customCards: [] },
    navigator: { language: "ru-RU" },
    document: {
      hidden: false,
      currentScript: { src: "http://ha.local:8123/local/community/miele-appliance-card/miele-appliance-card.js" },
      createElement: (tag) => createMockDomElement(tag),
      querySelectorAll: () => []
    },
    setTimeout,
    clearTimeout,
    setInterval: () => 1,
    clearInterval: () => {}
  };

  vm.createContext(ctx);
  vm.runInContext(
    CARD_SOURCE +
      "\n;globalThis.__MIELE = { CARD_VERSION, I18N_KEYS, I18N, resolveLang, normalizeCustomLocaleUrl, sanitizeImageUrl, buildImageCandidates, resolveApplianceEntities, detectApplianceType, resolveApplianceTitle, formatTranslatedState, formatRemainingDuration, formatFinishClock, formatMetricNumber, computeTemperatureColor, computeForecastColor, computeFittedStageWidth, hasWatchedStatesChanged, captureWatchedSnapshot, isMieleApplianceStatusEntity, MieleApplianceCard, MieleApplianceCardEditor };",
    ctx
  );
  return ctx;
}

const ctx = loadCardSandbox();
const M = ctx.__MIELE;

test("1. locale packs have 100% key parity across ru, en, de including fixed German keys", () => {
  assert.ok(M.I18N_KEYS.length >= 180);
  for (const lang of ["ru", "en", "de"]) {
    assert.ok(M.I18N[lang], `Missing pack ${lang}`);
    assert.equal(Object.keys(M.I18N[lang]).length, M.I18N_KEYS.length);
    for (const k of M.I18N_KEYS) {
      assert.ok(typeof M.I18N[lang][k] === "string" && M.I18N[lang][k].length > 0, `Empty ${lang}.${k}`);
    }
  }
  assert.equal(M.I18N.de["state.quick_hygiene"], "Schnelle Hygiene");
  assert.equal(M.I18N.de["state.machine_iron"], "Mangelfeucht");
});

test("2. resolveApplianceEntities auto-discovers HA Core Miele entities via device_id & translation_key", () => {
  const hass = {
    entities: {
      "sensor.w1_status": { entity_id: "sensor.w1_status", device_id: "dev_w1", platform: "miele", translation_key: "status" },
      "sensor.w1_prog": { entity_id: "sensor.w1_prog", device_id: "dev_w1", platform: "miele", translation_key: "program_id" },
      "sensor.w1_phase": { entity_id: "sensor.w1_phase", device_id: "dev_w1", platform: "miele", translation_key: "program_phase" },
      "sensor.w1_rem": { entity_id: "sensor.w1_rem", device_id: "dev_w1", platform: "miele", translation_key: "remaining_time" },
      "sensor.w1_td1": { entity_id: "sensor.w1_td1", device_id: "dev_w1", platform: "miele", translation_key: "twin_dos_1_level" },
      "button.w1_start_en": { entity_id: "button.w1_start_en", device_id: "dev_w1", platform: "miele", translation_key: "start" },
      "button.w1_stop_en": { entity_id: "button.w1_stop_en", device_id: "dev_w1", platform: "miele", translation_key: "stop" },
      "button.w1_pause_en": { entity_id: "button.w1_pause_en", device_id: "dev_w1", platform: "miele", translation_key: "pause" },
      "switch.w1_pwr": { entity_id: "switch.w1_pwr", device_id: "dev_w1", platform: "miele", translation_key: "power" },
      "binary_sensor.w1_hatch": { entity_id: "binary_sensor.w1_hatch", device_id: "dev_w1", platform: "miele", device_class: "door" },
      "binary_sensor.w1_notif": { entity_id: "binary_sensor.w1_notif", device_id: "dev_w1", platform: "miele", device_class: "problem", translation_key: "notification_active" },
      "binary_sensor.w1_fault": { entity_id: "binary_sensor.w1_fault", device_id: "dev_w1", platform: "miele", device_class: "problem" }
    },
    states: {}
  };
  const res = M.resolveApplianceEntities(hass, { entity: "sensor.w1_status" });
  assert.equal(res.program, "sensor.w1_prog");
  assert.equal(res.td1, "sensor.w1_td1");
  assert.equal(res.start, "button.w1_start_en");
  assert.equal(res.stop, "button.w1_stop_en");
  assert.equal(res.pause, "button.w1_pause_en");
  assert.equal(res.door, "binary_sensor.w1_hatch");
  assert.equal(res.notification, "binary_sensor.w1_notif");
  assert.equal(res.problem, "binary_sensor.w1_fault");
  assert.equal(M.detectApplianceType(hass, "sensor.w1_status", "auto"), "washer");
});

test("3. resolveApplianceEntities supports legacy astrandb/miele Russian/English suffixes & status stripping", () => {
  const hass = {
    states: {
      "sensor.stiralnaia_mashina": { state: "in_use" },
      "sensor.stiralnaia_mashina_program_phase": { state: "main_wash" },
      "sensor.stiralnaia_mashina_twindos_1_level": { state: "80" },
      "button.stiralnaia_mashina_zapustit": { state: "unknown" },
      "button.stiralnaia_mashina_ostanovit": { state: "unknown" }
    }
  };
  const res = M.resolveApplianceEntities(hass, { entity: "sensor.stiralnaia_mashina" });
  assert.equal(res.td1, "sensor.stiralnaia_mashina_twindos_1_level");
  assert.equal(res.start, "button.stiralnaia_mashina_zapustit");
  assert.equal(res.stop, "button.stiralnaia_mashina_ostanovit");

  const dryerHass = {
    states: {
      "sensor.t1_dryer_status": { state: "in_use" },
      "sensor.t1_dryer_drying_step": { state: "extra_dry" }
    }
  };
  assert.equal(M.detectApplianceType(dryerHass, "sensor.t1_dryer_status", "auto"), "dryer");
});

test("4. XSS & image URL sanitization blocks unsafe protocols and migrates legacy GitHub Raw URLs to local package", () => {
  assert.ok(M.sanitizeImageUrl('javascript:alert(1)', "washer").startsWith("data:image/svg+xml"));
  assert.ok(M.sanitizeImageUrl('/local/miele/x.webp" onerror="alert(1)', "washer").startsWith("data:image/svg+xml"));
  assert.ok(M.sanitizeImageUrl('/local/../secrets.yaml', "washer").startsWith("data:image/svg+xml"));
  assert.ok(M.sanitizeImageUrl('//evil.example.com/a.webp', "dryer").startsWith("data:image/svg+xml"));

  const migrated = M.sanitizeImageUrl("https://raw.githubusercontent.com/Eugen417/miele-appliance-card/main/dryer.webp", "dryer");
  assert.ok(migrated.includes("/dryer.webp?v="), `Expected local dryer.webp with version query, got ${migrated}`);
  assert.equal(M.sanitizeImageUrl("/local/custom/my_washer.webp", "washer"), "/local/custom/my_washer.webp");

  assert.equal(M.normalizeCustomLocaleUrl("/local/nl.json?v=2"), "/local/nl.json?v=2");
  assert.equal(M.normalizeCustomLocaleUrl("https://evil.com/nl.json"), "");
  assert.equal(M.normalizeCustomLocaleUrl("/local/../secrets.json"), "");
});

const toPlain = (obj) => JSON.parse(JSON.stringify(obj));

test("5. getStubConfig & setConfig never throw in an empty HA home (Card Picker preview safe)", () => {
  const emptyHass = { language: "ru", states: {}, entities: {}, devices: {}, areas: {} };
  const stub = M.MieleApplianceCard.getStubConfig(emptyHass, [], []);
  assert.equal(stub.entity, "");

  const card = new M.MieleApplianceCard();
  assert.doesNotThrow(() => {
    card.setConfig(stub);
    card.hass = emptyHass;
  });
  assert.equal(card._els.demoPill.hidden, false);
  assert.deepEqual(toPlain(card.getGridOptions()), { columns: 6, min_columns: 2, max_columns: 12, rows: 6, min_rows: 2 });

  card.setConfig({ ...stub, display_mode: "compact" });
  assert.deepEqual(toPlain(card.getGridOptions()), { columns: 6, min_columns: 2, max_columns: 12, rows: 2, min_rows: 1 });
});

test("6. HA 2026.11+ formatEntityName, Child Devices area inheritance & formatEntityState fallback", () => {
  const stObj = { entity_id: "sensor.miele_child_status", state: "brand_new_cloud_program" };
  const hass = {
    language: "ru",
    entities: { "sensor.miele_child_status": { entity_id: "sensor.miele_child_status", device_id: "child_1" } },
    devices: {
      parent_1: { id: "parent_1", name: "Miele T1", area_id: "laundry_room" },
      child_1: { id: "child_1", name: "Сушильный модуль", parent_device_id: "parent_1" }
    },
    areas: { laundry_room: { area_id: "laundry_room", name: "Прачечная" } },
    formatEntityName: (_obj, parts) => (Array.isArray(parts) ? "Miele T1 Сушильный модуль" : "Статус"),
    formatEntityState: () => "Свежесть облака"
  };
  const info = M.resolveApplianceTitle(hass, stObj, {}, "ru", "dryer");
  assert.equal(info.title, "Miele T1 Сушильный модуль");
  assert.equal(info.areaName, "Прачечная");
  assert.equal(M.formatTranslatedState(hass, stObj, "ru", "auto"), "Свежесть облака");
});

test("7. duration formatting, temperature gradient, O(K) state filter & two-tap confirm_controls", () => {
  assert.equal(M.formatRemainingDuration({ state: "42", attributes: {} }, "ru"), "42 мин");
  assert.equal(M.formatRemainingDuration({ state: "125", attributes: {} }, "ru"), "2 ч 05 мин");
  assert.equal(M.formatRemainingDuration({ state: "01:30", attributes: {} }, "en"), "1 h 30 min");
  assert.equal(M.formatRemainingDuration({ state: "3600", attributes: { unit_of_measurement: "s" } }, "de"), "1 Std. 00 Min.");
  assert.equal(M.computeTemperatureColor(20), "rgb(0,191,255)");
  assert.equal(M.computeTemperatureColor(90), "rgb(255,0,0)");

  const calls = [];
  const hass1 = {
    language: "ru",
    themes: { darkMode: true },
    entities: {},
    devices: {},
    areas: {},
    states: {
      "sensor.w1": { state: "in_use" },
      "switch.w1_power": { state: "on" },
      "button.w1_stop": { state: "unknown" },
      "sensor.unrelated_clock": { state: "12:00" }
    },
    callService: (domain, service, data) => calls.push({ domain, service, data })
  };

  const snap = M.captureWatchedSnapshot(hass1, ["sensor.w1", "switch.w1_power"]);
  const hass2 = { ...hass1, states: { ...hass1.states, "sensor.unrelated_clock": { state: "12:01" } } };
  assert.equal(M.hasWatchedStatesChanged(snap, hass2, ["sensor.w1", "switch.w1_power"]), false);

  const card = new M.MieleApplianceCard();
  card.setConfig({ entity: "sensor.w1", display_mode: "smart", confirm_controls: true });
  card.hass = hass1;
  assert.equal(card._els.compactTile.hidden, true);
  assert.equal(card._els.stageOuter.hidden, false);

  card._els.startBtn.click();
  assert.equal(calls.length, 0);
  assert.equal(card._els.toast.hidden, false);

  card._els.startBtn.click();
  assert.equal(calls.length, 1);
  assert.deepEqual(toPlain(calls[0]), { domain: "button", service: "press", data: { entity_id: "button.w1_stop" } });
});

test("8. window.customCards registration & getEntitySuggestion targets only Miele laundry status sensors", () => {
  const entry = ctx.window.customCards.find((c) => c.type === "miele-appliance-card");
  assert.ok(entry);
  assert.equal(entry.preview, true);
  assert.equal(typeof entry.getEntitySuggestion, "function");

  const hass = {
    entities: {
      "sensor.washer_status": { entity_id: "sensor.washer_status", device_id: "d1", platform: "miele", translation_key: "status" },
      "sensor.washer_spin": { entity_id: "sensor.washer_spin", device_id: "d1", platform: "miele", translation_key: "spin_speed" },
      "sensor.room_temp": { entity_id: "sensor.room_temp", device_id: "d2", platform: "esphome" }
    },
    states: {}
  };
  assert.equal(entry.getEntitySuggestion(hass, "sensor.room_temp"), null);
  const suggestion = entry.getEntitySuggestion(hass, "sensor.washer_status");
  assert.deepEqual(toPlain(suggestion), {
    config: {
      type: "custom:miele-appliance-card",
      entity: "sensor.washer_status",
      appliance_type: "washer"
    }
  });
});

test("9. MieleApplianceCardEditor cleans legacy GitHub Raw image URL and resets coordinates", () => {
  const editor = new M.MieleApplianceCardEditor();
  editor.setConfig({
    entity: "sensor.w1",
    image: "https://raw.githubusercontent.com/Eugen417/miele-appliance-card/main/washer.webp",
    ring_x: 52,
    ring_y: 44
  });
  editor.hass = { language: "ru", states: { "sensor.w1": { state: "off" } }, entities: {}, devices: {}, areas: {} };
  editor._els.resetPosBtn.click();
  assert.equal(editor._events.length, 1);
  const emitted = toPlain(editor._events[0].detail.config);
  assert.equal(emitted.image, undefined);
  assert.equal(emitted.ring_x, undefined);
  assert.equal(emitted.ring_y, undefined);
  assert.equal(emitted.entity, "sensor.w1");
});

test("10. card_size, card_height & computeFittedStageWidth auto-scale icons/text to rendered image width", () => {
  // Fit only by width (Masonry)
  assert.equal(Math.round(M.computeFittedStageWidth({ availWidth: 400, availHeight: 200, bodyScalePct: 100, fitHeight: false })), 400);
  assert.equal(Math.round(M.computeFittedStageWidth({ availWidth: 400, availHeight: 200, bodyScalePct: 60, fitHeight: false })), 240);

  // Fit by both width and height (Sections rows / card_height) -> prevents bottom clipping
  const fitted = M.computeFittedStageWidth({ availWidth: 500, availHeight: 250, bodyScalePct: 100, imgRatio: 0.7, fitHeight: true });
  assert.equal(Math.round(fitted), 175);

  const card = new M.MieleApplianceCard();
  card.setConfig({ entity: "sensor.w1", card_size: 75, card_height: 300, card_width: 80 });
  assert.equal(card.style._props["--miele-card-width"], "75%");
  assert.equal(card.style._props["--miele-card-height"], "300px");
  assert.equal(card.style._props["--miele-body-width"], "80%");

  card.hass = { language: "ru", states: { "sensor.w1": { state: "off" } }, entities: {}, devices: {}, areas: {} };
  card._els.stageOuter.clientWidth = 400;
  card._els.stageOuter.clientHeight = 250;
  card._syncStageMetrics();
  assert.equal(card._els.card.getAttribute("data-fit-height"), "1");
  // 250 * (769/1100) * 0.8 = 139.818... -> stagePx auto-updates icon & font sizing
  assert.equal(card._els.stage.style._props["--miele-stage-width"], "139px");
  assert.equal(card._els.stage.style._props["--miele-stage-px"], "139.8px");
});

test("11. Chrome compatibility: WebP local assets, no container-type flex collapse, and availH < 100 guard", () => {
  assert.ok(!CARD_SOURCE.includes("container-type: inline-size"), "Must not use container-type: inline-size on flex stage");
  const svgFallback = M.sanitizeImageUrl("javascript:alert(1)", "washer");
  assert.ok(decodeURIComponent(svgFallback).includes('width="700" height="1000"'));

  const card = new M.MieleApplianceCard();
  card.setConfig({ entity: "sensor.w1", card_height: 300 });
  card.hass = { language: "ru", states: { "sensor.w1": { state: "off" } }, entities: {}, devices: {}, areas: {} };
  card._els.stageOuter.clientWidth = 420;
  card._els.stageOuter.clientHeight = 20; // Transient pre-layout height must not collapse stage
  card._syncStageMetrics();
  assert.equal(card._els.stage.style._props["--miele-stage-width"], undefined);
  assert.equal(card._els.stage.style._props["--miele-stage-px"], "420.0px");
});

test("12. Washer-Dryer combo (WT1) auto-detection, drying_step + wash sensors, notification alert & unavailable TwinDos hiding", () => {
  const hass = {
    language: "ru",
    entities: {
      "sensor.wt1_status": { entity_id: "sensor.wt1_status", device_id: "dev_wt1", platform: "miele", translation_key: "status" },
      "sensor.wt1_phase": { entity_id: "sensor.wt1_phase", device_id: "dev_wt1", platform: "miele", translation_key: "program_phase" },
      "sensor.wt1_prog": { entity_id: "sensor.wt1_prog", device_id: "dev_wt1", platform: "miele", translation_key: "program_id" },
      "sensor.wt1_temp": { entity_id: "sensor.wt1_temp", device_id: "dev_wt1", platform: "miele", translation_key: "target_temperature" },
      "sensor.wt1_spin": { entity_id: "sensor.wt1_spin", device_id: "dev_wt1", platform: "miele", translation_key: "spin_speed" },
      "sensor.wt1_water": { entity_id: "sensor.wt1_water", device_id: "dev_wt1", platform: "miele", translation_key: "water_consumption" },
      "sensor.wt1_dry": { entity_id: "sensor.wt1_dry", device_id: "dev_wt1", platform: "miele", translation_key: "drying_step" },
      "sensor.wt1_td1": { entity_id: "sensor.wt1_td1", device_id: "dev_wt1", platform: "miele", translation_key: "twin_dos_1_level" },
      "sensor.wt1_td2": { entity_id: "sensor.wt1_td2", device_id: "dev_wt1", platform: "miele", translation_key: "twin_dos_2_level" },
      "binary_sensor.wt1_notif": { entity_id: "binary_sensor.wt1_notif", device_id: "dev_wt1", platform: "miele", translation_key: "notification_active" }
    },
    devices: { dev_wt1: { id: "dev_wt1", name: "Стиральная машина с сушкой" } },
    areas: {},
    states: {
      "sensor.wt1_status": { entity_id: "sensor.wt1_status", state: "in_use" },
      "sensor.wt1_phase": { entity_id: "sensor.wt1_phase", state: "drying" },
      "sensor.wt1_prog": { entity_id: "sensor.wt1_prog", state: "cottons" },
      "sensor.wt1_temp": { entity_id: "sensor.wt1_temp", state: "40", attributes: { unit_of_measurement: "°C" } },
      "sensor.wt1_spin": { entity_id: "sensor.wt1_spin", state: "1400" },
      "sensor.wt1_water": { entity_id: "sensor.wt1_water", state: "24" },
      "sensor.wt1_dry": { entity_id: "sensor.wt1_dry", state: "normal" },
      "sensor.wt1_td1": { entity_id: "sensor.wt1_td1", state: "unavailable" },
      "sensor.wt1_td2": { entity_id: "sensor.wt1_td2", state: "unavailable" },
      "binary_sensor.wt1_notif": { entity_id: "binary_sensor.wt1_notif", state: "on" }
    }
  };

  assert.equal(M.detectApplianceType(hass, "sensor.wt1_status", "auto"), "washer_dryer");

  const card = new M.MieleApplianceCard();
  card.setConfig({ entity: "sensor.wt1_status", appliance_type: "auto" });
  card.hass = hass;

  assert.equal(card._els.tempBtn.hidden, false);
  assert.equal(card._els.speedBtn.hidden, false);
  assert.equal(card._els.dryingBtn.hidden, false);
  assert.equal(card._els.dryingBtn.textContent, "Нормальная");
  assert.equal(card._els.twindosWrap.hidden, true);
  assert.equal(card._els.alertBtn.hidden, false);
  assert.equal(card._els.cmpIcon.getAttribute("icon"), "mdi:tumble-dryer");
});

test("13. Core button/switch availability, MobileStart guard, delayed start_in, finish clock & metric rounding", () => {
  assert.equal(M.formatMetricNumber("18.49", 0), "18");
  assert.equal(M.formatMetricNumber("0.4500001", 1), "0.5");
  assert.equal(M.formatMetricNumber("2.00", 1), "2");
  assert.equal(M.formatTranslatedState({}, { state: "custom_program_7" }, "ru", "ru"), "Своя программа 7");
  assert.ok(M.formatFinishClock({ state: "2026-12-28T15:45:00Z" }, "ru").includes(":"));

  const calls = [];
  const hass = {
    language: "ru",
    entities: {
      "sensor.w1": { entity_id: "sensor.w1", device_id: "d1", platform: "miele", translation_key: "status" },
      "sensor.w1_start_in": { entity_id: "sensor.w1_start_in", device_id: "d1", platform: "miele", translation_key: "start_time" },
      "sensor.w1_ef": { entity_id: "sensor.w1_ef", device_id: "d1", platform: "miele", translation_key: "energy_forecast" },
      "switch.w1_pwr": { entity_id: "switch.w1_pwr", device_id: "d1", platform: "miele", translation_key: "power" },
      "button.w1_start": { entity_id: "button.w1_start", device_id: "d1", platform: "miele", translation_key: "start" },
      "button.w1_stop": { entity_id: "button.w1_stop", device_id: "d1", platform: "miele", translation_key: "stop" },
      "button.w1_pause": { entity_id: "button.w1_pause", device_id: "d1", platform: "miele", translation_key: "pause" },
      "binary_sensor.w1_ms": { entity_id: "binary_sensor.w1_ms", device_id: "d1", platform: "miele", translation_key: "mobile_start" }
    },
    devices: {},
    areas: {},
    states: {
      "sensor.w1": { state: "waiting_to_start" },
      "sensor.w1_start_in": { state: "90", attributes: { unit_of_measurement: "min" } },
      "sensor.w1_ef": { state: "66.66666667" },
      "switch.w1_pwr": { state: "unavailable" },
      "button.w1_start": { state: "unavailable" },
      "button.w1_stop": { state: "unavailable" },
      "button.w1_pause": { state: "unknown" },
      "binary_sensor.w1_ms": { state: "off" }
    },
    callService: (d, s, data) => calls.push({ d, s, data })
  };

  const card = new M.MieleApplianceCard();
  card._showForecast = true;
  card.setConfig({ entity: "sensor.w1" });
  card.hass = hass;

  assert.equal(card._els.energyVal.textContent, "67%");
  assert.equal(card._els.remBtn.textContent, "⏱ 1 ч 30 мин");
  assert.equal(card._els.remBtn.getAttribute("data-delayed"), "1");
  assert.equal(card._els.ringFg.style.opacity, "0");
  assert.ok(!CARD_SOURCE.includes("button.hit-btn"), "button.hit-btn specificity must not override accent colors");
  assert.equal(card._els.powerBtn.style.opacity, "0.45");
  assert.equal(card._els.startBtn.style.opacity, "0.45");

  // Power unavailable -> toast, no service call
  card._els.powerBtn.click();
  assert.equal(calls.length, 0);
  assert.equal(card._els.toast.hidden, false);

  // Start unavailable / MobileStart off -> toast, no service call
  card._els.startBtn.click();
  assert.equal(calls.length, 0);

  // Running with stop unavailable & pause available -> presses pause
  card.hass = { ...hass, states: { ...hass.states, "sensor.w1": { state: "in_use" } } };
  card._els.startBtn.click();
  assert.equal(calls.length, 1);
  assert.deepEqual(toPlain(calls[0]), { d: "button", s: "press", data: { entity_id: "button.w1_pause" } });
});

