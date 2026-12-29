/**
 * Miele Appliance Card v2.1.0b3
 * Modern interactive Lovelace custom card for Miele W1 / T1 / WT1 washing & drying machines.
 * Compatible with Home Assistant 2026.9+ / 2026.12+ (Core Miele & Custom Miele integrations).
 * License: MIT | Author: Eugen417
 */

const CARD_VERSION = "2.1.0b3";
const DEFAULT_IMG_RATIO = 769 / 1100;
const REPO_DOC_URL = "https://github.com/Eugen417/miele-appliance-card";
const RAW_WASHER_FALLBACK = "https://raw.githubusercontent.com/Eugen417/miele-appliance-card/main/washer.webp";
const RAW_DRYER_FALLBACK = "https://raw.githubusercontent.com/Eugen417/miele-appliance-card/main/dryer.webp";

const LEGACY_RAW_IMAGES = new Set([
  RAW_WASHER_FALLBACK,
  RAW_DRYER_FALLBACK,
  "https://raw.githubusercontent.com/Eugen417/miele-appliance-card/dev/washer.webp",
  "https://raw.githubusercontent.com/Eugen417/miele-appliance-card/dev/dryer.webp"
]);

const DEFAULT_COORDS = Object.freeze({
  ring_size: 55,
  ring_x: 50,
  ring_y: 43,
  drum_x: 50,
  drum_y: 43,
  water_x: 20,
  water_y: 87,
  energy_x: 90,
  energy_y: 20,
  power_x: 81.5,
  power_y: 5.5,
  start_x: 61,
  start_y: 5.5
});

function buildFallbackApplianceSvgUri(isDryer) {
  const accent = isDryer ? "#38bdf8" : "#ff8c00";
  const badge = isDryer ? "T1" : "W1";
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="700" height="1000" viewBox="0 0 700 1000">` +
    `<defs>` +
    `<linearGradient id="body" x1="0" y1="0" x2="0" y2="1">` +
    `<stop offset="0%" stop-color="#f8fafc"/><stop offset="100%" stop-color="#e2e8f0"/>` +
    `</linearGradient>` +
    `<radialGradient id="drum" cx="50%" cy="50%" r="50%">` +
    `<stop offset="0%" stop-color="#0f172a"/><stop offset="78%" stop-color="#1e293b"/><stop offset="100%" stop-color="#334155"/>` +
    `</radialGradient>` +
    `</defs>` +
    `<rect x="16" y="12" width="668" height="976" rx="44" fill="url(#body)" stroke="#cbd5e1" stroke-width="6"/>` +
    `<rect x="16" y="12" width="668" height="118" rx="40" fill="#1e293b"/>` +
    `<rect x="44" y="34" width="180" height="72" rx="14" fill="#334155" stroke="#475569" stroke-width="2"/>` +
    `<text x="134" y="79" fill="#f8fafc" font-family="system-ui,sans-serif" font-size="28" font-weight="700" text-anchor="middle">Miele ${badge}</text>` +
    `<rect x="250" y="32" width="398" height="76" rx="14" fill="#090d16" stroke="#334155" stroke-width="2"/>` +
    `<line x1="20" y1="132" x2="680" y2="132" stroke="${accent}" stroke-width="4" opacity="0.75"/>` +
    `<circle cx="350" cy="430" r="226" fill="#475569"/>` +
    `<circle cx="350" cy="430" r="206" fill="#0f172a" stroke="#94a3b8" stroke-width="10"/>` +
    `<circle cx="350" cy="430" r="176" fill="url(#drum)"/>` +
    `<rect x="46" y="752" width="240" height="196" rx="20" fill="#1e293b" opacity="0.88"/>` +
    `<rect x="312" y="752" width="342" height="196" rx="20" fill="#1e293b" opacity="0.88"/>` +
    `</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const FALLBACK_WASHER_SVG_URI = buildFallbackApplianceSvgUri(false);
const FALLBACK_DRYER_SVG_URI = buildFallbackApplianceSvgUri(true);

function detectModuleBaseUrl() {
  try {
    if (typeof document !== "undefined") {
      const current = document.currentScript && document.currentScript.src;
      if (current) return current.slice(0, current.lastIndexOf("/") + 1);
      const scripts = document.querySelectorAll
        ? document.querySelectorAll('script[src*="miele-appliance-card"]')
        : [];
      for (const s of scripts) {
        if (s && s.src) return s.src.slice(0, s.src.lastIndexOf("/") + 1);
      }
    }
    const stack = String(new Error().stack || "");
    const match = stack.match(/((?:https?:\/\/|\/)[^\s)]+?\/)miele-appliance-card\.js/i);
    if (match && match[1]) return match[1];
  } catch (_err) {
    // Ignore environment lookup errors in sandboxed contexts
  }
  return "/local/community/miele-appliance-card/";
}

const MODULE_BASE_URL = detectModuleBaseUrl();

// @MIELE-I18N-START (auto-generated from locales/*.json via node scripts/sync-locales.mjs)
const I18N_KEYS = [
  "native_name",
  "state.extra_dry",
  "state.hand_iron_1",
  "state.hand_iron_2",
  "state.machine_iron",
  "state.normal",
  "state.normal_plus",
  "state.slightly_dry",
  "state.smoothing",
  "state.not_running",
  "state.pre_wash",
  "state.main_wash",
  "state.rinse",
  "state.spin",
  "state.drain",
  "state.anti_crease",
  "state.cooling_down",
  "state.drying",
  "state.finished",
  "state.cleaning",
  "state.freshen_up",
  "state.program_running",
  "state.off",
  "state.on",
  "state.in_use",
  "state.program_ended",
  "state.failure",
  "state.automatic_start",
  "state.flex_load_active",
  "state.rinse_hold",
  "state.idle",
  "state.program_interrupted",
  "state.waiting_to_start",
  "state.not_connected",
  "state.paused",
  "state.pause",
  "state.programmed",
  "state.service",
  "state.delay_start",
  "state.automatic_plus",
  "state.bed_linen",
  "state.cool_air",
  "state.warm_air",
  "state.cottonrepair",
  "state.cottons_eco",
  "state.curtains",
  "state.dark_jeans",
  "state.down_filled_items",
  "state.easy_care",
  "state.first_wash",
  "state.game_pieces",
  "state.outdoor_garments",
  "state.powerfresh",
  "state.pre_ironing",
  "state.quick_power_wash",
  "state.rinse_out_lint",
  "state.separate_rinse_starch",
  "state.smartmatic",
  "state.starch",
  "state.steam_care",
  "state.steam_smoothing",
  "state.stuffed_toys",
  "state.trainers_refresh",
  "state.no_program",
  "state.delicates",
  "state.cottons",
  "state.minimum_iron",
  "state.woollens",
  "state.silks",
  "state.shirts",
  "state.express_20",
  "state.dark_garments",
  "state.denim",
  "state.outerwear",
  "state.proofing",
  "state.sportswear",
  "state.trainers",
  "state.down_duvets",
  "state.pillows",
  "state.cottons_hygiene",
  "state.eco_40_60",
  "state.drain_spin",
  "state.clean_machine",
  "state.silks_handcare",
  "state.downs_duvets",
  "state.eco",
  "state.express",
  "state.gentle_denim",
  "state.gentle_smoothing",
  "state.large_pillows",
  "state.pillows_sanitize",
  "state.quick_hygiene",
  "state.quick_power_dry",
  "state.standard_pillows",
  "state.woollens_handcare",
  "state.automatic",
  "state.basket_program",
  "state.timed_drying",
  "state.locked",
  "state.autocleaning",
  "state.soak",
  "state.venting",
  "state.starch_stop",
  "state.freshen_up_and_moisten",
  "state.hygiene",
  "state.hygiene_drying",
  "state.disinfecting",
  "state.cancelled",
  "state.hand_iron",
  "state.moisten",
  "state.thermo_spin",
  "state.comfort_cooling",
  "state.safety_cooling",
  "state.rinses",
  "state.perfect_dry_active",
  "state.table_linen",
  "state.towels",
  "state.whites",
  "state.baby_clothes",
  "state.quick_intense",
  "state.hand_wash",
  "ui.card_name",
  "ui.card_description",
  "ui.washer_default_title",
  "ui.dryer_default_title",
  "ui.washer_dryer_default_title",
  "ui.phase1",
  "ui.phase2",
  "ui.clean_filter",
  "ui.problem_alert",
  "ui.demo_badge",
  "ui.select_entity",
  "ui.entity_not_found",
  "ui.door_open",
  "ui.door_locked",
  "ui.confirm_power_off",
  "ui.confirm_stop",
  "ui.forecast_water",
  "ui.forecast_energy",
  "ui.custom_program",
  "ui.starts_in",
  "ui.finish_at",
  "ui.enable_mobile_start",
  "ui.remote_unavailable",
  "unit.min",
  "unit.hour_short",
  "unit.rpm",
  "unit.liter",
  "unit.kwh",
  "a11y.toggle_power",
  "a11y.start",
  "a11y.stop",
  "a11y.pause",
  "a11y.door_status",
  "a11y.open_details",
  "a11y.expand_card",
  "a11y.collapse_card",
  "editor.sec_basic",
  "editor.entity",
  "editor.appliance_type",
  "editor.type_auto",
  "editor.type_washer",
  "editor.type_dryer",
  "editor.type_washer_dryer",
  "editor.display_mode",
  "editor.mode_full",
  "editor.mode_compact",
  "editor.mode_smart",
  "editor.lang",
  "editor.lang_auto",
  "editor.custom_locale_url",
  "editor.show_header",
  "editor.name",
  "editor.confirm_controls",
  "editor.sec_design",
  "editor.surface_theme",
  "editor.theme_auto",
  "editor.theme_light",
  "editor.theme_dark",
  "editor.theme_matte",
  "editor.theme_transparent",
  "editor.card_size",
  "editor.card_height",
  "editor.card_width",
  "editor.theme_color",
  "editor.icon_scale",
  "editor.text_scale",
  "editor.image",
  "editor.sec_pos",
  "editor.reset_pos",
  "editor.ring_size",
  "editor.ring_xy",
  "editor.drum_xy",
  "editor.water_xy",
  "editor.energy_xy",
  "editor.power_xy",
  "editor.start_xy",
  "editor.sec_adv",
  "editor.adv_hint",
  "editor.auto_found",
  "editor.ov_program",
  "editor.ov_phase",
  "editor.ov_remaining",
  "editor.ov_elapsed",
  "editor.ov_power",
  "editor.ov_start",
  "editor.ov_stop",
  "editor.ov_pause",
  "editor.ov_door",
  "editor.ov_energy",
  "editor.ov_energy_forecast",
  "editor.ov_speed",
  "editor.ov_temp",
  "editor.ov_water",
  "editor.ov_water_forecast",
  "editor.ov_td1",
  "editor.ov_td2",
  "editor.ov_drying_step",
  "editor.ov_problem",
  "editor.ov_notification"
];

