# Changelog

## 4.0.2 – 2026-12-09

**PL**
- Studio na telefonie: Program TV wypełnia całą wysokość aż do docka (wcześniej pod listą zostawał pusty pas – miejsce na dock było liczone podwójnie).
- Studio: kafelek Baner w wąskim miejscu (np. połowa szerokości telefonu) układa domek nad zegarem i chowa pogodę oraz przycisk motywu – może służyć jako „zegar z żywym domkiem” obok kafelka Pogoda.
- Studio: animacja pogody w kafelkach (śnieg, deszcz, chmury, słońce) obejmuje cały kafelek – płatki i krople spadają do dolnej krawędzi niezależnie od wysokości kafelka. Kafelek „Stan domu” nazywa się teraz „Żywy domek”.
- Studio: nowy kafelek **„Zegar i żywy domek”** w katalogu (Podstawowe) – domek i zegar obok siebie, a w wąskim, wysokim kafelku domek nad zegarem; zegar odświeża się w każdym takim kafelku i banerze (wcześniej tylko w pierwszym).
- Studio, kafelek Powiadomienia, zakładka Szkoła: dotknięcie wpisu otwiera widok Szkoła u tego ucznia na właściwej zakładce (nowa ocena → Oceny, wiadomości → Wiadomości, uwagi i nieobecności → Frekwencja, zmiany w planie → Plan, sprawdziany → Zadania).
- Studio na komputerze: na szerokich ekranach treść (pasek boczny, kafelki, widoki) ma najwyżej ok. 1280 px szerokości i stoi na środku strony z szerokimi marginesami po bokach.
- Studio, telefon: gęstsza siatka edytora – 8 kolumn i wiersze 16 px (było 4 × 44 px); istniejący układ telefonu przelicza się przy otwarciu edytora z zachowaniem rozmiarów kafelków. Kafelek Pogoda w wąskim, wysokim miejscu pokazuje prognozę godzinową pod temperaturą. Żywy domek stoi na środku kafelka.
- Edytor Studio, telefon: przeciągnięty kafelek wstawia się w wybrane miejsce (także na samą górę), a pozostałe zjeżdżają w dół bez luk; podgląd przewija się sam, gdy kafelek dojdzie do krawędzi. Baner z jedną częścią (np. sam domek) ma ją na środku kafelka.
- Wygaszacz: dashboardy Studio ze starym wygaszaczem (sprzed wygaszacza z kafelków) dostają w Układ → Wygaszacz ekranu przycisk „Zamień na wygaszacz z kafelków”; po zamianie wygaszacz edytuje się jak ekran główny. Adres się nie zmienia, poprzednia konfiguracja trafia do kopii.
- Studio: ikona widoku w pasku bocznym i w docku świeci na żółto, gdy w tym widoku (kafelki Światła albo Encja/Przycisk) jest włączone światło; ikona Światła w docku – gdy świeci jakiekolwiek. Kafelek Encja/Przycisk ze światłem: włączone ma ikonę w kolorze światła z poświatą.
- Kafelek Powiadomienia: nowa opcja „Przewijaj automatycznie, gdy się nie mieszczą” – kafelek pokazuje wszystkie powiadomienia, a lista powoli przewija się sama i łagodnie wraca na początek (pauza po dotknięciu, pod myszką i przy ręcznym przewijaniu). Zakładki, które nie mieszczą się na szerokość, przewijają się w poziomie.
- Kafelek Media: opcja „Pokazuj aktualnie grający odtwarzacz” – kafelek sam pokazuje to, co gra; gdy gra kilka odtwarzaczy, przełącza się między nimi przeciągnięciem w lewo / prawo (kropki pokazują, który to). Można wybrać, które odtwarzacze śledzić, i który pokazywać, gdy nic nie gra. Opcja „Gdy nic nie gra: napis i wybór urządzenia” – kafelek pisze „Nic nie gra”, a po dotknięciu otwiera okienko z wybranymi odtwarzaczami (pokój i stan); wybrany otwiera sterowanie.
- Kafelek Kalendarz: domyślnie ma tło jak pozostałe kafelki (wersję bez tła włącza opcja „Bez tła”).
- Studio: szybsze otwieranie widoków i mniejsze obciążenie słabszych tabletów – automatyczne przewijanie powiadomień działa jako animacja karty graficznej (bez pracy w tle), przewijane napisy sprawdzane tylko po zmianie zawartości, ekran główny pod otwartym widokiem nie jest rysowany, a otwarcie widoku nie wymusza dodatkowego przeliczenia układu.
- Kafelek Pokój: nowy styl „nowoczesny” – ikona pokoju w kolorowym kwadracie z gradientem, większa nazwa, temperatura i wilgotność (na tablecie, komputerze i telefonie).
- Kafelek Powiadomienia na telefonie: zawsze 3 powiadomienia i przycisk „Pokaż jeszcze n” / „Zwiń”, bez przewijania wewnątrz kafelka (nie blokuje przewijania strony palcem); wysokość kafelka sama dopasowuje się do listy (niższy przy 3 pozycjach, wyższy po rozwinięciu), a kafelki pod nim przesuwają się odpowiednio.
- Kreator nowego dashboardu Aurora Studio: podgląd na żywo pokazuje kartę Studio z wybranymi pokojami (wcześniej Pulse), krok „Ekran główny” opisuje układ z kafelków zamiast bloków Pulse, a „Dock i menu” – pasek boczny Studio. Domyślny układ Studio nie dodaje kafelków Odkurzacz i Aurora Guard, gdy ich nie ma.
- Kreator: dashboard utworzony ze stylem Aurora Studio powstawał jako Pulse (zapis gubił wybrany styl) – naprawione; zmiana stylu w kreatorze przejętego dashboardu zmienia też typ karty. Podsumowanie w kroku „Zapis” dla Studio opisuje kafelki, wygaszacz z kafelków, motyw Studio i pasek boczny zamiast bloków i motywów Pulse.
- Kreator, krok „Dom”: wybór pogody nie był zapisywany (podgląd się nie zmieniał) – naprawione. Kafelek Światła w Studio pokazuje domyślnie światła zaznaczone w „Światła na ekranie głównym”, więc zmiany listy widać od razu w podglądzie.
- Kafelek Pokój: wybór wyglądu (kafelkowy, klasyczny, nowoczesny) przeniesiony z zakładki Treść do zakładki Styl.
- Studio: po powrocie z wygaszacza (lub przeładowaniu) ekran główny nie pokazuje już przez chwilę starego układu – karta pamięta ostatni układ kafelków i rysuje go od razu, a zmiany z Home Assistanta dociąga w tle.
- Program TV: przyklejane nagłówki kategorii (np. „Ogólne”) mają nieprzezroczyste tło w kolorze widoku – przy przewijaniu nie nakładają się już na kanały.

**EN**
- Studio on phones: the TV guide fills the full height down to the dock (an empty strip was left below the list – the dock space was counted twice).
- Studio: the Banner tile in a narrow spot (e.g. half of a phone width) puts the house above the clock and hides the weather and theme button – usable as a “clock with the living house” next to a Weather tile.
- Studio: the weather animation in tiles (snow, rain, clouds, sun) covers the whole tile – flakes and drops fall to the bottom edge whatever the tile height. The “House status” tile is now called “Living house”.
- Studio: new **“Clock & living house”** tile in the catalogue (Basic) – house and clock side by side, house above the clock in a narrow, tall tile; the clock updates in every such tile and banner (previously only the first one).
- Studio, Notifications tile, School tab: tapping an entry opens the School view for that student on the right tab (new grade → Grades, messages → Messages, notes and absences → Attendance, timetable changes → Timetable, tests → Tasks).
- Studio on desktop: on wide screens the content (sidebar, tiles, views) is at most about 1280 px wide and centred on the page with wide side margins.
- Studio, phone: a denser editor grid – 8 columns and 16 px rows (was 4 × 44 px); the existing phone layout is converted when the editor opens, keeping tile sizes. The Weather tile in a narrow, tall spot shows the hourly forecast below the temperature. The Living house is centred in its tile.
- Studio editor, phone: a dragged tile is inserted where you drop it (also at the very top) and the others move down without gaps; the preview scrolls by itself when the tile reaches the edge. A Banner with a single part (e.g. just the house) centres it in the tile.
- Screensaver: Studio dashboards with the old screensaver (from before the tile screensaver) get a "Convert to tile screensaver" button in Layout → Screensaver; after converting it is edited like the home screen. The address stays the same and the previous configuration is backed up.
- Studio: a view icon in the sidebar and dock glows yellow when a light placed in that view (Lights or Entity/Button tiles) is on; the Lights dock icon glows when any light is on. Entity/Button tile with a light: when on, the icon takes the light colour with a glow.
- Notifications tile: new option "Scroll automatically when they don't fit" – the tile shows all notifications and the list slowly scrolls by itself and gently returns to the top (pauses on touch, hover and manual scrolling). Tabs that don't fit the width scroll horizontally.
- Media tile: "Show the currently playing player" option – the tile shows whatever is playing; when several players are playing, swipe left / right to switch between them (dots show which one). You can choose which players to follow and which one to show when nothing is playing. The "When nothing is playing: label and device picker" option – the tile says "Nothing playing" and a tap opens a window with the chosen players (room and state); picking one opens its controls.
- Calendar tile: by default it has the same background as other tiles (the "No background" option turns it off).
- Studio: faster view opening and lower load on weaker tablets – notification auto-scroll runs as a GPU animation (no background work), scrolling labels are checked only after content changes, the home screen under an open view is not painted, and opening a view no longer forces an extra layout pass.
- Room tile: new "modern" style – room icon in a coloured gradient square, larger name, temperature and humidity (on tablet, desktop and phone).
- Notifications tile on phones: always 3 notifications and a "Show n more" / "Collapse" button, with no scrolling inside the tile (no longer blocks page scrolling); the tile height adapts to the list (shorter with 3 items, taller when expanded) and the tiles below move accordingly.
- New Aurora Studio dashboard wizard: the live preview shows the Studio card with the selected rooms (was Pulse), the "Home screen" step describes the tile layout instead of Pulse blocks, and "Dock and menu" the Studio sidebar. The default Studio layout skips the Vacuum and Aurora Guard tiles when they are not available.
- Wizard: a dashboard created with the Aurora Studio style was created as Pulse (saving dropped the chosen style) – fixed; changing the style of an adopted dashboard in the wizard also changes the card type. The "Save" step summary for Studio describes tiles, the tile screensaver, the Studio theme and sidebar instead of Pulse blocks and themes.
- Wizard, "Home" step: the weather choice was not saved (the preview did not change) – fixed. The Studio Lights tile shows by default the lights ticked in "Lights on the home screen", so list changes show up in the preview right away.
- Room tile: the look selector (tiles, classic, modern) moved from the Content tab to the Style tab.
- Studio: after returning from the screensaver (or reloading) the home screen no longer briefly shows the old layout – the card remembers the last tile layout and draws it immediately, fetching changes from Home Assistant in the background.
- TV guide: sticky category headers (e.g. “General”) get an opaque background matching the view – they no longer overlap the channels while scrolling.

## 4.0.1 – 2026-12-09

**PL**
- Studio: przy 4 i więcej kafelkach pokoi w rzędzie kafelek pokoju chowa grafikę, żeby mieściły się nazwy (wcześniej ucinały się do „S…”).
- Nowy opis dodatku, baner i zrzuty ekranu (Aurora Studio, edytor kafelków, odtwarzacz, katalog); demo online pokazuje Studio (sekcja „Duży dom”, przełącznik Pulse / Studio).

**EN**
- Studio: with 4 or more room tiles per row the room tile hides its artwork so names fit (they used to be cut to “S…”).
- New add-on description, banner and screenshots (Aurora Studio, tile editor, player, catalogue); the online demo shows Studio (“Big house” section, Pulse / Studio switch).

## 4.0.0 – 2026-12-06

