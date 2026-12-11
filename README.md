<p align="center"><a href="https://jaque66.github.io/aurora-demo/"><img src="screenshots/aurora-manager-banner.svg" alt="Aurora Manager – dashboardy Home Assistant bez YAML-a / Home Assistant dashboards without YAML" width="100%"></a></p>

<p align="center">
<img src="https://img.shields.io/badge/status-archived-lightgrey" alt="status"> <img src="https://img.shields.io/badge/Home%20Assistant-add--on-41BDF5" alt="Home Assistant add-on"> <img src="https://img.shields.io/badge/dynamic/yaml?url=https%3A%2F%2Fraw.githubusercontent.com%2Fjaque66%2Fdashboard-aurora-manager%2Fmain%2Faurora_manager%2Fconfig.yaml&query=%24.version&label=version&color=0078b8" alt="version"> <img src="https://img.shields.io/badge/no%20YAML-drag%20%26%20drop-7ef0c4" alt="no YAML">
</p>

> [!IMPORTANT]
> **Projekt zakończony (archiwum).** Wersja **4.0.2** jest ostatnią wersją Aurora Managera – działa i można jej dalej używać, ale nie będzie już rozwijana. Następcą będzie **Aurora One**: jeden kafelkowy dashboard, w którym Pulse i Studio są motywami (w przygotowaniu).
>
> **Project finished (archived).** Version **4.0.2** is the last release of Aurora Manager – it works and can still be used, but it will no longer be developed. Its successor will be **Aurora One**: a single tile-based dashboard where Pulse and Studio are themes (in preparation).

<p align="center"><b>▶ Demo online / Live demo: <a href="https://jaque66.github.io/aurora-demo/">jaque66.github.io/aurora-demo</a></b> · 🇵🇱 <a href="#polski">Polski</a> · 🇬🇧 <a href="#english">English</a> · <a href="aurora_manager/CHANGELOG.md">Changelog</a></p>