const I18N_PACKS = {
  ru: ["Русский","Экстра сухая","Под утюг 1","Под утюг 2","В гладилку","Нормальная","Нормальная плюс","Слегка влажная","Разглаживание","Остановлена","Предв. стирка","Основная стирка","Полоскание","Отжим","Слив","Защита от сминания","Охлаждение","Сушка","Завершено","Очистка","Освежить","В процессе","Выкл","Вкл","В работе","Завершено","Ошибка","Автостарт","FlexLoad активен","Остановка с водой","Ожидание","Прервана","Ожидание старта","Отключена","Пауза","Пауза","Запрограммирована","Сервис","Отложенный старт","Автоматическая+","Постельное белье","Холодный обдув","Теплый обдув","Восстановление хлопка","Хлопок Эко","Шторы","Темные джинсы","Пуховики","Тонкое белье","Первая стирка","Спортивная экипировка","Верхняя одежда","PowerFresh","Предварительная глажка","QuickPowerWash","Смыв ворса","Полоскание/Крахмал","SmartMatic","Крахмал","Обработка паром","Разглаживание паром","Мягкие игрушки","Освежить кроссовки","Нет программы","Деликатная","Хлопок","Легкая глажка","Шерсть","Шелк","Рубашки","Экспресс 20","Темные вещи","Джинсы","Верхняя одежда","Пропитка","Спортивная","Кроссовки","Пуховики","Подушки","Хлопок Гигиена","Eco 40-60","Слив / Отжим","Очистка машины","Шелк (ручная)","Пуховики","Эко","Экспресс","Джинсы (бережная)","Бережное разгл.","Большие подушки","Подушки (гигиена)","Быстрая гигиена","QuickPowerDry","Станд. подушки","Шерсть (ручная)","Автоматическая","Сушка в корзине","Сушка по времени","Заблокирована","Автоочистка","Замачивание","Проветривание","Остановка крахмала","Освежение и увлажнение","Гигиена","Гигиеническая сушка","Дезинфекция","Отменено","Под утюг","Увлажнение","Термоотжим","Комфортное охлаждение","Безопасное охлаждение","Полоскание","PerfectDry активен","Столовое бельё","Полотенца","Белое бельё","Детское бельё","Быстрая интенсивная","Ручная стирка","Техника Miele","Интерактивная карточка для стиральных и сушильных машин Miele (W1/T1)","Стиральная машина Miele","Сушильная машина Miele","Стирально-сушильная машина Miele","ФАЗА 1","ФАЗА 2","Очистите фильтр!","Проверьте прибор!","ПРЕВЬЮ","Выберите устройство Miele в настройках","Сущность не найдена","Люк открыт","Люк закрыт","Машина в работе! Нажмите Питание ещё раз для выключения","Нажмите Стоп ещё раз для остановки программы","Прогноз воды: {0}%","Прогноз энергии: {0}%","Своя программа {0}","Старт через {0}","Окончание в {0}","Включите MobileStart на приборе","Удалённое управление сейчас недоступно","мин","ч","об/мин","л","кВт·ч","Питание вкл/выкл","Запустить программу","Остановить программу","Пауза","Статус дверцы люка","Открыть подробности: {0}","Развернуть карточку","Свернуть в компактный вид","Основные настройки","Базовый сенсор статуса (Entity)","Тип прибора","Автоопределение","Стиральная машина","Сушильная машина","Стирально-сушильная машина","Режим отображения","Фото-корпус Miele (полный)","Компактная плитка (1 строка)","Умный (компакт в простое → полный в работе)","Язык карточки","Авто (язык Home Assistant)","Свой JSON-перевод (/local/lang.json)","Показывать шапку с названием и комнатой","Своё название прибора (необязательно)","Защита от случайного нажатия Питание/Стоп в работе","Дизайн, тема и масштаб","Тема подложки / компактной плитки","Авто (Светлая / Тёмная)","Светлое стекло","Тёмное стекло","Матовая (без размытия)","Прозрачная (только корпус)","Ширина всей карточки (%)","Высота карточки в px (пусто = авто)","Размер изображения внутри карточки (%)","Акцентный цвет (кольцо прогресса)","Масштаб значков (1.0 = 100%)","Масштаб текста (1.0 = 100%)","Своя картинка корпуса (пусто = встроенная офлайн)","Координаты элементов на корпусе (%)","Сбросить координаты по умолчанию","Размер кольца прогресса (%)","Кольцо прогресса X / Y","Текст барабана X / Y","Расход воды X / Y","Расход энергии X / Y","Кнопка Питание X / Y","Кнопка Старт/Стоп X / Y","Переопределение сенсоров и кнопок","Оставьте поля пустыми — карточка сама находит датчики и кнопки устройства Miele (официальная интеграция HA и кастомная).","Авто: {0}","Программа (sensor)","Фаза программы (sensor)","Оставшееся время (sensor)","Прошедшее время (sensor)","Питание (switch)","Кнопка Старт (button)","Кнопка Стоп (button)","Кнопка Пауза (button)","Люк / Дверца (binary_sensor)","Расход энергии (sensor)","Прогноз энергии % (sensor)","Обороты отжима (sensor)","Целевая температура (sensor)","Расход воды (sensor)","Прогноз воды % (sensor)","TwinDos Фаза 1 % (sensor)","TwinDos Фаза 2 % (sensor)","Степень сушки (sensor)","Ошибка прибора (binary_sensor)","Уведомление / Фильтр (binary_sensor)"],
  en: ["English","Extra dry","Hand iron 1","Hand iron 2","Machine iron","Normal","Normal plus","Slightly dry","Smoothing","Stopped","Pre-wash","Main wash","Rinse","Spin","Drain","Anti-crease","Cooling down","Drying","Finished","Cleaning","Freshen up","Running","Off","On","In use","Finished","Failure","Auto start","FlexLoad active","Rinse hold","Idle","Interrupted","Waiting to start","Not connected","Paused","Pause","Programmed","Service","Delayed start","Automatic+","Bed linen","Cool air","Warm air","Cotton repair","Cottons Eco","Curtains","Dark jeans","Down-filled items","Easy care","First wash","Sport equipment","Outdoor garments","PowerFresh","Pre-ironing","QuickPowerWash","Rinse out lint","Separate rinse/starch","SmartMatic","Starch","Steam care","Steam smoothing","Stuffed toys","Trainers refresh","No program","Delicates","Cottons","Minimum iron","Woollens","Silks","Shirts","Express 20","Dark garments","Denim","Outerwear","Proofing","Sportswear","Trainers","Down duvets","Pillows","Cottons hygiene","Eco 40-60","Drain / Spin","Clean machine","Silks handcare","Downs duvets","Eco","Express","Gentle denim","Gentle smoothing","Large pillows","Pillows sanitize","Quick hygiene","QuickPowerDry","Standard pillows","Woollens handcare","Automatic","Basket program","Timed drying","Locked","Autocleaning","Soak","Venting","Starch stop","Freshen up & moisten","Hygiene","Hygiene drying","Disinfecting","Cancelled","Hand iron","Moisten","Thermo spin","Comfort cooling","Safety cooling","Rinses","PerfectDry active","Table linen","Towels","Whites","Baby clothes","Quick intense","Hand wash","Miele Appliance","Interactive card for Miele washing and drying machines (W1/T1)","Miele Washing Machine","Miele Tumble Dryer","Miele Washer-Dryer","PHASE 1","PHASE 2","Clean filter!","Check appliance!","PREVIEW","Select a Miele appliance in card settings","Entity not found","Door open","Door locked","Cycle active! Tap Power again to turn off","Tap Stop again to abort the program","Water forecast: {0}%","Energy forecast: {0}%","Custom program {0}","Starts in {0}","Finishes at {0}","Enable MobileStart on the appliance","Remote control is currently unavailable","min","h","rpm","L","kWh","Toggle power","Start program","Stop program","Pause program","Door lock status","Open details: {0}","Expand card","Collapse to compact view","Basic Settings","Base Status Entity","Appliance Type","Auto-detect","Washing Machine","Tumble Dryer","Washer-Dryer (Combo)","Display Mode","Miele Photo Body (Full)","Compact Tile (1 Row)","Smart (Compact when idle → Full when active)","Card Language","Auto (Home Assistant language)","Custom Locale JSON (/local/lang.json)","Show header with device name & area","Custom title (optional)","Confirm Power/Stop while cycle is running","Design, Theme & Sizing","Surface / Compact Tile Theme","Auto (Light / Dark)","Light Glass","Dark Glass","Matte (No Blur)","Transparent (Body Only)","Card Width (%)","Card Height in px (empty = auto)","Image Size Inside Card (%)","Accent Color (Progress Ring)","Icon Scale (1.0 = 100%)","Text Scale (1.0 = 100%)","Custom Body Image URL (empty = built-in offline)","Element Coordinates on Body (%)","Reset Coordinates to Default","Progress Ring Size (%)","Progress Ring X / Y","Drum Text X / Y","Water Consumption X / Y","Energy Consumption X / Y","Power Button X / Y","Start/Stop Button X / Y","Sensor & Button Overrides","Leave blank for automatic discovery — the card auto-detects Miele device sensors and buttons (both HA Core & custom integration).","Auto: {0}","Program (sensor)","Program Phase (sensor)","Remaining Time (sensor)","Elapsed Time (sensor)","Power (switch)","Start Button (button)","Stop Button (button)","Pause Button (button)","Door Lock (binary_sensor)","Energy Consumption (sensor)","Energy Forecast % (sensor)","Spin Speed (sensor)","Target Temperature (sensor)","Water Consumption (sensor)","Water Forecast % (sensor)","TwinDos Phase 1 % (sensor)","TwinDos Phase 2 % (sensor)","Drying Step (sensor)","Problem / Fault (binary_sensor)","Notification / Filter (binary_sensor)"],
  de: ["Deutsch","Extratrocken","Bügelfeucht 1","Bügelfeucht 2","Mangelfeucht","Normal","Normal plus","Leichtfeucht","Glätten","Gestoppt","Vorwäsche","Hauptwäsche","Spülen","Schleudern","Abpumpen","Knitterschutz","Abkühlen","Trocknen","Fertig","Reinigung","Auffrischen","In Betrieb","Aus","An","In Betrieb","Fertig","Fehler","Autostart","FlexLoad aktiv","Spülstopp","Leerlauf","Unterbrochen","Wartet auf Start","Nicht verbunden","Pausiert","Pause","Programmiert","Service","Startvorwahl","Automatic+","Bettwäsche","Lüften kalt","Lüften warm","Baumwolle reparieren","Baumwolle Eco","Gardinen","Dunkle Jeans","Daunen","Pflegeleicht","Neue Textilien","Sportausrüstung","Outdoor","PowerFresh","Vorbügeln","QuickPowerWash","Flusen ausspülen","Spülen/Stärken","SmartMatic","Stärken","Dampfpflege","Dampfglätten","Kuscheltiere","Sportschuhe auffrischen","Kein Programm","Feinwäsche","Baumwolle","Pflegeleicht","Wolle","Seide","Oberhemden","Express 20","Dunkles","Jeans","Outdoor","Imprägnieren","Sportwäsche","Sportschuhe","Daunendecken","Kopfkissen","Baumwolle Hygiene","Eco 40-60","Pumpen / Schleudern","Maschine reinigen","Seide Handpflege","Daunendecken","Eco","Express","Jeans schonend","Schonglätten","Große Kissen","Kissen Hygiene","Schnelle Hygiene","QuickPowerDry","Standardkissen","Wolle Handpflege","Automatic","Korbprogramm","Lüften zeitgewählt","Gesperrt","Selbstreinigung","Einweichen","Belüften","Stärkestopp","Auffrischen & Befeuchten","Hygiene","Hygienetrocknen","Desinfizieren","Abgebrochen","Bügelfeucht","Befeuchten","Thermoschleudern","Komfortkühlen","Sicherheitskühlen","Spülen","PerfectDry aktiv","Tischwäsche","Handtücher","Weißwäsche","Babykleidung","Schnell intensiv","Handwäsche","Miele Gerät","Interaktive Karte für Miele Waschmaschinen und Trockner (W1/T1)","Miele Waschmaschine","Miele Trockner","Miele Waschtrockner","PHASE 1","PHASE 2","Filter reinigen!","Gerät prüfen!","VORSCHAU","Miele-Gerät in den Einstellungen wählen","Entität nicht gefunden","Tür offen","Tür verriegelt","Programm läuft! Ein/Aus erneut tippen zum Ausschalten","Stopp erneut tippen, um das Programm abzubrechen","Wasserprognose: {0}%","Energieprognose: {0}%","Eigenes Programm {0}","Start in {0}","Fertig um {0}","MobileStart am Gerät aktivieren","Fernsteuerung derzeit nicht verfügbar","Min.","Std.","U/min","L","kWh","Ein-/Ausschalten","Programm starten","Programm stoppen","Programm pausieren","Türstatus","Details öffnen: {0}","Karte aufklappen","In Kompaktansicht einklappen","Grundeinstellungen","Basis-Statusentität","Gerätetyp","Automatisch erkennen","Waschmaschine","Trockner","Waschtrockner","Anzeigemodus","Miele Gehäuse (Voll)","Kompakte Kachel (1 Zeile)","Smart (Kompakt im Leerlauf → Voll im Betrieb)","Kartensprache","Auto (Home Assistant Sprache)","Eigene Sprachdatei (/local/lang.json)","Kopfzeile mit Namen & Bereich anzeigen","Eigener Titel (optional)","Ein/Aus & Stopp im Betrieb bestätigen","Design, Thema & Größe","Oberflächen- / Kachelthema","Auto (Hell / Dunkel)","Helles Glas","Dunkles Glas","Matt (Ohne Unschärfe)","Transparent (Nur Gehäuse)","Kartenbreite (%)","Kartenhöhe in px (leer = automatisch)","Bildgröße in der Karte (%)","Akzentfarbe (Fortschrittsring)","Symbolmaßstab (1.0 = 100%)","Textmaßstab (1.0 = 100%)","Eigenes Gehäusebild (leer = integriert offline)","Elementkoordinaten auf dem Gehäuse (%)","Koordinaten zurücksetzen","Größe des Fortschrittsrings (%)","Fortschrittsring X / Y","Trommeltext X / Y","Wasserverbrauch X / Y","Energieverbrauch X / Y","Ein/Aus-Taste X / Y","Start/Stopp-Taste X / Y","Sensor- & Tastenüberschreibungen","Leer lassen für automatische Erkennung — Sensoren und Tasten des Miele-Geräts werden automatisch zugeordnet (HA Core & Custom).","Auto: {0}","Programm (sensor)","Programmphase (sensor)","Restzeit (sensor)","Verstrichene Zeit (sensor)","Ein/Aus (switch)","Start-Taste (button)","Stopp-Taste (button)","Pause-Taste (button)","Türkontakt (binary_sensor)","Energieverbrauch (sensor)","Energieprognose % (sensor)","Schleuderdrehzahl (sensor)","Zieltemperatur (sensor)","Wasserverbrauch (sensor)","Wasserprognose % (sensor)","TwinDos Phase 1 % (sensor)","TwinDos Phase 2 % (sensor)","Trockenstufe (sensor)","Störung (binary_sensor)","Hinweis / Filter (binary_sensor)"]
};

const I18N = Object.fromEntries(
  Object.entries(I18N_PACKS).map(([lang, vals]) => {
    if (vals.length !== I18N_KEYS.length) {
      console.error(`[Miele Appliance Card] Locale pack "${lang}" length mismatch (${vals.length} vs ${I18N_KEYS.length})`);
    }
    return [
      lang,
      Object.fromEntries(I18N_KEYS.map((k, idx) => [k, vals[idx] || I18N_PACKS.en?.[idx] || ""]))
    ];
  })
);
// @MIELE-I18N-END

const CUSTOM_LOCALE_CACHE = new Map();
const CUSTOM_LOCALE_PENDING = new Map();

function normalizeCustomLocaleUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") return "";
  const trimmed = rawUrl.trim();
  if (!trimmed) return "";
  if (trimmed.startsWith("/local/") && /\.json(\?[a-z0-9._=&-]+)?$/i.test(trimmed) && !trimmed.includes("..")) {
    return trimmed;
  }
  return "";
}

function resolveLang(configLang, hassLang) {
  const requested = String(configLang || "auto").trim().toLowerCase();
  if (requested && requested !== "auto" && I18N[requested]) {
    return requested;
  }
  const sys = String(hassLang || "en").trim().toLowerCase();
  const short = sys.slice(0, 2);
  if (I18N[sys]) return sys;
  if (I18N[short]) return short;
  return "en";
}

function tr(lang, key, params = [], customPack = null) {
  let template =
    (customPack && typeof customPack[key] === "string" && customPack[key]) ||
    I18N[lang]?.[key] ||
    I18N.en?.[key] ||
    key;
  if (Array.isArray(params) && params.length > 0) {
    params.forEach((val, idx) => {
      template = template.replaceAll(`{${idx}}`, String(val ?? ""));
    });
  }
  return template;
}

function loadCustomLocalePack(url, onLoaded) {
  const safeUrl = normalizeCustomLocaleUrl(url);
  if (!safeUrl || typeof fetch !== "function") return null;
  if (CUSTOM_LOCALE_CACHE.has(safeUrl)) return CUSTOM_LOCALE_CACHE.get(safeUrl);
  if (!CUSTOM_LOCALE_PENDING.has(safeUrl)) {
    const p = fetch(safeUrl, { credentials: "same-origin" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data === "object" && !Array.isArray(data)) {
          const clean = {};
          for (const [k, v] of Object.entries(data)) {
            if (typeof v === "string" && v.trim()) clean[k] = v;
          }
          CUSTOM_LOCALE_CACHE.set(safeUrl, clean);
        } else {
          CUSTOM_LOCALE_CACHE.set(safeUrl, {});
        }
      })
      .catch(() => {
        CUSTOM_LOCALE_CACHE.set(safeUrl, {});
      })
      .finally(() => {
        CUSTOM_LOCALE_PENDING.delete(safeUrl);
        if (typeof onLoaded === "function") onLoaded();
      });
    CUSTOM_LOCALE_PENDING.set(safeUrl, p);
  }
  return null;
}

function isSafeCustomImageUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") return false;
  const trimmed = rawUrl.trim();
  if (!trimmed || /[\u0000-\u001F"<>]/.test(trimmed)) return false;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//") && !trimmed.includes("..")) {
    return true;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch (_err) {
    return false;
  }
}

function buildImageCandidates(rawUrl, applianceType) {
  const isDryer = applianceType === "dryer";
  const baseName = isDryer ? "dryer" : "washer";
  const baseDir = MODULE_BASE_URL.endsWith("/") ? MODULE_BASE_URL : `${MODULE_BASE_URL}/`;
  const ver = `?v=${CARD_VERSION}`;

  const builtInChain = [
    `${baseDir}${baseName}.webp${ver}`,
    `/local/community/miele-appliance-card/${baseName}.webp${ver}`,
    `/hacsfiles/miele-appliance-card/${baseName}.webp${ver}`,
    isDryer ? RAW_DRYER_FALLBACK : RAW_WASHER_FALLBACK,
    isDryer ? FALLBACK_DRYER_SVG_URI : FALLBACK_WASHER_SVG_URI
  ];

  const uniqueChain = Array.from(new Set(builtInChain));
  const trimmed = typeof rawUrl === "string" ? rawUrl.trim() : "";
  if (!trimmed || LEGACY_RAW_IMAGES.has(trimmed)) {
    return uniqueChain;
  }
  if (isSafeCustomImageUrl(trimmed)) {
    return Array.from(new Set([trimmed, ...uniqueChain]));
  }
  return [isDryer ? FALLBACK_DRYER_SVG_URI : FALLBACK_WASHER_SVG_URI];
}

function sanitizeImageUrl(rawUrl, applianceType) {
  return buildImageCandidates(rawUrl, applianceType)[0];
}

function parseCssColorRgb(raw) {
  if (!raw || typeof raw !== "string") return null;
  const s = raw.trim().toLowerCase();
  if (!s || s === "transparent") return null;
  if (s.startsWith("#")) {
    const hex = s.slice(1);
    if (hex.length === 3 || hex.length === 4) {
      const a = hex.length === 4 ? parseInt(hex[3] + hex[3], 16) / 255 : 1;
      return {
        r: parseInt(hex[0] + hex[0], 16),
        g: parseInt(hex[1] + hex[1], 16),
        b: parseInt(hex[2] + hex[2], 16),
        a
      };
    }
    if (hex.length === 6 || hex.length === 8) {
      const a = hex.length === 8 ? parseInt(hex.slice(6, 8), 16) / 255 : 1;
      return {
        r: parseInt(hex.slice(0, 2), 16),
        g: parseInt(hex.slice(2, 4), 16),
        b: parseInt(hex.slice(4, 6), 16),
        a
      };
    }
  }
  const m = s.match(/rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:[\s,/]+([\d.%]+))?\s*\)/);
  if (m) {
    let a = 1;
    if (m[4] !== undefined) {
      a = m[4].endsWith("%") ? parseFloat(m[4]) / 100 : parseFloat(m[4]);
    }
    return { r: Number(m[1]), g: Number(m[2]), b: Number(m[3]), a: Number.isFinite(a) ? a : 1 };
  }
  return null;
}