**PL**
- **Swobodny układ ekranu głównego** (etap 1 edytora dashboardów): bloki Aurory (zegar, pogoda, szkoła, Teraz, puls domu, światła, pokoje) przeciągasz w dowolne miejsce siatki 24 kolumn i zmieniasz im rozmiar narożnikiem; przyciąganie do siatki, bloki nie nachodzą na siebie, ukrywanie i przywracanie bloków, cofanie, „Siatka domyślna” i powrót do układu klasycznego.
- **Osobne układy dla tabletu, komputera i telefonu**. Na telefonie: kolejność, widoczność i **rozmiar kafelków** – cała szerokość albo połowa (dwa kafelki obok siebie) oraz stała wysokość; w podglądzie przeciągasz kafelek (kolejność) i narożnikiem zmieniasz rozmiar, a lista kafelków jest w panelu Managera (nie zasłania podglądu).
- **Edycja wyłącznie w Aurora Managerze** (zakładka Układ, podgląd na żywo; tylko administrator) – w samych dashboardach nie ma przycisków ani skrótów edycji, więc domownicy niczego przypadkiem nie przestawią. W trybie edycji podgląd dashboardu jest nieklikalny (dotknięcie kafelka nie włącza światła ani nie otwiera widoku) – działają tylko ramki bloków i pasek edycji.
- **Studio: pokoje z kafelków, kopiowanie układu, powrót z wygaszacza** – w Studio „Pokój: …” otwiera widok pokoju z kafelków (pierwsze otwarcie tworzy go z kafelkami pokoju: pokój, wykresy temperatury i wilgotności, światła, termostat, zasłony, media), zamiast edytora widoków Pulse z własnym paskiem; kafelek pokoju otwiera ten widok, który nie trafia do paska bocznego. Dla Studio nie ma już widoków Pulse w „Widok do ułożenia”. „Kopiuj układ” z innego urządzenia: tablet ↔ komputer z zachowaniem miejsc, z telefonu i na telefon – kafelki po kolei (można cofnąć). Powrót z podglądu wygaszacza do innego widoku działa.
- **Podgląd w Managerze na szerokich ekranach** – ukryty panel boczny Home Assistanta w ramce podglądu przechwytywał kliknięcia w lewym pasie (np. kafelki Powietrze i Guard nie dawały się zaznaczyć na komputerze); karta w trybie edycji sama przejmuje kliknięcia przechwycone przez elementy HA nad nią i kieruje je do ramki kafelka pod kursorem. Drobny ruch myszy przy kliknięciu nie jest już traktowany jak przeciąganie.
- **Edytor Studio: bez zawieszania** – w czasie edycji siatka nie przebudowuje się przy każdej zmianie stanu w Home Assistant (wcześniej kafelek pod palcem był podmieniany i zaznaczanie, przeciąganie czy zmiana rozmiaru się gubiły). Kafelek Media skaluje się do małych rozmiarów (chowa okładkę, podpisy i przyciski poprzedni/następny).
- **Edytor Studio: przenoszenie nad innymi kafelkami i wybór ikon** – kafelek jedzie płynnie za palcem nad pozostałymi, przerywana ramka pokazuje miejsce lądowania (niebieska – wolne, żółta – zamiana miejscami z kafelkiem pod spodem, czerwona – brak miejsca); bez wolnego miejsca kafelek ląduje na najbliższym wolnym. Okno wyboru ikony (ponad 7000 ikon MDI z wyszukiwarką, także po polsku) dla encji w kafelkach Światła i Zasłony, kafelków Encja/Przycisk i własnych widoków.
- **Edytor Studio: kolejność encji na kafelku** – w kafelkach Światła, Zasłony i bramy, Domownicy i Minutniki sekcja „Kolejność na kafelku” – kolejność zmienia się przeciąganiem wiersza (mysz lub palec), tak samo ikony docku; lista nie wraca na początek.
- **Studio: odtwarzacz w oknie** – dotknięcie kafelka Media otwiera odtwarzacz: duża okładka, co gra (tytuł, wykonawca, album, źródło), pasek postępu odliczany na żywo, poprzedni / odtwarzaj / następny, losowo i powtarzanie, głośność z wyciszeniem, wybór źródła i włącznik.
- **Studio: szczegóły encji w oknie karty** – dotknięcie kafelka (Encja, Kamera, Wskaźnik, Wykres, Domownicy) i akcja „okno szczegółów” otwierają okno Aurory zamiast okna Home Assistanta: stan, obszar, czas zmiany, sterowanie zależne od typu (włącz/wyłącz, uruchom, zamek, zasłona z położeniem, termostat ±, odtwarzacz z głośnością, wartość liczby, obraz kamery), wykres 24 h dla czujników liczbowych, atrybuty i przycisk „Pełne szczegóły w Home Assistant”. Światła – okno z jasnością i kolorami.
- **Edytor Studio: katalog i własne widoki** – katalog kafelków jako siatka ikon w kategoriach (Podstawowe, Dom, Sterowanie, Media, Informacje) z wyszukiwarką. Nowe kafelki: Wskaźnik (łuk z progami), Wykres (24 h), Domownicy, Alarm (z klawiaturą kodu), Suwak (jasność, położenie, głośność, prędkość, liczba), Lista zadań (odhaczanie), Minutniki (odliczanie, start/pauza/stop), Tekst ([[encja]], nagłówki, pogrubienie). Własne widoki Studio z kafelków: „Widok do ułożenia” → „+ Nowy widok Studio”, nazwa i ikona w panelu, widok pojawia się w pasku bocznym; osobny układ tablet / komputer / telefon.
- **Edytor Studio: zakładki kafelka** – Treść / Styl / Akcje / Widoczność. Treść: zmiana typu kafelka, Duplikuj, Kopiuj na inne urządzenie. Styl: tło (domyślne / przezroczyste / własny kolor), bez ramki, bez cienia, zaokrąglenie rogów, rozmiar treści 50–200%. Akcje: dotknięcie i przytrzymanie – przełącz/uruchom encję, okno szczegółów, otwórz widok, wywołaj usługę z danymi JSON. Widoczność: warunek stanu encji (=, ≠, >, <) i wybrani użytkownicy; w edytorze ukryty kafelek jest przygaszony.
- **Studio: obszar przy każdej encji** – kafelek Światła pokazuje obszar także dla encji spoza konfiguracji dashboardu (z rejestru HA).
- **Edytor Studio: uchwyty, nazwy, dock** – zmiana rozmiaru z każdej krawędzi i każdego rogu (8 uchwytów); własna nazwa dowolnej encji w kafelkach Światła i Zasłony (wybór encji + pole nazwy), nazwa kafelka Odkurzacz; kolejność i ukrywanie ikon paska bocznego (tablet/komputer) i doku telefonu w panelu Układu (ukryte trafiają do „Więcej”); lista encji nie wraca na początek po zaznaczeniu.
- **Edytor Studio: wygodniejsza edycja** – przyciski Cofnij / Domyślny / Anuluj / Zapisz w prawym panelu Managera (z informacją o niezapisanych zmianach) zamiast paska na podglądzie; cieńsze ramki kafelków, mniejsza etykieta z nazwą i rozmiarem (w małych kafelkach skrócona). Kafelek Media przewija za długie teksty. Kafelek Światła: wybór tylko encji light (bez browser_mod); nowy kafelek **Przycisk** dla przełączników, skryptów i scen.
- **Studio na różnych ekranach** – baner (domek, zegar, pogoda, prognoza) skaluje się do wysokości kafelka i chowa godziny prognozy, gdy brakuje miejsca; pasek jakości powietrza zawsze widoczny; w widoku Pogoda nagłówek „Najbliższe godziny” nad listą; w Ustawieniach Studio poprawna nazwa karty.
- **Edytor Studio: brak miejsca** – gdy zmiana rozmiaru lub przesunięcie nachodzi na inne kafelki, ramka robi się czerwona, wykonywana jest możliwa część zmiany (tylko szerokość / wysokość) i pojawia się podpowiedź; klasyczny kafelek pokoju dopasowuje się do niskich wierszy.
- **Kreator: wybór Pulse / Studio na pierwszym kroku** – styl nowego dashboardu wybierasz od razu w kroku Start (tytuł kreatora pokazuje wybrany styl); dla Studio zamiast motywów HA informacja o własnym motywie jasny/ciemny/auto.
- **Szkoła: oznaczanie nowości w widoku** – nowe oceny, wiadomości, sprawdziany i zadania, zmiany w planie i nieobecności są oznaczone „NOWE” (podświetlona ocena, przedmiot, wpis), a Przegląd ma kartę „Co nowego” z przejściem do zakładki. Nowości liczone od ostatniej wizyty w widoku Szkoła, niezależnie od zakładki Szkoła w powiadomieniach.
- **Widok Automatyzacje** (Pulse i Studio) – lista wszystkich automatyzacji pogrupowana po obszarach, wyszukiwarka, filtr Wszystkie / Włączone / Wyłączone, czas ostatniego uruchomienia, włączanie i wyłączanie oraz „Uruchom teraz” (z potwierdzeniem drugim dotknięciem). W Pulse w menu, w Studio w „Więcej”.
- **Studio z kafelków (etapy 2–4)** – ustawienia pozostałych kafelków (Odkurzacz, Powietrze, Aurora Guard – wybór telefonów, Kalendarz – kalendarze i imieniny, Powiadomienia – zakładki i liczba) oraz nowe kafelki: Encja (wartość lub przycisk), Kamera (odświeżana co 20 s), Media, Termostat, Energia, Zasłony i bramy, Paliwa, Szkoła, Alarmy (przewijane w kółko). Wygaszacz Studio może być układany z kafelków (karta Studio w trybie `mode: saver`) z opcją animacji pogody w tle; jasny/ciemny wg pory dnia, na telefonie wraca do dashboardu. Dopóki nie zapiszesz układu kafelków, Studio wygląda jak dotychczas; domyślny układ w edytorze odtwarza ten wygląd 1:1 – nowy kafelek Baner (domek, zegar, pogoda, motyw), styl klasyczny kafelka Pokój, kalendarz bez tła, na telefonie przełącznik Powiadomienia/Wydarzenia (siatka 48×32).
- **Studio z kafelków (etap 1)** – ekran główny Studio to siatka kafelków (tablet/komputer 24×16 bez przewijania, telefon osobny ręczny układ 4 kolumn); w Managerze edytor z podglądem: przeciąganie, rozmiar narożnikiem, wybór kafelka i jego właściwości, dodawanie i usuwanie. Kafelki z ustawieniami: Zegar (powitanie, data, sekundy, z pogodą), Pogoda (encje, opis, wilgotność, prognoza, animacja), Światła (wybór encji, Zgaś), Pokój (co widać: temperatura, wilgotność, jasność, obecność, światła, klimat, media, zasłony, grafika). Zawartość skaluje się do rozmiaru kafelka.
- **Układ Kafelki usunięty** – zastępuje go Aurora Studio (w kreatorze wybór stylu: Pulse albo Studio; Manager rozpoznaje i instaluje kartę Studio).
- **Aurora Studio (test)** – nowa, osobna karta `custom:aurora-studio-card` (plik `aurora-studio-card.js`, wygaszacz `custom:aurora-studio-saver-card`); karta Aurora Pulse nie zawiera kodu Studio. Jasne lub ciemne karty z błękitnymi akcentami, boczny pasek ze wszystkimi widokami (Serwer, Historia i F1 w „Więcej”), baner z dzisiejszymi imieninami (domownicy wyróżnieni), dużym zegarem z datą i animowaną pogodą, kafelki pokoi, odkurzacz, powietrze i przełączniki świateł (przytrzymanie = okno z jasnością i kolorem), tydzień z wybranych kalendarzy z wyborem dnia, powiadomienia z zakładkami Wszystkie / Alarmy / Informacje / Szkoła / Paliwa, kafelek Aurora Guard ze stanem telefonów dzieci (online, bateria, blokada, w domu). Wszystkie widoki i wygaszacz w tym samym stylu, widok na telefon z dolnym paskiem, własne ustawienia (motyw automatyczny / jasny / ciemny). Aurora Guard chroniony kodem PIN jak w Pulse.
- **Edycja kafelków zamiast sekcji** (tablet i komputer): każdy pokój i każde światło to osobny kafelek – przeciągasz go i zmieniasz mu rozmiar. Kliknięcie kafelka w podglądzie otwiera jego ustawienia w panelu: pokój – co widać (temperatura, wilgotność, jasność, obecność, ikona światła, auto-gaszenie, grafika), własna nazwa i do 6 dodatkowych wartości z obszaru Home Assistant; światło – sterowana encja i nazwa (kafelki świateł dodajesz i usuwasz); zegar – z datą / powitaniem lub sam; pogoda – temperatura, wilgotność, opis; Szkoła i Teraz – liczba widocznych powiadomień (osobno tablet / komputer / telefon, reszta pod „Pokaż jeszcze”); Puls domu jako całość. Wszystkie edytory (ekran główny, widoki, Kafelki, wygaszacz) mają gęstą siatkę 96 kolumn z kratkami ok. 10 px (odstępy między kafelkami zachowane), a podgląd tabletu i komputera zajmuje całą szerokość edytora. Wcześniej zapisane układy przeliczają się przy pierwszej edycji.
- **Zmiany na żywo**: układ zapisuje się w Home Assistant, a wszystkie otwarte ekrany przestawiają się w ciągu sekundy, bez przeładowania.
- **Zawartość bloków dopasowuje się do ich rozmiaru**: pokoje, zegar, pogoda i szkoła skalują się tak, by zmieścić się w całości (szerszy blok pokoi = kilka kolumn kafelków); listy Teraz i Światła dalej się przewijają, a zmniejszają tylko w bardzo wąskim bloku.
- Bez zapisanego układu dashboard wygląda jak dotąd.
- **Nowy wygląd Managera w stylu edytora**: duży podgląd po lewej, zadokowany panel z zakładkami-ikonami (Dashboardy, Konfiguracja, Układ, Guard, Karty) i dolny pasek (Zapisz, Cofnij, wybór dashboardu i urządzenia, położenie panelu: z lewej / na dole / z prawej, otwarcie dashboardu, status zapisu). Ciemny, szklany styl z niebieskim akcentem i czcionką Inter.
- **Podgląd na żywo**: wybrany dashboard pokazuje się z prawdziwymi danymi w ramce tabletu, komputera albo telefonu (bez paska bocznego HA); zmiany układu widać w nim od razu.
- **Układ** edytujesz bezpośrednio w podglądzie, a ustawienia (urządzenie, ukryte bloki, siatka) są w panelu.
- Lista pokazuje także dashboardy Aurory utworzone poza Managerem (np. główny /aurora-pulse) – z podglądem i edycją układu.
- **Edycja z podglądem na żywo**: każda zmiana w Konfiguracji (nazwy, ikony, kolory i encje pokoi, urządzenia, moduły, dock, motyw) od razu pokazuje się w prawdziwym dashboardzie w podglądzie – jeszcze przed zapisem. Nowy dashboard też widać na żywo przed utworzeniem.
- **Wskaż element**: przycisk „Wskaż” na dolnym pasku – klik w podglądzie (pokój, światło, pogoda, Teraz, Puls domu, dock) otwiera jego ustawienia w panelu.
- **Układ w podglądzie**: zakładka Układ uruchamia tryb edycji samej karty w podglądzie (przeciąganie, rozmiar, ukrywanie bloków); Zapisz i Cofnij działają też z dolnego paska. Siatka schematyczna zostaje jako opcja.
- **Przejmij do Managera**: dashboardy zrobione poza Managerem (np. główny /aurora-pulse) można przejąć i edytować w kreatorze. Zapis zmienia tylko kartę Aurory i tylko to, co zmienisz (pozostałe ustawienia karty, np. program TV, i reszta dashboardu zostają); poprzednia wersja trafia do kopii (ostatnie 10). Przejęty dashboard można tylko odłączyć od Managera – nigdy nie jest usuwany z Home Assistant.
- Podgląd pilnuje swojego adresu (polecenia Browser Mod nie przenoszą go na inną stronę).
- **Swobodny układ ekranu głównego w trybie Kafelki**: każdy kafelek (pogoda, szkoła, odkurzacz, zasłony, energia, każdy pokój), pasek informacji, zegar i Teraz to osobny blok – przeciągasz, zmieniasz rozmiar, ukrywasz; ekran przewija się, gdy kafelków jest dużo. Osobno tablet i komputer, niezależnie od układu Pulse.
- **Wygaszacz – edycja i tworzenie**: powitanie, zegar z datą, temperatura, pogoda, wilgotność i alarmy to osobne elementy na siatce dopasowanej do ekranu – przeciągasz, zmieniasz rozmiar (zawartość skaluje się do pola), ukrywasz; osobno tablet i komputer. Edycja w Managerze (Układ → Wygaszacz ekranu, podgląd na żywo). Dashboard bez wygaszacza dostaje go przyciskiem „Utwórz wygaszacz” (widok /wygaszacz z pogodą i alarmami z karty dashboardu); Manager pokazuje adres do wpisania w aplikacji kiosku.
- **Swobodny układ pozostałych widoków**: pokój, klimat, energia, multimedia, odkurzacz, szkoła i inne widoki – bloki przeciągasz po siatce 24 kolumn i zmieniasz im rozmiar (widok dalej przewija się w dół), ukrywasz i przywracasz; pokój jeden układ dla wszystkich pokoi albo osobny dla wybranego. Edycja w Managerze (Układ → wybór widoku) w podglądzie na żywo. Osobno tablet, komputer i telefon (na telefonie kolejność i widoczność).