[![Aurora Studio – ekran główny na tablecie (motyw ciemny) / home screen on a tablet (dark theme)](screenshots/aurora-studio-dark.jpg)](https://jaque66.github.io/aurora-demo/)

<sub>Aurora Studio – ekran główny na tablecie, motyw ciemny (dane z demo „Duży dom”) · home screen on a tablet, dark theme (demo “Big house” data)</sub>

<table>
<tr>
<td width="40%"><img src="screenshots/aurora-studio-light.jpg" alt="Studio – jasny"><br><sub><b>Studio – motyw jasny</b> · light theme</sub></td>
<td width="40%"><img src="screenshots/aurora-studio-editor.jpg" alt="Edytor kafelków"><br><sub><b>Edytor kafelków</b>: przeciąganie, 8 uchwytów rozmiaru · tile editor</sub></td>
<td width="20%" rowspan="2" valign="top"><img src="screenshots/aurora-studio-phone.jpg" alt="Telefon"><br><sub><b>Telefon</b> · Phone</sub></td>
</tr>
<tr>
<td><img src="screenshots/aurora-studio-player.jpg" alt="Odtwarzacz"><br><sub><b>Odtwarzacz w oknie</b>: okładka, co gra, głośność · player popup</sub></td>
<td><img src="screenshots/aurora-pulse-standard.jpg" alt="Aurora Pulse"><br><sub><b>Aurora Pulse</b> – drugi styl dashboardu · the second dashboard style</sub></td>
</tr>
</table>

<details>
<summary><b>Więcej zrzutów / More screenshots</b> – Manager, Pulse, widoki (dane z demo · demo data)</summary>
<br>
<table>
<tr>
<td width="25%"><img src="screenshots/manager-catalog.jpg" alt="Katalog kafelków"><br><sub><b>Katalog kafelków</b> w Managerze · tile catalogue</sub></td>
<td width="25%"><img src="screenshots/manager-tile-style.jpg" alt="Styl kafelka"><br><sub><b>Zakładki kafelka</b>: Treść / Styl / Akcje / Widoczność · tile tabs</sub></td>
<td width="50%"><img src="screenshots/aurora-pulse-glass.jpg" alt="Pulse Glass"><br><sub><b>Aurora Pulse – motyw Glass</b> · Glass theme</sub></td>
</tr>
<tr>
<td colspan="2"><img src="screenshots/aurora-room-view.jpg" alt="Widok pokoju"><br><sub><b>Widok pokoju</b>: termostat, urządzenia, zasłony · Room view</sub></td>
<td><img src="screenshots/aurora-energy-view.jpg" alt="Energia"><br><sub><b>Energia</b>: przepływ PV / sieć / bateria · Energy flow</sub></td>
</tr>
</table>
</details>

---

## Polski

### Do czego służy
**Aurora Manager** to dodatek do Home Assistant OS, w którym **budujesz piękne dashboardy bez pisania YAML-a**. Wybierasz pomieszczenia i encje, przeciągasz kafelki po siatce, zmieniasz ich rozmiar i ustawienia, a podgląd na żywo od razu pokazuje efekt na tablecie, komputerze i telefonie. Manager tworzy dashboard w Home Assistant i sam instaluje potrzebne karty.

Do wyboru są dwa style:
- **Aurora Studio** – jasne lub ciemne karty z akcentem kolorystycznym, boczny pasek, baner z „żywym domkiem”, zegarem i pogodą, **ekran złożony z kafelków**, które układasz dowolnie.
- **Aurora Pulse** – klasyczny układ z pierścieniem „Puls domu”, żywym niebem zależnym od pogody, dockiem i motywami (Matrix, Jarvis, Vice City, pory roku…).

### Aurora Studio i edytor kafelków (nowość w 4.0)
- **Kafelki zamiast YAML-a** – ponad 30 gotowych kafelków w katalogu z kategoriami i wyszukiwarką: Baner, Zegar, Pogoda, Stan domu, Alarmy, Tekst, Pokój, Światła, Zasłony i bramy, Termostat, Odkurzacz, Powietrze, Energia, Domownicy, Encja, Przycisk, Suwak, Alarm (z klawiaturą kodu), Minutniki, Media, Kamera, Powiadomienia, Kalendarz, Lista zadań, Wskaźnik, Wykres, Szkoła, Paliwa, Aurora Guard.
- **Swobodny układ** – przeciągasz kafelek nad innymi (zamiana miejsc albo najbliższe wolne miejsce), rozmiar zmieniasz z każdej krawędzi i rogu; zawartość skaluje się do rozmiaru kafelka. Osobny układ dla tabletu, komputera i telefonu, z **kopiowaniem układu** między nimi.
- **Zakładki kafelka**: *Treść* (encje, własne nazwy i ikony z wyborem spośród 7000+ ikon MDI, kolejność przeciąganiem, zmiana typu, duplikowanie, kopiowanie na inne urządzenie), *Styl* (tło, ramka, cień, zaokrąglenie, rozmiar treści), *Akcje* (dotknięcie i przytrzymanie: przełącz, szczegóły, otwórz widok, wywołaj usługę), *Widoczność* (warunek stanu encji, wybrani użytkownicy).
- **Własne widoki i pokoje z kafelków** – nowe widoki z ikoną w pasku bocznym oraz widok każdego pokoju, wypełniony na start jego kafelkami.
- **Okna szczegółów** – dotknięcie kafelka otwiera okno Aurory: sterowanie zależne od typu encji, wykres 24 h, atrybuty; kafelek Media otwiera **odtwarzacz** z okładką, postępem, głośnością i wyborem źródła.
- **Wygaszacz z kafelków** z animacją pogody w tle, **dock i pasek boczny** z kolejnością ikon ustawianą przeciąganiem, motyw jasny / ciemny / automatyczny i 7 akcentów kolorystycznych.
- Edycja wyłącznie w Managerze (tylko administrator); zapis trafia do Home Assistant i wszystkie otwarte ekrany odświeżają się od razu.

### Kreator dashboardu
1. **Start** – nazwa, **styl (Pulse / Studio)**, obszary Home Assistanta i motyw.
2. **Pokoje** – nazwa, ikona, kolor, czujniki (temperatura, wilgotność, obecność, jasność) i urządzenia z własnymi etykietami.
3. **Dom** – pogoda, powietrze, drzwi, gaz/dym, zalanie, alarm, kalendarze, światła, radio, baterie.
4. **Moduły opcjonalne** – Radio, Program TV, Zadania, Formuła 1, Termostaty, Przepływ energii, Aurora Guard (każdy z opisem wymagań i informacją, czy Manager je wykrył).
5. **Ekran główny**, 6. **Dock i menu**, 7. **Zapis** – dashboard `/aurora-…` z widokami **Dom** i **Wygaszacz**, który zawsze możesz otworzyć ponownie.

### Pozostałe możliwości
- **Aurora Guard** – kreator urządzeń dzieci (blokady, limity, harmonogramy, prośby o czas z powiadomieniem, lokalizacja) dla aplikacji Android [Aurora Guard](https://github.com/jaque66/aurora-guard).
- **Kopie zapasowe** dashboardów, zasobów kart i motywów w `/config/aurora_backups` (codziennie ok. 3:30), z przywracaniem.
- **Przejmowanie** istniejących dashboardów Aurora i wersji z kreatora 2.x.

### Instalacja
1. Home Assistant → Ustawienia → Dodatki → Sklep → ⋮ → **Repozytoria** → `https://github.com/jaque66/dashboard-aurora-manager`
2. Zainstaluj **Aurora Manager**, uruchom i włącz „Pokaż w pasku bocznym”.
3. Kliknij **+ Nowy dashboard**, wybierz styl **Studio** lub **Pulse** i przejdź przez kreator; układ kafelków ustawisz w zakładce **Układ**.

### Wymagania
- Home Assistant OS / Supervised (dodatek korzysta z API Supervisora).
- Niektóre kafelki i widoki wymagają integracji: szkoła (Vulcan), Formuła 1 (F1 Sensor), Radio (ha-radio-pl), Program TV (ha-tv-guide), zadania (listy `todo`).
- Studio działa na tabletach, komputerach i telefonach (osobny układ telefonu z dockiem).

---

## English

### What it is
**Aurora Manager** is a Home Assistant OS add-on where you **build beautiful dashboards without writing YAML**. Pick rooms and entities, drag tiles around a grid, resize and configure them, and the live preview shows the result on tablet, desktop and phone straight away. The Manager creates the dashboard in Home Assistant and installs the required cards for you.

Two styles to choose from:
- **Aurora Studio** – light or dark cards with an accent colour, a sidebar, a banner with a “living house”, clock and weather, and a **home screen built from tiles** you arrange freely.
- **Aurora Pulse** – the classic layout with the “Home pulse” ring, a living sky that follows the weather, a dock and themes (Matrix, Jarvis, Vice City, seasons…).

### Aurora Studio and the tile editor (new in 4.0)
- **Tiles instead of YAML** – 30+ ready-made tiles in a catalogue with categories and search: Banner, Clock, Weather, House status, Alerts, Text, Room, Lights, Covers and gates, Thermostat, Vacuum, Air, Energy, People, Entity, Button, Slider, Alarm (with code keypad), Timers, Media, Camera, Notifications, Calendar, To-do list, Gauge, Graph, School, Fuel, Aurora Guard.
- **Free layout** – drag a tile over others (swap places or nearest free spot), resize from every edge and corner; content scales with the tile. Separate layouts for tablet, desktop and phone, with **layout copy** between them.
- **Tile tabs**: *Content* (entities, custom names and icons from 7000+ MDI icons, drag-to-reorder, change type, duplicate, copy to another device), *Style* (background, border, shadow, corner radius, content size), *Actions* (tap and hold: toggle, more-info, open a view, call a service), *Visibility* (entity state condition, selected users).
- **Custom views and rooms from tiles** – new views with an icon in the sidebar and a view for every room, pre-filled with its tiles.
- **Detail popups** – tapping a tile opens Aurora’s own popup: controls by entity type, a 24 h graph, attributes; the Media tile opens a **player** with artwork, progress, volume and source picker.
- **Screensaver built from tiles** with an animated weather background, **dock and sidebar** with drag-to-reorder icons, light / dark / automatic theme and 7 accent colours.
- Editing happens only in the Manager (admins only); the layout is stored in Home Assistant and every open screen updates immediately.

### Dashboard wizard
1. **Start** – name, **style (Pulse / Studio)**, Home Assistant areas and theme.
2. **Rooms** – name, icon, colour, sensors (temperature, humidity, presence, illuminance) and devices with custom labels.
3. **Home** – weather, air, door, gas/smoke, flood, alarm, calendars, lights, radio, batteries.
4. **Optional modules** – Radio, TV guide, Tasks, Formula 1, Thermostats, Energy flow, Aurora Guard (each with its requirements and whether the Manager detected them).
5. **Home screen**, 6. **Dock & menu**, 7. **Save** – a `/aurora-…` dashboard with the **Home** and **Screensaver** views that you can reopen any time.

### More
- **Aurora Guard** – a wizard for children’s devices (locks, limits, schedules, time requests with notifications, location) for the Android app [Aurora Guard](https://github.com/jaque66/aurora-guard).
- **Backups** of dashboards, card resources and themes in `/config/aurora_backups` (daily at about 03:30), with restore.
- **Adopting** existing Aurora dashboards and those from the 2.x wizard.

### Installation
1. Home Assistant → Settings → Add-ons → Store → ⋮ → **Repositories** → `https://github.com/jaque66/dashboard-aurora-manager`
2. Install **Aurora Manager**, start it and enable “Show in sidebar”.
3. Click **+ New dashboard**, choose the **Studio** or **Pulse** style and go through the wizard; lay out the tiles in the **Layout** tab.

### Requirements
- Home Assistant OS / Supervised (the add-on uses the Supervisor API).
- Some tiles and views need integrations: school (Vulcan), Formula 1 (F1 Sensor), Radio (ha-radio-pl), TV guide (ha-tv-guide), tasks (`todo` lists).
- Studio works on tablets, desktops and phones (a separate phone layout with a dock).