function detectIsDarkMode(hass, hostEl) {
  if (typeof hass?.themes?.darkMode === "boolean") {
    return hass.themes.darkMode;
  }
  try {
    if (hostEl && typeof getComputedStyle === "function") {
      const cs = getComputedStyle(hostEl);
      for (const prop of ["--card-background-color", "--ha-card-background", "--primary-background-color"]) {
        const parsed = parseCssColorRgb(cs.getPropertyValue(prop));
        if (parsed && parsed.a >= 0.5) {
          const lum = (0.299 * parsed.r + 0.587 * parsed.g + 0.114 * parsed.b) / 255;
          return lum < 0.5;
        }
      }
    }
  } catch (_err) {
    // Fallback below
  }
  return false;
}

function stripStatusSuffix(objectId) {
  return String(objectId || "").replace(/_(status|sostoianie|zustand|state|etat)$/i, "");
}

function collectDeviceSiblings(hass, baseEntity) {
  const entMap = hass?.entities;
  if (!entMap || !baseEntity || !entMap[baseEntity]) return [];
  const baseReg = entMap[baseEntity];
  const devId = baseReg.device_id;
  if (!devId) return [];
  const devReg = hass?.devices?.[devId];
  const parentId = devReg?.parent_device_id || null;
  const result = [];
  for (const reg of Object.values(entMap)) {
    if (!reg || reg.disabled_by) continue;
    if (reg.device_id === devId || (parentId && reg.device_id === parentId)) {
      result.push(reg);
    }
  }
  return result;
}

function resolveApplianceEntities(hass, config = {}) {
  const base = String(config.entity || "").trim();
  const rawObjectId = base.includes(".") ? base.split(".")[1] : base;
  const devSlug = stripStatusSuffix(rawObjectId);
  const states = hass?.states || {};
  const siblings = collectDeviceSiblings(hass, base);

  const byKey = (domain, keys) => {
    const keySet = new Set(Array.isArray(keys) ? keys : [keys]);
    for (const reg of siblings) {
      if (reg.entity_id?.startsWith(`${domain}.`) && reg.translation_key && keySet.has(reg.translation_key)) {
        return reg.entity_id;
      }
    }
    return "";
  };

  const byClass = (domain, dcTarget, skipKey = "") => {
    for (const reg of siblings) {
      if (!reg.entity_id?.startsWith(`${domain}.`) || (skipKey && reg.translation_key === skipKey)) continue;
      const dc = reg.device_class || reg.original_device_class || states[reg.entity_id]?.attributes?.device_class;
      if (dc === dcTarget) return reg.entity_id;
    }
    return "";
  };

  const bySuffix = (domain, suffixes, defSuf) => {
    if (!devSlug) return "";
    const prefs = rawObjectId && rawObjectId !== devSlug ? [devSlug, rawObjectId] : [devSlug];
    for (const p of prefs) {
      for (const s of suffixes) {
        const id = `${domain}.${p}_${s}`;
        if (states[id] || hass?.entities?.[id]) return id;
      }
    }
    return defSuf ? `${domain}.${devSlug}_${defSuf}` : "";
  };

  return {
    base,
    program: config.program_entity || byKey("sensor", ["program_id", "program"]) || bySuffix("sensor", ["program", "program_id", "programma", "programm"], "program"),
    phase: config.phase_entity || byKey("sensor", ["program_phase"]) || bySuffix("sensor", ["program_phase", "faza_programmy", "programmphase"], "program_phase"),
    remaining: config.remaining_entity || byKey("sensor", ["remaining_time"]) || bySuffix("sensor", ["remaining_time", "ostavsheesia_vremia", "restzeit"], "remaining_time"),
    elapsed: config.elapsed_entity || byKey("sensor", ["elapsed_time"]) || bySuffix("sensor", ["elapsed_time", "proshedshee_vremia", "verstrichene_zeit"], "elapsed_time"),
    speed: config.speed_entity || byKey("sensor", ["spin_speed", "spinning_speed"]) || bySuffix("sensor", ["spin_speed", "skorost_otzhima", "schleuderdrehzahl"], "spin_speed"),
    temp: config.temp_entity || byKey("sensor", ["target_temperature"]) || bySuffix("sensor", ["target_temperature", "tselevaia_temperatura", "zieltemperatur"], "target_temperature"),
    power: config.power_entity || byKey("switch", ["power", "poweronoff"]) || bySuffix("switch", ["power", "pitanie", "ein_aus"], "power"),
    start: config.start_entity || byKey("button", ["start"]) || bySuffix("button", ["start", "zapustit", "starten"], "start"),
    stop: config.stop_entity || byKey("button", ["stop"]) || bySuffix("button", ["stop", "ostanovit", "stoppen"], "stop"),
    pause: config.pause_entity || byKey("button", ["pause"]) || bySuffix("button", ["pause", "pauza", "pausieren"], ""),
    door: config.door_entity || byKey("binary_sensor", ["door"]) || byClass("binary_sensor", "door") || bySuffix("binary_sensor", ["door", "dver", "tur"], "door"),
    energy: config.energy_entity || byKey("sensor", ["energy_consumption", "current_energy_consumption"]) || bySuffix("sensor", ["energy_consumption", "potreblenie_energii", "energieverbrauch"], "energy_consumption"),
    energy_forecast: config.energy_forecast_entity || byKey("sensor", ["energy_forecast"]) || bySuffix("sensor", ["energy_forecast", "prognoz_energii", "energieprognose"], "energy_forecast"),
    water: config.water_entity || byKey("sensor", ["water_consumption", "current_water_consumption"]) || bySuffix("sensor", ["water_consumption", "potreblenie_vody", "wasserverbrauch"], "water_consumption"),
    water_forecast: config.water_forecast_entity || byKey("sensor", ["water_forecast"]) || bySuffix("sensor", ["water_forecast", "prognoz_vody", "wasserprognose"], "water_forecast"),
    td1: config.td1_entity || byKey("sensor", ["twin_dos_1_level", "twindos_1_level"]) || bySuffix("sensor", ["twin_dos_1_level", "twindos_1_level"], "twin_dos_1_level"),
    td2: config.td2_entity || byKey("sensor", ["twin_dos_2_level", "twindos_2_level"]) || bySuffix("sensor", ["twin_dos_2_level", "twindos_2_level"], "twin_dos_2_level"),
    drying_step: config.drying_step_entity || byKey("sensor", ["drying_step"]) || bySuffix("sensor", ["drying_step", "stepen_sushki", "trockenstufe"], "drying_step"),
    start_in: config.start_in_entity || byKey("sensor", ["start_time"]) || bySuffix("sensor", ["start_time", "start_in"], ""),
    finish: config.finish_entity || byKey("sensor", ["finish"]) || bySuffix("sensor", ["finish", "finish_time"], ""),
    mobile_start: config.mobile_start_entity || byKey("binary_sensor", ["mobile_start"]) || bySuffix("binary_sensor", ["mobile_start"], ""),
    remote_control: config.remote_control_entity || byKey("binary_sensor", ["remote_control"]) || bySuffix("binary_sensor", ["remote_control"], ""),
    notification: config.notification_entity || byKey("binary_sensor", ["notification_active"]) || bySuffix("binary_sensor", ["notification_active", "uvedomlenie"], "notification_active"),
    problem: config.problem_entity || byClass("binary_sensor", "problem", "notification_active") || bySuffix("binary_sensor", ["problem", "problema", "failure", "storung"], "problem")
  };
}

function detectApplianceType(hass, baseEntity, configuredType) {
  if (configuredType === "washer" || configuredType === "dryer" || configuredType === "washer_dryer") {
    return configuredType;
  }
  const res = resolveApplianceEntities(hass, { entity: baseEntity });
  const has = (id) => Boolean(id && (hass?.states?.[id] || hass?.entities?.[id]));
  const hasDry = has(res.drying_step);
  const hasWash = has(res.water) || has(res.speed) || has(res.td1);
  if (hasDry && hasWash) return "washer_dryer";
  if (hasDry) return "dryer";
  if (hasWash) return "washer";
  const devId = hass?.entities?.[baseEntity]?.device_id;
  const hint = `${baseEntity || ""} ${hass?.devices?.[devId]?.model || ""}`.toLowerCase();
  if (/washer_dryer|washer-dryer|waschtrockner|s_sushkoi|wt1\b/i.test(hint)) return "washer_dryer";
  return /dryer|trockner|sushil|t1\b|tw[a-z0-9]/i.test(hint) ? "dryer" : "washer";
}

function isInvalidState(val) {
  return val === undefined || val === null || val === "" || val === "unknown" || val === "unavailable";
}

function resolveApplianceTitle(hass, stateObj, config, lang, applianceType, customPack = null) {
  const entId = stateObj?.entity_id || config?.entity || "";
  const entReg = entId ? hass?.entities?.[entId] : null;
  const devReg = entReg?.device_id ? hass?.devices?.[entReg.device_id] : null;
  const parentDev = devReg?.parent_device_id ? hass?.devices?.[devReg.parent_device_id] : null;
  const areaId = entReg?.area_id || devReg?.area_id || parentDev?.area_id || "";
  const areaName = areaId ? hass?.areas?.[areaId]?.name || "" : "";

  let title = "";
  if (config?.name) {
    if (typeof hass?.formatEntityName === "function" && stateObj) {
      title = String(hass.formatEntityName(stateObj, config.name) || "").trim();
    } else if (typeof config.name === "string") {
      title = config.name.trim();
    }
  }
  if (!title && typeof hass?.formatEntityName === "function" && stateObj) {
    title = String(hass.formatEntityName(stateObj, [{ type: "parent_device" }, { type: "device" }]) || "").trim();
    if (!title) {
      title = String(hass.formatEntityName(stateObj) || "").trim();
    }
  }
  if (!title && (devReg || parentDev)) {
    const devLabel = devReg?.name_by_user || devReg?.name || "";
    const parentLabel = parentDev?.name_by_user || parentDev?.name || "";
    title = parentLabel && devLabel ? `${parentLabel} ${devLabel}` : devLabel || parentLabel;
  }
  if (!title) {
    const defKey =
      applianceType === "dryer"
        ? "ui.dryer_default_title"
        : applianceType === "washer_dryer"
          ? "ui.washer_dryer_default_title"
          : "ui.washer_default_title";
    title = tr(lang, defKey, [], customPack);
  }
  return { title, areaName };
}

const DRYING_PHASES = new Set([
  "drying",
  "cooling_down",
  "anti_crease",
  "comfort_cooling",
  "safety_cooling",
  "extra_dry",
  "normal_plus",
  "normal",
  "slightly_dry",
  "hand_iron",
  "hand_iron_1",
  "hand_iron_2",
  "machine_iron",
  "smoothing",
  "steam_smoothing",
  "hygiene_drying",
  "timed_drying",
  "warm_air",
  "thermo_spin",
  "perfect_dry_active"
]);

function formatTranslatedState(hass, stateObj, lang, configLang = "auto", customPack = null) {
  const raw = stateObj ? String(stateObj.state ?? "") : "";
  if (!raw || isInvalidState(raw)) return "";
  const norm = raw.trim().toLowerCase().replace(/[\s-]+/g, "_");
  const customProg = norm.match(/^custom_program_(\d+)$/);
  if (customProg) {
    return tr(lang, "ui.custom_program", [customProg[1]], customPack);
  }
  const dictKey = `state.${norm}`;

  if (customPack && typeof customPack[dictKey] === "string") {
    return customPack[dictKey];
  }
  if (I18N[lang]?.[dictKey]) {
    return I18N[lang][dictKey];
  }
  const sysLang = resolveLang("auto", hass?.language);
  const usingSysLang = !configLang || configLang === "auto" || configLang === sysLang;
  if (usingSysLang && typeof hass?.formatEntityState === "function" && stateObj) {
    const formatted = String(hass.formatEntityState(stateObj) || "").trim();
    if (formatted && formatted.toLowerCase() !== raw.toLowerCase()) {
      return formatted;
    }
  }
  if (I18N.en?.[dictKey]) {
    return I18N.en[dictKey];
  }
  return raw.charAt(0).toUpperCase() + raw.slice(1).replace(/_/g, " ");
}

function formatFinishClock(stateObj, lang) {
  const raw = stateObj ? String(stateObj.state ?? "").trim() : "";
  if (!raw || isInvalidState(raw)) return "";
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return "";
  try {
    return d.toLocaleTimeString(lang === "ru" ? "ru-RU" : lang === "de" ? "de-DE" : "en-GB", {
      hour: "2-digit",
      minute: "2-digit"
    });
  } catch (_err) {
    return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  }
}

function formatMetricNumber(raw, decimals = 1) {
  const num = Number(raw);
  if (!Number.isFinite(num)) return String(raw ?? "-");
  if (decimals <= 0) return String(Math.round(num));
  const fixed = num.toFixed(decimals);
  return fixed.replace(/\.0+$/, "");
}

function formatRemainingDuration(stateObj, lang, customPack = null) {
  const raw = stateObj ? String(stateObj.state ?? "").trim() : "";
  if (!raw || isInvalidState(raw)) return "-";
  const minLabel = tr(lang, "unit.min", [], customPack);
  const hrLabel = tr(lang, "unit.hour_short", [], customPack);

  const hhmm = raw.match(/^(\d{1,2}):(\d{2})(?::\d{2})?$/);
  if (hhmm) {
    const h = parseInt(hhmm[1], 10);
    const m = parseInt(hhmm[2], 10);
    return h > 0 ? `${h} ${hrLabel} ${String(m).padStart(2, "0")} ${minLabel}` : `${m} ${minLabel}`;
  }

  const num = Number(raw);
  if (Number.isFinite(num)) {
    const uom = String(stateObj?.attributes?.unit_of_measurement || "min").toLowerCase();
    let totalMin = num;
    if (uom === "s" || uom === "sec" || uom === "seconds") totalMin = Math.round(num / 60);
    else if (uom === "h" || uom === "hr" || uom === "hours") totalMin = Math.round(num * 60);
    else totalMin = Math.round(num);

    if (totalMin <= 0) return `0 ${minLabel}`;
    if (totalMin >= 60) {
      const h = Math.floor(totalMin / 60);
      const m = totalMin % 60;
      return `${h} ${hrLabel} ${String(m).padStart(2, "0")} ${minLabel}`;
    }
    return `${totalMin} ${minLabel}`;
  }
  return raw;
}

function computeTemperatureColor(celsius) {
  const val = Number(celsius);
  if (!Number.isFinite(val)) return "#cbd5e1";
  let r;
  let g;
  let b;
  if (val <= 30) {
    r = 0; g = 191; b = 255;
  } else if (val <= 40) {
    const p = (val - 30) / 10;
    r = Math.round(p * 255);
    g = Math.round(191 + p * 64);
    b = Math.round(255 - p * 255);
  } else if (val <= 60) {
    const p = (val - 40) / 20;
    r = 255;
    g = Math.round(255 - p * 115);
    b = 0;
  } else if (val <= 80) {
    const p = (val - 60) / 20;
    r = 255;
    g = Math.round(140 - p * 140);
    b = 0;
  } else {
    r = 255; g = 0; b = 0;
  }
  return `rgb(${r},${g},${b})`;
}

function computeForecastColor(pct) {
  const clamped = Math.max(0, Math.min(100, Number(pct) || 0));
  const r = clamped < 50 ? Math.floor(255 * (clamped / 50)) : 255;
  const g = clamped > 50 ? Math.floor(255 * ((100 - clamped) / 50)) : 255;
  return `rgb(${r},${g},0)`;
}

function hasWatchedStatesChanged(prevSnap, hass, watchedIds) {
  if (!prevSnap || !hass) return true;
  if (
    prevSnap.language !== hass.language ||
    prevSnap.darkMode !== hass.themes?.darkMode ||
    prevSnap.entitiesRef !== hass.entities ||
    prevSnap.devicesRef !== hass.devices ||
    prevSnap.areasRef !== hass.areas
  ) {
    return true;
  }
  const states = hass.states || {};
  if (prevSnap.statesRef === states) return false;
  for (const id of watchedIds) {
    if (!id) continue;
    if (prevSnap.map.get(id) !== states[id]) return true;
  }
  return false;
}