**EN**
- **Free layout of the main screen** (stage 1 of the dashboard editor): drag Aurora blocks (clock, weather, school, Now, house pulse, lights, rooms) anywhere on a 24-column grid and resize them by the corner; snapping, no overlaps, hide/restore blocks, undo, “Default grid” and back to the classic layout.
- **Separate layouts for tablet, desktop and phone**. On phones: order, visibility and **tile size** – full width or half (two tiles side by side) and a fixed height; in the preview drag a tile (order) and resize it by the corner, with the tile list in the Manager panel (it no longer covers the preview).
- **Editing only in the Aurora Manager** (Layout tab, live preview; admins only) – dashboards themselves have no edit buttons or shortcuts, so nobody rearranges anything by accident. While editing, the dashboard preview is not clickable (tapping a tile does not switch a light or open a view) – only the block frames and the edit bar respond.
- **Studio: rooms from tiles, layout copy, back from the screensaver** – in Studio “Room: …” opens a room view built from tiles (first opening creates it from the room’s tiles: room, temperature and humidity graphs, lights, thermostat, covers, media) instead of the Pulse view editor with its own bar; the room tile opens this view, which is not added to the sidebar. Pulse views are no longer listed under “View to lay out” for Studio. “Copy layout” from another device: tablet ↔ desktop keeps positions, from/to phone places tiles in order (undoable). Going back from the screensaver preview to another view works.
- **Manager preview on wide screens** – the hidden Home Assistant sidebar in the preview frame caught clicks in the left strip (e.g. the Air and Guard tiles could not be selected on a computer); the card in edit mode takes over clicks caught by HA elements above it and routes them to the tile frame under the pointer. A tiny mouse movement while clicking is no longer treated as a drag.
- **Studio editor: no more freezes** – while editing, the grid is not rebuilt on every Home Assistant state change (the tile under the finger used to be replaced, so selecting, dragging or resizing got lost). The Media tile scales down to small sizes (hides artwork, captions and previous/next).
- **Studio editor: moving over other tiles and icon picker** – a tile follows the finger over the others, a dashed frame shows where it lands (blue – free, yellow – swap with the tile underneath, red – no room); without free space it lands on the nearest free spot. Icon picker (7000+ MDI icons with search, also in Polish) for entities in the Lights and Covers tiles, Entity/Button tiles and custom views.
- **Studio editor: entity order on a tile** – Lights, Covers and gates, People and Timers tiles get an “Order on the tile” list – reorder by dragging a row (mouse or finger), the dock icons too; the list keeps its scroll position.
- **Studio: player popup** – tapping the Media tile opens a player: large artwork, now playing (title, artist, album, source), live progress bar, previous / play / next, shuffle and repeat, volume with mute, source picker and power.
- **Studio: entity details in the card popup** – tapping a tile (Entity, Camera, Gauge, Graph, People) and the “more-info” action open Aurora’s own popup instead of the Home Assistant dialog: state, area, last change, controls by type (on/off, run, lock, cover with position, thermostat ±, player with volume, number value, camera image), 24 h graph for numeric sensors, attributes and a “Full details in Home Assistant” button. Lights use the popup with brightness and colours.
- **Studio editor: catalogue and custom views** – the tile catalogue is an icon grid in categories (Basic, Home, Controls, Media, Info) with search. New tiles: Gauge (arc with thresholds), Graph (24 h), People, Alarm (with code keypad), Slider (brightness, position, volume, speed, number), To-do list (tick off), Timers (countdown, start/pause/stop), Text ([[entity]], headings, bold). Custom Studio views built from tiles: “View to lay out” → “+ New Studio view”, name and icon in the panel, the view appears in the sidebar; separate tablet / desktop / phone layout.
- **Studio editor: tile tabs** – Content / Style / Actions / Visibility. Content: change tile type, Duplicate, Copy to another device. Style: background (default / transparent / custom colour), no border, no shadow, corner radius, content size 50–200%. Actions: tap and hold – toggle/run entity, more-info, open view, call a service with JSON data. Visibility: entity state condition (=, ≠, >, <) and selected users; hidden tiles are dimmed in the editor.
- **Studio: area for every entity** – the Lights tile shows the area also for entities outside the dashboard configuration (from the HA registry).
- **Studio editor: handles, names, dock** – resize from every edge and corner (8 handles); a custom name for any entity in the Lights and Covers tiles (pick the entity + name field), Vacuum tile name; order and hiding of sidebar icons (tablet/desktop) and the phone dock in the Layout panel (hidden ones go to “More”); the entity list keeps its scroll position after ticking.
- **Studio editor: easier editing** – Undo / Default / Cancel / Save buttons in the Manager right panel (with an unsaved-changes note) instead of the bar on the preview; thinner tile frames, a smaller name/size label (shortened on small tiles). The Media tile scrolls texts that are too long. Lights tile: only light entities to choose (no browser_mod); new **Button** tile for switches, scripts and scenes.
- **Studio on different screens** – the banner (house, clock, weather, forecast) scales to the tile height and hides forecast hours when space is short; the air quality bar is always visible; in the Weather view the “Next hours” heading sits above the list; Studio settings show the right card name.
- **Studio editor: no room** – when resizing or moving would overlap other tiles the frame turns red, the possible part of the change (width or height only) is applied and a hint is shown; the classic room tile adapts to low rows.
- **Wizard: Pulse / Studio choice in the first step** – the style of a new dashboard is chosen right in the Start step (the wizard title shows it); for Studio a note about its own light/dark/auto theme replaces the HA theme picker.
- **School: new items marked in the view** – new grades, messages, tests and homework, timetable changes and absences are marked “NEW” (highlighted grade, subject, entry), and the Overview has a “What’s new” card linking to the tab. New items are counted since the last visit to the School view, independently of the School tab in notifications.
- **Automations view** (Pulse and Studio) – all automations grouped by area, search, All / Enabled / Disabled filter, last triggered time, enable/disable and “Run now” (confirmed with a second tap). In Pulse in the menu, in Studio under “More”.
- **Studio built from tiles (stages 2–4)** – settings for the remaining tiles (Vacuum, Air, Aurora Guard – phones, Calendar – calendars and name days, Notifications – tabs and count) and new tiles: Entity (value or button), Camera (refreshed every 20 s), Media, Thermostat, Energy, Covers and gates, Fuel, School, Alerts (looping marquee). The Studio screensaver can be built from tiles (Studio card with `mode: saver`) with an optional animated weather background; light/dark by time of day, phones go straight back to the dashboard. Until a tile layout is saved, Studio keeps its previous look; the default editor layout reproduces it 1:1 – new Banner tile (house, clock, weather, theme), classic Room style, calendar without background, phone Notifications/Events switch (48×32 grid).
- **Studio built from tiles (stage 1)** – the Studio home screen is a tile grid (tablet/desktop 24×16 without scrolling, phone has its own manual 4-column layout); the Manager has an editor with live preview: drag, resize by the corner, select a tile and edit its properties, add and remove tiles. Tiles with settings: Clock (greeting, date, seconds, with weather), Weather (entities, description, humidity, forecast, animation), Lights (choose entities, Off button), Room (what is shown: temperature, humidity, brightness, presence, lights, climate, media, curtains, artwork). Content scales to the tile size.
- **Tiles layout removed** – replaced by Aurora Studio (the wizard offers Pulse or Studio; the Manager recognises and installs the Studio card).
- **Aurora Studio (test)** – a new, separate card `custom:aurora-studio-card` (file `aurora-studio-card.js`, screen saver `custom:aurora-studio-saver-card`); the Aurora Pulse card no longer contains Studio code. Light or dark cards with sky-blue accents, side bar with all views (Server, History and F1 under “More”), banner with today's name days (household members highlighted), large clock with date and animated weather, room tiles, vacuum, air quality and light switches (long press = brightness and colour window), calendar week from selected calendars with day picker, notifications with All / Alarms / Info / School / Fuel tabs, an Aurora Guard tile with the children's phones status (online, battery, lock, at home). All views and the screen saver in the same style, a phone layout with a bottom bar, own settings (automatic / light / dark theme). Aurora Guard protected by PIN as in Pulse.
- **Tile editing instead of sections** (tablet and desktop): every room and every light is its own tile you drag and resize. Clicking a tile in the preview opens its settings in the panel: room – what it shows (temperature, humidity, brightness, presence, light icon, auto-off, artwork), a custom name and up to 6 extra values from its Home Assistant area; light – controlled entity and name (light tiles can be added and removed); clock – with date / greeting or on its own; weather – temperature, humidity, description; School and Now – number of visible notifications (per tablet / desktop / phone, the rest under “Show more”); House pulse as a whole. All editors (main screen, views, Tiles, screen saver) use a dense 96-column grid with ~10 px cells (gaps between tiles kept), and the tablet / desktop preview uses the full editor width. Previously saved layouts are converted on first edit.
- **Live changes**: the layout is stored in Home Assistant and every open screen rearranges within a second, without reloading.
- **Block contents adapt to the block size**: rooms, clock, weather and school scale to fit completely (a wider rooms block = several columns of tiles); the Now and Lights lists still scroll and only shrink in a very narrow block.
- Without a saved layout the dashboard looks as before.
- **New editor-style Manager**: a large preview on the left, a docked panel with icon tabs (Dashboards, Configuration, Layout, Guard, Cards) and a bottom bar (Save, Undo, dashboard and device pickers, panel position left / bottom / right, open dashboard, save status). Dark glass style with a blue accent and the Inter font.
- **Live preview**: the selected dashboard is shown with real data in a tablet, desktop or phone frame (without the HA sidebar); layout changes appear in it straight away.
- **Layout** is edited directly in the preview, with its settings (device, hidden blocks, grid) in the panel.
- The list also shows Aurora dashboards created outside the Manager (e.g. the main /aurora-pulse) – with preview and layout editing.
- **Live-preview editing**: every change in Configuration (room names, icons, colours and entities, devices, modules, dock, theme) shows straight away in the real dashboard in the preview – before saving. A new dashboard is also previewed live before it is created.
- **Pick an element**: the “Pick” button on the bottom bar – clicking in the preview (room, light, weather, Now, house pulse, dock) opens its settings in the panel.
- **Layout in the preview**: the Layout tab starts the card's own edit mode in the preview (drag, resize, hide blocks); Save and Undo also work from the bottom bar. The schematic grid stays as an option.
- **Adopt into the Manager**: dashboards made outside the Manager (e.g. the main /aurora-pulse) can be adopted and edited in the wizard. Saving changes only the Aurora card and only what you change (other card settings, e.g. the TV guide, and the rest of the dashboard stay); the previous version is backed up (last 10). An adopted dashboard can only be detached from the Manager – it is never deleted from Home Assistant.
- The preview keeps its address (Browser Mod commands do not move it to another page).
- **Free layout of the Tiles main screen**: every tile (weather, school, vacuum, covers, energy, each room), the info bar, the clock and Now are separate blocks – drag, resize, hide; the screen scrolls when there are many tiles. Separate tablet and desktop, independent of the Pulse layout.
- **Screen saver – editing and creating**: greeting, clock with date, temperature, weather, humidity and alerts are separate elements on a screen-fitted grid – drag, resize (contents scale to the field), hide; separate tablet and desktop. Edit in the Manager (Layout → Screen saver, live preview). A dashboard without a saver gets one with “Create screen saver” (a /wygaszacz view with the weather and alerts of the dashboard card); the Manager shows the address for the kiosk app.
- **Free layout of the other views**: room, climate, energy, media, vacuum, school and other views – drag blocks on a 24-column grid and resize them (the view still scrolls), hide and restore them; rooms share one layout or have their own. Edit in the Manager (Layout → pick a view) in the live preview. Separate tablet, desktop and phone (order and visibility on phones).

