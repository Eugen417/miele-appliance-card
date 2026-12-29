# 🧺 Miele Appliance Card `v2.1.1`

<!-- ha-marketplace:exclude-start -->
<p align="left">
  <a href="https://www.home-assistant.io/integrations/marketplace/"><img src="badges/hacs.svg" alt="MARKETPLACE / HACS: CUSTOM" height="28"></a>
  <a href="https://github.com/Eugen417/miele-appliance-card/releases"><img src="badges/release.svg" alt="RELEASE: V2.1.1" height="28"></a>
  <a href="https://www.home-assistant.io/"><img src="badges/home_assistant.svg" alt="HOME ASSISTANT: 2026.9+" height="28"></a>
  <a href="https://www.home-assistant.io/integrations/miele/"><img src="badges/miele.svg" alt="MIELE: CORE & CUSTOM" height="28"></a>
  <a href="https://github.com/Eugen417/miele-appliance-card/releases"><img src="https://img.shields.io/github/downloads/Eugen417/miele-appliance-card/total?style=for-the-badge&label=DOWNLOADS&color=2EA44F" alt="Downloads" height="28"></a>
  <a href="LICENSE"><img src="badges/license.svg" alt="LICENSE: MIT" height="28"></a>
</p>
<!-- ha-marketplace:exclude-end -->