function captureWatchedSnapshot(hass, watchedIds) {
  const map = new Map();
  const states = hass?.states || {};
  for (const id of watchedIds) {
    if (id) map.set(id, states[id]);
  }
  return {
    language: hass?.language,
    darkMode: hass?.themes?.darkMode,
    statesRef: states,
    entitiesRef: hass?.entities,
    devicesRef: hass?.devices,
    areasRef: hass?.areas,
    map
  };
}

function isMieleApplianceStatusEntity(hass, entityId) {
  if (!entityId || !entityId.startsWith("sensor.")) return false;
  const reg = hass?.entities?.[entityId];
  const st = hass?.states?.[entityId];
  if (reg?.platform === "miele") {
    if (reg.translation_key === "status") {
      const siblings = collectDeviceSiblings(hass, entityId);
      return siblings.some((s) =>
        ["program_phase", "spin_speed", "drying_step", "water_consumption", "twin_dos_1_level"].includes(
          s.translation_key
        )
      );
    }
    return false;
  }
  const slug = stripStatusSuffix(entityId.split(".")[1] || "");
  if (!slug) return false;
  const hasPhase = Boolean(hass?.states?.[`sensor.${slug}_program_phase`]);
  const hasLaundry =
    Boolean(hass?.states?.[`sensor.${slug}_spin_speed`]) ||
    Boolean(hass?.states?.[`sensor.${slug}_drying_step`]) ||
    Boolean(hass?.states?.[`sensor.${slug}_water_consumption`]);
  if (hasPhase && hasLaundry) return true;
  const rawState = String(st?.state || "").toLowerCase();
  return hasPhase && ["off", "on", "in_use", "program_ended", "idle", "waiting_to_start", "paused"].includes(rawState);
}

function findBestMieleEntity(hass, entities = [], entitiesFallback = []) {
  const pools = [
    Array.isArray(entities) ? entities : [],
    Object.keys(hass?.states || {}),
    Array.isArray(entitiesFallback) ? entitiesFallback : []
  ];
  for (const list of pools) {
    for (const id of list) {
      if (isMieleApplianceStatusEntity(hass, id)) return id;
    }
  }
  return "";
}

function buildStyleSheet(cssText) {
  try {
    if (typeof CSSStyleSheet === "function" && "replaceSync" in CSSStyleSheet.prototype) {
      const sheet = new CSSStyleSheet();
      sheet.replaceSync(cssText);
      return sheet;
    }
  } catch (_err) {
    // Fallback for test VMs without Constructable Stylesheets
  }
  return null;
}

function adoptStyles(shadowRoot, sheet, cssText) {
  if (!shadowRoot) return;
  if (sheet && "adoptedStyleSheets" in shadowRoot) {
    shadowRoot.adoptedStyleSheets = [sheet];
    return;
  }
  if (!shadowRoot.querySelector("style[data-miele-style]")) {
    const styleEl = document.createElement("style");
    styleEl.setAttribute("data-miele-style", "1");
    styleEl.textContent = cssText;
    shadowRoot.prepend(styleEl);
  }
}

function setNodeText(el, text) {
  if (!el) return;
  const next = String(text ?? "");
  if (el.textContent !== next) el.textContent = next;
}

function computeFittedStageWidth({
  availWidth,
  availHeight = 0,
  bodyScalePct = 100,
  imgRatio = DEFAULT_IMG_RATIO,
  fitHeight = false
}) {
  const w = Number(availWidth) || 0;
  if (w <= 0) return 0;
  const scale = Math.max(0.35, Math.min(1, (Number(bodyScalePct) || 100) / 100));
  const ratio = Number(imgRatio) > 0.1 ? Number(imgRatio) : DEFAULT_IMG_RATIO;
  const byWidth = w * scale;
  if (fitHeight && Number(availHeight) > 0) {
    const byHeight = Number(availHeight) * ratio * scale;
    return Math.max(64, Math.min(byWidth, byHeight));
  }
  return Math.max(64, byWidth);
}

let INSTANCE_SEQ = 0;

const CARD_CSS_BASE = `
  :host {
    display: block;
    height: 100%;
    --miele-accent: #ff8c00;
    --miele-icon-scale: 1;
    --miele-text-scale: 1;
    --miele-card-width: 100%;
    --miele-card-height: auto;
    --miele-body-width: 100%;
    font-family: var(--ha-font-family-body, system-ui, -apple-system, sans-serif);
  }
  ha-card {
    position: relative;
    display: block;
    width: var(--miele-card-width, 100%);
    height: var(--miele-card-height, auto);
    margin-inline: auto;
    box-sizing: border-box;
    overflow: hidden;
    border-radius: var(--ha-card-border-radius, var(--ha-border-radius-lg, 16px));
    transition: background 0.25s ease, border-color 0.25s ease;
  }
  ha-card[data-fit-height="1"] {
    display: flex;
    flex-direction: column;
    height: var(--miele-card-height, 100%);
  }
  ha-card[data-surface="transparent"] { background: transparent; border: none; box-shadow: none; }
  ha-card[data-surface="light"] {
    background: rgba(255, 255, 255, 0.78);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border: 1px solid rgba(15, 23, 42, 0.08);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.85), 0 8px 24px rgba(15, 23, 42, 0.08);
    color: #0f172a;
  }
  ha-card[data-surface="dark"] {
    background: rgba(15, 23, 42, 0.76);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border: 1px solid rgba(255, 255, 255, 0.1);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14), 0 10px 28px rgba(2, 6, 23, 0.35);
    color: #f8fafc;
  }
  ha-card[data-surface="matte"] {
    background: var(--ha-card-background, var(--card-background-color, #1e293b));
    border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, rgba(148,163,184,0.2)));
    box-shadow: var(--ha-card-box-shadow, none);
    color: var(--primary-text-color);
  }
  .hit-btn {
    appearance: none; -webkit-appearance: none; background: none; border: none;
    padding: 0; margin: 0; font: inherit; color: inherit; cursor: pointer; outline: none;
  }
  .hit-btn:focus-visible {
    outline: 2px solid var(--miele-accent, #ff8c00); outline-offset: 3px; border-radius: 8px;
  }
  [hidden] { display: none !important; }
  .card-header {
    display: flex; align-items: center; justify-content: space-between;
    gap: var(--ha-space-2, 8px);
    padding-block: var(--ha-space-2, 8px); padding-inline: var(--ha-space-3, 12px);
  }
  .hdr-title-wrap { min-width: 0; display: flex; align-items: baseline; gap: var(--ha-space-2, 8px); }
  .hdr-title { font-weight: 600; font-size: 14px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .hdr-area { font-size: 12px; opacity: 0.72; white-space: nowrap; }
  .hdr-actions { display: flex; align-items: center; gap: var(--ha-space-1, 4px); }
  .demo-pill {
    font-size: 10px; font-weight: 700; letter-spacing: 0.04em;
    padding-block: 2px; padding-inline: 6px; border-radius: 999px;
    background: rgba(255, 140, 0, 0.2); color: var(--miele-accent, #ff8c00);
  }
  .icon-pill-btn {
    width: 30px; height: 30px; border-radius: 50%;
    display: inline-flex; align-items: center; justify-content: center;
    background: rgba(148, 163, 184, 0.16);
    transition: background 0.2s ease, transform 0.15s ease;
  }
  .icon-pill-btn:hover { background: rgba(148, 163, 184, 0.28); }
  .icon-pill-btn:active { transform: scale(0.94); }
  .stage-outer {
    display: block;
    width: 100%;
    box-sizing: border-box;
  }
  ha-card[data-fit-height="1"] .stage-outer {
    flex: 1 1 auto;
    min-height: 0;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .stage {
    position: relative;
    flex: 0 0 auto;
    width: var(--miele-stage-width, var(--miele-body-width, 100%));
    max-width: 100%;
    margin-inline: auto;
    overflow: hidden;
    border-radius: var(--ha-card-border-radius, 12px);
    user-select: none;
    --miele-stage-px: 360px;
  }
  .stage ha-icon {
    width: var(--miele-ic, 24px);
    height: var(--miele-ic, 24px);
    --mdc-icon-size: var(--miele-ic, 24px);
    --ha-icon-display-size: var(--miele-ic, 24px);
  }
  .body-img { width: 100%; height: auto; display: block; pointer-events: none; }
  .abs-node { position: absolute; transform: translate(-50%, -50%); }
  .stage-icon { filter: drop-shadow(1px 1px 2px rgba(0, 0, 0, 0.9)); display: inline-flex; align-items: center; justify-content: center; }
  .progress-ring {
    position: absolute; top: var(--miele-ring-y, 43%); left: var(--miele-ring-x, 50%);
    width: var(--miele-ring-size, 55%); aspect-ratio: 1 / 1;
    transform: translate(-50%, -50%) rotate(-90deg); pointer-events: none;
  }
  .ring-bg { fill: none; stroke: rgba(148, 163, 184, 0.36); stroke-width: 6; }
  .ring-fg { fill: none; stroke: var(--miele-accent, #ff8c00); stroke-width: 6; stroke-linecap: round; transition: stroke-dashoffset 0.45s ease; }
  .drum-info {
    position: absolute; top: var(--miele-drum-y, 43%); left: var(--miele-drum-x, 50%);
    transform: translate(-50%, -50%); display: flex; flex-direction: column;
    align-items: center; justify-content: center; width: 68%;
    gap: calc(var(--miele-stage-px, 360px) * 0.015); cursor: pointer;
  }
  .drum-line {
    white-space: nowrap; font-weight: 700;
    text-shadow: 1px 1px 2px #000, -1px -1px 2px #000, 1px -1px 2px #000, -1px 1px 2px #000, 0 0 10px #000;
    max-width: 100%; overflow: hidden; text-overflow: ellipsis; line-height: 1.2;
  }
  .program-phase { color: #22c55e; font-size: clamp(7px, calc(var(--miele-stage-px, 360px) * 0.042 * var(--miele-text-scale, 1)), 42px); }
  .spin-speed, .program-name { color: #ff8c00; font-size: clamp(7px, calc(var(--miele-stage-px, 360px) * 0.042 * var(--miele-text-scale, 1)), 42px); }
  .target-temperature { display: inline-flex; align-items: center; justify-content: center; font-size: clamp(8px, calc(var(--miele-stage-px, 360px) * 0.046 * var(--miele-text-scale, 1)), 46px); }
  .temp-prefix { color: #ff8c00; margin-inline-end: 3px; }
  .temp-value { transition: color 0.4s ease; }
  .drying-step { color: #38bdf8; font-size: clamp(7px, calc(var(--miele-stage-px, 360px) * 0.036 * var(--miele-text-scale, 1)), 36px); }
`;

const CARD_CSS = CARD_CSS_BASE + `
  .remaining-time {
    top: var(--miele-power-y, 5.5%); left: calc(var(--miele-drum-x, 50%) - 1%);
    color: #ff9f1a; font-weight: 700; white-space: nowrap;
    background: rgba(8, 12, 20, 0.94);
    border: 1px solid rgba(255, 159, 26, 0.55);
    border-radius: 8px;
    padding-block: calc(var(--miele-stage-px, 360px) * 0.008);
    padding-inline: calc(var(--miele-stage-px, 360px) * 0.026);
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.75);
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.8);
    font-size: clamp(8px, calc(var(--miele-stage-px, 360px) * 0.041 * var(--miele-text-scale, 1)), 40px);
    max-width: 34%; overflow: hidden; text-overflow: ellipsis;
    z-index: 3;
  }
  .remaining-time[data-delayed="1"] {
    color: #38bdf8;
    border-color: rgba(56, 189, 248, 0.65);
  }
  .btn-startstop {
    top: var(--miele-start-y, 5.5%); left: var(--miele-start-x, 61%);
    --miele-ic: clamp(8px, calc(var(--miele-stage-px, 360px) * 0.058 * var(--miele-icon-scale, 1)), 66px);
  }
  .btn-power {
    top: var(--miele-power-y, 5.5%); left: var(--miele-power-x, 81.5%);
    --miele-ic: clamp(8px, calc(var(--miele-stage-px, 360px) * 0.064 * var(--miele-icon-scale, 1)), 72px);
  }
  .door-lock {
    top: calc(var(--miele-drum-y, 43%) - 1%); left: 18%;
    --miele-ic: clamp(9px, calc(var(--miele-stage-px, 360px) * 0.066 * var(--miele-icon-scale, 1)), 74px);
  }
  .metric-btn {
    display: flex; flex-direction: column; align-items: center; gap: calc(var(--miele-stage-px, 360px) * 0.006);
    white-space: nowrap; font-weight: 700; text-shadow: 1px 1px 3px #000;
  }
  .water-btn { top: calc(var(--miele-water-y, 87%) + 1.8%); left: var(--miele-water-x, 20%); }
  .energy-btn { top: calc(var(--miele-energy-y, 20%) + 1.8%); left: var(--miele-energy-x, 90%); }
  .metric-icon {
    --miele-ic: clamp(8px, calc(var(--miele-stage-px, 360px) * 0.058 * var(--miele-icon-scale, 1)), 66px);
    transition: color 0.4s ease;
  }
  .metric-val { color: #fff; font-size: clamp(7px, calc(var(--miele-stage-px, 360px) * 0.038 * var(--miele-text-scale, 1)), 38px); transition: color 0.4s ease; }
  .twindos {
    position: absolute; top: 79%; height: 14%; width: 20%; border-radius: 6px; overflow: hidden;
    background: rgba(100, 116, 139, 0.46); border: 1px solid rgba(255, 255, 255, 0.16); box-sizing: border-box;
    transform: none;
  }
  .twindos-1 { left: 47%; }
  .twindos-2 { left: 73%; }
  .twindos-fill {
    position: absolute; inset-inline: 0; bottom: 0;
    background: linear-gradient(to top, #00bfff, #0284c7); transition: height 0.45s ease; z-index: 1;
  }
  .twindos-content {
    position: absolute; inset: 0; display: flex; flex-direction: column;
    align-items: center; justify-content: space-around; z-index: 2; padding-block: 3px;
  }
  .twindos-label { color: #fff; font-weight: 700; font-size: clamp(5px, calc(var(--miele-stage-px, 360px) * 0.025 * var(--miele-text-scale, 1)), 24px); text-shadow: 1px 1px 3px #000; }
  .twindos-val { color: #fff; font-weight: 700; font-size: clamp(7px, calc(var(--miele-stage-px, 360px) * 0.039 * var(--miele-text-scale, 1)), 38px); text-shadow: 1px 1px 3px #000; }
  .filter-alert {
    top: calc(var(--miele-water-y, 87%) - 2.5%); left: calc(var(--miele-water-x, 20%) + 7.5%);
    width: 42%; min-height: 13%; padding-inline: 6px;
    background: rgba(220, 38, 38, 0.84); border-radius: 8px; border: 2px solid #ef4444;
    color: #fff; font-weight: 700; font-size: clamp(7px, calc(var(--miele-stage-px, 360px) * 0.036 * var(--miele-text-scale, 1)), 36px);
    display: inline-flex; align-items: center; justify-content: center; gap: 4px;
    text-align: center; text-shadow: 1px 1px 3px #000;
    box-shadow: 0 0 14px rgba(239, 68, 68, 0.65); animation: miele-pulse 2s infinite; z-index: 5;
    --miele-ic: clamp(9px, calc(var(--miele-stage-px, 360px) * 0.048 * var(--miele-icon-scale, 1)), 52px);
  }
  @keyframes miele-pulse {
    0%, 100% { box-shadow: 0 0 6px rgba(239, 68, 68, 0.5); }
    50% { box-shadow: 0 0 20px rgba(239, 68, 68, 0.95); }
  }

  /* Compact HUD Tile Mode */
  .compact-tile {
    display: flex; align-items: center; justify-content: space-between;
    gap: var(--ha-space-3, 12px);
    padding-block: var(--ha-space-3, 12px); padding-inline: var(--ha-space-3, 12px);
  }
  .cmp-lead { display: flex; align-items: center; gap: var(--ha-space-3, 12px); min-width: 0; flex: 1; }
  .cmp-ring-box { position: relative; width: 44px; height: 44px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; }
  .cmp-ring-svg { position: absolute; inset: 0; width: 44px; height: 44px; transform: rotate(-90deg); pointer-events: none; }
  .cmp-ring-bg { fill: none; stroke: rgba(148, 163, 184, 0.25); stroke-width: 4; }
  .cmp-ring-fg { fill: none; stroke: var(--miele-accent, #ff8c00); stroke-width: 4; stroke-linecap: round; transition: stroke-dashoffset 0.45s ease; }
  .cmp-main-icon { --ha-icon-display-size: 22px; }
  .cmp-meta { min-width: 0; flex: 1; display: flex; flex-direction: column; gap: 2px; text-align: start; }
  .cmp-title-row { display: flex; align-items: baseline; gap: 6px; min-width: 0; }
  .cmp-title { font-weight: 600; font-size: 14px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .cmp-area { font-size: 11px; opacity: 0.68; white-space: nowrap; }
  .cmp-status-row { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; font-size: 12px; opacity: 0.88; }
  .cmp-chip {
    font-size: 11px; font-weight: 600; padding-block: 1px; padding-inline: 7px;
    border-radius: 999px; background: rgba(148, 163, 184, 0.16); white-space: nowrap;
  }
  .cmp-chip.alert { background: rgba(239, 68, 68, 0.2); color: #ef4444; }
  .cmp-controls { display: flex; align-items: center; gap: 6px; flex-shrink: 0; }

  /* Non-blocking Confirmation Toast (A11y aria-live) */
  .confirm-toast {
    position: absolute; inset-inline: 10px; bottom: 10px; z-index: 20;
    padding-block: 8px; padding-inline: 12px; border-radius: 10px;
    background: rgba(15, 23, 42, 0.92); border: 1px solid rgba(255, 140, 0, 0.6);
    color: #f8fafc; font-size: 12px; font-weight: 600; text-align: center;
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.45);
  }
`;