## 3.21.6 – 2026-12-06

**PL**
- Program TV: okno szczegółów kanału i programu (na telefonie na cały ekran) miało półprzezroczyste tło w motywie standardowym i układzie Kafelki – teraz ma pełne, ciemne tło i jest czytelne.

**EN**
- TV guide: the channel and programme details window (full screen on phones) had a semi-transparent background in the standard theme and the Tiles layout – it now has a solid dark background and is readable.

## 3.21.5 – 2026-12-05

**PL**
- Widok Odkurzacz: podgląd z kamery robota włączany przyciskiem „Włącz podgląd” – obraz na żywo w karcie, gdy integracja udostępnia strumień (odświeżanie widoku go nie przerywa, przycisk pełnego ekranu), w przeciwnym razie zdjęcie co 30 s. Podgląd wyłącza się przyciskiem, po wyjściu z widoku i sam po 5 min; bez włączenia karta nie łączy się z kamerą.

**EN**
- Vacuum view: robot camera preview started with a “Start preview” button – live video in the card when the integration provides a stream (view refreshes do not interrupt it, full-screen button), otherwise a snapshot every 30 s. It stops with a button, when leaving the view and by itself after 5 min; until started the card does not connect to the camera.

## 3.21.4 – 2026-12-05

**PL**
- Formuła 1 (Na żywo): lista ostatnich komunikatów radia zespołów z odtwarzaniem (kierowca, zespół, godzina, transkrypcja, gdy jest).
- Teraz: otwarte drzwi wejściowe pokazują się raz – jako alarm (żółty / czerwony), bez drugiego, zwykłego wpisu.

**EN**
- Formula 1 (Live): list of the latest team radio messages with playback (driver, team, time, transcription when available).
- Now: open front door appears once – as an alert (yellow / red), without a second plain entry.

## 3.21.3 – 2026-12-05

**PL**
- Program TV: dymek po wybraniu programu był biały z białym napisem w motywie standardowym i układzie Kafelki – teraz jest ciemny i czytelny.

**EN**
- TV guide: the message after picking a programme was white text on white in the standard theme and the Tiles layout – it is now dark and readable.

## 3.21.2 – 2026-12-05

**PL**
- Widok Odkurzacz: moc ssania, ilość wody i liczba przejść (gdy integracja je udostępnia, np. EZVIZ Robot Vacuum 0.2); opis błędu robota z przetłumaczonego atrybutu `error`.

**EN**
- Vacuum view: suction power, water level and number of passes (when the integration provides them, e.g. EZVIZ Robot Vacuum 0.2); robot error text from the translated `error` attribute.

## 3.21.1 – 2026-12-05

**PL**
- Aurora Guard: w sekcji „Czas, limity i bezpieczeństwo” widać godzinę ostatniej synchronizacji czasu użycia z telefonem dziecka (w wierszu dziecka i pod wyborem dnia). Gdy raport jest starszy niż ok. 75 min, godzina jest wyróżniona na żółto.

**EN**
- Aurora Guard: the “Time, limits and safety” section shows when the child's phone last synced its usage time (in the child row and under the day picker). If the report is older than about 75 min, the time is highlighted in yellow.

## 3.21.0 – 2026-12-04

**PL**
- **Moduł Odkurzacz** w kreatorze (krok Moduły): wybór odkurzaczy do widoku; bez modułu widok i kafelek odkurzacza się nie pokazują.
- Widok Odkurzacz pokazuje **mapę domu**, gdy integracja ją udostępnia (encja image / camera z mapą tego samego urządzenia, np. Xiaomi Cloud Map Extractor, Roborock); bez mapy sekcja jest ukryta.

**EN**
- **Vacuum module** in the wizard (Modules step): choose the vacuums for the view; without the module the vacuum view and tile are hidden.
- The Vacuum view shows the **house map** when the integration provides one (an image / camera entity with the map of the same device, e.g. Xiaomi Cloud Map Extractor, Roborock); without a map the section is hidden.

## 3.20.0 – 2026-12-04

**PL**
- Nowy widok **Odkurzacz** (dla każdej encji `vacuum`): stan i bateria, przyciski Start/Pauza/Wznów, Stop, Do stacji, Znajdź, wybór trybu sprzątania (encja select tego samego urządzenia), sprzątanie zaznaczonych pokoi (integracja EZVIZ Robot Vacuum) oraz czas pozostały dla części eksploatacyjnych. Odkurzacz w trakcie pracy pojawia się w „Teraz”, a w układzie Kafelki ma własny kafelek ze startem/pauzą i powrotem do stacji. Widok jest w menu „Więcej” (w istniejących dashboardach z Managera po ponownym zapisie).

**EN**
- New **Vacuum** view (for every `vacuum` entity): state and battery, Start/Pause/Resume, Stop, Return to dock, Locate buttons, cleaning mode (select entity of the same device), cleaning of selected rooms (EZVIZ Robot Vacuum integration) and remaining time of consumables. A running vacuum appears in “Now”, and the Tiles layout has its own tile with start/pause and return to dock. The view is in the “More” menu (in existing Manager dashboards after re-saving).

## 3.19.1 – 2026-12-02

**PL**
- Szkoła: nieprzeczytana wiadomość z dziennika liczy się jako „nowa” tylko do pierwszego otwarcia widoku Szkoła na danym urządzeniu. Wcześniej wisiała w „Teraz” i przy Szkole, dopóki dziennik nie oznaczył jej jako przeczytanej (np. przeczytanej na innym koncie).
- Program TV: tło listy kanałów jak w pozostałych widokach (motyw standardowy i układ Kafelki).

**EN**
- School: an unread message from the e-register counts as “new” only until the School view is first opened on that device. Previously it stayed in “Now” and on the School tile until the register marked it as read (e.g. when read on another account).
- TV guide: the channel list background matches the other views (standard theme and Tiles layout).

## 3.19.0 – 2026-12-02

**PL**
- **Układ Kafelki (tablet) dopracowany:** pasek stanów w jednej linii z zegarem (średnia temperatura i wilgotność, zasłony i bramy, energia, powietrze z informacją o pracy oczyszczacza, pozostałe informacje), przewijany, gdy się nie mieści, i klikalny; kolumna „Teraz” tylko z ostrzeżeniami i alarmami, a pod nią ceny paliw; kafelki pokoi otwierają widok pokoju i mają znaczniki (świeci światło, gra TV/radio, pracuje pralka); karta Szkoła (podświetlenie przy terminie do 3 dni); większy dolny pasek nawigacji (bez „Pokoje”, ze „Światłami”), menu Światła i Więcej wysuwane tuż nad paskiem; widoki na cały ekran w kilku kolumnach, ze stałym układem sekcji w pokojach; Puls domu na pełnym ekranie ze strzałką powrotu; uporządkowane Ustawienia; tylko motyw standardowy z wyborem kolorystyki.
- **Pulse (klasyczny):** zegar i Puls domu jako osobne kafelki (tablet i telefon); w kafelku Pulsu ikony kategorii w rogach z opisami problemów, a w środku procent zdrowia domu i wstęga zmieniająca się w znak statusu.
- **Motyw standardowy:** wszystkie kafelki, panele, okna i wygaszacz w jednym, płaskim stylu szkła (jak w układzie Kafelki), jaśniejszy dock, wysuwane panele z tłem motywu.
- Ucięte teksty w kafelkach (tytuły, podpisy) przewijają się zamiast wielokropka; equalizer radia na końcu kafelka.

**EN**
- **Tiles layout (tablet) refined:** status bar in one line with the clock (average temperature and humidity, covers and gates, energy, air with purifier status, other info), scrolling when it does not fit and clickable; the “Now” column shows only warnings and alarms, with fuel prices below; room tiles open the room view and show indicators (light on, TV/radio playing, washer running); School card (highlight when due within 3 days); larger bottom navigation bar (no “Rooms”, with “Lights”), Lights and More menus slide out right above it; full-screen multi-column views with a fixed section layout in rooms; full-screen Home pulse with a back arrow; reorganised Settings; standard theme only, with colour schemes.
- **Pulse (classic):** clock and Home pulse as separate tiles (tablet and phone); in the Pulse tile the category icons sit in the corners with problem labels, and the centre shows a home-health percentage and the ribbon morphing into the status sign.
- **Standard theme:** all tiles, panels, windows and the screensaver use one flat glass style (as in the Tiles layout), a lighter dock, slide-out panels with the theme background.
- Truncated texts in tiles (titles, captions) scroll instead of an ellipsis; the radio equaliser sits at the end of the tile.

## 3.18.3 – 2026-12-01

**PL**
- Układ Kafelki: nagłówek uproszczony – bez napisu „DOM”, statusu i liczby świateł; zegar z datą pod spodem są po prawej, w jednej linii z prawą krawędzią pasków stanu. Z paska stanów usunięto „stan domu” (uwagi) i „multimedia”; pozostałe kafelki wypełniają całą szerokość.

**EN**
- Tiles layout: simplified header – no “HOME” title, status or light count; the clock with the date below it sits on the right, flush with the right edge of the status chips. The “home state” (alerts) and “media” chips were removed from the chip row; the remaining chips fill the full width.

## 3.18.2 – 2026-12-01

**PL**
- Układ Kafelki: z ekranu głównego usunięto karty Światła, Klimat, Multimedia i Pralka (stany nadal widać na pasku u góry i w kolumnie „Teraz”). Zostają pogoda, zasłony i bramy, energia oraz kafelki pokoi.
- Okna widoków w układzie Kafelki otwierają się zawsze na cały ekran, z tym samym tłem co ekran główny (niebo / motyw); kafelki pod oknem są wtedy ukryte.

**EN**
- Tiles layout: the Lights, Climate, Media and Washer cards were removed from the home screen (their state is still in the top chip row and the “Now” column). Weather, curtains and gates, energy and room tiles remain.
- In the Tiles layout view windows always open full screen with the same background as the home screen (sky / theme); the tiles under the window are hidden.

## 3.18.1 – 2026-12-01

**PL**
- Układ Kafelki: okna widoków (Klimat, Multimedia, Energia, pokoje…) otwierają się domyślnie jako **panel boczny** nad dolnym paskiem, więc kafelki na ekranie głównym nie znikają pod pełnoekranowym oknem. Pełny ekran nadal można włączyć w Ustawieniach (Okna widoków na pełnym ekranie).
- Dolny pasek podświetla aktywny widok także po jego otwarciu.

**EN**
- Tiles layout: view windows (Climate, Media, Energy, rooms…) now open as a **side panel** above the bottom bar by default, so the home tiles no longer disappear under a full-screen window. Full screen can still be enabled in Settings (View windows full screen).
- The bottom bar highlights the active view after it opens.

## 3.18.0 – 2026-12-01

**PL**
- Nowy układ ekranu głównego na tablecie: **Kafelki** (alternatywa dla klasycznego Pulse). Nagłówek (tytuł, status, zegar), pasek stanów (uwagi, klimat, światła, multimedia, bramy, energia, powietrze), siatka kart – pogoda, światła, klimat, multimedia, zasłony i bramy, energia, pralka oraz kafelek każdego pokoju – kolumna „Teraz” po prawej i dolny pasek nawigacji z opisami zamiast docka. Korzysta ze wszystkich pokoi, modułów, motywów i widoków Pulse.
- Wybór układu: w kreatorze (krok „Ekran główny”) oraz w Ustawieniach dashboardu (Wygląd → Układ ekranu głównego). W demo („Duży dom”) przełącznik Pulse / Kafelki.

