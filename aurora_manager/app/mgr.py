"""Aurora Manager 3.x: tworzenie dashboardow Aurora Pulse. Konfigurator wybiera encje (pokoje, dom), blok ekranu glownego, dock i menu "Wiecej",
motyw i kolorystyke; manager buduje z tego karte `custom:aurora-pulse-card` (cfg + layout + nav + theme + scheme) i zapisuje dashboard w HA."""
import asyncio, hashlib, json, os, re, shutil, time
import wizard
import ha as dp

DATA = os.environ.get('JM_DATA', '/data')
DIR = os.path.join(DATA, 'dashboards')
OLD_DIR = os.path.join(DATA, 'newdash')          # rekordy kreatora z wersji 2.x (odczyt)
HERE = os.path.dirname(os.path.abspath(__file__))
ASSETS = os.path.join(HERE, 'assets')
CONF = os.environ.get('HUD_CONFIG_DIR', '/config')
CARDS = ('aurora-pulse-card.js', 'aurora-studio-card.js')   # Aurora Pulse i osobna karta Aurora Studio
AUR_CARDS = ('custom:aurora-pulse-card', 'custom:aurora-studio-card')

CHECKS = ['bat', 'offline', 'climate', 'door', 'air', 'wash', 'utility', 'weather']
THEMES = ['auto', 'off', 'xmas', 'matrix', 'jarvis', 'vice', 'spring', 'summer', 'autumn', 'winter', 'space', 'aurora', 'deep', 'holo', 'material', 'glass']
BLOCKS = [('clock', 'Zegar i data', 'mdi:clock-outline'), ('weather', 'Pogoda', 'mdi:weather-partly-cloudy'), ('pulse', 'Puls domu', 'mdi:heart-pulse'),
          ('now', 'Teraz (alarmy i ostrzeżenia)', 'mdi:play-circle-outline'), ('school', 'Szkoła', 'mdi:school-outline'), ('rooms', 'Pokoje', 'mdi:sofa-outline'), ('lights', 'Światła', 'mdi:lightbulb-group-outline')]
# widoki: id -> (nazwa, ikona); dostepnosc liczona z encji w HA
VIEWS = [('kalendarz', 'Kalendarz', 'mdi:calendar-month-outline'), ('pogoda', 'Pogoda', 'mdi:weather-partly-cloudy'), ('klimat', 'Klimat', 'mdi:thermometer'), ('powietrze', 'Powietrze', 'mdi:leaf'),
         ('baterie', 'Baterie', 'mdi:battery-heart-variant'), ('multimedia', 'Multimedia', 'mdi:play-box-outline'), ('szkola', 'Szkoła', 'mdi:school-outline'), ('radio', 'Radio', 'mdi:radio'),
         ('tv', 'Program TV', 'mdi:television-guide'), ('ogrzewanie', 'Ogrzewanie', 'mdi:thermostat'), ('bramy', 'Zasłony i bramy', 'mdi:gate'), ('odkurzacz', 'Odkurzacz', 'mdi:robot-vacuum'), ('energia', 'Energia', 'mdi:lightning-bolt-circle'), ('zadania', 'Zadania', 'mdi:format-list-checks'), ('f1', 'Formuła 1', 'mdi:flag-checkered'), ('asystent', 'Asystent', 'mdi:creation'),
         ('ustawienia', 'Ustawienia', 'mdi:cog-outline')]
# moduly opcjonalne: wybierane przy tworzeniu dashboardu; wymagaja dodatkowych integracji lub aplikacji (notatka "need" pokazywana w kreatorze)
MODULES = [
    {'id': 'radio', 'name': 'Radio', 'icon': 'mdi:radio', 'views': ['radio'],
     'desc': 'Widok radia internetowego (RMF ON, Eurozet i inne): stacje, ostatnio grane, wybór odtwarzacza.',
     'need': 'Wymaga integracji „Radio RMF ON i ZET” (HACS: github.com/jaque66/ha-radio-pl) – karta radio-pl-card jest w niej wbudowana i ładuje się sama. Odtwarzacze wybierasz poniżej.'},
    {'id': 'tv', 'name': 'Program TV', 'icon': 'mdi:television-guide', 'views': ['tv'],
     'desc': 'Program telewizyjny z przełączaniem kanałów na dekoderze lub telewizorze.',
     'need': 'Wymaga integracji „TV guide” (HACS: github.com/dariuszpaluch/ha-tv-guide) – karta tv-guide jest w niej wbudowana. Dodatkowo plik www/jarvis/tv-guide-config.json z listą kanałów (i encją dekodera, jeśli kanały mają się przełączać).'},
    {'id': 'termostaty', 'name': 'Termostaty', 'icon': 'mdi:thermostat', 'views': ['ogrzewanie'],
     'desc': 'Widok Ogrzewanie: termostaty pokoi (temperatura, nastawa +/-, tryb pracy, tryby wstępne) oraz karta termostatu w widoku pokoju.',
     'need': 'Wymaga encji climate w Home Assistant (np. Generic Thermostat, Tado, Netatmo, Z-Wave, Zigbee, Shelly). Termostat przypisujesz do pokoju w kroku Pokoje albo poniżej jako dodatkowy.'},
    {'id': 'energia', 'name': 'Przepływ energii', 'icon': 'mdi:lightning-bolt-circle', 'views': ['energia'],
     'desc': 'Widok Energia: animowany przepływ mocy między siecią, fotowoltaiką, baterią i domem, samowystarczalność, sumy dzienne i wykresy 24 h.',
     'need': 'Wymaga czujników mocy (W lub kW): przynajmniej sieć albo produkcja PV; opcjonalnie bateria (moc i stan naładowania), zużycie domu oraz liczniki energii dziennej (kWh). Znak mocy sieci i baterii ustawiasz poniżej.'},
    {'id': 'odkurzacz', 'name': 'Odkurzacz', 'icon': 'mdi:robot-vacuum', 'views': ['odkurzacz'],
     'desc': 'Widok odkurzacza: stan i bateria, start / pauza / stop / do stacji / znajdź, tryb sprzątania, sprzątanie wybranych pokoi, części eksploatacyjne oraz mapa domu, jeśli integracja ją udostępnia. Pracujący odkurzacz pojawia się w „Teraz”.',
     'need': 'Wymaga encji vacuum (np. EZVIZ Robot Vacuum, Roborock, Xiaomi, Valetudo). Mapa pojawi się, gdy integracja ma encję image lub camera z mapą tego samego urządzenia (np. Xiaomi Cloud Map Extractor, Roborock).'},
    {'id': 'bramy', 'name': 'Zasłony i bramy', 'icon': 'mdi:gate', 'views': ['bramy'],
     'desc': 'Widok zasłon, rolet, bramy garażowej i bramy wjazdowej: otwórz / zamknij / stop, pozycja, grupy „Otwórz / Zamknij wszystkie”. Zasłony i bramy przypisane do pokoju są też w jego widoku.',
     'need': 'Wymaga encji cover (rolety, zasłony, bramy – integracje np. Somfy, Shelly, Tuya, Zigbee). Rodzaj (zasłona / garaż / brama) i pokój dobierane są z nazwy i klasy urządzenia – możesz je poprawić poniżej.'},
    {'id': 'zadania', 'name': 'Zadania', 'icon': 'mdi:format-list-checks', 'views': ['zadania'],
     'desc': 'Listy zadań dzieci z zatwierdzaniem przez rodzica.',
     'need': 'Wymaga list zadań (integracja Local To-do) o nazwach todo.zadania_<dziecko>. Bez nich widok będzie pusty.'},
    {'id': 'f1', 'name': 'Formuła 1', 'icon': 'mdi:flag-checkered', 'views': ['f1'],
     'desc': 'Następny wyścig, klasyfikacje, wyniki i transmisja na żywo.',
     'need': 'Wymaga integracji „F1 Sensor” (HACS) – encje sensor.f1_*.'},
    {'id': 'guard', 'name': 'Aurora Guard', 'icon': 'mdi:shield-lock-outline', 'views': ['guard'],
     'desc': 'Blokowanie aplikacji i całego telefonu dziecka z poziomu dashboardu, limity czasu, lokalizacja, tryb nocny.',
     'need': 'Wymaga aplikacji Android „Aurora Guard” na telefonie dziecka (github.com/jaque66/aurora-guard, plik APK z wydania). Konfigurację w Home Assistant (pomocniki, listy, szablony webhooka, automatyzacje) tworzy kreator w zakładce „Urządzenia Guard” – tam też dodasz kolejne urządzenia.'},
]
MOD_VIEWS = {v: m['id'] for m in MODULES for v in m['views']}
DOCK_EXTRA = [('lights', 'Światła', 'mdi:lightbulb-group-outline'), ('rooms', 'Pokoje', 'mdi:sofa-outline'), ('events', 'Wydarzenia', 'mdi:calendar-clock-outline')]
DEF_NAV = {'dock': ['lights', 'events'], 'tdock': ['rooms', 'klimat', 'multimedia', 'events', 'pogoda', 'powietrze'], 'menu': []}