const CARD_STYLE_SHEET = buildStyleSheet(CARD_CSS);

class MieleApplianceCard extends HTMLElement {
  constructor() {
    super();
    this._uid = ++INSTANCE_SEQ;
    this.attachShadow({ mode: "open" });
    this._showForecast = false;
    this._manualExpand = null;
    this._pendingConfirm = null;
    this._confirmTimer = null;
    this._toggleInterval = null;
    this._watchedSnap = null;
    this._els = null;
    this._imgCandidates = [];
    this._imgIdx = 0;
    this._imgRatio = DEFAULT_IMG_RATIO;
    this._resizeObserver = null;
    this.config = {};
    this.entities = {};
  }

  static getConfigElement() {
    return document.createElement("miele-appliance-card-editor");
  }

  static getStubConfig(hass, entities, entitiesFallback) {
    const found = findBestMieleEntity(hass, entities, entitiesFallback);
    const detectedType = found ? detectApplianceType(hass, found, "auto") : "auto";
    return {
      entity: found,
      appliance_type: detectedType,
      display_mode: "full",
      lang: "auto"
    };
  }

  connectedCallback() {
    if (!this._toggleInterval) {
      this._toggleInterval = setInterval(() => {
        if (typeof document !== "undefined" && document.hidden) return;
        this._showForecast = !this._showForecast;
        if (this._hass && this._els) this._updateDom();
      }, 10000);
    }
    this._setupResizeObserver();
  }

  disconnectedCallback() {
    if (this._toggleInterval) {
      clearInterval(this._toggleInterval);
      this._toggleInterval = null;
    }
    if (this._resizeObserver) {
      this._resizeObserver.disconnect();
      this._resizeObserver = null;
    }
    this._clearConfirm();
  }

  _setupResizeObserver() {
    if (!this._els || this._resizeObserver || typeof ResizeObserver !== "function") return;
    this._resizeObserver = new ResizeObserver(() => this._syncStageMetrics());
    if (this._els.stageOuter) this._resizeObserver.observe(this._els.stageOuter);
    if (this._els.stage) this._resizeObserver.observe(this._els.stage);
    this._syncStageMetrics();
  }

  _syncStageMetrics() {
    const e = this._els;
    if (!e?.stage || !e?.stageOuter || e.stageOuter.hidden) return;

    const hasExplicitHeight = Number(this.config?.card_height) > 0;
    const hasGridRows = Boolean(this.config?.grid_options?.rows && this.config.grid_options.rows !== "auto");
    const fitHeight = hasExplicitHeight || hasGridRows;
    e.card.setAttribute("data-fit-height", fitHeight ? "1" : "0");

    const availW = e.stageOuter.clientWidth || e.stageOuter.getBoundingClientRect?.().width || 0;
    const availH = e.stageOuter.clientHeight || e.stageOuter.getBoundingClientRect?.().height || 0;
    const canFitHeight = fitHeight && availH >= 100;

    if (availW > 0) {
      const targetW = computeFittedStageWidth({
        availWidth: availW,
        availHeight: availH,
        bodyScalePct: this.config?.card_width,
        imgRatio: this._imgRatio,
        fitHeight: canFitHeight
      });
      if (canFitHeight && targetW > 0) {
        e.stage.style.setProperty("--miele-stage-width", `${Math.floor(targetW)}px`);
      } else if (typeof e.stage.style.removeProperty === "function") {
        e.stage.style.removeProperty("--miele-stage-width");
      }
      const renderedW = e.stage.getBoundingClientRect?.().width || targetW;
      const stagePx = canFitHeight ? targetW : renderedW || targetW;
      if (stagePx > 0) {
        e.stage.style.setProperty("--miele-stage-px", `${stagePx.toFixed(1)}px`);
      }
    }
  }

  setConfig(config) {
    if (!config || typeof config !== "object") {
      throw new Error("Invalid Miele Appliance Card configuration");
    }
    this.config = {
      entity: "",
      appliance_type: "auto",
      display_mode: "full",
      surface_theme: "auto",
      card_size: 100,
      card_height: "",
      card_width: 100,
      lang: "auto",
      custom_locale_url: "",
      show_header: false,
      name: "",
      confirm_controls: false,
      theme_color: "#ff8c00",
      icon_scale: 1,
      text_scale: 1,
      image: "",
      ...config
    };
    this._manualExpand = null;
    this._watchedSnap = null;
    this._applyCssVars();

    if (this.config.custom_locale_url) {
      loadCustomLocalePack(this.config.custom_locale_url, () => {
        if (this._hass && this._els) this._updateDom();
      });
    }
    if (this._hass) {
      this.entities = resolveApplianceEntities(this._hass, this.config);
      this._ensureShell();
      this._updateDom();
    }
  }

  _applyCssVars() {
    const c = this.config;
    const cardSizeNum = Math.max(35, Math.min(100, Number(c.card_size) || 100));
    const cardHeightNum = Number(c.card_height);
    const widthNum = Math.max(35, Math.min(100, Number(c.card_width) || 100));
    const iconScale = Math.max(0.5, Math.min(2.5, Number(c.icon_scale) || 1));
    const textScale = Math.max(0.6, Math.min(2.2, Number(c.text_scale) || 1));

    this.style.setProperty("--miele-accent", String(c.theme_color || "#ff8c00"));
    this.style.setProperty("--miele-card-width", `${cardSizeNum}%`);
    if (Number.isFinite(cardHeightNum) && cardHeightNum >= 120) {
      this.style.setProperty("--miele-card-height", `${Math.min(1600, Math.round(cardHeightNum))}px`);
    } else if (typeof this.style.removeProperty === "function") {
      this.style.removeProperty("--miele-card-height");
    }
    this.style.setProperty("--miele-body-width", `${widthNum}%`);
    this.style.setProperty("--miele-icon-scale", String(iconScale));
    this.style.setProperty("--miele-text-scale", String(textScale));

    const coordMap = [
      ["ring_x", "--miele-ring-x"],
      ["ring_y", "--miele-ring-y"],
      ["ring_size", "--miele-ring-size"],
      ["drum_x", "--miele-drum-x"],
      ["drum_y", "--miele-drum-y"],
      ["water_x", "--miele-water-x"],
      ["water_y", "--miele-water-y"],
      ["energy_x", "--miele-energy-x"],
      ["energy_y", "--miele-energy-y"],
      ["power_x", "--miele-power-x"],
      ["power_y", "--miele-power-y"],
      ["start_x", "--miele-start-x"],
      ["start_y", "--miele-start-y"]
    ];
    for (const [cfgKey, cssVar] of coordMap) {
      const v = c[cfgKey];
      if (v !== undefined && v !== null && v !== "" && Number.isFinite(Number(v))) {
        this.style.setProperty(cssVar, `${Number(v)}%`);
      } else if (typeof this.style.removeProperty === "function") {
        this.style.removeProperty(cssVar);
      }
    }
  }

  set hass(hass) {
    this._hass = hass;
    if (!hass || !this.config) return;
    this.entities = resolveApplianceEntities(hass, this.config);
    const watchedIds = Object.values(this.entities).filter(Boolean);
    if (this._els && !hasWatchedStatesChanged(this._watchedSnap, hass, watchedIds)) {
      return;
    }
    this._watchedSnap = captureWatchedSnapshot(hass, watchedIds);
    this._ensureShell();
    this._updateDom();
  }

  getGridOptions() {
    const isCompact = this.config?.display_mode === "compact";
    if (isCompact) {
      return { columns: 6, min_columns: 2, max_columns: 12, rows: 2, min_rows: 1 };
    }
    return { columns: 6, min_columns: 2, max_columns: 12, rows: 6, min_rows: 2 };
  }

  getCardSize() {
    return this.config?.display_mode === "compact" ? 2 : 5;
  }

  _getLangAndPack() {
    const lang = resolveLang(this.config?.lang, this._hass?.language);
    const safeCustomUrl = normalizeCustomLocaleUrl(this.config?.custom_locale_url);
    const customPack = safeCustomUrl ? CUSTOM_LOCALE_CACHE.get(safeCustomUrl) || null : null;
    return { lang, customPack };
  }

  _openMoreInfo(entityId) {
    if (!entityId || !this._hass?.states?.[entityId]) return;
    const ev = new CustomEvent("hass-more-info", {
      bubbles: true,
      composed: true,
      detail: { entityId }
    });
    this.dispatchEvent(ev);
  }

  _clearConfirm() {
    this._pendingConfirm = null;
    if (this._confirmTimer) {
      clearTimeout(this._confirmTimer);
      this._confirmTimer = null;
    }
    if (this._els?.toast) {
      this._els.toast.hidden = true;
      setNodeText(this._els.toast, "");
    }
  }

  _isCycleRunning() {
    const baseState = String(this._hass?.states?.[this.entities.base]?.state || "").toLowerCase();
    return baseState === "in_use" || baseState === "program_running" || baseState === "running";
  }

  _showToast(msgKey, params = []) {
    const { lang, customPack } = this._getLangAndPack();
    if (this._els?.toast) {
      setNodeText(this._els.toast, tr(lang, msgKey, params, customPack));
      this._els.toast.hidden = false;
    }
    if (this._confirmTimer) clearTimeout(this._confirmTimer);
    this._confirmTimer = setTimeout(() => this._clearConfirm(), 3800);
  }

  _requestOrRunAction(actionKey, confirmMsgKey, executeFn) {
    if (this.config?.confirm_controls && this._isCycleRunning()) {
      if (this._pendingConfirm !== actionKey) {
        this._pendingConfirm = actionKey;
        this._showToast(confirmMsgKey);
        return;
      }
    }
    this._clearConfirm();
    executeFn();
  }

  _handlePowerClick() {
    const pwrId = this.entities.power;
    const pwrState = this._hass?.states?.[pwrId]?.state;
    if (!pwrId || !pwrState) return;
    if (isInvalidState(pwrState)) {
      this._showToast("ui.remote_unavailable");
      return;
    }
    const turnOff = pwrState === "on";
    const run = () => {
      this._hass.callService("switch", turnOff ? "turn_off" : "turn_on", { entity_id: pwrId });
    };
    if (turnOff) {
      this._requestOrRunAction("power_off", "ui.confirm_power_off", run);
    } else {
      this._clearConfirm();
      run();
    }
  }

  _handleStartStopClick() {
    const states = this._hass?.states || {};
    const running = this._isCycleRunning();
    const isAvail = (id) => Boolean(id && states[id] && states[id].state !== "unavailable");

    if (running) {
      const targetBtn = isAvail(this.entities.stop)
        ? this.entities.stop
        : isAvail(this.entities.pause)
          ? this.entities.pause
          : "";
      if (!targetBtn) {
        this._showToast("ui.remote_unavailable");
        return;
      }
      this._requestOrRunAction("stop", "ui.confirm_stop", () => {
        this._hass.callService("button", "press", { entity_id: targetBtn });
      });
    } else {
      const startBtn = this.entities.start;
      const mobileOff = states[this.entities.mobile_start]?.state === "off";
      if (!isAvail(startBtn) || mobileOff) {
        this._showToast("ui.enable_mobile_start");
        return;
      }
      this._clearConfirm();
      this._hass.callService("button", "press", { entity_id: startBtn });
    }
  }