**EN**
- A new tablet home-screen layout: **Tiles** (an alternative to the classic Pulse). Header (title, status, clock), a status chip row (alerts, climate, lights, media, gates, energy, air), a grid of cards – weather, lights, climate, media, curtains and gates, energy, washer and a tile for every room – a “Now” column on the right and a bottom navigation bar with labels instead of the dock. It uses all rooms, modules, themes and views of Pulse.
- Choose it in the wizard (“Home screen” step) or in the dashboard Settings (Appearance → Home screen layout). In the demo (“Big house”) there is a Pulse / Tiles switch.

## 3.17.3 – 2026-12-01

**PL**
- Wygaszacz: poprawione przewijanie alarmów – długość listy jest sprawdzana na bieżąco (także po załadowaniu czcionek i zmianie rozmiaru okna), więc gdy 5 alarmów nie mieści się w linii, przewijają się zamiast zawijać do dwóch rzędów (także w motywie Material You).

**EN**
- Screensaver: fixed alarm scrolling – the list length is now checked continuously (also after fonts load and on window resize), so when 5 alarms do not fit in a line they scroll instead of wrapping into two rows (Material You theme included).

## 3.17.2 – 2026-12-01

**PL**
- Wygaszacz: alarmy i ostrzeżenia są zawsze w jednej linii; gdy się nie mieszczą, **przewijają się automatycznie** (płynna pętla zamiast „+N”).

**EN**
- Screensaver: alarms and warnings stay on a single line; when they do not fit they **scroll automatically** (a smooth loop instead of “+N”).

## 3.17.1 – 2026-12-01

**PL**
- Usunięto wybór położenia docka (u góry, 2 w rzędzie) i opisów docka – kreator i Ustawienia karty znów mają stały dock.
- Ustawienia → Wygląd → **Rozmiar interfejsu** (tablet / desktop): Normalny, Mniejszy (0,75×), Najmniejszy (0,5×). Elementy są mniejsze, a ekran nadal wypełnia całe okno – mieści się więcej kafelków (np. przy wielu pokojach i światłach).

**EN**
- Removed the dock position (top, 2 per row) and dock label options – the wizard and the card Settings have a fixed dock again.
- Settings → Appearance → **Interface size** (tablet / desktop): Normal, Smaller (0.75×), Smallest (0.5×). Elements are smaller while the screen still fills the whole window – more tiles fit (e.g. with many rooms and lights).

## 3.17.0 – 2026-12-01

**PL**
- Kreator, krok „Ekran główny”: **sugestia 2 kafelków pokoi w rzędzie** na tablecie (domyślnie włączona od 6 pokoi). Ustawienie jest zapisywane w dashboardzie; w Ustawieniach karty nie ma już osobnego przełącznika.
- Kreator, krok „Dock i menu”: **domyślne położenie docka** (na dole / z lewej, tablet z lewej w 2 kolumnach, u góry). Przy docku u góry wybierasz **same ikony** albo **same opisy** – ten wybór jest też w Ustawieniach karty (Wygląd → Dock u góry).
- Podgląd w kreatorze uwzględnia dock u góry i 2 kolumny pokoi.

**EN**
- Wizard, “Home screen” step: a **suggestion of 2 room tiles per row** on the tablet (on by default from 6 rooms). It is saved with the dashboard; the card Settings no longer has a separate switch.
- Wizard, “Dock and menu” step: **default dock position** (bottom / left, tablet left in 2 columns, top). With the dock on top you pick **icons only** or **labels only** – the same choice is in the card Settings (Appearance → Dock on top).
- The wizard preview reflects a top dock and 2 room columns.

## 3.16.2 – 2026-12-01

**PL**
- Widok desktop: ekran główny (dock + trzy kolumny) ma węższy, stały obszar i jest wyśrodkowany w oknie przeglądarki z równymi marginesami po bokach (wcześniej na typowych oknach rozciągał się na całą szerokość).

**EN**
- Desktop view: the home screen (dock + three columns) now uses a narrower fixed-width area centred in the browser window with equal side margins (previously it stretched to the full width on typical windows).

## 3.16.1 – 2026-12-01

**PL**
- Ustawienia → Wygląd → **Kafelki pokoi** (tablet): „1 w rzędzie” lub „2 w rzędzie”. Przy dwóch kolumnach kolumna pokoi jest szersza, a kafelki mają stałą wysokość – przydatne przy wielu pokojach.

**EN**
- Settings → Appearance → **Room tiles** (tablet): “1 per row” or “2 per row”. With two columns the rooms column is wider and tiles have a fixed height – useful with many rooms.

## 3.16.0 – 2026-12-01

**PL**
- Ustawienia → Wygląd → **Położenie docka**: na telefonie „Na dole” lub „U góry”; na tablecie „Z lewej”, „Z lewej, 2 w rzędzie” (szeroki dok z dwiema ikonami w linii – przydatny przy wielu skrótach) oraz „U góry” (poziomy pasek). Wybór zapamiętuje urządzenie; wszystkie okna, menu i szuflady dopasowują się do położenia docka.

**EN**
- Settings → Appearance → **Dock position**: on the phone “Bottom” or “Top”; on the tablet “Left”, “Left, 2 per row” (a wider dock with two icons per line – handy with many shortcuts) and “Top” (horizontal bar). The choice is remembered per device; windows, menus and sheets adapt to the dock position.

## 3.15.0 – 2026-11-30

**PL**
- Nowy moduł **Zasłony i bramy** (encje `cover`): widok z zasłonami/roletami, bramą garażową i bramą wjazdową („Na zewnątrz”) – otwórz / zamknij / stop, suwak pozycji, „Odsłoń / Zasłoń wszystkie”. Zasłony i bramy przypisane do pokoju pojawiają się też w widoku tego pokoju. Rodzaj i pokój dobierane są automatycznie i można je poprawić w kroku Moduły.
- **Pralka**: w kroku Dom wskazujesz czujnik statusu (i czas zakończenia) oraz pokój, w którym stoi; status pokazuje się w widoku pokoju.
- **Przepływ energii w pokoju** (np. kotłownia): opcja w edytorze pokoju.
- Przy dużej liczbie świateł na tablecie lista przewija się w swoim bloku, a Puls domu zachowuje miejsce.
- Demo: nowy dashboard „Duży dom” (8 pomieszczeń, termostaty, zasłony, bramy, kotłownia z energią i pralką, głośniki i telewizory) w układzie tabletowym i mobilnym – w całości do odtworzenia w kreatorze.

**EN**
- New **Covers & gates** module (`cover` entities): a view with curtains/blinds, the garage door and the entrance gate (“Outside”) – open / close / stop, position slider, “Open / Close all”. Covers assigned to a room also appear in that room’s view. Kind and room are picked automatically and can be corrected in the Modules step.
- **Washing machine**: in the Home step pick the status sensor (and end time) and the room it stands in; the status shows in the room view.
- **Energy flow in a room** (e.g. boiler room): option in the room editor.
- With many lights on the tablet the list scrolls inside its block and the Home Pulse keeps its space.
- Demo: a new “Big house” dashboard (8 rooms, thermostats, curtains, gates, boiler room with energy and washer, speakers and TVs) in tablet and mobile layouts – fully reproducible in the wizard.

## 3.14.1 – 2026-11-30

**PL**
- Motyw wybrany w kreatorze jest teraz **domyślnym motywem dashboardu**: dashboard uruchamia się z nim od razu (także wygaszacz). Wcześniej wybór na urządzeniu (zapisany wspólnie dla wszystkich dashboardów) potrafił go nadpisać. Teraz wybór w Ustawieniach jest zapamiętywany osobno dla każdego dashboardu, a pozostałe motywy dalej są dostępne w Ustawieniach. Żeby zastosować to w istniejącym dashboardzie, zapisz go ponownie w Managerze.

**EN**
- The theme chosen in the wizard is now the dashboard’s **default theme**: the dashboard starts with it (screensaver included). Previously a choice made on a device (shared by all dashboards) could override it. A choice made in Settings is now remembered per dashboard, and all other themes remain available in Settings. Re-save an existing dashboard in the Manager to apply this.

## 3.14.0 – 2026-11-30

**PL**
- Kreator: odtwarzacze (`media_player`) w pokoju trafiają do kategorii **Multimedia** (z pełnym sterowaniem w widoku pokoju), a nie do ogólnych „Urządzeń”. Istniejące konfiguracje są przenoszone automatycznie.
- Krok „Ekran główny”: realistyczny podgląd telefonu i tabletu (zamiast samego szkieletu) – z prawdziwymi nazwami i kolorami pokoi, światłami, dziećmi, motywem i dokiem; liczby są przykładowe. Telefon pokazuje kolejność bloków, tablet siatkę 3 kolumn.
- Limit urządzeń w pokoju: automatyczna propozycja dobiera do 24 urządzeń (wcześniej 8) i do 12 odtwarzaczy; ręcznie w kroku Pokoje można zaznaczyć dowolną liczbę.

**EN**
- Wizard: media players in a room go to the **Multimedia** category (with full controls in the room view) instead of the generic “Devices”. Existing configurations are migrated automatically.
- “Home screen” step: a realistic phone and tablet preview (instead of a bare skeleton) with your real room names and colours, lights, kids, theme and dock; numbers are sample values. The phone shows block order, the tablet its 3-column grid.
- Devices per room: the automatic proposal now picks up to 24 devices (was 8) and up to 12 players; in the Rooms step you can tick any number manually.

## 3.13.2 – 2026-11-30

**PL**
- Widok mobilny dashboardów z Managera: nagłówki sekcji „Teraz”, „Pokoje” i „Światła” mają te same marginesy co „Szkoła”, więc linie nie wychodzą już poza ekran.

**EN**
- Mobile view of Manager dashboards: the “Now”, “Rooms” and “Lights” section headers now use the same side margins as “School”, so their lines no longer run off the screen.

## 3.13.1 – 2026-11-30

**PL**
- Multimedia: sekcja „Blokada urządzeń” nie pokazuje już telefonów dzieci (przełączników `blokada_telefon_*`) w dashboardach bez Aurora Guard. Pokazuje tylko przełączniki wybrane w kreatorze (krok Moduły → „Blokady urządzeń w Multimediach”, np. telewizor, dekoder); bez wyboru sekcji nie ma.

**EN**
- Multimedia: the “Device locks” section no longer lists children’s phones (`blokada_telefon_*` switches) on dashboards without Aurora Guard. It only shows the switches chosen in the wizard (Modules → “Device locks in Multimedia”, e.g. TV, set-top box); with none selected the section is hidden.

## 3.13.0 – 2026-11-30

**PL**
- Nowy motyw **Glass** („wszystko w szkle”): ciemne, dymione, przezroczyste tafle z silnym rozmyciem tła, jasnymi krawędziami i odblaskiem na ciemnym, rozmytym tle z kolorowymi poświatami; szklany dock, okna, przyciski i ikony; szklane kafelki także w wygaszaczu. Motyw dostępny w kreatorze, w Ustawieniach dashboardu i w demo.
- Okna wysuwane od dołu (Puls, sterowanie światłem, „Więcej”, lista pokoi) chowają się w dół z animacją; naprawa menu „Pokoje”, które po poprzedniej zmianie nie było widoczne; widok Pogoda z animacją pogody w tle karty bieżących warunków.

**EN**
- New **Glass** theme (“everything in glass”): dark smoked, translucent panels with strong background blur, bright edges and a specular highlight over a dark blurred wallpaper with coloured glows; a glass dock, windows, buttons and icons; glass tiles in the screensaver too. Available in the wizard, in the dashboard settings and in the demo.
- Windows that slide in from the bottom (Pulse, light control, “More”, rooms list) slide back down with an animation; fixed the “Rooms” menu that was invisible after the previous change; the Weather view has the weather animation in the background of the current-conditions card.

## 3.12.2 – 2026-11-30

**PL**
- Okna wysuwane od dołu (Puls domu, sterowanie światłem, menu „Więcej”, lista pokoi) mają animację zamykania: chowają się w dół (na tablecie za prawą krawędź), a tło zanika.
- Widok Pogoda: karta z bieżącymi warunkami ma w tle animację pogody (słońce, chmury, deszcz, śnieg, mgła, błyskawice, gwiazdy w nocy) – ten sam efekt co na kafelku pogody na ekranie głównym.

**EN**
- Windows that slide in from the bottom (Home pulse, light control, “More” menu, rooms list) have a closing animation: they slide back down (on the tablet behind the right edge) and the backdrop fades.
- Weather view: the card with the current conditions has the weather animation as its background (sun, clouds, rain, snow, fog, lightning, stars at night), the same effect as on the weather tile on the home screen.

## 3.12.1 – 2026-11-30