BAT_JUNK = re.compile(r'browser_mod|browser|tablet|tab10|panel|telefon|phone|kiosk|companion|ipad|laptop|pc_|battery[_ ]?level', re.I)   # baterie urzadzen z przegladarka/tabletow: zwykle niedostepne, generuja falszywe alarmy


def slug(s):
    return wizard.slug(s)


PAL = ['lav', 'peach', 'butter', 'rose', 'sky', 'aqua', 'mint', 'sand']
ICONS = [(r'salon|dzienny|living', 'mdi:sofa'), (r'kuchn', 'mdi:chef-hat'), (r'sypial', 'mdi:bed'), (r'łazien|lazien|toalet|wc', 'mdi:shower-head'), (r'przedpok|korytarz|hol|wiatrołap', 'mdi:door-open'),
         (r'biur|gabinet|praco', 'mdi:desk'), (r'gara', 'mdi:garage'), (r'ogr|taras|balkon', 'mdi:flower'), (r'dziec|pokój|pokoj', 'mdi:teddy-bear')]
DEVICON = {'light': 'mdi:lightbulb-outline', 'switch': 'mdi:power-socket-eu', 'media_player': 'mdi:television', 'fan': 'mdi:fan', 'cover': 'mdi:blinds'}


def _icon(name):
    n = name.lower()
    return next((ic for rx, ic in ICONS if re.search(rx, n)), 'mdi:home-outline')


def _uniq(devs):
    """Pomija duplikaty urzadzen o tej samej nazwie w pokoju (HA tworzy np. light.x i light.x_2 dla jednego gniazdka)."""
    seen, out = set(), []
    for d in devs:
        k = re.sub(r'\W+', '', d[1].lower())
        if k in seen: continue
        seen.add(k); out.append(d)
    return out


def propose_cfg(area_ids):
    """Pokoje z wybranych obszarow HA: czujniki temperatury/wilgotnosci/swiatla/obecnosci i urzadzenia + wspolne encje (pogoda, PM2.5, kalendarze, baterie)."""
    inv = wizard.inventory()
    sel = [a for a in inv['areas'] if a['id'] in set(area_ids or []) and not wizard.OUTDOOR_RX.search(a['name'])]   # obszary zewnetrzne to czujniki zewnetrzne, nie pokoje
    rooms, used = [], set()
    for i, a in enumerate(sel):
        E = a['entities']
        pick = lambda f: next((e['id'] for e in E if f(e)), '')
        rid = wizard.slug(a['name']).replace('-', '_')[:20]; k = 2
        while rid in used:
            rid = '%s_%d' % (wizard.slug(a['name']).replace('-', '_')[:18], k); k += 1
        used.add(rid)
        devs = [e for e in E if e['domain'] in ('light', 'switch', 'fan', 'cover')]   # odtwarzacze trafiaja do osobnej kategorii Multimedia (r['mp'])
        devs.sort(key=lambda e: ('light', 'switch', 'fan', 'cover').index(e['domain']))
        rooms.append({'id': rid, 'name': a['name'][:24], 'icon': _icon(a['name']), 'c': PAL[i % len(PAL)],
                      't': pick(lambda e: e['domain'] == 'sensor' and e['dc'] == 'temperature'), 'h': pick(lambda e: e['domain'] == 'sensor' and e['dc'] == 'humidity'),
                      'lux': pick(lambda e: e['domain'] == 'sensor' and e['dc'] == 'illuminance'),
                      'occ': pick(lambda e: e['domain'] == 'binary_sensor' and e['dc'] in ('motion', 'occupancy', 'presence')),
                      'climate': pick(lambda e: e['domain'] == 'climate'),
                      'dev': _uniq([[e['id'], wizard.short(e['name'], a['name']), DEVICON.get(e['domain'], 'mdi:power')] for e in devs])[:24],
                      'mp': list(dict.fromkeys(e['id'] for e in E if e['domain'] == 'media_player'))[:12]})
    allents = [e for a in inv['areas'] for e in a['entities']] + inv.get('unassigned', [])
    first = lambda f: next((e['id'] for e in allents if f(e)), '')
    cfg = {'rooms': rooms, 'out': {'t': '', 'h': '', 'weather': first(lambda e: e['domain'] == 'weather')},
           'pm': first(lambda e: e['domain'] == 'sensor' and e['dc'] == 'pm25'),
           'purifier': first(lambda e: e['domain'] == 'fan' and re.search(r'purif|oczysz|air', e['id'] + e['name'], re.I)),
           'bats': [e['id'] for e in allents if e['domain'] == 'sensor' and e['dc'] == 'battery'][:40],
           'cal': [s['entity_id'] for s in dp.api('states') if s['entity_id'].startswith('calendar.')][:6]}
    return cfg




def _domains():
    """Domeny integracji, ktore maja wpis konfiguracji w HA (wykrywanie integracji bez wlasnych encji, np. TV Guide)."""
    async def run():
        ws = await dp.ws_connect(); c = dp.Conn(ws)
        try:
            return (await c.call({'type': 'config_entries/get'}))['result']
        finally:
            await ws.close()
    try:
        return {e['domain'] for e in asyncio.run(run())}
    except Exception:
        return set()


def _states():
    return {s['entity_id']: s for s in dp.api('states')}


def _cover_kind(e):
    t = (e['id'] + ' ' + e['name']).lower()
    if e.get('dc') == 'garage' or re.search(r'gara[zż]', t): return 'garage'
    if e.get('dc') == 'gate' or re.search(r'bram|gate|furtk|wjazd', t): return 'gate'
    return 'curtain'