  _ensureShell() {
    if (this._els) return;
    adoptStyles(this.shadowRoot, CARD_STYLE_SHEET, CARD_CSS);
    const gradId = `miele-ring-grad-${this._uid}`;
    const shell = document.createElement("ha-card");
    shell.setAttribute("data-surface", "transparent");
    shell.innerHTML =
      `<div class="card-header" data-ref="header" hidden>` +
      `<button type="button" class="hit-btn hdr-title-wrap" data-ref="hdrTitleBtn">` +
      `<span class="hdr-title" data-ref="hdrTitle"></span><span class="hdr-area" data-ref="hdrArea"></span>` +
      `</button>` +
      `<div class="hdr-actions">` +
      `<span class="demo-pill" data-ref="demoPill" hidden></span>` +
      `<button type="button" class="hit-btn icon-pill-btn" data-ref="hdrCollapseBtn" hidden>` +
      `<ha-icon icon="mdi:chevron-up"></ha-icon>` +
      `</button></div></div>` +
      `<div class="compact-tile" data-ref="compactTile" hidden>` +
      `<button type="button" class="hit-btn cmp-lead" data-ref="cmpLeadBtn">` +
      `<div class="cmp-ring-box">` +
      `<svg class="cmp-ring-svg" viewBox="0 0 44 44">` +
      `<circle class="cmp-ring-bg" cx="22" cy="22" r="19"></circle>` +
      `<circle class="cmp-ring-fg" data-ref="cmpRingFg" cx="22" cy="22" r="19"></circle>` +
      `</svg>` +
      `<ha-icon class="cmp-main-icon" data-ref="cmpIcon" icon="mdi:washing-machine"></ha-icon>` +
      `</div>` +
      `<div class="cmp-meta">` +
      `<div class="cmp-title-row"><span class="cmp-title" data-ref="cmpTitle"></span><span class="cmp-area" data-ref="cmpArea"></span></div>` +
      `<div class="cmp-status-row">` +
      `<span data-ref="cmpStatus"></span>` +
      `<span class="cmp-chip" data-ref="cmpTimeChip" hidden></span>` +
      `<span class="cmp-chip" data-ref="cmpExtraChip" hidden></span>` +
      `<span class="cmp-chip alert" data-ref="cmpAlertChip" hidden></span>` +
      `</div></div></button>` +
      `<div class="cmp-controls">` +
      `<button type="button" class="hit-btn icon-pill-btn" data-ref="cmpStartBtn" hidden><ha-icon data-ref="cmpStartIcon" icon="mdi:play"></ha-icon></button>` +
      `<button type="button" class="hit-btn icon-pill-btn" data-ref="cmpPowerBtn"><ha-icon data-ref="cmpPowerIcon" icon="mdi:power"></ha-icon></button>` +
      `<button type="button" class="hit-btn icon-pill-btn" data-ref="cmpExpandBtn" hidden><ha-icon icon="mdi:chevron-down"></ha-icon></button>` +
      `</div></div>` +
      `<div class="stage-outer" data-ref="stageOuter"><div class="stage" data-ref="stage">` +
      `<img class="body-img" data-ref="bodyImg" alt="" />` +
      `<svg class="progress-ring" data-ref="ringSvg" viewBox="0 0 100 100">` +
      `<defs><linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">` +
      `<stop offset="0%" stop-color="var(--miele-accent, #ff8c00)" /><stop offset="100%" stop-color="#fbbf24" />` +
      `</linearGradient></defs>` +
      `<circle class="ring-bg" cx="50" cy="50" r="45"></circle>` +
      `<circle class="ring-fg" data-ref="ringFg" cx="50" cy="50" r="45" style="stroke: url(#${gradId});"></circle>` +
      `</svg>` +
      `<button type="button" class="hit-btn abs-node" data-ref="drumBackdropBtn" style="top:var(--miele-drum-y,43%);left:var(--miele-drum-x,50%);width:54%;height:38%;border-radius:50%;z-index:1;"></button>` +
      `<div class="drum-info" style="z-index:2;pointer-events:none;">` +
      `<button type="button" class="hit-btn drum-line program-phase" data-ref="phaseBtn" style="pointer-events:auto;"></button>` +
      `<button type="button" class="hit-btn drum-line spin-speed" data-ref="speedBtn" style="pointer-events:auto;"></button>` +
      `<button type="button" class="hit-btn drum-line program-name" data-ref="programBtn" style="pointer-events:auto;"></button>` +
      `<button type="button" class="hit-btn drum-line target-temperature" data-ref="tempBtn" style="pointer-events:auto;" hidden>` +
      `<span class="temp-prefix">t°</span><span class="temp-value" data-ref="tempVal"></span>` +
      `</button>` +
      `<button type="button" class="hit-btn drum-line drying-step" data-ref="dryingBtn" style="pointer-events:auto;"></button>` +
      `</div>` +
      `<button type="button" class="hit-btn abs-node remaining-time" data-ref="remBtn"></button>` +
      `<button type="button" class="hit-btn abs-node stage-icon btn-startstop" data-ref="startBtn"><ha-icon data-ref="startIcon" icon="mdi:play-circle-outline"></ha-icon></button>` +
      `<button type="button" class="hit-btn abs-node stage-icon btn-power" data-ref="powerBtn"><ha-icon data-ref="powerIcon" icon="mdi:power"></ha-icon></button>` +
      `<button type="button" class="hit-btn abs-node stage-icon door-lock" data-ref="doorBtn"><ha-icon data-ref="doorIcon" icon="mdi:lock"></ha-icon></button>` +
      `<button type="button" class="hit-btn abs-node metric-btn water-btn" data-ref="waterBtn">` +
      `<ha-icon class="stage-icon metric-icon" data-ref="waterIcon" icon="mdi:water-outline"></ha-icon><span class="metric-val" data-ref="waterVal"></span>` +
      `</button>` +
      `<button type="button" class="hit-btn abs-node metric-btn energy-btn" data-ref="energyBtn">` +
      `<ha-icon class="stage-icon metric-icon" data-ref="energyIcon" icon="mdi:lightning-bolt-outline"></ha-icon><span class="metric-val" data-ref="energyVal"></span>` +
      `</button>` +
      `<div data-ref="twindosWrap">` +
      `<button type="button" class="hit-btn twindos twindos-1" data-ref="td1Btn"><div class="twindos-fill" data-ref="td1Fill"></div>` +
      `<div class="twindos-content"><span class="twindos-label" data-ref="td1Lbl"></span><span class="twindos-val" data-ref="td1Val"></span></div></button>` +
      `<button type="button" class="hit-btn twindos twindos-2" data-ref="td2Btn"><div class="twindos-fill" data-ref="td2Fill"></div>` +
      `<div class="twindos-content"><span class="twindos-label" data-ref="td2Lbl"></span><span class="twindos-val" data-ref="td2Val"></span></div></button>` +
      `</div>` +
      `<button type="button" class="hit-btn abs-node filter-alert" data-ref="alertBtn" hidden>` +
      `<ha-icon icon="mdi:alert-circle-outline"></ha-icon><span data-ref="alertTxt"></span>` +
      `</button></div></div>` +
      `<div class="confirm-toast" data-ref="toast" role="status" aria-live="polite" hidden></div>`;

    this.shadowRoot.appendChild(shell);
    const refs = { card: shell };
    for (const node of shell.querySelectorAll("[data-ref]")) {
      refs[node.getAttribute("data-ref")] = node;
    }
    this._els = refs;
    this._bindShellEvents();
    this._setupResizeObserver();
  }

  _bindShellEvents() {
    const e = this._els;
    if (!e) return;

    e.bodyImg.addEventListener("load", () => {
      if (e.bodyImg.naturalWidth > 0 && e.bodyImg.naturalHeight > 0) {
        this._imgRatio = e.bodyImg.naturalWidth / e.bodyImg.naturalHeight;
      }
      this._syncStageMetrics();
    });

    e.bodyImg.addEventListener("error", () => {
      if (this._imgIdx + 1 < this._imgCandidates.length) {
        this._imgIdx += 1;
        e.bodyImg.src = this._imgCandidates[this._imgIdx];
      }
    });

    e.powerBtn.addEventListener("click", () => this._handlePowerClick());
    e.cmpPowerBtn.addEventListener("click", () => this._handlePowerClick());
    e.startBtn.addEventListener("click", () => this._handleStartStopClick());
    e.cmpStartBtn.addEventListener("click", () => this._handleStartStopClick());

    e.hdrTitleBtn.addEventListener("click", () => this._openMoreInfo(this.entities.base));
    e.cmpLeadBtn.addEventListener("click", () => this._openMoreInfo(this.entities.base));
    e.hdrCollapseBtn.addEventListener("click", () => {
      this._manualExpand = false;
      this._updateDom();
    });
    e.cmpExpandBtn.addEventListener("click", () => {
      this._manualExpand = true;
      this._updateDom();
    });

    e.drumBackdropBtn.addEventListener("click", () => this._openMoreInfo(this.entities.base));
    e.remBtn.addEventListener("click", () => this._openMoreInfo(this.entities.remaining));
    e.doorBtn.addEventListener("click", () => this._openMoreInfo(this.entities.door));
    e.phaseBtn.addEventListener("click", () => this._openMoreInfo(this.entities.phase));
    e.speedBtn.addEventListener("click", () => this._openMoreInfo(this.entities.speed));
    e.programBtn.addEventListener("click", () => this._openMoreInfo(this.entities.program));
    e.tempBtn.addEventListener("click", () => this._openMoreInfo(this.entities.temp));
    e.dryingBtn.addEventListener("click", () => this._openMoreInfo(this.entities.drying_step));

    e.waterBtn.addEventListener("click", () => {
      const id = this._showForecast && this._hass?.states?.[this.entities.water_forecast]
        ? this.entities.water_forecast
        : this.entities.water;
      this._openMoreInfo(id);
    });
    e.energyBtn.addEventListener("click", () => {
      const id = this._showForecast && this._hass?.states?.[this.entities.energy_forecast]
        ? this.entities.energy_forecast
        : this.entities.energy;
      this._openMoreInfo(id);
    });
    e.td1Btn.addEventListener("click", () => this._openMoreInfo(this.entities.td1));
    e.td2Btn.addEventListener("click", () => this._openMoreInfo(this.entities.td2));
    e.alertBtn.addEventListener("click", () => {
      const probOn = this._hass?.states?.[this.entities.problem]?.state === "on";
      this._openMoreInfo(probOn ? this.entities.problem : this.entities.notification);
    });
  }

  _resolveSurfaceTheme(isCompactView, showHeader) {
    const req = String(this.config.surface_theme || "auto");
    if (req === "light" || req === "dark" || req === "matte" || req === "transparent") {
      return req;
    }
    if (!isCompactView && !showHeader) {
      return "transparent";
    }
    return detectIsDarkMode(this._hass, this) ? "dark" : "light";
  }

  _syncBodyImage(applianceType) {
    const e = this._els;
    if (!e?.bodyImg) return;
    const candidates = buildImageCandidates(this.config.image, applianceType);
    const key = candidates.join("|");
    if (this._lastImgKey !== key) {
      this._lastImgKey = key;
      this._imgCandidates = candidates;
      this._imgIdx = 0;
      e.bodyImg.src = candidates[0];
    }
  }