**PL**
- Dashboardy tworzone w Managerze, widok tabletowy: układ jak w głównym Pulsie (trzy kolumny: pogoda, szkoła i „Teraz” po lewej, zegar, Puls i światła na środku, pokoje po prawej). Wcześniej sztywna siatka rozciągała kartę pogody i zostawiała puste miejsca. Ukrywanie bloków nadal działa. Po aktualizacji dodatku otwórz dashboard w Managerze i zapisz go ponownie.
- Naprawa linii przy opisach sekcji („Pokoje”, „Teraz”, „Światła”) w tym układzie oraz kolejności bloków na telefonie.
- Kreator: obszary „na zewnątrz” (taras, ogród, garaż…) służą tylko jako czujniki zewnętrzne i nie tworzą pokoju; pomijane są zdublowane urządzenia o tej samej nazwie w pokoju (np. gniazdko i gniazdko_2); czujniki baterii telefonów (nazwa „… Battery level”) nie są domyślnie sprawdzane; podgląd adresu dashboardu poprawnie zamienia polskie litery.

**EN**
- Dashboards created in the Manager, tablet view: the same layout as the main Pulse (three columns: weather, school and “Now” on the left, clock, Pulse and lights in the middle, rooms on the right). The fixed grid used to stretch the weather card and leave gaps. Hiding blocks still works. After updating the add-on, open the dashboard in the Manager and save it again.
- Fixed the lines next to section labels (“Rooms”, “Now”, “Lights”) in this layout and the order of blocks on the phone.
- Wizard: “outdoor” areas (terrace, garden, garage…) are used only as outdoor sensors and do not create a room; duplicate devices with the same name in a room (e.g. a socket and socket_2) are skipped; phone battery sensors (named “… Battery level”) are not checked by default; the dashboard address preview converts Polish letters correctly.

## 3.12.0 – 2026-11-30

**PL**
- Nowe moduły opcjonalne w kreatorze: **Termostaty** i **Przepływ energii**.
  - **Termostaty** (encje `climate`): termostat przypisujesz do pokoju w kroku Pokoje (albo jako dodatkowy w kroku Moduły). Powstaje widok **Ogrzewanie** (temperatura, nastawa +/−, tryb pracy, tryby wstępne, wskaźnik „grzeje”) oraz karta termostatu w widoku pokoju.
  - **Przepływ energii**: wybierasz czujniki mocy sieci, produkcji PV, baterii (moc i stan naładowania), zużycia domu (puste = wyliczane) i liczniki dzienne kWh oraz znak mocy sieci i baterii. Widok **Energia** pokazuje animowany przepływ mocy (PV, sieć, bateria, dom), samowystarczalność, sumy dzienne i wykresy 24 h.
- W demo dostępne wymyślone termostaty i przepływ energii.

**EN**
- New optional modules in the wizard: **Thermostats** and **Energy flow**.
  - **Thermostats** (`climate` entities): assign a thermostat to a room in the Rooms step (or as an extra one in the Modules step). It adds a **Heating** view (temperature, +/- setpoint, mode, presets, a “heating” indicator) and a thermostat card in the room view.
  - **Energy flow**: choose the power sensors for grid, PV, battery (power and state of charge), home consumption (empty = calculated) and daily kWh counters, plus the sign of the grid and battery power. The **Energy** view shows an animated power flow (PV, grid, battery, home), self-sufficiency, daily totals and 24 h charts.
- The demo includes made-up thermostats and energy flow.

## 3.11.2 – 2026-11-29

**PL**
- Tablet, okna widoków jako panel boczny: otwarcie innego widoku z docka lub menu zastępuje poprzedni (strzałka wstecz zamyka panel), a przycisk „Dom” zamyka wszystkie widoki i panele naraz.
- Naprawa: widok „Historia dnia” był pusty. Dziennik zdarzeń (ruch, drzwi, alarmy, pralka, jakość powietrza z ostatnich 24 h) jest teraz pobierany przez samą kartę z logbooka HA, bez zewnętrznego skryptu; lista encji pochodzi z konfiguracji lub, gdy jej brak, z pokoi i czujników domu.
- Dock: ikona „Wydarzenia” podświetla się, gdy otwarty jest kalendarz. Zamykanie okna widoku ma krótką animację: okno chowa się za prawą krawędź.
- Tablet, widok pełnoekranowy: tło po bokach okna ma kolor wybranego motywu (Material You i pozostałe), a nie motywu standardowego.

**EN**
- Tablet, views as a side panel: opening another view from the dock or menu replaces the previous one (the back arrow closes the panel), and the “Home” button closes all views and panels at once.
- Fix: the “Day history” view was empty. The event log (motion, doors, alarms, washer, air quality from the last 24 h) is now loaded by the card itself from the HA logbook, without an external script; the entity list comes from the configuration or, if missing, from the rooms and the home sensors.
- Dock: the “Events” icon is highlighted while the calendar is open. Closing a view window has a short animation: the window slides out behind the right edge.
- Tablet, full-screen view: the background at the sides of the window now uses the selected theme (Material You and the others), not the standard theme.

## 3.11.1 – 2026-11-29

**PL**
- Wstęga w pierścieniu Pulsu: znacznie mniej migających kropek (14 zamiast 70), a w trybie oszczędnym brak.

**EN**
- The ribbon in the Pulse ring: far fewer twinkling dots (14 instead of 70), none in the economy mode.

## 3.11.0 – 2026-11-29

**PL**
- Kafelki pokoi na ekranie głównym: **kontur pokoju** – duża ikona pomieszczenia (sofa, czapka kucharska, prysznic, drzwi, tulipan, pad, łóżko, biurko, dom) rysowana cienką kreską w górnym rogu kafelka; mocniej świeci, gdy ktoś jest w pokoju lub pali się światło. Mała ikona z nagłówka zniknęła, a jej miejsce zajął **znacznik obecności** (zielona świecąca kropka, gdy ktoś jest w pokoju, szara, gdy pusto; pokoje bez czujnika obecności nie mają znacznika). Kafelki na telefonie są nieco wyższe niż wcześniej; na tablecie kafelki wypełniają całą wysokość kolumny, mają większy kontur, a przycisk automatu świateł jest w prawym dolnym rogu. Kontur nie zasłania temperatury ani wilgotności.

**EN**
- Room tiles on the home screen: a **room outline** – a large thin-line icon of the room (sofa, chef hat, shower, door, tulip, gamepad, bed, desk, house) in the tile's top corner; it glows brighter when someone is in the room or a light is on. The small header icon is gone and a **presence marker** (a glowing green dot when someone is in the room, grey when empty; rooms without a presence sensor have no marker) takes its place. The phone tiles are slightly taller than before; on the tablet the tiles fill the full column height, have a larger outline and the light-automation button sits in the bottom-right corner. The outline never covers the temperature or humidity.

## 3.10.0 – 2026-11-29

**PL**
- Formuła 1: nowa zakładka **Na żywo** (otwiera się sama podczas sesji): status sesji, okrążenie i czas do końca, flaga na torze (tor wolny / żółta / VSC / SC / czerwona), klasyfikacja z oponami, odstępami do lidera i poprzednika, ostatnim czasem i znacznikiem PIT, najszybsze okrążenie, komunikaty dyrekcji wyścigu, pogoda na torze i ostatnie radio zespołu. Dane z integracji F1 Sensor (live timing); w demo – wymyślony wyścig.

**EN**
- Formula 1: new **Live** tab (opens by itself during a session): session status, lap and time remaining, track flag (clear / yellow / VSC / SC / red), classification with tyres, gaps to the leader and the car ahead, last lap time and a PIT marker, fastest lap, race control messages, track weather and the latest team radio. Data from the F1 Sensor integration (live timing); the demo uses a made-up race.

## 3.9.0 – 2026-11-29

**PL**
- Aurora Guard: w oknie „dane konfiguracji telefonu” widać kod numeratora `*#*#4827#*#*`, który otwiera aplikację na telefonie dziecka, gdy jej ikona jest ukryta (ściąga).

**EN**
- Aurora Guard: the “phone configuration data” window shows the dialer code `*#*#4827#*#*` that opens the app on the child's phone when its icon is hidden (a cheat sheet).

## 3.8.4 – 2026-11-29

**PL**
- Ekran główny na telefonie (sekcja „Teraz”): gdy jest więcej niż 2 komunikaty o wadze średniej lub ważnej, wyświetlane są wszystkie, a komunikaty o niskiej wadze chowają się pod „Pokaż jeszcze”. W pozostałych przypadkach obowiązuje dotychczasowy limit 2. Dotyczy wszystkich motywów.

**EN**
- Phone home screen (“Now” section): when there are more than 2 medium or important messages, all of them are shown and low-weight messages are hidden under “Show more”. Otherwise the existing limit of 2 applies. Applies to all themes.

## 3.8.3 – 2026-11-29

**PL**
- Material You: kafelki ostrzeżeń mają kolor wg wagi (bursztynowy – ostrzeżenie, czerwony – alarm), a nie wszystkie czerwone.

**EN**
- Material You: warning tiles are coloured by severity (amber for warnings, red for alarms) instead of all being red.

## 3.8.2 – 2026-11-29

**PL**
- Material You: ikona świateł w doku podświetla się na żółto, gdy świeci się jakieś światło (jak w pozostałych motywach).

**EN**
- Material You: the lights icon in the dock is highlighted in yellow when any light is on (like in the other themes).

## 3.8.1 – 2026-11-29

**PL**
- Wygaszacz: kafelki z powiadomieniami przejmują styl wybranego motywu Pulse (także Material You i jego kolorystykę); pogodowe tło i animacje zostają bez zmian.

**EN**
- Screensaver: the notification tiles adopt the style of the selected Pulse theme (including Material You and its colour variant); the weather background and animations are unchanged.

## 3.8.0 – 2026-11-29

**PL**
- Wygaszacz w motywie Material You jest w całości w stylu Material: niebo wg pogody i pory dnia (płaski gradient), zegar i kafelki w wybranej kolorystyce oraz animacje pogody jako płaskie figury w naturalnych kolorach (żółte słońce z pulsującymi kręgami, szare chmury-pigułki, niebieskie krople, białe płatki, gwiazdy). Pozostałe motywy zmieniają tylko kafelki.
- Material You: 11 wersji kolorystycznych (dodane: błękitny, żółty, czerwony, indygo, grafit).

**EN**
- The Material You screensaver is fully Material-styled: tonal background, clock and tiles in the chosen colour variant, and weather animations as flat shapes (sun with pulsing rings, pill clouds, drops, flakes, stars). Other themes change only the tiles.
- Material You: 11 colour variants (added: cyan, yellow, red, indigo, graphite).

## 3.7.1 – 2026-11-29

**PL**
- Układ desktop: zwarty i wyśrodkowany, cały interfejs powiększony na dużych ekranach (×1,2 / ×1,4 / ×1,75).
- Czystsze tła kafelków na ekranie głównym (bez kolorowych plam w pokojach, lżejsze cienie).
- „Dom na TV” w Multimediach: urządzenia z opcji `tvHome` w konfiguracji dashboardu; kafelek znika, gdy lista jest pusta.

**EN**
- Desktop layout: compact and centred, the whole interface scaled up on large screens (×1.2 / ×1.4 / ×1.75).
- Cleaner tile backgrounds on the home screen (no coloured blobs in rooms, lighter shadows).
- “Home on TV” in Multimedia: devices come from the `tvHome` dashboard option; the tile is hidden when the list is empty.

## 3.7.0 – 2026-11-29

**PL**
- Nowy motyw **Material You** (styl Androida 12+): tonalne powierzchnie, mocno zaokrąglone kafelki, pasek nawigacji z „pigułką” aktywnej pozycji, przełączniki jak w Androidzie, bez poświat i szkła. Sześć wersji kolorystycznych (fiolet, niebieski, zielony, róż, pomarańcz, morski) wybierasz w Ustawieniach dashboardu, w tym samym stylu co kolorystykę motywu Standardowego. Kafelki menu „Więcej” też mają styl Material You. Motyw wybierasz w kreatorze (krok Start) albo w Ustawieniach.
- Układ na komputerze: na dużych ekranach (od 1500 px) szersze kolumny, większy Puls i okna, podświetlanie kafelków po najechaniu myszą, cienkie paski przewijania, niższe okna dostają mniejszy Puls.

**EN**
- New **Material You** theme (Android 12+ look): tonal surfaces, large rounded tiles, navigation bar with an active “pill”, Android-style switches, no glow or glass effects. Six colour variants (violet, blue, green, rose, orange, teal) are chosen in the dashboard settings, styled like the Standard theme's colour scheme. The “More” menu tiles use the style too. Pick the theme in the wizard (Start step) or in the settings.
- Desktop layout: on large screens (1500 px and up) wider columns, a bigger Pulse and windows, hover highlights, thin scrollbars; short windows get a smaller Pulse.

## 3.6.0 – 2026-11-28