[🇷🇺 Русский](#-русский) | [🇬🇧 English](#-english) | [🇩🇪 Deutsch](#-deutsch)

---

### 📸 Галерея / Gallery

<p align="center">
  <img src="https://github.com/user-attachments/assets/29341433-ca36-4ca4-9977-08c9b2eead91" alt="Miele T1 Dryer Active" width="300" />
  &nbsp;&nbsp;&nbsp;&nbsp;
  <img src="https://github.com/user-attachments/assets/cc5950b1-ae12-4361-9c6a-acf60bd06a51" alt="Miele Filter Alert" width="300" />
</p>
<p align="center">
  <img src="https://github.com/user-attachments/assets/94deb7b8-79f9-4da6-873d-b5f7e0752e4e" alt="Miele Card Visual Editor" width="620" />
</p>

---

## 🇷🇺 Русский

Интерактивная карточка для стиральных, сушильных и комбинированных стирально-сушильных машин **Miele (серии W1 / T1 / WT1)** в **Home Assistant 2026.9+** с полным визуальным редактором настроек.

Поддерживает как официальную встроенную интеграцию **[Miele](https://www.home-assistant.io/integrations/miele/)** из ядра Home Assistant, так и кастомную интеграцию `miele` — все датчики, уровни TwinDos и кнопки запуска/остановки привязываются к выбранному прибору автоматически, независимо от языка интерфейса.

### ✨ Ключевые возможности `v2.0`
* **3 режима отображения и гибкое изменение размера всей карточки:**
  * **Фото-корпус (`full`, по умолчанию):** реалистичный фасад машины с кольцом прогресса вокруг люка, свободный ресайз в «Секциях» (`2–12` колонок, `2+` строк), независимые настройки ширины/высоты всей карточки и размера изображения с автоматической подгонкой всех значков и шрифтов под реальный размер корпуса.
  * **Компактная плитка (`compact`):** однострочная панель с мини-кольцом прогресса, текущей фазой, таймером и кнопками управления.
  * **Умный режим (`smart`):** компактная строка, пока машина выключена, и автоматическое раскрытие полного корпуса при запуске стирки/сушки или уведомлении фильтра.
* **Автоматическое определение прибора и датчиков:** выберите один базовый сенсор статуса — карточка сама определит тип машины и подтянет кнопки Старт / Стоп / Пауза / Питание, уровни TwinDos, расход воды и энергии.
* **Встроенные локальные изображения (без `/local/miele/`):** оптимизированные изображения корпусов входят в пакет карточки (со встроенным офлайн-силуэтом). Создавать папку `/config/www/miele/` вручную не нужно.
* **Защита от случайных нажатий:** опция двухшагового подтверждения для кнопок **Питание** и **Стоп** во время работы программы.
* **Мультиязычность и свои переводы:** встроенные словари `RU`, `EN`, `DE` + подключение своего файла `/local/<lang>.json`.

<!-- ha-marketplace:exclude-start -->
### 🚀 Установка через Маркетплейс Home Assistant

[![Open your Home Assistant instance and open a repository in the Marketplace.](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=Eugen417&repository=miele-appliance-card&category=plugin)

1. Откройте **Настройки → Маркетплейс** (*Settings → Marketplace*).
2. Если репозиторий ещё не добавлен: нажмите **⋮** → **Пользовательские репозитории**, укажите `https://github.com/Eugen417/miele-appliance-card` (категория **Панель управления / Dashboard**) и нажмите **Добавить**.
3. Найдите **Miele Appliance Card**, откройте карточку и нажмите **Установить**.
4. На панели управления нажмите **Изменить** → **Добавить карточку** → выберите **Техника Miele**.

### 👻 Обновление с `v1.x` и устранение предупреждения Spook (`/local/miele/`)
После обновления на `v2.0+` очистите поле **«Своя картинка корпуса»** в настройках карточки (оставьте пустым), перенесите резервные `.yaml`-файлы за пределы публичной `/config/www/` и **удалите папку `/config/www/miele/`** — предупреждение Spook исчезнет автоматически.
<!-- ha-marketplace:exclude-end -->

---

## 🇬🇧 English

Interactive dashboard card for **Miele W1 / T1 / WT1** washing machines, tumble dryers, and washer-dryer combos in **Home Assistant 2026.9+** with a full visual configuration editor.

Works out of the box with both the official core **[Miele](https://www.home-assistant.io/integrations/miele/)** integration and the custom `miele` integration — all sensors, TwinDos levels, and Start / Stop / Pause / Power controls are matched to the selected device automatically regardless of your interface language.

### ✨ Highlights in `v2.0`
* **3 Display Modes & Full Card/Image Resizing (`2–12` columns, `2+` rows):**
  * **Photo Body (`full`, default):** realistic appliance facade with independent card width/height and image scale controls, plus automatic proportional scaling of all icons and labels to the rendered image size.
  * **Compact Tile (`compact`):** clean single-row tile with mini progress ring, active phase, remaining timer, and action buttons.
  * **Smart Mode (`smart`):** compact single row while idle, automatically expanding to the full appliance view when a cycle starts or a filter/fault alert triggers.
* **Bundled Offline Assets (No `/local/miele/` folder needed):** optimized appliance images ship inside the Marketplace package (with a built-in vector silhouette fallback).
* **Accidental Tap Protection:** optional two-tap confirmation for **Power** and **Stop** while a program is running.
* **Multilingual & Custom Translations:** built-in `EN`, `RU`, `DE` packs plus 1-minute custom `/local/<lang>.json` support based on [`locales/en.json`](locales/en.json).

<!-- ha-marketplace:exclude-start -->
### 🚀 Installation via Home Assistant Marketplace

[![Open your Home Assistant instance and open a repository in the Marketplace.](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=Eugen417&repository=miele-appliance-card&category=plugin)

1. Open **Settings → Marketplace**.
2. If not yet listed: open the **⋮** menu → **Custom repositories**, paste `https://github.com/Eugen417/miele-appliance-card` (category **Dashboard**), and click **Add**.
3. Search for **Miele Appliance Card**, open it, and click **Install**.
4. Open your dashboard → **Edit** → **Add Card** → select **Miele Appliance**.

### 👻 Upgrading from `v1.x` & Clearing Spook `/local/miele/` Warnings
Clear the **Custom Body Image URL** field in card settings (leave it empty to use the bundled package image), move any backup `.yaml` files out of `/config/www/`, and delete the `/config/www/miele/` folder — Spook will clear the warning automatically.
<!-- ha-marketplace:exclude-end -->

---

## 🇩🇪 Deutsch

Interaktive Dashboard-Karte für **Miele W1 / T1** Waschmaschinen und Trockner ab **Home Assistant 2026.9+** mit vollständigem visuellen Editor.

Unterstützt sowohl die offizielle **[Miele](https://www.home-assistant.io/integrations/miele/)**-Kernintegration als auch die benutzerdefinierte `miele`-Integration — Sensoren, TwinDos-Füllstände sowie Start-, Stopp-, Pause- und Ein/Aus-Tasten werden automatisch zugeordnet.

### ✨ Funktionen in `v2.0`
* **3 Anzeigemodi & freie Größenänderung in HA-Abschnitten (`3–12` Spalten):**
  * **Miele Gehäuse (`full`, Standard):** realistische Geräteansicht mit Fortschrittsring um das Bullauge und einstellbarer Gehäusebreite (`35–100 %`).
  * **Kompakte Kachel (`compact`):** einzeilige Übersicht mit Mini-Fortschrittsring, Programmphase, Restzeit und Steuertasten.
  * **Smart-Modus (`smart`):** kompakt im ausgeschalteten Zustand, klappt im Betrieb oder bei einer Filter-/Störungsmeldung automatisch auf.
* **Integrierte Offline-Bilder (kein `/local/miele/`-Ordner nötig):** optimierte Gerätebilder sind direkt im Paket enthalten.
* **Schutz vor Fehleingaben:** optionale Bestätigung für **Ein/Aus** und **Stopp** während eines laufenden Programms.
* **Mehrsprachig:** integrierte Sprachpakete für `DE`, `EN`, `RU` sowie eigene Sprachdateien über `/local/<lang>.json`.

<!-- ha-marketplace:exclude-start -->
### 🚀 Installation über den Home Assistant Marketplace

[![Open your Home Assistant instance and open a repository in the Marketplace.](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=Eugen417&repository=miele-appliance-card&category=plugin)

1. Öffnen Sie **Einstellungen → Marketplace**.
2. Falls noch nicht hinzugefügt: Menü **⋮** → **Benutzerdefinierte Repositories**, `https://github.com/Eugen417/miele-appliance-card` (Kategorie **Dashboard**) eintragen und **Hinzufügen** wählen.
3. Suchen Sie nach **Miele Appliance Card**, öffnen Sie den Eintrag und klicken Sie auf **Installieren**.
4. Im Dashboard auf **Bearbeiten** → **Karte hinzufügen** → **Miele Gerät** auswählen.

### 👻 Upgrade von `v1.x` & Spook-Warnung `/local/miele/` beheben
Leeren Sie in den Karteneinstellungen das Feld **Eigenes Gehäusebild**, verschieben Sie eventuelle `.yaml`-Sicherungen aus `/config/www/` heraus und löschen Sie den Ordner `/config/www/miele/`.
<!-- ha-marketplace:exclude-end -->

---

<div align="center">
  Developed by <a href="https://github.com/Eugen417">Eugen417</a>
</div>