  _updateDom() {
    const e = this._els;
    if (!e) return;
    const hass = this._hass;
    const { lang, customPack } = this._getLangAndPack();
    const applianceType = detectApplianceType(hass, this.config.entity, this.config.appliance_type);
    const isDryer = applianceType === "dryer";
    const isCombo = applianceType === "washer_dryer";
    const supportsWash = !isDryer;
    const supportsDry = isDryer || isCombo;
    const accent = String(this.config.theme_color || "#ff8c00");

    this._syncBodyImage(applianceType);

    const states = hass?.states || {};
    const isPreviewEmpty = !String(this.config.entity || "").trim();
    const baseObj = !isPreviewEmpty ? states[this.entities.base] : null;
    const missingEntity = !isPreviewEmpty && !baseObj;

    const pwrState = states[this.entities.power]?.state;
    const mainRaw = baseObj ? String(baseObj.state || "") : "";
    const mainLow = mainRaw.toLowerCase();
    const isOn = isPreviewEmpty
      ? true
      : !missingEntity && (pwrState === "on" || (Boolean(mainLow) && mainLow !== "off" && !isInvalidState(mainLow)));
    const isRunning = isPreviewEmpty
      ? true
      : mainLow === "in_use" || mainLow === "program_running" || mainLow === "running";

    const probOn = states[this.entities.problem]?.state === "on";
    const notifOn = states[this.entities.notification]?.state === "on";
    const hasAlert = !isPreviewEmpty && !missingEntity && (probOn || (supportsDry && isOn && notifOn));
    const alertText = probOn
      ? tr(lang, "ui.problem_alert", [], customPack)
      : tr(lang, "ui.clean_filter", [], customPack);

    let isCompactView = this.config.display_mode === "compact";
    if (this.config.display_mode === "smart") {
      isCompactView = !(isOn || hasAlert);
    }
    if (this._manualExpand === true) isCompactView = false;
    if (this._manualExpand === false) isCompactView = true;

    const canToggleSize = this.config.display_mode === "smart" || this.config.display_mode === "compact" || this._manualExpand !== null;
    const showHeader = !isCompactView && (Boolean(this.config.show_header) || isPreviewEmpty || canToggleSize);
    const surface = this._resolveSurfaceTheme(isCompactView, showHeader);
    e.card.setAttribute("data-surface", surface);

    const { title, areaName } = resolveApplianceTitle(hass, baseObj, this.config, lang, applianceType, customPack);
    const openDetailsLabel = tr(lang, "a11y.open_details", [title], customPack);

    e.header.hidden = !showHeader;
    setNodeText(e.hdrTitle, title);
    setNodeText(e.hdrArea, areaName);
    e.hdrArea.hidden = !areaName;
    e.hdrTitleBtn.setAttribute("aria-label", openDetailsLabel);
    e.demoPill.hidden = !isPreviewEmpty;
    setNodeText(e.demoPill, tr(lang, "ui.demo_badge", [], customPack));
    e.hdrCollapseBtn.hidden = !canToggleSize;
    e.hdrCollapseBtn.setAttribute("aria-label", tr(lang, "a11y.collapse_card", [], customPack));

    e.compactTile.hidden = !isCompactView;
    e.stageOuter.hidden = isCompactView;

    // Progress calculation
    let prog = 0;
    if (isPreviewEmpty) {
      prog = 0.62;
    } else if (isOn) {
      const elNum = parseFloat(states[this.entities.elapsed]?.state) || 0;
      const remNum = parseFloat(states[this.entities.remaining]?.state) || 0;
      prog = elNum + remNum > 0 ? Math.max(0, Math.min(1, elNum / (elNum + remNum))) : 0;
    }

    const phaseObj = states[this.entities.phase];
    const progObj = states[this.entities.program];
    const remObj = states[this.entities.remaining];

    const phaseText = isPreviewEmpty
      ? tr(lang, isDryer ? "state.drying" : "state.main_wash", [], customPack)
      : !isOn || phaseObj?.state === "not_running"
        ? ""
        : isInvalidState(phaseObj?.state)
          ? ""
          : formatTranslatedState(hass, phaseObj, lang, this.config.lang, customPack);

    const programText = isPreviewEmpty
      ? tr(lang, "ui.select_entity", [], customPack)
      : missingEntity
        ? tr(lang, "ui.entity_not_found", [], customPack)
        : isOn
          ? formatTranslatedState(hass, progObj, lang, this.config.lang, customPack) || "-"
          : "";

    const startInObj = states[this.entities.start_in];
    const finishObj = states[this.entities.finish];
    const isDelayed = mainLow === "waiting_to_start" || mainLow === "programmed";
    const startInVal = startInObj && !isInvalidState(startInObj.state) ? Number(startInObj.state) : 0;
    const startInText =
      !isPreviewEmpty && isDelayed && Number.isFinite(startInVal) && startInVal > 0
        ? formatRemainingDuration(startInObj, lang, customPack)
        : "";
    const finishClock = !isPreviewEmpty && isOn ? formatFinishClock(finishObj, lang) : "";

    const remText = isPreviewEmpty
      ? `38 ${tr(lang, "unit.min", [], customPack)}`
      : startInText
        ? `⏱ ${startInText}`
        : isOn
          ? formatRemainingDuration(remObj, lang, customPack)
          : "";

    const pwrLabel = tr(lang, "a11y.toggle_power", [], customPack);
    const isBtnAvail = (id) => Boolean(id && states[id] && states[id].state !== "unavailable");
    const stopAvail = isBtnAvail(this.entities.stop);
    const pauseAvail = isBtnAvail(this.entities.pause);
    const startAvail = isBtnAvail(this.entities.start) && states[this.entities.mobile_start]?.state !== "off";
    const hasStartEntity = Boolean(states[this.entities.start]);
    const hasStopOrPauseEntity = Boolean(states[this.entities.stop] || states[this.entities.pause]);
    const startStopLabel = isRunning
      ? tr(lang, stopAvail || !pauseAvail ? "a11y.stop" : "a11y.pause", [], customPack)
      : tr(lang, "a11y.start", [], customPack);
    const canStartStop =
      !isPreviewEmpty &&
      !missingEntity &&
      isOn &&
      (isRunning ? stopAvail || pauseAvail || hasStopOrPauseEntity : hasStartEntity);
    const startStopDimmed = isRunning ? !(stopAvail || pauseAvail) : !startAvail;
    const pwrDimmed = !isPreviewEmpty && !missingEntity && Boolean(states[this.entities.power]) && isInvalidState(pwrState);

    // Temperature & spin / drying step strings
    let speedText = "";
    let tempText = "";
    let tempColor = "#cbd5e1";
    let dryingText = "";

    if (supportsWash) {
      const spRaw = states[this.entities.speed]?.state;
      if (isPreviewEmpty) {
        speedText = `1400 ${tr(lang, "unit.rpm", [], customPack)}`;
      } else if (isOn && !isInvalidState(spRaw)) {
        speedText = `${spRaw} ${tr(lang, "unit.rpm", [], customPack)}`;
      }
      const tmpObj = states[this.entities.temp];
      const tmpRaw = tmpObj?.state;
      const tmpUom = tmpObj?.attributes?.unit_of_measurement || "°C";
      if (isPreviewEmpty) {
        tempText = "40°C";
        tempColor = computeTemperatureColor(40);
      } else if (isOn && !isInvalidState(tmpRaw)) {
        const num = parseFloat(tmpRaw);
        if (Number.isFinite(num)) {
          tempText = `${Math.round(num)}${tmpUom}`;
          tempColor = computeTemperatureColor(num);
        } else {
          tempText = String(tmpRaw);
        }
      }
    }
    if (supportsDry) {
      const dsObj = states[this.entities.drying_step];
      if (isPreviewEmpty && isDryer) {
        dryingText = tr(lang, "state.normal", [], customPack);
      } else if (isOn && dsObj && !isInvalidState(dsObj.state)) {
        dryingText = formatTranslatedState(hass, dsObj, lang, this.config.lang, customPack);
      }
    }

    const phaseLow = String(phaseObj?.state || "").toLowerCase();
    const isDryingNow = isDryer || (isCombo && (Boolean(dryingText) || DRYING_PHASES.has(phaseLow)));

    // Update Compact Tile
    const cmpCirc = 2 * Math.PI * 19;
    e.cmpRingFg.style.strokeDasharray = `${cmpCirc}`;
    e.cmpRingFg.style.strokeDashoffset = String(isOn ? cmpCirc - prog * cmpCirc : cmpCirc);
    e.cmpRingFg.style.opacity = isOn && prog > 0.005 ? "1" : "0";
    e.cmpIcon.setAttribute("icon", isDryingNow ? "mdi:tumble-dryer" : "mdi:washing-machine");
    e.cmpIcon.style.color = missingEntity ? "#ef4444" : isOn ? accent : "inherit";
    setNodeText(e.cmpTitle, title);
    setNodeText(e.cmpArea, areaName);
    e.cmpArea.hidden = !areaName;
    e.cmpLeadBtn.setAttribute("aria-label", openDetailsLabel);

    const baseStatusText = missingEntity
      ? tr(lang, "ui.entity_not_found", [], customPack)
      : phaseText || programText || formatTranslatedState(hass, baseObj, lang, this.config.lang, customPack) || tr(lang, "state.off", [], customPack);
    setNodeText(e.cmpStatus, baseStatusText);

    const cmpTimeDisplay =
      remText && remText !== "-" ? (finishClock && !startInText ? `${remText} · → ${finishClock}` : remText) : "";
    e.cmpTimeChip.hidden = !cmpTimeDisplay;
    setNodeText(e.cmpTimeChip, cmpTimeDisplay);

    const extraChipText = isDryer
      ? dryingText
      : [tempText, speedText, dryingText].filter(Boolean).join(" · ");
    e.cmpExtraChip.hidden = !extraChipText;
    setNodeText(e.cmpExtraChip, extraChipText);

    e.cmpAlertChip.hidden = !hasAlert;
    setNodeText(e.cmpAlertChip, alertText);

    e.cmpStartBtn.hidden = !canStartStop;
    e.cmpStartBtn.style.opacity = startStopDimmed ? "0.45" : "1";
    e.cmpStartBtn.setAttribute("aria-label", startStopLabel);
    e.cmpStartIcon.setAttribute("icon", isRunning ? (stopAvail || !pauseAvail ? "mdi:stop" : "mdi:pause") : "mdi:play");
    e.cmpStartIcon.style.color = isRunning ? "#ef4444" : "#22c55e";

    e.cmpPowerBtn.hidden = isPreviewEmpty || missingEntity || !states[this.entities.power];
    e.cmpPowerBtn.style.opacity = pwrDimmed ? "0.45" : "1";
    e.cmpPowerBtn.setAttribute("aria-label", pwrLabel);
    e.cmpPowerIcon.style.color = isOn ? "#22c55e" : accent;

    e.cmpExpandBtn.hidden = false;
    e.cmpExpandBtn.setAttribute("aria-label", tr(lang, "a11y.expand_card", [], customPack));

    // Update Full Body Stage
    const fullCirc = 2 * Math.PI * 45;
    e.ringSvg.hidden = !isOn;
    e.ringFg.style.strokeDasharray = `${fullCirc}`;
    e.ringFg.style.strokeDashoffset = String(fullCirc - prog * fullCirc);
    e.ringFg.style.opacity = prog > 0.005 ? "1" : "0";

    e.drumBackdropBtn.setAttribute("aria-label", openDetailsLabel);
    setNodeText(e.phaseBtn, phaseText);
    e.phaseBtn.hidden = !phaseText;

    setNodeText(e.speedBtn, speedText);
    e.speedBtn.hidden = !supportsWash || !speedText;

    setNodeText(e.programBtn, programText);
    e.programBtn.hidden = !programText;

    setNodeText(e.tempVal, tempText);
    e.tempVal.style.color = tempColor;
    e.tempBtn.hidden = !supportsWash || !tempText;

    setNodeText(e.dryingBtn, dryingText);
    e.dryingBtn.hidden = !supportsDry || !dryingText;

    setNodeText(e.remBtn, remText);
    e.remBtn.hidden = !remText || remText === "-";
    e.remBtn.setAttribute("data-delayed", startInText ? "1" : "0");
    if (startInText) {
      e.remBtn.setAttribute("title", tr(lang, "ui.starts_in", [startInText], customPack));
    } else if (finishClock) {
      e.remBtn.setAttribute("title", tr(lang, "ui.finish_at", [finishClock], customPack));
    } else if (typeof e.remBtn.removeAttribute === "function") {
      e.remBtn.removeAttribute("title");
    }

    const doorOpen = states[this.entities.door]?.state === "on";
    const doorText = tr(lang, doorOpen ? "ui.door_open" : "ui.door_locked", [], customPack);
    e.doorBtn.hidden = missingEntity || (!isPreviewEmpty && !states[this.entities.door]);
    e.doorBtn.setAttribute("aria-label", `${tr(lang, "a11y.door_status", [], customPack)}: ${doorText}`);
    e.doorIcon.setAttribute("icon", doorOpen ? "mdi:lock-open-variant" : "mdi:lock");
    e.doorIcon.style.color = doorOpen ? "#cbd5e1" : "#22c55e";

    e.powerBtn.setAttribute("aria-label", pwrLabel);
    e.powerBtn.style.opacity = pwrDimmed ? "0.45" : "1";
    e.powerIcon.style.color = missingEntity ? "#ef4444" : isOn ? "#22c55e" : accent;

    e.startBtn.hidden = !canStartStop;
    e.startBtn.style.opacity = startStopDimmed ? "0.45" : "1";
    e.startBtn.setAttribute("aria-label", startStopLabel);
    e.startIcon.setAttribute(
      "icon",
      isRunning ? (stopAvail || !pauseAvail ? "mdi:stop-circle-outline" : "mdi:pause-circle-outline") : "mdi:play-circle-outline"
    );
    e.startIcon.style.color = isRunning ? "#ef4444" : "#22c55e";

    if (isDryer) {
      e.waterBtn.hidden = true;
      e.twindosWrap.hidden = true;
    } else {
      const wE = states[this.entities.water];
      const wF = states[this.entities.water_forecast];
      if (isPreviewEmpty) {
        e.waterBtn.hidden = false;
        setNodeText(e.waterVal, `18 ${tr(lang, "unit.liter", [], customPack)}`);
        e.waterVal.style.color = "#ffffff";
        e.waterIcon.style.color = "#00bfff";
      } else if (wE || wF) {
        if (this._showForecast && wF && !isInvalidState(wF.state)) {
          const val = Math.round(parseFloat(wF.state) || 0);
          const col = computeForecastColor(val);
          e.waterBtn.hidden = false;
          setNodeText(e.waterVal, `${val}%`);
          e.waterVal.style.color = col;
          e.waterIcon.style.color = col;
          e.waterBtn.setAttribute("aria-label", tr(lang, "ui.forecast_water", [val], customPack));
        } else if (wE) {
          const uom = wE.attributes?.unit_of_measurement || tr(lang, "unit.liter", [], customPack);
          const disp = isInvalidState(wE.state) ? "-" : `${formatMetricNumber(wE.state, 0)} ${uom}`;
          e.waterBtn.hidden = false;
          setNodeText(e.waterVal, disp);
          e.waterVal.style.color = "#ffffff";
          e.waterIcon.style.color = "#00bfff";
          e.waterBtn.setAttribute("aria-label", disp);
        } else {
          e.waterBtn.hidden = true;
        }
      } else {
        e.waterBtn.hidden = true;
      }

      const td1Obj = states[this.entities.td1];
      const td2Obj = states[this.entities.td2];
      const td1Avail = Boolean(td1Obj && td1Obj.state !== "unavailable");
      const td2Avail = Boolean(td2Obj && td2Obj.state !== "unavailable");
      if (isPreviewEmpty || td1Avail || td2Avail) {
        e.twindosWrap.hidden = false;
        setNodeText(e.td1Lbl, tr(lang, "ui.phase1", [], customPack));
        setNodeText(e.td2Lbl, tr(lang, "ui.phase2", [], customPack));
        const p1 = isPreviewEmpty ? 74 : isInvalidState(td1Obj?.state) ? null : Math.max(0, Math.min(100, parseFloat(td1Obj.state) || 0));
        const p2 = isPreviewEmpty ? 58 : isInvalidState(td2Obj?.state) ? null : Math.max(0, Math.min(100, parseFloat(td2Obj.state) || 0));
        setNodeText(e.td1Val, p1 === null ? "-" : `${p1}%`);
        e.td1Fill.style.height = p1 === null ? "0%" : `${p1}%`;
        setNodeText(e.td2Val, p2 === null ? "-" : `${p2}%`);
        e.td2Fill.style.height = p2 === null ? "0%" : `${p2}%`;
      } else {
        e.twindosWrap.hidden = true;
      }
    }

    e.alertBtn.hidden = !hasAlert;
    setNodeText(e.alertTxt, alertText);

    const eE = states[this.entities.energy];
    const eF = states[this.entities.energy_forecast];
    if (isPreviewEmpty) {
      e.energyBtn.hidden = false;
      setNodeText(e.energyVal, `0.42 ${tr(lang, "unit.kwh", [], customPack)}`);
      e.energyVal.style.color = "#ffffff";
      e.energyIcon.style.color = "#ff8c00";
    } else if (eE || eF) {
      if (this._showForecast && eF && !isInvalidState(eF.state)) {
        const val = Math.round(parseFloat(eF.state) || 0);
        const col = computeForecastColor(val);
        e.energyBtn.hidden = false;
        setNodeText(e.energyVal, `${val}%`);
        e.energyVal.style.color = col;
        e.energyIcon.style.color = col;
        e.energyBtn.setAttribute("aria-label", tr(lang, "ui.forecast_energy", [val], customPack));
      } else if (eE) {
        const uom = eE.attributes?.unit_of_measurement || tr(lang, "unit.kwh", [], customPack);
        const disp = isInvalidState(eE.state) ? "-" : `${formatMetricNumber(eE.state, 1)} ${uom}`;
        e.energyBtn.hidden = false;
        setNodeText(e.energyVal, disp);
        e.energyVal.style.color = "#ffffff";
        e.energyIcon.style.color = "#ff8c00";
        e.energyBtn.setAttribute("aria-label", disp);
      } else {
        e.energyBtn.hidden = true;
      }
    } else {
      e.energyBtn.hidden = true;
    }

    this._syncStageMetrics();
    if (typeof requestAnimationFrame === "function") {
      requestAnimationFrame(() => this._syncStageMetrics());
    }
  }
}

const EDITOR_CSS = `
  :host {
    display: block;
    font-family: var(--ha-font-family-body, system-ui, -apple-system, sans-serif);
    color: var(--primary-text-color);
  }
  [hidden] { display: none !important; }
  .ed-wrap { display: flex; flex-direction: column; gap: 12px; padding-block-end: 16px; }
  .ed-sec {
    border: 1px solid var(--divider-color, rgba(148, 163, 184, 0.24));
    border-radius: var(--ha-border-radius-md, 10px);
    padding: 12px;
    background: var(--card-background-color, transparent);
  }
  .ed-sec-title { font-weight: 600; font-size: 14px; color: var(--primary-color); margin-block-end: 10px; }
  details.ed-acc {
    border: 1px solid var(--divider-color, rgba(148, 163, 184, 0.24));
    border-radius: var(--ha-border-radius-md, 10px);
    padding: 10px 12px;
  }
  details.ed-acc > summary { font-weight: 600; font-size: 14px; color: var(--primary-color); cursor: pointer; outline: none; }
  .ed-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-block-start: 8px; }
  .ed-field { display: flex; flex-direction: column; gap: 4px; margin-block-start: 8px; min-width: 0; }
  .ed-field > label { font-size: 12px; color: var(--secondary-text-color); }
  .ed-hint { font-size: 11px; color: var(--secondary-text-color); margin-block: 6px 4px; line-height: 1.35; }
  .ed-auto-tag { font-size: 11px; color: var(--secondary-text-color); opacity: 0.85; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  input[type="text"], input[type="number"], select {
    padding: 8px 10px; border: 1px solid var(--divider-color, rgba(148,163,184,0.3));
    border-radius: 6px; background: var(--card-background-color); color: var(--primary-text-color);
    font-size: 13px; width: 100%; box-sizing: border-box;
  }
  input[type="color"] {
    height: 36px; padding: 2px; border: 1px solid var(--divider-color, rgba(148,163,184,0.3));
    border-radius: 6px; background: var(--card-background-color); width: 100%; box-sizing: border-box; cursor: pointer;
  }
  .ed-check-row { display: flex; align-items: center; gap: 8px; margin-block-start: 8px; font-size: 13px; cursor: pointer; }
  .ed-coord-pair { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
  .ed-reset-btn {
    margin-block-start: 10px; padding: 7px 12px; border-radius: 6px;
    border: 1px solid var(--divider-color); background: transparent;
    color: var(--primary-text-color); font-size: 12px; font-weight: 600; cursor: pointer;
  }
  .ed-reset-btn:hover { border-color: var(--primary-color); color: var(--primary-color); }
`;

const EDITOR_STYLE_SHEET = buildStyleSheet(EDITOR_CSS);

const OVERRIDE_SPECS = [
  { key: "program_entity", role: "program", domain: "sensor", labelKey: "editor.ov_program", group: "all" },
  { key: "phase_entity", role: "phase", domain: "sensor", labelKey: "editor.ov_phase", group: "all" },
  { key: "remaining_entity", role: "remaining", domain: "sensor", labelKey: "editor.ov_remaining", group: "all" },
  { key: "elapsed_entity", role: "elapsed", domain: "sensor", labelKey: "editor.ov_elapsed", group: "all" },
  { key: "power_entity", role: "power", domain: "switch", labelKey: "editor.ov_power", group: "all" },
  { key: "start_entity", role: "start", domain: "button", labelKey: "editor.ov_start", group: "all" },
  { key: "stop_entity", role: "stop", domain: "button", labelKey: "editor.ov_stop", group: "all" },
  { key: "pause_entity", role: "pause", domain: "button", labelKey: "editor.ov_pause", group: "all" },
  { key: "door_entity", role: "door", domain: "binary_sensor", labelKey: "editor.ov_door", group: "all" },
  { key: "energy_entity", role: "energy", domain: "sensor", labelKey: "editor.ov_energy", group: "all" },
  { key: "energy_forecast_entity", role: "energy_forecast", domain: "sensor", labelKey: "editor.ov_energy_forecast", group: "all" },
  { key: "problem_entity", role: "problem", domain: "binary_sensor", labelKey: "editor.ov_problem", group: "all" },
  { key: "notification_entity", role: "notification", domain: "binary_sensor", labelKey: "editor.ov_notification", group: "all" },
  { key: "speed_entity", role: "speed", domain: "sensor", labelKey: "editor.ov_speed", group: "washer" },
  { key: "temp_entity", role: "temp", domain: "sensor", labelKey: "editor.ov_temp", group: "washer" },
  { key: "water_entity", role: "water", domain: "sensor", labelKey: "editor.ov_water", group: "washer" },
  { key: "water_forecast_entity", role: "water_forecast", domain: "sensor", labelKey: "editor.ov_water_forecast", group: "washer" },
  { key: "td1_entity", role: "td1", domain: "sensor", labelKey: "editor.ov_td1", group: "washer" },
  { key: "td2_entity", role: "td2", domain: "sensor", labelKey: "editor.ov_td2", group: "washer" },
  { key: "drying_step_entity", role: "drying_step", domain: "sensor", labelKey: "editor.ov_drying_step", group: "dryer" }
];

const COORD_PAIRS = [
  { labelKey: "editor.ring_xy", x: "ring_x", y: "ring_y" },
  { labelKey: "editor.drum_xy", x: "drum_x", y: "drum_y" },
  { labelKey: "editor.water_xy", x: "water_x", y: "water_y" },
  { labelKey: "editor.energy_xy", x: "energy_x", y: "energy_y" },
  { labelKey: "editor.power_xy", x: "power_x", y: "power_y" },
  { labelKey: "editor.start_xy", x: "start_x", y: "start_y" }
];