**PL**
- **Kreator „Urządzenia Guard”** (nowa zakładka w nagłówku): lista telefonów i tabletów pod kontrolą Aurora Guard oraz prosty kreator dodawania kolejnego urządzenia (nazwa → powiadomienia i dashboardy → podsumowanie → dane do wpisania w aplikacji). Tworzy w HA pomocniki, listy Local To-do, czujniki z webhooka, automatyzacje i aktualizuje raport tygodniowy; urządzenia dodane kreatorem można usunąć.
- Widok Guard: nieaktualna instrukcja w kafelku „Czas, limity i bezpieczeństwo” (jak ustawić godziny ciszy nocnej i lekcji) wskazuje teraz sekcję „Harmonogram blokady”.
- W wydaniu są też zmiany opisane niżej w 3.5.0 (dzienny limit telefonu, edytor harmonogramu, okna dzieci, kłódki, znaczniki, pełny ekran widoków na tablecie, mapa, animacje menu).

**EN**
- **“Guard devices” wizard** (new tab in the header): a list of the phones and tablets under Aurora Guard and a simple wizard to add another device (name → notifications and dashboards → summary → data to enter in the app). It creates the helpers, Local To-do lists, webhook sensors and automations in HA and updates the weekly report; devices added by the wizard can be removed.
- Guard view: the outdated hint in the “Time, limits and security” tile (how to set quiet hours and lessons) now points to the “Blocking schedule” section.
- The release also contains the changes described below under 3.5.0 (daily phone limit, schedule editor, children's blocks, padlocks, markers, full-screen views on the tablet, map, menu animations).

## 3.5.0 – 2026-11-28

**PL**
- Widok Guard: **dzienny limit telefonu** (wył. / 1 / 1,5 / 2 / 3 / 4 godz.) przy każdym dziecku. Po przekroczeniu (z bonusem) cały telefon blokuje się do północy albo do zwiększenia limitu lub bonusu; prośba o czas pokazuje wtedy „+15 / +30 min”. Wymaga pól `guard_limit_telefonu_<id>`, `guard_limit_blok_<id>` i automatyzacji z repozytorium Aurora Guard.
- Widok Guard, kafel „Telefony dzieci”: przy każdym dziecku **ikona kłódki** – czerwona (cały telefon zablokowany), bursztynowa (blokada aplikacji) albo zielona otwarta (bez blokady).
- Widok Guard: w każdej sekcji (telefony dzieci, lokalizacja, czas i limity, harmonogram) **opcje każdego dziecka są osobnym oknem rozwijalnym** (kategorie są domyślnie rozwinięte, a okna dzieci zwinięte).
- Widok Guard: **edytor harmonogramu blokady** (sekcja „Harmonogram blokady”, dla administratora po kodzie rodzica): godziny „od–do” ciszy nocnej (cały telefon, także przez północ) i lekcji (aplikacje z listy) osobno dla dni roboczych i weekendu – zapisywane w harmonogramach HA `guard_noc_<id>` i `guard_lekcje_<id>`. Przełącznik harmonogramu jest zielony, gdy włączony, i czerwony, gdy wyłączony.

**EN**
- Guard view: a **daily phone limit** (off / 1 / 1.5 / 2 / 3 / 4 h) for each child. Once exceeded (with bonus) the whole phone locks until midnight or until the limit or bonus is raised; a request for time then offers “+15 / +30 min”. Needs the `guard_limit_telefonu_<id>` and `guard_limit_blok_<id>` fields and the automation from the Aurora Guard repository.
- Guard view, “Children's phones” tile: a **padlock icon** for each child – red (whole phone locked), amber (app lock on) or open green (no lock).
- Guard view: in every section (children's phones, location, time and limits, schedule) **each child's options are a separate collapsible block** (the sections are expanded by default, the children's blocks collapsed).
- Guard view: a **blocking schedule editor** (the “Blocking schedule” section, for an administrator after the parent code): “from–to” hours of the night quiet time (whole phone, also across midnight) and lessons (apps on the list), separately for weekdays and weekends – saved in the HA schedules `guard_noc_<id>` and `guard_lekcje_<id>`. The schedule switch is green when on and red when off.

## 3.4.1 – 2026-11-28

**PL**
- Widok Guard: usunięto przełącznik „Blokada reklam (DNS)” (dodany w 3.4.0) – funkcja została wycofana razem z Aurora Guard 2.9.2.

**EN**
- Guard view: removed the “Ad blocking (DNS)” switch (added in 3.4.0) – the feature was withdrawn together with Aurora Guard 2.9.2.

## 3.4.0 – 2026-11-28

**PL**
- Widok Guard: przełącznik **„Blokada reklam (DNS)”** w ustawieniach aplikacji dziecka – włącza w telefonie Prywatny DNS z filtrem reklam (wymaga Aurora Guard 2.9.0, pola `input_boolean.guard_reklamy_<id>` i jednorazowo uprawnienia nadanego przez adb albo ręcznego ustawienia Prywatnego DNS). Pod przyciskiem widać, czy blokada jest aktywna na telefonie (atrybut `dns`, Guard 2.9.1).

**EN**
- Guard view: an **“Ad blocking (DNS)”** switch in the child's app settings – turns on Private DNS with an ad filter on the phone (needs Aurora Guard 2.9.0, the `input_boolean.guard_reklamy_<id>` field and a one-time permission via adb or setting Private DNS by hand). Below the button you can see whether the block is active on the phone (`dns` attribute, Guard 2.9.1).

## 3.3.0 – 2026-11-28

**PL**
- Mapa pełnoekranowa w widoku Guard: **przełącznik jasna / ciemna mapa** (ikona w nagłówku). Domyślnie jasna, wybór jest zapamiętywany na urządzeniu.
- Mapa: czytelne znaczniki (inicjał dziecka zamiast ucinanego imienia, kolorowe kropki przy przyciskach wyboru) i większa strzałka powrotu; w nagłówku **dokładność lokalizacji** (±N m, a powyżej 100 m ostrzeżenie „pozycja przybliżona”).
- Menu „Więcej”: **krótsze animacje** – kafelki pojawiają się ok. dwa razy szybciej.
- Tablet: widoki (poza ekranem głównym) **otwierają się na pełny ekran** (zawartość wyśrodkowana, boczny dock na wierzchu okna). W Ustawieniach → Wygląd można wybrać „Panel boczny” zamiast pełnego ekranu; wybór jest zapamiętywany na urządzeniu.
- Ustawienia: przełączniki „Wstęga we wszystkich motywach”, „Wstęga zamienia się w znak statusu” i „Okna widoków na pełnym ekranie” mają ten sam wygląd co pozostałe wiersze z przełącznikiem.
- Guard: **prośba o więcej czasu** – po „Odmów” (i po przyznaniu czasu) dziecko dostaje komunikat na telefonie („Rodzic odrzucił Twoją prośbę…” / „Rodzic dodał Ci +15 min”).
- Guard: przy prośbie o czas dla **ręcznie zablokowanej aplikacji** przyciski „Odblokuj 15 / 30 min” (zamiast „+15/+30 min”, które działały tylko dla limitów); blokada wraca po upływie czasu. Wymaga Aurora Guard 2.8.0 i pola `input_text.guard_odblokuj_<id>`.
- Guard: przy prośbie o czas **przy zablokowanym całym telefonie** zamiast „+15/+30 min” jest przycisk **„Odblokuj telefon”** (w Pulse i w powiadomieniu na telefonie rodzica); dziecko dostaje komunikat.
- Guard: sekcja **„Blokady teraz”** pokazuje, które aplikacje są zablokowane ręcznie przez rodzica, a które z powodu wyczerpanego limitu czasu (z użyciem i bonusem).

**EN**
- Full-screen map in the Guard view: a **light / dark map switch** (icon in the header). Light by default; the choice is remembered on the device.
- Map: readable markers (the child's initial instead of a clipped name, colour dots on the selector buttons) and a larger back arrow; the header shows the **location accuracy** (±N m, with a “position approximate” warning above 100 m).
- “More” menu: **shorter animations** – the tiles appear about twice as fast.
- Tablet: views (except the home screen) **open full screen** (content centred, side dock on top of the window). Settings → Appearance lets you choose the “Side panel” instead; the choice is remembered on the device.
- Settings: the “Ribbon in all themes”, “Ribbon turns into the status sign” and “Views in full screen” switches now look like the other switch rows.
- Guard: **request for more time** – after “Deny” (and after granting time) the child gets a message on the phone (“Your parent declined…” / “Your parent added +15 min”).
- Guard: for a request on an app **blocked by hand**, “Unlock 15 / 30 min” buttons (instead of “+15/+30 min”, which only applied to time limits); the block returns when the time is up. Needs Aurora Guard 2.8.0 and the `input_text.guard_odblokuj_<id>` field.
- Guard: for a request made **while the whole phone is locked**, the “+15/+30 min” buttons are replaced by an **“Unlock phone”** button (in Pulse and in the notification on the parent's phone); the child gets a message.
- Guard: a **“Blocks now”** section shows which apps are blocked manually by the parent and which because the time limit ran out (with usage and bonus).

## 3.2.1 – 2026-11-28

**PL**
- Mapa pełnoekranowa w widoku Guard: poprawiony układ na telefonie – widać wszystkie przyciski wyboru dziecka (nazwy klas kolidowały ze stylami kalendarza).

**EN**
- Full-screen map in the Guard view: fixed the phone layout – all child selector buttons are visible (class names clashed with the calendar styles).

## 3.2.0 – 2026-11-28

**PL**
- Widok **Aurora Guard**: **mapa na pełnym ekranie** (telefon i tablet) – przycisk „Mapa na pełnym ekranie” przy lokalizacji; mapa Home Assistanta z pozycjami telefonów dzieci, przełączana między wszystkimi i pojedynczym dzieckiem (poza HA – mapa OpenStreetMap).

**EN**
- **Aurora Guard** view: **full-screen map** (phone and tablet) – a “Full-screen map” button in the location section; the Home Assistant map shows the children’s phones, switchable between all and one child (outside HA – an OpenStreetMap embed).

## 3.1.1 – 2026-11-27

**PL**
- Karta Aurora Pulse: **procent jasności** na kafelkach włączonych świateł z regulacją jasności (i w widoku pokoju).

**EN**
- Aurora Pulse card: **brightness percentage** on the tiles of lights that are on and dimmable (and in the room view).

## 3.1.0 – 2026-11-27

**PL**
- **Moduły opcjonalne** (nowy krok kreatora): Radio, Program TV, Zadania, Formuła 1 i Aurora Guard włączasz przy tworzeniu dashboardu. Przy każdym jest notatka z wymaganiami (integracje, karty, a dla Guard – aplikacja Android na telefonie dziecka i konfiguracja w HA) oraz informacja, czy Manager to wykrył. Dashboard podstawowy działa bez nich.
- Notatki modułów Radio i Program TV wskazują integracje z wbudowanymi kartami (ha-radio-pl, ha-tv-guide) – osobna karta nie jest potrzebna.
- Dodatek zawiera jedną, samodzielną kartę `aurora-pulse-card.js`; karta bazowa Aurory (`pastel-home-card.js`) nie jest już potrzebna.

**EN**
- **Optional modules** (new wizard step): Radio, TV guide, Tasks, Formula 1 and Aurora Guard are chosen when creating a dashboard. Each has a note with its requirements (integrations, cards and, for Guard, the Android app on the child’s phone plus Home Assistant setup) and whether the Manager detected them. The basic dashboard works without them.
- The add-on ships a single self-contained `aurora-pulse-card.js`; the Aurora base card (`pastel-home-card.js`) is no longer needed.

## 3.0.12 – 2026-11-27

**PL**
- Publiczna wersja kart nie zawiera już rzutu mieszkania ani żadnych danych z instalacji autora.

**EN**
- The public card build no longer contains a floor plan or any data from the author’s installation.

## 3.0.11 – 2026-11-27

**PL**
- Dalsze oczyszczenie wersji publicznej kart: usunięto z niej nazwy pokoi i telefonów z instalacji autora (rzut mieszkania, mapowanie asystenta głosowego).

**EN**
- Further cleanup of the public card build: room and phone names from the author’s installation (floor plan, voice-assistant mapping) were removed.

## 3.0.10 – 2026-11-27

**PL**
- Wersja publiczna kart jest teraz w pełni neutralna: usunięto z niej domyślne dane rzutu 3D mieszkania, nazwy encji i kalendarzy szkolnych z instalacji autora. Nie zmienia to działania dashboardów tworzonych w konfiguratorze.

**EN**
- The public card build is now fully neutral: default 3D floor-plan data, entity names and school-calendar names from the author’s installation were removed. Dashboards created in the configurator behave the same.

## 3.0.9 – 2026-11-25

**PL**
- Karta Pulse v131: **wysyłanie wiadomości na panele w pokojach** (MQTT) – w widoku pokoju sekcja „Panel w pokoju” oraz skrót w widoku Aurora Guard; szybkie teksty, historia, opcja zamiany polskich znaków.
- Konfigurator: w edycji pokoju opcjonalne pole „Panel w pokoju – temat MQTT”.

**EN**
- Pulse card v131: **sending messages to room panels** (MQTT) – a “Panel in the room” section in the room view and a shortcut in the Aurora Guard view; quick texts, history, an option to strip Polish diacritics.
- Configurator: optional “Room panel – MQTT topic” field in the room editor.

## 3.0.8 – 2026-11-25

**PL**
- Motyw **Hologram**: Puls domu to wersja 3D standardowego pulsu – pierścień z **4 łuków** (uwagi, powietrze, światła, komfort) w perspektywie, z grubością (ekstruzja), połyskiem, kolorem i długością jak w wersji płaskiej, na siatce podłogi; znaczniki kategorii na łukach, dotknięcie łuku otwiera szczegóły. Karta Pulse v130.

**EN**
- **Hologram** theme: the Home pulse is a 3D version of the standard pulse – a ring of **4 arcs** (alerts, air, lights, comfort) in perspective, with thickness (extrusion), gloss, colour and length as in the flat version, over a floor grid; category markers sit on the arcs and tapping an arc opens its details. Pulse card v130.

## 3.0.7 – 2026-11-25

**PL**
- Motyw **Hologram**: Puls domu pokazuje teraz **parametry zdrowia domu** zamiast pokoi (te są już po prawej): uwagi, światła (włączone/wszystkie), powietrze (PM2.5), klimat (średnia temperatura), baterie (najniższy poziom), łączność (urządzenia online). Każdy parametr to szklana tuba z kolumną wypełnioną do wartości na skali, kolorem stanu i podpisem; dotknięcie otwiera szczegóły. Karta Pulse v128.

**EN**
- **Hologram** theme: the Home pulse now shows **house health metrics** instead of rooms (already listed on the right): alerts, lights (on/total), air quality (PM2.5), climate (average temperature), batteries (lowest level), connectivity (devices online). Each metric is a glass tube filled to its value on a scale, with a status colour and label; tapping opens details. Pulse card v128.

## 3.0.6 – 2026-11-25

**PL**
- Motyw **Hologram**: Puls domu to teraz trójwymiarowa platforma z **kolumnami pokoi** – wysokość kolumny = temperatura, kolor = stan (miętowy OK, żółty/czerwony poza progami temperatury i wilgotności), podstawa świeci przy obecności lub włączonym świetle; dotknięcie kolumny otwiera pokój. Rysowane statycznie przy zmianie danych (bez animacji). Znaczniki kategorii obok liczby uwag. Karta Pulse v126.

**EN**
- **Hologram** theme: the Home pulse is now a 3D platform with **room columns** – column height = temperature, colour = status (mint OK, amber/red outside the temperature and humidity thresholds), the base glows when someone is present or a light is on; tapping a column opens the room. Drawn statically when data changes (no animation). Category markers next to the alert count. Pulse card v126.

## 3.0.5 – 2026-11-25

**PL**
- Motyw **Hologram**: Puls domu jako trójwymiarowy pierścień widma (animowane kolce wzdłuż elipsy, neonowe fioletowe i miętowe pierścienie, siatka podłogi) – jak na wizualizacji; w pozostałych motywach Puls bez zmian. Karta Pulse v123.

**EN**
- **Hologram** theme: the Home pulse is a 3D spectrum ring (animated spikes along an ellipse, neon violet and mint rings, floor grid) as in the mock-up; other themes keep the regular pulse. Pulse card v123.

## 3.0.4 – 2026-11-25

**PL**
- Nowy motyw **Hologram** (grafitowe szklane kafelki, miętowo-fioletowa poświata, neonowe pierścienie pod Pulsem domu, pływające bokeh) – dostępny w konfiguratorze. Karta Pulse v121: automatyka świateł także w widoku pokoju, widok Aurora Guard (blokady telefonów dzieci, w tym cały telefon).

**EN**
- New **Hologram** theme (graphite glass tiles, mint-violet glow, neon rings under the Home pulse, floating bokeh) – available in the configurator. Pulse card v121: light automation also inside the room view, Aurora Guard view (children's phone locks, including whole-phone lock).

## 3.0.3 – 2026-11-25

**PL**
- Wykrywanie integracji (TV Guide, Radio PL, F1) po wpisach konfiguracji w Home Assistant, a nie tylko po encjach – widok **Program TV** był błędnie wyszarzony, bo TV Guide nie tworzy encji. Dla Programu TV wymagany jest też plik listy kanałów `www/jarvis/tv-guide-config.json` (powód podawany w konfiguratorze).

**EN**
- Integration detection (TV Guide, Radio PL, F1) now uses Home Assistant config entries instead of entities only – the **TV guide** view was wrongly greyed out because TV Guide creates no entities. The TV view also needs the channel list file `www/jarvis/tv-guide-config.json` (the reason is shown in the configurator).

## 3.0.2 – 2026-11-25

**PL**
- Konfigurator: wybrane czujniki baterii, które są niedostępne (np. stare urządzenia Browser mod), są teraz **widoczne na liście** (wcześniej były ukryte, ale nadal sprawdzane); ostrzeżenie i przycisk „Usuń je z listy”.

**EN**
- Configurator: selected battery sensors that are unavailable (e.g. stale Browser mod devices) are now **shown in the list** (before they were hidden yet still checked); a warning and a “Remove them from the list” button.

## 3.0.1 – 2026-11-25

**PL**
- Konfigurator: nowa sekcja **„Co sprawdzać (alarmy i uwagi)”** – kategorie do włączenia/wyłączenia (baterie, brak łączności urządzeń kluczowych, klimat, drzwi, powietrze i filtr, pranie, przerwy w dostawie, ostrzeżenia pogodowe).
- Lista **czujników baterii z wyszukiwarką**; domyślnie pomijane są baterie niedostępne oraz tabletów, telefonów i przeglądarek (Browser mod), które dawały fałszywe alarmy.
- Karta Aurora Pulse (v114): obsługa filtrów `checks` i `ignore`; **poprawka**: dashboard bez własnej konfiguracji (np. Twój główny) nie przejmuje już ustawień innego dashboardu otwartego w tej samej sesji (to powodowało nagły wysyp alarmów po utworzeniu dashboardu testowego). Wygaszacz ma własne ustawienia.

**EN**
- Configurator: new **“What to check (alarms and notices)”** section – categories you can switch on/off (batteries, connectivity of key devices, climate, front door, air and filter, laundry, outages, weather warnings).
- **Battery sensor list with search**; unavailable batteries and those of tablets, phones and browsers (Browser mod) are skipped by default – they used to cause false alarms.
- Aurora Pulse card (v114): supports `checks` and `ignore` filters; **fix**: a dashboard without its own configuration (e.g. your main one) no longer inherits the settings of another dashboard opened in the same session (which caused a sudden flood of alarms after creating a test dashboard). The screensaver has its own settings.

## 3.0.0 – 2026-11-24

**PL**
- Dodatek przebudowany od nowa: **konfigurator dashboardów Aurora Pulse** (6 kroków: start, pokoje, dom, ekran główny, dock i menu, zapis) zamiast edytora układu.
- Wybór encji dla każdego pomieszczenia (czujniki i urządzenia) oraz encji wspólnych (pogoda, PM2.5, drzwi, gaz, zalanie, alarm, kalendarze, światła, Radio, baterie, F1).
- Ekran główny: widoczność i kolejność bloków; dock telefonu (do 3 skrótów), pasek boczny tabletu i zawartość menu „Więcej” – konfigurowalne.
- Domyślny motyw i kolorystyka dashboardu ustawiane w Managerze (użytkownik może zmienić na swoim urządzeniu).
- Dodatek zawiera neutralną kartę bazową Aurory (`pastel-home-card.js`) i `aurora-pulse-card.js`; instalacja i aktualizacja kart jako zasobów Lovelace (z pominięciem kart zainstalowanych inną drogą).
- Lista dashboardów z konfiguracją, usuwaniem (także z Home Assistanta); dashboardy z kreatora 2.x pozostają dostępne.
- Kopie zapasowe zostały (uproszczone grupy: dashboardy, karty, motywy). Usunięto stary edytor Aurory/Pastela, kreator 2.x i instalację z wbudowanej kopii.
- Karta Aurora Pulse (v113): konfigurowalny dock i menu „Więcej”, motywy tematyczne, poprawka układu telefonu w dashboardach z konfiguratora.

**EN**
- The add-on has been rebuilt from scratch: an **Aurora Pulse dashboard configurator** (6 steps: start, rooms, home, home screen, dock & menu, save) replaces the layout editor.
- Per-room entity selection (sensors and devices) and shared entities (weather, PM2.5, door, gas, flood, alarm, calendars, lights, Radio, batteries, F1).
- Home screen block visibility and order; phone dock (up to 3 shortcuts), tablet sidebar and “More” menu content are configurable.
- Default dashboard theme and colour scheme set in the Manager (users can still change them on their own device).
- Bundles a neutral Aurora base card (`pastel-home-card.js`) and `aurora-pulse-card.js`; cards are installed/updated as Lovelace resources (cards installed another way are left alone).
- Dashboard list with configure, open and delete (also from Home Assistant); dashboards from the 2.x wizard remain available.
- Backups kept (simplified groups: dashboards, cards, themes). Removed the old Aurora/Pastel editor, the 2.x wizard and install-from-bundled-copy.
- Aurora Pulse card (v113): configurable dock and “More” menu, themed backgrounds, fix for the phone layout in configurator-made dashboards.

## Aurora Pulse card changes shipped with 3.0.0 / Zmiany karty Aurora Pulse w 3.0.0

**PL**
- **Motywy:** Matrix, Jarvis, Vice City, Wiosna, Lato, Jesień, Zima, Kosmos, Zorza polarna, Głębia (animowane tła i cząsteczki) oraz Świąteczny; wybór w Ustawieniach, kolorystyka tylko dla motywu Standardowego (+ 18 zestawów kolorów); wygaszacz dopasowuje zegar i kafelki do motywu.
- **Telefon:** światła w docku (panel „Światła” z „Zgaś wszystkie”), sekcje „Teraz” i „Szkoła” ograniczone do 2 kafelków z rozwijaniem, pokoje w siatce 2 kolumn, kafelki półprzezroczyste, animacja wejścia okien, mniej glitchy przy przewijaniu (pauza animacji, izolacja warstw, tło bez paralaksy w motywach).
- **Kalendarz:** dodawanie wydarzeń (także cyklicznych: codziennie/co tydzień/co miesiąc/co rok, dni tygodnia, koniec), usuwanie (jednego wystąpienia, kolejnych lub całej serii), widok miesiąca.
- **F1:** pełne klasyfikacje kierowców i zespołów oraz wyniki wyścigu z pozycjami startowymi.
- **Ustawienia:** wybór potoku asystenta, progi alarmów temperatury i wilgotności, motyw.
- **Pozostałe:** widok Zadania (listy dzieci, „Do zrobienia”, blokada urządzeń), Program TV, strona „Dom” na TV (DashCast, sterowanie pilotem), poprawki lamp (kolorowe suwaki, biel), tytuły radia zsynchronizowane z dźwiękiem.

**EN**
- **Themes:** Matrix, Jarvis, Vice City, Spring, Summer, Autumn, Winter, Space, Northern lights, Deep sea (animated backgrounds and particles) plus Christmas; chosen in Settings, colour schemes only for the Standard theme (+ 18 schemes); the screensaver follows the theme.
- **Phone:** lights in the dock (“Lights” sheet with “Turn off all”), “Now” and “School” limited to 2 tiles with expand, 2-column room grid, translucent tiles, sheet entrance animation, fewer scroll glitches (paused animations, isolated layers, static background in themes).
- **Calendar:** add events (including recurring: daily/weekly/monthly/yearly, weekdays, end), delete (single occurrence, following or whole series), month view.
- **F1:** full driver and constructor standings and race results with grid positions.
- **Settings:** assistant pipeline picker, temperature/humidity alert thresholds, theme.
- **Other:** Tasks view (kids’ lists, “To do”, device locking), TV guide, “Home” page on TV (DashCast, remote-controlled), light fixes (colour sliders, white), radio titles synced with audio.

## 2.5.1 – 2026-11-20
- Zakładka „Do zrobienia” w widoku Zadania. / “To do” tab inside the Tasks view.

## 2.5.0 – 2026-11-20
- Karta Aurora Pulse: widok Zadania, blokada urządzeń, dodawanie wydarzeń, Program TV, motyw świąteczny. / Aurora Pulse card: Tasks view, device locking, adding events, TV guide, Christmas theme.

## 2.4.x – 2026-11-19
- Kreator nowego dashboardu (Pastel / Aurora / Aurora Pulse), instalacja karty Pulse jako zasobu, ostrzeżenia po utworzeniu. / New-dashboard wizard (Pastel / Aurora / Aurora Pulse), Pulse card installed as a resource, post-create warnings.

## 2.3.0 – 2026-11-14
- Edytor układu Aurory (kolejność, rozmiar i widoczność sekcji, tablet i telefon), przełącznik Aurora/Pastel. / Aurora layout editor (order, size and visibility of sections, tablet and phone), Aurora/Pastel switch.

## 2.0.0 – 2.2.1 – 2026-11-09
- Pierwsze wydania: edytor Aurory, widoki Szkoła i Transport, kopie zapasowe, instalacja. / First releases: Aurora editor, School and Transport views, backups, installation.