def catalog():
    """Obszary HA z encjami i listy kandydatow do wyboru (pogoda, czujniki, kalendarze...) oraz dostepnosc widokow."""
    inv = wizard.inventory(); st = _states()
    areas = []
    for a in inv['areas']:
        E = [{'id': e['id'], 'name': e['name'], 'domain': e['domain'], 'dc': e['dc']} for e in a['entities'] if e['domain'] in ('light', 'switch', 'media_player', 'fan', 'cover', 'climate', 'sensor', 'binary_sensor', 'automation')
             and (e['domain'] not in ('sensor', 'binary_sensor') or e['dc'] in ('temperature', 'humidity', 'illuminance', 'motion', 'occupancy', 'presence'))]
        if E:
            areas.append({'id': a['id'], 'name': a['name'], 'entities': E, 'outdoor': bool(wizard.OUTDOOR_RX.search(a['name']))})
    allv = inv['unassigned'] + [e for a in inv['areas'] for e in a['entities']]
    JUNK2 = re.compile(r'permit|screen|saver|tablet|tab10|bridge|muffl|doorbell|hdmi|sync|satellite|voice|update|restart|identify|reboot|usb|mute|pipeline|do_not_disturb|child_lock|led$|browser_mod|panel', re.I)
    pick = lambda f, av=True: sorted(({'id': e['id'], 'name': e['name']} for e in allv if f(e) and (not av or (st.get(e['id']) or {}).get('state') != 'unavailable') and not (e['domain'] in ('switch', 'media_player', 'fan') and JUNK2.search(e['id'] + ' ' + e['name']))), key=lambda x: x['name'].lower())
    fn = lambda s: ({'id': s['entity_id'], 'name': s['attributes'].get('friendly_name', s['entity_id'])})
    G = {'weather': pick(lambda e: e['domain'] == 'weather'), 'temp': pick(lambda e: e['domain'] == 'sensor' and e['dc'] == 'temperature'), 'hum': pick(lambda e: e['domain'] == 'sensor' and e['dc'] == 'humidity'),
         'pm': pick(lambda e: e['domain'] == 'sensor' and e['dc'] in ('pm25', 'pm2_5')), 'purifier': pick(lambda e: e['domain'] == 'fan'),
         'door': pick(lambda e: e['domain'] == 'binary_sensor' and e['dc'] in ('door', 'window', 'opening', 'garage_door')), 'gas': pick(lambda e: e['domain'] == 'binary_sensor' and e['dc'] in ('gas', 'smoke', 'carbon_monoxide')),
         'flood': pick(lambda e: e['domain'] == 'binary_sensor' and e['dc'] == 'moisture'), 'battery': pick(lambda e: e['domain'] == 'sensor' and e['dc'] == 'battery', False),
         'calendar': pick(lambda e: e['domain'] == 'calendar'), 'media': pick(lambda e: e['domain'] == 'media_player'), 'light': pick(lambda e: e['domain'] in ('light', 'switch')),
         'alarm': pick(lambda e: e['domain'] in ('select', 'input_select', 'sensor') and re.search(r'alarm', e['id'] + e['name'], re.I)), 'alarmsw': pick(lambda e: e['domain'] in ('switch', 'input_boolean') and re.search(r'alarm', e['id'] + e['name'], re.I)),
         'todo': pick(lambda e: e['domain'] == 'todo'), 'vacuum': pick(lambda e: e['domain'] == 'vacuum', False), 'wash': pick(lambda e: e['domain'] in ('sensor', 'binary_sensor', 'select') and re.search(r'pralk|wash', e['id'] + e['name'], re.I)), 'locks': pick(lambda e: e['domain'] in ('input_boolean', 'switch') and re.search(r'blokad|lock', e['id'] + e['name'], re.I) and not re.search(r'telefon|phone|child|dzieci|guard|door|zamek', e['id'] + e['name'], re.I)), 'climate': pick(lambda e: e['domain'] == 'climate'),
         'power': pick(lambda e: e['domain'] == 'sensor' and e['dc'] == 'power'), 'soc': [x for x in pick(lambda e: e['domain'] == 'sensor' and e['dc'] == 'battery') if not BAT_JUNK.search(x['id'] + ' ' + x['name'])], 'energy': pick(lambda e: e['domain'] == 'sensor' and e['dc'] == 'energy')}
    amap = {e['id']: a['name'] for a in inv['areas'] for e in a['entities']}; aout = {a['name'] for a in inv['areas'] if wizard.OUTDOOR_RX.search(a['name'])}
    G['covers'] = sorted(({'id': e['id'], 'name': e['name'], 'k': _cover_kind(e), 'area': '' if amap.get(e['id'], '') in aout else amap.get(e['id'], '')} for e in allv if e['domain'] == 'cover' and (st.get(e['id']) or {}).get('state') != 'unavailable'), key=lambda x: x['name'].lower())
    for b in G['battery']:
        b['state'] = (st.get(b['id']) or {}).get('state', '')
        b['junk'] = bool(BAT_JUNK.search(b['id'] + ' ' + b['name']))
    has = lambda pre: any(i.startswith(pre) for i in st)
    dom = _domains()
    tvcfg = os.path.isfile(os.path.join(CONF, 'www', 'jarvis', 'tv-guide-config.json'))
    ok = lambda c, why='': {'ok': bool(c), 'why': '' if c else why}
    V = {'kalendarz': ok(G['calendar'], 'brak kalendarzy'), 'pogoda': ok(G['weather'], 'brak encji pogody'), 'klimat': ok(True), 'powietrze': ok(G['pm'] or G['purifier'], 'brak czujnika PM2.5 / oczyszczacza'),
         'baterie': ok(G['battery'], 'brak czujników baterii'), 'multimedia': ok(G['media'], 'brak odtwarzaczy'), 'szkola': ok(has('calendar.szkola_') or has('sensor.szkola_'), 'brak integracji Vulcan (kalendarze szkola_*)'),
         'radio': ok('sensor.radio_pl_now_playing' in st or 'radio_pl' in dom, 'brak integracji Radio PL'), 'tv': ok('tv_guide' in dom and tvcfg, 'brak integracji TV Guide' if 'tv_guide' not in dom else 'brak pliku www/jarvis/tv-guide-config.json (lista kanałów)'),
         'ogrzewanie': ok(G['climate'], 'brak encji climate'), 'energia': ok(G['power'], 'brak czujników mocy'), 'zadania': ok(G['todo'], 'brak list zadań (todo)'), 'bramy': ok(G['covers'], 'brak encji cover'), 'odkurzacz': ok(G['vacuum'], 'brak odkurzacza (encji vacuum)'), 'f1': ok('sensor.f1_next_race' in st or 'f1_sensor' in dom, 'brak integracji F1'), 'asystent': ok(True), 'ustawienia': ok(True)}
    M = {'odkurzacz': V['odkurzacz'], 'bramy': V['bramy'], 'termostaty': V['ogrzewanie'], 'energia': V['energia'], 'radio': V['radio'], 'tv': V['tv'], 'zadania': V['zadania'], 'f1': V['f1'],
         'guard': ok('sensor.aurora_guard_' in ' '.join(st) or any(i.startswith('input_boolean.blokada_telefon_') for i in st), 'nie wykryto helperów ani czujników Aurora Guard')}
    return {'areas': areas, 'g': G, 'views': V, 'modules': M, 'cards': cards_state()}


def _slugn(s):
    return wizard.slug(s)[:20].replace('-', '_')


def propose(area_ids):
    """Poczatkowa konfiguracja z wybranych obszarow: pokoje + wspolne encje; wszystko mozna potem poprawic w konfiguratorze."""
    cfg = propose_cfg(area_ids)
    JUNK = re.compile(r'permit|screen|saver|tablet|tab10|bridge|alarm|muffl|doorbell|hdmi|sync|satellite|voice|update|restart|identify|reboot|power$|pralka|usb|browser_mod|panel', re.I)
    for r in cfg['rooms']:
        r['dev'] = [d for d in r['dev'] if not JUNK.search(d[0] + ' ' + d[1])][:24]
        r['mp'] = [m for m in r.get('mp', []) if not JUNK.search(m)][:12]
    cat = catalog()
    g = cat['g']
    # czujniki zewnetrzne: z obszaru "na zewnatrz" jesli jest
    inv = wizard.inventory()
    for a in inv['areas']:
        if wizard.OUTDOOR_RX.search(a['name']):
            cfg['out']['t'] = cfg['out']['t'] or next((e['id'] for e in a['entities'] if e['domain'] == 'sensor' and e['dc'] == 'temperature'), '')
            cfg['out']['h'] = cfg['out']['h'] or next((e['id'] for e in a['entities'] if e['domain'] == 'sensor' and e['dc'] == 'humidity'), '')
    cfg['vacuums'] = [x['id'] for x in g.get('vacuum', [])]
    cfg['covers'] = [{'e': x['id'], 'n': wizard.short(x['name'], x['area'] or '') if x['k'] == 'curtain' else x['name'][:22], 'k': x['k'], 'r': x['area'] if x['k'] != 'gate' else ''} for x in g.get('covers', [])]
    cfg['bats'] = [b['id'] for b in g['battery'] if b['state'] not in ('unavailable', 'unknown', '') and not b['junk']]
    cfg['checks'] = {k: True for k in CHECKS}; cfg['ignore'] = []
    cfg.update({'door': (g['door'] or [{'id': ''}])[0]['id'], 'gas': (g['gas'] or [{'id': ''}])[0]['id'], 'floodK': (g['flood'] or [{'id': ''}])[0]['id'], 'floodL': (g['flood'][1:2] or [{'id': ''}])[0]['id'],
                'alarm': '', 'alarmSw': '', 'radioPlayers': [], 'media': {'active': '', 'radio': '', 'tvs': []}, 'todo': {'editors': [], 'viewers': []},
                'f1': {'on': False}, 'cal': [x['id'] for x in g['calendar'] if not x['id'].startswith('calendar.szkola_')][:6]})
    cfg['lightsOff'] = [d[0] for r in cfg['rooms'] for d in r['dev'] if d[0].split('.')[0] in ('light', 'switch')]
    seen, tvs = set(), []
    for e in g['media']:
        if re.search(r'tv|telewiz|dekoder|stick|chromecast|android', e['id'] + e['name'], re.I) and e['name'] not in seen:
            seen.add(e['name']); tvs.append([e['id'], e['name'][:22], 'mdi:television'])
    cfg['media']['tvs'] = tvs[:4]
    nav = json.loads(json.dumps(DEF_NAV))
    ok = cat['views']
    nav['tdock'] = [v for v in nav['tdock'] if v in ('rooms', 'events') or ok.get(v, {}).get('ok')]
    nav['menu'] = [v[0] for v in VIEWS if ok[v[0]]['ok'] and v[0] not in ('ustawienia', 'asystent') and v[0] not in MOD_VIEWS]
    cfg['f1'] = {'on': False}; cfg['guard'] = []
    return {'cfg': cfg, 'nav': nav, 'modules': [], 'modcfg': {'radioPlayers': [], 'guard': []}, 'blocks': {'order': [b[0] for b in BLOCKS], 'hide': [] if ok['szkola']['ok'] else ['school']}, 'views': ok}


