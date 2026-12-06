# Aurora Manager – dodatek do Home Assistant OS / Home Assistant add-on

![status](https://img.shields.io/badge/status-stable-brightgreen) ![Home Assistant](https://img.shields.io/badge/Home%20Assistant-add--on-41BDF5) ![version](https://img.shields.io/badge/dynamic/yaml?url=https%3A%2F%2Fraw.githubusercontent.com%2Fjaque66%2Fdashboard-aurora-manager%2Fmain%2Faurora_manager%2Fconfig.yaml&query=%24.version&label=version&color=0078b8)

**▶ Demo online / Live demo: https://jaque66.github.io/aurora-demo/**

[![Aurora Pulse – ekran główny (tablet, motyw standardowy) / main screen (tablet, standard theme)](screenshots/aurora-pulse-standard.jpg)](https://jaque66.github.io/aurora-demo/)

<sub>Aurora Pulse – ekran główny na tablecie, motyw standardowy (dane z demo „Duży dom”) · main screen on a tablet, standard theme (demo “Big house” data)</sub>

<details>
<summary><b>Galeria / Gallery</b> – więcej zrzutów (dane z demo) · more screenshots (demo data)</summary>
<br>

<table>
<tr>
<td width="40%"><img src="screenshots/aurora-kafelki.jpg" alt="Układ Kafelki"><br><sub><b>Układ Kafelki</b> (tablet) · Tiles layout</sub></td>
<td width="40%"><img src="screenshots/aurora-pulse-glass.jpg" alt="Motyw Glass"><br><sub><b>Motyw Glass</b> (tablet) · Glass theme</sub></td>
<td width="20%" rowspan="2" valign="top"><img src="screenshots/aurora-pulse-phone.jpg" alt="Telefon"><br><sub><b>Telefon</b> · Phone</sub></td>
</tr>
<tr>
<td><img src="screenshots/aurora-room-view.jpg" alt="Widok pokoju"><br><sub><b>Widok pokoju</b>: termostat, urządzenia, zasłony · Room view</sub></td>
<td><img src="screenshots/aurora-energy-view.jpg" alt="Energia"><br><sub><b>Energia</b>: przepływ PV / sieć / bateria · Energy flow</sub></td>
</tr>
</table>

</details>

🇵🇱 [Polski](#polski) · 🇬🇧 [English](#english) · [Changelog](aurora_manager/CHANGELOG.md)

---

## Polski

### Do czego służy
**Aurora Manager** to dodatek do Home Assistant OS, który pozwala **zbudować własny dashboard Aurora Pulse bez pisania YAML-a i bez ręcznej edycji układu**. Wybierasz pomieszczenia i encje, decydujesz, co ma być na ekranie głównym, w dolnym docku i w menu „Więcej”, wskazujesz motyw – a Manager tworzy gotowy dashboard w Home Assistant i dba o instalację potrzebnych kart.

**Aurora Pulse** to nowoczesny dashboard dla telefonu i tabletu: żywe niebo zależne od pogody i pory dnia, „Puls domu” (pierścień z alarmami i ostrzeżeniami), kafelki pokoi, światła, szkoła (Vulcan), kalendarz z dodawaniem i usuwaniem wydarzeń (także cyklicznych), pogoda, klimat, powietrze, multimedia, radio, program TV, zadania dzieci z blokadą urządzeń, Formuła 1, asystent głosowy oraz wygaszacz ekranu.

### Możliwości konfiguratora (7 kroków)
1. **Start** – nazwa dashboardu, wybór obszarów Home Assistanta (pomieszczeń), **motyw** i (dla motywu Standardowego) kolorystyka.
2. **Pokoje** – dla każdego pomieszczenia: nazwa, ikona, kolor kafelka, czujniki (temperatura, wilgotność, obecność/ruch, natężenie światła) oraz **urządzenia** (światła, gniazdka, odtwarzacze, wentylatory, rolety) z własnymi etykietami. Pokoje można przestawiać, usuwać i dodawać z kolejnych obszarów.
3. **Dom** – encje wspólne: pogoda i czujniki zewnętrzne, PM2.5 i oczyszczacz powietrza, drzwi wejściowe, gaz/dym, zalanie, alarm (opcjonalnie), kalendarze wydarzeń, **światła** na ekranie głównym i „Zgaś światła”, odtwarzacze Radia, baterie.
4. **Moduły opcjonalne** – dashboard podstawowy działa bez dodatkowych integracji. Moduły **Radio**, **Program TV**, **Zadania**, **Formuła 1**, **Termostaty**, **Przepływ energii** i **Aurora Guard** włączasz tylko wtedy, gdy masz to, czego wymagają (przy każdym w kreatorze jest notatka z wymaganiami i informacja, czy Manager to wykrył): Radio – integracja „Radio RMF ON i ZET” (github.com/jaque66/ha-radio-pl, karta wbudowana); Program TV – integracja „TV guide” (github.com/dariuszpaluch/ha-tv-guide, karta wbudowana) i plik `www/jarvis/tv-guide-config.json`; Zadania – listy `todo.zadania_<dziecko>` (Local To-do); Formuła 1 – integracja F1 Sensor; **Aurora Guard – aplikacja Android Aurora Guard na telefonie dziecka** (github.com/jaque66/aurora-guard) oraz helpery, szablony i listy todo z katalogu `homeassistant/` tamtego repozytorium.
5. **Ekran główny** – które bloki są widoczne (zegar, pogoda, puls domu, „Teraz”, szkoła, pokoje, światła) i w jakiej kolejności; podgląd kolejności na telefonie. Na tablecie siatka układa się automatycznie.
6. **Dock i menu** – do 3 skrótów w dolnym docku telefonu (obok stałych „Dom” i „Więcej”), osobna lista skrótów na pasku bocznym tabletu oraz **zawartość i kolejność menu „Więcej”**. Widoki wyłączonych modułów lub bez wymaganej integracji (np. Vulcan) są wyszarzone z podaniem powodu.
7. **Zapis** – utworzenie lub aktualizacja dashboardu (adres `/aurora-…`) z widokami **Dom** i **Wygaszacz**. Można go potem w każdej chwili otworzyć ponownie w konfiguratorze i poprawić.

### Swobodny układ ekranu głównego (4.0)
Bloki ekranu głównego (zegar, pogoda, szkoła, Teraz, puls domu, światła, pokoje) przeciągasz po siatce 24 kolumn i zmieniasz im rozmiar narożnikiem, z przyciąganiem do siatki, ukrywaniem bloków i cofaniem. Osobny układ dla tabletu, komputera i telefonu (na telefonie kolejność i widoczność). Edytujesz w samym dashboardzie (Ustawienia → *Edytuj układ ekranu głównego*, na komputerze klawisz **E**; tylko administrator) albo w Managerze (przycisk **Układ**). Układ zapisuje się w Home Assistant i wszystkie otwarte ekrany przestawiają się od razu.

### Motywy
Standardowy (18 zestawów kolorystycznych), Auto (świąteczny od 1 grudnia do 6 stycznia), Świąteczny, Matrix (deszcz znaków), Jarvis (HUD w stylu Iron Mana), Vice City (neonowy zachód słońca), Wiosna (płatki), Lato (słońce i świetliki), Jesień (liście), Zima (śnieg), Kosmos (gwiazdy), Zorza polarna i Głębia (bąbelki). Motyw wybrany w Managerze jest wartością domyślną – każdy użytkownik może zmienić swój w Ustawieniach dashboardu. Wygaszacz dopasowuje zegar i kafelki do motywu; efekty pogody są wspólne.

### Urządzenia Aurora Guard (kreator)
Zakładka **Urządzenia Guard** w nagłówku Managera pokazuje telefony i tablety dzieci pod kontrolą Aurora Guard (status, wersja aplikacji, bateria, blokada) i pozwala **dodać kolejne urządzenie jednym kreatorem**:
1. **Urządzenie** – nazwa i identyfikator (np. „Ola” → `ola`; identyfikator wpiszesz też w aplikacji).
2. **Powiadomienia i dashboardy** – które telefony rodziców mają dostawać prośby o czas, ostrzeżenia i raport tygodniowy oraz do których dashboardów Aurora Pulse dodać urządzenie; opcjonalnie tryb auto (blokada do wykonania zadań).
3. **Podsumowanie i utworzenie** – kreator tworzy w Home Assistancie wszystko, czego potrzebuje urządzenie: pomocniki (blokady, limity, harmonogramy, liczniki, komunikaty), listy Local To-do, czujniki z webhooka (status, aplikacje, użycie, reguły, lokalizacja – plik `templates/aurora_guard_<id>.yaml`), automatyzacje (prośby o czas z przyciskami w powiadomieniu, ingerencja, brak kontaktu, harmonogram, strefa Szkoła, dzienny limit) oraz aktualizuje raport tygodniowy i zerowanie bonusu.
4. **Dane do aplikacji** – adres HA, identyfikator telefonu i **identyfikator webhooka** (z przyciskami „Kopiuj”) oraz lista kroków na urządzeniu (instalacja APK, usługa dostępności, token).
Urządzenia dodane kreatorem można z tej samej zakładki usunąć (razem z tym, co kreator utworzył). Kreator wymaga Home Assistant z integracją Local To-do i szablonami w katalogu `templates/` (`template: !include_dir_merge_list templates/`). Aplikację Android (APK) pobierzesz z wydań Aurora Guard: https://github.com/jaque66/aurora-guard/releases/latest.

### Karty i kopie zapasowe
- Dodatek zawiera samodzielną kartę `aurora-pulse-card.js` (bez danych domu). Przy zapisie Manager instaluje ją jako zasób Lovelace (`/local/aurora_manager/…`) lub aktualizuje. Jeśli karta jest już zainstalowana inną drogą (np. `/local/jarvis/…`), zostaje bez zmian.
- **Kopie zapasowe** (przycisk w nagłówku): dashboardy Lovelace, zasoby kart i motywy zapisują się w `/config/aurora_backups` (automatycznie codziennie ok. 3:30; liczba kopii w opcji `manager_backup_keep`), z przywracaniem i wgrywaniem z pliku.
- Dashboardy utworzone starszym kreatorem (2.x) są widoczne na liście i można je otworzyć w konfiguratorze.

### Instalacja
1. Home Assistant → Ustawienia → Dodatki → Sklep → ⋮ → **Repozytoria** → `https://github.com/jaque66/dashboard-aurora-manager`
2. Zainstaluj **Aurora Manager**, uruchom i włącz „Pokaż w pasku bocznym”.
3. W panelu kliknij **+ Nowy dashboard** i przejdź przez 7 kroków.

### Wymagania i ograniczenia
- Home Assistant OS/Supervised (dodatek korzysta z API Supervisora).
- Niektóre widoki wymagają integracji: szkoła (Vulcan), Formuła 1 (F1 Sensor), Radio (ha-radio-pl), Program TV (ha-tv-guide), zadania (listy `todo`).
- Układ tabletu jest generowany automatycznie (ukryte bloki znikają); nie ma ręcznego przestawiania bloków na siatce.
- Dashboard jest responsywny: na urządzeniach ≥ 900 px szerokości działa układ tabletowy, na węższych – telefonowy.

---

## English

### What it is
**Aurora Manager** is a Home Assistant OS add-on that lets you **build your own Aurora Pulse dashboard without writing YAML or hand-editing a layout**. You pick the rooms and entities, decide what goes on the home screen, in the bottom dock and in the “More” menu, choose a theme – and the Manager creates a ready dashboard in Home Assistant and takes care of installing the required cards.

**Aurora Pulse** is a modern dashboard for phones and tablets: a living sky that follows weather and time of day, the “Home pulse” ring (alarms and warnings), room tiles, lights, school data (Vulcan), a calendar with adding and deleting events (including recurring ones), weather, climate, air quality, media, radio, TV guide, kids’ tasks with device locking, Formula 1, a voice-assistant orb and a screensaver.

### Configurator features (7 steps)
1. **Start** – dashboard name, Home Assistant areas (rooms), **theme** and (for the Standard theme) colour scheme.
2. **Rooms** – per room: name, icon, tile colour, sensors (temperature, humidity, presence/motion, illuminance) and **devices** (lights, sockets, media players, fans, covers) with custom labels. Rooms can be reordered, removed and added from more areas.
3. **Home** – shared entities: weather and outdoor sensors, PM2.5 and air purifier, front door, gas/smoke, flood, alarm (optional), event calendars, **lights** for the home screen and “Turn off lights”, Radio players, batteries, Formula 1.
4. **Optional modules** – the basic dashboard works without extra integrations. **Radio**, **TV guide**, **Tasks**, **Formula 1** and **Aurora Guard** are enabled only if you have what they need (each has a note in the wizard with its requirements and whether the Manager detected it): Radio – the “Radio RMF ON i ZET” integration (github.com/jaque66/ha-radio-pl, card built in); TV guide – the “TV guide” integration (github.com/dariuszpaluch/ha-tv-guide, card built in) and `www/jarvis/tv-guide-config.json`; Tasks – `todo.zadania_<child>` lists (Local To-do); Formula 1 – the F1 Sensor integration; **Aurora Guard – the Android app Aurora Guard on the child's phone** (github.com/jaque66/aurora-guard) plus the helpers, templates and todo lists from that repository's `homeassistant/` directory.
5. **Home screen** – which blocks are visible (clock, weather, home pulse, “Now”, school, rooms, lights) and in what order, with a phone preview. On tablets the grid is arranged automatically.
6. **Dock & menu** – up to 3 shortcuts in the phone dock (next to the fixed “Home” and “More”), a separate shortcut list for the tablet sidebar, and the **content and order of the “More” menu**. Views whose integration is missing (e.g. Vulcan, F1, Radio PL, TV Guide) are greyed out with the reason.
7. **Save** – creates or updates the dashboard (URL `/aurora-…`) with the **Home** and **Screensaver** views. You can reopen it in the configurator at any time and adjust it.

### Free main-screen layout (4.0)
Drag the main-screen blocks (clock, weather, school, Now, house pulse, lights, rooms) around a 24-column grid and resize them by the corner, with snapping, hiding blocks and undo. Separate layouts for tablet, desktop and phone (order and visibility on phones). Edit in the dashboard itself (Settings → *Edit main screen layout*, key **E** on a desktop; admins only) or in the Manager (**Layout** button). The layout is stored in Home Assistant and every open screen updates straight away.

### Themes
Standard (18 colour schemes), Auto (Christmas from 1 Dec to 6 Jan), Christmas, Matrix (digital rain), Jarvis (Iron-Man-style HUD), Vice City (neon sunset), Spring (petals), Summer (sun and fireflies), Autumn (leaves), Winter (snow), Space (stars), Northern lights and Deep sea (bubbles). The theme chosen in the Manager is the default – every user can change theirs in the dashboard Settings. The screensaver adapts its clock and tiles to the theme; weather effects are shared.

### Aurora Guard devices (wizard)
The **Guard devices** tab in the Manager header lists the children's phones and tablets under Aurora Guard (status, app version, battery, lock) and lets you **add another device with one wizard**:
1. **Device** – a name and an identifier (e.g. “Ola” → `ola`; you also enter the identifier in the app).
2. **Notifications and dashboards** – which parents' phones receive time requests, warnings and the weekly report, and which Aurora Pulse dashboards the device is added to; optionally auto mode (lock until the tasks are done).
3. **Summary and creation** – the wizard creates everything the device needs in Home Assistant: helpers (locks, limits, schedules, counters, messages), Local To-do lists, webhook sensors (status, apps, usage, rules, location – the file `templates/aurora_guard_<id>.yaml`), automations (time requests with notification buttons, tampering, no contact, schedule, School zone, daily limit) and updates the weekly report and the bonus reset.
4. **App data** – the HA address, the phone identifier and the **webhook id** (with “Copy” buttons) plus a checklist for the device (install the APK, accessibility service, token).
Devices added by the wizard can be removed from the same tab (together with everything the wizard created). The wizard needs Home Assistant with the Local To-do integration and templates in the `templates/` directory (`template: !include_dir_merge_list templates/`). The Android APK is in the Aurora Guard releases: https://github.com/jaque66/aurora-guard/releases/latest.

### Cards & backups
- The add-on bundles the self-contained `aurora-pulse-card.js` card (no home data). On save the Manager installs it as a Lovelace resource (`/local/aurora_manager/…`) or updates them. If the card is already installed another way (e.g. `/local/jarvis/…`), it is left untouched.
- **Backups** (header link): Lovelace dashboards, card resources and themes are stored in `/config/aurora_backups` (automatically daily at about 03:30; number of copies set by the `manager_backup_keep` option), with restore and upload-from-file.
- Dashboards created by the older wizard (2.x) show up in the list and can be opened in the configurator.

### Installation
1. Home Assistant → Settings → Add-ons → Store → ⋮ → **Repositories** → `https://github.com/jaque66/dashboard-aurora-manager`
2. Install **Aurora Manager**, start it and enable “Show in sidebar”.
3. In the panel click **+ New dashboard** and go through the 7 steps.

### Requirements & limitations
- Home Assistant OS / Supervised (the add-on uses the Supervisor API).
- Some views need integrations: school (Vulcan), Formula 1 (F1 Sensor), Radio (ha-radio-pl), TV guide (ha-tv-guide), tasks (`todo` lists).
- The tablet layout is generated automatically (hidden blocks disappear); there is no manual block placement on the grid.
- The dashboard is responsive: devices ≥ 900 px wide use the tablet layout, narrower ones the phone layout.