class MieleApplianceCardEditor extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._config = {};
    this._hass = null;
    this._els = null;
    this._selectors = new Map();
    this._overrideRows = new Map();
    this._coordLabels = [];
  }

  setConfig(config) {
    this._config = { ...(config || {}) };
    if (this._hass) {
      this._ensureShell();
      this._syncEditorDom();
    }
  }

  set hass(hass) {
    this._hass = hass;
    if (!hass) return;
    if (this._els) {
      for (const sel of this._selectors.values()) sel.hass = hass;
      this._syncEditorDom();
    } else if (this._config) {
      this._ensureShell();
      this._syncEditorDom();
    }
  }

  _emitConfig(mutator) {
    const next = { ...(this._config || {}) };
    mutator(next);
    if (next.image && LEGACY_RAW_IMAGES.has(String(next.image).trim())) {
      delete next.image;
    }
    this._config = next;
    this.dispatchEvent(
      new CustomEvent("config-changed", {
        bubbles: true,
        composed: true,
        detail: { config: next }
      })
    );
  }

  _updateKey(key, rawValue) {
    this._emitConfig((cfg) => {
      if (rawValue === "" || rawValue === undefined || rawValue === null) {
        delete cfg[key];
      } else {
        cfg[key] = rawValue;
      }
    });
  }

  _createEntitySelector(configKey, domain) {
    const sel = document.createElement("ha-selector");
    sel.selector = { entity: domain ? { domain } : {} };
    if (this._hass) sel.hass = this._hass;
    sel.addEventListener("value-changed", (ev) => {
      ev.stopPropagation();
      const val = ev?.detail?.value || "";
      if ((this._config?.[configKey] || "") === val) return;
      this._updateKey(configKey, val);
    });
    this._selectors.set(configKey, sel);
    return sel;
  }

  _ensureShell() {
    if (this._els) return;
    adoptStyles(this.shadowRoot, EDITOR_STYLE_SHEET, EDITOR_CSS);
    const root = document.createElement("div");
    root.className = "ed-wrap";
    root.innerHTML =
      `<div class="ed-sec">` +
      `<div class="ed-sec-title" data-ref="lblSecBasic"></div>` +
      `<div class="ed-field"><label data-ref="lblEntity"></label><div data-ref="baseSelectorSlot"></div></div>` +
      `<div class="ed-grid-2">` +
      `<div class="ed-field"><label data-ref="lblType"></label><select data-cfg="appliance_type">` +
      `<option value="auto" data-ref="optTypeAuto"></option>` +
      `<option value="washer" data-ref="optTypeWasher"></option>` +
      `<option value="dryer" data-ref="optTypeDryer"></option>` +
      `<option value="washer_dryer" data-ref="optTypeWasherDryer"></option>` +
      `</select></div>` +
      `<div class="ed-field"><label data-ref="lblMode"></label><select data-cfg="display_mode">` +
      `<option value="full" data-ref="optModeFull"></option>` +
      `<option value="compact" data-ref="optModeCompact"></option>` +
      `<option value="smart" data-ref="optModeSmart"></option>` +
      `</select></div></div>` +
      `<div class="ed-grid-2">` +
      `<div class="ed-field"><label data-ref="lblLang"></label><select data-cfg="lang">` +
      `<option value="auto" data-ref="optLangAuto"></option>` +
      `<option value="ru">Русский</option><option value="en">English</option><option value="de">Deutsch</option>` +
      `</select></div>` +
      `<div class="ed-field"><label data-ref="lblCustomLocale"></label><input type="text" data-cfg="custom_locale_url" placeholder="/local/nl.json" /></div>` +
      `</div>` +
      `<label class="ed-check-row"><input type="checkbox" data-cfg-bool="show_header" /><span data-ref="lblShowHeader"></span></label>` +
      `<div class="ed-field"><label data-ref="lblName"></label><input type="text" data-cfg="name" /></div>` +
      `<label class="ed-check-row"><input type="checkbox" data-cfg-bool="confirm_controls" /><span data-ref="lblConfirm"></span></label>` +
      `</div>` +
      `<div class="ed-sec">` +
      `<div class="ed-sec-title" data-ref="lblSecDesign"></div>` +
      `<div class="ed-grid-2">` +
      `<div class="ed-field"><label data-ref="lblSurface"></label><select data-cfg="surface_theme">` +
      `<option value="auto" data-ref="optThemeAuto"></option>` +
      `<option value="light" data-ref="optThemeLight"></option>` +
      `<option value="dark" data-ref="optThemeDark"></option>` +
      `<option value="matte" data-ref="optThemeMatte"></option>` +
      `<option value="transparent" data-ref="optThemeTrans"></option>` +
      `</select></div>` +
      `<div class="ed-field"><label data-ref="lblThemeColor"></label><input type="color" data-cfg="theme_color" /></div>` +
      `</div>` +
      `<div class="ed-grid-2">` +
      `<div class="ed-field"><label data-ref="lblCardSize"></label><input type="number" min="35" max="100" step="5" data-cfg-num="card_size" placeholder="100" /></div>` +
      `<div class="ed-field"><label data-ref="lblCardHeight"></label><input type="number" min="160" max="1200" step="10" data-cfg-num="card_height" placeholder="auto" /></div>` +
      `</div>` +
      `<div class="ed-grid-2">` +
      `<div class="ed-field"><label data-ref="lblCardWidth"></label><input type="number" min="35" max="100" step="5" data-cfg-num="card_width" placeholder="100" /></div>` +
      `<div class="ed-field"><label data-ref="lblImage"></label><input type="text" data-cfg="image" placeholder="/local/custom.webp" /></div>` +
      `</div>` +
      `<div class="ed-grid-2">` +
      `<div class="ed-field"><label data-ref="lblIconScale"></label><input type="number" min="0.5" max="2.5" step="0.05" data-cfg-num="icon_scale" placeholder="1.0" /></div>` +
      `<div class="ed-field"><label data-ref="lblTextScale"></label><input type="number" min="0.6" max="2.2" step="0.05" data-cfg-num="text_scale" placeholder="1.0" /></div>` +
      `</div></div>` +
      `<details class="ed-acc"><summary data-ref="lblSecPos"></summary>` +
      `<div class="ed-field"><label data-ref="lblRingSize"></label><input type="number" step="0.5" data-cfg-num="ring_size" placeholder="55" /></div>` +
      `<div class="ed-grid-2" data-ref="coordsGrid"></div>` +
      `<button type="button" class="ed-reset-btn" data-ref="resetPosBtn"></button>` +
      `</details>` +
      `<details class="ed-acc"><summary data-ref="lblSecAdv"></summary>` +
      `<p class="ed-hint" data-ref="lblAdvHint"></p>` +
      `<div class="ed-grid-2" data-ref="overridesGrid"></div>` +
      `</details>`;

    this.shadowRoot.appendChild(root);
    const refs = { root };
    for (const node of root.querySelectorAll("[data-ref]")) {
      refs[node.getAttribute("data-ref")] = node;
    }
    this._els = refs;

    refs.baseSelectorSlot.appendChild(this._createEntitySelector("entity", "sensor"));

    for (const pair of COORD_PAIRS) {
      const field = document.createElement("div");
      field.className = "ed-field";
      const lbl = document.createElement("label");
      const pairWrap = document.createElement("div");
      pairWrap.className = "ed-coord-pair";
      const inX = document.createElement("input");
      inX.type = "number";
      inX.step = "0.5";
      inX.placeholder = String(DEFAULT_COORDS[pair.x]);
      inX.setAttribute("data-cfg-num", pair.x);
      const inY = document.createElement("input");
      inY.type = "number";
      inY.step = "0.5";
      inY.placeholder = String(DEFAULT_COORDS[pair.y]);
      inY.setAttribute("data-cfg-num", pair.y);
      pairWrap.append(inX, inY);
      field.append(lbl, pairWrap);
      refs.coordsGrid.appendChild(field);
      this._coordLabels.push({ el: lbl, labelKey: pair.labelKey });
    }

    for (const spec of OVERRIDE_SPECS) {
      const field = document.createElement("div");
      field.className = "ed-field";
      const lbl = document.createElement("label");
      const sel = this._createEntitySelector(spec.key, spec.domain);
      const autoTag = document.createElement("div");
      autoTag.className = "ed-auto-tag";
      field.append(lbl, sel, autoTag);
      refs.overridesGrid.appendChild(field);
      this._overrideRows.set(spec.key, { field, lbl, sel, autoTag, spec });
    }

    for (const el of root.querySelectorAll("[data-cfg]")) {
      const key = el.getAttribute("data-cfg");
      const evt = el.tagName === "SELECT" || el.type === "color" ? "input" : "change";
      el.addEventListener(evt, () => this._updateKey(key, el.value));
      if (el.tagName === "INPUT" && el.type === "text") {
        el.addEventListener("input", () => this._updateKey(key, el.value));
      }
    }

    for (const el of root.querySelectorAll("[data-cfg-bool]")) {
      const key = el.getAttribute("data-cfg-bool");
      el.addEventListener("change", () => this._updateKey(key, Boolean(el.checked)));
    }

    for (const el of root.querySelectorAll("[data-cfg-num]")) {
      const key = el.getAttribute("data-cfg-num");
      const commitNum = () => {
        const raw = el.value.trim();
        if (!raw) {
          this._updateKey(key, "");
          return;
        }
        const parsed = Number(raw);
        if (Number.isFinite(parsed)) this._updateKey(key, parsed);
      };
      el.addEventListener("change", commitNum);
      el.addEventListener("input", commitNum);
    }

    refs.resetPosBtn.addEventListener("click", () => {
      this._emitConfig((cfg) => {
        for (const k of Object.keys(DEFAULT_COORDS)) delete cfg[k];
      });
      this._syncEditorDom();
    });
  }

  _syncEditorDom() {
    const e = this._els;
    if (!e || !this._hass) return;
    const lang = resolveLang("auto", this._hass.language);
    const c = this._config || {};

    setNodeText(e.lblSecBasic, tr(lang, "editor.sec_basic"));
    setNodeText(e.lblEntity, tr(lang, "editor.entity"));
    setNodeText(e.lblType, tr(lang, "editor.appliance_type"));
    setNodeText(e.optTypeAuto, tr(lang, "editor.type_auto"));
    setNodeText(e.optTypeWasher, tr(lang, "editor.type_washer"));
    setNodeText(e.optTypeDryer, tr(lang, "editor.type_dryer"));
    setNodeText(e.optTypeWasherDryer, tr(lang, "editor.type_washer_dryer"));
    setNodeText(e.lblMode, tr(lang, "editor.display_mode"));
    setNodeText(e.optModeFull, tr(lang, "editor.mode_full"));
    setNodeText(e.optModeCompact, tr(lang, "editor.mode_compact"));
    setNodeText(e.optModeSmart, tr(lang, "editor.mode_smart"));
    setNodeText(e.lblLang, tr(lang, "editor.lang"));
    setNodeText(e.optLangAuto, tr(lang, "editor.lang_auto"));
    setNodeText(e.lblCustomLocale, tr(lang, "editor.custom_locale_url"));
    setNodeText(e.lblShowHeader, tr(lang, "editor.show_header"));
    setNodeText(e.lblName, tr(lang, "editor.name"));
    setNodeText(e.lblConfirm, tr(lang, "editor.confirm_controls"));

    setNodeText(e.lblSecDesign, tr(lang, "editor.sec_design"));
    setNodeText(e.lblSurface, tr(lang, "editor.surface_theme"));
    setNodeText(e.optThemeAuto, tr(lang, "editor.theme_auto"));
    setNodeText(e.optThemeLight, tr(lang, "editor.theme_light"));
    setNodeText(e.optThemeDark, tr(lang, "editor.theme_dark"));
    setNodeText(e.optThemeMatte, tr(lang, "editor.theme_matte"));
    setNodeText(e.optThemeTrans, tr(lang, "editor.theme_transparent"));
    setNodeText(e.lblCardSize, tr(lang, "editor.card_size"));
    setNodeText(e.lblCardHeight, tr(lang, "editor.card_height"));
    setNodeText(e.lblCardWidth, tr(lang, "editor.card_width"));
    setNodeText(e.lblThemeColor, tr(lang, "editor.theme_color"));
    setNodeText(e.lblIconScale, tr(lang, "editor.icon_scale"));
    setNodeText(e.lblTextScale, tr(lang, "editor.text_scale"));
    setNodeText(e.lblImage, tr(lang, "editor.image"));

    setNodeText(e.lblSecPos, tr(lang, "editor.sec_pos"));
    setNodeText(e.lblRingSize, tr(lang, "editor.ring_size"));
    setNodeText(e.resetPosBtn, tr(lang, "editor.reset_pos"));
    setNodeText(e.lblSecAdv, tr(lang, "editor.sec_adv"));
    setNodeText(e.lblAdvHint, tr(lang, "editor.adv_hint"));

    for (const item of this._coordLabels) {
      setNodeText(item.el, tr(lang, item.labelKey));
    }

    const activeEl = this.shadowRoot?.activeElement;
    const setInputSafe = (el, val) => {
      if (!el || el === activeEl) return;
      const str = val === undefined || val === null ? "" : String(val);
      if (el.value !== str) el.value = str;
    };

    const defaults = {
      appliance_type: c.appliance_type || "auto",
      display_mode: c.display_mode || "full",
      lang: c.lang || "auto",
      custom_locale_url: c.custom_locale_url || "",
      name: typeof c.name === "string" ? c.name : "",
      surface_theme: c.surface_theme || "auto",
      theme_color: c.theme_color || "#ff8c00",
      image: c.image && !LEGACY_RAW_IMAGES.has(String(c.image).trim()) ? c.image : ""
    };

    for (const el of e.root.querySelectorAll("[data-cfg]")) {
      const k = el.getAttribute("data-cfg");
      setInputSafe(el, defaults[k] ?? c[k] ?? "");
    }
    for (const el of e.root.querySelectorAll("[data-cfg-bool]")) {
      const k = el.getAttribute("data-cfg-bool");
      el.checked = Boolean(c[k]);
    }
    for (const el of e.root.querySelectorAll("[data-cfg-num]")) {
      const k = el.getAttribute("data-cfg-num");
      setInputSafe(el, c[k] ?? "");
    }

    const baseSel = this._selectors.get("entity");
    if (baseSel) baseSel.value = c.entity || "";

    const effectiveType = detectApplianceType(this._hass, c.entity, c.appliance_type);
    const autoResolved = resolveApplianceEntities(this._hass, { entity: c.entity || "" });

    for (const [cfgKey, row] of this._overrideRows.entries()) {
      const { field, lbl, sel, autoTag, spec } = row;
      setNodeText(lbl, tr(lang, spec.labelKey));
      field.hidden =
        (spec.group === "washer" && effectiveType === "dryer") ||
        (spec.group === "dryer" && effectiveType === "washer");
      sel.value = c[cfgKey] || "";
      const autoId = autoResolved[spec.role] || "";
      const existsInHass = Boolean(autoId && (this._hass.states?.[autoId] || this._hass.entities?.[autoId]));
      setNodeText(autoTag, existsInHass ? tr(lang, "editor.auto_found", [autoId]) : "");
      autoTag.hidden = !existsInHass || Boolean(c[cfgKey]);
    }
  }
}

if (!customElements.get("miele-appliance-card-editor")) {
  customElements.define("miele-appliance-card-editor", MieleApplianceCardEditor);
}
if (!customElements.get("miele-appliance-card")) {
  customElements.define("miele-appliance-card", MieleApplianceCard);
}

const navLang = resolveLang("auto", typeof navigator !== "undefined" ? navigator.language : "en");
window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c && c.type === "miele-appliance-card")) {
  window.customCards.push({
    type: "miele-appliance-card",
    name: tr(navLang, "ui.card_name"),
    description: tr(navLang, "ui.card_description"),
    preview: true,
    documentationURL: REPO_DOC_URL,
    getEntitySuggestion: (hass, entityId) => {
      if (!isMieleApplianceStatusEntity(hass, entityId)) return null;
      return {
        config: {
          type: "custom:miele-appliance-card",
          entity: entityId,
          appliance_type: detectApplianceType(hass, entityId, "auto")
        }
      };
    }
  });
}