def _derive(cfg):
    """Pola, ktore karta liczy z pokoi (listy temperatur/wilgotnosci, urzadzenia kontrolowane, baterie)."""
    c = json.loads(json.dumps(cfg))
    R = c.get('rooms') or []
    for r in R:
        r.setdefault('c', 'lav'); r.setdefault('icon', 'mdi:home-outline'); r['id'] = r.get('id') or _slugn(r.get('name', 'pokoj'))
        for k in ('t', 'h', 'lux', 'occ'):
            r.setdefault(k, '')
        r['dev'] = r.get('dev') or []; r['mp'] = list(r.get('mp') or [])
        for d in [d for d in r['dev'] if d[0].startswith('media_player.')]:   # stare konfiguracje: odtwarzacze z "Urzadzen" do "Multimediow"
            r['dev'].remove(d)
            if d[0] not in r['mp']: r['mp'].append(d[0])
    c['temps'] = [[r['name'].upper()[:12], r['t']] for r in R if r.get('t')]
    c['hums'] = [[r['name'].upper()[:12], r['h']] for r in R if r.get('h')]
    c.setdefault('humMin', 35); c.setdefault('humMax', 60)
    key = [[x, True] for x in (c.get('gas'), c.get('floodK'), c.get('floodL'), c.get('door'), c.get('alarm')) if x]
    key += [[x, False] for x in [c.get('pm'), c.get('purifier')] + [r.get('occ') for r in R] if x]   # urzadzenia pokoi nie generuja uwag o braku lacznosci
    c['offline'] = key
    c.setdefault('bats', []); c.setdefault('cal', []); c.setdefault('calDays', 2); c.setdefault('pipeline', ''); c.setdefault('warn', '')
    c.setdefault('wash', {'status': '', 'end': '', 'idle': [], 'phase': {}}); c.setdefault('server', {'nodes': [], 'guests': [], 'storages': []})
    c.setdefault('tab', {'bat': '', 'chg': ''}); c.setdefault('reminders', []); c.setdefault('remSlots', []); c.setdefault('remWarn', 3); c.setdefault('events', []); c.setdefault('fuel', [])
    c.setdefault('deviceLocks', []); c.setdefault('covers', []); c.setdefault('climates', []); c.setdefault('energy', None); c.setdefault('radioPlayers', []); c.setdefault('todo', {'editors': [], 'viewers': []}); c.setdefault('f1', {'on': False}); c.setdefault('media', {'active': '', 'radio': '', 'tvs': []})
    return c


def layout(blocks, w=1280, h=800):
    """Uklad karty: tablet (siatka 12 kolumn, 3 kolumny tresci) i telefon (kolejnosc + ukryte)."""
    hide = [b for b in (blocks.get('hide') or [])]
    order = [b for b in (blocks.get('order') or []) if b in dict((x[0], 1) for x in BLOCKS)] or [b[0] for b in BLOCKS]
    order += [b[0] for b in BLOCKS if b[0] not in order]
    w = max(240, int(w or 1280)); h = max(240, int(h or 800))
    cols = 12; R = max(6, min(10, round(h / (w / cols))))
    ph = max(3, R - 4); lh = max(1, R - 1 - ph); wh = 2 if R >= 7 else 1
    sh = max(1, (R - wh) * 3 // 5); nh = max(1, R - wh - sh)
    tb = {'weather': dict(x=0, y=0, w=3, h=wh), 'school': dict(x=0, y=wh, w=3, h=sh), 'now': dict(x=0, y=wh + sh, w=3, h=nh), 'clock': dict(x=3, y=0, w=6, h=1),
          'pulse': dict(x=3, y=1, w=6, h=ph), 'lights': dict(x=3, y=1 + ph, w=6, h=lh), 'rooms': dict(x=9, y=0, w=3, h=R)}
    return {'v': 1, 'res': [w, h], 'tablet': {'native': True, 'cols': cols, 'rows': R, 'blocks': tb, 'hide': hide}, 'phone': {'order': order, 'hide': hide}}   # native: tablet uklada bloki jak glowny Puls (3 kolumny), blocks to zapas dla starszych kart


def apply_modules(d):
    """Zwraca (cfg, nav) po uwzglednieniu modulow: wylaczone moduly znikaja z menu/docku i z konfiguracji."""
    mods = d.get('modules')
    cfg = json.loads(json.dumps(d['cfg'])); nav = json.loads(json.dumps(d.get('nav') or {}))
    if mods is None:   # rekord sprzed modulow: zachowaj dotychczasowe zachowanie
        return cfg, nav
    on = set(mods)
    for k in ('dock', 'tdock', 'menu'):
        nav[k] = [v for v in nav.get(k, []) if MOD_VIEWS.get(v, 'x') in on or v not in MOD_VIEWS]
    if 'f1' not in on: cfg['f1'] = {'on': False}
    else: cfg['f1'] = {'on': True}
    if 'guard' not in on: cfg['guard'] = []
    else: cfg['guard'] = [g for g in (cfg.get('guard') or []) if g.get('id') and g.get('name')]
    if 'termostaty' not in on:
        cfg['climates'] = []
        for r in cfg.get('rooms') or []: r.pop('climate', None)
    if 'energia' not in on: cfg['energy'] = None
    if 'bramy' not in on: cfg['covers'] = []
    if 'odkurzacz' not in on: cfg['vacuums'] = []
    if 'radio' not in on: cfg['radioPlayers'] = []
    for m in on:
        for v in next((x['views'] for x in MODULES if x['id'] == m), []):
            if v != 'guard' and v not in nav.get('menu', []) and v not in nav.get('dock', []) and v not in nav.get('tdock', []): nav.setdefault('menu', []).append(v)
    return cfg, nav


def dashboard_config(d):
    cfg0, nav0 = apply_modules(d); d = dict(d, nav=nav0)
    cfg = _derive(cfg0)
    lay = layout(d.get('blocks') or {}, d.get('w'), d.get('h'))
    nav = d.get('nav') or {}
    th, sc = d.get('theme') or 'auto', d.get('scheme') or ''
    ui = d.get('ui') or {}; sto = ui.get('style') == 'studio'
    card = {'type': 'custom:aurora-studio-card' if sto else 'custom:aurora-pulse-card', 'empty': True, 'cfg': cfg, 'layout': lay, 'nav': nav}
    ui = d.get('ui') or {}   # domyslny wyglad dashboardu (uzytkownik moze go zmienic w Ustawieniach karty)
    if str(ui.get('roomCols')) == '2': card['roomCols'] = '2'
    card['theme'] = th   # zawsze zapisany: domyslny motyw dashboardu (uzytkownik moze go zmienic w Ustawieniach na swoim urzadzeniu)
    if sc: card['scheme'] = sc
    saver = {'type': 'custom:aurora-pulse-saver-card', 'empty': True, 'cfg': {'out': cfg.get('out'), 'alarm': cfg.get('alarm', ''), 'alarmSw': cfg.get('alarmSw', '')}}
    saver['theme'] = th
    if sto: saver = dict(card, mode='saver')   # Studio: wygaszacz z kafelkow (ta sama karta, tryb wygaszacza)
    if sc: saver['scheme'] = sc
    return {'title': d['name'], 'views': [{'title': 'Dom', 'path': 'home', 'icon': 'mdi:home-heart', 'panel': True, 'cards': [card]},
                                          {'title': 'Wygaszacz', 'path': 'wygaszacz', 'icon': 'mdi:weather-partly-cloudy', 'panel': True, 'cards': [saver]}]}


# ---------------- karty jako zasoby Lovelace ----------------
def _hash(name):
    f = os.path.join(ASSETS, name)
    return hashlib.md5(open(f, 'rb').read()).hexdigest()[:10] if os.path.isfile(f) else ''


def cards_state():
    async def run():
        ws = await dp.ws_connect(); c = dp.Conn(ws)
        try:
            return (await c.call({'type': 'lovelace/resources'}))['result']
        finally:
            await ws.close()
    try:
        res = asyncio.run(run())
    except Exception:
        res = []
    out = {}
    for n in CARDS:
        r = [x for x in res if n in x['url']]
        mine = [x for x in r if '/aurora_manager/' in x['url']]
        out[n] = {'installed': bool(r), 'managed': bool(mine), 'current': bool(mine) and ('v=' + _hash(n)) in mine[0]['url'], 'foreign': bool(r) and not mine}
    return out


def ensure_cards():
    """Instaluje/aktualizuje obie karty z dodatku (jesli nie ma wlasnych kopii w innych miejscach). Zwraca liste komunikatow."""
    msgs = []
    dst = os.path.join(CONF, 'www', 'aurora_manager')

    async def run():
        ws = await dp.ws_connect(); c = dp.Conn(ws)
        try:
            res = (await c.call({'type': 'lovelace/resources'}))['result']
            for n in CARDS:
                src = os.path.join(ASSETS, n)
                if not os.path.isfile(src):
                    msgs.append('Brak pliku %s w dodatku.' % n); continue
                url = '/local/aurora_manager/%s?v=%s' % (n, _hash(n))
                mine = [x for x in res if '/aurora_manager/' in x['url'] and n in x['url']]
                other = [x for x in res if n in x['url'] and '/aurora_manager/' not in x['url']]
                if other and not mine:
                    msgs.append('Karta %s jest już zainstalowana inną drogą (%s) – używam jej bez zmian.' % (n, other[0]['url'].split('?')[0])); continue
                os.makedirs(dst, exist_ok=True); shutil.copyfile(src, os.path.join(dst, n))
                if mine:
                    if mine[0]['url'] != url:
                        await c.call({'type': 'lovelace/resources/update', 'resource_id': mine[0]['id'], 'res_type': 'module', 'url': url})
                        msgs.append('Zaktualizowano kartę %s.' % n)
                else:
                    await c.call({'type': 'lovelace/resources/create', 'res_type': 'module', 'url': url})
                    msgs.append('Zainstalowano kartę %s.' % n)
        finally:
            await ws.close()
    asyncio.run(run())
    return msgs


# ---------------- rekordy dashboardow ----------------
def _file(rid):
    return os.path.join(DIR, re.sub(r'[^A-Za-z0-9_.-]', '', rid) + '.json')


def _migrate(r):
    """Rekord kreatora 2.x -> format 3.x."""
    blocks = {'order': [b[0] for b in BLOCKS], 'hide': []}
    lay = r.get('layout') or {}
    if lay.get('phone'): blocks = {'order': lay['phone'].get('order') or blocks['order'], 'hide': lay['phone'].get('hide') or []}
    return {'id': r['id'], 'name': r['name'], 'path': r['path'], 'theme': 'auto', 'scheme': '', 'w': (r.get('res') or [1280, 800])[0] or 1280, 'h': (r.get('res') or [1280, 800])[1] or 800,
            'cfg': r.get('cfg') or {}, 'blocks': blocks, 'nav': json.loads(json.dumps(DEF_NAV)), 'created': r.get('created'), 'legacy': True}


def list_records():
    out, seen = [], set()
    for d, old in ((DIR, False), (OLD_DIR, True)):
        if not os.path.isdir(d):
            continue
        for f in sorted(os.listdir(d)):
            if not f.endswith('.json'):
                continue
            try:
                r = json.load(open(os.path.join(d, f), encoding='utf-8'))
            except Exception:
                continue
            if old and (r.get('style') != 'pulse' or r['id'] in seen):
                continue
            seen.add(r['id'])
            out.append({'id': r['id'], 'name': r.get('name'), 'path': r.get('path'), 'theme': r.get('theme', 'auto'), 'created': r.get('created'), 'adopted': bool(r.get('adopted')), 'rooms': len((r.get('cfg') or {}).get('rooms') or []), 'legacy': old, 'studio': (r.get('ui') or {}).get('style') == 'studio'})
    return out


def get(rid):
    for d, old in ((DIR, False), (OLD_DIR, True)):
        f = os.path.join(d, re.sub(r'[^A-Za-z0-9_.-]', '', rid) + '.json')
        if os.path.isfile(f):
            r = json.load(open(f, encoding='utf-8'))
            return _migrate(r) if old else r
    raise KeyError('nie ma takiego dashboardu')


async def _ha_save(path, name, conf, create):
    ws = await dp.ws_connect(); c = dp.Conn(ws)
    try:
        ds = (await c.call({'type': 'lovelace/dashboards/list'}))['result']
        exists = any(x['url_path'] == path for x in ds)
        if create and exists:
            raise RuntimeError('dashboard /%s już istnieje' % path)
        if not exists:
            r = await c.call({'type': 'lovelace/dashboards/create', 'url_path': path, 'title': name, 'icon': 'mdi:weather-night', 'show_in_sidebar': True, 'require_admin': False, 'mode': 'storage'})
            if not r.get('success'):
                raise RuntimeError('nie udało się utworzyć dashboardu: %s' % r.get('error'))
        r = await c.call({'type': 'lovelace/config/save', 'url_path': path, 'config': conf})
        if not r.get('success'):
            raise RuntimeError('nie udało się zapisać dashboardu: %s' % r.get('error'))
    finally:
        await ws.close()


async def _ha_delete(path):
    ws = await dp.ws_connect(); c = dp.Conn(ws)
    try:
        ds = (await c.call({'type': 'lovelace/dashboards/list'}))['result']
        for x in ds:
            if x['url_path'] == path:
                await c.call({'type': 'lovelace/dashboards/delete', 'dashboard_id': x['id']})
    finally:
        await ws.close()


def save(body):
    name = (body.get('name') or '').strip()[:40]
    if not name:
        raise ValueError('podaj nazwę dashboardu')
    cfg = body.get('cfg') or {}
    if not cfg.get('rooms'):
        raise ValueError('dodaj co najmniej jedno pomieszczenie')
    th = body.get('theme') or 'auto'
    if th not in THEMES:
        raise ValueError('nieznany motyw')
    rid = body.get('id') or ('%s-%d' % (slug(name), int(time.time())))
    old = None
    try:
        old = get(rid) if body.get('id') else None
    except KeyError:
        old = None
    path = old['path'] if old else (body.get('path') or 'aurora-' + slug(name))
    if '-' not in path:
        path = 'aurora-' + path
    msgs = ensure_cards()
    rec = {'id': rid, 'name': name, 'path': path, 'theme': th, 'scheme': body.get('scheme') or '', 'w': body.get('w') or 1280, 'h': body.get('h') or 800, 'cfg': cfg,
           'blocks': body.get('blocks') or {}, 'nav': body.get('nav') or {}, 'ui': {k: str(v) for k, v in (body.get('ui') or {}).items() if (k == 'roomCols' and str(v) in ('', '1', '2')) or (k == 'style' and str(v) in ('', 'studio'))}, 'modules': body.get('modules') if isinstance(body.get('modules'), list) else [], 'created': (old or {}).get('created') or time.strftime('%Y-%m-%d %H:%M')}
    if old and old.get('adopted'):
        rec['adopted'] = True; rec['orig'] = old.get('orig') or {}
        card = adopted_card(rec, body.get('touched'))
        asyncio.run(_ha_save_card(path, card))
        rec['orig'] = card   # kolejne zmiany liczone wzgledem tego, co jest teraz w dashboardzie
    else:
        asyncio.run(_ha_save(path, name, dashboard_config(rec), create=old is None))
    os.makedirs(DIR, exist_ok=True)
    json.dump(rec, open(_file(rid), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    return {'record': {k: rec[k] for k in ('id', 'name', 'path')}, 'messages': msgs}


def external_dashboards():
    """Dashboardy HA z karta Aurora Pulse, ktore nie maja rekordu Managera (np. glowny /aurora-pulse): podglad i uklad, bez kreatora."""
    own = {r.get('path') for r in list_records()}

    def has_card(o):
        if isinstance(o, dict):
            return o.get('type') in AUR_CARDS or any(has_card(v) for v in o.values())
        if isinstance(o, list):
            return any(has_card(v) for v in o)
        return False

    async def run():
        ws = await dp.ws_connect(); c = dp.Conn(ws); out = []
        try:
            for d in (await c.call({'type': 'lovelace/dashboards/list'})).get('result') or []:
                p = d.get('url_path')
                if not p or p in own:
                    continue
                r = await c.call({'type': 'lovelace/config', 'url_path': p})
                if r.get('success') and has_card(r.get('result')):
                    out.append({'id': 'ha:' + p, 'name': d.get('title') or p, 'path': p, 'theme': '', 'rooms': 0, 'external': True, 'studio': '"custom:aurora-studio-card"' in json.dumps(r.get('result'))})
        finally:
            await ws.close()
        return out
    try:
        return asyncio.run(run())
    except Exception:
        return []


# ===== Aurora 4.2: przejmowanie dashboardow zrobionych poza Managerem (np. glowny /aurora-pulse) =====
# Rekord dostaje kopie oryginalnej karty (orig). Zapis zmienia TYLKO karte Aurory w dashboardzie i tylko to, co uzytkownik
# zmienil w kreatorze (touched: nav / blocks / theme / scheme / modules / ui); pozostale klucze karty (np. tv) i reszta dashboardu zostaja.

def _walk_card(o, fn):
    """Znajduje pierwsza karte Aurora Pulse w konfiguracji dashboardu; fn(card) moze zwrocic zamiennik."""
    if isinstance(o, dict):
        for k, v in list(o.items()):
            if isinstance(v, dict) and v.get('type') in AUR_CARDS:
                n = fn(v)
                if n is not None:
                    o[k] = n
                return True
            if _walk_card(v, fn):
                return True
    elif isinstance(o, list):
        for i, v in enumerate(o):
            if isinstance(v, dict) and v.get('type') in AUR_CARDS:
                n = fn(v)
                if n is not None:
                    o[i] = n
                return True
            if _walk_card(v, fn):
                return True
    return False


def _infer_modules(cfg, card):
    on = []
    if cfg.get('radioPlayers'): on.append('radio')
    if card.get('tv') or cfg.get('tvHome'): on.append('tv')
    if cfg.get('climates') or any(r.get('climate') for r in cfg.get('rooms') or []): on.append('termostaty')
    if cfg.get('energy'): on.append('energia')
    if cfg.get('vacuums') or 'vacuums' not in cfg: on.append('odkurzacz')
    if cfg.get('covers'): on.append('bramy')
    if cfg.get('todo'): on.append('zadania')
    if (cfg.get('f1') or {}).get('on'): on.append('f1')
    if cfg.get('guard'): on.append('guard')
    known = {m['id'] for m in MODULES}
    return [m for m in on if m in known]


def adopt(path):
    path = _lay_path(path)
    for r in list_records():
        if r.get('path') == path:
            return {'record': {'id': r['id'], 'name': r['name'], 'path': path}}

    async def run():
        ws = await dp.ws_connect(); c = dp.Conn(ws)
        try:
            ds = (await c.call({'type': 'lovelace/dashboards/list'})).get('result') or []
            title = next((d.get('title') for d in ds if d.get('url_path') == path), path)
            r = await c.call({'type': 'lovelace/config', 'url_path': path})
            return title, (r.get('result') if r.get('success') else None)
        finally:
            await ws.close()
    title, conf = asyncio.run(run())
    found = []
    _walk_card(conf or {}, lambda k: found.append(k))
    if not found or not isinstance(found[0].get('cfg'), dict) or not found[0]['cfg'].get('rooms'):
        raise ValueError('ten dashboard nie ma konfiguracji Aurory (pokoi), którą można przejąć')
    card = json.loads(json.dumps(found[0])); cfg = json.loads(json.dumps(card['cfg']))
    ui = {}
    if str(card.get('roomCols')) == '2': ui['roomCols'] = '2'
    if card.get('type') == 'custom:aurora-studio-card': ui['style'] = 'studio'
    th = card.get('theme') if card.get('theme') in THEMES else 'auto'
    rid = 'ha-' + path
    rec = {'id': rid, 'name': (title or path)[:40], 'path': path, 'theme': th, 'scheme': card.get('scheme') or '', 'w': 1280, 'h': 800, 'cfg': cfg,
           'blocks': {'order': [b[0] for b in BLOCKS], 'hide': []}, 'nav': card.get('nav') or json.loads(json.dumps(DEF_NAV)), 'ui': ui,
           'modules': _infer_modules(cfg, card), 'created': time.strftime('%Y-%m-%d %H:%M'), 'adopted': True, 'orig': card}
    os.makedirs(DIR, exist_ok=True)
    json.dump(rec, open(_file(rid), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    return {'record': {'id': rid, 'name': rec['name'], 'path': path}}


def adopted_card(rec, touched):
    """Karta dla przejetego dashboardu: oryginal + zmienione czesci."""
    card = json.loads(json.dumps(rec.get('orig') or {'type': 'custom:aurora-pulse-card'}))
    t = set(touched or [])
    if 'modules' in t:
        cfg0, nav0 = apply_modules(rec)
    else:
        cfg0, nav0 = json.loads(json.dumps(rec['cfg'])), rec.get('nav')
    # tylko faktyczne zmiany wzgledem oryginalu (bez dopisywania pustych domyslnych pol, ktore nadpisalyby wbudowana konfiguracje karty)
    oc = (rec.get('orig') or {}).get('cfg') or {}
    out = json.loads(json.dumps(oc))
    for k, v in cfg0.items():
        if json.dumps(v, sort_keys=True) != json.dumps(oc.get(k), sort_keys=True) and not (k not in oc and v in (None, [], {}, '')):
            out[k] = v
    if json.dumps(cfg0.get('rooms'), sort_keys=True) != json.dumps(oc.get('rooms'), sort_keys=True):   # zmienione pokoje -> przelicz listy pochodne
        dv = _derive(out)
        for k in ('rooms', 'temps', 'hums', 'offline'):
            out[k] = dv[k]
    card['cfg'] = out
    if 'nav' in t or 'modules' in t: card['nav'] = nav0
    if 'blocks' in t: card['layout'] = layout(rec.get('blocks') or {}, rec.get('w'), rec.get('h'))
    if 'theme' in t: card['theme'] = rec.get('theme') or 'auto'
    if 'scheme' in t:
        if rec.get('scheme'): card['scheme'] = rec['scheme']
        else: card.pop('scheme', None)
    if 'ui' in t:
        ui = rec.get('ui') or {}
        if str(ui.get('roomCols')) == '2': card['roomCols'] = '2'
        else: card.pop('roomCols', None)
        card.pop('style', None)   # dawny uklad Kafelki (usuniety); Studio = osobny typ karty
        if card.get('type') in ('custom:aurora-pulse-card', 'custom:aurora-studio-card'):   # zmiana stylu w kreatorze = zmiana typu karty
            card['type'] = 'custom:aurora-studio-card' if ui.get('style') == 'studio' else 'custom:aurora-pulse-card'
    return card


async def _ha_save_card(path, card):
    """Podmienia tylko karte Aurory w dashboardzie; poprzednia konfiguracja trafia do kopii (ostatnie 10)."""
    ws = await dp.ws_connect(); c = dp.Conn(ws)
    try:
        r = await c.call({'type': 'lovelace/config', 'url_path': path})
        conf = r.get('result') if r.get('success') else None
        if not conf:
            raise RuntimeError('nie udało się odczytać dashboardu /%s' % path)
        bk = os.path.join(DATA, 'adopt_backups'); os.makedirs(bk, exist_ok=True)
        json.dump(conf, open(os.path.join(bk, '%s-%s.json' % (path, time.strftime('%Y%m%d-%H%M%S'))), 'w', encoding='utf-8'), ensure_ascii=False)
        old = sorted(f for f in os.listdir(bk) if f.startswith(path + '-'))
        for f in old[:-10]:
            os.remove(os.path.join(bk, f))
        if not _walk_card(conf, lambda k: card):
            raise RuntimeError('w dashboardzie /%s nie ma już karty Aurora Pulse' % path)
        r = await c.call({'type': 'lovelace/config/save', 'url_path': path, 'config': conf})
        if not r.get('success'):
            raise RuntimeError('nie udało się zapisać dashboardu: %s' % r.get('error'))
    finally:
        await ws.close()


def preview_card(body):
    """Konfiguracja karty dla podgladu na zywo (bez zapisu)."""
    d = dict(body)
    d.setdefault('nav', {}); d.setdefault('blocks', {}); d.setdefault('ui', {})
    if d.get('adopted'):
        return adopted_card(d, d.get('touched'))
    d.setdefault('name', 'Podgląd')
    return dashboard_config(d)['views'][0]['cards'][0]


# ===== Aurora 4: wygaszacz - sprawdzenie i utworzenie widoku /wygaszacz w dowolnym dashboardzie Aurory =====
def saver_info(path):
    path = _lay_path(path)

    async def run():
        ws = await dp.ws_connect(); c = dp.Conn(ws)
        try:
            r = await c.call({'type': 'lovelace/config', 'url_path': path})
            return r.get('result') if r.get('success') else None
        finally:
            await ws.close()
    conf = asyncio.run(run()) or {}
    sv = [v for v in conf.get('views') or [] if v.get('path') == 'wygaszacz']
    found = []; _walk_card({'views': [v for v in conf.get('views') or [] if v.get('path') != 'wygaszacz']}, lambda k: found.append(k))
    sto = bool(found) and found[0].get('type') == 'custom:aurora-studio-card'
    svc = [c for c in (sv[0].get('cards') or []) if isinstance(c, dict)] if sv else []
    tiles = any(c.get('type') == 'custom:aurora-studio-card' and c.get('mode') == 'saver' for c in svc)
    return {'path': path, 'has': bool(sv), 'studio': sto, 'tiles': tiles, 'legacy': bool(sv) and sto and not tiles}   # legacy: stary wygaszacz bez kafelkow


def saver_create(path, convert=False):
    """convert=True: zamienia stary wygaszacz Studio na wygaszacz z kafelkow (karta Studio w trybie wygaszacza). Dodaje widok Wygaszacz (karta aurora-pulse-saver-card z pogoda i alarmami z karty dashboardu). Poprzednia konfiguracja trafia do kopii."""
    path = _lay_path(path)

    async def run():
        ws = await dp.ws_connect(); c = dp.Conn(ws)
        try:
            r = await c.call({'type': 'lovelace/config', 'url_path': path})
            conf = r.get('result') if r.get('success') else None
            if not conf:
                raise RuntimeError('nie udało się odczytać dashboardu /%s' % path)
            svv = [v for v in conf.get('views') or [] if v.get('path') == 'wygaszacz']
            if svv and not convert:
                return False
            found = []
            _walk_card({'views': [v for v in conf.get('views') or [] if v.get('path') != 'wygaszacz']}, lambda k: found.append(k))
            if svv:   # zamiana starego wygaszacza Studio na wygaszacz z kafelkow
                if not found or found[0].get('type') != 'custom:aurora-studio-card':
                    raise ValueError('zamiana wygaszacza działa tylko w dashboardzie Studio')
                bk = os.path.join(DATA, 'adopt_backups'); os.makedirs(bk, exist_ok=True)
                json.dump(conf, open(os.path.join(bk, '%s-%s.json' % (path, time.strftime('%Y%m%d-%H%M%S'))), 'w', encoding='utf-8'), ensure_ascii=False)
                svv[0]['cards'] = [dict(json.loads(json.dumps(found[0])), mode='saver')]
                svv[0].pop('sections', None)
                r = await c.call({'type': 'lovelace/config/save', 'url_path': path, 'config': conf})
                if not r.get('success'):
                    raise RuntimeError('nie udało się zapisać dashboardu: %s' % r.get('error'))
                return True
            if not found:
                raise ValueError('w dashboardzie /%s nie ma karty Aurora Pulse' % path)
            card = found[0]; cfg = card.get('cfg') or {}
            saver = {'type': 'custom:aurora-pulse-saver-card'}
            if cfg:
                saver['empty'] = bool(card.get('empty')); saver['cfg'] = {'out': cfg.get('out'), 'alarm': cfg.get('alarm', ''), 'alarmSw': cfg.get('alarmSw', '')}
            for k in ('theme', 'scheme'):
                if card.get(k): saver[k] = card[k]
            if card.get('type') == 'custom:aurora-studio-card':   # Studio: wygaszacz z kafelkow
                saver = dict(json.loads(json.dumps(card)), mode='saver')
            bk = os.path.join(DATA, 'adopt_backups'); os.makedirs(bk, exist_ok=True)
            json.dump(conf, open(os.path.join(bk, '%s-%s.json' % (path, time.strftime('%Y%m%d-%H%M%S'))), 'w', encoding='utf-8'), ensure_ascii=False)
            conf.setdefault('views', []).append({'title': 'Wygaszacz', 'path': 'wygaszacz', 'icon': 'mdi:weather-partly-cloudy', 'panel': True, 'cards': [saver]})
            r = await c.call({'type': 'lovelace/config/save', 'url_path': path, 'config': conf})
            if not r.get('success'):
                raise RuntimeError('nie udało się zapisać dashboardu: %s' % r.get('error'))
            return True
        finally:
            await ws.close()
    created = asyncio.run(run())
    return {'path': path, 'has': True, 'created': created}


LAYOUT_KEY = 'aurora_layout:'


def _lay_path(path):
    path = str(path or '').strip().strip('/')
    if not re.match(r'^[a-z0-9][a-z0-9_-]*$', path):
        raise ValueError('nieprawidłowa ścieżka dashboardu')
    return path


async def _sysdata(msg):
    ws = await dp.ws_connect(); c = dp.Conn(ws)
    try:
        r = await c.call(msg)
        if not r.get('success'):
            raise RuntimeError('Home Assistant: %s' % ((r.get('error') or {}).get('message') or r.get('error')))
        return r.get('result') or {}
    finally:
        await ws.close()


def layout_get(path):
    """Swobodny uklad ekranu glownego (Aurora 4) zapisany w HA dla dashboardu: {tablet, desktop, phone} albo None (uklad z kreatora)."""
    path = _lay_path(path)
    return {'path': path, 'value': asyncio.run(_sysdata({'type': 'frontend/get_system_data', 'key': LAYOUT_KEY + path})).get('value')}


def layout_set(path, value):
    """Zapis ukladu - karta subskrybuje ten klucz, wiec wszystkie ekrany pokazuja zmiane od razu. value None = powrot do ukladu z kreatora."""
    path = _lay_path(path)
    if value is not None:
        if not isinstance(value, dict):
            raise ValueError('nieprawidłowy układ')
        out = {'v': 2}
        for dev in ('tablet', 'desktop'):
            t = value.get(dev)
            if isinstance(t, dict):
                cols, rows = int(t.get('cols') or 24), int(t.get('rows') or 15)
                if not (4 <= cols <= 128 and 4 <= rows <= 128):
                    raise ValueError('nieprawidłowa siatka')
                blocks = {}
                for k, b in (t.get('blocks') or {}).items():
                    if k not in dict((x[0], 1) for x in BLOCKS) and not (t.get('tiles') and re.match(r'^(room|light):[A-Za-z0-9_.-]{1,60}$', str(k))):
                        continue
                    x, y, w, h = (int(b.get(n, 0)) for n in ('x', 'y', 'w', 'h'))
                    if w < 1 or h < 1 or x < 0 or y < 0 or x + w > cols or y + h > rows:
                        raise ValueError('blok %s poza siatką' % k)
                    blocks[k] = {'x': x, 'y': y, 'w': w, 'h': h}
                out[dev] = {'native': False, 'cols': cols, 'rows': rows, 'blocks': blocks, 'hide': [h for h in (t.get('hide') or []) if h in blocks or h in dict((x[0], 1) for x in BLOCKS)]}
                if t.get('tiles'):
                    out[dev]['tiles'] = True
                if t.get('g') == 2:
                    out[dev]['g'] = 2   # gesta siatka: odstepy marginesami   # uklad kafelkowy: pokoje i swiatla jako osobne kafelki
        p = value.get('phone')
        if isinstance(p, dict):
            ids = [x[0] for x in BLOCKS]
            out['phone'] = {'order': [k for k in (p.get('order') or []) if k in ids], 'hide': [k for k in (p.get('hide') or []) if k in ids]}
            sz = {}
            for k, z in (p.get('size') or {}).items():   # rozmiar kafelka na telefonie: w 1 = pol szerokosci, h = stala wysokosc w px
                if k in ids and isinstance(z, dict):
                    e = {}
                    if z.get('w') == 1: e['w'] = 1
                    if z.get('h'): e['h'] = max(40, min(2000, int(z['h'])))
                    if e: sz[k] = e
            if sz: out['phone']['size'] = sz
        V = value.get('views')
        if isinstance(V, dict):   # uklady pozostalych widokow (klucz: widok lub widok:id), bloki o dowolnych nazwach, wiersze bez limitu ekranu
            vo = {}
            for key, ent in list(V.items())[:200]:
                if not re.match(r'^[a-z0-9_-]{1,40}(:[A-Za-z0-9_.-]{1,60})?$', str(key)) or not isinstance(ent, dict):
                    continue
                e2 = {}
                for dev in ('tablet', 'desktop'):
                    t = ent.get(dev)
                    if isinstance(t, dict):
                        cols = int(t.get('cols') or 24)
                        if not 4 <= cols <= 128:
                            raise ValueError('nieprawidłowa siatka widoku %s' % key)
                        bl = {}
                        for bid, b in list((t.get('blocks') or {}).items())[:80]:
                            if not re.match(r'^[a-z0-9-]{1,48}$', str(bid)):
                                continue
                            x, y, w, h = (int(b.get(n, 0)) for n in ('x', 'y', 'w', 'h'))
                            if w < 1 or h < 1 or x < 0 or y < 0 or x + w > cols or y + h > 2000:
                                raise ValueError('blok %s poza siatką widoku %s' % (bid, key))
                            bl[bid] = {'x': x, 'y': y, 'w': w, 'h': h}
                        e2[dev] = {'native': False, 'cols': cols, 'blocks': bl, 'hide': [str(h)[:48] for h in (t.get('hide') or [])][:80]}
                        if t.get('g') == 2:
                            e2[dev]['g'] = 2
                p2 = ent.get('phone')
                if isinstance(p2, dict):
                    e2['phone'] = {'order': [str(x)[:48] for x in (p2.get('order') or [])][:80], 'hide': [str(x)[:48] for x in (p2.get('hide') or [])][:80]}
                if e2:
                    vo[key] = e2
            if vo:
                out['views'] = vo
        Sv = value.get('saver')
        if isinstance(Sv, dict):   # wygaszacz: elementy hello, clock, temp, weather, hum, alarms na siatce dopasowanej do ekranu
            so = {}
            for dev in ('tablet', 'desktop'):
                t = Sv.get(dev)
                if isinstance(t, dict):
                    cols, rows = int(t.get('cols') or 24), int(t.get('rows') or 30)
                    if not (4 <= cols <= 128 and 4 <= rows <= 128):
                        raise ValueError('nieprawidłowa siatka wygaszacza')
                    bl = {}
                    for bid, b in (t.get('blocks') or {}).items():
                        if bid not in ('hello', 'clock', 'temp', 'weather', 'hum', 'alarms'):
                            continue
                        x, y, w, h = (int(b.get(n, 0)) for n in ('x', 'y', 'w', 'h'))
                        if w < 1 or h < 1 or x < 0 or y < 0 or x + w > cols or y + h > rows:
                            raise ValueError('element %s poza ekranem wygaszacza' % bid)
                        bl[bid] = {'x': x, 'y': y, 'w': w, 'h': h}
                    so[dev] = {'native': False, 'cols': cols, 'rows': rows, 'blocks': bl, 'hide': [h for h in (t.get('hide') or []) if h in bl or h in ('hello', 'clock', 'temp', 'weather', 'hum', 'alarms')]}
                    if t.get('g') == 2:
                        so[dev]['g'] = 2
            if so:
                out['saver'] = so
        Lm = value.get('lim')
        if isinstance(Lm, dict):   # liczba powiadomien w sekcjach Szkola / Teraz na urzadzenie (reszta pod 'Pokaz jeszcze')
            lo = {}
            for dev in ('tablet', 'desktop', 'phone'):
                t = Lm.get(dev)
                if isinstance(t, dict):
                    e = {k: max(1, min(20, int(t[k]))) for k in ('school', 'now') if t.get(k)}
                    if e:
                        lo[dev] = e
            if lo:
                out['lim'] = lo
        O = value.get('opt')
        if isinstance(O, dict):   # ustawienia kafelkow: zegar (data, powitanie), pogoda (t, h, opis), pokoj (show, ext, n), swiatlo (e, n)
            oo = {}
            ent = re.compile(r'^[a-z_]+\.[A-Za-z0-9_]{1,120}$')
            for k, o in list(O.items())[:300]:
                if not isinstance(o, dict) or not re.match(r'^(clock|weather|school|now|pulse|(room|light):[A-Za-z0-9_.-]{1,60})$', str(k)):
                    continue
                e = {}
                for b in ('date', 'hello', 't', 'h', 'd'):
                    if o.get(b) is False:
                        e[b] = False
                if isinstance(o.get('show'), list):
                    e['show'] = [x for x in o['show'] if x in ('t', 'h', 'lux', 'occ', 'light', 'auto', 'art')]
                if isinstance(o.get('ext'), list):
                    e['ext'] = [x for x in o['ext'] if isinstance(x, str) and ent.match(x)][:6]
                if isinstance(o.get('e'), str) and ent.match(o['e']):
                    e['e'] = o['e']
                if isinstance(o.get('n'), str) and o['n'].strip():
                    e['n'] = o['n'].strip()[:40]
                if e:
                    oo[k] = e
            if oo:
                out['opt'] = oo
        for SK in ('studio', 'studioSv'):
          Sd = value.get(SK)
          def _san(Sd):
                ok_t = ('banner', 'clockhouse', 'gauge', 'graph', 'people', 'alarm', 'slider', 'todo', 'timers', 'text', 'house', 'alerts', 'clock', 'weather', 'lights', 'room', 'vac', 'air', 'guard', 'cal', 'notes', 'entity', 'camera', 'media', 'thermo', 'energy', 'fuel', 'school', 'covers')
                tl = {}
                for tid, t in list(Sd['tiles'].items())[:120]:
                    if re.match(r'^[a-z]+(-[A-Za-z0-9_]{1,40})?$', str(tid)) and isinstance(t, dict) and t.get('t') in ok_t:
                        tl[tid] = {'t': t['t'], 'p': t.get('p') if isinstance(t.get('p'), dict) and len(json.dumps(t.get('p'))) < 4000 else {}}
                        for xk in ('s', 'a', 'v'):
                            if isinstance(t.get(xk), dict) and t.get(xk) and len(json.dumps(t.get(xk))) < 3000: tl[tid][xk] = t[xk]
                so2 = {'tiles': tl}
                for dev in ('tablet', 'desktop', 'phone'):
                    d = Sd.get(dev)
                    if not isinstance(d, dict):
                        continue
                    cols = max(2, min(48, int(d.get('cols') or (4 if dev == 'phone' else 24))))
                    rows = max(4, min(64, int(d.get('rows') or 16)))
                    ps = {}
                    for tid, b in (d.get('pos') or {}).items():
                        if tid in tl and isinstance(b, dict):
                            x, y, w, h = (int(b.get(k, 0)) for k in ('x', 'y', 'w', 'h'))
                            if w >= 1 and h >= 1 and x >= 0 and y >= 0 and x + w <= cols and (dev == 'phone' or y + h <= rows):
                                ps[tid] = {'x': x, 'y': y, 'w': w, 'h': h}
                    so2[dev] = ({'cols': cols, 'pos': ps, 'rh': max(8, min(80, int(d.get('rh'))))} if d.get('rh') else {'cols': cols, 'pos': ps}) if dev == 'phone' else {'cols': cols, 'rows': rows, 'pos': ps}
                if Sd.get('bg') is False: so2['bg'] = False
                dk = Sd.get('dock')
                if isinstance(dk, dict):
                    so2['dock'] = {kk: {'order': [str(x)[:30] for x in (vv.get('order') or [])][:40], 'hide': [str(x)[:30] for x in (vv.get('hide') or [])][:40]} for kk, vv in dk.items() if kk in ('tb', 'ph') and isinstance(vv, dict)}
                return so2
          if isinstance(Sd, dict) and isinstance(Sd.get('tiles'), dict):
              so2 = _san(Sd)
              VW = Sd.get('views')
              if isinstance(VW, dict):
                  vv = {}
                  for vid, V in list(VW.items())[:20]:
                      if re.match(r'^[a-z0-9]{2,12}$', str(vid)) and isinstance(V, dict) and isinstance(V.get('tiles'), dict):
                          s3 = _san(V); s3.pop('dock', None); s3.pop('bg', None)
                          s3['name'] = str(V.get('name') or 'Widok')[:40]; s3['icon'] = str(V.get('icon') or 'mdi:view-dashboard-outline')[:60]
                          if V.get('room'): s3['room'] = str(V.get('room'))[:40]
                          vv[vid] = s3
                  if vv: so2['views'] = vv
              out[SK] = so2
        value = out if any(k in out for k in ('tablet', 'desktop', 'phone', 'views', 'bento', 'saver', 'lim', 'opt', 'studio', 'studioSv')) else None
    asyncio.run(_sysdata({'type': 'frontend/set_system_data', 'key': LAYOUT_KEY + path, 'value': value}))
    return {'path': path, 'value': value}


def delete(rid, remove_ha):
    r = get(rid)
    if remove_ha and not r.get('adopted'):   # przejety dashboard (np. glowny) nigdy nie jest usuwany z HA - tylko odlaczany od Managera
        asyncio.run(_ha_delete(r['path']))
    for d in (DIR, OLD_DIR):
        f = os.path.join(d, re.sub(r'[^A-Za-z0-9_.-]', '', rid) + '.json')
        if os.path.isfile(f):
            os.remove(f)
    return {'ok': True}
