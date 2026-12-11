/* Aurora Pulse - jedna, samodzielna karta (generowane: build.py). Zawiera tylko to, czego uzywa Pulse. */
let PC = {"rooms": [], "out": {"t": "", "h": "", "weather": ""}, "pm": "", "purifier": "", "fuel": [], "cal": [], "calDays": 2, "lightsOff": [], "mute": "", "wash": {"status": "", "end": "", "idle": [], "phase": {}}, "gas": "", "floodK": "", "floodL": "", "alarm": "", "alarmSw": "", "door": "", "bats": [], "temps": [], "hums": [], "humMin": 35, "humMax": 60, "offline": [], "events": [], "f1": {"on": false}, "tab": {"bat": "", "chg": ""}, "reminders": [], "remSlots": [], "remWarn": 3, "order": [], "hide": [], "pipeline": "", "warn": "", "media": {"active": "", "radio": "", "tvs": []}, "server": {"nodes": [], "guests": [], "storages": []}};
const PC_EMPTY = {"rooms": [], "out": {"t": "", "h": "", "weather": ""}, "pm": "", "purifier": "", "fuel": [], "cal": [], "calDays": 2, "lightsOff": [], "mute": "", "wash": {"status": "", "end": "", "idle": [], "phase": {}}, "gas": "", "floodK": "", "floodL": "", "alarm": "", "alarmSw": "", "door": "", "bats": [], "temps": [], "hums": [], "humMin": 35, "humMax": 60, "offline": [], "events": [], "f1": {"on": false}, "tab": {"bat": "", "chg": ""}, "reminders": [], "remSlots": [], "remWarn": 3, "order": [], "hide": [], "pipeline": "", "warn": "", "media": {"active": "", "radio": "", "tvs": []}, "server": {"nodes": [], "guests": [], "storages": []}};
const PC0 = PC;
const PAL = {   // jasny motyw: [tlo kafla, akcent]; ciemny wylicza sie w CSS
  lav: ['#e6dcff', '#8f78e0'], peach: ['#ffe0cf', '#f08a5d'], butter: ['#fff3c4', '#d9a521'], rose: ['#ffd9e6', '#e5719a'],
  sky: ['#d3e8ff', '#5a9be0'], aqua: ['#cdf2ee', '#35aaa0'], mint: ['#d4f5e2', '#3fb27f'], sand: ['#f3e7da', '#b58a5e'],
};
const ACC = new Set(['#8f78e0', '#cdbfff', '#e6dcff', '#b9a6ff', '#ff9fc6', '#ffc6dc', '#6b55c9', '#e4dcff', '#ffe3ef', '#d3ebff', '#4a2e57', '#35306a', '#26466b',
  '#fdf1f6', '#eaf3ff', '#f1ecff', '#1c1a2e', '#172231', '#241d36', '#26223a', '#f6f2ff', '#d8ccff', '#3a3552', '#f1eefc', '#7b7597', '#aaa4c8', '#7a67d6', '#dcd3ff']);
const hudSvCss = () => { const P = hudPal(true), M = {sunny: 'sunny', partlycloudy: 'partlycloudy', windy: 'windy', cloudy: 'cloudy', rainy: 'rain', lightning: 'storm', snowy: 'snow', fog: 'fog'}; let c = '';
  Object.keys(M).forEach((k) => { const s = HUD_SKY[k]; c += `.sv.c-${M[k]} { background: linear-gradient(165deg, ${s[0]}, ${s[1]}) !important; } .sv.n.c-${M[k]} { background: linear-gradient(165deg, ${s[2]}, ${s[3]}) !important; }\n`; });
  return c + `.sv, .sv.n { color: #fff !important; font-family: 'Inter','SF Pro Display','Segoe UI',Roboto,system-ui,sans-serif !important; }
.tm { font-weight: 200 !important; letter-spacing: -.03em !important; text-shadow: 0 .5vh 4vh rgba(0,0,0,.25) !important; } .dt { font-weight: 500 !important; letter-spacing: .02em; opacity: .85 !important; }
.tp { border-radius: 4vh !important; background: rgba(255,255,255,.14) !important; border: 1px solid rgba(255,255,255,.22) !important; box-shadow: 0 1vh 4vh rgba(0,0,0,.18) !important; color: #fff !important; } .tp ha-icon, .tp b { color: #fff !important; } .tp span { color: #fff !important; opacity: .85 !important; font-weight: 500 !important; } .tp em { color: #fff !important; border-left-color: rgba(255,255,255,.3) !important; }
.sun { background: radial-gradient(circle, #fffbe0 0 16%, rgba(255,226,120,.85) 17% 34%, rgba(255,200,80,.30) 35% 55%, rgba(255,200,80,0) 72%) !important; }
.moon { color: #f6f2dc !important; filter: drop-shadow(0 0 2vh rgba(246,242,220,.5)) !important; } .st { background: #fff !important; box-shadow: 0 0 1vh rgba(255,255,255,.9) !important; }
.cl { background: radial-gradient(ellipse at 50% 58%, rgba(255,255,255,.85) 0 42%, rgba(255,255,255,0) 72%) !important; filter: blur(.4vh); } .dk .cl { background: radial-gradient(ellipse at 50% 58%, rgba(95,106,122,.85) 0 42%, rgba(95,106,122,0) 72%) !important; }
.n .cl { background: radial-gradient(ellipse at 50% 58%, rgba(70,82,110,.7) 0 42%, rgba(70,82,110,0) 72%) !important; } .n.dk .cl { background: radial-gradient(ellipse at 50% 58%, rgba(28,34,48,.85) 0 42%, rgba(28,34,48,0) 72%) !important; }
.dr, .n .dr { background: linear-gradient(transparent, rgba(205,225,255,.8)) !important; } .sn { background: #fff !important; box-shadow: 0 0 .8vh rgba(255,255,255,.8) !important; } .fg, .n .fg { background: linear-gradient(90deg, transparent, rgba(255,255,255,.4), transparent) !important; }
.ai { border-radius: 99px !important; background: rgba(255,255,255,.88) !important; border: 1px solid rgba(255,255,255,.9) !important; color: #1d3557 !important; font-weight: 700 !important; text-shadow: none !important; box-shadow: 0 .6vh 2.4vh rgba(0,0,0,.14) !important; } .ai.s1 { background: rgba(255,236,170,.95) !important; border-color: #f0c24a !important; color: #5c4300 !important; } .ai.s2 { background: rgba(255,205,215,.95) !important; border-color: #ff7a93 !important; color: #7a0f28 !important; }
.sv.n .ai { background: rgba(8,20,50,.6) !important; border-color: rgba(255,255,255,.28) !important; color: #fff !important; box-shadow: none !important; } .sv.n .ai.s1 { background: rgba(150,115,0,.92) !important; border-color: #ffd23f !important; color: #fff3c0 !important; } .sv.n .ai.s2 { background: rgba(80,8,28,.84) !important; border-color: #ff5a78 !important; color: #ffc2cd !important; }
.ai b, .ai span, .ai small, .ai ha-icon { color: inherit !important; opacity: 1 !important; } .tp { background: rgba(255,255,255,.2) !important; }
`; };
const PVER = (() => { try { return new URL(import.meta.url).searchParams.get('v') || '—'; } catch (e) { return '—'; } })();
const WX = {'clear-night': ['mdi:weather-night', 'Pogodna noc'], cloudy: ['mdi:weather-cloudy', 'Pochmurno'], exceptional: ['mdi:alert-circle-outline', 'Wyjątkowo'],
  fog: ['mdi:weather-fog', 'Mgła'], hail: ['mdi:weather-hail', 'Grad'], lightning: ['mdi:weather-lightning', 'Burza'], 'lightning-rainy': ['mdi:weather-lightning-rainy', 'Burza z deszczem'],
  partlycloudy: ['mdi:weather-partly-cloudy', 'Częściowe zachmurzenie'], pouring: ['mdi:weather-pouring', 'Ulewa'], rainy: ['mdi:weather-rainy', 'Deszcz'],
  snowy: ['mdi:weather-snowy', 'Śnieg'], 'snowy-rainy': ['mdi:weather-snowy-rainy', 'Śnieg z deszczem'], sunny: ['mdi:weather-sunny', 'Słonecznie'],
  windy: ['mdi:weather-windy', 'Wietrznie'], 'windy-variant': ['mdi:weather-windy-variant', 'Wietrznie']};
const DAYS = ['niedziela', 'poniedziałek', 'wtorek', 'środa', 'czwartek', 'piątek', 'sobota'];
function moonSvg(d) {
  const p = ((((d || new Date()).getTime() - 947182440000) / 86400000) % 29.530588853 + 29.530588853) % 29.530588853 / 29.530588853, q = p < .5 ? p : 1 - p, c = Math.cos(2 * Math.PI * q), rx = Math.abs(c) * 50;
  return `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" fill="currentColor" opacity=".13"/><path fill="currentColor"${p > .5 ? ' transform="translate(100 0) scale(-1 1)"' : ''} d="M50 0A50 50 0 0 1 50 100A${rx.toFixed(2)} 50 0 0 ${c > 0 ? 0 : 1} 50 0Z"/></svg>`;
}
const TH = {tMin: 'input_number.pastel_temperatura_min', tMax: 'input_number.pastel_temperatura_max', hMin: 'input_number.pastel_wilgotnosc_min', hMax: 'input_number.pastel_wilgotnosc_max'};
const F1_TEAM = {mercedes: '#27f4d2', ferrari: '#e8002d', mclaren: '#ff8000', red_bull: '#3671c6', rb: '#6692ff', alpine: '#0093cc', haas: '#9a9ea3', audi: '#f50537', williams: '#64c4ff', aston_martin: '#229971', cadillac: '#8e8e8e', sauber: '#52e252'};
const MONTHS = ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'];
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const HUD_SCH = [{id: 'aurora', n: 'Aurora', a: '#67e8f9', b: '#a78bfa', c: '#f472b6', la: '#0891b2', lb: '#7c3aed'}, {id: 'ocean', n: 'Ocean', a: '#60a5fa', b: '#22d3ee', c: '#818cf8', la: '#2563eb', lb: '#0891b2'},
  {id: 'forest', n: 'Las', a: '#6ee7b7', b: '#38bdf8', c: '#a3e635', la: '#059669', lb: '#0284c7'}, {id: 'sunset', n: 'Zachód', a: '#fdba74', b: '#f472b6', c: '#fb7185', la: '#ea580c', lb: '#db2777'},
  {id: 'rose', n: 'Róż', a: '#f9a8d4', b: '#c084fc', c: '#fda4af', la: '#db2777', lb: '#9333ea'}, {id: 'gold', n: 'Złoto', a: '#fcd34d', b: '#fb923c', c: '#f87171', la: '#d97706', lb: '#ea580c'},
  {id: 'mono', n: 'Grafit', a: '#e2e8f0', b: '#94a3b8', c: '#64748b', la: '#334155', lb: '#64748b'},
  // kolejne motywy; bg / lbg = opcjonalne tlo ciemne / jasne (domyslnie granatowe)
  {id: 'midnight', n: 'Północ', a: '#818cf8', b: '#6366f1', c: '#38bdf8', la: '#4f46e5', lb: '#2563eb', bg: '#080a1c', lbg: '#eceefb'},
  {id: 'violet', n: 'Fiolet', a: '#c4b5fd', b: '#a78bfa', c: '#e879f9', la: '#7c3aed', lb: '#a21caf', bg: '#0d0a1c', lbg: '#f1ecfb'},
  {id: 'sakura', n: 'Sakura', a: '#fbcfe8', b: '#f9a8d4', c: '#fde68a', la: '#be185d', lb: '#db2777', bg: '#160a12', lbg: '#fcecf3'},
  {id: 'crimson', n: 'Karmazyn', a: '#fb7185', b: '#f43f5e', c: '#fdba74', la: '#be123c', lb: '#e11d48', bg: '#14080c', lbg: '#fbecee'},
  {id: 'lava', n: 'Lawa', a: '#fb923c', b: '#ef4444', c: '#fbbf24', la: '#dc2626', lb: '#ea580c', bg: '#150a0a', lbg: '#fbefe9'},
  {id: 'copper', n: 'Miedź', a: '#fdba74', b: '#d97706', c: '#f59e0b', la: '#b45309', lb: '#92400e', bg: '#140e08', lbg: '#f8f0e6'},
  {id: 'olive', n: 'Oliwka', a: '#bef264', b: '#a3e635', c: '#fde047', la: '#4d7c0f', lb: '#65a30d', bg: '#0c1008', lbg: '#f1f5e6'},
  {id: 'mint', n: 'Mięta', a: '#5eead4', b: '#34d399', c: '#67e8f9', la: '#0d9488', lb: '#059669', bg: '#06130f', lbg: '#e9f7f2'},
  {id: 'arctic', n: 'Arktyka', a: '#bae6fd', b: '#7dd3fc', c: '#e0f2fe', la: '#0369a1', lb: '#0284c7', bg: '#07121c', lbg: '#eaf4fb'},
  {id: 'pulse', n: 'Pulse', a: '#67e8f9', b: '#a78bfa', c: '#f472b6', la: '#0e7490', lb: '#6d28d9', bg: '#050912', lbg: '#eceff8'},   // kolorystyka z Aurora Pulse (granat #050912 + turkus / fiolet / roz)
  {id: 'neon', n: 'Neon', a: '#4ade80', b: '#22d3ee', c: '#e879f9', la: '#16a34a', lb: '#0891b2', bg: '#050a10', lbg: '#e8f6ee'}];
const hudOn = (cfg) => { if (cfg && cfg.aurora) return true; try { const s = localStorage.getItem('pastel_style'); if (s === 'aurora') return true; if (s === 'pastel') return false; } catch (e) { /* ignore */ } return !!(cfg && cfg.hud); };
const hudSch = () => { let k = ''; try { k = localStorage.getItem('hud_scheme') || ''; } catch (e) { /* ignore */ } return HUD_SCH.find((x) => x.id === k) || HUD_SCH[0]; };
const hudPal = (d) => { const S = hudSch(); return d ? {ink: '#eef2ff', ink2: '#94a3c4', t: 'rgba(255,255,255,.075)', b: 'rgba(255,255,255,.028)', bd: 'rgba(255,255,255,.10)', sh: '0 10px 30px rgba(0,0,0,.38), inset 0 1px 0 rgba(255,255,255,.07)', ch: 'rgba(255,255,255,.06)', ch2: 'rgba(255,255,255,.11)', a: S.a, a2: S.b, on: '#07131f', bg: S.bg || '#090c18', g1: S.a + '2b', g2: S.b + '33', g3: S.c + '1a', gd: '#34d399', wn: '#fbbf24', bad: '#fb7185'}
  : {ink: '#14203a', ink2: '#5b6a8a', t: 'rgba(255,255,255,.88)', b: 'rgba(255,255,255,.62)', bd: 'rgba(20,32,58,.08)', sh: '0 8px 26px rgba(40,60,120,.12), inset 0 1px 0 #fff', ch: 'rgba(20,32,58,.05)', ch2: 'rgba(20,32,58,.09)', a: S.la, a2: S.lb, on: '#ffffff', bg: S.lbg || '#eef1fa', g1: S.a + '60', g2: S.b + '4d', g3: S.c + '2e', gd: '#059669', wn: '#d97706', bad: '#e11d48'}; };
const HUD_SKY = {sunny: ['#2f80d1', '#7cc0f0', '#0b1330', '#1b2a5c'], 'clear-night': ['#0b1330', '#1b2a5c', '#0b1330', '#1b2a5c'], partlycloudy: ['#4a8fd0', '#9cc4e4', '#141c3d', '#2a3560'], windy: ['#4a8fd0', '#9cc4e4', '#141c3d', '#2a3560'], 'windy-variant': ['#5b8fbf', '#a9c6dd', '#141c3d', '#2a3560'],
  cloudy: ['#6b7b8c', '#9aa7b4', '#1a202c', '#2d3544'], rainy: ['#4a5a6c', '#7487a0', '#121826', '#232c3d'], pouring: ['#36424f', '#566679', '#0d121b', '#1b2230'], lightning: ['#2c3340', '#4a5366', '#0a0d16', '#171c2a'], 'lightning-rainy': ['#2c3340', '#4a5366', '#0a0d16', '#171c2a'],
  snowy: ['#8fa6bd', '#c8d6e4', '#1f2a3b', '#3a4a60'], 'snowy-rainy': ['#6f8296', '#a3b3c3', '#1b2433', '#313f52'], hail: ['#4a5868', '#7b8b9c', '#121826', '#252f40'], fog: ['#9aa5ad', '#c3cacf', '#262b33', '#3d434b']};
const CSS = `
:host { display: block; --bg1: #fdf1f6; --bg2: #eaf3ff; --bg3: #f1ecff; --ink: #3a3552; --ink2: #7b7597; --card: rgba(255,255,255,.72); --line: rgba(120,105,170,.14);
  --shadow: 0 6px 24px rgba(124,106,190,.13); --good: #3fb27f; --warn: #d9a521; --bad: #e5576f; --info: #5a9be0; --chip: rgba(255,255,255,.8); --glass: blur(14px) saturate(1.3); }
:host(.dark) { --bg1: #1c1a2e; --bg2: #172231; --bg3: #241d36; --ink: #f1eefc; --ink2: #aaa4c8; --card: rgba(255,255,255,.07); --line: rgba(255,255,255,.1);
  --shadow: 0 8px 28px rgba(0,0,0,.35); --chip: rgba(255,255,255,.1); }
* { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
.app { min-height: 100vh; padding: 14px 14px 92px; color: var(--ink); font-family: 'Nunito','Quicksand','Segoe UI',system-ui,-apple-system,Roboto,sans-serif;
  background: radial-gradient(900px 500px at 0% -10%, var(--bg1), transparent 60%), radial-gradient(800px 500px at 110% 10%, var(--bg2), transparent 60%),
              radial-gradient(900px 600px at 50% 110%, var(--bg3), transparent 60%), var(--bg1); max-width: 560px; margin: 0 auto; position: relative; }
section { margin-top: 18px; scroll-margin-top: 12px; }
h2 { margin: 0 4px 10px; font-size: 13px; letter-spacing: .14em; text-transform: uppercase; color: var(--ink2); font-weight: 800; display: flex; align-items: center; gap: 8px; }
h2 ha-icon { --mdc-icon-size: 18px; }
#sub:has(.roomv) h2 { margin-top: 32px; margin-bottom: 12px; } #sub:has(.roomv) .pillrow { margin-bottom: 18px; } #sub:has(.roomv) .bigs, #sub:has(.roomv) .dgrid { gap: 14px; }   /* widoki pomieszczen: wieksze odstepy miedzy sekcjami */
.card { background: var(--card); backdrop-filter: var(--glass); -webkit-backdrop-filter: var(--glass); border: 1px solid var(--line); border-radius: 26px; box-shadow: var(--shadow); }

/* efekty pogody w tle kafla */
.hero { isolation: isolate; } .fx { position: absolute; inset: 0; z-index: -1; overflow: hidden; pointer-events: none; border-radius: inherit; }
.fx i { position: absolute; display: block; }
.fx .sun { right: -30px; top: -34px; width: 150px; height: 150px; border-radius: 50%; background: radial-gradient(circle, #fff6c2 0 28%, rgba(255,214,102,.75) 29% 44%, rgba(255,214,102,0) 70%); animation: fxpulse 6s ease-in-out infinite; }
.fx .moon { right: 22px; top: 18px; width: 46px; height: 46px; color: #fff4cf; filter: drop-shadow(0 0 10px rgba(255,244,207,.7)); } .moon svg { display: block; width: 100%; height: 100%; }
:host(:not(.dark)) .fx .moon { color: #f2d98b; }
.fx .st { width: 3px; height: 3px; border-radius: 50%; background: #fff; box-shadow: 0 0 5px #fff; animation: fxtw 3s ease-in-out infinite; } :host(:not(.dark)) .fx .st { background: #8a7bd6; box-shadow: 0 0 4px #b9a6ff; }
.fx .cl { width: 150px; height: 52px; border-radius: 50px; background: radial-gradient(ellipse at 50% 55%, rgba(255,255,255,.85) 0 45%, rgba(255,255,255,0) 72%); animation: fxdrift linear infinite; }
:host(.dark) .fx .cl { background: radial-gradient(ellipse at 50% 55%, rgba(200,210,255,.3) 0 45%, rgba(200,210,255,0) 72%); }
.fx.dk .cl { background: radial-gradient(ellipse at 50% 55%, rgba(120,125,155,.6) 0 45%, rgba(120,125,155,0) 72%); } :host(.dark) .fx.dk .cl { background: radial-gradient(ellipse at 50% 55%, rgba(20,22,45,.7) 0 45%, rgba(20,22,45,0) 72%); }
.fx .dr { top: -24px; width: 2px; height: 20px; border-radius: 2px; background: linear-gradient(transparent, rgba(90,140,230,.7)); transform: rotate(12deg); animation: fxrain linear infinite; } :host(.dark) .fx .dr { background: linear-gradient(transparent, rgba(160,200,255,.65)); }
.fx .sn { top: -10px; width: 6px; height: 6px; border-radius: 50%; background: #fff; box-shadow: 0 0 4px rgba(120,140,200,.55); animation: fxsnow linear infinite; }
.fx .hl { top: -10px; width: 5px; height: 5px; border-radius: 50%; background: #e8f3ff; box-shadow: 0 0 3px rgba(80,120,200,.7); animation: fxrain linear infinite; }
.fx .fg { left: -30%; width: 160%; height: 34px; border-radius: 30px; background: linear-gradient(90deg, transparent, rgba(255,255,255,.7), transparent); animation: fxfog ease-in-out infinite alternate; } :host(.dark) .fx .fg { background: linear-gradient(90deg, transparent, rgba(210,215,240,.22), transparent); }
.fx .fl { inset: 0; background: rgba(255,255,255,.8); opacity: 0; animation: fxflash 7s infinite; } :host(.dark) .fx .fl { background: rgba(220,230,255,.45); }
@keyframes fxpulse { 50% { transform: scale(1.08); opacity: .85; } } @keyframes fxtw { 50% { opacity: .2; } }
@keyframes fxdrift { from { transform: translateX(-190px); } to { transform: translateX(520px); } }
@keyframes fxrain { to { transform: translateY(330px) rotate(12deg); } } @keyframes fxsnow { 0% { transform: translate(0,0); } 50% { transform: translate(14px,150px); } 100% { transform: translate(-6px,320px); } }
@keyframes fxfog { from { transform: translateX(-8%); } to { transform: translateX(8%); } }
@keyframes fxflash { 0%, 90%, 94%, 100% { opacity: 0; } 91% { opacity: 1; } 92% { opacity: .15; } 93% { opacity: .85; } }
@media (prefers-reduced-motion: reduce) { .fx i { animation: none !important; } }
.kb { position: fixed; left: 10px; bottom: 8px; z-index: 50; display: flex; gap: 8px; } .kb button { width: 38px; height: 38px; border: 1px solid var(--line); border-radius: 50%; display: grid; place-items: center; cursor: pointer; background: var(--bg1); color: var(--ink); opacity: .9; --mdc-icon-size: 20px; box-shadow: 0 2px 10px rgba(0,0,0,.35); } .kb button.act { background: rgba(143,120,224,.75); color: #fff; border-color: transparent; }
:host(.pt) .app { max-width: none; }
/* hero */
.hero { padding: 20px 20px 18px; position: relative; overflow: hidden; background: linear-gradient(135deg, #ffe3ef 0%, #e4dcff 55%, #d3ebff 100%); border: 0; color: #3a3552; }
:host(.dark) .hero { background: linear-gradient(135deg, #4a2e57 0%, #35306a 55%, #26466b 100%); color: #f6f2ff; }
.hero:after { content: ''; position: absolute; right: -40px; top: -50px; width: 190px; height: 190px; border-radius: 50%; background: radial-gradient(circle, rgba(255,255,255,.65), transparent 70%); }
:host(.dark) .hero:after { background: radial-gradient(circle, rgba(255,255,255,.14), transparent 70%); }
.wbadge ha-icon { --mdc-icon-size: 17px; }
.tg { position: absolute; right: 14px; top: 14px; z-index: 2; border: 0; width: 38px; height: 38px; border-radius: 50%; background: rgba(255,255,255,.55); color: inherit; cursor: pointer; display: grid; place-items: center; }
:host(.dark) .tg { background: rgba(255,255,255,.14); }
.hi { font-size: 15px; font-weight: 700; opacity: .75; }
.time { font-size: 54px; font-weight: 800; letter-spacing: -.02em; line-height: 1; margin: 4px 0 2px; }
.date { font-size: 14px; opacity: .72; font-weight: 600; text-transform: capitalize; }
.wx { display: flex; align-items: center; gap: 12px; margin-top: 16px; position: relative; z-index: 1; }
.wx .ic { width: 54px; height: 54px; border-radius: 18px; background: rgba(255,255,255,.6); display: grid; place-items: center; color: #7a67d6; }
:host(.dark) .wx .ic { background: rgba(255,255,255,.14); color: #d8ccff; }
.wx .ic ha-icon { --mdc-icon-size: 32px; }
.wx .t { font-size: 28px; font-weight: 800; line-height: 1; }
.wx .d { font-size: 13px; opacity: .75; font-weight: 600; margin-top: 3px; }
.wx .grow { flex: 1; }
.mini { display: flex; gap: 8px; flex-wrap: wrap; } .mini small { font-size: .8em; font-weight: 600; opacity: .8; }
.mini span { white-space: nowrap; background: rgba(255,255,255,.55); border-radius: 999px; padding: 5px 11px; font-size: 12.5px; font-weight: 700; }
:host(.dark) .mini span { background: rgba(255,255,255,.12); }

/* status */
@media (min-width: 900px) { .lk.lkm { display: none !important; } }
.status { padding: 14px 14px 10px; position: relative; overflow: hidden; } .status.sv2 { border: 2px solid #e5576f; } .status.sv1 { border: 2px solid #d9a521; }
:host(.lite) .card, :host(.lite) .sheet, :host(.lite) #popbd, :host(.lite) .fm, :host(.lite) .hdr { backdrop-filter: none !important; -webkit-backdrop-filter: none !important; }
:host(.lite) .card, :host(.lite) .room, :host(.lite) .dev { box-shadow: none !important; } :host(.lite) .wm { display: none !important; } :host(.lite) * { transition: none !important; } :host(.lite) #mpl .mpw, :host(.lite) #clp .clw, :host(.lite) #asp .apw, :host(.lite) #bnav, :host(.lite) #bsh .bsd, :host(.lite) #bsh .bsp { backdrop-filter: none !important; -webkit-backdrop-filter: none !important; } /* tryb oszczedny: wylaczone ciezkie rzeczy - cienie, rozmycia, filtry i animowane tlo (linie Aurory, sezonowe liscie / snieg); zostaja: tlo pogodowe, equalizer radia i przewijanie tytulow */
:host(.lite) :not(.fx):not(.cl):not(.dr):not(.sn):not(.hl):not(.st):not(.fg):not(.sun):not(.moon):not(.fl) { box-shadow: none !important; text-shadow: none !important; filter: none !important; backdrop-filter: none !important; -webkit-backdrop-filter: none !important; }
:host(.lite) #hudbg, :host(.lite) #hudbg *, :host(.lite) #hudbg *::before, :host(.lite) #hudbg *::after { animation: none !important; }
:host(.lite) #leaves, :host(.lite) #piles, :host(.lite) #cleaner { display: none !important; }
:host(.lite) .pn.lv, :host(.lite) #bnav .fab.red, :host(.lite) #abar, :host(.lite) #bsh .bsp, :host(.lite) #bsh .bsd { animation: none !important; }
.status > * { position: relative; z-index: 1; } .status > .wm { position: absolute; z-index: 0; right: -22px; bottom: -26px; width: 190px; height: 190px; --mdc-icon-size: 190px; opacity: .13; pointer-events: none; transform: rotate(-12deg); }
.ok { display: flex; align-items: center; gap: 12px; padding: 4px 6px 6px; font-weight: 800; }
.ok .b { width: 42px; height: 42px; border-radius: 15px; background: #d4f5e2; color: #2f9d6c; display: grid; place-items: center; }
:host(.dark) .ok .b { background: rgba(63,178,127,.22); color: #7fe6b6; }
.ok small { display: block; color: var(--ink2); font-weight: 600; font-size: 12.5px; margin-top: 1px; }
.iss { display: flex; align-items: center; gap: 11px; padding: 9px 10px; border-radius: 18px; margin-bottom: 7px; font-size: 13.5px; font-weight: 700; line-height: 1.25; }
.iss ha-icon { --mdc-icon-size: 22px; flex: none; }
.iss.s2 { background: #ffdde3; color: #b8324f; } .iss.s1 { background: #fff0c2; color: #8f6a00; } .iss.s0 { background: #dbeafe; color: #2f6db5; }
:host(.dark) .iss.s2 { background: rgba(229,87,111,.2); color: #ff9fb0; } :host(.dark) .iss.s1 { background: rgba(217,165,33,.2); color: #ffd666; } :host(.dark) .iss.s0 { background: rgba(90,155,224,.2); color: #9cc8ff; }
.iss small { display: block; font-weight: 600; opacity: .8; font-size: 11.5px; }
.more { background: none; border: 0; color: var(--ink2); font: inherit; font-weight: 800; font-size: 12.5px; padding: 6px 10px; cursor: pointer; }
.iss.tp { cursor: pointer; } .iss .it { flex: 1; min-width: 0; } .iss .chev { margin-left: auto; opacity: .7; --mdc-icon-size: 20px; }
.mo { margin-top: 8px; padding-top: 8px; border-top: 1px solid rgba(120,100,60,.25); display: flex; flex-direction: column; gap: 5px; }
.mo div { display: flex; gap: 10px; font-size: 12.5px; } .mo span { flex: 0 0 62px; opacity: .7; font-weight: 700; } .mo b { font-weight: 800; flex: 1; }

/* szybkie akcje */
.mic { border: 0; background: var(--card); color: var(--ink2); border: 1px solid var(--line); width: 38px; height: 38px; border-radius: 50%; cursor: pointer; display: grid; place-items: center; flex: none; padding: 0; } .mic.on { color: #e5576f; background: #ffd9e6; }
.hb { border: 1px solid var(--line); background: var(--card); color: var(--ink2); width: 32px; height: 32px; border-radius: 50%; cursor: pointer; display: grid; place-items: center; padding: 0; margin-left: 6px; } .hb ha-icon { --mdc-icon-size: 18px; } .hb.on { background: #ffd9e6; color: #e5576f; }

.q { border: 0; font: inherit; cursor: pointer; padding: 14px 4px 11px; border-radius: 22px; display: flex; flex-direction: column; align-items: center; gap: 6px; color: var(--ink);
  font-size: 11.5px; font-weight: 800; background: var(--card); border: 1px solid var(--line); box-shadow: var(--shadow); transition: transform .12s; }
.q:active { transform: scale(.94); }
.q .i { width: 44px; height: 44px; border-radius: 16px; display: grid; place-items: center; }
.q.on { outline: 2px solid currentColor; }

/* pokoje */
.rooms { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.room { padding: 14px; position: relative; overflow: hidden; }
.room.alm { background: #ffd0d8; border: 2px solid #e5576f; box-shadow: 0 0 16px rgba(229,87,111,.55), var(--shadow); }
:host(.dark) .room.alm { background: rgba(229,87,111,.28); border-color: #ff6b85; }
.room.wide { grid-column: span 1; }
.room > * { position: relative; z-index: 1; } .room > .wm { position: absolute; z-index: 0; right: -18px; bottom: -22px; width: 150px; height: 150px; --mdc-icon-size: 150px; opacity: .1; pointer-events: none; transform: rotate(-12deg); }
.room .top { display: flex; align-items: center; gap: 10px; }
.room .bub { width: 40px; height: 40px; border-radius: 15px; display: grid; place-items: center; flex: none; }
.room .nm { font-weight: 800; font-size: 15.5px; line-height: 1.1; }
.dev[data-br] { touch-action: pan-y; user-select: none; -webkit-user-select: none; } .dev .bp { margin-left: auto; flex: none; font-size: 11px; font-weight: 800; opacity: .7; }
.room .pr { font-size: 11px; color: var(--ink2); font-weight: 700; display: flex; align-items: center; gap: 5px; margin-top: 2px; }
.room .pr i { width: 7px; height: 7px; border-radius: 50%; background: #b9b5cf; display: inline-block; }
.room .pr.on i { background: var(--good); box-shadow: 0 0 0 4px rgba(63,178,127,.2); }
.met { display: flex; gap: 8px; margin: 12px 0 2px; }
.met div { flex: 1; border-radius: 16px; padding: 8px 10px; background: var(--chip); }
.met b { font-size: 21px; font-weight: 800; letter-spacing: -.01em; } .met b small { font-size: 12px; font-weight: 700; opacity: .65; margin-left: 1px; }
.met span { display: block; font-size: 10.5px; color: var(--ink2); font-weight: 800; letter-spacing: .08em; text-transform: uppercase; }
.met .warn b { color: var(--warn); } .met .bad b { color: var(--bad); }
.devs { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
.devs.sh-sq, .devs.sh-ci { display: grid; grid-template-columns: repeat(auto-fill, minmax(62px, 1fr)); }
.devs.sh-sq .dev, .devs.sh-ci .dev { flex-direction: column; justify-content: center; gap: 3px; padding: 6px 4px; aspect-ratio: 1; text-align: center; min-width: 0; }
.devs.sh-sq .dev { border-radius: 18px; } .devs.sh-ci .dev { border-radius: 50%; }
.devs.sh-sq .dev span { font-size: 10px; max-width: 100%; } .devs.sh-ci .dev span, .devs.sh-sq .dev .bp, .devs.sh-ci .dev .bp { display: none; }
.devs.sh-pi .dev { flex: 0 1 auto; border-radius: 99px; padding: 8px 14px; }
.dev { flex: 1 1 100%; min-width: 0; border: 0; font: inherit; cursor: pointer; display: flex; align-items: center; gap: 8px; padding: 9px 10px; border-radius: 16px;
  background: var(--chip); color: var(--ink2); font-size: 12.5px; font-weight: 800; transition: all .15s; text-align: left; }
.dev ha-icon { --mdc-icon-size: 20px; flex: none; }
.dev span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
/* tekst nie mieszczacy sie w pasku (np. tytul utworu) przewija sie w poziomie; mieszczacy sie stoi w miejscu (cqw: Chrome 105+, starsze przegladarki: wielokropek) */
.school { padding: 4px 10px; max-height: 170px; overflow-y: auto; scrollbar-width: none; background: linear-gradient(145deg, rgba(255,200,80,.20), rgba(255,255,255,.04)) !important; } .school::-webkit-scrollbar { display: none; }
.scw { display: flex; align-items: center; gap: 8px; padding: 3px 0; font-size: 12.5px; line-height: 1.2; } .sch + .scw { border-top: 1px solid var(--line); } .scw ha-icon { --mdc-icon-size: 18px; color: #d9a521; flex: none; }
.scw .st { flex: 1; min-width: 0; } .scw .st { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .scw .st b { display: inline; font-weight: 800; } .scw .st small { opacity: .7; font-weight: 600; font-size: 11px; margin-left: 6px; }
.scw .sd { flex: none; font-weight: 800; font-size: 11.5px; padding: 2px 8px; border-radius: 99px; background: rgba(217,165,33,.22); color: inherit; } .scw.soon .sd { background: rgba(229,87,111,.28); } .scw.more2 { opacity: .7; font-size: 11px; justify-content: center; }
.trg { display: grid; grid-template-columns: minmax(0, .8fr) minmax(0, 1.4fr); gap: 8px; }
.trc { padding: 8px 2px; } .trc + .trc { border-top: 1px solid var(--line); } .trt { display: flex; align-items: baseline; gap: 10px; } .trt b { font-size: 18px; font-weight: 800; } .trt small { opacity: .7; font-weight: 700; font-size: 12px; }
.trl { display: flex; align-items: center; gap: 8px; font-size: 13px; padding: 2px 0 0 4px; } .trl ha-icon { --mdc-icon-size: 17px; color: #3a8fd9; flex: none; } .trl b { min-width: 34px; font-weight: 800; } .trl span { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; opacity: .9; }
.trl em { font-style: normal; font-weight: 800; font-size: 11.5px; padding: 1px 8px; border-radius: 99px; flex: none; } .trl em.late { background: rgba(229,87,111,.25); } .trl em.early { background: rgba(63,178,127,.25); }
#s-school h2.hl { color: #e0a420; text-shadow: 0 0 10px rgba(224,164,32,.55); } #s-school h2.hl ha-icon { color: #e0a420; } .nb { display: inline-grid; place-items: center; min-width: 20px; height: 20px; padding: 0 6px; margin-left: 8px; box-sizing: border-box; border-radius: 99px; background: #e5576f; color: #fff; font-size: 12px; font-weight: 800; letter-spacing: 0; text-shadow: none; box-shadow: 0 0 10px rgba(229,87,111,.55); }
.room .rnb { min-width: 0; flex: 1; } .room .nm { display: flex; align-items: center; gap: 12px; min-width: 0; } .room .nm .nmt { flex: none; } .room .nm .mpi { --mdc-icon-size: 17px; flex: none; } .room .nm .mpt { font-size: 12px; font-weight: 700; opacity: .85; }
@media (max-width: 899px) { .room .nm .mpt { display: none; } }
.mmv { max-width: 760px; margin: 0 auto; } .mmv h2 { justify-content: center; text-align: center; } .mmv .np, .mmv .npt, .mmv .wh { text-align: center; } .mmv .chips { justify-content: center; } .mmv .ctl { max-width: none; } .mmv .tvs { max-width: none; display: flex; flex-wrap: wrap; justify-content: center; } .mmv .tvs .tv { flex: 0 0 calc((100% - 20px) / 3); } .mmv h2 { margin-top: 20px; }   /* multimedia: calosc wysrodkowana */
.nw { display: inline-block; vertical-align: middle; margin-left: 8px; padding: 2px 8px; border-radius: 99px; font-size: 10px; font-weight: 800; letter-spacing: .06em; background: #e5576f; color: #fff; text-transform: none; } .nw.tnw { position: absolute; top: -2px; right: 2px; margin: 0; } .nwd { display: inline-block; width: 8px; height: 8px; margin-left: 7px; border-radius: 50%; background: #e5576f; box-shadow: 0 0 6px rgba(229,87,111,.8); } .nwc { box-shadow: inset 0 0 0 2px #e5576f !important; }
.nwb { display: flex; align-items: center; gap: 12px; padding: 12px 14px; margin: 0 0 12px; border: 1px solid rgba(229,87,111,.55) !important; background: linear-gradient(135deg, rgba(229,87,111,.20), rgba(224,164,32,.10)) !important; } .nwb ha-icon { --mdc-icon-size: 26px; color: #e5576f; flex: none; } .nwb b { display: block; font-size: 14px; font-weight: 800; } .nwb span { display: block; font-size: 13px; font-weight: 700; opacity: .9; margin-top: 2px; }
@media (max-width: 899px) { .room .top .msgb, .hdr .msgb { display: none; } }   /* telefon: przycisk wiadomosci tylko jako kafelek w widoku pokoju */
.msgb { margin-left: 8px; } .atg + .msgb { margin-left: 8px; } .fm textarea { font: inherit; font-size: 15px; font-weight: 600; color: var(--ink); background: var(--chip); border: 1px solid var(--line); border-radius: 14px; padding: 11px 12px; outline: 0; resize: none; } :host(.dark) .fm textarea { color-scheme: dark; } .mcnt { align-self: flex-end; font-size: 11px; font-weight: 700; color: var(--ink2); margin-top: -6px; }
.mq2, .mh2 { display: flex; flex-wrap: wrap; gap: 6px; } .mh2 small { flex: 0 0 100%; font-size: 11px; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; color: var(--ink2); } .fm .chipb { flex: none; padding: 8px 12px; font-size: 13px; border-radius: 99px; } .fm .chipb.hq { opacity: .75; }
/* ===== dashboard Aurora (config aurora:true), szeroki ekran: menu boczne + nowy ekran glowny ===== */
@media (min-width: 900px) {
  .app.sd { display: grid; grid-template-columns: 252px minmax(0, 1fr); gap: 16px; padding: 16px; max-width: none; align-items: start; min-height: var(--av, 100vh); }
  .app.sd .hdr, .app.sd .hdr.stk, .app.sd #sub.pv > .hdr, .app.an .hdr, .app.an .hdr.stk, .app.an #sub.pv > .hdr { position: static !important; background: none !important; backdrop-filter: none !important; -webkit-backdrop-filter: none !important; border-radius: 0; box-shadow: none !important; margin: 4px 0 16px !important; padding: 8px 0 10px !important; }
  .airt { box-sizing: border-box; width: 100%; min-width: 0; display: flex; align-items: center; gap: 10px; margin-top: 10px; padding: 9px 10px 9px 12px; border-radius: 14px; background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.1); cursor: pointer; } .airt > ha-icon { --mdc-icon-size: 22px; flex: none; } .airt .at { flex: 1; min-width: 0; display: flex; flex-direction: column; } .airt .at b { font-size: 13px; } .airt .at small { font-size: 11px; opacity: .75; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } .airt button { flex: none; display: flex; align-items: center; gap: 5px; border: 0; border-radius: 999px; padding: 7px 11px; font: inherit; font-size: 12px; font-weight: 700; color: inherit; background: rgba(255,255,255,.12); cursor: pointer; } .airt button.on { background: rgba(94,234,212,.25); color: #5eead4; } .airt button.wt { opacity: .6; } .airt button ha-icon { --mdc-icon-size: 16px; }
  #side { grid-column: 1; grid-row: 1; position: sticky; top: 16px; height: calc(var(--av, 100vh) - 32px); box-sizing: border-box; padding: 14px 12px 12px; border-radius: 22px; background: var(--card); border: 1px solid var(--line); box-shadow: var(--shadow); display: flex; flex-direction: column; overflow: hidden auto; scrollbar-width: none; z-index: 2; }
  #side::-webkit-scrollbar { display: none; }
  .app.sd #home, .app.sd #sub { grid-column: 2; grid-row: 1; min-width: 0; margin: 0; max-width: none; }
  .app.sd #home { display: grid; height: calc(var(--av, 100vh) - 32px); grid-template-columns: 1.55fr 1.3fr .75fr .95fr; grid-template-rows: 222px minmax(0, 1.55fr) minmax(0, .95fr); grid-template-areas: "status school cal cal" "rooms rooms rooms rooms" "light light light fuel"; gap: 14px 12px; align-items: stretch; }
  .app.sd #s-links, .app.sd #s-hero, .app.sd #s-air { display: none !important; }
  .app.sd #s-hero { grid-area: hero; } .app.sd #s-status { grid-area: status; } .app.sd #s-school { grid-area: school; } .app.sd #s-cal { grid-area: cal; } .app.sd #s-rooms { grid-area: rooms; } .app.sd #s-light { grid-area: light; }
  .app.sd #sub:not([data-v="szkola-wiadomosci"]):not([data-v="szkola-wiadomosc"]) .hdr .back { display: none; } .app.sd #hhome { display: none; }   /* menu boczne zastepuje strzalke wstecz (zostaje tylko w wiadomosciach Szkoly: wraca do Szkoly) */ .app.sd #s-fuel { grid-area: fuel; }
  .app.sd #s-air, .app.sd #s-status, .app.sd #s-school, .app.sd #s-cal, .app.sd #s-rooms, .app.sd #s-light, .app.sd #s-fuel { align-self: stretch; display: flex; flex-direction: column; min-height: 0; contain: size; }
  .app.sd #s-hero > .hero { flex: 1; min-height: 0; margin: 0; box-sizing: border-box; padding: 12px 16px; overflow: hidden; }
  .app.sd .hero .hi, .app.sd .hero .time, .app.sd .hero .date { display: none; }
  .app.sd .hero .wx { flex-wrap: wrap; gap: 8px 12px; } .app.sd .hero .wx .t { font-size: 44px; line-height: 1; } .app.sd .hero .wx .ic { width: 52px; height: 52px; } .app.sd .hero .mini { flex-wrap: wrap; }
  .app.sd #s-status > .status, .app.sd #s-school > .school, .app.sd #s-cal > .card.cal { flex: 1; min-height: 0; overflow-y: auto; scrollbar-width: none; }
  .app.sd #s-rooms > .rooms { flex: 1; min-height: 0; grid-template-columns: repeat(3, 1fr); grid-template-rows: repeat(2, minmax(0, 1fr)); gap: 12px; align-content: stretch; }
  .app.sd #s-rooms #alloff { display: none !important; }
  .app.sd .rooms .room { height: auto; min-height: 0; }
  .app.sd .rooms .room .devs { display: none; }
  .app.sd .rooms .room .met { margin-top: auto; } .app.sd .rooms .room .met div { padding: 6px 10px; } .app.sd .rooms .room .met b { font-size: 24px; } .app.sd .rooms .room { overflow: hidden; padding: 12px 14px; display: grid; grid-template-columns: minmax(0, 1fr) auto; grid-template-rows: auto minmax(0, 1fr); gap: 8px; align-items: center; } .app.sd .rooms .room .top { grid-column: 1; grid-row: 1; margin: 0; } .app.sd .rooms .room .wash { grid-column: 2; grid-row: 1; margin: 0; padding: 5px 10px; font-size: 11.5px; white-space: nowrap; } .app.sd .rooms .room .met { grid-column: 1 / -1; grid-row: 2; align-self: end; margin: 0; } .app.sd .rooms .room .wm { display: none; } .app.sd #s-cal .ev { padding: 3px 0; } .app.sd #s-cal .ev .dt { width: 36px; height: 36px; } .app.sd #s-cal h2, .app.sd #s-school h2, .app.sd #s-status h2 { white-space: nowrap; }
  .app.sd #s-light > .lt2 { flex: 1; min-height: 0; }
  .app.sd .lq2 { height: 56px; } .app.sd .lt2 { padding: 12px 16px 14px; gap: 12px; } .app.sd .lt2 .lcol { gap: 6px; } .app.sd .lq2 { overflow: hidden; padding: 0 10px; gap: 6px; } .app.sd .lq2 .nm { font-size: 14px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } .app.sd .lq2 .nm small { overflow: hidden; text-overflow: ellipsis; } .app.sd .lq2 .sw2 { width: 38px; height: 22px; } .app.sd .lq2 .sw2::after { width: 16px; height: 16px; top: 3px; } .app.sd .lq2.on .sw2::after { left: 19px; } .app.sd .lq2.aoff .nm { font-size: 13px; } .app.sd .lt2 .lcol { gap: 7px; }
  .app.sd #s-fuel #fpg { flex: 1; min-height: 0; display: flex; overflow-x: auto; overflow-y: hidden; scroll-snap-type: x mandatory; scrollbar-width: none; } .app.sd #s-fuel #fpg::-webkit-scrollbar { display: none; } .app.sd #s-fuel #fpg > .pg { flex: 0 0 100%; min-width: 0; scroll-snap-align: start; display: flex; flex-direction: column; box-sizing: border-box; } .app.sd #s-fuel #fpg > .pg > .card.air { flex: 1; min-height: 0; padding: 8px 10px; gap: 8px; } .app.sd #s-fuel #fpg > .pg > .fuel { flex: 1; }
  .app.sd #s-fuel .air .ring { width: 62px; height: 62px; flex: none; } .app.sd #s-fuel .air .tt { font-size: 14px; } .app.sd #s-fuel .air .ss { font-size: 11px; margin: 1px 0 5px; } .app.sd #s-fuel .air .dev { padding: 5px 10px; font-size: 12px; min-height: 0; }
  .app.sd #s-fuel h2 { cursor: pointer; white-space: nowrap; letter-spacing: .08em; } .app.sd #s-fuel h2 #fht { overflow: hidden; text-overflow: ellipsis; min-width: 0; }
  .app.sd #s-fuel .fu { gap: 6px; padding: 3px 8px; overflow: hidden; } .app.sd #s-fuel .fu .n { font-size: 10px; letter-spacing: .04em; flex: none; } .app.sd #s-fuel .fu .p { font-size: 17px; white-space: nowrap; flex: none; } .app.sd #s-fuel .fu .p small { font-size: 9.5px; } .app.sd #s-fuel .fu .tr { font-size: 10px; padding: 2px 6px; white-space: nowrap; flex: none; } .app.sd #s-fuel .fdt { display: inline-flex; gap: 5px; padding: 4px 2px; } .app.sd #s-fuel .fdt i { width: 7px; height: 7px; border-radius: 50%; background: var(--ink2); opacity: .4; } .app.sd #s-fuel .fdt i.nw { background: #e0a420; opacity: 1; box-shadow: 0 0 7px 1px rgba(224,164,32,.8); } .app.sd #s-fuel .fdt i.on { opacity: 1; background: var(--info); width: 18px; border-radius: 5px; }
  .app.sd #s-fuel .fuel { flex: 1; min-height: 0; grid-template-columns: 1fr; grid-template-rows: repeat(3, minmax(0, 1fr)); gap: 6px; } .app.sd #s-fuel .fu { display: flex; align-items: center; gap: 8px; padding: 4px 12px; min-height: 0; } .app.sd #s-fuel .fu > * { margin: 0; } .app.sd #s-fuel .fu .tr { margin-left: auto; }
}
#side .s2c { font-size: 36px; font-weight: 300; letter-spacing: -.02em; line-height: 1; padding: 0 6px; } #side .s2d { font-size: 12px; color: var(--ink2); padding: 6px 6px 0; font-weight: 600; }
#side .s2g { font-size: 10.5px; letter-spacing: .14em; font-weight: 700; color: var(--ink2); padding: 9px 8px 4px; }
#side .s2m { display: flex; align-items: center; gap: 10px; width: 100%; height: 29px; padding: 0 10px; border: 0; border-radius: 12px; background: transparent; color: var(--ink); font: inherit; font-size: 14px; font-weight: 700; cursor: pointer; text-align: left; }
#side .s2m ha-icon { --mdc-icon-size: 19px; color: var(--info); flex: none; } #side .s2m .nm { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
#side .s2m .pd, #side .s2m .pe { width: 7px; height: 7px; border-radius: 50%; flex: none; } #side .s2m .pd { background: var(--good); box-shadow: 0 0 6px var(--good); } #side .s2m .pe { background: var(--line); }
#side .s2m.on, #side .s2k.on { background: color-mix(in srgb, var(--info) 22%, transparent); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--info) 55%, transparent); }
#side .s2s { display: flex; flex-direction: column; gap: 4px; } #side .s2y { display: flex; flex-direction: column; gap: 6px; }
#side .s2k { display: flex; align-items: center; gap: 8px; height: 30px; padding: 0 9px; border: 1px solid var(--line); border-radius: 11px; background: var(--chip); color: var(--ink); font: inherit; font-size: 12px; font-weight: 700; cursor: pointer; text-align: left; min-width: 0; } #side .s2k.f { height: 32px; font-size: 13px; }
#side .s2k ha-icon { --mdc-icon-size: 16px; color: var(--info); flex: none; } #side .s2k.al { background: color-mix(in srgb, var(--warn) 24%, transparent); } #side .s2k.al ha-icon { color: var(--warn); }
#side .s2p { display: none; } #side .s2m .pn { width: 8px; height: 8px; border-radius: 50%; flex: none; background: #e0a420; box-shadow: 0 0 8px 1px rgba(224,164,32,.8); } .app.sd .hdr .hclk { display: none !important; }
#side #sroom, #side #ssc, #side #ssys { display: flex; flex-direction: column; gap: 4px; min-height: 0; } #side #sroom { flex: 6 1 auto; } #side #ssys { flex: 2.2 1 auto; } #side .s2s { flex: 4 1 auto; grid-auto-rows: 1fr; min-height: 0; gap: 6px; }
#side #sroom .s2m, #side #ssc .s2m, #side #ssys .s2k { flex: 1 1 34px; height: auto; min-height: 34px; max-height: 56px; } #side #shome { min-height: 40px; margin-top: 8px; } #side .s2m { font-size: 15px; } #side .s2m ha-icon { --mdc-icon-size: 22px; } #side .s2k { height: auto; min-height: 36px; font-size: 13px; } #side .s2k ha-icon { --mdc-icon-size: 18px; }
#side .swx { flex: none; position: relative; isolation: isolate; overflow: hidden; padding: 12px 14px 10px; border-radius: 18px; background: color-mix(in srgb, var(--info) 10%, transparent); border: 1px solid var(--line); cursor: pointer; box-sizing: border-box; color: #fff; margin-bottom: 8px; } #side .swx .s2c { padding: 0; } #side .swx .s2d { padding: 2px 0 8px; } #side #swr { display: flex; align-items: center; gap: 10px; } #side #swr > ha-icon { --mdc-icon-size: 34px; flex: none; } #side #swr .wt { flex: 1; min-width: 0; display: flex; flex-direction: column; } #side #swr .wt b { font-size: 26px; line-height: 1.05; font-weight: 700; } #side #swr .wt small { font-size: 12px; opacity: .85; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } #side #swr .wh { flex: none; display: inline-flex; align-items: center; gap: 1px; font-size: 13px; font-weight: 700; padding: 4px 8px 4px 4px; border-radius: 999px; background: rgba(255,255,255,.14); } #side #swr .wh ha-icon { --mdc-icon-size: 17px; }
#side #spg { flex: 1 1 auto; min-height: 0; display: flex; overflow-x: auto; overflow-y: hidden; scroll-snap-type: x mandatory; scrollbar-width: none; margin-top: 2px; } #side #spg::-webkit-scrollbar { display: none; } #side #spg .pg { flex: 0 0 100%; box-sizing: border-box; padding: 0 2px; min-width: 0; scroll-snap-align: start; display: flex; flex-direction: column; min-height: 0; } #side #spg .pg #sroom, #side #spg .pg .s2s { flex: 1 1 auto; }
#side .spd { flex: none; display: flex; align-items: center; justify-content: center; gap: 8px; padding: 6px 0 6px; } #side .spd .d { width: 9px; height: 9px; padding: 0; border: 0; border-radius: 50%; background: var(--ink2); opacity: .4; } #side .spd .d.on { opacity: 1; background: var(--info); width: 22px; border-radius: 6px; } /* radio gra: zielony korektor przy skrocie Radio, kropka przy stronie skrotow / przycisku Wiecej */
.eqm { display: inline-flex; align-items: flex-end; gap: 2px; height: 13px; flex: none; margin-left: 4px; } .eqm b { width: 3px; background: #3fd69a; border-radius: 1px; animation: eqm 1s ease-in-out infinite; } .eqm b:nth-child(2) { animation-delay: .25s; } .eqm b:nth-child(3) { animation-delay: .5s; } @keyframes eqm { 0%, 100% { height: 3px; } 50% { height: 13px; } }
#side .s2m .eqm { margin-right: 2px; } #bsh .bsl button .eqm { position: absolute; top: 9px; right: 10px; } #bsh .bsl button .rpn { font-size: 10px; font-weight: 700; color: #3fd69a; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
#side .spd[data-rp="1"] .d[data-pg="1"] { background: #3fd69a; opacity: 1; box-shadow: 0 0 7px 1px rgba(63,214,154,.8); } #side .spd[data-rp="1"]:not(.p2) .nx::before { content: ""; width: 7px; height: 7px; border-radius: 50%; background: #3fd69a; box-shadow: 0 0 7px 1px rgba(63,214,154,.8); margin-right: 5px; }
#bnav button[data-n="links"].rp:not(.nw):not(.lv) i { display: block; background: #3fd69a; box-shadow: 0 0 8px 2px rgba(63,214,154,.85); }

#side .spd[data-nw="1"] .d[data-pg="1"] { background: #e0a420; opacity: 1; box-shadow: 0 0 7px 1px rgba(224,164,32,.8); } #side .spd[data-nw="1"]:not(.p2) .nx::before { content: ""; width: 7px; height: 7px; border-radius: 50%; background: #e0a420; box-shadow: 0 0 7px 1px rgba(224,164,32,.8); margin-right: 5px; }
#side .spd .nx { display: inline-flex; align-items: center; gap: 2px; margin-left: 8px; border: 0; background: transparent; color: var(--ink2); font: inherit; font-size: 12px; font-weight: 700; padding: 6px 4px; } #side .spd .nx ha-icon { --mdc-icon-size: 16px; }
#side #ssys { flex: none; } #side #ssys .s2k { flex: none; min-height: 38px; }
#side #s-as { margin: 8px 0 0; flex: none !important; height: 52px !important; display: block !important; align-self: auto !important; } #side #s-as > h2 { display: none; } #side #s-as > .card.as { display: block; position: relative; padding: 0; background: transparent !important; border: 0 !important; box-shadow: none !important; height: 52px; flex: none; min-height: 52px; }
#side #s-as .lst { position: absolute; inset: 0; display: flex; align-items: center; gap: 0; } #side #s-as .listen { position: relative; flex: 1; height: 52px; aspect-ratio: auto; border-radius: 18px !important; flex-direction: row; gap: 12px; padding: 0 12px; justify-content: flex-start; font-size: 13px; text-align: left; box-shadow: none !important; }
#side #s-as .listen .orbi ha-icon { --mdc-icon-size: 30px; } #side #s-as .listen .orbt { text-align: left; max-width: none; font-size: 13px; } #side #s-as .listen::before, #side #s-as .listen::after { display: none; } #side #s-as .mic { display: none !important; }
.lt2 { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); gap: 12px; padding: 14px 16px 16px; position: relative; align-items: stretch; }
.lt2 .lcol { display: flex; flex-direction: column; gap: 7px; min-width: 0; } .lt2 .lcol h3 { margin: 0 0 2px; font-size: 12px; letter-spacing: .1em; font-weight: 800; color: var(--ink2); text-transform: uppercase; display: flex; align-items: center; gap: 7px; padding: 0 4px; }
.lt2 .lcol h3 i { width: 7px; height: 7px; border-radius: 50%; background: var(--line); flex: none; } .lt2 .lcol h3 i.on { background: var(--warn); box-shadow: 0 0 6px var(--warn); }
.lq2 { flex: none; height: 56px; min-height: 0; border: 1px solid var(--line); border-radius: 18px; padding: 0 12px; display: flex; align-items: center; gap: 8px; background: var(--chip); color: var(--ink); font: inherit; cursor: pointer; text-align: left; box-sizing: border-box; }
.lq2.on { background: linear-gradient(135deg, color-mix(in srgb, var(--info) 38%, transparent), color-mix(in srgb, var(--info) 16%, transparent)); border-color: var(--info); }
.lq2 .nm { flex: 1; min-width: 0; font-size: 14px; font-weight: 800; line-height: 1.15; } .lq2 .nm small { display: block; font-size: 11px; font-weight: 600; opacity: .7; margin-top: 3px; }
.lq2 .sw2 { width: 46px; height: 26px; border-radius: 99px; background: var(--line); position: relative; flex: none; } .lq2 .sw2::after { content: ""; position: absolute; left: 3px; top: 3px; width: 20px; height: 20px; border-radius: 50%; background: var(--ink2); transition: left .15s; } .lq2.on .sw2 { background: var(--info); } .lq2.on .sw2::after { left: 23px; background: #07131f; }
.off2 { position: absolute; right: 14px; top: -38px; display: flex; align-items: center; gap: 8px; height: 32px; padding: 0 14px; border: 0; border-radius: 99px; background: color-mix(in srgb, var(--warn) 30%, transparent); color: var(--warn); font: inherit; font-size: 13px; font-weight: 800; cursor: pointer; box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--warn) 60%, transparent); } .off2 ha-icon { --mdc-icon-size: 16px; }
.lq2.aoff { background: color-mix(in srgb, var(--warn) 24%, transparent); border-color: color-mix(in srgb, var(--warn) 60%, transparent); color: var(--warn); } .lq2.aoff small { color: var(--warn); opacity: .85; } .lq2.aoff ha-icon { --mdc-icon-size: 26px; color: var(--warn); flex: none; }
.lcn { font-size: 12px; font-weight: 700; color: var(--info); }
/* ===== Aurora: usprawnienia (reszta w porzadku, szkola 2-liniowa, prognoza godzinowa, wyrozniony kafelek, suwak jasnosci) ===== */
.okh { font-size: 10.5px; letter-spacing: .12em; font-weight: 700; color: var(--ink2); margin: 8px 0 2px; } .ok1 { display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 700; min-height: 26px; } .ok1 ha-icon { --mdc-icon-size: 16px; color: var(--good); flex: none; } .ok1 small { margin-left: auto; font-size: 11px; font-weight: 600; color: var(--ink2); }
.scw.s2l { min-height: 40px; gap: 10px; } .scw.s2l .av { width: 28px; height: 28px; border-radius: 50%; display: grid; place-items: center; font-size: 12.5px; font-weight: 800; color: #07131f; flex: none; } .scw.s2l .st small { display: block; }
.hrs { display: flex; gap: 4px; margin-top: 6px; position: relative; z-index: 1; } .hrs .hr { flex: 1; min-width: 0; display: flex; flex-direction: column; align-items: center; gap: 1px; padding: 3px 0; border-radius: 12px; background: rgba(7,12,30,.35); font-size: 11px; font-weight: 700; color: #eef2ff; } .hrs .t { opacity: .75; font-weight: 600; } .hrs .b { width: 10px; height: 20px; border-radius: 6px; background: rgba(255,255,255,.12); display: flex; align-items: flex-end; overflow: hidden; } .hrs .b i { display: block; width: 100%; border-radius: 6px; background: linear-gradient(#9fd0ff, #38bdf8); } .hrs .p { color: #9fd0ff; font-size: 10px; } .hrs .c { font-size: 12.5px; font-weight: 800; }
.app.sd .hero .hh > .mini { display: none; } .app.sd #s-hero > .hero { display: grid; grid-template-columns: auto minmax(0, 1fr); align-content: start; align-items: center; gap: 6px 10px; } .app.sd #s-hero > .hero > .hrs, .app.sd #s-hero > .hero > .hh { grid-column: 1 / -1; margin-top: 0; } .app.sd #s-hero > .hero > .mini { display: flex; flex-direction: column; gap: 5px; margin: 0; align-items: flex-start; } .app.sd #s-hero > .hero > .wx { margin: 0; } .app.sd .hero .hh .hhl { max-height: 30px; }
.app.sd .room .nm { flex-wrap: wrap; row-gap: 3px; } .app.sd .room.wn { border-color: rgba(251,191,36,.75) !important; box-shadow: 0 0 0 1px rgba(251,191,36,.35), 0 0 22px rgba(251,191,36,.28), inset 0 0 26px rgba(251,191,36,.08) !important; } .wb { font-size: 11px; font-weight: 800; padding: 3px 9px; border-radius: 99px; background: rgba(251,191,36,.25); color: #fde68a; flex: none; white-space: nowrap; }
.lpbd { position: fixed; inset: 0; z-index: 40; background: rgba(3,6,16,.35); } .lpop { position: fixed; box-sizing: border-box; padding: 12px 14px; border-radius: 18px; background: var(--bg1); border: 1px solid var(--info); box-shadow: 0 16px 34px rgba(0,0,0,.55); display: flex; flex-direction: column; gap: 10px; color: var(--ink); } .lpop .pt { font-size: 12px; font-weight: 800; } .lpop .pr { display: flex; justify-content: space-between; align-items: center; font-size: 11px; color: var(--ink2); font-weight: 600; } .lpop .pr b { font-size: 15px; color: var(--ink); font-weight: 800; }
.lpop input[type=range] { -webkit-appearance: none; appearance: none; width: 100%; height: 30px; border-radius: 99px; background: var(--chip); outline: 0; margin: 0; } .lpop input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; width: 32px; height: 32px; border-radius: 50%; background: var(--ink); box-shadow: 0 2px 10px rgba(0,0,0,.5); border: 0; } .lpop input[type=range]::-moz-range-thumb { width: 32px; height: 32px; border-radius: 50%; background: var(--ink); border: 0; }
.mq { display: block; flex: 1 1 0; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; container-type: inline-size; } .mq > i { display: inline-block; font-style: normal; animation: mqs 12s ease-in-out infinite alternate; will-change: transform; }
@keyframes mqs { 0%, 18% { transform: translateX(0); } 82%, 100% { transform: translateX(min(0px, calc(100cqw - 100%))); } }
@media (prefers-reduced-motion: reduce) { .mq > i { animation: none; } }

.dev.on { color: #3a3552; box-shadow: 0 4px 14px rgba(0,0,0,.08); }
.dev:active { transform: scale(.95); }
:host(:not(.dark)) .room .dev, :host(:not(.dark)) .room .met div { background: rgba(124,106,190,.1); } :host(:not(.dark)) .room > .wm { opacity: .22; }   /* jasny motyw: przyciski i metryki odcinaja sie od bialego kafla, ikona pokoju widoczna */
.wash { margin-top: 10px; display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 16px; background: var(--chip); font-size: 12.5px; font-weight: 800; color: var(--ink2); }
.wash.run { background: #d3e8ff; color: #2f6db5; } .wash.end { background: #d4f5e2; color: #2f9d6c; }
:host(.dark) .wash.run { background: rgba(90,155,224,.22); color: #9cc8ff; } :host(.dark) .wash.end { background: rgba(63,178,127,.22); color: #7fe6b6; }
.rvg { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: 12px; align-items: start; } .rvb { min-width: 0; } @media (max-width: 700px) { .rvg > .rvb { grid-column: 1 / -1 !important; } }
.room .wash { margin-top: 8px; gap: 8px; padding: 9px 10px; line-height: 1.25; } .room .wash ha-icon { --mdc-icon-size: 20px; flex: none; }
.wash.run ha-icon { animation: sway 2.6s ease-in-out infinite; }
@keyframes sway { 0%,100% { transform: rotate(-6deg); } 50% { transform: rotate(6deg); } }

/* powietrze */
.air { padding: 16px; display: flex; align-items: center; gap: 16px; }
.ring { width: 96px; height: 96px; flex: none; position: relative; }
.ring svg { width: 100%; height: 100%; transform: rotate(-90deg); } .ring .c { position: absolute; inset: 0; display: grid; place-content: center; text-align: center; }
.ring b { font-size: 24px; font-weight: 800; line-height: 1; } .ring small { font-size: 10.5px; font-weight: 800; color: var(--ink2); letter-spacing: .1em; }
.air .tx { flex: 1; min-width: 0; } .air .tt { font-weight: 800; font-size: 17px; } .air .ss { font-size: 12.5px; color: var(--ink2); font-weight: 600; margin: 3px 0 10px; }

/* paliwa */
.fuel { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
.fu { padding: 14px 8px; text-align: center; }
.air, .fu, .cal { position: relative; overflow: hidden; } .air > *, .fu > *, .cal > * { position: relative; z-index: 1; } .air > .wm, .fu > .wm, .cal > .wm { position: absolute; z-index: 0; right: -14px; bottom: -18px; width: 120px; height: 120px; --mdc-icon-size: 120px; opacity: .1; pointer-events: none; transform: rotate(-12deg); } .fu > .wm { width: 80px; height: 80px; --mdc-icon-size: 80px; right: -10px; bottom: -12px; } .cal > .wm { width: 150px; height: 150px; --mdc-icon-size: 150px; }
:host(:not(.dark)) .air > .wm, :host(:not(.dark)) .fu > .wm, :host(:not(.dark)) .cal > .wm { opacity: .22; }
.fu .n { font-size: 11.5px; font-weight: 800; letter-spacing: .1em; color: var(--ink2); }
.fu .p { font-size: 22px; font-weight: 800; margin: 4px 0 2px; letter-spacing: -.01em; } .fu .p small { font-size: 11px; opacity: .6; font-weight: 700; }
.fu .tr { font-size: 11.5px; font-weight: 800; border-radius: 999px; display: inline-block; padding: 2px 9px; background: var(--chip); }
.fu .tr.up { color: var(--bad); } .fu .tr.dn { color: var(--good); }

/* kalendarz */
.cal { padding: 8px 14px; }
.ev { display: flex; align-items: center; gap: 12px; padding: 11px 0; border-bottom: 1px solid var(--line); }
.ev:last-child { border: 0; }
.ev .dt { width: 48px; height: 52px; border-radius: 16px; background: #e6dcff; color: #6b55c9; display: flex; flex-direction: column; align-items: center; justify-content: center; flex: none; line-height: 1.05; }
:host(.dark) .ev .dt { background: rgba(143,120,224,.25); color: #cdbfff; }
.ev .dt b { font-size: 19px; font-weight: 800; } .ev .dt small { font-size: 10px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; }
.ev .tt { font-weight: 800; font-size: 14.5px; } .ev .wh { font-size: 12px; color: var(--ink2); font-weight: 600; margin-top: 2px; }
.empty { color: var(--ink2); font-weight: 700; font-size: 13px; padding: 14px 4px; text-align: center; }

/* asystent */
.as { padding: 14px; }

.m { padding: 10px 13px; border-radius: 18px; font-size: 13.5px; font-weight: 600; line-height: 1.35; max-width: 88%; white-space: pre-wrap; }
.m.u { align-self: flex-end; background: #dcd3ff; color: #3a3552; border-bottom-right-radius: 6px; }
.m.a { align-self: flex-start; background: var(--chip); border-bottom-left-radius: 6px; }
:host(.dark) .m.u { background: rgba(143,120,224,.35); color: #f1eefc; }
.inp { display: flex; gap: 8px; }
.inp input { flex: 1; min-width: 0; border: 1px solid var(--line); background: var(--chip); color: var(--ink); border-radius: 999px; padding: 12px 16px; font: inherit; font-size: 14px; font-weight: 600; outline: 0; }
.inp input:focus { border-color: #8f78e0; }
.send { border: 0; width: 46px; height: 46px; border-radius: 50%; background: linear-gradient(135deg, #b9a6ff, #ff9fc6); color: #fff; cursor: pointer; display: grid; place-items: center; flex: none; }

.lst { display: flex; gap: 10px; align-items: center; } .listen { flex: 1; border: 0; border-radius: 999px; padding: 16px 20px; font: inherit; font-weight: 800; font-size: 15px; color: #fff; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 10px; background: linear-gradient(135deg, #b9a6ff, #ff9fc6); box-shadow: var(--shadow); } .listen ha-icon { --mdc-icon-size: 26px; } .listen.on { animation: lpulse 1.4s ease-in-out infinite; } @keyframes lpulse { 50% { box-shadow: 0 0 0 8px rgba(185,166,255,.35); } }

.card.chatx { padding: 12px 14px 14px; display: flex; flex-direction: column; } .chtop { display: flex; align-items: center; gap: 10px; margin-bottom: 6px; }
.chst { display: inline-flex; align-items: center; gap: 8px; font-size: 12px; font-weight: 800; color: var(--ink2); letter-spacing: .04em; } .chst i { width: 9px; height: 9px; border-radius: 50%; background: #b9b5cf; } .chst.on { color: #8f78e0; } .chst.on i { background: #8f78e0; box-shadow: 0 0 0 4px rgba(143,120,224,.25); }
.chst { font-size: 15px; gap: 10px; letter-spacing: 0; } .chst i { width: 14px; height: 14px; } .chst.on.listening { color: #3f8fe0; } .chst.on.listening i { background: #3f8fe0; box-shadow: 0 0 0 5px rgba(63,143,224,.28); animation: lpulse2 1.1s ease-in-out infinite; }
.chst.on.processing { color: #d9a521; } .chst.on.processing i { background: #d9a521; box-shadow: 0 0 0 5px rgba(217,165,33,.28); animation: lpulse2 .7s ease-in-out infinite; } .chst.on.responding { color: #3fb27f; } .chst.on.responding i { background: #3fb27f; box-shadow: 0 0 0 5px rgba(63,178,127,.28); animation: lpulse2 .9s ease-in-out infinite; }
@keyframes lpulse2 { 50% { transform: scale(1.35); } }
.live { align-self: flex-start; display: inline-flex; align-items: center; gap: 10px; padding: 10px 16px 10px 10px; border-radius: 22px; margin: 4px 0 8px; font-size: 14px; font-weight: 800; background: rgba(63,143,224,.16); color: #3f8fe0; } .live .lic { width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center; background: #3f8fe0; color: #fff; animation: lpulse2 1.1s ease-in-out infinite; --mdc-icon-size: 20px; }
.live.processing { background: rgba(217,165,33,.16); color: #d9a521; } .live.processing .lic { background: #d9a521; animation-duration: .7s; } .live.responding { background: rgba(63,178,127,.16); color: #3fb27f; } .live.responding .lic { background: #3fb27f; animation-duration: .9s; }
.live .eq { display: inline-flex; align-items: center; gap: 3px; height: 22px; } .live .eq i { width: 4px; border-radius: 2px; background: currentColor; height: 6px; animation: eqb .9s ease-in-out infinite; } .live .eq i:nth-child(2) { animation-delay: .12s; } .live .eq i:nth-child(3) { animation-delay: .24s; } .live .eq i:nth-child(4) { animation-delay: .36s; } .live .eq i:nth-child(5) { animation-delay: .48s; } @keyframes eqb { 50% { height: 22px; } }
.pipesel { margin-left: auto; display: flex; align-items: center; gap: 10px; font-size: 12px; font-weight: 800; color: var(--ink2); text-transform: uppercase; letter-spacing: .08em; } .pipesel select { font: inherit; font-size: 13.5px; letter-spacing: 0; text-transform: none; font-weight: 800; color: var(--ink); background: var(--card); border: 1px solid var(--line); border-radius: 999px; padding: 9px 16px; max-width: 280px; cursor: pointer; } .pipesel option { background: var(--bg1); color: var(--ink); }
.chclr { border: 0; font: inherit; font-size: 12px; font-weight: 800; color: var(--ink2); background: var(--chip); border-radius: 999px; padding: 6px 12px; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; } .chclr ha-icon { --mdc-icon-size: 16px; }
.chlog { overflow-y: auto; height: min(52vh, 460px); min-height: 220px; padding: 2px 2px 8px; scrollbar-width: none; } .chlog::-webkit-scrollbar { display: none; }
.chform { margin-top: 8px; align-items: center; } .mic2 { border: 0; width: 46px; height: 46px; border-radius: 50%; background: var(--chip); color: var(--ink2); cursor: pointer; display: grid; place-items: center; flex: none; } .mic2.on { background: #8f78e0; color: #fff; }
.m.typing { display: inline-flex; gap: 5px; padding: 14px 16px; } .m.typing i { width: 7px; height: 7px; border-radius: 50%; background: var(--ink2); opacity: .5; animation: tp 1s infinite ease-in-out; } .m.typing i:nth-child(2) { animation-delay: .15s; } .m.typing i:nth-child(3) { animation-delay: .3s; } @keyframes tp { 0%, 80%, 100% { opacity: .25; } 40% { opacity: 1; } }
.cv { margin-bottom: 14px; display: flex; flex-direction: column; } .cm { font-size: 10.5px; font-weight: 800; color: var(--ink2); margin: 0 4px 4px; } .cv .m { margin-bottom: 5px; } .tc { display: flex; flex-wrap: wrap; gap: 5px; margin: 2px 4px; } .tc span { font-size: 10.5px; font-weight: 800; padding: 2px 9px; border-radius: 99px; background: var(--chip); color: var(--ink2); }

/* linki */
.lk.alarm { background: #ffd0d8; color: #b3243f; border: 2px solid #e5576f; box-shadow: 0 0 14px rgba(229,87,111,.55), var(--shadow); }
:host(.dark) .lk.alarm { background: rgba(229,87,111,.35); color: #ffc2cd; border-color: #ff6b85; }
.lk.glow { border-color: #e8794a; box-shadow: 0 0 14px rgba(232,121,74,.5), var(--shadow); }
.lk { position: relative; } .lk .lkb { position: absolute; top: 6px; right: 8px; min-width: 20px; height: 20px; padding: 0 6px; box-sizing: border-box; border-radius: 99px; background: #e5576f; color: #fff; font-weight: 800; font-size: 12px; line-height: 20px; font-style: normal; text-align: center; box-shadow: 0 2px 6px rgba(229,87,111,.45); }
.links { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
.lk { border: 0; font: inherit; cursor: pointer; padding: 14px 6px; border-radius: 20px; display: flex; flex-direction: column; align-items: center; gap: 6px; font-size: 11.5px; font-weight: 800;
  color: var(--ink); background: var(--card); border: 1px solid var(--line); box-shadow: var(--shadow); }
.lk .i { width: 38px; height: 38px; border-radius: 14px; display: grid; place-items: center; }

/* dolny pasek */
.nav { position: fixed; left: 50%; transform: translateX(-50%); bottom: 14px; z-index: 5; display: flex; gap: 4px; padding: 6px; border-radius: 999px; background: var(--card);
  backdrop-filter: blur(20px) saturate(1.4); -webkit-backdrop-filter: blur(20px) saturate(1.4); border: 1px solid var(--line); box-shadow: 0 10px 32px rgba(90,70,160,.22); }
.nav button { border: 0; background: none; font: inherit; cursor: pointer; color: var(--ink2); width: 54px; height: 46px; border-radius: 999px; display: grid; place-items: center; transition: all .15s; }
.nav button.act { background: linear-gradient(135deg, #cdbfff, #ffc6dc); color: #3a3552; }
.sk { padding: 40px; text-align: center; color: var(--ink2); font-weight: 700; }.hdr { display: flex; align-items: center; gap: 12px; margin: 4px 0 16px; position: sticky; top: 0; z-index: 4; padding: 8px 0 10px; } .hdr.stk { background: linear-gradient(var(--bg1) 90%, transparent); } .hsen { display: block; height: 1px; margin-bottom: -1px; pointer-events: none; } .hdr .atg { margin-left: 12px; }
.hdr .back { border: 0; width: 42px; height: 42px; border-radius: 50%; background: var(--card); color: var(--ink); cursor: pointer; display: grid; place-items: center; box-shadow: var(--shadow); flex: none; }
.hdr .bub { width: 42px; height: 42px; border-radius: 16px; display: grid; place-items: center; flex: none; } .hdr .ht { font-size: 22px; font-weight: 800; } .hdr .hclk { margin-left: auto; padding-left: 12px; font-size: 22px; font-weight: 300; font-variant-numeric: tabular-nums; letter-spacing: -.01em; color: var(--ink2); flex: none; }
.pillrow { margin: -4px 0 12px; } .pill { display: inline-flex; align-items: center; gap: 7px; background: var(--chip); border-radius: 999px; padding: 6px 13px; font-size: 12.5px; font-weight: 800; color: var(--ink2); }
.pill i { width: 8px; height: 8px; border-radius: 50%; background: #b9b5cf; } .pill.on i { background: var(--good); box-shadow: 0 0 0 4px rgba(63,178,127,.2); }
.bigs.wbigs { grid-template-columns: repeat(4, 1fr); } .whs { display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; padding: 4px 0; } .whs::-webkit-scrollbar { display: none; }
.wh { flex: none; width: 62px; display: flex; flex-direction: column; align-items: center; gap: 3px; padding: 8px 4px; border-radius: 16px; background: var(--chip); font-size: 12px; font-weight: 700; color: var(--ink2); } .wh b { font-size: 16px; color: var(--ink); } .wh ha-icon { --mdc-icon-size: 26px; color: #5a9be0; } .wh em { font-style: normal; font-size: 10.5px; color: #5a9be0; min-height: 13px; }
.wwarns { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 10px; margin-bottom: 14px; } .wwarn { display: flex; gap: 12px; align-items: flex-start; padding: 14px 16px; border-radius: 22px; box-shadow: var(--shadow); } .wwarn > ha-icon { --mdc-icon-size: 34px; flex: none; } .wwarn b { display: block; font-size: 16px; } .wwarn span { display: block; font-size: 12px; font-weight: 800; opacity: .85; margin-top: 2px; } .wwarn p { margin: 8px 0 0; font-size: 13px; font-weight: 600; line-height: 1.4; }
:host(.dark) .wwarn { filter: brightness(.9); }
.twoc > div { min-width: 0; } .wd { display: flex; align-items: center; gap: 12px; padding: 10px 2px; border-bottom: 1px solid var(--line); } .wd:last-child { border-bottom: 0; } .wd .n { width: 82px; font-weight: 800; } .wd ha-icon { color: #5a9be0; --mdc-icon-size: 26px; } .wd .c { flex: 1; font-size: 13px; color: var(--ink2); font-weight: 700; } .wd small { font-size: 11.5px; color: #5a9be0; } .wd b { font-size: 15px; }
.wsun { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; text-align: center; padding: 6px 0; } .wsun > div { display: flex; flex-direction: column; align-items: center; gap: 3px; } .wsun span { font-size: 11px; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; color: var(--ink2); } .wsun b { font-size: 17px; } .wsun ha-icon { --mdc-icon-size: 28px; }
@media (max-width: 899px) { .bigs.wbigs { grid-template-columns: repeat(2, 1fr); } }
.bigs { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px; margin-bottom: 12px; }
.big { background: var(--card); border: 1px solid var(--line); border-radius: 22px; padding: 14px 16px; box-shadow: var(--shadow); } .big span { font-size: 11px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; color: var(--ink2); }
.big b { display: block; font-size: 34px; font-weight: 800; margin-top: 4px; letter-spacing: -.02em; } .big small { font-size: 15px; opacity: .6; } .big.warn b { color: var(--warn); } .big.bad b { color: var(--bad); }
.thr { display: flex; align-items: center; gap: 10px; padding: 8px 0; } .thr + .thr { border-top: 1px solid var(--line); } .thr .ln { flex: 1; font-weight: 700; } .thr button { width: 38px; height: 38px; border-radius: 12px; border: 1px solid var(--line); background: var(--chip); color: var(--ink); font: inherit; font-size: 20px; font-weight: 800; cursor: pointer; } .thr button:active { transform: scale(.92); } .thr b { min-width: 64px; text-align: center; font-size: 17px; }
.dgrid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; } .dcard { display: flex; flex-direction: column; gap: 8px; }
.dcard .dev { flex-wrap: wrap; padding: 13px; } .dev em { display: block; width: 100%; font-style: normal; font-size: 11px; opacity: .7; font-weight: 700; margin-left: 28px; margin-top: -6px; }
.sch { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; } .sch button { border: 2px solid transparent; background: var(--chip); border-radius: 18px; padding: 10px 6px; font: inherit; font-weight: 800; font-size: 12.5px; color: var(--ink); cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 6px; } .sch button.act { border-color: var(--ink2); } .sch i { width: 34px; height: 34px; border-radius: 50%; display: block; box-shadow: var(--shadow); }
.hue { display: flex; align-items: center; gap: 10px; margin-top: 12px; font-size: 12.5px; font-weight: 800; } .hue span { flex: none; } .hue .hr { flex: 1; margin: 0; } .hd { width: 26px; height: 26px; border-radius: 50%; flex: none; box-shadow: var(--shadow); }
.tls { display: flex; flex-direction: column; gap: 4px; } .tl { display: grid; grid-template-columns: 62px repeat(24, 1fr); gap: 2px; align-items: center; font-size: 10px; font-weight: 800; color: var(--ink2); } .tl i { height: 14px; border-radius: 4px; background: var(--info); display: block; } .tl em { font-style: normal; font-size: 8.5px; text-align: left; color: var(--ink2); white-space: nowrap; overflow: visible; }
.chips { display: flex; flex-wrap: wrap; gap: 6px; margin: 4px 0 10px; } .chips button { border: 0; font: inherit; font-weight: 800; font-size: 12px; padding: 7px 13px; border-radius: 99px; background: var(--chip); color: var(--ink2); cursor: pointer; } .chips button.act { background: linear-gradient(135deg, #cdbfff, #ffc6dc); color: #3a3552; }
.ds { font-size: 11px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; color: var(--ink2); padding: 10px 4px 2px; }
.iso { position: relative; width: 100%; margin-top: 6px; } .iso svg { width: 100%; height: 100%; display: block; overflow: visible; } .isr .fl { transition: fill .3s, fill-opacity .3s; } .isr.on .fl { animation: isp 2s ease-in-out infinite; } @keyframes isp { 50% { fill-opacity: .35; } }
.p2tg { display: inline-flex; margin: 4px 0 2px; border-radius: 12px; overflow: hidden; border: 1px solid rgba(150,140,190,.35); } .p2tg button { border: 0; background: transparent; color: inherit; font: inherit; font-weight: 600; padding: 7px 20px; cursor: pointer; } .p2tg button.on { background: #35aaa0; color: #fff; } .p3h { height: calc(100vh - 150px); min-height: 300px; border-radius: 16px; overflow: hidden; margin-top: 6px; position: relative; }
.iso.bp { width: min(100%, calc((100vh - 150px) * .725)); margin: 6px auto 0; } .iso.p2 { width: min(100%, calc((100vh - 130px) * 1.41)); margin: 6px auto 0; } .iso.p2 .isn { font-size: 13px; } .iso.p2 .isn span { font-size: 11.5px; } .iso.p2 .isb { width: 40px; height: 40px; } .iso.p2 .isb ha-icon { --mdc-icon-size: 24px; }
.iso.p3 .isn { font-size: 13px; } .iso.p3 .isn span { font-size: 11.5px; } .iso.p3 .isb { width: 40px; height: 40px; } .iso.p3 .isb ha-icon { --mdc-icon-size: 24px; } @media (min-width: 1100px) { .iso.p3 { width: min(1240px, calc(100% + 170px)); margin-left: -85px; } }
.iso.bp img { width: 100%; height: 100%; display: block; border-radius: 16px; } @keyframes isp2 { 50% { opacity: .07; } }
.iso.bp .isn { text-shadow: 0 0 4px #04101e, 0 0 8px #04101e; } .iso.bp .isn b { color: #e8f4ff; } .iso.bp .isn span { color: #8fd3ff; }
.iso.bp .isb { background: rgba(14, 40, 78, .88); color: #7fd6ff; box-shadow: 0 0 0 1px rgba(80, 200, 255, .55); } .iso.bp .isb.st.warn { background: #fff0c2; color: #8f6a00; } .iso.bp .isb.st.run { background: #d3e8ff; color: #2f6db5; }
.isn { position: absolute; transform: translate(-50%, -50%); text-align: center; font-size: 11px; line-height: 1.2; cursor: pointer; white-space: nowrap; text-shadow: 0 0 4px var(--bg1), 0 0 8px var(--bg1); } .isn b { color: var(--ink); display: block; font-weight: 900; letter-spacing: .04em; text-transform: uppercase; } .isn span { font-weight: 800; color: var(--ink2); font-size: 10px; }
.isb { position: absolute; transform: translate(-50%, -50%); width: 34px; height: 34px; border-radius: 50%; border: 0; padding: 0; display: grid; place-items: center; background: var(--chip); color: var(--ink2); cursor: pointer; flex: none; min-width: 0; box-shadow: var(--shadow); } .isb ha-icon { --mdc-icon-size: 20px; } .isb.st { cursor: default; } .isb.st.warn { background: #fff0c2; color: #8f6a00; } .isb.st.run { background: #dbeafe; color: #2f6db5; }
.hint { font-size: 11.5px; color: var(--ink2); text-align: center; margin: 12px 0 0; }
.rng { width: 100%; accent-color: #8f78e0; } .chartc { padding: 14px; margin-bottom: 4px; } .chart { width: 100%; height: auto; display: block; } .chart .ax { font-size: 8px; fill: var(--ink2); font-weight: 700; } .app.an .chart .ax { font-size: 10px; } .chart .gl { stroke: var(--ink2); stroke-opacity: .2; stroke-width: .6; stroke-dasharray: 2 3; }
.mm { display: flex; justify-content: space-between; font-size: 11.5px; color: var(--ink2); font-weight: 700; margin-top: 4px; } .mm b { color: var(--ink); }
.list { padding: 6px 14px; } .lr { display: flex; align-items: center; gap: 12px; padding: 11px 0; border-bottom: 1px solid var(--line); } .lr:last-child { border: 0; }
.lr .ln { flex: 0 0 40%; font-size: 13.5px; font-weight: 800; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .lr b { min-width: 44px; margin-left: auto; text-align: right; font-size: 13.5px; }
.lr.lg .ln { flex: 1; white-space: normal; } .sk .lr .ln { flex: 1; white-space: normal; overflow: visible; text-align: left; } .sk .lr > b { flex: none; white-space: nowrap; } .lr.lg ha-icon { --mdc-icon-size: 20px; color: var(--ink2); } .lr.lg.s2 ha-icon, .lr.lg.s2 b { color: var(--bad); } .lr.lg.s1 ha-icon { color: var(--warn); }
.bar { flex: 1; height: 9px; border-radius: 99px; background: rgba(150,140,190,.2); overflow: hidden; } .bar i { display: block; height: 100%; border-radius: 99px; }
.iss em { margin-left: auto; font-style: normal; font-size: 10.5px; letter-spacing: .08em; text-transform: uppercase; opacity: .7; font-weight: 800; }
.foot { text-align: center; font-size: 12px; color: var(--ink2); font-weight: 700; margin: 14px 0; }
.kc { padding: 14px 16px; margin-bottom: 10px; } .kn { display: flex; align-items: center; gap: 8px; font-weight: 800; font-size: 15px; margin-bottom: 8px; } .kn em { margin-left: auto; font-style: normal; font-size: 11px; font-weight: 800; padding: 3px 10px; border-radius: 99px; }
.kn em.g { background: #d4f5e2; color: #2f9d6c; } .kn em.r { background: #ffdde3; color: #b8324f; }
.kr { display: flex; align-items: center; gap: 10px; margin: 6px 0; } .kr span { width: 44px; font-size: 11px; font-weight: 800; color: var(--ink2); text-transform: uppercase; letter-spacing: .06em; } .kr b { width: 52px; text-align: right; font-size: 13px; }
.gb { border: 0; border-radius: 10px; padding: 5px 10px; font: inherit; font-weight: 700; cursor: pointer; }
.gb.g0 { background: hsla(250,12%,60%,.22); color: hsl(250,12%,38%); } .gb.g1 { background: hsla(345,80%,60%,.2); color: hsl(345,65%,38%); } .gb.g2 { background: hsla(22,90%,55%,.2); color: hsl(22,75%,35%); }
.gb.g3 { background: hsla(45,95%,50%,.24); color: hsl(40,90%,30%); } .gb.g4 { background: hsla(85,65%,48%,.24); color: hsl(85,70%,26%); } .gb.g5 { background: hsla(160,60%,45%,.22); color: hsl(160,65%,26%); } .gb.g6 { background: hsla(145,65%,45%,.28); color: hsl(145,70%,24%); }
:host(.dark) .gb.g0 { color: hsl(250,25%,80%); } :host(.dark) .gb.g1 { color: hsl(345,90%,78%); } :host(.dark) .gb.g2 { color: hsl(22,95%,72%); } :host(.dark) .gb.g3 { color: hsl(45,95%,68%); }
:host(.dark) .gb.g4 { color: hsl(85,70%,68%); } :host(.dark) .gb.g5 { color: hsl(160,65%,70%); } :host(.dark) .gb.g6 { color: hsl(145,70%,70%); }
.gg { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; } .gc { padding: 11px 12px; } .gn { display: flex; align-items: center; gap: 7px; font-weight: 800; font-size: 12.5px; margin-bottom: 4px; } .gn small { margin-left: auto; opacity: .55; font-size: 10px; }
.f1c { padding: 14px 16px; margin-bottom: 12px; } .f1sc { max-height: 420px; overflow-y: auto; overscroll-behavior: contain; } .f1t { font-weight: 800; font-size: 16px; display: flex; align-items: center; gap: 10px; } .f1t img { height: 30px; border-radius: 6px; box-shadow: 0 2px 8px rgba(0,0,0,.18); }
.f1s { font-size: 12px; font-weight: 700; color: var(--ink2); margin-top: 2px; } .f1cd { font-size: 25px; font-weight: 900; margin: 10px 0 2px; color: var(--info); } .f1cd.rw { color: var(--warn); }
.f1r { display: flex; align-items: center; gap: 10px; padding: 7px 0; border-bottom: 1px solid var(--line); font-size: 13px; font-weight: 700; } .f1r:last-child { border: 0; } .f1r span.p { width: 22px; color: var(--ink2); font-weight: 900; }
.f1r b { margin-left: auto; font-weight: 800; } .f1r.cur { color: var(--warn); font-weight: 900; } .f1r.past { opacity: .55; }
.f1d { flex: 1; min-width: 0; position: relative; padding: 5px 9px; border-radius: 9px; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; } .f1d i { position: absolute; left: 0; top: 0; bottom: 0; opacity: .25; border-left: 4px solid; }
.f1d span { position: relative; } .livebtn { display: inline-flex; align-items: center; gap: 7px; border: 1.5px solid #e8794a; background: rgba(232,121,74,.12); color: #e8794a; font: inherit; font-weight: 800; font-size: 13px; letter-spacing: .06em; padding: 7px 10px 7px 14px; border-radius: 16px; cursor: pointer; } .livebtn i { width: 8px; height: 8px; border-radius: 50%; background: var(--good); } .livebtn ha-icon { --mdc-icon-size: 18px; }
.fc { width: 66px; text-align: right; font-size: 11.5px; flex: none; } .f1h { font-size: 9.5px; font-weight: 800; color: var(--ink2); letter-spacing: .04em; padding-bottom: 2px; } .f1h .f1d span { font-size: 9.5px; letter-spacing: .06em; } .f1d small { color: var(--ink2); margin-left: 7px; font-size: 10.5px; } .f1w { display: flex; justify-content: space-between; font-size: 13px; font-weight: 700; padding: 4px 0; } .f1w span { color: var(--ink2); }
.trr { display: flex; align-items: flex-start; gap: 10px; padding: 8px 0; border-bottom: 1px solid var(--line); } .trr:last-child { border: 0; }
.trp { flex: none; width: 36px; height: 36px; border-radius: 50%; border: 0; display: grid; place-items: center; cursor: pointer; color: #fff; background: var(--tc, #8f78e0); --mdc-icon-size: 22px; padding: 0; } .trp.on { box-shadow: 0 0 0 3px var(--card), 0 0 0 5px var(--tc, #8f78e0); }
.trb { flex: 1; min-width: 0; } .trh { display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 800; } .trh small { color: var(--ink2); font-weight: 700; font-size: 11px; } .trh em { margin-left: auto; font-style: normal; font-size: 11px; font-weight: 700; color: var(--ink2); }
.trx { font-size: 12.5px; font-weight: 600; color: var(--ink); margin-top: 3px; line-height: 1.35; opacity: .9; } .trx.no { color: var(--ink2); font-style: italic; }
.gn i { width: 8px; height: 8px; border-radius: 50%; } .gn i.g { background: var(--good); } .gn i.r { background: var(--bad); } .gc .kr span { width: 34px; font-size: 9.5px; } .gc .kr b { width: 42px; font-size: 11.5px; }
.tvs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; } .tv { border: 1px solid var(--line); background: var(--card); color: var(--ink); font: inherit; border-radius: 22px; padding: 14px 6px; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 4px; font-weight: 800; font-size: 12px; box-shadow: var(--shadow); }
.tv.act { background: #e6dcff; color: #3a3552; outline: 2px solid #8f78e0; } .tv em { font-style: normal; font-size: 10.5px; opacity: .65; } .tv ha-icon { --mdc-icon-size: 28px; }
.np { padding: 18px; } .npt { font-size: 18px; font-weight: 800; } .wh { font-size: 12px; color: var(--ink2); font-weight: 600; margin-top: 2px; }
.ctl { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-top: 12px; } .ctl button { border: 0; background: var(--card); color: var(--ink); height: 62px; border-radius: 22px; cursor: pointer; box-shadow: var(--shadow); border: 1px solid var(--line); } .ctl button:active { transform: scale(.94); } .ctl ha-icon { --mdc-icon-size: 28px; }
.seg { display: flex; gap: 6px; background: var(--chip); padding: 5px; border-radius: 99px; margin-top: 8px; } .seg button { flex: 1; border: 0; background: none; font: inherit; font-weight: 800; font-size: 13px; color: var(--ink2); padding: 10px 6px; border-radius: 99px; cursor: pointer; } .seg button.act { background: linear-gradient(135deg, #cdbfff, #ffc6dc); color: #3a3552; }
.ev .cb { width: 5px; align-self: stretch; border-radius: 3px; flex: none; }
.ib { border: 0; width: 34px; height: 34px; border-radius: 12px; background: var(--chip); color: var(--ink2); cursor: pointer; display: grid; place-items: center; flex: none; } .ib.rd { color: var(--bad); } .ib ha-icon { --mdc-icon-size: 18px; }
.ev .wn { font-size: 12px; color: var(--ink2); font-weight: 600; margin-top: 2px; } .mon { padding: 12px; } .mnav { display: flex; align-items: center; gap: 6px; margin-bottom: 10px; }
.mnav select { font: inherit; font-weight: 800; font-size: 14px; color: var(--ink); background: var(--chip); border: 1px solid var(--line); border-radius: 12px; padding: 7px 8px; outline: 0; color-scheme: light; } :host(.dark) .mnav select { color-scheme: dark; }
.cfd { margin-bottom: 10px; } .cfb { width: 100%; display: flex; align-items: center; gap: 8px; padding: 5px 10px !important; font-size: 12.5px !important; font-weight: 700 !important; background: transparent !important; box-shadow: none !important; opacity: .85; } .cfb ha-icon { --mdc-icon-size: 20px; flex: none; } .cfb > span:first-of-type { flex: 1; text-align: left; } .cfdots { display: flex; gap: 4px; flex: none; } .cfdots i, .cdot { width: 10px; height: 10px; border-radius: 50%; display: inline-block; flex: none; }
.cfp { margin-top: 8px; padding: 6px; border-radius: 16px; background: var(--chip); border: 1px solid var(--line); max-height: 46vh; overflow-y: auto; } .cfr { display: flex; align-items: center; gap: 10px; width: 100%; border: 0; background: transparent; color: inherit; font: inherit; font-size: 14px; font-weight: 700; padding: 11px 10px; border-radius: 12px; cursor: pointer; text-align: left; } .cfr + .cfr { border-top: 1px solid var(--line); }
.cfr .ck { width: 22px; height: 22px; border-radius: 7px; border: 2px solid var(--ink2); display: grid; place-items: center; flex: none; opacity: .6; } .cfr .ck ha-icon { --mdc-icon-size: 16px; opacity: 0; } .cfr.on .ck { background: #8f78e0; border-color: #8f78e0; opacity: 1; } .cfr.on .ck ha-icon { opacity: 1; color: #fff; } .cfr span { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .cfr:not(.on) span, .cfr:not(.on) .cdot { opacity: .5; }
.cfa { display: flex; gap: 8px; padding: 8px 4px 4px; } .cfa .chipb { flex: 1; }
.cfl { display: flex; flex-wrap: nowrap; gap: 6px; margin-bottom: 10px; } .chipb.fl { flex: 0 1 auto; min-width: 0; padding: 7px 11px; display: inline-flex; align-items: center; gap: 6px; opacity: .5; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .chipb.fl.on { opacity: 1; box-shadow: inset 0 0 0 1.5px #8f78e0; } .chipb.fl i { width: 8px; height: 8px; border-radius: 50%; flex: none; }
.atg { margin-left: auto; border: 0; width: 34px; height: 34px; border-radius: 12px; background: var(--chip); color: var(--ink2); display: grid; place-items: center; cursor: pointer; flex: none; } .atg ha-icon { --mdc-icon-size: 20px; } .atg.on { box-shadow: 0 3px 10px rgba(0,0,0,.1); }
.chipb.add { display: inline-flex; align-items: center; gap: 4px; margin-left: 6px; color: #3a3552; background: linear-gradient(135deg, #cdbfff, #ffc6dc); } .chipb.add ha-icon { --mdc-icon-size: 16px; }
.chipb { border: 0; font: inherit; font-weight: 800; font-size: 12px; padding: 7px 13px; border-radius: 99px; background: var(--chip); color: var(--ink); cursor: pointer; }
.mgrid { display: grid; grid-template-columns: 22px repeat(7, 1fr); gap: 4px; } .wk { align-self: center; text-align: center; font-size: 10.5px; font-weight: 800; color: var(--ink2); opacity: .75; } .mh.wkh { font-size: 9.5px; letter-spacing: 0; } .mh { text-align: center; font-size: 11px; font-weight: 800; color: var(--ink2); padding: 2px 0 4px; letter-spacing: .06em; } .mh.we { color: var(--bad); opacity: .7; }
.mc { border: 0; font: inherit; background: var(--chip); color: var(--ink); border-radius: 14px; min-height: 56px; padding: 5px 2px 4px; cursor: pointer; display: flex; flex-direction: column; align-items: center; justify-content: space-between; }
.mc b { font-size: 16px; font-weight: 800; } .mc.out { opacity: .38; } .mc.we b { color: var(--bad); } .mc.today { background: linear-gradient(135deg, #cdbfff, #ffc6dc); color: #3a3552; } .mc.today b { color: #3a3552; } .mc.sel { outline: 2.5px solid #8f78e0; outline-offset: -2px; }
.mc.hol b { color: var(--bad); } .mc .hn { display: none; font-size: 9px; font-weight: 800; color: var(--bad); line-height: 1.1; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; padding: 0 3px; box-sizing: border-box; } .ev.hol .cb { background: var(--bad) !important; } .ev.hol .dt b { color: var(--bad); }
@media (min-width: 700px) { .mc .hn { display: block; } }
.dots { display: flex; gap: 3px; height: 10px; align-items: center; } .dots i { width: 8px; height: 8px; border-radius: 50%; } .dots em { font-style: normal; font-size: 9px; font-weight: 800; line-height: 1; }
@media (min-width: 900px) { .mc { min-height: 56px; } }

#popbd { position: fixed; inset: 0; z-index: 18; touch-action: none; overscroll-behavior: contain; background: rgba(40,30,70,.45); backdrop-filter: blur(4px); }
#sub.pv { position: fixed; z-index: 19; left: 50%; top: 50%; transform: translate(-50%, -50%); width: min(1100px, 94vw); max-height: 90vh; overflow-y: auto; overflow-x: hidden; background: var(--bg1); border-radius: 26px; padding: 18px 20px 24px; box-shadow: 0 20px 60px rgba(30,20,60,.45); border: 1px solid var(--line); box-sizing: border-box; overscroll-behavior: contain; }
:host(.dark) #sub.pv { background: #26223a; }
#sub.pv { padding-top: 0; } #sub.pv > .hdr { position: sticky; top: 0; z-index: 5; margin: 0 -20px 10px; padding: 18px 20px 10px; background: var(--bg1); }
:host(.dark) #sub.pv > .hdr { background: #26223a; }
.sheet { position: fixed; inset: 0; z-index: 20; background: rgba(40,30,70,.4); backdrop-filter: blur(4px); display: flex; align-items: flex-end; justify-content: center; }
.fm { width: 100%; max-width: 560px; max-height: 92vh; overflow-y: auto; background: var(--bg1); color: var(--ink); border-radius: 28px 28px 0 0; padding: 18px 18px 26px; display: flex; flex-direction: column; gap: 10px; }
:host(.dark) .fm { background: #26223a; } .ft { font-size: 18px; font-weight: 800; } .fm label { display: flex; flex-direction: column; gap: 4px; font-size: 11px; font-weight: 800; letter-spacing: .06em; color: var(--ink2); text-transform: uppercase; flex: 1; }
.fm input[type=text], .fm input[type=date], .fm input[type=time], .fm select { font: inherit; font-size: 15px; font-weight: 600; color: var(--ink); background: var(--chip); border: 1px solid var(--line); border-radius: 14px; padding: 11px 12px; outline: 0; color-scheme: light; }
:host(.dark) .fm input, :host(.dark) .fm select { color-scheme: dark; } .fm .chk { flex-direction: row; align-items: center; gap: 8px; } .two { display: flex; gap: 10px; } .fm .tm { flex: 0 0 38%; }
.fm button { flex: 1; border: 0; font: inherit; font-weight: 800; padding: 13px; border-radius: 16px; cursor: pointer; } .fm .pri { background: linear-gradient(135deg, #b9a6ff, #ff9fc6); color: #fff; } .fm .ghost { background: var(--chip); color: var(--ink); } .fm .msg { color: var(--bad); font-weight: 700; font-size: 13px; min-height: 16px; }
.hero .hh { margin-top: 12px; position: relative; z-index: 1; display: flex; flex-direction: column; gap: 5px; }
.hero .hr { display: flex; align-items: center; gap: 9px; background: rgba(255,255,255,.5); border-radius: 14px; padding: 6px 10px; font-size: 12.5px; font-weight: 800; line-height: 1.2; }
:host(.dark) .hero .hr { background: rgba(255,255,255,.12); } .hero .hr ha-icon { --mdc-icon-size: 19px; flex: none; } .hero .hr small { display: block; font-weight: 600; opacity: .75; font-size: 11px; }
.hero .hr.s1 { background: rgba(255,224,130,.6); color: #7a5a00; } :host(.dark) .hero .hr.s1 { background: rgba(217,165,33,.28); color: #ffe08a; }
.hero .hr .hb { margin-left: auto; border: 0; border-radius: 999px; padding: 4px 10px; font: inherit; font-size: 11.5px; font-weight: 800; background: rgba(255,255,255,.75); color: inherit; cursor: pointer; flex: none; }
:host(.dark) .hero .hr .hb { background: rgba(255,255,255,.18); }
:host(.dark) .iss .hb { background: rgba(255,255,255,.14); }
#home.ord { display: flex; flex-direction: column; }
#home.free { display: flex; flex-direction: column; } #home.free > section { order: var(--op); }
.bigs.v-k .big { padding: 8px 12px; border-radius: 16px; } .bigs.v-k .big b { font-size: 22px; margin-top: 2px; }
.dgrid[style*="--dc"] { grid-template-columns: repeat(var(--dc), 1fr); } @media (max-width: 899px) { .dgrid[style*="--dc"] { grid-template-columns: repeat(2, 1fr); } }
.dgrid.v-l, .dgrid.v-s, .dgrid.v-r { grid-template-columns: 1fr !important; gap: 6px !important; }
.dgrid.v-l .dev, .dgrid.v-s .dev, .dgrid.v-r .dev { flex-wrap: nowrap; padding: 9px 14px; align-items: center; } .dgrid.v-l .dev em, .dgrid.v-s .dev em, .dgrid.v-r .dev em { width: auto; margin: 0 0 0 auto; }
.dgrid.v-s .dev::after { content: ''; flex: none; width: 38px; height: 22px; border-radius: 99px; background: radial-gradient(circle at 11px 11px, #fff 8px, transparent 9px) rgba(120,116,150,.4); }
.dgrid.v-s .dev.on::after { background: radial-gradient(circle at 27px 11px, #fff 8px, transparent 9px) #3fb27f; }
.dgrid.v-r .dev { min-height: 44px; }
.rem { display: flex; gap: 8px; margin-top: 10px; flex-wrap: wrap; } .rem input { font: inherit; font-size: 14px; font-weight: 600; color: var(--ink); background: var(--chip); border: 1px solid var(--line); border-radius: 14px; padding: 10px 12px; outline: 0; min-width: 0; color-scheme: light; flex: 1 1 140px; }
:host(.dark) .rem input { color-scheme: dark; } .lr .x { border: 0; background: transparent; color: var(--bad); cursor: pointer; padding: 0 0 0 8px; font-size: 18px; line-height: 1; }
/* ===== tablet / szeroki ekran (Tab10, Portable): jeden ekran bez przewijania (dopasowanie zoomem w _fit), bez rozmycia tla ===== */
@media (min-width: 900px) {
  :host { --glass: none; --card: rgba(255,255,255,.84); overflow: hidden; overflow: clip; }
  :host(.dark) { --card: rgba(255,255,255,.08); }
  .app { max-width: none; min-height: 0; padding: 16px 22px 16px; }
  .nav { display: none; }
  section { margin-top: 0; }
  #home { display: grid; grid-template-columns: 330px repeat(3, 1fr); gap: 12px 16px; align-items: start;
    grid-template-rows: auto auto minmax(72px, auto) minmax(41px, auto) auto auto; grid-template-areas: "hero rooms rooms rooms" "status rooms rooms rooms" "status cal as air" "school cal as air" "school cal as fuel" "links links links links"; }
  #s-status .iss { padding: 5px 9px; gap: 8px; margin-bottom: 5px; font-size: 12.5px; } #s-status .iss .it { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } #s-status .iss small { display: inline; margin-left: 6px; font-size: 11px; } #s-status .iss ha-icon { --mdc-icon-size: 18px; } #s-status .iss .mo { white-space: normal; }   /* alarmy w jednej linii: wiecej pozycji w waskiej karcie */
  .hero .hh .hhl { display: flex; flex-direction: column; gap: 5px; max-height: 58px; overflow-y: auto; scrollbar-width: none; touch-action: pan-y; } .hero .hh .hhl::-webkit-scrollbar { display: none; } .hero .hh .hr { padding: 4px 9px; flex: none; }   /* pogoda: widoczne 2 ostrzezenia, reszta przewijana */ .hero .hh .hr > div { min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-size: 12px; } .hero .hh .hr small { display: inline; margin-left: 6px; font-size: 11px; }   /* podpowiedzi pod zegarem: po jednej linii, zeby nie wypychac karty Alarmy */
  #s-school { align-self: stretch; display: flex; flex-direction: column; contain: size; min-height: 0; } #s-school > .school { flex: 1; min-height: 0; max-height: none; }   /* Szkola: min. 4 pozycje widoczne, reszta przewijana */
  #s-status { align-self: stretch; display: flex; flex-direction: column; contain: size; min-height: 198px; }   /* Alarmy: min. 4 pozycje widoczne, reszta przewijana */ #s-status > .status { flex: 1; min-height: 0; overflow-y: auto; scrollbar-width: none; } #s-status > .status::-webkit-scrollbar { display: none; }
  #home.ord { display: grid; }
  #home.free { display: grid; grid-template-areas: none; grid-template-rows: none; grid-auto-rows: auto; grid-auto-flow: row; }
  #home.free .cal.all .ev:nth-child(n+3) { display: flex; }
  #home.free > section { order: var(--ot); grid-area: auto; grid-column: span var(--w); grid-row: span var(--h); }
  #s-hero { grid-area: hero; } #s-status { grid-area: status; } #s-rooms { grid-area: rooms; }
  #s-school { grid-area: school; } #s-air { grid-area: air; } #s-fuel { grid-area: fuel; } #s-cal { grid-area: cal; } #s-links { grid-area: links; } #s-as { grid-area: as; }
  .q[data-a=cal], .q[data-a=media] { display: none; } .as { padding: 10px; } .inp input { padding: 9px 14px; } .send { width: 38px; height: 38px; }
  h2 { margin-bottom: 6px; font-size: 12px; }
  .hero { padding: 18px 20px 18px; } .time { font-size: 64px; } .date { font-size: 15px; } .wx { margin-top: 18px; gap: 14px; } .wx .ic { width: 68px; height: 68px; } .wx .ic ha-icon { --mdc-icon-size: 40px; } .wx .t { font-size: 40px; } .wx .d { font-size: 15px; } .mini span { font-size: 13.5px; padding: 6px 12px; }
  .status { padding: 10px 10px 6px; } .iss { padding: 6px 9px; margin-bottom: 5px; }
  .rooms { grid-template-columns: repeat(3, 1fr); gap: 10px; } .room.wide { grid-column: span 1; }
  #s-rooms { align-self: stretch; display: flex; flex-direction: column; min-height: 0; } #s-rooms > .rooms { flex: 1; min-height: 0; align-content: start; }
  .dev { flex-basis: 100%; }
.q { padding: 8px 6px; gap: 4px; }
  .air { padding: 10px 12px; gap: 12px; } .ring { width: 78px; height: 78px; } .air .ss { margin-bottom: 6px; }
  .fu { padding: 9px 6px; } .fuel { gap: 6px; }
  .cal { padding: 2px 12px; } .ev { padding: 6px 0; } .ev:nth-child(n+3) { display: none; } .ev .dt { width: 42px; height: 42px; }
  .links { grid-template-columns: repeat(5, 1fr); gap: 10px; } .links.c6 { grid-template-columns: repeat(6, 1fr); } .links.c6 .lk { padding: 11px 6px; gap: 8px; font-size: 13px; } .links.c6 .lk .i { width: 32px; height: 32px; } .lk { flex-direction: row; justify-content: center; padding: 14px 8px; gap: 11px; border-radius: 18px; font-size: 14px; } .lk .i { width: 38px; height: 38px; border-radius: 13px; } .lk .i ha-icon { --mdc-icon-size: 22px; }
  #s-links h2 { display: none; }
  #sub { max-width: 1060px; margin: 0 auto; } #sub:has(.roomv) h2 { margin-top: 38px; margin-bottom: 14px; } #sub:has(.roomv) .pillrow { margin-bottom: 20px; } #sub:has(.roomv) .bigs, #sub:has(.roomv) .dgrid { gap: 16px; } #sub:has(.roomv) .twoc { gap: 30px; }
  #sub:has(.f1wrap) { max-width: 1240px; } .f1row { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 18px; align-items: stretch; margin-top: 12px; } #f1c { position: relative; min-height: 440px; } #f1c > .card { position: absolute; inset: 0; margin: 0; overflow-y: auto; scrollbar-width: none; } #f1r > .card { height: 100%; margin: 0; padding: 8px; display: flex; flex-direction: column; justify-content: center; } #f1b { margin-top: 4px; }
  .twoc { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; } .twoc > div > h2:first-child { margin-top: 20px; }
  .kgrid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 0 14px; }
  .f1g { display: grid; grid-template-columns: 1fr 1fr; gap: 0 18px; align-items: start; }
  .gg { grid-template-columns: repeat(3, 1fr); } .dgrid { grid-template-columns: repeat(3, 1fr); } .bigs { grid-template-columns: repeat(3, 1fr); }
  .list.cc { column-count: 2; column-gap: 34px; } .sk { column-count: 1; } .sk .lr .ln { flex: 1; white-space: normal; overflow: visible; text-align: left; } .list.cc .lr { break-inside: avoid; }
  #s-as { align-self: stretch; display: flex; flex-direction: column; min-height: 0; } #s-as > .card.as { flex: 1; min-height: 0; }
  /* Asystent: duze logo (kula) zamiast przycisku; po dotknieciu / podczas rozmowy animowane fale */
  #s-as > .card.as { display: block; position: relative; padding: 8px; } #s-as .lst { position: absolute; inset: 8px; display: flex; align-items: center; justify-content: center; gap: 0; }
  #s-as .listen { position: relative; flex: none; height: min(100%, 190px); aspect-ratio: 1; padding: 0; border-radius: 50% !important; flex-direction: column; gap: 6px; font-size: 12.5px; font-weight: 800; overflow: visible; box-shadow: 0 0 28px rgba(103,232,249,.35), inset 0 0 22px rgba(255,255,255,.25) !important; }
  #s-as .listen .orbi { display: grid; place-items: center; } #s-as .listen .orbi ha-icon { --mdc-icon-size: 64px; } #s-as .listen .orbt { max-width: 80%; line-height: 1.15; text-align: center; }
  #s-as .listen::before, #s-as .listen::after { content: ''; position: absolute; inset: 0; border-radius: 50%; border: 2px solid rgba(103,232,249,.7); opacity: 0; pointer-events: none; }
  #s-as .listen.on::before, #s-as .listen.tap::before { animation: orbring 1.8s ease-out infinite; } #s-as .listen.on::after, #s-as .listen.tap::after { animation: orbring 1.8s ease-out .9s infinite; }
  #s-as .listen.on .orbi ha-icon, #s-as .listen.tap .orbi ha-icon { animation: orbpulse 1s ease-in-out infinite alternate; }
  #s-as .mic { position: absolute; width: 38px; height: 38px; border-radius: 50% !important; align-self: auto; right: 6px; } #s-as #mic { top: 6px; } #s-as #aview { bottom: 6px; }
  @keyframes orbring { 0% { transform: scale(1); opacity: .7; } 100% { transform: scale(1.45); opacity: 0; } } @keyframes orbpulse { from { transform: scale(.92); } to { transform: scale(1.12); } }

  #s-fuel, #s-cal, #s-air { align-self: stretch; display: flex; flex-direction: column; min-height: 0; } #s-cal { contain: size; } #s-fuel > .fuel, #s-cal > .card.cal, #s-air > .card { flex: 1; min-height: 0; } #s-cal > .card.cal { display: flex; flex-direction: column; justify-content: flex-start; overflow-y: auto; scrollbar-width: none; } #s-cal > .card.cal::-webkit-scrollbar { display: none; } #s-cal .ev { padding: 5px 0; } #s-cal .card.cal.all .ev:nth-child(n+3) { display: flex; }   /* karty Paliwa / Kalendarz / Powietrze rowne wysokoscia w swoich rzedach */   /* Asystent: naglowek jak inne sekcje, karta rowna wysokoscia z Powietrzem */
  .tvs, .ctl { max-width: 760px; } .fm { border-radius: 28px; margin-bottom: 8vh; align-self: center; max-height: 84vh; } .sheet { align-items: center; }
}
`;
class AuroraBase extends HTMLElement {
  constructor() { super(); this.attachShadow({mode: 'open'}); this._sig = ''; this._events = []; this._evAt = 0; this._showAll = false; }
  _liteU() { try { return localStorage.getItem('pastel_lite') === '1'; } catch (e) { return false; } }
  _pal(c) { return PAL[c] || PAL.lav; }
  _th() {
    const g = (e, d) => { const v = parseFloat((this._hass.states[e] || {}).state); return isNaN(v) ? d : v; };
    let a = g(TH.tMin, 18), b = g(TH.tMax, 26), c = g(TH.hMin, PC.humMin), d = g(TH.hMax, PC.humMax); if (a > b) [a, b] = [b, a]; if (c > d) [c, d] = [d, c];
    return {tMin: a, tMax: b, hMin: c, hMax: d};   // poziom krytyczny: temp. -3 / +4 °C, wilg. -10 / +10 p.p. od widelek
  }
  _kRoot() {
    if (this._kR && this._kR.isConnected) return this._kR;
    const f = (r) => { for (const e of r.querySelectorAll('*')) { if (e.tagName === 'HUI-ROOT') return e; if (e.shadowRoot) { const x = f(e.shadowRoot); if (x) return x; } } return null; };
    this._kR = f(document); return this._kR;
  }
  _rmo() { try { const o = JSON.parse(localStorage.getItem('pastel_rooms') || 'null'); return o && Array.isArray(o.order) ? o : null; } catch (e) { return null; } }
  _roomsL() {   // kolejnosc / ukrycie kafelkow pokoi z trybu edycji (localStorage pastel_rooms); tylko lista na ekranie glownym
    const o = this._rmo(); if (!o) return PC.rooms;
    const ix = (r) => { const i = o.order.indexOf(r.id); return i < 0 ? 999 : i; };
    let l = PC.rooms.slice().sort((a, b) => ix(a) - ix(b)); if (!this._edit) l = l.filter((r) => !(o.hide || []).includes(r.id)); return l;
  }
  async _loadForecast() {
    const w = PC.out.weather; if (!this._hass || !w) return;
    const get = async (type) => { try { const r = await this._hass.callWS({type: 'call_service', domain: 'weather', service: 'get_forecasts', service_data: {type}, target: {entity_id: w}, return_response: true});
      const x = r && r.response && r.response[w]; return (x && x.forecast) || []; } catch (e) { return []; } };
    const [h, d] = await Promise.all([get('hourly'), get('daily')]);
    this._fc = {h, d}; this._sig = ''; if (this._hass && !this._formOpen) this.hass = this._hass;
  }
  _wIcon(e) { e = (e || '').toLowerCase(); return /wiatr/.test(e) ? 'mdi:weather-windy' : /burz|grad/.test(e) ? 'mdi:weather-lightning' : /deszcz|opad|ulew/.test(e) ? 'mdi:weather-pouring' : /śnie|zawiej|zamiec|oblod|gołoled/.test(e) ? 'mdi:weather-snowy-heavy' : /mróz|mroz|przymroz/.test(e) ? 'mdi:snowflake-alert' : /upa/.test(e) ? 'mdi:thermometer-high' : /mgł|mgl/.test(e) ? 'mdi:weather-fog' : 'mdi:alert-outline'; }
  _warns() {   // niewygasle ostrzezenia meteo IMGW (obowiazujace i zapowiedziane)
    const o = PC.warn && this._hass.states[PC.warn], w = o && Array.isArray(o.attributes.warnings) ? o.attributes.warnings : [], now = Date.now();
    return w.filter((x) => { const t = new Date(String(x.valid_to || '').replace(' ', 'T')); return isNaN(t) || t.getTime() > now; });
  }
  _s(e) { const o = this._hass.states[e]; return o ? o.state : undefined; }
  _n(e) { const v = parseFloat(this._s(e)); return isNaN(v) ? null : v; }
  _name(e) { const o = this._hass.states[e]; return ((o && o.attributes.friendly_name) || e).replace(/\s*(Bateria|battery)\s*$/i, ''); }
  _call(d, s, data) { this._hass.callService(d, s, data); }
  _more(e) { this.dispatchEvent(new CustomEvent('hass-more-info', {detail: {entityId: e}, bubbles: true, composed: true})); }
  _scNews(v) {
    if (v !== 'dziennik') this._logPrev = null;   // po wyjsciu z Historii kolejne wejscie znow porownuje z ostatnia wizyta
    const st = (e) => this._hass.states[e] || {}, sig = {};
    try { const lr = st('sensor.f1_last_race_results'); sig.f1 = ((lr.attributes || {}).round || '') + ':' + (lr.state || '') + (this._f1Active && this._f1Active() ? ':live' : ''); } catch (e) { sig.f1 = ''; }
    try { const low = PC.batLow || 30; sig.baterie = PC.bats.filter((e) => { const x = this._n(e); return x !== null && x < low; }).join(','); } catch (e) { sig.baterie = ''; }
    try { sig.serwer = PC.offline.map((o) => o[0]).filter((e) => this._s(e) === 'unavailable').join(','); } catch (e) { sig.serwer = ''; }
    // tylko wazne alarmy (bez ruchu i zwyklych zdarzen)
    try { const ev = window.__jarvisEvents, it = ev ? (ev.all || ev.items || []).find((i) => i.sev >= 2 && i.ty !== 'motion') : null; sig.dziennik = it ? String(+new Date(it.t)) : ''; } catch (e) { sig.dziennik = ''; }
    let seen = null; try { seen = JSON.parse(localStorage.getItem('aurora_sc_seen') || 'null'); } catch (e) { seen = null; }
    let ch = false; if (!seen) { seen = Object.assign({}, sig); ch = true; }
    Object.keys(sig).forEach((k) => { if (seen[k] === undefined) { seen[k] = sig[k]; ch = true; } });
    if (sig[v] !== undefined && seen[v] !== sig[v]) { seen[v] = sig[v]; ch = true; }
    if (ch) { try { localStorage.setItem('aurora_sc_seen', JSON.stringify(seen)); } catch (e) { /* ignore */ } }
    const out = {}; Object.keys(sig).forEach((k) => { out[k] = seen[k] !== sig[k]; });
    let lv = false; try { lv = !!(PC.f1 && PC.f1.on && this._f1Active()); } catch (e) { lv = false; }
    { let rp = []; try { rp = this._radioPlayers(); } catch (e) { rp = []; } out.radioPlay = rp.length > 0; out.radioName = rp.length ? rp[0].name : ''; }
    out.f1live = lv; if (lv) out.f1 = true;   // transmisja trwa: znacznik swieci caly czas (nie gasnie po wejsciu w widok)
    return out;
  }
  _radioAvail() { return !!(this._hass && this._hass.services && this._hass.services.radio_pl && customElements.get('radio-pl-card')); }
  _track(sid) {
    this._trk = this._trk || {}; const c = this._trk[sid];
    if ((!c || Date.now() - c.at > 20000) && !(c && c.busy) && this._hass) { this._trk[sid] = Object.assign({}, c || {}, {busy: true, at: c ? c.at : 0});
      this._hass.callWS({type: 'radio_pl/now_playing', station: sid}).then((r) => { const t = [r.artist, r.title].filter(Boolean).join(' – '); const ch = !this._trk[sid] || this._trk[sid].t !== t; this._trk[sid] = {t, at: Date.now(), busy: false}; if (ch) { this._sig = ''; this._mplHtml = ''; if (this._hass) this.hass = this._hass; } }).catch(() => { this._trk[sid] = {t: (c && c.t) || '', at: Date.now(), busy: false}; }); }
    return (c && c.t) || '';
  }
  _mpCandidates() {
    const ids = new Set([].concat(...PC.rooms.map((r) => r.mp || []))); (this._rdef || []).forEach((e) => ids.add(e));
    try { (JSON.parse(localStorage.getItem('radio_pl_sel') || '[]') || []).forEach((e) => ids.add(e)); } catch (e) { /* ignore */ }
    return [...ids];
  }
  _mplTargets() {
    const st = this._hass.states, nm = (e) => (st[e] && st[e].attributes.friendly_name) || e; let eids = [], kind = 'radio', title = '', sub = '', sid = ''; const sn = {}, sd = {};
    if (this._rkeys) for (const e in st) { if (!e.startsWith('media_player.') || !['playing', 'paused'].includes(st[e].state)) continue; const id = st[e].attributes.media_content_id; if (!id) continue; let k = ''; try { const p = new URL(id).pathname.split('/').filter(Boolean); k = (p[p.length - 1] || '').toLowerCase(); } catch (x) { k = ''; } if (k && this._rkeys.has(k)) { eids.push(e); sn[e] = this._rkeys.get(k); sd[e] = (this._rkid && this._rkid.get(k)) || ''; if (!title) { title = this._rkeys.get(k); sid = (this._rkid && this._rkid.get(k)) || ''; } } }
    { const sp = (st['sensor.radio_pl_now_playing'] || {attributes: {}}).attributes.players || {}; Object.keys(sp).forEach((e) => { if (st[e] && (['playing', 'paused'].includes(st[e].state) || (sp[e].confirmed === false && !['off', 'unavailable', 'unknown', 'standby'].includes(st[e].state))) && !eids.includes(e)) { eids.push(e); sn[e] = sp[e].name; sd[e] = sp[e].station; if (!title) { title = sp[e].name; sid = sp[e].station; } } }); }
    if (!eids.length) { kind = 'media'; for (const e of this._mpCandidates()) { const s2 = st[e]; if (s2 && ['playing', 'paused'].includes(s2.state)) { eids.push(e); if (!title) title = s2.attributes.media_title || s2.attributes.media_channel || nm(e); } } }
    if (!eids.length) kind = this._radioAvail() ? 'radio' : 'media';
    if (eids.length) { const a = st[eids[0]].attributes; sub = [a.media_artist, a.media_title].filter(Boolean).join(' – '); if (kind === 'media' && a.media_artist) sub = a.media_artist; if (kind === 'radio' && !sub && sid) sub = this._track(sid); }
    const gm = new Map(); if (kind === 'radio') eids.forEach((e) => { const k2 = sn[e] || ''; if (!gm.has(k2)) gm.set(k2, {title: k2, sid: sd[e] || '', eids: []}); gm.get(k2).eids.push(e); });
    const groups = [...gm.values()].filter((g) => g.title).map((g) => Object.assign(g, {sub: g.sid ? this._track(g.sid) : '', where: g.eids.map(nm).join(', '), playing: g.eids.some((e) => st[e].state === 'playing')}));
    return {kind, eids, groups: groups.length > 1 ? groups : [], title, sub, where: new Set(eids.map((e) => sn[e] || '')).size > 1 ? eids.map((e) => nm(e) + (sn[e] ? ': ' + sn[e] : '')).join(' · ') : eids.map(nm).join(', '), playing: eids.length > 0 && !eids.every((e) => st[e].state === 'paused'), vol: (() => { const v = eids.map((e) => st[e].attributes.volume_level).filter((x) => typeof x === 'number'); return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length * 100) : 0; })(), muted: !!(eids[0] && st[eids[0]].attributes.is_volume_muted)};
  }
  _lpDown(ev, sel, fn) { const t = ev.target.closest(sel); if (!t) return; clearTimeout(this._lpT); this._lpT = setTimeout(() => { this._lpFired = true; fn(); }, 500); }
  _lpUp() { clearTimeout(this._lpT); }
  _nowItems() {
    if (!this._hass) return []; const st = this._hass.states, L = [], nm = (e) => (st[e] && st[e].attributes.friendly_name) || e;
    const ws = this._s(PC.wash.status);
    if (ws === 'end') { const o = st[PC.wash.status], m = o ? Math.max(0, Math.round((Date.now() - new Date(o.last_changed).getTime()) / 60000)) : 0; L.push({ic: 'mdi:washing-machine', t: 'Pranie zakończone', sub: m >= 5 ? 'czeka od ' + (m >= 90 ? Math.floor(m / 60) + ' godz.' : m + ' min') : 'do wyjęcia', go: 'pokoj-lazienka', w: 1}); }
    else if (ws && !PC.wash.idle.includes(ws)) L.push({ic: 'mdi:washing-machine', t: 'Pralka pracuje', sub: ((PC.wash.phase[ws] || '') + this._washLeft()).replace(/^ · /, ''), go: 'pokoj-lazienka'});
    if (PC.door && this._s(PC.door) === 'on') { const m = Math.max(0, Math.round((Date.now() - new Date(st[PC.door].last_changed).getTime()) / 60000)); L.push({ic: 'mdi:door-open', t: 'Drzwi wejściowe otwarte', sub: m + ' min', go: 'pokoj-przedpokoj', w: 1}); }
    const np = this._nowPlaying(); if (np) L.push({ic: np.kind === 'radio' ? 'mdi:radio' : 'mdi:music', t: np.title, sub: [np.sub, np.where].filter(Boolean).join(' · '), go: np.go, eq: 1});
    const tv = []; PC.rooms.forEach((r) => (r.mp || []).forEach((e) => { const s2 = st[e]; if (!s2 || ['off', 'unavailable', 'unknown', 'standby'].includes(s2.state)) return; if (/radio/i.test(e + ' ' + nm(e))) return; if (np && np.kind === 'media' && np.where === nm(e)) return; tv.push(r.name); }));
    if (tv.length) L.push({ic: 'mdi:television-play', t: 'Włączone TV', sub: [...new Set(tv)].join(', '), go: 'multimedia'});
    if (PC.purifier && this._s(PC.purifier) === 'on') { const pm = this._n(PC.pm); L.push({ic: 'mdi:air-purifier', t: 'Oczyszczacz pracuje', sub: pm === null ? '' : 'PM2.5 ' + Math.round(pm) + ' µg/m³', act: 'air'}); }
    return L;
  }
  _nowPlaying() {
    if (!this._hass) return null; const st = this._hass.states, nm = (e) => (st[e] && st[e].attributes.friendly_name) || e;
    let rp = []; try { rp = this._radioPlayers(); } catch (e) { rp = []; }
    if (rp.length) { const a = (st[rp[0].eid] || {}).attributes || {}, tr = [a.media_artist, a.media_title].filter(Boolean).join(' – ') || (rp[0].sid ? this._track(rp[0].sid) : '');
      return {kind: 'radio', eids: rp.map((x) => x.eid), title: rp[0].name, sub: tr || rp.map((x) => nm(x.eid)).join(', '), where: tr ? rp.map((x) => nm(x.eid)).join(', ') : '', go: 'radio'}; }
    const ids = this._mpCandidates();
    for (const e of ids) { const s = st[e]; if (s && s.state === 'playing') { const a = s.attributes, tr = [a.media_artist, a.media_title].filter(Boolean).join(' – ');
      return {kind: 'media', eids: [e], title: a.media_title || a.media_channel || a.app_name || nm(e), sub: a.media_artist || '', where: nm(e), go: 'multimedia'}; } }
    return null;
  }
  _radioPlayers() {
    if (!this._radioAvail()) return [];
    if (!this._rkeys) {
      const sp0 = (this._hass.states['sensor.radio_pl_now_playing'] || {attributes: {}}).attributes.players || {}, o0 = []; Object.keys(sp0).forEach((e) => { const s0 = this._hass.states[e]; if (s0 && (s0.state === 'playing' || (sp0[e].confirmed === false && !['off', 'unavailable', 'unknown', 'standby'].includes(s0.state)))) o0.push({eid: e, name: sp0[e].name, sid: sp0[e].station}); });
      if (!this._rkLoading) { this._rkLoading = true; this._hass.callWS({type: 'radio_pl/stations'}).then((r) => { const m = new Map(), mi = new Map(); r.stations.forEach((x) => [x.mp3, x.aac].forEach((u) => { if (!u) return; try { const p = new URL(u).pathname.split('/').filter(Boolean), k = (p[p.length - 1] || '').toLowerCase(); if (k) { m.set(k, x.name); mi.set(k, x.id); } } catch (e) { /* ignore */ } })); this._rkeys = m; this._rkid = mi; this._rdef = r.targets || []; this._sig = ''; if (this._hass) this.hass = this._hass; }).catch(() => { this._rkLoading = false; }); }
      return o0;
    }
    const st = this._hass.states, out = [];
    for (const e in st) { if (!e.startsWith('media_player.') || st[e].state !== 'playing') continue; const id = st[e].attributes.media_content_id; if (!id) continue; let k = ''; try { const p = new URL(id).pathname.split('/').filter(Boolean); k = (p[p.length - 1] || '').toLowerCase(); } catch (x) { k = ''; } if (k && this._rkeys.has(k)) out.push({eid: e, name: this._rkeys.get(k), sid: this._rkid && this._rkid.get(k)}); }
    const sp = (st['sensor.radio_pl_now_playing'] || {attributes: {}}).attributes.players || {};   // urzadzenia, na ktorych integracja uruchomila stacje (takze te z przekierowanym adresem, np. ESPHome)
    Object.keys(sp).forEach((e) => { if (st[e] && (st[e].state === 'playing' || (sp[e].confirmed === false && !['off', 'unavailable', 'unknown', 'standby'].includes(st[e].state))) && !out.some((x) => x.eid === e)) out.push({eid: e, name: sp[e].name, sid: sp[e].station}); });
    return out;
  }
  _alarmSrc() {
    const L = []; if (PC.gas && this._s(PC.gas) === 'on') L.push('Wyciek gazu'); if (PC.floodK && this._s(PC.floodK) === 'on') L.push('Zalanie w kuchni'); if (PC.floodL && this._s(PC.floodL) === 'on') L.push('Zalanie w łazience');
    if (L.length) return L.join(' · ');
    const m = {alarm_sound: 'Syrena dźwiękowa włączona', alarm_light: 'Sygnał świetlny włączony', alarm_sound_light: 'Syrena i sygnał świetlny włączone'}, sel = this._s(PC.alarm);
    if (m[sel]) return m[sel];
    return PC.alarmSw && this._s(PC.alarmSw) === 'on' ? 'Syrena bramy włączona' : 'Alarm jest aktywny';
  }
  _issues() {
    const o = []; const add = (cat, sev, text, sub, icon, more) => o.push({cat, sev, text, sub: sub || '', icon: icon || 'mdi:alert-circle-outline', more: more || null});
    const s = (e) => this._s(e), n = (e) => this._n(e), CK = PC.checks || {}, IG = new Set(PC.ignore || []), on = (k) => CK[k] !== false;   // filtry: PC.checks (kategorie) i PC.ignore (encje pomijane)
    if (s(PC.gas) === 'on') add('GAZ', 2, 'Wyciek gazu w kuchni', '', 'mdi:gas-cylinder');
    if (s(PC.floodK) === 'on') add('ZALANIE', 2, 'Zalanie w kuchni', '', 'mdi:water-alert');
    if (s(PC.floodL) === 'on') add('ZALANIE', 2, 'Zalanie w łazience', '', 'mdi:water-alert');
    const al = s(PC.alarm); if (al && !['normal', 'unavailable', 'unknown'].includes(al)) add('ALARM', 2, 'Alarm dźwiękowy aktywny', '', 'mdi:bell-ring');
    if (on('door') && s(PC.door) === 'on') { const m = Math.max(0, Math.round((Date.now() - new Date(this._hass.states[PC.door].last_changed).getTime()) / 60000)); add('DRZWI', m >= 10 ? 2 : 1, 'Drzwi wejściowe otwarte', m + ' min', 'mdi:door-open'); }
    if (on('bat')) for (const e of PC.bats) { if (IG.has(e)) continue; const v = n(e); if (v !== null && v < (PC.batLow || 30)) add('BATERIE', v < (PC.batCrit || 10) ? 2 : 1, this._name(e), 'Bateria ' + Math.round(v) + '%', 'mdi:battery-low'); }
    const th = this._th();
    if (on('climate')) for (const [rn, e] of PC.temps) { const t = n(e); if (t !== null && (t > th.tMax || t < th.tMin)) add('KLIMAT', (t > th.tMax + 4 || t < th.tMin - 3) ? 2 : 1, rn[0] + rn.slice(1).toLowerCase() + ': ' + t.toFixed(1) + '°C', t > th.tMax ? 'Za ciepło' : 'Za zimno', 'mdi:thermometer-alert'); }
    if (on('climate')) for (const [rn, e] of PC.hums) { const h = n(e); if (h !== null && (h > th.hMax || h < th.hMin)) add('KLIMAT', (h > th.hMax + 10 || h < th.hMin - 10) ? 2 : 1, rn[0] + rn.slice(1).toLowerCase() + ': ' + Math.round(h) + '%', h > th.hMax ? 'Za wilgotno' : 'Za sucho', 'mdi:water-percent-alert'); }
    const seen = new Set(); if (on('offline')) for (const [e, crit] of PC.offline.concat(on('bat') ? PC.bats.map((b) => [b, false]) : [])) { if (seen.has(e) || IG.has(e)) continue; seen.add(e); if (s(e) === 'unavailable') add('OFFLINE', crit ? 2 : 1, this._name(e), 'Brak łączności', 'mdi:lan-disconnect'); }
    const st = this._hass.states;
    for (const e of Object.keys(st)) {
      if (on('utility') && e.startsWith('binary_sensor.tauron_cieplo') && st[e].state === 'on') { const a = st[e].attributes || {}; const os = a.outages || [];
        const w = os.length ? this._win(os[0].start, os[0].end) : null;
        const ke = Object.keys(st).find((q) => q.startsWith('sensor.tauron_cieplo') && q.endsWith('_komunikat_ogolny')), ka = ke ? st[ke] : null;   // komunikat ogolny Tauron Cieplo (pelna tresc w atrybucie message)
        const kom = ka && !['unknown', 'unavailable', ''].includes(ka.state) ? String((ka.attributes || {}).message || ka.state).slice(0, 700) : '';
        add('CIEPŁO', 1, 'Przerwa w dostawie ciepła', w ? w.line : String(a.place || ''), 'mdi:radiator-off',
          os.map((o) => { const x = this._win(o.start, o.end); return [['Rodzaj', o.type || 'Przerwa w dostawie ciepła'], ['Okres', x ? x.full : (o.details || '')], ['Status', x ? x.status : ''], ['Adres', o.address || a.place || ''], ['Komunikat', kom]]; }).flat().filter((r) => r[1])); }
      if (on('utility') && e.startsWith('binary_sensor.tauron_dystrybucja') && st[e].state === 'on') { const a = st[e].attributes || {}; const now = e.endsWith('_wylaczenie_pradu_trwa'); const os = a.outages || [];
        const w = os.length ? this._win(os[0].start, os[0].end) : null;
        add('PRĄD', now ? 2 : 1, now ? 'Wyłączenie prądu trwa' : 'Planowane wyłączenie prądu', w ? w.line : '', 'mdi:transmission-tower-off',
          os.slice(0, 3).map((o) => { const x = this._win(o.start, o.end); return [['Rodzaj', o.type === 'failure' ? 'Awaria' : 'Planowane'], ['Okres', x ? x.full : ''], ['Status', x ? x.status : ''], ['Zakres', String(o.message || '').slice(0, 120)]]; }).flat().filter((r) => r[1])); }
    }
    if (on('weather')) for (const w of this._warns()) { const lv = +w.level || 1; const t1 = new Date(String(w.valid_to || '').replace(' ', 'T')), t0 = new Date(String(w.valid_from || '').replace(' ', 'T'));
      const fm = (t) => isNaN(t) ? '' : (new Date(t).setHours(0, 0, 0, 0) === new Date().setHours(0, 0, 0, 0) ? '' : t.getDate() + '.' + String(t.getMonth() + 1).padStart(2, '0') + ' ') + String(t.getHours()).padStart(2, '0') + ':' + String(t.getMinutes()).padStart(2, '0');
      const now = !isNaN(t0) && t0.getTime() <= Date.now();
      add('POGODA', lv >= 3 ? 2 : 1, String(w.event || 'Ostrzeżenie meteo'), (now ? 'do ' + fm(t1) : 'od ' + fm(t0)) + ' · stopień ' + lv, this._wIcon(w.event),
        [['Ostrzeżenie', String(w.event || '')], ['Stopień', String(lv)], ['Od', fm(t0)], ['Do', fm(t1)], ['Prawdopodobieństwo', w.probability != null ? w.probability + '%' : ''], ['Opis', String(w.content || w.comment || '').slice(0, 160)]].filter((r) => r[1])); }
    const pm = n(PC.pm), PLa = PC.pmLv || [10, 25, 35, 50]; if (on('air') && pm !== null && pm > PLa[1]) add('POWIETRZE', pm > PLa[3] ? 2 : 1, (pm > 50 ? 'Zła' : 'Umiarkowana') + ' jakość powietrza', 'PM2.5 ' + pm.toFixed(1), 'mdi:air-filter');
    const fz = on('air') ? this._flt() : null; if (fz && fz.sev > 0) add('FILTR', fz.sev, fz.sev === 2 ? 'Filtr oczyszczacza do wymiany' : 'Filtr oczyszczacza na wyczerpaniu', 'Pozostało ' + Math.round(fz.life) + '%' + (fz.left !== null ? ' · ok. ' + fz.left + ' godz. pracy' : ''), 'mdi:air-filter',
      [['Pozostało', Math.round(fz.life) + '%'], ['Przepracowane', fz.used !== null ? Math.round(fz.used) + ' godz.' : ''], ['Szacunek do wymiany', fz.left !== null ? 'ok. ' + fz.left + ' godz. pracy' : '']].filter((r) => r[1]));
    const ws = on('wash') ? s(PC.wash.status) : ''; if (ws === 'end') { const wo = this._hass.states[PC.wash.status]; const m = Math.max(0, Math.round((Date.now() - new Date(wo.last_changed).getTime()) / 60000));
      add('PRALKA', m >= 60 ? 2 : 1, 'Pranie zakończone', m >= 5 ? 'Czeka od ' + (m >= 90 ? Math.floor(m / 60) + ' godz.' : m + ' min') : 'Do wyjęcia', 'mdi:washing-machine'); }
    else if (ws && !PC.wash.idle.includes(ws)) add('PRALKA', 0, 'Pralka pracuje', (PC.wash.phase[ws] || '') + this._washLeft(), 'mdi:washing-machine');
    const pr = (x) => (x.cat === 'CIEPŁO' || x.cat === 'PRĄD') ? 1 : 0;   // komunikaty Tauron: na górze w swoim poziomie
    return o.sort((a, b) => b.sev - a.sev || pr(b) - pr(a));
  }
  _win(a, b) {   // okno czasowe przerwy: krotki opis, pelny zakres i status wzgledem teraz
    const s = new Date(a), e = new Date(b); if (isNaN(s) || isNaN(e)) return null; const p = (n) => String(n).padStart(2, '0');
    const f = (d) => p(d.getDate()) + '.' + p(d.getMonth() + 1) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
    const dur = (ms) => { const m = Math.max(1, Math.round(ms / 60000)); const d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60), mm = m % 60; return (d ? d + ' dn. ' : '') + (h ? h + ' godz. ' : '') + (!d && !h ? mm + ' min' : (!d && mm ? mm + ' min' : '')); };
    const n = Date.now(); const status = n < s ? 'Zaczyna się za ' + dur(s - n).trim() : n < e ? 'Trwa, koniec za ' + dur(e - n).trim() : 'Zakończona';
    return {line: f(s) + ' – ' + f(e), full: f(s) + ' do ' + f(e) + ' (' + dur(e - s).trim() + ')', status};
  }
  _washLeft() { const t = new Date(this._s(PC.wash.end)).getTime(); if (isNaN(t)) return ''; const m = Math.max(0, Math.round((t - Date.now()) / 60000)); return ' · zostało ' + Math.floor(m / 60) + ':' + String(m % 60).padStart(2, '0'); }
  async _fetchEv(a, b) {
    const out = []; const cals = Object.keys(this._hass.states).filter((e) => e.startsWith('calendar.'));
    await Promise.all(cals.map(async (cal) => { try {
      const res = await this._hass.callApi('GET', 'calendars/' + cal + '?start=' + encodeURIComponent(a.toISOString()) + '&end=' + encodeURIComponent(b.toISOString()));
      for (const ev of res || []) { const ad = !!(ev.start && ev.start.date); const s = ad ? new Date(ev.start.date + 'T00:00:00') : new Date(ev.start.dateTime);
        let e = ad ? new Date(ev.end.date + 'T00:00:00') : new Date(ev.end.dateTime); if (ad) e = new Date(e.getTime() - 1);
        out.push({cal, uid: ev.uid, rid: ev.recurrence_id, t: ev.summary || '(bez tytułu)', s, e, ad, loc: ev.location || '', desc: ev.description || ''}); }
    } catch (e) { /* kalendarz chwilowo niedostepny */ } }));
    out.sort((x, y) => x.s - y.s); return out;
  }
  async _loadEvents() {
    if (!this._hass) return; const a = new Date(); a.setHours(0, 0, 0, 0); const b = new Date(a.getTime() + 90 * 86400000);
    this._events = await this._fetchEv(a, b); this._sig = ''; if (this._hass && !this._formOpen) this.hass = this._hass;
  }
  _portable() { const u = this._hass && this._hass.user; return !!(u && String(u.name || '').toLowerCase() === 'active5'); }
  _own(dom, suf, dflt) { const e = `${dom}.${this._sat().replace('assist_satellite.', '')}_${suf}`; return this._hass && this._hass.states[e] ? e : dflt; }
  _mute() { return this._own('switch', 'mute', PC.mute); }
  _pipe() { return this._own('select', 'pipeline_1', PC.pipeline); }
  _sat() {
    if (this._portable()) return 'assist_satellite.tablet_mobilny';
    const u = ((this._hass && this._hass.user && this._hass.user.name) || '').toLowerCase();
    if (window.innerWidth >= 900) return 'assist_satellite.tab10';
    return 'assist_satellite.telefon';
  }
  _chatLoad() { try { const a = JSON.parse(localStorage.getItem('pastel_chat') || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  _listen() { this._call('voice_satellite', 'wake', {entity_id: this._sat()}); }
  _voiceStop() {
    // zatrzymanie rozmowy: bezposrednio przez silnik integracji voice_satellite (ukryty element voice-satellite-card). Zwykle anulowanie z integracji (podwojne dotkniecie) zostawialo potok na „odpowiada”, bo restart potoku czekal na zakonczenie odpowiedzi
    const v = document.querySelector('voice-satellite-card'), ok = (f) => { try { f(); } catch (e) { /* ignore */ } };
    if (!v || !v.pipeline || !v.tts) { const fire = () => document.dispatchEvent(new Event('touchstart', {cancelable: true})); fire(); setTimeout(fire, 80); return; }
    const reset = () => { ok(() => v.tts.stop()); ok(() => v.askQuestion && v.askQuestion.cancel()); ok(() => v.pipeline.clearContinueState()); ok(() => v.chat && v.chat.clear()); ok(() => v.pipeline.resetForResume()); ok(() => v.setState('IDLE')); ok(() => v.pipeline.restart(0)); const sat = this._sat(); if (sat && this._hass) ok(() => this._hass.callWS({type: 'voice_satellite/update_state', entity_id: sat, state: 'IDLE'}).catch(() => {})); };   /* ostatnie zabezpieczenie: wymuszenie stanu IDLE encji satelity (potok bywal „zawieszony” na odpowiada) */
    reset();
    // zabezpieczenie: gdy po 2,5 s encja satelity nadal jest „zajeta”, powtarzamy reset (restart potoku moze czekac na zakonczenie poprzedniego przebiegu)
    clearTimeout(this._vsWd); const wd = (n) => { this._vsWd = setTimeout(() => { const st = this._s(this._sat()); if (['listening', 'processing', 'responding'].includes(st)) { reset(); if (n < 3) wd(n + 1); } }, n === 0 ? 2500 : 4000); }; wd(0);
  }
  _vsHide(on) {
    let st = document.getElementById('pastel-vs-hide');
    if (on) { if (!st) { st = document.createElement('style'); st.id = 'pastel-vs-hide'; st.textContent = '#voice-satellite-ui > *:not(.vs-start-btn):not([class*="toast"]), #voice-satellite-ui canvas { display: none !important; pointer-events: none !important; }'; document.head.appendChild(st); } }
    else if (st) st.remove();
  }
  _hist(ids, hours) {
    const key = ids.join(',') + '|' + hours; const c = (this._hc = this._hc || {}); const e = c[key];
    if (e && (e.d || e.p) && Date.now() - e.t < 300000) return e.d;
    if (e && e.p) return e.d || null;
    c[key] = {t: Date.now(), p: true, d: e ? e.d : null};
    const a = new Date(Date.now() - hours * 3600000), z = new Date();
    this._hass.callApi('GET', 'history/period/' + a.toISOString() + '?filter_entity_id=' + ids.join(',') + '&end_time=' + encodeURIComponent(z.toISOString()) + '&minimal_response&no_attributes')
      .then((res) => { c[key] = {t: Date.now(), p: false, d: res || []}; })
      .catch(() => { c[key] = {t: Date.now(), p: false, d: []}; })
      .then(() => { if (this._view !== 'home' && !this._formOpen) this._renderSub(); });
    return c[key].d;
  }
  _series(arr) { return (arr || []).map((x) => [new Date(x.last_changed || x.last_updated).getTime(), parseFloat(x.state)]).filter((x) => !isNaN(x[1]) && !isNaN(x[0])); }
  _skS() {
    const t = Date.now(); if (this._skC && t - this._skC.t < 30000) return this._skC.v;
    const st = this._hass ? this._hass.states : {}, v = [];
    for (const e of Object.keys(st)) { const m = /^sensor\.szkola_(.+)_oceny$/.exec(e); if (m) v.push({k: m[1], nm: String(st[e].attributes.friendly_name || m[1]).replace(/\s*Oceny\s*$/i, '')}); }
    this._skC = {t, v}; return v;
  }
  _skE(k, x) { return 'sensor.szkola_' + k + '_' + x; }
  _skSnap() { const st = this._hass ? this._hass.states : {}, o = {}; this._skS().forEach((q) => { const g = (x) => { const e = st[this._skE(q.k, x)]; return e ? e.state : ''; }, n = (x) => { const v = parseInt(g(x), 10); return isNaN(v) ? 0 : v; }; o[q.k] = {u: n('nieprzeczytane_wiadomosci'), j: n('do_usprawiedliwienia'), n: n('uwagi'), z: n('zmiany_w_planie_7_dni'), e: n('sprawdziany_w_7_dni'), g: g('ostatnia_ocena')}; }); return o; }
  _skNew() {
    if (!this._hass) return 0; let seen = null; try { seen = JSON.parse(localStorage.getItem('pastel_sk_seen') || 'null'); } catch (e) { seen = null; }
    const cur = this._skSnap(); let cnt = 0, ch = false; seen = seen || {};
    Object.keys(cur).forEach((k) => { const c = cur[k], b = seen[k]; cnt += c.j;   /* nieprzeczytane wiadomosci: tylko przyrost od ostatniego otwarcia widoku Szkola (wiadomosc przeczytana w dashboardzie nie wisi jako nowa) */
      if (!b) { cnt += c.u; seen[k] = Object.assign({}, c, {u: 0}); ch = true; return; }
      if (c.u > (b.u || 0)) cnt += c.u - (b.u || 0); else if (c.u < (b.u || 0)) { b.u = c.u; ch = true; }
      ['n', 'z', 'e'].forEach((f) => { if (c[f] > b[f]) cnt += c[f] - b[f]; else if (c[f] < b[f]) { b[f] = c[f]; ch = true; } });
      if (c.g && c.g !== b.g && b.g) cnt += 1; else if (!b.g && c.g) { b.g = c.g; ch = true; } });
    if (ch) { try { localStorage.setItem('pastel_sk_seen', JSON.stringify(seen)); } catch (e) { /* ignore */ } }
    return cnt;
  }
  _skNewD() {
    let seen = null; try { seen = JSON.parse(localStorage.getItem('pastel_sk_seen') || 'null'); } catch (e) { seen = null; } seen = seen || {}; const cur = this._skSnap(), out = {};
    Object.keys(cur).forEach((k) => { const c = cur[k], b = seen[k] || Object.assign({}, c, {u: 0}); out[k] = {u: Math.max(0, c.u - (b.u || 0)), j: c.j, n: Math.max(0, c.n - b.n), z: Math.max(0, c.z - b.z), e: Math.max(0, c.e - b.e), g: !!(c.g && b.g && c.g !== b.g)}; });
    return out;
  }
  _skSeen() { try { localStorage.setItem('pastel_sk_seen', JSON.stringify(this._skSnap())); } catch (e) { /* ignore */ } this._skNv = 0; }
  async _skLoad(k, force) {
    this._skCal = this._skCal || {}; const c = this._skCal[k]; if (c && c.busy) return; if (!force && c && Date.now() - c.t < 300000) return;
    this._skCal[k] = Object.assign({plan: [], duty: [], t: 0}, c, {busy: true});
    const d0 = new Date(); d0.setHours(0, 0, 0, 0); const d1 = new Date(d0.getTime() + 14 * 86400000), d2 = new Date(d0.getTime() + 60 * 86400000);
    const get = async (cal, a, b) => { try { const res = await this._hass.callApi('GET', 'calendars/' + cal + '?start=' + encodeURIComponent(a.toISOString()) + '&end=' + encodeURIComponent(b.toISOString()));
      return (res || []).map((ev) => { const ad = !!(ev.start && ev.start.date); const s = ad ? new Date(ev.start.date + 'T00:00:00') : new Date(ev.start.dateTime); let e = ad ? new Date(ev.end.date + 'T00:00:00') : new Date(ev.end.dateTime); if (ad) e = new Date(e.getTime() - 1); return {t: ev.summary || '', s, e, ad, loc: ev.location || '', desc: ev.description || ''}; }).sort((x, y) => x.s - y.s); } catch (e) { return null; } };
    const [plan, duty] = await Promise.all([get('calendar.szkola_' + k + '_plan_lekcji', d0, d1), get('calendar.szkola_' + k + '_sprawdziany_i_zadania', d0, d2)]);
    const o = this._skCal[k]; this._skCal[k] = {t: Date.now(), busy: false, plan: plan || o.plan, duty: duty || o.duty};
    if (this._view === 'szkola' && !this._formOpen) this._renderSub(); else if (this._built && this._$ && this._$('s-school')) this._school();
  }
  _skTxt(h) {
    let x = String(h || '').replace(/<(script|style)[\s\S]*?<\/\1>/gi, '').replace(/<\s*br\s*\/?>/gi, '\n').replace(/<\/(p|div|h[1-6]|tr|ul|ol)\s*>/gi, '\n').replace(/<li[^>]*>/gi, '• ').replace(/<\/li\s*>/gi, '\n');
    try { x = new DOMParser().parseFromString(x, 'text/html').documentElement.textContent || ''; } catch (e) { x = x.replace(/<[^>]*>/g, ''); }
    return x.replace(/\u00a0/g, ' ').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  }
  async _skMsgs(s) {
    this._skM = this._skM || {}; const o = this._skM[s.k] || {}; if (o.busy) return; this._skM[s.k] = Object.assign({}, o, {busy: true});
    try { const r = await this._hass.callWS({type: 'call_service', domain: 'vulcan_dom', service: 'read_messages', service_data: {pupil: s.nm, limit: 20}, return_response: true}); this._skM[s.k] = {list: (r && r.response && r.response.messages) || [], n: r && r.response ? r.response.count : 0, t: Date.now()}; if (!this._skM[s.k].list.length) await this._skRcpt(s); }   // pusto: sprawdz, czy skrzynka w ogole jest dostepna (Premium)
    catch (e) { this._skM[s.k] = {err: (e && (e.message || e.code)) || 'błąd', t: Date.now()}; }
    if (this._view === 'szkola') this._renderSub();
  }
  _skRe() { this._formOpen = false; this._renderSub(); this._formOpen = !!this._skF; }
  async _skRcpt(s) {
    this._skR = this._skR || {}; if (this._skR[s.k] && (this._skR[s.k].list || this._skR[s.k].busy || this._skR[s.k].err)) return; this._skR[s.k] = {busy: true}; this._skRe();
    try { const r = await this._hass.callWS({type: 'call_service', domain: 'vulcan_dom', service: 'recipients', service_data: {pupil: s.nm}, return_response: true}); this._skR[s.k] = {list: (r && r.response && r.response.recipients) || []}; }
    catch (e) { this._skR[s.k] = {err: (e && (e.message || e.code)) || 'błąd'}; }
    this._skRe();
  }
  _flt() {
    const pf = PC.filter || {}, base = String(PC.purifier || '').replace(/^fan\./, '').replace(/_air_purifier$/, '');
    const life = pf.life || (base ? 'sensor.' + base + '_filter_life_level' : ''), used = pf.used || (base ? 'sensor.' + base + '_filter_used_time' : '');
    const l = this._n(life); if (l === null) return null;
    const u = this._n(used), warn = pf.warn || 20, crit = pf.crit || 10;
    const left = u !== null && l > 0 && l < 100 ? Math.round(u * l / (100 - l)) : null;   // szacunek godzin pracy do wymiany (liniowo)
    return {life: l, used: u, warn, crit, left, ids: [life, used], sev: l <= crit ? 2 : l <= warn ? 1 : 0};
  }
  _replayOn() { const r = this._s('sensor.f1_replay_status'); return r === 'playing' || r === 'paused'; }
  _f1Active() { return ['live', 'suspended', 'break'].includes(this._s('sensor.f1_session_status')) || this._replayOn(); }
  _radBind(root) {
    if (!root) return; const sync = () => root.querySelectorAll('.trp').forEach((b) => { const on = b.dataset.src === this._radId; b.classList.toggle('on', on); const i = b.querySelector('ha-icon'); if (i) i.setAttribute('icon', on ? 'mdi:stop' : 'mdi:play'); });
    if (!this._rad) { this._rad = new Audio(); this._rad.preload = 'none'; const end = () => { this._radId = null; const r = this.shadowRoot; if (r) r.querySelectorAll('.trp').forEach((b) => { b.classList.remove('on'); const i = b.querySelector('ha-icon'); if (i) i.setAttribute('icon', 'mdi:play'); }); }; this._rad.addEventListener('ended', end); this._rad.addEventListener('error', end); }
    root.querySelectorAll('.trp').forEach((b) => { b.onclick = () => { const src = b.dataset.src; if (this._radId === src) { this._rad.pause(); this._radId = null; sync(); return; }
      this._radId = src; this._rad.src = src; const pr = this._rad.play(); if (pr && pr.catch) pr.catch(() => { this._radId = null; sync(); }); sync(); }; });
  }
  _askLiveUpdate() {   // stan satelity na zywo, bez przebudowy widoku (przebudowe blokuje fokus w formularzu, a mikrofon lezy w formularzu)
    const R = this.shadowRoot, cs = R.getElementById('chst'); if (!cs) return;
    const st = this._s(this._sat()); const busy = st === 'listening' || st === 'processing' || st === 'responding';
    const tx = {listening: 'Słucham…', processing: 'Myślę…', responding: 'Odpowiadam…'}[st] || (!st || st === 'unavailable' ? 'Satelita niedostępny' : 'Gotowy');
    const cls = 'chst' + (busy ? ' on ' + st : ''); if (cs.className !== cls) cs.className = cls; if (cs.dataset.t !== tx) { cs.dataset.t = tx; cs.innerHTML = `<i></i>${tx}`; }
    const mb = R.getElementById('listen2'); if (mb) mb.classList.toggle('on', busy);
    const lg = R.getElementById('chlog'); if (!lg) return; const lv = lg.querySelector('.live'), html = this._askLive();
    if (!html) { if (lv) lv.remove(); } else if (!lv || lv.dataset.k !== st) { if (lv) lv.remove(); lg.insertAdjacentHTML('beforeend', html); lg.scrollTop = lg.scrollHeight; }
  }
  _askLive() {   // zywy wskaznik: satelita slucha / mysli / odpowiada
    const st = this._s(this._sat()); const L = {listening: ['Słucham…', 'mdi:microphone'], processing: ['Myślę…', 'mdi:brain'], responding: ['Odpowiadam…', 'mdi:volume-high']}[st]; if (!L) return '';
    return `<div class="live ${st}" data-k="${st}"><span class="lic"><ha-icon icon="${L[1]}"></ha-icon></span><span class="eq"><i></i><i></i><i></i><i></i><i></i></span><b>${L[0]}</b></div>`;
  }
  _askLogHtml() { return this._askLogBase() + this._askLive(); }
  _askLogBase() {
    const h = this._chatLoad(); if (!h.length) return '<div class="empty">Napisz wiadomość albo dotknij mikrofonu. Rozmowy głosowe też pojawią się tutaj, gdy ta karta jest otwarta.</div>';
    const today = new Date().toDateString(); let last = '';
    return h.map((m) => { const d = new Date(m.t), ds = d.toDateString(); let sep = ''; if (ds !== last) { last = ds; sep = `<div class="ds">${ds === today ? 'Dziś' : d.getDate() + '.' + String(d.getMonth() + 1).padStart(2, '0')}</div>`; }
      const hm = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
      return sep + `<div class="cv"><div class="cm">${esc(hm)}${m.src ? ' · ' + esc(m.src) : ''}</div>` + (m.u ? `<div class="m u">${esc(m.u)}</div>` : '') +
        (m.pend ? `<div class="m a typing"><i></i><i></i><i></i></div>` : m.a ? `<div class="m a">${esc(m.a)}</div>` : '') +
        ((m.tools || []).length ? `<div class="tc">${m.tools.map((x) => `<span>${esc(x)}</span>`).join('')}</div>` : '') + `</div>`; }).join('');
  }
  _askRefresh(force) {   // odswieza tylko okno rozmowy (bez ruszania pola tekstowego)
    const l = this.shadowRoot.getElementById('chlog'); if (!l) return;
    const near = force || l.scrollHeight - l.scrollTop - l.clientHeight < 80; l.innerHTML = this._askLogHtml(); if (near) l.scrollTop = l.scrollHeight;
  }
  async _askPipeline() {
    const r = await this._hass.callWS({type: 'assist_pipeline/pipeline/list'}), want = this._s(this._pipe()), l = r.pipelines || [];
    const p = l.find((x) => x.name === want) || l.find((x) => x.id === r.preferred_pipeline) || l[0]; return p ? p.id : r.preferred_pipeline;
  }
  _chatPut(t, patch) { const a = this._chatLoad(); const m = a.find((x) => x.t === t); if (m) Object.assign(m, patch); try { localStorage.setItem('pastel_chat', JSON.stringify(a.slice(-60))); } catch (e) { /* ignore */ } }
  async _askSend(text) {
    const t = Date.now(), a = this._chatLoad(); a.push({u: text, a: '', t, src: 'Tekst', pend: true});
    try { localStorage.setItem('pastel_chat', JSON.stringify(a.slice(-60))); } catch (e) { /* ignore */ }
    this._askRefresh(true);
    let ans = '';
    try {
      const msg = {type: 'assist_pipeline/run', start_stage: 'intent', end_stage: 'intent', input: {text}, pipeline: await this._askPipeline()};
      const ent = this._hass.entities && this._hass.entities[this._sat()]; if (ent && ent.device_id) msg.device_id = ent.device_id;
      if (this._convId) msg.conversation_id = this._convId;
      ans = await new Promise((res, rej) => { let out = '', done = false; const tm = setTimeout(() => fin(new Error('przekroczono czas oczekiwania')), 90000); let un = null;
        const fin = (e) => { if (done) return; done = true; clearTimeout(tm); if (un) { try { un(); } catch (x) { /* ignore */ } } e ? rej(e) : res(out); };
        this._hass.connection.subscribeMessage((ev) => {
          if (ev.type === 'intent-end') { const o = (ev.data && ev.data.intent_output) || {}; const sp = o.response && o.response.speech && o.response.speech.plain && o.response.speech.plain.speech; out = sp || out; if (o.conversation_id) this._convId = o.conversation_id; }
          else if (ev.type === 'error') fin(new Error((ev.data && ev.data.message) || 'błąd potoku')); else if (ev.type === 'run-end') fin(); }, msg).then((u) => { un = u; if (done) { try { u(); } catch (x) { /* ignore */ } } }).catch(fin); });
      ans = ans || '(brak odpowiedzi)';
    } catch (e) { ans = 'Błąd: ' + ((e && (e.message || e.code)) || 'nie udało się wysłać polecenia'); }
    this._chatPut(t, {a: ans, pend: false}); this._askRefresh(true);
  }
  _calMeta(cal) { const s = this._hass.states[cal]; const f = (s && s.attributes.supported_features) || 0; return {create: !!(f & 1), del: !!(f & 2), upd: !!(f & 4), name: (s && s.attributes.friendly_name) || cal}; }
}
const SV_CSS = `
:host { display: block; } :host([hidden]) { display: none; }
.sv { position: fixed; inset: 0; z-index: 99999; overflow: hidden; color: #3a3552; font-family: 'Nunito','Quicksand','Segoe UI',system-ui,-apple-system,Roboto,sans-serif; background: linear-gradient(160deg, #ffe9d6, #ffd9ec 45%, #cfe6ff); }
.sv.c-partlycloudy, .sv.c-windy { background: linear-gradient(160deg, #ffeede, #ece0ff 50%, #cfe3ff); }
.sv.c-cloudy { background: linear-gradient(160deg, #ece9f6, #dde1f2 50%, #cfd8ea); }
.sv.c-rain { background: linear-gradient(160deg, #d3dcf2, #c0cdec 50%, #afbce0); }
.sv.c-snow { background: linear-gradient(160deg, #f5f1ff, #e6eeff 50%, #d8e5f7); }
.sv.c-fog { background: linear-gradient(160deg, #eeedf4, #e3e4ee 50%, #d9dbe8); }
.sv.c-storm { background: linear-gradient(160deg, #c3bde0, #a9aedb 50%, #939ccf); }
.sv.n { color: #f1eefc; background: linear-gradient(160deg, #1d1a3a, #262450 50%, #2f3566); }
.sv.n.c-cloudy, .sv.n.c-partlycloudy, .sv.n.c-fog, .sv.n.c-windy { background: linear-gradient(160deg, #1f2038, #2a2d4c 50%, #343a5c); }
.sv.n.c-rain, .sv.n.c-snow { background: linear-gradient(160deg, #1a2038, #232c52 50%, #2b3866); }
.sv.n.c-storm { background: linear-gradient(160deg, #1b1833, #262248 50%, #2e2c5a); }
.sv i { position: absolute; display: block; will-change: transform; }
.sun { right: 7vw; top: 6vh; width: 36vh; height: 36vh; border-radius: 50%; background: radial-gradient(circle, #fff8cf 0 26%, rgba(255,216,110,.8) 27% 42%, rgba(255,216,110,0) 70%); animation: svpulse 8s ease-in-out infinite; }
.moon { right: 9vw; top: 8vh; width: 15vh; height: 15vh; color: #fff4cf; filter: drop-shadow(0 0 2vh rgba(255,244,207,.6)); }
.st { width: .7vh; height: .7vh; border-radius: 50%; background: #fff; box-shadow: 0 0 1vh #fff; animation: svtw 4s ease-in-out infinite; }
.cl { width: 42vw; height: 17vh; border-radius: 50%; left: 0; background: radial-gradient(ellipse at 50% 55%, rgba(255,255,255,.85) 0 42%, rgba(255,255,255,0) 72%); animation: svdrift linear infinite; }
.n .cl { background: radial-gradient(ellipse at 50% 55%, rgba(190,200,250,.26) 0 42%, rgba(190,200,250,0) 72%); }
.dk .cl { background: radial-gradient(ellipse at 50% 55%, rgba(120,125,160,.55) 0 42%, rgba(120,125,160,0) 72%); }
.n.dk .cl { background: radial-gradient(ellipse at 50% 55%, rgba(12,14,36,.55) 0 42%, rgba(12,14,36,0) 72%); }
.dr { top: -9vh; width: .25vh; height: 5vh; border-radius: 2px; background: linear-gradient(transparent, rgba(80,130,225,.75)); transform: rotate(12deg); animation: svrain linear infinite; }
.n .dr { background: linear-gradient(transparent, rgba(160,190,255,.7)); }
.sn { top: -3vh; width: 1.2vh; height: 1.2vh; border-radius: 50%; background: #fff; box-shadow: 0 0 .8vh rgba(130,150,215,.6); animation: svsnow linear infinite; }
.fg { left: -30%; width: 160%; height: 14vh; border-radius: 50%; background: linear-gradient(90deg, transparent, rgba(255,255,255,.65), transparent); animation: svfog ease-in-out infinite alternate; }
.n .fg { background: linear-gradient(90deg, transparent, rgba(190,200,250,.22), transparent); }
.fl { inset: 0; background: rgba(255,255,255,.8); opacity: 0; animation: svflash 9s infinite; } .n .fl { background: rgba(215,225,255,.4); }
@keyframes svpulse { 50% { transform: scale(1.07); opacity: .88; } } @keyframes svtw { 50% { opacity: .2; } }
@keyframes svdrift { from { transform: translateX(-48vw); } to { transform: translateX(110vw); } }
@keyframes svrain { to { transform: translate3d(-9vh, 118vh, 0) rotate(12deg); } }
@keyframes svsnow { 0% { transform: translate3d(0,0,0); } 50% { transform: translate3d(4vh, 55vh, 0); } 100% { transform: translate3d(-2vh, 108vh, 0); } }
@keyframes svfog { from { transform: translateX(-8%); } to { transform: translateX(8%); } }
@keyframes svflash { 0%, 92%, 96%, 100% { opacity: 0; } 93% { opacity: 1; } 94% { opacity: .15; } 95% { opacity: .85; } }
.dimo { position: absolute; inset: 0; pointer-events: none; } .sv.nofx .fxl i, .sv.nofx .fxl i::before, .sv.nofx .fxl i::after { animation: none !important; }
.mv { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; animation: svmove 900s ease-in-out infinite alternate; }
@keyframes svmove { from { transform: translate(-1.2vw, -1.5vh); } to { transform: translate(1.2vw, 1.5vh); } }
.tm { font-size: 34vh; line-height: 1; font-weight: 800; letter-spacing: -.02em; font-variant-numeric: tabular-nums; text-shadow: 0 .6vh 3vh rgba(124,106,190,.18); }
.dt { font-size: 5vh; font-weight: 700; margin-top: 1vh; opacity: .8; }
.tp { display: flex; align-items: center; gap: 2.2vh; margin-top: 5vh; padding: 1.8vh 4vh; border-radius: 99px; background: rgba(255,255,255,.42); border: 1px solid rgba(255,255,255,.55); font-weight: 800; }
.n .tp { background: rgba(255,255,255,.09); border-color: rgba(255,255,255,.12); }
.tp ha-icon { --mdc-icon-size: 7vh; } .tp b { font-size: 8vh; line-height: 1; } .tp span { font-size: 3.4vh; font-weight: 700; opacity: .75; } .tp em { display: flex; align-items: center; font-style: normal; font-size: 6vh; font-weight: 800; padding-left: 2.2vh; border-left: 2px solid rgba(120,105,170,.25); } .tp em ha-icon { --mdc-icon-size: 6vh; margin-right: .4vh; }
.al { position: absolute; left: 0; right: 0; bottom: 4vh; overflow: hidden; padding: 1vh 0; } .alt { display: flex; justify-content: center; gap: 1.6vh; padding: 0 4vw; width: max-content; min-width: 100%; box-sizing: border-box; } .ai { flex: none; white-space: nowrap; }
.al.mq .alt { justify-content: flex-start; animation: svmq var(--d, 30s) linear infinite; } @keyframes svmq { to { transform: translateX(-50%); } }
.ai { display: flex; align-items: center; gap: 1.4vh; padding: 1.4vh 2.6vh; border-radius: 99px; font-size: 3vh; font-weight: 800; background: rgba(255,226,150,.8); border: 1px solid rgba(255,255,255,.6); color: #4a3b12; }
.ai ha-icon { --mdc-icon-size: 4vh; } .ai small { font-size: 2.3vh; font-weight: 700; opacity: .75; }
.ai.s2 { background: rgba(255,160,180,.88); color: #4d1424; animation: svalert 2.4s ease-in-out infinite; }
@keyframes svalert { 50% { box-shadow: 0 0 0 1.2vh rgba(229,87,111,.22); } }
@media (prefers-reduced-motion: reduce) { .sv i, .mv, .ai, .alt { animation: none !important; } }
`;
class AuroraSaverBase extends AuroraBase {
  _svStyles() { return `<style id="cst">${CSS}</style><style>${SV_CSS}</style>${hudOn(this._config) ? `<style>${hudSvCss()}</style>` : ''}`; }
  disconnectedCallback() { if (this._tk) { clearInterval(this._tk); this._tk = null; } }
  connectedCallback() { if (this._built && !this._phone && !this._tk) this._tk = setInterval(() => this._svClock(), 5000); if (this._svVis) this._svVis(); }
  _svClock() {
    const d = new Date(); const p = (n) => String(n).padStart(2, '0'); const t = p(d.getHours()) + ':' + p(d.getMinutes());
    const el = this.shadowRoot.getElementById('tm'); if (el && el.textContent !== t) el.textContent = t;
    const dt = this.shadowRoot.getElementById('dt'); const s = DAYS[d.getDay()] + ', ' + d.getDate() + ' ' + MONTHS[d.getMonth()]; if (dt && dt.textContent !== s) dt.textContent = s;
  }
  _svFx(st, night) {
    const rn = (i, k) => Math.abs(Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1;
    const P = (n, f) => Array.from({length: n}, (_, i) => f(i)).join('');
    const clouds = (n, sp) => P(n, (i) => `<i class="cl" style="top:${(rn(i, 1) * 48 - 4).toFixed(0)}vh;transform:scale(${(0.8 + rn(i, 3) * 0.8).toFixed(2)});animation-duration:${(sp + rn(i, 4) * sp).toFixed(0)}s;animation-delay:-${(rn(i, 5) * sp * 2).toFixed(0)}s"></i>`);
    const rain = (n, sp) => P(n, (i) => `<i class="dr" style="left:${(rn(i, 6) * 108 - 4).toFixed(1)}%;animation-duration:${(sp + rn(i, 7) * 0.4).toFixed(2)}s;animation-delay:-${(rn(i, 8) * 2).toFixed(2)}s"></i>`);
    const snow = (n) => P(n, (i) => `<i class="sn" style="left:${(rn(i, 9) * 100).toFixed(1)}%;animation-duration:${(9 + rn(i, 10) * 7).toFixed(1)}s;animation-delay:-${(rn(i, 11) * 14).toFixed(1)}s;opacity:${(0.6 + rn(i, 12) * 0.4).toFixed(2)}"></i>`);
    const stars = P(30, (i) => `<i class="st" style="left:${(rn(i, 16) * 100).toFixed(1)}%;top:${(rn(i, 17) * 85).toFixed(0)}%;animation-delay:-${(rn(i, 18) * 4).toFixed(1)}s"></i>`);
    const fog = P(4, (i) => `<i class="fg" style="top:${6 + i * 24}vh;animation-duration:${9 + i * 3}s"></i>`);
    const body = night ? '<i class="moon">' + moonSvg() + '</i>' + stars : '<i class="sun"></i>';
    switch (st) {
      case 'sunny': return {c: 'sunny', h: body}; case 'clear-night': return {c: 'sunny', h: '<i class="moon">' + moonSvg() + '</i>' + stars};
      case 'partlycloudy': return {c: 'partlycloudy', h: body + clouds(3, 70)};
      case 'cloudy': return {c: 'cloudy', h: clouds(6, 80), dk: true};
      case 'windy': case 'windy-variant': return {c: 'windy', h: clouds(5, 40)};
      case 'fog': return {c: 'fog', h: fog};
      case 'rainy': return {c: 'rain', h: clouds(4, 80) + rain(36, 1.1), dk: true};
      case 'pouring': return {c: 'rain', h: clouds(5, 70) + rain(70, 0.8), dk: true};
      case 'lightning': return {c: 'storm', h: clouds(5, 80) + '<i class="fl"></i>', dk: true};
      case 'lightning-rainy': return {c: 'storm', h: clouds(5, 70) + rain(50, 0.9) + '<i class="fl"></i>', dk: true};
      case 'hail': return {c: 'rain', h: clouds(4, 80) + rain(40, 0.8), dk: true};
      case 'snowy': return {c: 'snow', h: clouds(3, 90) + snow(40)};
      case 'snowy-rainy': return {c: 'snow', h: clouds(4, 80) + snow(24) + rain(20, 1), dk: true};
      default: return {c: 'cloudy', h: clouds(3, 80)};
    }
  }
  getCardSize() { return 1; }
}

/* ====================================================================================================================
   AURORA PULSE - osobny, kreatywny dashboard mobilny (karta: custom:aurora-pulse-card).
   Zyjace niebo zalezne od pogody i pory dnia, "Puls domu" (pierscien z 4 lukami), karuzela pokoi, pigulki "Teraz",
   szybkie akcje, plywajacy dok z orbem asystenta, menu-babelki, rozwijane menu pomieszczen oraz WLASNE widoki
   (pogoda, kalendarz, szkola, klimat, powietrze, baterie, multimedia, radio, historia, serwer, F1, asystent, ustawienia, pokoje).
   Korzysta z tych samych danych co Aurora (PC), nic nie zmienia w istniejacych dashboardach.
   Uwaga dla edycji: w tym pliku tylko komentarze blokowe, bo kod jest doklejany do wygenerowanej karty.
   ==================================================================================================================== */
/* Material You: warianty kolorystyczne (kolejnosc v: s, c, ch, chh, sc, pc, p, onp, onpc, onsc, on, onv, ol) - wspolne dla karty i wygaszacza */
const MD_V = [
  {id: 'violet', n: 'Fiolet', a: '#d0bcff', b: '#ccc2dc', c: '#efb8c8', v: ['#141218', '#211f26', '#2b2930', '#36343b', '#4a4458', '#4f378b', '#d0bcff', '#381e72', '#eaddff', '#e8def8', '#e6e0e9', '#cac4d0', '#938f99']},
  {id: 'blue', n: 'Niebieski', a: '#aac7ff', b: '#bec6dc', c: '#debcdf', v: ['#111318', '#1d2024', '#282a2f', '#33353a', '#3e4759', '#284777', '#aac7ff', '#0a305f', '#d6e3ff', '#dae2f9', '#e2e2e9', '#c4c6d0', '#8e9099']},
  {id: 'cyan', n: 'Błękitny', a: '#4fd8eb', b: '#b1cbd0', c: '#b8c6ea', v: ['#0e1415', '#1a2122', '#242b2c', '#2f3637', '#334b4f', '#004f58', '#4fd8eb', '#00363d', '#97f0ff', '#cde7ec', '#dee3e5', '#bfc8cb', '#899295']},
  {id: 'teal', n: 'Morski', a: '#53dbc9', b: '#b1ccc6', c: '#acc9e8', v: ['#0e1514', '#1a2120', '#242b2a', '#2f3635', '#324b47', '#005048', '#53dbc9', '#003731', '#71f8e4', '#cde8e4', '#dde4e2', '#bfc9c7', '#899391']},
  {id: 'green', n: 'Zielony', a: '#9cd67d', b: '#bccbb0', c: '#a0cfd0', v: ['#11140f', '#1d201a', '#272b24', '#32362e', '#3d4a37', '#2b5000', '#9cd67d', '#1d3700', '#b7f397', '#d8e7cf', '#e2e3d9', '#c3c8bb', '#8d9387']},
  {id: 'yellow', n: 'Żółty', a: '#e9c349', b: '#d0c6a1', c: '#a8d0b4', v: ['#15130b', '#211f17', '#2c2a21', '#37352b', '#4e472a', '#574500', '#e9c349', '#3c2f00', '#ffe086', '#ece2c0', '#e8e2d5', '#cac6b5', '#939182']},
  {id: 'orange', n: 'Pomarańcz', a: '#ffb784', b: '#e4bfa8', c: '#c9c98c', v: ['#17120e', '#231a15', '#2e241f', '#3a2e28', '#5d4234', '#703700', '#ffb784', '#4f2500', '#ffdcc5', '#f4ddd0', '#ede0d9', '#d5c3b9', '#9e8d84']},
  {id: 'red', n: 'Czerwony', a: '#ffb4ab', b: '#e7bdb8', c: '#e6c18d', v: ['#1a1110', '#271d1c', '#322826', '#3d3231', '#5c403d', '#93000a', '#ffb4ab', '#690005', '#ffdad6', '#f5ddda', '#f1dfdc', '#d8c2be', '#a08c89']},
  {id: 'rose', n: 'Róż', a: '#ffb1c5', b: '#e2bdc6', c: '#f0bc95', v: ['#181114', '#251e21', '#302829', '#3b3234', '#5c3f48', '#7b2949', '#ffb1c5', '#5e1133', '#ffd9e2', '#fbdde5', '#ecdfe1', '#d4c2c6', '#9d8c90']},
  {id: 'indigo', n: 'Indygo', a: '#bac3ff', b: '#c4c5dd', c: '#e6bad7', v: ['#121318', '#1e1f25', '#292a2f', '#34353a', '#43465c', '#293ca0', '#bac3ff', '#08218a', '#dee0ff', '#e0e1f9', '#e3e1e9', '#c6c5d0', '#90909a']},
  {id: 'graphite', n: 'Grafit', a: '#c7c6ca', b: '#b9c8da', c: '#d5c0d7', v: ['#121214', '#1e1e20', '#292a2c', '#343537', '#46464a', '#46474a', '#c7c6ca', '#2f3033', '#e3e2e6', '#e3e2e6', '#e3e2e6', '#c7c6ca', '#919094']}];
const MD_NAMES = ['s', 'c', 'ch', 'chh', 'sc', 'pc', 'p', 'onp', 'onpc', 'onsc', 'on', 'onv', 'ol'];
const MD_VARS_CSS = MD_V.map((v) => `#root.th-material.md-${v.id}, .sv.th-material.md-${v.id} { --tha: ${v.v[6]}; --thbg: ${v.v[0]}; ` + MD_NAMES.map((n, i) => `--md-${n}: ${v.v[i]};`).join(' ') + ' }').join('\n');
const mdVId = (cfg) => { let v = ''; try { v = localStorage.getItem('pulse_md') || ''; } catch (e) { v = ''; } return MD_V.some((x) => x.id === v) ? v : ((cfg && MD_V.some((x) => x.id === cfg.mdColor)) ? cfg.mdColor : 'violet'); };
const PULSE_CSS = `
:host { display: block; position: fixed; inset: 0; z-index: 3; color: #eaf2ff; font-family: Roboto, 'Segoe UI', sans-serif; -webkit-tap-highlight-color: transparent; }
* { box-sizing: border-box; }
button { font: inherit; color: inherit; border: 0; background: none; padding: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; text-align: inherit; }
ha-icon { --mdc-icon-size: 22px; }
#root { position: absolute; inset: 0; overflow: hidden; background: #050912; --a: #67e8f9; --b: #a78bfa; --c: #f472b6; }
#sky { position: absolute; inset: 0; transition: background 3s ease; }
.rb { position: absolute; left: -30%; width: 160%; height: 52%; border-radius: 50%; filter: blur(52px); mix-blend-mode: screen; will-change: transform; pointer-events: none; }
.rb.r1 { top: -14%; background: radial-gradient(closest-side, var(--a), transparent); opacity: .5; animation: rb1 24s ease-in-out infinite alternate; }
.rb.r2 { top: 10%; background: radial-gradient(closest-side, var(--b), transparent); opacity: .42; animation: rb2 31s ease-in-out infinite alternate; }
.rb.r3 { top: 34%; background: radial-gradient(closest-side, var(--c), transparent); opacity: .26; animation: rb3 27s ease-in-out infinite alternate; }
@keyframes rb1 { to { transform: translate3d(14%, 8%, 0) rotate(9deg) scale(1.14); } }
@keyframes rb2 { to { transform: translate3d(-16%, 5%, 0) rotate(-7deg) scale(1.1); } }
@keyframes rb3 { to { transform: translate3d(10%, -7%, 0) rotate(5deg) scale(1.2); } }
#fx { display: none; }
.wfx { position: absolute; inset: 0; pointer-events: none; z-index: 0; }
.wfx i { position: absolute; display: block; }
.wfx .st { width: 2px; height: 2px; border-radius: 50%; background: #fff; animation: tw 3.4s ease-in-out infinite; }
@keyframes tw { 0%, 100% { opacity: .15; transform: scale(.7); } 50% { opacity: 1; transform: scale(1.5); } }
.wfx .dr { top: -26px; width: 1.5px; height: 20px; background: linear-gradient(transparent, rgba(190,215,255,.95)); animation: dropt linear infinite; }
@keyframes dropt { to { transform: translate3d(-14px, 190px, 0); } }
.wfx .sn { top: -6px; width: 4px; height: 4px; border-radius: 50%; background: #fff; opacity: .9; animation: snowt linear infinite; }
@keyframes snowt { to { transform: translate3d(14px, 170px, 0); } }
.wfx .cl { width: 80%; height: 34%; border-radius: 50%; background: radial-gradient(closest-side, rgba(225,235,255,.6), transparent); filter: blur(7px); animation: cldt linear infinite; }
@keyframes cldt { from { transform: translateX(-100%); } to { transform: translateX(140%); } }
.wfx .sun { right: -24%; top: -24%; width: 100%; aspect-ratio: 1; border-radius: 50%; background: radial-gradient(closest-side, rgba(255,226,140,.9), rgba(255,200,90,.25) 55%, transparent); animation: sunp 7s ease-in-out infinite; }
@keyframes sunp { 50% { transform: scale(1.1); opacity: .8; } }
.wfx .fg { left: -20%; width: 140%; height: 30%; background: linear-gradient(90deg, transparent, rgba(220,230,245,.38), transparent); filter: blur(6px); animation: fogd 10s ease-in-out infinite alternate; }
@keyframes fogd { to { transform: translateX(16%); } }
.wfx .fl { inset: 0; background: rgba(255,255,255,.55); opacity: 0; animation: flash 9s linear infinite; }
@keyframes flash { 0%, 92%, 96%, 100% { opacity: 0; } 93% { opacity: .55; } 94.5% { opacity: .1; } 95% { opacity: .4; } }
#scroll { position: absolute; inset: 0; overflow-y: auto; overflow-x: hidden; padding: calc(env(safe-area-inset-top, 0px) + 12px) 0 150px; scrollbar-width: none; scroll-behavior: smooth; overscroll-behavior: contain; }
#scroll::-webkit-scrollbar, .vb::-webkit-scrollbar { display: none; }
.gl { background: linear-gradient(145deg, rgba(255,255,255,.14), rgba(255,255,255,.04)); border: 1px solid rgba(255,255,255,.17); -webkit-backdrop-filter: blur(18px) saturate(1.35); backdrop-filter: blur(18px) saturate(1.35); border-radius: 24px; box-shadow: 0 10px 36px rgba(0,0,0,.28), inset 0 1px 0 rgba(255,255,255,.18); }
.in { opacity: 0; transform: translateY(18px) scale(.97); animation: inn .7s cubic-bezier(.2,.9,.3,1.1) forwards; animation-delay: calc(var(--i, 0) * 70ms + 80ms); }
@keyframes inn { to { opacity: 1; transform: none; } }
#hero { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; padding: 4px 22px 0; }
.hello { font-size: 13px; letter-spacing: .14em; text-transform: uppercase; opacity: .7; }
.time { font-size: 68px; font-weight: 200; line-height: 1; letter-spacing: -.03em; margin-top: 2px; background: linear-gradient(100deg, #fff 20%, var(--a) 45%, var(--b) 55%, #fff 80%); background-size: 220% 100%; -webkit-background-clip: text; background-clip: text; color: transparent; animation: shine 9s linear infinite; }
@keyframes shine { to { background-position: -220% 0; } }
.date { font-size: 14px; opacity: .78; margin-top: 4px; }
.wxo { flex: none; position: relative; overflow: hidden; display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 14px 14px 12px; margin-top: 6px; min-width: 112px; min-height: 128px; justify-content: center; }
.wxo > :not(.wfx) { position: relative; z-index: 1; }
.wxo ha-icon { --mdc-icon-size: 34px; color: var(--a); filter: drop-shadow(0 0 10px var(--a)); animation: bob 5s ease-in-out infinite; }
@keyframes bob { 50% { transform: translateY(-3px) rotate(3deg); } }
.wxo b { font-size: 26px; font-weight: 300; }
.wxo small { font-size: 11px; opacity: .75; text-align: center; max-width: 90px; }
.wxo .hm { font-size: 11px; opacity: .85; color: #8fd6ff; }
#pulse { position: relative; width: 258px; height: 258px; margin: 6px auto 0; }
#pulse svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
#pulse .arc { fill: none; stroke-width: 11; stroke-linecap: round; stroke-dasharray: 200; stroke-dashoffset: 200; animation: draw 1.4s cubic-bezier(.3,.8,.3,1) forwards; animation-delay: calc(var(--k) * 180ms + 250ms); filter: drop-shadow(0 0 7px currentColor); }
#pulse .trk { fill: none; stroke: rgba(255,255,255,.09); stroke-width: 11; stroke-linecap: round; }
@keyframes draw { to { stroke-dashoffset: 0; } }
#pulse .dots { fill: none; stroke: rgba(255,255,255,.35); stroke-width: 2; stroke-dasharray: 1 9; stroke-linecap: round; transform-origin: 120px 120px; animation: rot 46s linear infinite; }
#pulse .core { fill: url(#cg); transform-origin: 120px 120px; animation: breathe 4.6s ease-in-out infinite; }
@keyframes rot { to { transform: rotate(360deg); } }
@keyframes breathe { 50% { transform: scale(1.07); opacity: .8; } }
#pulse .ctr { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 0 56px; }
#pulse .ctr ha-icon { --mdc-icon-size: 34px; color: var(--pc, #3fe0a5); filter: drop-shadow(0 0 12px var(--pc, #3fe0a5)); }
#pulse .ctr b { font-size: 21px; font-weight: 600; margin-top: 4px; line-height: 1.1; }
#pulse .ctr small { font-size: 12px; opacity: .72; margin-top: 3px; }
#pulse .mk { position: absolute; width: 26px; height: 26px; margin: -13px 0 0 -13px; display: grid; place-items: center; border-radius: 50%; background: rgba(5,9,18,.55); }
#pulse .mk ha-icon { --mdc-icon-size: 15px; }
#pulse.bad .core { animation-duration: 1.3s; }
.sec { padding: 0 22px; margin: 22px 0 8px; display: flex; align-items: center; gap: 8px; font-size: 12px; letter-spacing: .16em; text-transform: uppercase; opacity: .78; }
.sec::after { content: ''; flex: 1; height: 1px; background: linear-gradient(90deg, rgba(255,255,255,.28), transparent); }
.chips { display: flex; gap: 10px; overflow-x: auto; padding: 4px 22px 8px; scroll-snap-type: x proximity; scrollbar-width: none; }
.chips::-webkit-scrollbar, .rooms::-webkit-scrollbar, .hrs::-webkit-scrollbar { display: none; }
.chip { flex: none; display: flex; align-items: center; gap: 10px; padding: 10px 16px 10px 10px; scroll-snap-align: start; text-align: left; border-radius: 20px; max-width: 78vw; position: relative; overflow: hidden; }
.chip .ci { flex: none; width: 38px; height: 38px; border-radius: 13px; display: grid; place-items: center; background: color-mix(in srgb, var(--cc, var(--a)) 24%, transparent); color: var(--cc, var(--a)); box-shadow: 0 0 16px color-mix(in srgb, var(--cc, var(--a)) 45%, transparent); }
.chip b { display: block; font-size: 14px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 56vw; }
.chip small { display: block; font-size: 11.5px; opacity: .72; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 56vw; margin-top: 1px; }
.chip.hot { border-color: color-mix(in srgb, var(--cc) 70%, transparent); animation: hotg 2.2s ease-in-out infinite; }
@keyframes hotg { 50% { box-shadow: 0 0 0 4px color-mix(in srgb, var(--cc) 22%, transparent), 0 10px 36px rgba(0,0,0,.28); } }
.chip::after { content: ''; position: absolute; inset: 0; background: linear-gradient(100deg, transparent 30%, rgba(255,255,255,.12) 50%, transparent 70%); transform: translateX(-120%); animation: swp 6s ease-in-out infinite; animation-delay: calc(var(--i, 0) * 900ms); pointer-events: none; }
@keyframes swp { 0%, 60% { transform: translateX(-120%); } 100% { transform: translateX(120%); } }
.eqv { display: inline-flex; gap: 2px; align-items: flex-end; height: 14px; margin-left: 4px; }
.eqv i { width: 3px; background: currentColor; border-radius: 2px; animation: eq 0.9s ease-in-out infinite; }
.eqv i:nth-child(2) { animation-delay: .2s; } .eqv i:nth-child(3) { animation-delay: .4s; }
@keyframes eq { 0%, 100% { height: 25%; } 50% { height: 100%; } }
.rooms { display: flex; gap: 12px; overflow-x: auto; padding: 4px 22px 12px; scroll-snap-type: x mandatory; scrollbar-width: none; }
.rm { flex: none; width: 68vw; max-width: 300px; scroll-snap-align: center; padding: 13px; position: relative; overflow: hidden; transition: transform .25s; }
.rm:active { transform: scale(.975); }
.rm::before { content: ''; position: absolute; width: 190px; height: 190px; right: -60px; top: -70px; border-radius: 50%; background: radial-gradient(closest-side, var(--rc), transparent); opacity: .5; animation: rmg 9s ease-in-out infinite alternate; }
@keyframes rmg { to { transform: translate(-22px, 20px) scale(1.25); } }
.rm .rh { display: flex; align-items: center; gap: 10px; position: relative; }
.rm .ri { width: 38px; height: 38px; border-radius: 15px; display: grid; place-items: center; background: color-mix(in srgb, var(--rc) 28%, transparent); color: var(--rc); box-shadow: 0 0 18px color-mix(in srgb, var(--rc) 50%, transparent); }
.rm .rn { font-size: 16.5px; font-weight: 600; flex: 1; }
.occ { display: inline-flex; align-items: center; gap: 5px; font-size: 11.5px; opacity: .85; }
.occ i { width: 8px; height: 8px; border-radius: 50%; background: #5f6b80; }
.occ.on i { background: #3fe0a5; box-shadow: 0 0 10px #3fe0a5; animation: occp 1.8s ease-in-out infinite; }
@keyframes occp { 50% { transform: scale(1.5); opacity: .6; } }
.rm .rv { display: flex; gap: 18px; align-items: baseline; margin: 10px 0 9px; position: relative; }
.rm .rv b { font-size: 34px; font-weight: 200; letter-spacing: -.02em; }
.rm .rv b em { font-style: normal; font-size: 17px; opacity: .6; margin-left: 2px; }
.rm .rv b ha-icon { --mdc-icon-size: 26px; color: #ffd36b; vertical-align: -3px; margin-right: 6px; filter: drop-shadow(0 0 8px #ffd36b); }
.rm .rv span { font-size: 17px; opacity: .85; color: #8fd6ff; }
.rm .rv span em { font-style: normal; font-size: 12px; opacity: .6; }
.rm .dv { display: flex; flex-wrap: wrap; gap: 7px; position: relative; }
.dp { display: inline-flex; align-items: center; gap: 6px; padding: 7px 11px; border-radius: 999px; background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.14); font-size: 12.5px; transition: all .25s; }
.dp ha-icon { --mdc-icon-size: 16px; opacity: .8; }
.dp.on { background: color-mix(in srgb, var(--rc) 34%, rgba(255,255,255,.06)); border-color: color-mix(in srgb, var(--rc) 70%, transparent); box-shadow: 0 0 16px color-mix(in srgb, var(--rc) 45%, transparent); }
.dp.on ha-icon { opacity: 1; color: #fff; }
.qa { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; padding: 4px 22px 4px; }
.qb { position: relative; display: flex; align-items: center; gap: 12px; padding: 16px 14px; text-align: left; overflow: hidden; transition: transform .2s; }
.qb:active { transform: scale(.96); }
.qb ha-icon { --mdc-icon-size: 28px; color: var(--qc, var(--a)); flex: none; }
.qb b { display: block; font-size: 14.5px; font-weight: 600; }
.qb small { display: block; font-size: 11.5px; opacity: .72; margin-top: 1px; }
.qb.on { border-color: color-mix(in srgb, var(--qc) 70%, transparent); box-shadow: 0 0 22px color-mix(in srgb, var(--qc) 35%, transparent), 0 10px 36px rgba(0,0,0,.28); }
.qb.on ha-icon { filter: drop-shadow(0 0 8px var(--qc)); }
#dock { position: absolute; left: 14px; right: 14px; bottom: calc(env(safe-area-inset-bottom, 0px) + 12px); height: 66px; display: flex; align-items: center; justify-content: space-around; padding: 0 6px; border-radius: 34px; z-index: 20; background: linear-gradient(145deg, rgba(20,28,48,.78), rgba(10,14,28,.7)); }
#dock .di { position: relative; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; height: 100%; font-size: 10.5px; opacity: .72; transition: opacity .2s, transform .2s; text-align: center; }
#dock .di:active { transform: scale(.9); }
#dock .di.on { opacity: 1; color: var(--a); }
#orbw { flex: 1; display: flex; justify-content: center; align-items: center; height: 100%; }
#orb { position: relative; width: 50px; height: 50px; margin-top: 0; align-self: center; border-radius: 50%; display: grid; place-items: center; background: radial-gradient(circle at 35% 30%, #1b2a4a, #070c18 72%); box-shadow: 0 0 26px color-mix(in srgb, var(--a) 55%, transparent), 0 8px 24px rgba(0,0,0,.5); animation: orbg 4.5s ease-in-out infinite; }
@keyframes orbg { 50% { box-shadow: 0 0 40px 4px color-mix(in srgb, var(--b) 60%, transparent), 0 8px 24px rgba(0,0,0,.5); } }
#orb::before { content: ''; position: absolute; inset: -4px; border-radius: 50%; background: conic-gradient(from 0deg, var(--a), var(--b), var(--c), var(--a)); -webkit-mask: radial-gradient(circle, transparent 0 calc(50% - 4px), #000 calc(50% - 3px)); mask: radial-gradient(circle, transparent 0 calc(50% - 4px), #000 calc(50% - 3px)); animation: rot 7s linear infinite; }
#orb ha-icon { --mdc-icon-size: 24px; position: relative; color: #fff; filter: drop-shadow(0 0 8px var(--a)); }
#orb .rp { position: absolute; inset: 0; border-radius: 50%; border: 2px solid var(--a); opacity: 0; pointer-events: none; }
#orb .bars { display: none; position: absolute; inset: 0; align-items: center; justify-content: center; gap: 4px; }
#orb .bars i { width: 5px; height: 22%; border-radius: 3px; background: #fff; box-shadow: 0 0 8px var(--b); }
@keyframes orp { 0% { transform: scale(1); opacity: .8; } 100% { transform: scale(1.9); opacity: 0; } }
@keyframes obar { 0%, 100% { height: 18%; } 50% { height: 58%; } }
#orb.st-l .rp { animation: orp 1.6s ease-out infinite; } #orb.st-l .rp.r2 { animation-delay: .8s; }
#orb.st-p::before { animation-duration: 1s; } #orb.st-p ha-icon { animation: bob 1s ease-in-out infinite; }
#orb.st-r .rp { border-color: var(--b); animation: orp 2.2s ease-out infinite; } #orb.st-r .rp.r2 { animation-delay: 1.1s; }
#orb.st-r ha-icon { display: none; } #orb.st-r .bars { display: flex; } #orb.st-r .bars i { animation: obar .8s ease-in-out infinite; }
#orb.st-r .bars i:nth-child(2) { animation-delay: .12s; } #orb.st-r .bars i:nth-child(3) { animation-delay: .24s; } #orb.st-r .bars i:nth-child(4) { animation-delay: .36s; } #orb.st-r .bars i:nth-child(5) { animation-delay: .48s; }
#ov { position: absolute; inset: 0; z-index: 12; display: none; }
#ov.on { display: block; }
#ov .bd { position: absolute; inset: 0; background: rgba(4,7,16,.62); -webkit-backdrop-filter: blur(22px); backdrop-filter: blur(22px); animation: fadein .3s ease forwards; }
@keyframes fadein { from { opacity: 0; } }
#menu { position: absolute; left: 0; right: 0; bottom: 0; top: 0; padding: calc(env(safe-area-inset-top, 0px) + 24px) 20px 120px; overflow-y: auto; scrollbar-width: none; }
#menu h3 { margin: 0 4px 14px; font-size: 13px; letter-spacing: .18em; text-transform: uppercase; opacity: .75; font-weight: 600; }
.fl3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-bottom: 8px; }
.fu { padding: 10px 6px; text-align: center; border-radius: 18px; }
.fu small { display: block; font-size: 10px; letter-spacing: .1em; opacity: .7; font-weight: 700; }
.fu b { display: block; font-size: 18px; font-weight: 600; margin-top: 1px; }
.fu span { display: block; font-size: 10px; opacity: .8; margin-top: 2px; }
.fu span.up { color: #ff7a8a; } .fu span.dn { color: #5ff0b0; }
.bub { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px 8px; margin-top: 16px; }
.bu { display: flex; flex-direction: column; align-items: center; gap: 8px; font-size: 12.5px; text-align: center; opacity: 0; transform: scale(.4) translateY(30px); animation: pop .3s cubic-bezier(.2,1.3,.4,1) forwards; animation-delay: min(calc(var(--i) * 14ms + 10ms), 220ms); }
@keyframes pop { to { opacity: 1; transform: none; } }
.bu .bi { position: relative; width: 76px; height: 76px; border-radius: 50%; display: grid; place-items: center; background: radial-gradient(circle at 32% 28%, color-mix(in srgb, var(--bc) 55%, #fff 8%), color-mix(in srgb, var(--bc) 22%, transparent) 70%); border: 1px solid color-mix(in srgb, var(--bc) 60%, transparent); box-shadow: 0 0 22px color-mix(in srgb, var(--bc) 40%, transparent), inset 0 1px 0 rgba(255,255,255,.35); animation: flt 5s ease-in-out infinite; animation-delay: calc(var(--i) * -700ms); }
@keyframes flt { 50% { transform: translateY(-6px); } }
.bu .bi ha-icon { --mdc-icon-size: 30px; color: #fff; }
.bu .bi i { position: absolute; top: 4px; right: 4px; min-width: 12px; height: 12px; border-radius: 99px; background: #ffb340; box-shadow: 0 0 10px #ffb340; }
#rmn { position: absolute; left: 14px; right: 14px; bottom: calc(env(safe-area-inset-bottom, 0px) + 92px); padding: 16px 14px 14px; border-radius: 30px; max-height: 70%; overflow-y: auto; scrollbar-width: none; background: linear-gradient(160deg, rgba(30,42,72,.82), rgba(12,16,32,.8)); transform-origin: 50% 100%; animation: rmo .45s cubic-bezier(.2,1.1,.3,1) forwards; }
@keyframes rmo { from { opacity: 0; transform: translateY(40px) scale(.86); } }
#rmn h3 { margin: 0 4px 12px; font-size: 12px; letter-spacing: .18em; text-transform: uppercase; opacity: .75; font-weight: 600; }
.rg { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.rt { position: relative; display: flex; align-items: center; gap: 10px; padding: 12px 10px; border-radius: 20px; text-align: left; background: color-mix(in srgb, var(--rc) 14%, rgba(255,255,255,.05)); border: 1px solid color-mix(in srgb, var(--rc) 45%, transparent); opacity: 0; transform: translateY(16px) scale(.9); animation: pop .28s cubic-bezier(.2,1.3,.4,1) forwards; animation-delay: min(calc(var(--i) * 14ms + 20ms), 220ms); overflow: hidden; }
.rt::after { content: ''; position: absolute; width: 80px; height: 80px; right: -26px; top: -30px; border-radius: 50%; background: radial-gradient(closest-side, var(--rc), transparent); opacity: .4; }
.rt .ri { flex: none; width: 38px; height: 38px; border-radius: 13px; display: grid; place-items: center; background: color-mix(in srgb, var(--rc) 30%, transparent); color: var(--rc); box-shadow: 0 0 14px color-mix(in srgb, var(--rc) 50%, transparent); position: relative; z-index: 1; }
.rt b { display: block; font-size: 14px; font-weight: 600; position: relative; z-index: 1; }
.rt small { display: block; font-size: 11.5px; opacity: .75; margin-top: 1px; position: relative; z-index: 1; }
.rt .od { position: absolute; top: 9px; right: 10px; width: 8px; height: 8px; border-radius: 50%; background: #3fe0a5; box-shadow: 0 0 9px #3fe0a5; z-index: 1; animation: occp 1.8s ease-in-out infinite; }
.rt.all { grid-column: 1 / -1; }
#sh { position: absolute; left: 0; right: 0; bottom: 0; max-height: 78%; border-radius: 30px 30px 0 0; padding: 10px 20px calc(env(safe-area-inset-bottom, 0px) + 112px); overflow-y: auto; scrollbar-width: none; animation: shu .42s cubic-bezier(.2,.9,.3,1) forwards; background: linear-gradient(160deg, rgba(28,38,66,.9), rgba(10,14,28,.9)); }
@keyframes shu { from { transform: translateY(100%); } }
#sh .gp { width: 44px; height: 5px; border-radius: 3px; background: rgba(255,255,255,.3); margin: 2px auto 14px; }
#sh h2 { margin: 0 0 12px; font-size: 18px; font-weight: 600; }
.row { display: flex; align-items: center; gap: 12px; padding: 11px 12px; margin-bottom: 8px; border-radius: 16px; background: rgba(255,255,255,.07); border: 1px solid rgba(255,255,255,.1); width: 100%; text-align: left; }
.row ha-icon { flex: none; color: var(--a); }
.row b { display: block; font-size: 14px; font-weight: 600; }
.row small { display: block; font-size: 12px; opacity: .72; margin-top: 1px; }
.row.on { background: color-mix(in srgb, var(--a) 22%, rgba(255,255,255,.05)); border-color: color-mix(in srgb, var(--a) 60%, transparent); }
.row .sw { margin-left: auto; width: 42px; height: 24px; border-radius: 14px; background: rgba(255,255,255,.2); position: relative; flex: none; transition: background .25s; }
.row .sw::after { content: ''; position: absolute; left: 3px; top: 3px; width: 18px; height: 18px; border-radius: 50%; background: #fff; transition: transform .25s; }
.row.on .sw { background: var(--a); } .row.on .sw::after { transform: translateX(18px); }
.ev { display: flex; align-items: center; gap: 12px; padding: 10px 6px; border-bottom: 1px solid rgba(255,255,255,.08); }
.ev .dt { flex: none; width: 46px; height: 46px; border-radius: 15px; display: grid; place-items: center; text-align: center; line-height: 1.05; background: color-mix(in srgb, var(--a) 22%, transparent); color: var(--a); }
.ev .dt b { font-size: 18px; display: block; } .ev .dt small { font-size: 9.5px; letter-spacing: .1em; text-transform: uppercase; }
.ev .tt { font-size: 14.5px; font-weight: 600; } .ev .wn { font-size: 12px; opacity: .7; margin-top: 1px; }
.gd { display: inline-grid; place-items: center; min-width: 34px; height: 30px; padding: 0 7px; border-radius: 10px; font-weight: 700; font-size: 14px; margin: 2px 4px 2px 0; color: #08121f; } .g0 { background: #9aa6bd; } .g1 { background: #ff6b81; } .g2 { background: #ff9a5c; } .g3 { background: #ffc24b; } .g4 { background: #b4e36b; } .g5 { background: #3fe0a5; } .g6 { background: #67e8f9; }
.sj { margin-bottom: 8px; border-radius: 16px; background: rgba(255,255,255,.07); border: 1px solid rgba(255,255,255,.1); overflow: hidden; } .sj > button { display: flex; align-items: center; gap: 10px; width: 100%; padding: 12px 14px; } .sj .sn { flex: 1; min-width: 0; font-size: 14px; font-weight: 600; } .sj .sa { font-size: 15px; font-weight: 700; } .sj .sdt { display: none; padding: 0 14px 12px; } .sj.open .sdt { display: block; animation: fadein .3s ease; } .sj .gl3 { display: flex; flex-wrap: wrap; padding: 0 14px 12px; } .sj.open .gl3 { display: none; }
.sj .gr { display: flex; align-items: center; gap: 10px; padding: 6px 0; border-top: 1px solid rgba(255,255,255,.07); font-size: 13px; } .sj .gr small { display: block; opacity: .6; font-size: 11px; }
.tabs { display: flex; gap: 6px; overflow-x: auto; scrollbar-width: none; margin: 0 -18px 12px; padding: 0 18px; } .tabs::-webkit-scrollbar { display: none; } .tabs button { flex: none; padding: 9px 15px; border-radius: 99px; font-size: 13px; background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.14); position: relative; } .tabs button.on { background: color-mix(in srgb, var(--a) 28%, transparent); border-color: var(--a); box-shadow: 0 0 16px color-mix(in srgb, var(--a) 40%, transparent); }
.nwb { display: inline-block; font-size: 9px; font-weight: 800; letter-spacing: .08em; padding: 2px 6px; margin-left: 6px; border-radius: 99px; background: #ffb340; color: #281a00; vertical-align: 1px; }
.gd.nw { box-shadow: 0 0 0 2px #ffb340, 0 0 12px #ffb34088; } .row.nw, .sk.nw, .sj.nw > button { box-shadow: inset 3px 0 0 #ffb340; } .sknw { border-color: #ffb34088 !important; } .sknw h4 { display: flex; align-items: center; }
.tg { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; } .tg > div { padding: 12px; border-radius: 18px; background: rgba(255,255,255,.07); text-align: center; position: relative; } .tg b { display: block; font-size: 26px; font-weight: 300; } .tg small { display: block; font-size: 11px; opacity: .65; margin-top: 2px; letter-spacing: .05em; text-transform: uppercase; }
.ls { display: flex; align-items: center; gap: 12px; padding: 10px 12px; margin-bottom: 6px; border-radius: 15px; background: rgba(255,255,255,.07); } .ls .tm { flex: none; width: 54px; text-align: center; font-size: 12.5px; line-height: 1.25; opacity: .85; } .ls b { display: block; font-size: 14px; } .ls small { display: block; font-size: 11.5px; opacity: .65; margin-top: 1px; } .ls.cur { background: color-mix(in srgb, var(--a) 24%, transparent); border: 1px solid var(--a); box-shadow: 0 0 18px color-mix(in srgb, var(--a) 40%, transparent); } .ls.past { opacity: .45; }
.iw { margin-bottom: 8px; border-radius: 16px; background: rgba(255,255,255,.07); border: 1px solid rgba(255,255,255,.1); overflow: hidden; }
.iw .row { margin: 0; border: 0; background: none; border-radius: 0; }
.iw .chev { margin-left: auto; opacity: .6; transition: transform .3s; color: inherit !important; }
.iw.open .chev { transform: rotate(180deg); }
.iw .det { display: none; padding: 2px 14px 12px 50px; font-size: 13px; line-height: 1.45; opacity: .9; }
.iw.open .det { display: block; animation: fadein .3s ease; }
.mpx.on { border-color: color-mix(in srgb, var(--a) 50%, transparent); } .mpx .mp { background: none !important; } .iw .det.mpd { padding: 4px 14px 14px; } .mpc { display: flex; gap: 8px; align-items: center; justify-content: space-between; margin-bottom: 10px; } .mpc button { flex: 1; height: 42px; border-radius: 14px; background: rgba(255,255,255,.12); display: grid; place-items: center; } .mpsr { display: flex; flex-wrap: wrap; gap: 6px; } .mpsr button { padding: 7px 12px; border-radius: 99px; font-size: 12.5px; background: rgba(255,255,255,.1); border: 1px solid rgba(255,255,255,.14); } .mpsr button.on { background: color-mix(in srgb, var(--a) 30%, transparent); border-color: var(--a); }
.iw .det p { margin: 0 0 8px; }
.kvl { display: flex; justify-content: space-between; gap: 12px; padding: 5px 0; border-top: 1px solid rgba(255,255,255,.08); font-size: 12.5px; } .kvl span { opacity: .65; } .kvl b { font-weight: 600; text-align: right; }
.empty { opacity: .6; padding: 18px 4px; text-align: center; font-size: 13px; }
#alm { position: absolute; inset: 0; z-index: 30; display: none; flex-direction: column; align-items: center; justify-content: center; gap: 18px; text-align: center; padding: 30px; background: radial-gradient(circle at 50% 40%, rgba(255,60,90,.55), rgba(40,0,10,.92) 70%); animation: alb 1.1s ease-in-out infinite; }
#alm.on { display: flex; }
@keyframes alb { 50% { background: radial-gradient(circle at 50% 40%, rgba(255,90,110,.75), rgba(60,0,16,.94) 70%); } }
#alm ha-icon { --mdc-icon-size: 84px; color: #fff; animation: alsh .5s linear infinite; filter: drop-shadow(0 0 22px #ff3b5c); }
@keyframes alsh { 25% { transform: rotate(-8deg); } 75% { transform: rotate(8deg); } }
#alm b { font-size: 34px; letter-spacing: .12em; } #alm small { font-size: 15px; opacity: .85; }
#alm button { margin-top: 12px; padding: 18px 34px; border-radius: 40px; font-size: 18px; font-weight: 800; letter-spacing: .08em; background: #fff; color: #b0102c; box-shadow: 0 0 40px rgba(255,255,255,.5); text-align: center; }
#toast { position: absolute; left: 50%; bottom: 120px; transform: translateX(-50%) translateY(20px); padding: 10px 18px; border-radius: 99px; font-size: 13px; opacity: 0; z-index: 40; pointer-events: none; transition: all .35s; background: rgba(20,28,48,.9); border: 1px solid rgba(255,255,255,.2); white-space: nowrap; }
#toast.on { opacity: 1; transform: translateX(-50%); }
#vw { position: absolute; inset: 0; z-index: 9; display: none; flex-direction: column; background: linear-gradient(180deg, rgba(5,9,18,.55), rgba(5,9,18,.82)); -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px); }
#vw.on { display: flex; animation: vwin .42s cubic-bezier(.2,.9,.3,1) both; }
@keyframes vwin { from { opacity: 0; transform: translateX(34px) scale(.98); } }
#vw.on.out { animation: vwout .24s cubic-bezier(.5,0,.9,.6) both !important; pointer-events: none; }
@keyframes vwout { to { opacity: .5; transform: translateX(104%); } }
.vh { flex: none; display: flex; align-items: center; gap: 12px; padding: calc(env(safe-area-inset-top, 0px) + 14px) 18px 10px; }
.vh .bk { flex: none; width: 42px; height: 42px; border-radius: 50%; display: grid; place-items: center; }
.vh .ti { flex: 1; min-width: 0; font-size: 22px; font-weight: 600; letter-spacing: .01em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.vh .ic { flex: none; width: 42px; height: 42px; border-radius: 14px; display: grid; place-items: center; color: var(--a); background: color-mix(in srgb, var(--a) 18%, transparent); box-shadow: 0 0 18px color-mix(in srgb, var(--a) 40%, transparent); }
.vb { flex: 1; overflow-y: auto; padding: 4px 18px 130px; scrollbar-width: none; overscroll-behavior: contain; }
.vc { padding: 16px; margin-bottom: 12px; position: relative; overflow: hidden; }
.au-q { display: flex; align-items: center; gap: 10px; padding: 0 14px; margin-bottom: 10px; border-radius: 16px; background: color-mix(in srgb, currentColor 7%, transparent); border: 1px solid color-mix(in srgb, currentColor 14%, transparent); } .au-q ha-icon { opacity: .6; flex: none; }
.au-q input { flex: 1; min-width: 0; border: 0; outline: 0; background: transparent; color: inherit; font: inherit; font-size: 15px; padding: 13px 0; } .au-q input::placeholder { color: inherit; opacity: .5; }
.au-f { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; } .au-f button { display: inline-flex; align-items: center; gap: 8px; padding: 8px 14px; border-radius: 99px; border: 1px solid color-mix(in srgb, currentColor 16%, transparent); background: transparent; color: inherit; font: inherit; font-size: 13px; cursor: pointer; }
.au-f button em { font-style: normal; font-size: 11px; opacity: .65; } .au-f button.on { background: var(--a); border-color: var(--a); color: #fff; } .au-f button.on em { opacity: .9; }
.au-g h4 { display: flex; align-items: center; gap: 8px; } .au-g h4 em { font-style: normal; opacity: .7; letter-spacing: 0; }
.au-r { cursor: default; } .au-r .au-t { flex: 1; min-width: 0; } .au-r .au-t b { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } .au-r:not(.on) > ha-icon { opacity: .45; } .au-r.bad { opacity: .55; }
.au-run { flex: none; display: inline-flex; align-items: center; gap: 4px; padding: 6px 10px; border-radius: 12px; border: 1px solid color-mix(in srgb, currentColor 16%, transparent); background: transparent; color: inherit; font: inherit; font-size: 12px; cursor: pointer; --mdc-icon-size: 16px; }
.au-run ha-icon { color: inherit !important; } .au-run.arm { background: #f0a04b; border-color: #f0a04b; color: #fff; } .au-run:disabled, .au-sw:disabled { opacity: .35; }
.au-sw { flex: none; border: 0; background: transparent; padding: 4px 0 4px 4px; cursor: pointer; display: flex; } .au-sw .sw { margin-left: 0 !important; }
@media (max-width: 520px) { .au-run span { display: none; } .au-run { padding: 7px; } }
.vc h4 { margin: 0 0 10px; font-size: 11.5px; letter-spacing: .16em; text-transform: uppercase; opacity: .7; font-weight: 600; }
.big { display: flex; align-items: center; gap: 16px; }
.big ha-icon { --mdc-icon-size: 64px; color: var(--a); filter: drop-shadow(0 0 16px var(--a)); animation: bob 5s ease-in-out infinite; }
.big b { font-size: 56px; font-weight: 200; letter-spacing: -.02em; line-height: 1; }
.big span { display: block; font-size: 15px; opacity: .8; margin-top: 4px; }
.kv { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 14px; }
.kv div { text-align: center; padding: 10px 4px; border-radius: 16px; background: rgba(255,255,255,.07); }
.kv b { display: block; font-size: 17px; font-weight: 600; } .kv small { display: block; font-size: 10.5px; opacity: .65; margin-top: 2px; letter-spacing: .05em; text-transform: uppercase; }
.hrs { display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; padding-bottom: 4px; }
.hr { flex: none; width: 64px; text-align: center; padding: 10px 4px; border-radius: 18px; background: rgba(255,255,255,.07); }
.hr small { display: block; font-size: 11px; opacity: .7; } .hr ha-icon { --mdc-icon-size: 24px; color: var(--a); margin: 4px 0; } .hr b { display: block; font-size: 16px; font-weight: 500; } .hr em { display: block; font-style: normal; font-size: 10.5px; color: #8fd6ff; margin-top: 2px; min-height: 12px; }
.dl { display: flex; align-items: center; gap: 10px; padding: 9px 0; border-bottom: 1px solid rgba(255,255,255,.07); }
.dl:last-child { border: 0; } .dl .dn { width: 48px; font-size: 14px; font-weight: 600; } .dl ha-icon { --mdc-icon-size: 22px; color: var(--a); flex: none; }
.dl .rg2 { flex: 1; position: relative; height: 6px; border-radius: 4px; background: rgba(255,255,255,.1); } .dl .rg2 i { position: absolute; top: 0; bottom: 0; border-radius: 4px; background: linear-gradient(90deg, #67b8ff, #ffc24b); }
.dl .lo, .dl .hi { width: 34px; font-size: 13px; } .dl .lo { opacity: .6; text-align: right; } .dl .rn2 { width: 38px; font-size: 11px; color: #8fd6ff; text-align: right; }
.barw { height: 8px; border-radius: 5px; background: rgba(255,255,255,.1); overflow: hidden; } .barw i { display: block; height: 100%; border-radius: 5px; transition: width .6s; }
.bt { display: flex; align-items: center; gap: 12px; padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,.07); } .bt:last-child { border: 0; } .bt .nm { flex: 1.3; font-size: 14px; min-width: 0; } .bt .bw { flex: 1; } .bt b { width: 44px; text-align: right; font-size: 14px; }
.spk { width: 100%; height: auto; display: block; } .spk text { font-size: 8.5px; fill: rgba(234,242,255,.65); font-weight: 600; } .spk .gl2 { stroke: rgba(255,255,255,.18); stroke-width: .6; stroke-dasharray: 2 3; }
.mm { display: flex; justify-content: space-between; font-size: 12px; opacity: .8; margin-top: 4px; } .mm b { font-weight: 700; }
.sg { display: flex; gap: 8px; flex-wrap: wrap; } .sg button { padding: 9px 15px; border-radius: 99px; background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.14); font-size: 13px; } .sg button.on { background: color-mix(in srgb, var(--a) 30%, transparent); border-color: var(--a); box-shadow: 0 0 16px color-mix(in srgb, var(--a) 40%, transparent); }
.schm { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; } .schm button { text-align: center; font-size: 11px; opacity: .8; } .schm i { display: block; height: 46px; border-radius: 16px; margin-bottom: 6px; border: 2px solid transparent; } .schm button.on { opacity: 1; } .schm button.on i { border-color: #fff; box-shadow: 0 0 18px rgba(255,255,255,.35); }
.tl { position: relative; padding-left: 18px; margin-left: 4px; border-left: 2px solid rgba(255,255,255,.14); } .tl .tk { position: relative; margin-bottom: 14px; } .tl .tk::before { content: ''; position: absolute; left: -25px; top: 5px; width: 10px; height: 10px; border-radius: 50%; background: var(--a); box-shadow: 0 0 10px var(--a); } .tl .tk.td::before { background: #ffc24b; box-shadow: 0 0 12px #ffc24b; }
.tl .dh { font-size: 12px; letter-spacing: .12em; text-transform: uppercase; opacity: .7; margin-bottom: 6px; } .tl .ie { padding: 8px 12px; margin-bottom: 6px; border-radius: 14px; background: rgba(255,255,255,.07); font-size: 14px; } .tl .ie small { display: block; font-size: 11.5px; opacity: .65; margin-top: 1px; }
.stu { display: flex; align-items: center; gap: 12px; margin: 14px 2px 8px; font-weight: 600; font-size: 16px; } .stu .av { width: 38px; height: 38px; border-radius: 50%; display: grid; place-items: center; font-weight: 700; color: #08121f; }
.sk { display: flex; align-items: center; gap: 10px; padding: 11px 12px; margin-bottom: 8px; border-radius: 16px; background: rgba(255,255,255,.07); } .sk b { display: block; font-size: 14px; } .sk small { display: block; opacity: .65; font-size: 12px; margin-top: 1px; } .sk .wh { margin-left: auto; font-size: 11.5px; padding: 4px 10px; border-radius: 99px; background: rgba(255,255,255,.12); flex: none; } .sk .wh.soon { background: rgba(255,179,64,.28); color: #ffd592; }
.mp { display: flex; align-items: center; gap: 12px; padding: 12px; margin-bottom: 8px; border-radius: 18px; background: rgba(255,255,255,.07); } .mp.on { background: color-mix(in srgb, var(--a) 18%, rgba(255,255,255,.05)); border: 1px solid color-mix(in srgb, var(--a) 50%, transparent); } .mp .mi { flex: none; width: 42px; height: 42px; border-radius: 14px; display: grid; place-items: center; background: rgba(255,255,255,.1); } .mp b { display: block; font-size: 14px; } .mp small { display: block; opacity: .68; font-size: 12px; margin-top: 1px; max-width: 46vw; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } .mp .ct { margin-left: auto; display: flex; gap: 6px; } .mp .ct button { width: 38px; height: 38px; border-radius: 50%; background: rgba(255,255,255,.12); display: grid; place-items: center; }
.f1r { display: flex; align-items: center; gap: 10px; padding: 8px 0; border-bottom: 1px solid rgba(255,255,255,.07); font-size: 14px; } .f1r:last-child { border: 0; } .f1r .ps { width: 26px; font-weight: 700; opacity: .8; } .f1r .tc { width: 4px; height: 22px; border-radius: 2px; } .f1r .pt { margin-left: auto; font-weight: 600; }
.chlog { display: flex; flex-direction: column; gap: 8px; min-height: 40vh; max-height: calc(100vh - 340px); overflow-y: auto; scrollbar-width: none; padding: 4px 2px 8px; }
.chlog .cv { display: flex; flex-direction: column; gap: 4px; } .chlog .cm { font-size: 10.5px; opacity: .5; text-align: center; margin-top: 6px; } .chlog .ds { text-align: center; font-size: 11px; letter-spacing: .14em; text-transform: uppercase; opacity: .55; margin: 8px 0 2px; }
.chlog .m { max-width: 86%; padding: 10px 14px; border-radius: 20px; font-size: 14.5px; line-height: 1.4; white-space: pre-line; } .chlog .m.u { align-self: flex-end; background: linear-gradient(135deg, var(--a), var(--b)); color: #06101e; border-bottom-right-radius: 6px; font-weight: 500; } .chlog .m.a { align-self: flex-start; background: rgba(255,255,255,.1); border: 1px solid rgba(255,255,255,.14); border-bottom-left-radius: 6px; }
.chlog .typing { display: flex; gap: 5px; padding: 14px 16px; } .chlog .typing i { width: 7px; height: 7px; border-radius: 50%; background: var(--a); animation: dotb 1.2s ease-in-out infinite; } .chlog .typing i:nth-child(2) { animation-delay: .15s; } .chlog .typing i:nth-child(3) { animation-delay: .3s; }
@keyframes dotb { 0%, 60%, 100% { transform: none; opacity: .5; } 30% { transform: translateY(-6px); opacity: 1; } }
.chlog .tc span { display: inline-block; font-size: 10.5px; padding: 3px 9px; margin: 2px 4px 0 0; border-radius: 99px; background: rgba(255,255,255,.1); opacity: .75; } .chlog .live { align-self: flex-start; display: flex; align-items: center; gap: 10px; padding: 10px 14px; border-radius: 18px; background: color-mix(in srgb, var(--a) 18%, transparent); font-size: 13px; } .chlog .live .lic { display: grid; place-items: center; } .chlog .live .eq { display: inline-flex; gap: 3px; align-items: center; height: 16px; } .chlog .live .eq i { width: 3px; border-radius: 2px; background: var(--a); animation: eq .8s ease-in-out infinite; } .chlog .live .eq i:nth-child(2) { animation-delay: .1s; } .chlog .live .eq i:nth-child(3) { animation-delay: .2s; } .chlog .live .eq i:nth-child(4) { animation-delay: .3s; } .chlog .live .eq i:nth-child(5) { animation-delay: .4s; }
.askf { display: flex; gap: 8px; align-items: center; margin-top: 8px; } .askf input { flex: 1; min-width: 0; height: 48px; border-radius: 24px; border: 1px solid rgba(255,255,255,.2); background: rgba(255,255,255,.08); color: #fff; padding: 0 18px; font: inherit; font-size: 15px; outline: none; } .askf input:focus { border-color: var(--a); box-shadow: 0 0 18px color-mix(in srgb, var(--a) 40%, transparent); } .askf button { flex: none; width: 48px; height: 48px; border-radius: 50%; display: grid; place-items: center; background: linear-gradient(135deg, var(--a), var(--b)); color: #06101e; } .askf button.mic { background: rgba(255,255,255,.12); color: #fff; }
.chst { display: inline-flex; align-items: center; gap: 7px; font-size: 12px; opacity: .8; margin-bottom: 8px; } .chst i { width: 8px; height: 8px; border-radius: 50%; background: #3fe0a5; box-shadow: 0 0 8px #3fe0a5; } .chst.on i { animation: occp 1s ease-in-out infinite; background: var(--a); box-shadow: 0 0 10px var(--a); }
#radiohost { --primary-text-color: #eaf2ff; --secondary-text-color: rgba(234,242,255,.72); --primary-color: var(--a); --divider-color: rgba(255,255,255,.18); --card-background-color: transparent; --secondary-background-color: rgba(255,255,255,.09); --ha-card-background: transparent; --ha-card-box-shadow: none; --ha-card-border-radius: 22px; --error-color: #ff5d73; --text-primary-color: #06101e; --on-primary-color: #06101e; }
#root.done .in { animation: none; opacity: 1; transform: none; } #root.done #pulse .arc { animation: none; stroke-dashoffset: 0; }
.lite .rb, .lite #orb, .lite .bu .bi, .lite .rm::before, .lite .chip::after, .lite #pulse .dots { animation: none !important; }   /* w trybie oszczednym zegar (polysk) i pogoda (.wfx) nadal sie animuja */
.lite .gl, .lite .lp, .lite #ov .bd, .lite #vw { -webkit-backdrop-filter: none !important; backdrop-filter: none !important; }
@media (prefers-reduced-motion: reduce) { .rb, .wfx i, .time, .chip::after, #pulse .dots, .bu .bi, .rm::before { animation: none !important; } }

.lp .bp { font-style: normal; font-weight: 700; color: #ffd98a; } .lp small { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; display: block; }
.row .bp { margin-left: auto; margin-right: 8px; padding: 2px 8px; border-radius: 99px; font-size: 12px; font-weight: 700; font-style: normal; background: rgba(255,200,90,.22); color: #ffe7b0; flex: none; }
#gdmfs { position: absolute; inset: 0; z-index: 30; display: flex; flex-direction: column; background: #0b1020; }
#gdmfs .gmh { display: flex; align-items: center; gap: 10px; padding: calc(env(safe-area-inset-top, 0px) + 12px) 14px 10px; flex: none; flex-wrap: wrap; }
#gdmfs .gmti { margin-right: auto; display: flex; flex-direction: column; min-width: 0; } #gdmfs .gmti b { font-size: 18px; font-weight: 600; } #gdmfs .gmti small { font-size: 12px; opacity: .72; margin-top: 2px; } #gdmfs .gmti small.wn { color: #ffd98a; opacity: 1; }
#gdmfs .bk { flex: none; width: 42px; height: 42px; border-radius: 50%; display: grid; place-items: center; }   /* jak w pozostalych widokach (.vh .bk) */
#gdmfs .gmc button i { display: inline-block; width: 10px; height: 10px; border-radius: 50%; margin-right: 7px; flex: none; }
#gdmfs .gmt { width: 40px; height: 40px; border-radius: 50%; border: 0; display: grid; place-items: center; flex: none; color: inherit; background: rgba(255,255,255,.1); } #gdmfs .gmt[hidden] { display: none; }
#gdmfs .gmc { display: flex; gap: 6px; flex-wrap: wrap; } #gdmfs .gmc button { width: auto !important; height: auto !important; min-width: 0 !important; aspect-ratio: auto !important; flex: none; white-space: nowrap; display: inline-flex; align-items: center; justify-content: center; padding: 8px 15px; border-radius: 99px; border: 1px solid rgba(255,255,255,.2); background: rgba(255,255,255,.08); color: inherit; font: inherit; font-size: 13px; } #gdmfs .gmc button.on { background: rgba(120,200,255,.25); border-color: rgba(120,200,255,.6); }
@media (max-width: 760px) { #gdmfs .gmti { margin-right: 0; flex: 1; } #gdmfs .gmc { order: 3; flex: 1 1 100%; flex-wrap: nowrap; overflow-x: auto; padding-bottom: 2px; -webkit-overflow-scrolling: touch; } #gdmfs .gmh { padding-right: 14px; } }
#gdmfs .gmb { flex: 1; min-height: 0; position: relative; } #gdmfs .gmb > * { position: absolute; inset: 0; width: 100%; height: 100%; display: block; border: 0; }
.lts { display: flex; flex-wrap: wrap; gap: 8px; padding: 4px 22px 6px; } .lp { display: flex; align-items: center; gap: 8px; padding: 8px 13px 8px 9px; border-radius: 16px; text-align: left; background: rgba(255,255,255,.07); border: 1px solid rgba(255,255,255,.12); transition: background .25s, border-color .25s; } .lp ha-icon { --mdc-icon-size: 20px; opacity: .8; } .lp b { display: block; font-size: 13px; font-weight: 600; line-height: 1.15; } .lp small { display: block; font-size: 10.5px; opacity: .6; } .lp.on { background: color-mix(in srgb, #ffc24b 24%, rgba(255,255,255,.05)); border-color: color-mix(in srgb, #ffc24b 75%, transparent); } .lp.on ha-icon { color: #ffd36b; opacity: 1; filter: drop-shadow(0 0 6px #ffc24b); }
#pulse.al .alb { position: absolute; inset: 0; border-radius: 50%; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; text-align: center; padding: 34px; background: radial-gradient(circle at 50% 38%, #ff5a76, #9a0f28 72%); box-shadow: 0 0 70px rgba(255,60,90,.75), inset 0 0 40px rgba(255,255,255,.18); animation: alpl 1.1s ease-in-out infinite; }
#pulse.al .alb ha-icon { --mdc-icon-size: 84px; color: #fff; filter: drop-shadow(0 0 16px #ff3b5c); animation: alsh .5s linear infinite; } #pulse.al .alb b { font-size: 44px; letter-spacing: .14em; } #pulse.al .alb small { font-size: 18px; opacity: .92; max-width: 300px; }
#pulse.al .alb button { margin-top: 10px; padding: 16px 34px; border-radius: 40px; font-size: 18px; font-weight: 800; letter-spacing: .08em; background: #fff; color: #b0102c; box-shadow: 0 0 34px rgba(255,255,255,.5); }
@keyframes alpl { 50% { transform: scale(1.025); box-shadow: 0 0 100px rgba(255,60,90,.95), inset 0 0 40px rgba(255,255,255,.18); } }
.rm .lbi { --mdc-icon-size: 20px; color: #ffd36b; filter: drop-shadow(0 0 8px #ffc24b); position: relative; } .rm .atb { position: relative; flex: none; width: 30px; height: 30px; border-radius: 10px; display: grid; place-items: center; background: rgba(255,255,255,.1); opacity: .7; } .rm .atb ha-icon { --mdc-icon-size: 18px; } .rm .atb.on { background: color-mix(in srgb, var(--rc) 35%, transparent); color: var(--rc); opacity: 1; }
#root:not(.tb) .lts { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
#root:not(.tb) .lts .lp:last-child:nth-child(odd) { grid-column: 1 / -1; }
#root .lp { position: relative; overflow: hidden; gap: 11px; padding: 11px 12px; border-radius: 20px; min-height: 62px; min-width: 0; background: linear-gradient(145deg, rgba(40,52,84,.72), rgba(22,30,52,.8)); border: 1px solid rgba(255,255,255,.12); box-shadow: 0 4px 14px rgba(0,0,0,.2), inset 0 1px 0 rgba(255,255,255,.08); }
#root .lp ha-icon { flex: none; width: 38px; height: 38px; --mdc-icon-size: 21px; display: grid; place-items: center; border-radius: 13px; background: rgba(255,255,255,.08); opacity: 1; color: rgba(234,242,255,.7); transition: background .3s, color .3s, box-shadow .3s; }
#root .lp b { font-size: 14px; } #root .lp small { font-size: 11px; margin-top: 2px; }
#root .lp::after { content: ''; position: absolute; left: 14px; right: 14px; bottom: 0; height: 2px; border-radius: 2px; background: linear-gradient(90deg, transparent, #ffc24b, transparent); opacity: 0; transition: opacity .3s; }
#root .lp.on { background: linear-gradient(145deg, color-mix(in srgb, #ffc24b 30%, rgba(40,52,84,.8)), color-mix(in srgb, #ff9a5c 14%, rgba(22,30,52,.85))); border-color: color-mix(in srgb, #ffc24b 65%, transparent); box-shadow: 0 0 22px color-mix(in srgb, #ffc24b 28%, transparent), 0 4px 14px rgba(0,0,0,.2); }
#root .lp.on ha-icon { background: color-mix(in srgb, #ffc24b 32%, transparent); color: #ffe19a; box-shadow: 0 0 16px color-mix(in srgb, #ffc24b 60%, transparent); filter: none; }
#root .lp.on::after { opacity: .9; }
#dock .di { --dc: var(--a); font-size: 9.5px; gap: 3px; }
#dock .di ha-icon { width: 34px; height: 34px; --mdc-icon-size: 20px; display: grid; place-items: center; border-radius: 50%; background: radial-gradient(circle at 35% 30%, color-mix(in srgb, var(--dc) 22%, #0d1428), #080d1c 78%); border: 1.5px solid color-mix(in srgb, var(--dc) 38%, transparent); color: color-mix(in srgb, var(--dc) 85%, #fff); transition: box-shadow .25s, border-color .25s; }
#dock .di.on { color: color-mix(in srgb, var(--dc) 80%, #fff); opacity: 1; } #dock .di.on ha-icon { border-color: var(--dc); box-shadow: 0 0 12px color-mix(in srgb, var(--dc) 65%, transparent), inset 0 0 8px color-mix(in srgb, var(--dc) 30%, transparent); filter: drop-shadow(0 0 4px var(--dc)); }
#dock [data-a="rmenu"] { --dc: #a78bfa; } #dock [data-a="events"] { --dc: #f472b6; } #dock #dmenu { --dc: #67e8f9; }
#root:not(.tb) .rooms { gap: 10px; }
#root:not(.tb) .rm { width: calc(50vw - 21px); max-width: none; padding: 11px 11px 10px; border-radius: 22px; }
#root:not(.tb) .rm .rh { gap: 7px; flex-wrap: wrap; } #root:not(.tb) .rm .rn { font-size: 15px; flex: 1 1 60px; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
#root:not(.tb) .rm .ri { width: 34px; height: 34px; border-radius: 50%; } #root:not(.tb) .rm .ri ha-icon { --mdc-icon-size: 19px; }
#root:not(.tb) .rm .occ { font-size: 0; gap: 0; } #root:not(.tb) .rm .occ i { width: 9px; height: 9px; }
#root:not(.tb) .rm .rv { gap: 12px; margin: 8px 0 0; } #root:not(.tb) .rm .rv b { font-size: 26px; } #root:not(.tb) .rm .rv span { font-size: 15px; }
#root:not(.tb) .rm .atb { width: 28px; height: 28px; } #root:not(.tb) .rm .lbi { --mdc-icon-size: 18px; }
/* telefon: chipy "Teraz" bez animowanego polysku i pulsujacego cienia (ich warstwy potrafia znikac w przegladarkach mobilnych po przewinieciu strony) */
.chip::after { display: none !important; } #root:not(.tb) .chip.hot { animation: none !important; box-shadow: 0 0 16px color-mix(in srgb, var(--cc) 40%, transparent), 0 6px 18px rgba(0,0,0,.28) !important; }
#root:not(.tb) .chips { contain: layout; }
/* delikatne ozywienie sekcji "Teraz" i oznaczen NOWE: tylko transform + opacity na malych elementach (bez cieni i polysku) */
.chip .ci { position: relative; }
.chip.hot::before { content: ''; position: absolute; inset: 0; border-radius: inherit; border: 1.5px solid var(--cc, var(--a)); background: color-mix(in srgb, var(--cc, var(--a)) 9%, transparent); opacity: 0; pointer-events: none; animation: chb 3.6s ease-in-out infinite; }
.nwb { animation: nwp 2.6s ease-in-out infinite; }
@keyframes chb { 0%, 100% { opacity: .08; } 50% { opacity: 1; } }
@keyframes nwp { 0%, 100% { opacity: .78; transform: scale(1); } 50% { opacity: 1; transform: scale(1.06); } }
.chip.hot { animation: none !important; box-shadow: 0 0 14px color-mix(in srgb, var(--cc, var(--a)) 32%, transparent), 0 6px 18px rgba(0,0,0,.26) !important; }   /* ten sam efekt wszedzie (takze Tab10 w trybie oszczednym): animuje sie tylko ramka ::before */
#root.busy .chip.hot::before, #root.busy .nwb { animation-play-state: paused !important; }
.pls { display: flex; flex-wrap: wrap; gap: 6px; margin: 4px 0 12px; } .pls span { font-size: 12px; padding: 4px 10px; border-radius: 99px; background: rgba(255,255,255,.09); border: 1px solid rgba(255,255,255,.12); } .tg.wtg { grid-template-columns: repeat(2, 1fr); } .tg b em { font-style: normal; font-size: .5em; opacity: .65; margin-left: 2px; } #root.tb .tg.wtg { grid-template-columns: repeat(4, 1fr); } .tg.wtg > div { padding: 10px 6px; } .tg.wtg b { font-size: 22px; } #root.tb .tg.wtg b { font-size: 20px; }
.ef label { display: block; font-size: 12px; opacity: .85; margin: 10px 0 0; } .ef input, .ef select { width: 100%; box-sizing: border-box; margin-top: 4px; background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.18); border-radius: 12px; padding: 11px 12px; color: inherit; font: inherit; color-scheme: dark; } .ef .ck { display: flex; align-items: center; gap: 8px; } .ef .ck input { width: auto; margin: 0; } .ef .tw { display: grid; grid-template-columns: 1.4fr 1fr; gap: 8px; } .ef .tw:last-child { grid-template-columns: 1fr 1fr; margin-top: 12px; } .efm { min-height: 18px; margin-top: 8px; color: #ffc24b; font-size: 13px; } .btn2 { padding: 12px; border-radius: 14px; background: rgba(255,255,255,.1); border: 1px solid rgba(255,255,255,.16); font-weight: 600; } .btn2.pri2 { background: color-mix(in srgb, var(--a) 32%, transparent); border-color: var(--a); }
.td { display: flex; align-items: center; gap: 10px; padding: 8px 4px; border-bottom: 1px solid rgba(255,255,255,.08); } .td:last-of-type { border-bottom: 0; } .td .tc { flex: none; width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; background: rgba(255,255,255,.07); } .td .tc ha-icon { --mdc-icon-size: 28px; color: rgba(234,242,255,.6); } .td.dn .tc { background: color-mix(in srgb, #3fe0a5 22%, transparent); } .td.dn .tc ha-icon { color: #3fe0a5; filter: drop-shadow(0 0 6px #3fe0a5); } .td .tt { flex: 1; font-size: 16px; } .td.dn .tt { opacity: .5; text-decoration: line-through; }
.td .tin { flex: 1; min-width: 0; background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.16); border-radius: 10px; padding: 9px 10px; color: inherit; font: inherit; } .td .tx { width: 38px; height: 38px; border-radius: 50%; background: rgba(255,93,115,.14); color: #ff8a9a; display: grid; place-items: center; } .tda { display: flex; gap: 8px; margin-top: 10px; } .tda input { flex: 1; min-width: 0; background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.16); border-radius: 12px; padding: 11px 12px; color: inherit; font: inherit; }
/* ===== motyw swiateczny ===== */
#xm { position: absolute; inset: 0 0 auto 0; height: 100%; z-index: 7; pointer-events: none; overflow: hidden; }
#xm .xw { position: absolute; left: 0; top: 0; width: 100%; height: 46px; } #xm .xb { position: absolute; width: 9px; height: 14px; margin-left: -4px; border-radius: 50% 50% 45% 45%; background: var(--bc); box-shadow: 0 0 10px var(--bc), 0 0 2px var(--bc); animation: xtw 2.4s ease-in-out infinite; }
#xm .xs { position: absolute; inset: 0; } #xm .xf { position: absolute; top: -12px; border-radius: 50%; background: #fff; animation: xmf linear infinite; box-shadow: 0 0 6px rgba(255,255,255,.7); }
@keyframes xtw { 0%, 100% { opacity: .45; } 50% { opacity: 1; } } @keyframes xmf { from { transform: translate3d(0, 0, 0); } to { transform: translate3d(34px, 108vh, 0); } }
.xmc { margin-top: 6px; font-size: 14px; color: #ffd166; letter-spacing: .06em; text-shadow: 0 0 12px rgba(255,209,102,.5); }
#root.xm #pulse .core { opacity: .9; }
#root.tb.lt #xm .xf, #root.tb.lt #xm .xb { animation: none !important; } #root.busy #xm .xf { animation-play-state: paused !important; }
.thm { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 10px; } .thm button { min-height: 62px; padding: 12px 8px; border-radius: 18px; font-size: 16px; font-weight: 600; line-height: 1.2; background: rgba(255,255,255,.08); border: 1.5px solid rgba(255,255,255,.14); text-align: center; } .thm button.on { background: color-mix(in srgb, var(--a) 26%, transparent); border-color: var(--a); box-shadow: 0 0 18px color-mix(in srgb, var(--a) 40%, transparent); }
.lks { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 10px; } .lk { display: flex; align-items: center; gap: 12px; padding: 14px; border-radius: 18px; text-align: left; background: rgba(255,255,255,.07); border: 1.5px solid rgba(255,255,255,.12); } .lk ha-icon { --mdc-icon-size: 28px; flex: none; width: 48px; height: 48px; display: grid; place-items: center; border-radius: 50%; background: rgba(255,255,255,.08); } .lk b { display: block; font-size: 16px; } .lk small { display: block; font-size: 11.5px; opacity: .7; margin-top: 2px; } .lk.on { background: color-mix(in srgb, #ff6b7a 18%, rgba(255,255,255,.05)); border-color: #ff6b7a; } .lk.on ha-icon { background: color-mix(in srgb, #ff6b7a 32%, transparent); color: #ffb0b8; }
/* telefon: pokoje jako kompaktowa siatka 2 kolumn (bez przewijania): ikona + nazwa, temperatura i wilgotnosc, zarowka i automat w rogu */
#root:not(.tb) .rooms { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; overflow: visible; scroll-snap-type: none; padding: 4px 22px 8px; }
#root:not(.tb) .rm { width: auto; max-width: none; padding: 10px 11px 9px; scroll-snap-align: none; border-radius: 20px; }
#root:not(.tb) .rm .rh { display: grid; grid-template-columns: 34px minmax(0, 1fr) auto; gap: 8px; align-items: center; flex-wrap: nowrap; }
#root:not(.tb) .rm .rn { font-size: 14.5px; flex: none; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
#root:not(.tb) .rm .rv { display: flex; align-items: baseline; gap: 10px; margin: 8px 0 0; padding-right: 64px; } #root:not(.tb) .rm .rv b { font-size: 25px; } #root:not(.tb) .rm .rv b em { font-size: 12px; } #root:not(.tb) .rm .rv span { font-size: 14px; }
#root:not(.tb) .rm .lbi { position: absolute; right: 44px; bottom: 11px; --mdc-icon-size: 20px; } #root:not(.tb) .rm .atb { position: absolute; right: 9px; bottom: 7px; width: 30px; height: 30px; }
#root:not(.tb) .rm::before { display: none; }
#root:not(.tb) .rm .rh { position: static; } #root:not(.tb) .rm .rv { gap: 6px; padding-right: 52px; } #root:not(.tb) .rm .rv span { white-space: nowrap; font-size: 13.5px; } #root:not(.tb) .rm .rv b { font-size: 24px; white-space: nowrap; }
#root:not(.tb) .rm .atb { width: 26px; height: 26px; right: 9px; bottom: 9px; } #root:not(.tb) .rm .atb ha-icon { --mdc-icon-size: 16px; } #root:not(.tb) .rm .lbi { right: 40px; bottom: 11px; --mdc-icon-size: 18px; }
/* telefon: swiatla w doku (arkusz) zamiast sekcji na ekranie glownym; przycisk Pokoje w doku tylko na tablecie */
#dlt { --dc: #ffd24b; } 
#dock #dlt.lit ha-icon { border-color: color-mix(in srgb, #ffd24b 80%, transparent); box-shadow: 0 0 12px color-mix(in srgb, #ffd24b 55%, transparent); color: #ffe19a; }
#root:not(.tb):not(.phl) #secl, #root:not(.tb):not(.phl) #lts { display: none !important; }   /* telefon: swiatla tylko gdy wlasny uklad telefonu ich nie ukrywa (klasycznie ukryte) */
.ef .wdr { display: flex; gap: 6px; margin-top: 10px; } .ef .wdr button { flex: 1; padding: 10px 0; border-radius: 12px; background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.16); font-weight: 600; } .ef .wdr button.on { background: color-mix(in srgb, var(--a) 30%, transparent); border-color: var(--a); }
/* wysuniete okna: kafelki wchodza kolejno (jak w menu pokoi) - tylko przy otwarciu, nie przy odswiezaniu tresci */
#sh.an .lp, #sh.an .row, #sh.an .iw, #sh.an .ev, #sh.an .vc, #sh.an h2 { opacity: 0; transform: translateY(16px) scale(.94); animation: pop .3s cubic-bezier(.2,1.3,.4,1) forwards; animation-delay: min(calc(var(--i, 0) * 14ms + 30ms), 240ms); }
.f1r .nm2 { flex: 1; min-width: 0; } .f1r .nm2 small { display: block; font-size: 11.5px; opacity: .65; margin-top: 1px; } .f1r .pt small { font-size: 11px; }
/* kalendarz: widok miesiaca i usuwanie wydarzen */
.ie { position: relative; } .ie .evx { position: absolute; right: 8px; top: 8px; width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center; background: rgba(255,93,115,.12); color: #ff9aa8; } .ie .evx ha-icon { --mdc-icon-size: 19px; } .ie > b { padding-right: 40px; }
.mh { display: flex; align-items: center; gap: 6px; margin-bottom: 10px; } .mh b { flex: 1; text-align: center; font-size: 17px; font-weight: 600; } .mh button { width: 40px; height: 40px; border-radius: 50%; background: rgba(255,255,255,.09); display: grid; place-items: center; } .mh .tdb { width: auto; padding: 0 14px; border-radius: 99px; font-size: 13px; font-weight: 600; }
.mg { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 4px; } .mg .wh { text-align: center; font-size: 11px; opacity: .6; padding: 4px 0; letter-spacing: .06em; } .mc { position: relative; aspect-ratio: 1 / 1.05; border-radius: 14px; background: rgba(255,255,255,.05); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; } .mc b { font-size: 15px; font-weight: 500; } .mc span { display: flex; gap: 3px; min-height: 6px; } .mc i { width: 6px; height: 6px; border-radius: 50%; box-shadow: 0 0 6px currentColor; } .mc em { position: absolute; right: 4px; top: 2px; font-size: 9px; font-style: normal; opacity: .7; } .mc.om { opacity: .35; } .mc.td { border: 1.5px solid var(--a); } .mc.sl { background: color-mix(in srgb, var(--a) 28%, transparent); box-shadow: 0 0 14px color-mix(in srgb, var(--a) 40%, transparent); }
.vb.tvm { display: flex; flex-direction: column; padding-bottom: calc(env(safe-area-inset-bottom, 0px) + 96px); } #root.tb .vb.tvm { padding-bottom: 14px; } .vb.tvm #tvg { flex: none; } .vb.tvm #tvhost { flex: 1; min-height: 0; position: relative; margin-bottom: 0 !important; } .vb.tvm tv-guide { position: absolute; inset: 0; display: block; }
#root.tb .mc { aspect-ratio: auto; height: 48px; gap: 2px; border-radius: 12px; } #root.tb .mc b { font-size: 14px; } #root.tb .mg { gap: 3px; }
/* suwaki swiatel: tory w kolorach (tecza / ciepla-zimna biel / jasnosc) */
.rng { -webkit-appearance: none; appearance: none; width: 100%; height: 16px; border-radius: 99px; outline: none; margin: 6px 0 2px; border: 1px solid rgba(255,255,255,.2); }
.rng.hue { background: linear-gradient(90deg, hsl(0,100%,55%), hsl(40,100%,55%), hsl(80,100%,50%), hsl(130,100%,45%), hsl(180,100%,45%), hsl(220,100%,60%), hsl(270,100%,62%), hsl(320,100%,58%), hsl(360,100%,55%)); }
.rng.ct { background: linear-gradient(90deg, #ff9633, #ffc47a, #fff2dc, #cfe3ff, #9cc4ff); } .rng.br { background: linear-gradient(90deg, rgba(255,255,255,.1), #fff); }
.rng::-webkit-slider-thumb { -webkit-appearance: none; appearance: none; width: 30px; height: 30px; border-radius: 50%; background: #fff; border: 4px solid rgba(8,12,26,.55); box-shadow: 0 0 10px rgba(0,0,0,.5); cursor: pointer; } .rng::-moz-range-thumb { width: 24px; height: 24px; border-radius: 50%; background: #fff; border: 4px solid rgba(8,12,26,.55); }
/* telefon: lista Teraz/Szkola skrocona do 2 kafelkow, reszta po rozwinieciu */
.mre { flex: none; align-self: stretch; display: flex; align-items: center; justify-content: center; gap: 6px; margin: 2px 22px 0; padding: 10px 14px; border-radius: 16px; background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.12); font-size: 13px; font-weight: 600; color: var(--a); } .mre ha-icon { --mdc-icon-size: 20px; }
#root:not(.tb) .chips:not(.scl) .mre, #root:not(.tb) .scl .mre { margin: 0; width: 100%; }
#root.tb .mre { display: none; } #root.tb .mre.lim { display: flex; margin: 4px 0 0; width: 100%; padding: 8px 12px; }   /* tablet: przycisk tylko przy wlasnym limicie z Managera */
#root:not(.tb) #chips { flex-direction: column; overflow: visible; scroll-snap-type: none; } #root:not(.tb) #chips .chip { width: 100%; max-width: none; }
/* ustawienia: progi klimatu */
.thr { display: flex; align-items: center; gap: 10px; padding: 8px 0; border-top: 1px solid rgba(255,255,255,.08); } .thr span { flex: 1; font-size: 14px; } .thr b { min-width: 64px; text-align: center; font-size: 17px; font-weight: 600; } .thr button { width: 40px; height: 40px; flex: none; border-radius: 50%; background: rgba(255,255,255,.1); display: grid; place-items: center; padding: 0 0 3px; font-size: 24px; line-height: 1; font-family: Roboto, sans-serif; }
/* telefon: kafelki Teraz / Szkola / Pokoje "zespolone z tlem" - przezroczyste, delikatnie podbarwione, bez ciezkiego cienia i ramki */
#root .chip.gl, #root .rm.gl { background: linear-gradient(145deg, color-mix(in srgb, var(--cc, var(--rc, #7aa2ff)) 9%, rgba(255,255,255,.14)), rgba(255,255,255,.04)) !important; border: 1px solid rgba(255,255,255,.17) !important; box-shadow: 0 4px 14px rgba(0,0,0,.2), inset 0 1px 0 rgba(255,255,255,.18) !important; }   /* standard: kafelki jak kafelek pogody (.gl); lekki cien, zeby nie zlewal sie w ciemne plamy */
#root .chip.gl.hot { border-color: color-mix(in srgb, var(--cc, #ffb340) 55%, transparent) !important; }
#root .rm.gl::before { display: none; }   /* bez kolorowych plam w rogu kafelkow pokoi */
/* telefon: przewijanie - animacje w tle wstrzymane, warstwy kafelkow izolowane (bez glicza pulsu i kafelkow pod spodem) */
#root.scr *, #root.scr *::before, #root.scr *::after { animation-play-state: paused !important; }
#root .rm::before { animation: none !important; }
#root .rm, #root .chip { contain: paint; transform: translateZ(0); }
#root #pulse { transform: translateZ(0); }   /* bez contain: paint - ucinalo pierscienie wokol pulsu (Jarvis) */
/* kafelek pogody: tekst (temperatura) na wlasnej warstwie, efekty pogody bez filtra blur - na telefonach temperatura potrafila znikac */
.wxo { isolation: isolate; contain: paint; } .wxo > b, .wxo > small, .wxo > .hm, .wxo > ha-icon { transform: translateZ(0); will-change: transform; z-index: 2 !important; }
#root .wfx .cl, #root .wfx .fg { filter: none; }
/* przyciski swiatel: polprzezroczyste jak pozostale kafelki */
#root .lp { background: linear-gradient(145deg, rgba(255,255,255,.14), rgba(255,255,255,.04)) !important; border: 1px solid rgba(255,255,255,.17) !important; box-shadow: 0 10px 36px rgba(0,0,0,.28), inset 0 1px 0 rgba(255,255,255,.18) !important; -webkit-backdrop-filter: blur(18px) saturate(1.35); backdrop-filter: blur(18px) saturate(1.35); }
#root .lp.on { background: linear-gradient(145deg, color-mix(in srgb, #ffc24b 30%, rgba(255,255,255,.14)), rgba(255,255,255,.05)) !important; border-color: color-mix(in srgb, #ffc24b 55%, transparent) !important; }
/* potok asystenta w ustawieniach */
.ppl { display: flex; flex-wrap: wrap; gap: 8px; } .ppl button { padding: 10px 14px; border-radius: 14px; background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.1); font-size: 13.5px; font-weight: 600; } .ppl button.on { background: color-mix(in srgb, var(--a) 28%, transparent); border-color: var(--a); }
/* ===== motyw Matrix: czern + zielen, font monospace, deszcz znakow (canvas #mxr), skanlinie ===== */
#mxr { position: absolute; inset: 0; width: 100%; height: 100%; display: none; opacity: .42; pointer-events: none; }
#root.mx { background: #000; color: #c8ffd9; font-family: 'Courier New', Consolas, 'Liberation Mono', monospace; }
#root.mx button, #root.mx input, #root.mx select, #root.mx .time, #root.mx b, #root.mx small { font-family: 'Courier New', Consolas, 'Liberation Mono', monospace !important; }
#root.mx #sky { background: #000 !important; } #root.mx #sky > *, #root.mx #sky .rb { display: none !important; } #root.mx #fx { display: none; }
#root.mx::after { content: ''; position: absolute; inset: 0; z-index: 9; pointer-events: none; background: repeating-linear-gradient(0deg, rgba(0,255,106,.045) 0 1px, transparent 1px 3px); }
#root.mx .gl, #root.mx .lp, #root.mx .vc, #root.mx .row, #root.mx .iw .row, #root.mx .rm.gl, #root.mx .chip.gl { background: linear-gradient(135deg, rgba(0,255,106,.12), rgba(0,14,6,.82) 70%) !important; border: 1px solid rgba(0,255,106,.30) !important; box-shadow: 0 0 10px rgba(0,255,106,.12) !important; border-radius: 12px !important; }
#root.mx .chip.gl:not(.hot), #root.mx .rm.gl { --cc: #00ff6a !important; --rc: #00ff6a !important; }
#root.mx #sh, #root.mx #rmn, #root.mx #menu, #root.mx #vw, #root.mx .vb { background: #000 !important; }
#root.mx #sh.gl, #root.mx #rmn.gl { background: linear-gradient(160deg, #001a0a, #000) !important; border-radius: 22px 22px 0 0 !important; }
#root.mx .time { background: none !important; -webkit-text-fill-color: #00ff6a; color: #00ff6a; text-shadow: 0 0 16px #00ff6a, 0 0 2px #b6ffcf; animation: none !important; font-weight: 300; }
#root.mx .hello::after { content: '_'; animation: mxb 1s steps(1) infinite; } @keyframes mxb { 50% { opacity: 0; } }
#root.mx .sec, #root.mx h2, #root.mx h4 { color: #00ff6a; text-shadow: 0 0 8px rgba(0,255,106,.6); } #root.mx .sec::before { content: '> '; }
#root.mx ha-icon { filter: drop-shadow(0 0 5px currentColor); } #root.mx small { opacity: .75; }
#root.mx .rm .ri, #root.mx .chip .ci, #root.mx .lp ha-icon { background: rgba(0,255,106,.14) !important; color: #00ff6a !important; box-shadow: 0 0 10px rgba(0,255,106,.35) !important; }
#root.mx .lp.on { background: linear-gradient(135deg, rgba(0,255,106,.35), rgba(0,40,16,.7)) !important; border-color: #00ff6a !important; }
#root.mx .thm button.on, #root.mx .ppl button.on, #root.mx .sg button.on { background: rgba(0,255,106,.25) !important; border-color: #00ff6a !important; color: #eafff1; }
#root.mx #pulse .trk { stroke: rgba(0,255,106,.14); } #root.mx #pulse .core { opacity: .5; }
/* ===== motyw Jarvis: HUD w stylu Iron Mana - cyjan + bursztyn, siatka, obracajace sie pierscienie, wiazka skanera ===== */
#root.jv { background: #02070f; color: #d4f6ff; }
#root.jv #sky { background: radial-gradient(ellipse at 50% 42%, #06324a 0%, #031321 48%, #02070f 100%) !important; } #root.jv #sky > *, #root.jv #fx { display: none !important; }
#root.jv #sky::after { content: ''; position: absolute; inset: 0; background-image: linear-gradient(rgba(0,229,255,.055) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,.055) 1px, transparent 1px); background-size: 44px 44px; }
#root.jv::after { content: ''; position: absolute; left: 0; right: 0; top: 0; height: 90px; z-index: 9; pointer-events: none; background: linear-gradient(180deg, transparent, rgba(0,229,255,.10) 70%, rgba(0,229,255,.55) 99%, transparent); transform: translateY(-100px); animation: jvs 7s linear infinite; }
@keyframes jvs { to { transform: translateY(105vh); } }
#root.jv .gl, #root.jv .lp, #root.jv .vc, #root.jv .row, #root.jv .rm.gl, #root.jv .chip.gl { border-radius: 6px !important; border: 1px solid rgba(0,229,255,.28) !important; box-shadow: inset 0 0 16px rgba(0,229,255,.06) !important;
  background: linear-gradient(135deg, rgba(0,229,255,.13), rgba(2,14,26,.82) 62%) !important; }
#root.jv .chip.gl, #root.jv .rm.gl, #root.jv .lp { background-image: linear-gradient(135deg, rgba(0,229,255,.13), rgba(2,14,26,.82) 62%), linear-gradient(#00e5ff, #00e5ff), linear-gradient(#00e5ff, #00e5ff), linear-gradient(#00e5ff, #00e5ff), linear-gradient(#00e5ff, #00e5ff), linear-gradient(#00e5ff, #00e5ff), linear-gradient(#00e5ff, #00e5ff), linear-gradient(#00e5ff, #00e5ff), linear-gradient(#00e5ff, #00e5ff) !important;
  background-size: 100% 100%, 12px 2px, 2px 12px, 12px 2px, 2px 12px, 12px 2px, 2px 12px, 12px 2px, 2px 12px !important; background-position: 0 0, 0 0, 0 0, 100% 0, 100% 0, 0 100%, 0 100%, 100% 100%, 100% 100% !important; background-repeat: no-repeat !important; }
#root.jv .chip.gl:not(.hot), #root.jv .rm.gl { --cc: #00e5ff !important; --rc: #00e5ff !important; }
#root.jv #sh, #root.jv #rmn, #root.jv #menu, #root.jv #vw, #root.jv .vb { background: #02070f !important; } #root.jv #sh.gl, #root.jv #rmn.gl { background: linear-gradient(160deg, #04243a, #02070f) !important; border-radius: 12px 12px 0 0 !important; }
#root.jv .time { background: none !important; -webkit-text-fill-color: #00e5ff; color: #00e5ff; font-family: 'DSEG7 Classic', 'Courier New', monospace; font-weight: 400; letter-spacing: .04em; text-shadow: 0 0 18px #00e5ff, 0 0 3px #bff7ff; animation: none !important; }
#root.jv .hello, #root.jv .sec, #root.jv h2, #root.jv h4 { letter-spacing: .22em; text-transform: uppercase; color: #00e5ff; } #root.jv .sec::before { content: '// '; opacity: .7; }
#root.jv ha-icon { filter: drop-shadow(0 0 5px rgba(0,229,255,.6)); }
#root.jv .rm .ri, #root.jv .chip .ci, #root.jv .lp ha-icon { background: rgba(0,229,255,.12) !important; color: #00e5ff !important; box-shadow: 0 0 10px rgba(0,229,255,.35) !important; border-radius: 6px !important; }
#root.jv .lp.on { background-color: rgba(255,183,3,.18) !important; border-color: #ffb703 !important; } #root.jv .lp.on ha-icon { color: #ffb703 !important; background: rgba(255,183,3,.16) !important; box-shadow: 0 0 12px rgba(255,183,3,.5) !important; }
#root.jv .thm button.on, #root.jv .ppl button.on, #root.jv .sg button.on { background: rgba(0,229,255,.22) !important; border-color: #00e5ff !important; }
#root.jv #pulse::before, #root.jv #pulse::after { content: ''; position: absolute; border-radius: 50%; pointer-events: none; }
#root.jv #pulse::before { inset: -16px; border: 2px dashed rgba(0,229,255,.38); animation: rot 38s linear infinite; }
#root.jv #pulse::after { inset: -32px; border: 2px solid transparent; border-top-color: #00e5ff; border-bottom-color: rgba(255,183,3,.7); animation: rot 17s linear infinite reverse; filter: drop-shadow(0 0 6px rgba(0,229,255,.6)); }
#root.jv #pulse .trk { stroke: rgba(0,229,255,.14); } #root.jv #pulse .core { opacity: .55; }
#root.jv.lt::after, #root.jv.lt #pulse::before, #root.jv.lt #pulse::after { animation: none !important; }
#root.jv.lt::after { display: none; }
/* ===== motyw Vice City (GTA 6): neonowy zachod slonca, rozowo-pomaranczowe niebo, palmy, kursywa ===== */
#root.gt { background: #12041f; color: #fff3fb; }
#root.gt #sky { background: linear-gradient(180deg, #14052e 0%, #3a0a5e 28%, #b0207a 58%, #ff4f6d 76%, #ff9a3c 92%, #ffd166 100%) !important; overflow: hidden; } #root.gt #sky > *, #root.gt #fx { display: none !important; }
#root.gt #sky::before { content: ''; position: absolute; left: 50%; bottom: -4%; width: 50vmin; height: 50vmin; margin-left: -25vmin; border-radius: 50%; background: linear-gradient(180deg, #ffe27a 0%, #ff9a3c 45%, #ff2e93 100%); box-shadow: 0 0 80px rgba(255,79,109,.55); -webkit-mask-image: linear-gradient(#000 0 52%, transparent 52% 56%, #000 56% 63%, transparent 63% 68%, #000 68% 74%, transparent 74% 80%, #000 80% 85%, transparent 85% 91%, #000 91%); mask-image: linear-gradient(#000 0 52%, transparent 52% 56%, #000 56% 63%, transparent 63% 68%, #000 68% 74%, transparent 74% 80%, #000 80% 85%, transparent 85% 91%, #000 91%); animation: gts 6s ease-in-out infinite alternate; }
@keyframes gts { from { transform: scale(1); opacity: .92; } to { transform: scale(1.045); opacity: 1; } }
#root.gt #sky::after { content: ''; position: absolute; inset: 0; background-image: url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 200 320%27%3E%3Cg fill=%27%2312041f%27 stroke=%27%2312041f%27%3E%3Cpath d=%27M108 320 C104 240 98 160 122 62%27 fill=%27none%27 stroke-width=%278%27/%3E%3Cpath d=%27M122 62 C86 26 42 34 14 76 C54 52 92 52 122 62Z%27/%3E%3Cpath d=%27M122 62 C150 22 194 24 200 68 C170 46 144 50 122 62Z%27/%3E%3Cpath d=%27M122 62 C100 10 60 4 30 20 C68 22 100 36 122 62Z%27/%3E%3Cpath d=%27M122 62 C146 8 186 -2 200 14 C168 14 140 34 122 62Z%27/%3E%3Cpath d=%27M122 62 C70 70 36 96 22 140 C54 108 90 86 122 62Z%27/%3E%3Cpath d=%27M122 62 C170 74 190 108 192 150 C170 112 148 86 122 62Z%27/%3E%3C/g%3E%3C/svg%3E"), url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 200 320%27%3E%3Cg fill=%27%2312041f%27 stroke=%27%2312041f%27%3E%3Cpath d=%27M108 320 C104 240 98 160 122 62%27 fill=%27none%27 stroke-width=%278%27/%3E%3Cpath d=%27M122 62 C86 26 42 34 14 76 C54 52 92 52 122 62Z%27/%3E%3Cpath d=%27M122 62 C150 22 194 24 200 68 C170 46 144 50 122 62Z%27/%3E%3Cpath d=%27M122 62 C100 10 60 4 30 20 C68 22 100 36 122 62Z%27/%3E%3Cpath d=%27M122 62 C146 8 186 -2 200 14 C168 14 140 34 122 62Z%27/%3E%3Cpath d=%27M122 62 C70 70 36 96 22 140 C54 108 90 86 122 62Z%27/%3E%3Cpath d=%27M122 62 C170 74 190 108 192 150 C170 112 148 86 122 62Z%27/%3E%3C/g%3E%3C/svg%3E"); background-repeat: no-repeat, no-repeat; background-size: auto 46%, auto 36%; background-position: -2% 108%, 104% 108%; opacity: .92; animation: gtp 7s ease-in-out infinite alternate; transform-origin: 50% 100%; }
@keyframes gtp { from { transform: skewX(-.6deg); } to { transform: skewX(.6deg); } }
#root.gt .gl, #root.gt .lp, #root.gt .vc, #root.gt .row, #root.gt .rm.gl, #root.gt .chip.gl { background: linear-gradient(135deg, rgba(255,61,154,.30), rgba(24,6,48,.78) 70%) !important; border: 1px solid rgba(255,140,200,.55) !important; box-shadow: 0 0 14px rgba(255,61,154,.28), inset 0 1px 0 rgba(255,255,255,.18) !important; }
#root.gt .chip.gl:not(.hot), #root.gt .rm.gl { --cc: #ff3d9a !important; --rc: #ff3d9a !important; }
#root.gt #sh, #root.gt #rmn, #root.gt #menu, #root.gt #vw, #root.gt .vb { background: #14052e !important; } #root.gt #sh.gl, #root.gt #rmn.gl { background: linear-gradient(160deg, #3a0a5e, #14052e) !important; }
#root.gt .time { background: linear-gradient(180deg, #ffe27a 10%, #ff4f6d 55%, #ff2e93 95%) !important; -webkit-background-clip: text !important; background-clip: text !important; -webkit-text-fill-color: transparent; color: transparent; font-family: 'Arial Black', 'Helvetica Neue', Impact, sans-serif; font-style: italic; font-weight: 900; letter-spacing: .02em; filter: drop-shadow(0 0 14px rgba(255,61,154,.7)); animation: none !important; }
#root.gt .hello, #root.gt .sec, #root.gt h2, #root.gt h4 { font-style: italic; font-weight: 800; letter-spacing: .16em; text-transform: uppercase; color: #ffe27a; text-shadow: 0 0 10px rgba(255,154,60,.7); }
#root.gt .rm .ri, #root.gt .chip .ci, #root.gt .lp ha-icon { background: rgba(255,61,154,.25) !important; color: #ffe27a !important; box-shadow: 0 0 12px rgba(255,61,154,.55) !important; }
#root.gt .lp.on { background: linear-gradient(135deg, rgba(0,229,208,.45), rgba(24,6,48,.78) 70%) !important; border-color: #00e5d0 !important; } #root.gt .lp.on ha-icon { color: #00e5d0 !important; background: rgba(0,229,208,.22) !important; box-shadow: 0 0 12px rgba(0,229,208,.6) !important; }
#root.gt .thm button.on, #root.gt .ppl button.on, #root.gt .sg button.on { background: rgba(255,61,154,.4) !important; border-color: #ff8cc8 !important; }
#root.gt #pulse { background: radial-gradient(closest-side, rgba(20,5,46,.78) 62%, transparent 100%); } #root.gt #pulse .trk { stroke: rgba(255,255,255,.18); } #root.gt #pulse .core { opacity: .6; }
#root.gt.lt #sky::before, #root.gt.lt #sky::after { animation: none !important; }
/* ===== motywy tematyczne (pory roku, kosmos, zorza, glebia) ===== */
#root.thx #sky > *, #root.thx #fx { display: none !important; } #root.thx #sky { overflow: hidden; }
#root.thx .gl, #root.thx .lp, #root.thx .vc, #root.thx .row, #root.thx .rm.gl, #root.thx .chip.gl { background: linear-gradient(135deg, color-mix(in srgb, var(--tha) 26%, rgba(8,12,24,.62)), rgba(8,12,24,.74) 72%) !important; border: 1px solid color-mix(in srgb, var(--tha) 48%, transparent) !important; box-shadow: 0 0 12px color-mix(in srgb, var(--tha) 18%, transparent), inset 0 1px 0 rgba(255,255,255,.12) !important; }
#root.thx .chip.gl:not(.hot), #root.thx .rm.gl { --cc: var(--tha) !important; --rc: var(--tha) !important; }
#root.thx #sh, #root.thx #rmn, #root.thx #menu, #root.thx #vw, #root.thx .vb { background: color-mix(in srgb, var(--thbg) 94%, #000) !important; } #root.thx #sh.gl, #root.thx #rmn.gl { background: linear-gradient(160deg, color-mix(in srgb, var(--tha) 18%, var(--thbg)), var(--thbg)) !important; }
#root.thx .time { background: linear-gradient(180deg, #ffffff 15%, var(--tha) 100%) !important; -webkit-background-clip: text !important; background-clip: text !important; -webkit-text-fill-color: transparent; color: transparent; animation: none !important; filter: drop-shadow(0 0 12px color-mix(in srgb, var(--tha) 55%, transparent)); font-weight: 300; }
#root.thx .hello, #root.thx .sec, #root.thx h2, #root.thx h4 { color: var(--tha); letter-spacing: .18em; text-shadow: 0 0 10px color-mix(in srgb, var(--tha) 50%, transparent); }
#root.thx .rm .ri, #root.thx .chip .ci, #root.thx .lp ha-icon { background: color-mix(in srgb, var(--tha) 22%, transparent) !important; color: var(--tha) !important; box-shadow: 0 0 12px color-mix(in srgb, var(--tha) 40%, transparent) !important; }
#root.thx .lp.on { background: linear-gradient(135deg, rgba(255,194,75,.40), rgba(8,12,24,.74) 72%) !important; border-color: #ffc24b !important; } #root.thx .lp.on ha-icon { color: #ffd36b !important; background: rgba(255,194,75,.22) !important; box-shadow: 0 0 12px rgba(255,194,75,.55) !important; }
#root.thx .thm button.on, #root.thx .ppl button.on, #root.thx .sg button.on { background: color-mix(in srgb, var(--tha) 40%, transparent) !important; border-color: var(--tha) !important; }
#root.thx #pulse .trk { stroke: rgba(255,255,255,.15); } #root.thx #pulse { background: radial-gradient(closest-side, rgba(6,10,20,.6) 60%, transparent 100%); }
#root.thx.lt #sky::before, #root.thx.lt #sky::after { animation: none !important; }
/* Wiosna */
#root.th-spring { --tha: #f9a8d4; --thbg: #0b1f1a; background: #0b1f1a; }
#root.th-spring #sky { background: linear-gradient(180deg, #0c2a36 0%, #14473f 50%, #3c7a45 100%) !important; }
#root.th-spring #sky::before { content: ''; position: absolute; left: -10%; top: -20%; width: 70%; height: 70%; background: radial-gradient(closest-side, rgba(255,190,220,.35), transparent); animation: thb 9s ease-in-out infinite alternate; }
#root.th-spring #sky::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 22%; background: radial-gradient(ellipse at 20% 100%, #1d5a2e 0 38%, transparent 40%), radial-gradient(ellipse at 62% 100%, #266b35 0 34%, transparent 36%), radial-gradient(ellipse at 95% 100%, #1d5a2e 0 30%, transparent 32%); }
/* Lato */
#root.th-summer { --tha: #fde047; --thbg: #0a3552; background: #0a3552; }
#root.th-summer #sky { background: linear-gradient(180deg, #0a4a82 0%, #1a86bd 48%, #f5b04a 100%) !important; }
#root.th-summer #sky::before { content: ''; position: absolute; right: -14%; top: -22%; width: 60vmin; height: 60vmin; border-radius: 50%; background: radial-gradient(closest-side, #fff7c2 0 24%, rgba(255,214,90,.55) 45%, transparent 70%); animation: thb 7s ease-in-out infinite alternate; }
#root.th-summer #sky::after { content: ''; position: absolute; right: -30%; top: -40%; width: 100vmin; height: 100vmin; background: repeating-conic-gradient(rgba(255,235,150,.14) 0 6deg, transparent 6deg 18deg); -webkit-mask-image: radial-gradient(closest-side, #000, transparent); mask-image: radial-gradient(closest-side, #000, transparent); animation: rot 90s linear infinite; }
/* Jesien */
#root.th-autumn { --tha: #fb923c; --thbg: #1a0e07; background: #1a0e07; }
#root.th-autumn #sky { background: linear-gradient(180deg, #1c0f08 0%, #4a2410 48%, #a8481a 100%) !important; }
#root.th-autumn #sky::before { content: ''; position: absolute; left: 20%; top: -30%; width: 70%; height: 70%; background: radial-gradient(closest-side, rgba(255,160,70,.28), transparent); animation: thb 10s ease-in-out infinite alternate; }
/* Zima */
#root.th-winter { --tha: #bfe3ff; --thbg: #07122a; background: #07122a; }
#root.th-winter #sky { background: linear-gradient(180deg, #050d22 0%, #12305c 55%, #3c6ea8 100%) !important; }
#root.th-winter #sky::before { content: ''; position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 120%, rgba(210,235,255,.45), transparent 60%); animation: thb 8s ease-in-out infinite alternate; }
#root.th-winter #sky::after { content: ''; position: absolute; inset: 0; box-shadow: inset 0 0 90px 10px rgba(190,225,255,.22); }
/* Kosmos */
#root.th-space { --tha: #c4b5fd; --thbg: #05031a; background: #02010c; }
#root.th-space #sky { background: radial-gradient(ellipse at 20% 25%, rgba(167,100,255,.35), transparent 45%), radial-gradient(ellipse at 80% 70%, rgba(40,150,255,.30), transparent 45%), radial-gradient(ellipse at 60% 15%, rgba(240,100,200,.22), transparent 40%), #02010c !important; }
#root.th-space #sky::before { content: ''; position: absolute; left: 12%; top: 58%; width: 18vmin; height: 18vmin; border-radius: 50%; background: radial-gradient(circle at 32% 30%, #ffd9a8, #c2674a 55%, #3a1424); box-shadow: 0 0 30px rgba(255,150,100,.35); animation: thb 12s ease-in-out infinite alternate; opacity: .9; }
/* Zorza polarna */
#root.th-aurora { --tha: #4ade80; --thbg: #03121a; background: #020a12; }
#root.th-aurora #sky { background: radial-gradient(ellipse at 50% 120%, #0b3a3a, transparent 60%), linear-gradient(180deg, #020611 0%, #04162a 70%, #062a30 100%) !important; }
#root.th-aurora #sky::before { content: ''; position: absolute; left: -30%; top: 6%; width: 160%; height: 55%; background: linear-gradient(100deg, transparent 5%, rgba(74,222,128,.55) 30%, rgba(34,211,238,.45) 52%, rgba(192,132,252,.45) 72%, transparent 95%); -webkit-mask-image: linear-gradient(180deg, transparent, #000 35%, transparent); mask-image: linear-gradient(180deg, transparent, #000 35%, transparent); transform-origin: 50% 100%; animation: tha 13s ease-in-out infinite alternate; opacity: .8; }
#root.th-aurora #sky::after { content: ''; position: absolute; left: -20%; top: 14%; width: 140%; height: 45%; background: linear-gradient(80deg, transparent 10%, rgba(34,211,238,.4) 40%, rgba(74,222,128,.45) 65%, transparent 90%); -webkit-mask-image: linear-gradient(180deg, transparent, #000 40%, transparent); mask-image: linear-gradient(180deg, transparent, #000 40%, transparent); animation: tha 17s ease-in-out infinite alternate-reverse; opacity: .7; }
/* Glebia */
#root.th-deep { --tha: #5eead4; --thbg: #021a28; background: #021a28; }
#root.th-deep #sky { background: linear-gradient(180deg, #04466a 0%, #03304d 38%, #011a2b 75%, #00080f 100%) !important; }
#root.th-deep #sky::before { content: ''; position: absolute; left: 0; right: 0; top: 0; height: 75%; background: repeating-linear-gradient(105deg, rgba(160,240,255,.10) 0 40px, transparent 40px 130px); -webkit-mask-image: linear-gradient(180deg, #000, transparent); mask-image: linear-gradient(180deg, #000, transparent); animation: thr 11s ease-in-out infinite alternate; }
/* Hologram: ciemny grafit, szklane kafelki, miętowo-fioletowa poswiata, neonowe pierscienie pod pulsem (wg wizualizacji) */
#root.th-holo { --tha: #5ef2c9; --thbg: #0d0d14; background: #0b0c11; }
#root.th-holo #sky { background: radial-gradient(900px 640px at 108% 14%, rgba(168,70,214,.40), transparent 62%), radial-gradient(700px 520px at -12% 96%, rgba(70,48,160,.30), transparent 62%), radial-gradient(500px 360px at 92% 86%, rgba(60,160,200,.14), transparent 65%), linear-gradient(160deg, #0b0c11 0%, #14131c 55%, #0d0c14 100%) !important; }
#root.th-holo #sky::before { content: ''; position: absolute; inset: 0; background: linear-gradient(118deg, rgba(255,255,255,.055) 0 28%, transparent 28.2%); }
#root.th-holo .gl, #root.th-holo .lp, #root.th-holo .vc, #root.th-holo .row, #root.th-holo .rm.gl, #root.th-holo .chip.gl { background: linear-gradient(145deg, rgba(46,48,60,.70), rgba(22,23,31,.80)) !important; border: 1px solid rgba(255,255,255,.09) !important; border-radius: 22px !important; box-shadow: 0 10px 30px rgba(0,0,0,.38), inset 0 1px 0 rgba(255,255,255,.07) !important; }
#root.th-holo .chip.gl:not(.hot), #root.th-holo .rm.gl { --cc: #5ef2c9 !important; --rc: #5ef2c9 !important; }
#root.th-holo .rm .ri, #root.th-holo .chip .ci, #root.th-holo .lp ha-icon { background: rgba(94,242,201,.12) !important; color: #5ef2c9 !important; box-shadow: none !important; border-radius: 14px !important; }
#root.th-holo .lp.on { border-color: rgba(94,242,201,.65) !important; background: linear-gradient(145deg, rgba(94,242,201,.20), rgba(22,23,31,.80)) !important; }
#root.th-holo .hello { font-size: 20px; font-weight: 300; letter-spacing: .02em; text-transform: uppercase; color: #dfe3ee; text-shadow: none; }
#root.th-holo .time { background: linear-gradient(180deg, #ffffff, #c8ccd9) !important; -webkit-background-clip: text !important; background-clip: text !important; font-weight: 300; filter: none; }
#root.th-holo .sec, #root.th-holo h2, #root.th-holo h4 { color: #9aa3b5; letter-spacing: .16em; text-shadow: none; }
#root.th-holo #dock { background: linear-gradient(160deg, rgba(36,38,48,.85), rgba(16,17,24,.9)) !important; border: 1px solid rgba(255,255,255,.08); }
#root.th-holo #dock .di ha-icon { background: transparent !important; border-color: transparent !important; box-shadow: none !important; color: #aeb5c6; }
#root.th-holo #dock .di.on { color: #5ef2c9; } #root.th-holo #dock .di.on ha-icon { color: #5ef2c9; filter: drop-shadow(0 0 6px rgba(94,242,201,.7)); }
#root.th-holo.tb #dock .di.on::before { content: ''; position: absolute; left: -9px; top: 22%; bottom: 22%; width: 3px; border-radius: 3px; background: #5ef2c9; box-shadow: 0 0 10px #5ef2c9; }
#root.th-holo #pulse { background: radial-gradient(closest-side, rgba(10,11,16,.55) 62%, transparent 100%); overflow: visible; }
#root.th-holo #pulse::before, #root.th-holo #pulse::after { display: none; }
#hlc { position: absolute; left: -32%; width: 164%; top: -2%; height: 122%; z-index: -1; pointer-events: auto; cursor: pointer; }
#root.th-holo #pulse svg { opacity: .0; } #root.th-holo #pulse .dots, #root.th-holo #pulse .core { display: none; }
#root.th-holo #pulse .ctr { transform: translateY(-30%); }
@keyframes hlp { from { transform: scale(.97); opacity: .75; } to { transform: scale(1.03); opacity: 1; } }
#root.th-holo #pulse .trk { stroke: rgba(255,255,255,.10); } #root.th-holo #pulse .core { opacity: .35; }
#root.th-holo.lt #pulse::before, #root.th-holo.lt #pulse::after { animation: none !important; }
/* ===== Material You (Android 12+): tonalne powierzchnie, duze zaokraglenia, bez poswiat i szkla; warianty kolorystyczne ===== */
${MD_VARS_CSS}
#root[class*="th-material"] { background: var(--md-s); color: var(--md-on); font-family: 'Google Sans', 'Product Sans', Roboto, 'Segoe UI', system-ui, sans-serif; }
#root[class*="th-material"] #sky { background: linear-gradient(180deg, var(--md-c) 0%, var(--md-s) 46%, var(--md-s) 100%) !important; }
#root[class*="th-material"] #sky::before, #root[class*="th-material"] #sky::after { display: none !important; }
#root[class*="th-material"] .gl, #root[class*="th-material"] .lp, #root[class*="th-material"] .vc, #root[class*="th-material"] .row, #root[class*="th-material"] .rm.gl, #root[class*="th-material"] .chip.gl { background: var(--md-ch) !important; border: 0 !important; border-radius: 28px !important; box-shadow: none !important; backdrop-filter: none !important; -webkit-backdrop-filter: none !important; }
#root[class*="th-material"] .row { border-radius: 20px !important; background: var(--md-chh) !important; }
#root[class*="th-material"] .vc .row, #root[class*="th-material"] .vc .lk { background: var(--md-chh) !important; }
#root[class*="th-material"] .chip.gl { border-radius: 20px !important; background: var(--md-c) !important; }
#root[class*="th-material"] .chip.gl:not(.hot), #root[class*="th-material"] .rm.gl { --cc: var(--md-p) !important; --rc: var(--md-p) !important; }
#root[class*="th-material"] .chip.hot { animation: none !important; background: color-mix(in srgb, var(--cc) 26%, var(--md-ch)) !important; }   /* kolor wg wagi: czerwony = alarm, bursztynowy = ostrzezenie */
#root[class*="th-material"] .chip::after { display: none !important; }
#root[class*="th-material"] .rm .ri, #root[class*="th-material"] .chip .ci, #root[class*="th-material"] .lp ha-icon { background: var(--md-sc) !important; color: var(--md-onsc) !important; box-shadow: none !important; border-radius: 50% !important; }
#root[class*="th-material"] .chip.hot .ci { background: color-mix(in srgb, var(--cc) 42%, var(--md-ch)) !important; color: color-mix(in srgb, var(--cc) 55%, #fff) !important; }
#root[class*="th-material"] .lp.on, #root[class*="th-material"] .row.on { background: var(--md-pc) !important; color: var(--md-onpc); }
#root[class*="th-material"] .lp.on ha-icon { background: var(--md-p) !important; color: var(--md-onp) !important; box-shadow: none !important; }
#root[class*="th-material"] .row .sw { width: 52px; height: 32px; border-radius: 16px; background: var(--md-chh); border: 2px solid var(--md-ol); box-sizing: border-box; }
#root[class*="th-material"] .row .sw::after { left: 6px; top: 6px; width: 16px; height: 16px; background: var(--md-ol); }
#root[class*="th-material"] .row.on .sw { background: var(--md-p); border-color: var(--md-p); } #root[class*="th-material"] .row.on .sw::after { background: var(--md-onp); width: 22px; height: 22px; left: 3px; top: 3px; transform: translateX(20px); }
#root[class*="th-material"] .hello { font-size: 22px; font-weight: 400; letter-spacing: 0; text-transform: none; color: var(--md-on); opacity: .9; text-shadow: none; }
#root[class*="th-material"] .time { background: none !important; -webkit-text-fill-color: var(--md-on); color: var(--md-on); animation: none !important; filter: none; font-weight: 300; letter-spacing: -.02em; }
#root[class*="th-material"] .sec, #root[class*="th-material"] h2, #root[class*="th-material"] h4 { color: var(--md-onv); letter-spacing: .04em; text-shadow: none; text-transform: none; font-weight: 500; }
#root[class*="th-material"] small { color: var(--md-onv); }
#root[class*="th-material"] #dock { background: var(--md-c) !important; border: 0 !important; box-shadow: none !important; border-radius: 28px; }
#root[class*="th-material"] #dock .di { opacity: 1; color: var(--md-onv); font-size: 11px; gap: 4px; }
#root[class*="th-material"] #dock .di ha-icon { width: 56px; height: 30px; border-radius: 16px; background: transparent !important; border: 0 !important; box-shadow: none !important; filter: none !important; color: var(--md-onv); --mdc-icon-size: 22px; transition: background .2s; }
#root[class*="th-material"] #dock .di.on { color: var(--md-on); font-weight: 600; } #root[class*="th-material"] #dock .di ha-icon { color: var(--md-onv) !important; } #root[class*="th-material"] #dock .di.on ha-icon { color: var(--md-onsc) !important; } #root[class*="th-material"] #dock #dlt.lit ha-icon { background: rgba(255,210,75,.26) !important; color: #ffd24b !important; } #root[class*="th-material"] #dock .di.on ha-icon { background: var(--md-sc) !important; color: var(--md-onsc); }
#root[class*="th-material"].tb #dock .di.on::before { display: none; }
#root[class*="th-material"] .tabs button, #root[class*="th-material"] .sg button, #root[class*="th-material"] .thm button, #root[class*="th-material"] .ppl button, #root[class*="th-material"] .mpsr button { background: transparent !important; border: 1px solid var(--md-ol) !important; border-radius: 16px !important; color: var(--md-onv); box-shadow: none !important; }
#root[class*="th-material"] .tabs button.on, #root[class*="th-material"] .sg button.on, #root[class*="th-material"] .thm button.on, #root[class*="th-material"] .ppl button.on, #root[class*="th-material"] .mpsr button.on { background: var(--md-sc) !important; border-color: transparent !important; color: var(--md-onsc) !important; }
#root[class*="th-material"] #sh, #root[class*="th-material"] #rmn, #root[class*="th-material"] #menu, #root[class*="th-material"] #vw, #root[class*="th-material"] .vb { background: var(--md-s) !important; }
#root[class*="th-material"] #sh.gl, #root[class*="th-material"] #rmn.gl { background: var(--md-c) !important; border-radius: 28px 28px 0 0 !important; }
#root[class*="th-material"] #vw .vh { background: var(--md-s) !important; }
#root[class*="th-material"] .barw { background: var(--md-chh); border-radius: 4px; } #root[class*="th-material"] .barw i { border-radius: 4px; }
#root[class*="th-material"] #pulse { background: none !important; } #root[class*="th-material"] #pulse::before, #root[class*="th-material"] #pulse::after { display: none; }
#root[class*="th-material"] #pulse .trk { stroke: var(--md-chh); } #root[class*="th-material"] #pulse svg { filter: none !important; }
#root[class*="th-material"] input[type=range] { accent-color: var(--md-p); }
#root[class*="th-material"] tv-guide { --card-background-color: var(--md-s); --secondary-background-color: var(--md-ch); --primary-color: var(--md-p); }
#root[class*="th-material"].lt #sky::before { animation: none !important; }
#root[class*="th-material"] #pulse .wv, #root[class*="th-material"] #pulse .dots, #root[class*="th-material"] #pulse .core { display: none; }
#root[class*="th-material"] #pulse .arc { filter: none; stroke-width: 9; } #root[class*="th-material"] #pulse .trk { stroke-width: 9; }
#root[class*="th-material"] #pulse .mk { background: var(--md-chh) !important; border: 0 !important; box-shadow: none !important; }
#root[class*="th-material"] #pulse .ctr ha-icon { filter: none; }
#root[class*="th-material"] #pulse .ctr .cc button { background: transparent; border: 1px solid var(--md-ol); color: var(--md-onv); }
#root[class*="th-material"] .rm::before, #root[class*="th-material"] .gl::before { display: none !important; }
#root[class*="th-material"] .chip.hot { outline: 0 !important; border: 0 !important; box-shadow: none !important; }
#root[class*="th-material"] .wfx { opacity: .35; }
#root[class*="th-material"] .rt { background: var(--md-ch) !important; border: 0 !important; border-radius: 22px !important; box-shadow: none !important; }
#root[class*="th-material"] .rt::after, #root[class*="th-material"] .bu .bi::before { display: none !important; }
#root[class*="th-material"] .rt .ri { background: var(--md-sc) !important; color: var(--md-onsc) !important; box-shadow: none !important; border-radius: 50% !important; }
#root[class*="th-material"] .rt small { color: var(--md-onv); } #root[class*="th-material"] .rt .od { background: var(--md-p); box-shadow: none; animation: none; }
#root[class*="th-material"] .bu { color: var(--md-on); }
#root[class*="th-material"] .bu .bi { width: 72px; height: 72px; border-radius: 26px; background: var(--md-sc) !important; border: 0 !important; box-shadow: none !important; }
#root[class*="th-material"] .bu .bi ha-icon { color: var(--md-onsc); } #root[class*="th-material"] .bu .bi i { background: var(--md-p); box-shadow: none; }
#root[class*="th-material"] #rmn h3, #root[class*="th-material"] #menu h3 { color: var(--md-onv); letter-spacing: .02em; text-transform: none; text-shadow: none; }
#root[class*="th-material"] .fu.gl { background: var(--md-ch) !important; }
/* ===== Glass: wszystko w ciemnym szkle (dymione, przezroczyste tafle z rozmyciem, jasne krawedzie i odblask na ciemnym, rozmytym tle) ===== */
#root.th-glass { --tha: #a8d8ff; --thbg: #070d1e; background: #070d1e; }
#root.th-glass #sky { background: radial-gradient(56% 48% at 16% 18%, rgba(60,130,235,.34), transparent 70%), radial-gradient(46% 42% at 86% 22%, rgba(160,96,235,.30), transparent 70%), radial-gradient(52% 48% at 72% 92%, rgba(30,190,176,.26), transparent 70%), radial-gradient(42% 38% at 8% 88%, rgba(230,100,165,.20), transparent 70%), linear-gradient(160deg, #070d1e, #0b0b24 55%, #06161f) !important; }
#root.th-glass .gl, #root.th-glass .lp, #root.th-glass .vc, #root.th-glass .row, #root.th-glass .rm.gl, #root.th-glass .chip.gl, #root.th-glass .wxo { background: linear-gradient(135deg, rgba(88,110,168,.34), rgba(8,14,34,.58)) !important; border: 1px solid rgba(255,255,255,.20) !important; border-radius: 28px !important; -webkit-backdrop-filter: blur(26px) saturate(1.7) !important; backdrop-filter: blur(26px) saturate(1.7) !important; box-shadow: 0 12px 36px rgba(0,0,12,.5), inset 0 1px 0 rgba(255,255,255,.38), inset 0 -1px 0 rgba(255,255,255,.05), inset 1px 0 0 rgba(255,255,255,.08) !important; }
#root.th-glass .row { border-radius: 20px !important; } #root.th-glass .chip.gl { border-radius: 22px !important; }
#root.th-glass .chip.gl:not(.hot), #root.th-glass .rm.gl { --cc: #b9d6ff !important; --rc: #b9d6ff !important; }
#root.th-glass .chip.hot { animation: none !important; background: linear-gradient(135deg, color-mix(in srgb, var(--cc) 34%, rgba(8,14,34,.6)), rgba(8,14,34,.6)) !important; border-color: color-mix(in srgb, var(--cc) 62%, transparent) !important; }
#root.th-glass .chip::after, #root.th-glass .rm::before { display: none !important; }
#root.th-glass .rm .ri, #root.th-glass .chip .ci, #root.th-glass .lp ha-icon { background: linear-gradient(145deg, rgba(255,255,255,.20), rgba(255,255,255,.04)) !important; border: 1px solid rgba(255,255,255,.28) !important; color: #fff !important; box-shadow: inset 0 1px 0 rgba(255,255,255,.45), 0 4px 12px rgba(0,0,12,.4) !important; border-radius: 50% !important; }
#root.th-glass .chip.hot .ci { color: color-mix(in srgb, var(--cc) 40%, #fff) !important; }
#root.th-glass .lp.on, #root.th-glass .row.on { background: linear-gradient(135deg, rgba(120,170,255,.36), rgba(10,20,50,.56)) !important; border-color: rgba(160,205,255,.55) !important; }
#root.th-glass .lp.on ha-icon { background: linear-gradient(145deg, rgba(255,226,140,.8), rgba(255,190,70,.4)) !important; color: #4a3000 !important; }
#root.th-glass .row .sw { background: rgba(255,255,255,.12); border: 1px solid rgba(255,255,255,.3); } #root.th-glass .row.on .sw { background: rgba(130,235,200,.75); }
#root.th-glass .hello { color: rgba(255,255,255,.88); text-shadow: 0 1px 8px rgba(0,0,0,.25); }
#root.th-glass .time { background: linear-gradient(180deg, #ffffff 20%, rgba(214,232,255,.85)) !important; -webkit-background-clip: text !important; background-clip: text !important; animation: none !important; filter: drop-shadow(0 2px 14px rgba(120,170,255,.45)); font-weight: 200; }
#root.th-glass .sec, #root.th-glass h2, #root.th-glass h4 { color: rgba(255,255,255,.82); text-shadow: 0 1px 6px rgba(0,0,0,.25); }
#root.th-glass #dock { background: linear-gradient(145deg, rgba(88,110,168,.34), rgba(8,14,34,.62)) !important; border: 1px solid rgba(255,255,255,.22) !important; -webkit-backdrop-filter: blur(30px) saturate(1.8) !important; backdrop-filter: blur(30px) saturate(1.8) !important; box-shadow: 0 14px 40px rgba(0,0,12,.55), inset 0 1px 0 rgba(255,255,255,.4) !important; }
#root.th-glass #dock .di { opacity: .92; color: #fff; } #root.th-glass #dock .di ha-icon { background: rgba(255,255,255,.07) !important; border: 1px solid rgba(255,255,255,.16) !important; box-shadow: inset 0 1px 0 rgba(255,255,255,.3) !important; filter: none !important; color: #fff !important; }
#root.th-glass #dock .di.on ha-icon { background: linear-gradient(145deg, rgba(150,195,255,.5), rgba(90,140,235,.22)) !important; border-color: rgba(190,220,255,.7) !important; color: #fff !important; } #root.th-glass.tb #dock .di.on::before { display: none; }
#root.th-glass .tabs button, #root.th-glass .sg button, #root.th-glass .thm button, #root.th-glass .ppl button, #root.th-glass .mpsr button { background: rgba(255,255,255,.07) !important; border: 1px solid rgba(255,255,255,.2) !important; border-radius: 16px !important; box-shadow: inset 0 1px 0 rgba(255,255,255,.28) !important; color: #fff; }
#root.th-glass .tabs button.on, #root.th-glass .sg button.on, #root.th-glass .thm button.on, #root.th-glass .ppl button.on, #root.th-glass .mpsr button.on { background: linear-gradient(145deg, rgba(150,195,255,.45), rgba(90,140,235,.2)) !important; border-color: rgba(190,220,255,.65) !important; color: #fff !important; }
#root.th-glass #sh, #root.th-glass #rmn, #root.th-glass #menu, #root.th-glass #vw, #root.th-glass .vb { background: rgba(6,10,26,.58) !important; -webkit-backdrop-filter: blur(34px) saturate(1.7) !important; backdrop-filter: blur(34px) saturate(1.7) !important; }
#root.th-glass .vb { background: transparent !important; -webkit-backdrop-filter: none !important; backdrop-filter: none !important; }
#root.th-glass #sh.gl, #root.th-glass #rmn.gl { background: linear-gradient(160deg, rgba(88,110,168,.36), rgba(8,14,34,.7)) !important; border: 1px solid rgba(255,255,255,.22) !important; box-shadow: inset 0 1px 0 rgba(255,255,255,.4) !important; }
#root.tb.th-glass #vw { background: rgba(5,9,24,.56) !important; }
#root.th-glass #ov .bd { background: rgba(2,4,14,.42); }
#root.th-glass .barw { background: rgba(255,255,255,.12); } #root.th-glass #pulse { background: none !important; } #root.th-glass #pulse .trk { stroke: rgba(255,255,255,.22); }
#root.th-glass #pulse .mk { background: linear-gradient(145deg, rgba(14,28,70,.72), rgba(14,28,70,.42)) !important; border: 1px solid rgba(255,255,255,.55) !important; box-shadow: inset 0 1px 0 rgba(255,255,255,.6), 0 4px 14px rgba(4,10,44,.35) !important; -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); }
#root.th-glass tv-guide { --card-background-color: rgba(6,10,26,.7); --secondary-background-color: rgba(255,255,255,.08); --primary-color: #a8d8ff; }
@keyframes thb { from { transform: scale(1); opacity: .75; } to { transform: scale(1.12); opacity: 1; } }
@keyframes tha { from { transform: translateX(-6%) skewX(-6deg) scaleY(.9); } to { transform: translateX(6%) skewX(6deg) scaleY(1.15); } }
@keyframes thr { from { transform: translateX(-24px); opacity: .6; } to { transform: translateX(24px); opacity: 1; } }
/* ===== Tech 3D (tylko telefon): szklane plyty z grubosci, siatka podlogi w perspektywie, szkieletowe bryly, gleboki zegar, paralaksa zyroskopu ===== */
#root.th-tech3d { --tha: #00e5ff; --thbg: #060c12; --lm: #b6ff3b; --tx: 0; --ty: 0; --sx: -.1; --sy: .9; background: #05090e; }
#root.th-tech3d #sky { background: radial-gradient(620px 380px at 50% -6%, rgba(0,229,255,.22), transparent 70%), radial-gradient(420px 360px at 100% 55%, rgba(182,255,59,.07), transparent 65%), linear-gradient(180deg, #07121b 0%, #050a10 60%, #03060a 100%) !important; }
#root.th-tech3d #sky::before, #root.th-tech3d #sky::after, #root.th-tech3d .rb { display: none !important; }
#s3d { position: absolute; inset: 0; overflow: hidden; pointer-events: none; z-index: 0; perspective: 800px; display: none; } #root.th-tech3d #s3d { display: block; }
#s3d .fl { position: absolute; left: -45%; right: -45%; bottom: -4%; height: 64%; overflow: hidden; transform-origin: 50% 100%; transform: translateX(calc(var(--tx) * -5px)) rotateX(66deg); -webkit-mask-image: linear-gradient(to top, #000 8%, transparent 92%); mask-image: linear-gradient(to top, #000 8%, transparent 92%); opacity: .85; }
#s3d .fl i { position: absolute; left: 0; right: 0; top: -56px; bottom: 0; background-image: linear-gradient(rgba(0,229,255,.55) 1.5px, transparent 1.5px), linear-gradient(90deg, rgba(0,229,255,.42) 1.5px, transparent 1.5px); background-size: 56px 56px; animation: flw 2.6s linear infinite; } @keyframes flw { to { transform: translateY(56px); } }
#s3d .o { position: absolute; transform-style: preserve-3d; transform: translate3d(calc(var(--tx) * var(--k) * -1.8px), calc(var(--ty) * var(--k) * 1.8px), 0); will-change: transform; }
#s3d .cb { width: var(--s); height: var(--s); transform-style: preserve-3d; animation: cbs var(--d) linear infinite; } #s3d .cb i { position: absolute; inset: 0; background: color-mix(in srgb, var(--c1) 7%, transparent); border: 1.5px solid color-mix(in srgb, var(--c1) 85%, #fff 0%); box-shadow: 0 0 14px color-mix(in srgb, var(--c1) 45%, transparent), inset 0 0 14px color-mix(in srgb, var(--c1) 28%, transparent); }
#s3d .cb i:nth-child(1) { transform: translateZ(calc(var(--s) / 2)); } #s3d .cb i:nth-child(2) { transform: rotateY(90deg) translateZ(calc(var(--s) / 2)); } #s3d .cb i:nth-child(3) { transform: rotateY(180deg) translateZ(calc(var(--s) / 2)); } #s3d .cb i:nth-child(4) { transform: rotateY(-90deg) translateZ(calc(var(--s) / 2)); } #s3d .cb i:nth-child(5) { transform: rotateX(90deg) translateZ(calc(var(--s) / 2)); } #s3d .cb i:nth-child(6) { transform: rotateX(-90deg) translateZ(calc(var(--s) / 2)); }
@keyframes cbs { from { transform: rotateX(24deg) rotateY(0deg) rotateZ(8deg); } to { transform: rotateX(384deg) rotateY(360deg) rotateZ(8deg); } }
#s3d .tr { border-radius: 50%; border: 2px solid var(--c1); box-sizing: border-box; box-shadow: 0 0 16px color-mix(in srgb, var(--c1) 55%, transparent), inset 0 0 14px color-mix(in srgb, var(--c1) 30%, transparent); transform: rotateX(var(--ax)) rotateZ(0deg); animation: trs var(--d) linear infinite; position: relative; } #s3d .tr::after { content: ''; position: absolute; top: -5px; left: calc(50% - 4px); width: 8px; height: 8px; background: var(--c1); box-shadow: 0 0 12px var(--c1); } @keyframes trs { to { transform: rotateX(var(--ax)) rotateZ(360deg); } }
#s3d .pt { width: 4px; height: 4px; background: var(--c1); box-shadow: 0 0 9px var(--c1); animation: ptf var(--d) ease-in-out infinite alternate; } @keyframes ptf { from { transform: translateY(-10px); opacity: .35; } to { transform: translateY(12px); opacity: 1; } }
#root.th-tech3d .gl, #root.th-tech3d .lp, #root.th-tech3d .vc, #root.th-tech3d .row, #root.th-tech3d .rm.gl, #root.th-tech3d .chip.gl, #root.th-tech3d .wxo { background: linear-gradient(165deg, rgba(22,40,52,.80), rgba(7,14,20,.88)) !important; border: 1px solid rgba(0,229,255,.26) !important; border-radius: 18px !important; box-shadow: inset 0 1px 0 rgba(255,255,255,.28), inset 0 0 22px rgba(0,229,255,.06), 0 1px 0 rgba(0,229,255,.38), 0 2px 0 #06232d, 0 3px 0 #051b24, 0 4px 0 #04141b, 0 18px 26px rgba(0,0,0,.66) !important; -webkit-backdrop-filter: none !important; backdrop-filter: none !important; transform: perspective(800px) rotateX(calc(var(--ty) * .7deg)) rotateY(calc(var(--tx) * .7deg)) !important; contain: none !important; transition: transform .12s ease-out, box-shadow .12s; }
#root.th-tech3d .chip.gl, #root.th-tech3d .rm.gl { border-left: 3px solid var(--cc, var(--rc, #00e5ff)) !important; }
#root.th-tech3d .chip.gl { translate: calc(var(--tx) * .5px) 0; } #root.th-tech3d .rm.gl { translate: calc(var(--tx) * -.4px) 0; } #root.th-tech3d .lp { translate: calc(var(--tx) * .3px) 0; } #root.th-tech3d #hero { translate: calc(var(--tx) * 1px) calc(var(--ty) * -.6px); } #root.th-tech3d #pulse { translate: calc(var(--tx) * -.9px) calc(var(--ty) * .7px); }
#root.th-tech3d .row:active, #root.th-tech3d .lp:active, #root.th-tech3d .chip:active, #root.th-tech3d .rm:active, #root.th-tech3d .wxo:active { transform: perspective(800px) translateY(4px) !important; box-shadow: inset 0 1px 0 rgba(255,255,255,.22), 0 1px 0 rgba(0,229,255,.3), 0 6px 10px rgba(0,0,0,.6) !important; }
#root.th-tech3d .chip.gl::after, #root.th-tech3d .rm.gl::after { display: block !important; content: ''; position: absolute; inset: 0; border-radius: inherit; pointer-events: none; animation: none; transform: none; background: linear-gradient(115deg, transparent calc(32% + var(--tx) * 3%), rgba(0,229,255,.20) calc(46% + var(--tx) * 3%), transparent calc(60% + var(--tx) * 3%)); }
#root.th-tech3d .rm .ri, #root.th-tech3d .chip .ci, #root.th-tech3d .lp ha-icon { background: linear-gradient(160deg, color-mix(in srgb, var(--cc, var(--rc, #00e5ff)) 38%, #06121a), #06121a) !important; color: var(--cc, var(--rc, #00e5ff)) !important; border-radius: 0 !important; clip-path: polygon(50% 0, 94% 25%, 94% 75%, 50% 100%, 6% 75%, 6% 25%); box-shadow: none !important; }
#root.th-tech3d .rm .ri ha-icon, #root.th-tech3d .chip .ci ha-icon { color: var(--cc, var(--rc, #00e5ff)) !important; filter: none !important; position: relative; z-index: 2; } #root.th-tech3d .rm .ri, #root.th-tech3d .chip .ci { position: relative; z-index: 2; }
#root.th-tech3d .lp.on { background: linear-gradient(160deg, #c8ff5a, #7fd61a) !important; border-color: #d6ff7a !important; box-shadow: 0 0 22px rgba(182,255,59,.5), 0 1px 0 #d6ff7a, 0 3px 0 #3d6a0a, 0 4px 0 #2b4d06, 0 16px 22px rgba(0,0,0,.6) !important; } #root.th-tech3d .lp.on b, #root.th-tech3d .lp.on small { color: #0a1a00 !important; } #root.th-tech3d .lp.on ha-icon { background: #0a1a00 !important; color: #c8ff5a !important; }
#root.th-tech3d .time { background: none !important; -webkit-background-clip: border-box !important; background-clip: border-box !important; -webkit-text-fill-color: #eaffff; color: #eaffff; animation: none !important; font-weight: 200; letter-spacing: .02em; filter: none;
  text-shadow: calc(var(--sx) * 1.5px) calc(var(--sy) * 1.5px) 0 rgba(0,229,255,.58), calc(var(--sx) * 3px) calc(var(--sy) * 3px) 0 rgba(0,229,255,.44), calc(var(--sx) * 4.5px) calc(var(--sy) * 4.5px) 0 rgba(0,229,255,.32), calc(var(--sx) * 6px) calc(var(--sy) * 6px) 0 rgba(0,229,255,.22), calc(var(--sx) * 7.5px) calc(var(--sy) * 7.5px) 0 rgba(0,229,255,.14), calc(var(--sx) * 9px) calc(var(--sy) * 9px) 0 rgba(0,229,255,.08), 0 0 24px rgba(0,229,255,.45); }
#root.th-tech3d .hello { font-family: ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace; color: var(--lm); letter-spacing: .22em; text-shadow: 0 0 10px rgba(182,255,59,.5); }
#root.th-tech3d .sec, #root.th-tech3d h2, #root.th-tech3d h4 { font-family: ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace; color: #7fefff; letter-spacing: .18em; font-weight: 600; text-shadow: 0 0 10px rgba(0,229,255,.45); } #root.th-tech3d .sec::before { content: '// '; color: var(--lm); }
#root.th-tech3d #dock { background: linear-gradient(165deg, rgba(20,36,48,.92), rgba(6,12,18,.96)) !important; border: 1px solid rgba(0,229,255,.32) !important; box-shadow: inset 0 1px 0 rgba(255,255,255,.25), 0 1px 0 rgba(0,229,255,.4), 0 3px 0 #051a22, 0 4px 0 #04131a, 0 18px 24px rgba(0,0,0,.68) !important; -webkit-backdrop-filter: none !important; backdrop-filter: none !important; }
#root.th-tech3d #dock .di { opacity: .85; } #root.th-tech3d #dock .di.on { color: var(--tha); opacity: 1; }
#root.th-tech3d #dock .di.on ha-icon { color: #06121a; background: linear-gradient(160deg, #00e5ff, #00a8c8) !important; clip-path: polygon(50% 0, 94% 25%, 94% 75%, 50% 100%, 6% 75%, 6% 25%); padding: 7px; transform: translateY(-4px); box-shadow: none !important; }
#root.th-tech3d #pulse { background: radial-gradient(closest-side, rgba(0,18,26,.6) 62%, transparent 100%); overflow: visible; } #root.th-tech3d #pulse::before, #root.th-tech3d #pulse::after { display: none; }
#root.th-tech3d #pulse svg { opacity: 0; } #root.th-tech3d #pulse .dots, #root.th-tech3d #pulse .core { display: none; } #root.th-tech3d #pulse .ctr { transform: translateY(-30%); }
#root.th-tech3d .tabs button.on, #root.th-tech3d .thm button.on { background: rgba(0,229,255,.22) !important; border-color: #00e5ff !important; color: #eaffff; box-shadow: 0 0 12px rgba(0,229,255,.35); }
/* Tech 3D: ikony i napisy wynurzaja sie z plyty (glebia + paralaksa), radar pod pierscieniem, fala energii od dotyku */
#root.th-tech3d .chip.gl, #root.th-tech3d .rm.gl, #root.th-tech3d .lp { overflow: visible !important; transform-style: preserve-3d; }
#root.th-tech3d .chip.gl > *, #root.th-tech3d .rm.gl > *, #root.th-tech3d .rm .rh { transform-style: preserve-3d; }
#root.th-tech3d .rm .ri, #root.th-tech3d .chip .ci, #root.th-tech3d .lp ha-icon { transform: translateZ(32px); translate: calc(var(--tx) * .9px) calc(var(--ty) * -.9px); }
#root.th-tech3d .rm .rn, #root.th-tech3d .chip b { transform: translateZ(16px); translate: calc(var(--tx) * .5px) calc(var(--ty) * -.4px); }
#root.th-tech3d .rm .rv { transform: translateZ(24px); translate: calc(var(--tx) * 1.1px) calc(var(--ty) * -.9px); text-shadow: 0 0 14px rgba(0,229,255,.4), 0 6px 6px rgba(0,0,0,.45); }
#root.th-tech3d .lp b { transform: translateZ(14px); }
#root.th-tech3d #pulse::after { display: block; content: ''; position: absolute; left: 50%; top: 49%; width: 92%; aspect-ratio: 1; margin: -46% 0 0 -46%; border-radius: 50%; pointer-events: none; z-index: -1; background: conic-gradient(from 0deg, rgba(0,229,255,0) 0deg, rgba(0,229,255,0) 250deg, rgba(0,229,255,.22) 330deg, rgba(182,255,59,.55) 360deg), repeating-radial-gradient(circle, transparent 0 22px, rgba(0,229,255,.14) 22px 23px); -webkit-mask-image: radial-gradient(circle, #000 0 70%, transparent 72%); mask-image: radial-gradient(circle, #000 0 70%, transparent 72%); transform: rotateX(64deg) rotateZ(0deg); animation: rdr 5s linear infinite; } @keyframes rdr { to { transform: rotateX(64deg) rotateZ(360deg); } }
.rpw { position: absolute; inset: 0; border-radius: inherit; overflow: hidden; pointer-events: none; z-index: 5; } .rpw b { position: absolute; width: 20px; height: 20px; margin: -10px 0 0 -10px; border-radius: 50%; border: 2px solid #00e5ff; box-shadow: 0 0 14px #00e5ff, inset 0 0 10px #00e5ff; animation: rpl .65s ease-out forwards; } @keyframes rpl { to { transform: scale(16); opacity: 0; border-width: .4px; } }
/* ===== Strumienie (Pulse): ciemny, cieply motyw ze wstega cienkich nitek wokol Pulsu domu ===== */
#root.th-ribbon { --tha: #f0b35a; --thbg: #0b0907; background: #080706; }
#root.th-ribbon #sky { background: radial-gradient(540px 440px at 106% 80%, rgba(214,135,30,.40), transparent 66%), radial-gradient(480px 400px at -12% 16%, rgba(30,160,150,.20), transparent 62%), linear-gradient(180deg, #0b0a08 0%, #070605 100%) !important; }
#root.th-ribbon #sky::before, #root.th-ribbon #sky::after, #root.th-ribbon .rb { display: none !important; }
#root.th-ribbon .gl, #root.th-ribbon .lp, #root.th-ribbon .vc, #root.th-ribbon .row, #root.th-ribbon .rm.gl, #root.th-ribbon .chip.gl { background: linear-gradient(160deg, rgba(40,31,20,.66), rgba(14,12,10,.80)) !important; border: 1px solid rgba(240,179,90,.20) !important; border-radius: 22px !important; box-shadow: inset 0 1px 0 rgba(255,235,200,.10), 0 10px 26px rgba(0,0,0,.45) !important; }
#root.th-ribbon .chip.gl:not(.hot), #root.th-ribbon .rm.gl { --cc: #f0b35a !important; --rc: #f0b35a !important; }
#root.th-ribbon .lp.on { background: linear-gradient(160deg, rgba(240,179,90,.40), rgba(40,26,10,.80)) !important; border-color: rgba(240,179,90,.65) !important; }
#root.th-ribbon .hello { font-family: Georgia, 'Times New Roman', serif; font-size: 30px; font-weight: 700; letter-spacing: 0; text-transform: none; opacity: 1; background: linear-gradient(90deg, #f8dca0, #e29a2e); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }
#root.th-ribbon .sec, #root.th-ribbon h2, #root.th-ribbon h4 { color: #c9b79a; letter-spacing: .16em; text-shadow: none; }
#root.th-ribbon #dock { background: linear-gradient(160deg, rgba(36,28,18,.9), rgba(12,10,8,.94)) !important; border: 1px solid rgba(240,179,90,.22); }
#root.th-ribbon #dock .di.on { color: #f0b35a; } #root.th-ribbon #dock .di.on ha-icon { filter: drop-shadow(0 0 7px rgba(240,179,90,.7)); }
#root.th-ribbon #pulse { background: radial-gradient(closest-side, rgba(0,0,0,.72) 58%, transparent 100%); overflow: visible; } #root.th-ribbon #pulse::before, #root.th-ribbon #pulse::after { display: none; }
#root.th-ribbon #pulse svg { opacity: 0; } #root.th-ribbon #pulse .dots, #root.th-ribbon #pulse .core { display: none; } #root.th-ribbon #pulse .ctr { z-index: 2; } #root.th-ribbon #pulse .mk { z-index: 3; }
#root.th-ribbon .chip .ci, #root.th-ribbon .rm .ri { position: relative; z-index: 2; } #root.th-ribbon .chip .ci ha-icon, #root.th-ribbon .rm .ri ha-icon { position: relative; z-index: 2; color: #f0b35a; }
#rbc { position: absolute; left: -10%; top: -10%; width: 120%; height: 120%; pointer-events: none; z-index: 0; }
/* wstega w motywie standardowym (klasa rbs) */
#root.rbs #pulse { background: radial-gradient(closest-side, rgba(4,9,22,.5) 56%, transparent 100%); overflow: visible; } #root.rbs #pulse::before, #root.rbs #pulse::after { display: none !important; }
#root.rbs #pulse svg { opacity: 0 !important; } #root.rbs #pulse .dots, #root.rbs #pulse .core { display: none !important; } #root.rbs #pulse .ctr { z-index: 2; transform: none !important; } #root.rbs #pulse .mk { z-index: 3; }
/* srodek Pulsu: kategorie z licznikami */
#pulse .ctr .cc { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; margin-top: 8px; max-width: 210px; } #pulse .ctr .cc button { padding: 4px 11px; border-radius: 99px; background: rgba(255,255,255,.09); border: 1px solid rgba(255,255,255,.16); font-size: 12.5px; color: inherit; font-family: inherit; line-height: 1.2; } #pulse .ctr .cc b { font-size: inherit; font-weight: 700; margin: 0; } #pulse .ctr .cc span { font-size: 12px; opacity: .7; align-self: center; }
#pulse .ctr .cc .s1 { border-color: rgba(255,194,75,.65); color: #ffd890; } #pulse .ctr .cc .s2 { border-color: rgba(255,93,115,.75); color: #ffa3b0; }
#root #pulse .ctr .cc button b { font-size: inherit; font-weight: 700; margin: 0; }
#root.tb #pulse .ctr .cc { max-width: 280px; gap: 8px; } #root.tb #pulse .ctr .cc button { font-size: 15px; padding: 5px 14px; }
/* zwijane kafelki widoku Aurora Guard */
.gacc { padding: 0 !important; } .gah { display: flex; align-items: center; justify-content: space-between; gap: 10px; width: 100%; text-align: left; padding: 14px 16px; background: none; color: inherit; font: inherit; } .gah small { display: block; opacity: .72; font-size: 12px; margin-top: 3px; } .gah ha-icon { flex: none; opacity: .8; } .gab { padding: 0 16px 14px; } .gab .tc { flex: none; width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; background: rgba(255,255,255,.1); border: 1px solid rgba(255,255,255,.14); color: inherit; padding: 0; }
/* kod do widoku Aurora Guard */
.pind { text-align: center; font-size: 30px; letter-spacing: .4em; margin: 14px 0; } .pind.bad { animation: pshk .35s; color: #ff8a9a; } @keyframes pshk { 25% { transform: translateX(-8px); } 75% { transform: translateX(8px); } }
.pk { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; max-width: 300px; margin: 0 auto; } .pk button { display: grid; place-items: center; padding: 0; height: 58px; border-radius: 16px; background: rgba(255,255,255,.1); border: 1px solid rgba(255,255,255,.16); font-size: 22px; color: inherit; } .pk button:active { background: rgba(255,255,255,.22); }
/* Program TV (karta tv-guide korzysta ze zmiennych motywu HA): kolory tla i akcentow z aktualnego motywu Pulse */
#root.thx tv-guide { --card-background-color: color-mix(in srgb, var(--thbg) 94%, #000); --secondary-background-color: color-mix(in srgb, var(--tha) 14%, var(--thbg)); --primary-color: var(--tha); --divider-color: color-mix(in srgb, var(--tha) 28%, transparent); --primary-text-color: #eaf1ff; --secondary-text-color: color-mix(in srgb, var(--tha) 40%, #cbd5e1); --tvg-tile-dark: color-mix(in srgb, var(--tha) 16%, var(--thbg)); --tvg-tile-light: color-mix(in srgb, var(--tha) 16%, var(--thbg)); }
#root.mx tv-guide { --card-background-color: #000d05; --secondary-background-color: #03210f; --primary-color: #00ff6a; --divider-color: rgba(0,255,106,.30); --primary-text-color: #b6ffcf; --secondary-text-color: rgba(182,255,207,.72); --tvg-tile-dark: #052a14; --tvg-tile-light: #052a14; }
#root.jv tv-guide { --card-background-color: #020e18; --secondary-background-color: #06202f; --primary-color: #00e5ff; --divider-color: rgba(0,229,255,.30); --primary-text-color: #d8f7ff; --secondary-text-color: rgba(160,225,240,.75); --tvg-tile-dark: #07263a; --tvg-tile-light: #07263a; }
#root.gt tv-guide { --card-background-color: #14062a; --secondary-background-color: #2a0a46; --primary-color: #ff3d9a; --divider-color: rgba(255,140,200,.35); --primary-text-color: #ffe9f5; --secondary-text-color: rgba(255,200,230,.75); --tvg-tile-dark: #34104f; --tvg-tile-light: #34104f; }
#root.xm tv-guide { --card-background-color: #1a0b10; --secondary-background-color: #2e121b; --primary-color: #ff6b7a; --divider-color: rgba(255,107,122,.30); --primary-text-color: #fff0f2; --secondary-text-color: rgba(255,210,216,.75); --tvg-tile-dark: #3a1620; --tvg-tile-light: #3a1620; }
/* wiadomosc na panel */
.chq button.on { background: rgba(103,232,249,.25); border-color: rgba(103,232,249,.7); }
.ef textarea { width: 100%; box-sizing: border-box; margin-top: 4px; background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.18); border-radius: 12px; padding: 10px 12px; color: inherit; font: inherit; resize: none; } .mcnt { text-align: right; font-size: 11px; opacity: .55; margin-top: 2px; }
.chq { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; } .chq button { padding: 7px 12px; border-radius: 99px; background: rgba(255,255,255,.09); border: 1px solid rgba(255,255,255,.14); font-size: 13px; }
/* ===== uklad tabletowy (>= 900 px szerokosci): dok z lewej, trzy kolumny, panele boczne ===== */
#root.tb #dock { left: 14px; right: auto; top: 14px; bottom: 14px; width: 76px; height: auto; flex-direction: column; padding: 14px 0; border-radius: 38px; justify-content: space-between; }
#root.tb #dock .di { flex: none; height: 74px; width: 100%; font-size: 10.5px; }
#root.tb #orbw { flex: none; height: auto; margin: 4px 0; }
#root.tb #scroll { left: 104px; padding: 20px 24px 20px 8px; display: grid; grid-template-columns: 310px minmax(0, 1fr) 340px; grid-template-rows: auto minmax(0, 1fr) auto auto auto auto auto; column-gap: 20px; overflow: hidden; scroll-behavior: auto; }

#root.tb #wxt .wxo { min-width: 0; width: 100%; margin: 0; }
#root.tb #scroll > .sec { padding: 0; margin: 14px 0 8px; }


#root.tb .chip { max-width: none; width: 100%; flex: none; }
#root.tb .chip b, #root.tb .chip small { max-width: 200px; }
#root.tb #pulse { grid-column: 2; grid-row: 2; width: min(450px, 100%); height: auto; aspect-ratio: 1; align-self: center; justify-self: center; margin: 0; }
#root.tb #pulse .ctr b { font-size: 30px; } #root.tb #pulse .ctr small { font-size: 14px; } #root.tb #pulse .ctr ha-icon { --mdc-icon-size: 48px; } #root.tb #pulse .mk { width: 36px; height: 36px; margin: -18px 0 0 -18px; } #root.tb #pulse .mk ha-icon { --mdc-icon-size: 20px; }
#plg { display: none; } #root.tb #plg { display: none; grid-column: 2; grid-row: 5; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-top: 8px; }
#plg button { padding: 10px 12px; border-radius: 18px; text-align: left; background: rgba(255,255,255,.07); border: 1px solid rgba(255,255,255,.1); min-width: 0; } #plg button.warn { border-color: color-mix(in srgb, #ffc24b 70%, transparent); background: color-mix(in srgb, #ffc24b 12%, transparent); }
#plg b { display: flex; align-items: center; gap: 6px; font-size: 12px; opacity: .85; font-weight: 600; } #plg ha-icon { --mdc-icon-size: 16px; } #plg small { display: block; font-size: 13px; margin-top: 3px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
#root.tb #secq { grid-column: 2; grid-row: 6; padding: 0; margin: 10px 0 6px; } #root.tb #secl { grid-column: 2; grid-row: 3; padding: 0; margin: 6px 0 6px; } #root.tb .lts { grid-column: 2; grid-row: 4; padding: 0; max-height: 170px; overflow-y: auto; scrollbar-width: none; }
#root.tb .qa { grid-column: 2; grid-row: 7; grid-template-columns: repeat(4, 1fr); padding: 0; gap: 10px; } #root.tb .qa button { padding: 12px 6px; gap: 6px; flex-direction: column; text-align: center; justify-content: center; } #root.tb .qb b { font-size: 13.5px; white-space: nowrap; } #root.tb .qa small { font-size: 11px; }
#root.tb #secr { grid-column: 3; grid-row: 1; align-self: start; margin-top: 4px; }
#root.tb .rooms { grid-column: 3; grid-row: 1 / span 7; flex-direction: column; overflow-x: hidden; overflow-y: auto; padding: 34px 2px 4px 0; scroll-snap-type: none; min-height: 0; gap: 10px; }
#root.tb .rm { width: 100%; max-width: none; padding: 11px 13px; scroll-snap-align: none; }
#root.tb .rm .rv { margin: 6px 0 7px; } #root.tb .rm .rv b { font-size: 28px; }
#root.tb #vw { left: 0; right: 0; top: 0; bottom: 0; width: auto; border-radius: 0; border: 0; box-shadow: none; background: linear-gradient(180deg, #0a1020, #060a14); }
#root.tb.vside #vw { left: auto; width: min(640px, 58vw); right: 0; top: 0; bottom: 0; border-radius: 34px 0 0 34px; border-left: 1px solid rgba(255,255,255,.14); box-shadow: -30px 0 80px rgba(0,0,0,.45); background: linear-gradient(160deg, rgba(14,20,38,.9), rgba(5,9,18,.94)); }
#root.tb.vside #vw .vh, #root.tb.vside #vw .vb { width: auto; max-width: none; margin-left: 0; margin-right: 0; }
#root.tb #vw .vh, #root.tb #vw .vb { width: 100%; max-width: min(920px, calc(100% - 220px)); margin-left: auto; margin-right: auto; box-sizing: border-box; }   /* tablet: okno na caly ekran, tresc na srodku, dock (z-index 20) na wierzchu */
#root.tb .vh { padding: 20px 22px 10px; } #root.tb .vb { padding: 4px 22px 28px; }
#root.tb #sh { left: auto; right: 0; top: 0; bottom: 0; width: min(560px, 54vw); max-height: none; border-radius: 34px 0 0 34px; padding: 14px 24px 28px; }
#root.tb #rmn { left: 104px; right: auto; width: 380px; bottom: 20px; max-height: 80%; }
#root.tb #menu { left: auto; top: 0; bottom: 0; right: 0; width: min(640px, 58vw); padding: 26px 24px 28px; border-radius: 34px 0 0 34px; background: linear-gradient(160deg, rgba(18,26,48,.97), rgba(7,11,22,.98)); border: 1px solid rgba(255,255,255,.12); box-shadow: 0 12px 50px rgba(0,0,0,.5); }
#root.tb #toast { bottom: 28px; }
/* skala interfejsu (Ustawienia -> Wyglad): zoom mnozony przez --zf; okno nadal wypelnione */
#root.tb { zoom: var(--zf, 1); }
#root.tb.zs #pulse { width: min(700px, 100%) !important; } #root.tb.zs .time { font-size: 84px; }
/* kafelki pokoi po 2 w rzedzie (tablet) */
#root.tb.rm2 #scroll { grid-template-columns: 310px minmax(0, 1fr) 470px !important; } #root.cl.tb.nat.rm2 #scroll { grid-template-columns: 310px minmax(0, 1fr) 470px !important; }
#root.tb.rm2 .rooms, #root.cl.tb.nat.rm2 #b-rooms .rooms { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); grid-auto-rows: 136px; align-content: start; gap: 10px; flex-direction: row; }
#root.tb.rm2 .rooms .rm, #root.cl.tb.nat.rm2 #b-rooms .rooms .rm { width: auto; max-width: none; min-width: 0; flex: none; }
#root.tb.rm2 .rm .art { width: 92px; height: 92px; } #root.tb.rm2 .rm .rn { font-size: 15px; }
@media (min-width: 1500px) and (min-height: 760px) { #root.tb.rm2 #scroll, #root.cl.tb.nat.rm2 #scroll { grid-template-columns: 340px minmax(0, 1fr) 500px !important; } }
/* ===== uklad "Kafelki" (bento), tablet ===== */
#bento, #bnav { display: none; }
#root.bn #scroll, #root.bn #dock, #root.bn #qa, #root.bn.cl.tb #scroll { display: none !important; }
#root.bn #bento { display: flex; flex-direction: column; position: absolute; left: var(--dkx, 0px); right: var(--dkx, 0px); top: 0; bottom: 0; padding: 24px 44px 122px; gap: 14px; overflow: hidden; z-index: 2; }
#root.bn #bnav { display: flex; position: absolute; left: 50%; bottom: 16px; transform: translateX(-50%); z-index: 20; gap: 6px; padding: 9px 12px; border-radius: 30px; background: linear-gradient(160deg, rgba(20,28,48,.88), rgba(10,14,28,.9)); border: 1px solid rgba(255,255,255,.1); box-shadow: 0 14px 40px rgba(0,0,0,.4); -webkit-backdrop-filter: blur(16px); backdrop-filter: blur(16px); max-width: calc(100% - 40px); }
#bnav .bi { display: flex; align-items: center; gap: 10px; padding: 16px 20px; border-radius: 22px; border: 0; background: transparent; color: inherit; font: inherit; font-size: 14px; letter-spacing: .14em; opacity: .72; cursor: pointer; white-space: nowrap; } #bnav .bi ha-icon { --mdc-icon-size: 25px; } #bnav .bi.on { opacity: 1; background: rgba(255,255,255,.1); color: var(--a); } #bnav.cp .bi:not(.on) span { display: none; } #bnav.cp .bi:not(.on) { padding: 16px 15px; }
#bnav .bi.bo { padding: 16px 15px; opacity: 1; color: var(--a); }
#root.bn.tb.bn #vw { background: linear-gradient(180deg, rgba(6,10,24,.28), rgba(6,10,24,.5)) !important; -webkit-backdrop-filter: blur(6px) !important; backdrop-filter: blur(6px) !important; }   /* tlo okna = tlo ekranu glownego (niebo / motyw) */
#root.bn.vwo #bento { opacity: 0; pointer-events: none; transition: opacity .2s; }
#root.bn #bento { transition: opacity .25s; }
/*<STUDIO>*/
/* ===== Aurora Studio: jasny / ciemny styl dashboardu (karty, boczny pasek, prawa kolumna) ===== */
#root.sto { --s-bg: linear-gradient(135deg, #d9e8f4 0%, #eef2f7 45%, #f3ede6 100%); --s-card: #ffffff; --s-ink: #101d2b; --s-mut: #6b7686; --s-grn: #0f2e4d; --s-grn2: #1f63a3; --s-mint: #7cc6f2; --s-mint2: #d4ebfa; --s-or: #f6a56f; --s-orl: #fbd9c4; --s-bd: rgba(16,29,43,.06); --s-sh: 0 10px 30px rgba(16,29,43,.07); --s-soft: #f1f4f8; --s-on: #2f8fdc; }
#root.sto.sto-d { --s-bg: linear-gradient(135deg, #0a111a 0%, #0d141d 50%, #15120f 100%); --s-card: #141d28; --s-ink: #e6edf5; --s-mut: #8d9bad; --s-grn: #0d2340; --s-grn2: #2c6db0; --s-mint: #6cc0f0; --s-mint2: #1a3550; --s-or: #f0a06a; --s-orl: #4a3326; --s-bd: rgba(255,255,255,.06); --s-sh: 0 10px 30px rgba(0,0,0,.35); --s-soft: #1b2533; --s-on: #5ab4f0; }
#root.sto { background: var(--s-bg) !important; color: var(--s-ink); }
#root.sto #bg, #root.sto .sky, #root.sto #sky, #root.sto .aur, #root.sto #fx { display: none !important; }
#root.sto #bento { left: 0 !important; right: 0 !important; padding: 20px 20px 20px 100px !important; display: block !important; overflow: auto !important; background: var(--s-bg); font-family: Inter, Roboto, system-ui, sans-serif; letter-spacing: 0; }
#root.sto .so { display: grid; grid-template-columns: minmax(0, 1fr) minmax(300px, 380px); gap: 18px; height: 100%; min-height: 0; }
#root.sto .so-main { display: flex; flex-direction: column; gap: 18px; min-width: 0; min-height: 0; overflow: auto; scrollbar-width: none; } #root.sto .so-main::-webkit-scrollbar { display: none; }
#root.sto .so-r2 { display: grid; grid-template-columns: 1.25fr 1fr .8fr; gap: 18px; } #root.sto .so-r3 { display: grid; grid-template-columns: 1.1fr 1fr; gap: 18px; flex: 1 0 auto; min-height: 280px; } #root.sto .so-r2, #root.sto .so-ban { flex: none; } #root.sto .so-col { display: flex; flex-direction: column; gap: 18px; }
#root.sto .so-k { background: var(--s-card); border-radius: 26px; padding: 20px 22px; box-shadow: var(--s-sh); border: 1px solid var(--s-bd); position: relative; overflow: hidden; cursor: pointer; min-width: 0; }
#root.sto .so-h { display: flex; align-items: center; gap: 8px; margin-bottom: 12px; } #root.sto .so-h b { font-size: 19px; font-weight: 600; } #root.sto .so-h ha-icon { margin-left: auto; --mdc-icon-size: 20px; color: var(--s-mut); } #root.sto .so-h .so-mut { margin-left: auto; }
#root.sto .so-cnt { background: var(--s-mint2); color: var(--s-grn2); border-radius: 10px; padding: 1px 8px; font-size: 12px; font-weight: 600; } #root.sto.sto-d .so-cnt { color: var(--s-mint); }
#root.sto .so-mut { color: var(--s-mut); font-size: 12px; }
#root.sto .so-big { font-size: 46px; font-weight: 300; line-height: 1.05; letter-spacing: -.02em; } #root.sto .so-big em { font-style: normal; font-size: 22px; color: var(--s-mut); } #root.sto .so-dim { color: var(--s-mut); }
/* baner */
#root.sto .so-ban { background: var(--s-grn); color: #f2f7fc; display: grid; grid-template-columns: minmax(0, 1fr) auto auto auto; align-items: center; gap: 26px; padding: 22px 26px; cursor: default; border: 0; }
#root.sto .so-ban h1 { margin: 0 0 6px; font-size: 30px; font-weight: 500; letter-spacing: -.01em; } #root.sto .so-ban h1 em { font-family: Georgia, 'Times New Roman', serif; font-style: italic; color: #f2c9a4; font-weight: 400; }
#root.sto .so-ban p { margin: 0; opacity: .75; font-size: 13px; }
#root.sto .so-cta { display: inline-flex; align-items: center; gap: 8px; background: var(--s-or); color: #2b1606; border: 0; border-radius: 22px; padding: 10px 18px; margin-top: 12px; font: inherit; font-weight: 600; font-size: 14px; cursor: pointer; } #root.sto .so-cta ha-icon { --mdc-icon-size: 18px; }
#root.sto .so-bp { display: flex; flex-direction: column; align-items: flex-end; gap: 8px; } #root.sto .so-avs { display: flex; } #root.sto .so-avs .so-av { margin-left: -10px; border: 2px solid var(--s-grn); }
#root.sto .so-av { position: relative; width: 40px; height: 40px; border-radius: 50%; overflow: visible; display: grid; place-items: center; background: #2c6a59; color: #fff; flex: none; } #root.sto .so-av img { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; } #root.sto .so-av b { font-weight: 600; font-size: 15px; line-height: 1; } #root.sto .so-av.big b { font-size: 22px; }
#root.sto .so-av i { position: absolute; right: 0; bottom: 0; width: 10px; height: 10px; border-radius: 50%; background: #9aa5a0; border: 2px solid var(--s-card); } #root.sto .so-av.on i { background: #2fbf7e; } #root.sto .so-avs .so-av i { display: none; } #root.sto .so-av.more { background: #1f5446; font-size: 12px; }
#root.sto .so-online { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; background: rgba(255,255,255,.08); border-radius: 14px; padding: 5px 12px; } #root.sto .so-online i { width: 7px; height: 7px; border-radius: 50%; background: var(--s-or); }
#root.sto .so-thm { width: 34px; height: 34px; border-radius: 50%; border: 1px solid rgba(255,255,255,.18); background: transparent; color: #f2faf6; display: grid; place-items: center; cursor: pointer; } #root.sto .so-thm ha-icon { --mdc-icon-size: 18px; }
/* domownicy */
#root.sto .so-pg { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px 8px; } #root.sto .so-pg > div { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 4px; min-width: 0; }
#root.sto .so-av.big { width: 58px; height: 58px; background: var(--s-soft); color: var(--s-ink); font-size: 20px; } #root.sto .so-av.big.on { box-shadow: 0 0 0 2px var(--s-card), 0 0 0 4px var(--s-or); }
#root.sto .so-pg small { font-size: 13px; font-weight: 500; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } #root.sto .so-pg em { font-style: normal; font-size: 11px; color: var(--s-mut); }
/* energia - paski */
#root.sto .so-bars { display: flex; gap: 6px; margin-top: 18px; } #root.sto .so-bars > div { display: flex; flex-direction: column; gap: 5px; min-width: 0; } #root.sto .so-bars small { font-size: 11px; color: var(--s-mut); white-space: nowrap; }
#root.sto .so-bars i { height: 10px; border-radius: 6px; background: var(--s-grn2); } #root.sto .so-bars i.m { background: var(--s-mint); } #root.sto .so-bars i.o { background: var(--s-or); } #root.sto .so-bars em { font-style: normal; font-size: 11px; color: var(--s-mut); }
/* klimat - pigulki */
#root.sto .so-pills { display: flex; align-items: flex-end; gap: 8px; height: 150px; } #root.sto .so-pills > div { flex: 1; height: 100%; display: flex; flex-direction: column; justify-content: flex-end; align-items: center; gap: 6px; min-width: 0; }
#root.sto .so-pills span { width: 100%; max-width: 38px; border-radius: 20px; background: var(--s-orl); display: flex; align-items: flex-end; justify-content: center; padding-bottom: 8px; } #root.sto .so-pills span.hi { background: linear-gradient(180deg, var(--s-mint), var(--s-grn2)); color: #fff; }
#root.sto .so-pills span b { font-size: 10px; font-weight: 600; writing-mode: vertical-rl; transform: rotate(180deg); } #root.sto .so-pills small { font-size: 10px; color: var(--s-mut); }
/* szkola / statystyki */
#root.sto .so-seg { margin-left: auto; background: var(--s-soft); border-radius: 14px; padding: 3px; display: flex; } #root.sto .so-seg i { font-style: normal; font-size: 12px; padding: 4px 12px; border-radius: 11px; } #root.sto .so-seg i.on { background: var(--s-grn); color: #fff; }
#root.sto .so-nums { display: flex; align-items: baseline; gap: 6px 16px; flex-wrap: wrap; } #root.sto .so-new { color: var(--s-or); }
#root.sto .so-ticks { display: grid; grid-template-columns: repeat(28, 1fr); gap: 3px; margin: 14px 0 16px; } #root.sto .so-ticks i { height: 18px; border-radius: 3px; background: var(--s-soft); } #root.sto .so-ticks i.on { background: var(--s-grn2); }
#root.sto .so-two { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; } #root.sto .so-two > div { background: var(--s-soft); border-radius: 20px; padding: 18px; display: flex; flex-direction: column; align-items: center; gap: 4px; } #root.sto .so-two ha-icon { --mdc-icon-size: 30px; color: var(--s-grn2); } #root.sto.sto-d .so-two ha-icon { color: var(--s-mint); } #root.sto .so-two b { font-size: 26px; font-weight: 400; } #root.sto .so-two small { font-size: 12px; color: var(--s-mut); }
/* ciemna karta z pigulka */
#root.sto .so-dk { background: var(--s-grn); padding: 16px; border: 0; } #root.sto .so-pill { display: flex; align-items: center; gap: 12px; background: var(--s-card); color: var(--s-ink); border-radius: 22px; padding: 10px 10px 10px 12px; }
#root.sto .so-pill > span:nth-child(2) { flex: 1; min-width: 0; display: flex; flex-direction: column; } #root.sto .so-pill b { font-size: 14px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } #root.sto .so-pill small { font-size: 11px; color: var(--s-mut); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
#root.sto .so-pi { width: 34px; height: 34px; border-radius: 10px; background: var(--s-mint2); color: var(--s-grn2); display: grid; place-items: center; flex: none; } #root.sto.sto-d .so-pi { color: var(--s-mint); }
#root.sto .so-x { width: 36px; height: 36px; border-radius: 50%; border: 2px solid var(--s-grn2); background: transparent; color: var(--s-ink); display: grid; place-items: center; cursor: pointer; flex: none; } #root.sto .so-x ha-icon { --mdc-icon-size: 18px; }
/* puls / odkurzacz */
#root.sto .so-pu { display: grid; grid-template-columns: 130px 1fr; gap: 18px; flex: 1; align-items: stretch; } #root.sto .so-pa { background: linear-gradient(180deg, var(--s-mint2), var(--s-orl)); border-radius: 20px; padding: 16px; display: flex; flex-direction: column; justify-content: flex-end; gap: 2px; }
#root.sto .so-ic { width: 38px; height: 38px; border-radius: 12px; background: var(--s-grn); color: #fff; display: grid; place-items: center; margin-bottom: auto; } #root.sto .so-pa b { font-size: 26px; font-weight: 500; } #root.sto .so-pa small { font-size: 12px; color: var(--s-mut); }
#root.sto .so-pb { display: flex; flex-direction: column; } #root.sto .so-pb h3 { margin: 4px 0 6px; font-size: 24px; font-weight: 500; line-height: 1.15; } #root.sto .so-pb p { margin: 0; font-size: 13px; color: var(--s-mut); flex: 1; }
#root.sto .so-btn { align-self: flex-start; display: inline-flex; align-items: center; gap: 8px; background: var(--s-mint); color: #0a2238; border: 0; border-radius: 22px; padding: 11px 18px; font: inherit; font-weight: 600; font-size: 14px; cursor: pointer; margin-top: 12px; }
/* prawa kolumna */
#root.sto .so-side { display: flex; flex-direction: column; gap: 14px; min-width: 0; min-height: 0; }
#root.sto .so-ch { display: flex; align-items: center; justify-content: space-between; } #root.sto .so-ch h2 { margin: 0; font-size: 28px; font-weight: 500; letter-spacing: -.01em; }
#root.sto .so-ar { width: 38px; height: 38px; border-radius: 50%; border: 0; background: var(--s-card); color: var(--s-ink); box-shadow: var(--s-sh); display: grid; place-items: center; cursor: pointer; }
#root.sto .so-wk { display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; margin-top: 12px; } #root.sto .so-wk button { border: 0; background: transparent; color: var(--s-ink); font: inherit; border-radius: 16px; padding: 8px 0; display: flex; flex-direction: column; align-items: center; gap: 4px; cursor: pointer; }
#root.sto .so-wk small { font-size: 12px; color: var(--s-mut); } #root.sto .so-wk b { font-size: 17px; font-weight: 500; } #root.sto .so-wk i { font-style: normal; font-size: 10px; line-height: 6px; height: 6px; color: var(--s-grn2); letter-spacing: 1px; } #root.sto.sto-d .so-wk i { color: var(--s-mint); }
#root.sto .so-wk button.on { background: var(--s-grn); color: #fff; } #root.sto .so-wk button.on small, #root.sto .so-wk button.on i { color: #cfe4f6; }
#root.sto .so-sh { display: flex; align-items: center; justify-content: space-between; margin-top: 4px; } #root.sto .so-sh h3 { margin: 0; font-size: 20px; font-weight: 500; } #root.sto .so-sh button, #root.sto .so-bell { border: 0; background: transparent; color: var(--s-ink); cursor: pointer; display: grid; place-items: center; width: 34px; height: 34px; border-radius: 50%; }
#root.sto .so-bell.on { background: var(--s-grn); color: #fff; }
#root.sto .so-rms { display: flex; gap: 12px; overflow-x: auto; scrollbar-width: none; padding-bottom: 4px; } #root.sto .so-rms::-webkit-scrollbar { display: none; }
#root.sto .so-rmx { flex: 0 0 150px; background: var(--s-card); border: 1px solid var(--s-bd); box-shadow: var(--s-sh); border-radius: 20px; padding: 8px 8px 12px; text-align: left; color: var(--s-ink); font: inherit; cursor: pointer; display: flex; flex-direction: column; gap: 4px; }
#root.sto .so-ra { position: relative; height: 84px; border-radius: 14px; overflow: hidden; background: color-mix(in srgb, var(--rc) 22%, var(--s-soft)); display: block; } #root.sto .so-ra svg, #root.sto .so-ra .art { position: absolute; inset: 0; width: 100% !important; height: 100% !important; opacity: .55; color: var(--rc); }
#root.sto .so-ra em { position: absolute; right: 6px; bottom: 6px; font-style: normal; font-size: 12px; font-weight: 600; background: rgba(0,0,0,.55); color: #fff; border-radius: 8px; padding: 2px 7px; }
#root.sto .so-rm b { font-size: 13px; font-weight: 600; padding: 0 4px; } #root.sto .so-rm small { font-size: 11px; color: var(--s-mut); padding: 0 4px; display: flex; align-items: center; gap: 4px; white-space: nowrap; } #root.sto .so-rm small i { width: 7px; height: 7px; border-radius: 50%; background: #9aa5a0; } #root.sto .so-rm small i.on { background: var(--s-on); }
#root.sto .so-tabs { display: flex; gap: 18px; border-bottom: 1px solid var(--s-bd); } #root.sto .so-tabs button { border: 0; background: transparent; color: var(--s-mut); font: inherit; font-size: 13px; padding: 6px 0 8px; cursor: pointer; border-bottom: 2px solid transparent; } #root.sto .so-tabs button.on { color: var(--s-ink); border-color: var(--s-grn2); font-weight: 600; }
#root.sto .so-nl { display: flex; flex-direction: column; gap: 10px; overflow: auto; scrollbar-width: none; flex: 1; min-height: 0; } #root.sto .so-nl::-webkit-scrollbar { display: none; }
#root.sto .so-n { display: flex; align-items: center; gap: 12px; background: var(--s-card); border: 1px solid var(--s-bd); box-shadow: var(--s-sh); border-radius: 18px; padding: 12px 12px 12px 14px; } #root.sto .so-n > span:nth-child(2) { flex: 1; min-width: 0; display: flex; flex-direction: column; }
#root.sto .so-n b { font-size: 13px; font-weight: 600; } #root.sto .so-n small { font-size: 11px; color: var(--s-mut); } #root.sto .so-n.w { box-shadow: inset 3px 0 0 var(--s-or), var(--s-sh); }
#root.sto .so-ni { width: 36px; height: 36px; border-radius: 50%; background: color-mix(in srgb, var(--cc) 18%, var(--s-card)); color: var(--cc); display: grid; place-items: center; flex: none; } #root.sto .so-ni ha-icon { --mdc-icon-size: 19px; }
#root.sto .so-lk { display: inline-flex; align-items: center; gap: 4px; border: 0; background: var(--s-grn); color: #fff; border-radius: 14px; padding: 6px 11px; font: inherit; font-size: 12px; cursor: pointer; flex: none; } #root.sto .so-lk ha-icon { --mdc-icon-size: 14px; }
#root.sto .so-more { border: 0; background: transparent; color: var(--s-grn2); font: inherit; font-weight: 600; cursor: pointer; padding: 6px; } #root.sto.sto-d .so-more { color: var(--s-mint); } #root.sto .so-em { color: var(--s-mut); font-size: 13px; padding: 10px; }
/* boczny pasek nawigacji */
#root.sto .so-thm { border-color: rgba(255,255,255,.2); align-self: start; } #root.sto .so-bt { min-width: 0; } #root.sto .so-ban h1 { font-size: 26px; }
#root.sto .so-clk { display: flex; flex-direction: column; align-items: center; } #root.sto .so-clk b { font-size: 64px; font-weight: 200; line-height: 1; letter-spacing: -.02em; font-variant-numeric: tabular-nums; } #root.sto .so-clk small { margin-top: 6px; font-size: 14px; opacity: .8; text-transform: capitalize; }
#root.sto .so-wx { display: flex; align-items: center; gap: 12px; border: 0; background: rgba(255,255,255,.08); color: inherit; border-radius: 22px; padding: 12px 18px; font: inherit; cursor: pointer; text-align: left; } #root.sto .so-wx ha-icon { --mdc-icon-size: 40px; color: #ffd38a; } #root.sto .so-wx span { display: flex; flex-direction: column; } #root.sto .so-wx b { font-size: 32px; font-weight: 300; line-height: 1; } #root.sto .so-wx small { font-size: 12px; opacity: .78; margin-top: 4px; white-space: nowrap; }
#root.sto .so-rg { display: grid; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap: 14px; flex: none; } #root.sto:not(.sto-m) .so-rg { grid-template-columns: repeat(var(--rcol, 3), minmax(0, 1fr)); } #root.sto:not(.sto-m) .so-rg[style*="--rcol:4"] .so-rm, #root.sto:not(.sto-m) .so-rg[style*="--rcol:5"] .so-rm { grid-template-columns: minmax(0, 1fr) auto; } #root.sto:not(.sto-m) .so-rg[style*="--rcol:4"] .so-ra, #root.sto:not(.sto-m) .so-rg[style*="--rcol:5"] .so-ra { display: none; }   /* 4+ pokoje w rzedzie: bez grafiki, zeby miescily sie nazwy */
#root.sto .so-rm { display: grid; grid-template-columns: 56px minmax(0, 1fr) auto; align-items: center; gap: 12px; padding: 12px 14px; text-align: left; color: var(--s-ink); font: inherit; border-radius: 22px; }
#root.sto .so-ra { position: relative; width: 56px; height: 56px; border-radius: 16px; overflow: hidden; background: color-mix(in srgb, var(--rc) 22%, var(--s-soft)); display: block; } #root.sto .so-ra svg, #root.sto .so-ra .art { position: absolute; inset: 0; width: 100% !important; height: 100% !important; opacity: .6; color: var(--rc); }
#root.sto .so-rt { display: flex; flex-direction: column; gap: 3px; min-width: 0; } #root.sto .so-rt b { font-size: 15px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } #root.sto .so-rt small { display: flex; align-items: center; gap: 5px; font-size: 12px; color: var(--s-mut); white-space: nowrap; } #root.sto .so-rt small i { width: 7px; height: 7px; border-radius: 50%; background: #9aa5b0; } #root.sto .so-rt small i.on { background: var(--s-on); }
#root.sto .so-lo { display: inline-flex; align-items: center; gap: 2px; font-style: normal; color: var(--s-or); } #root.sto .so-lo ha-icon { --mdc-icon-size: 14px; }
#root.sto .so-rv { display: flex; flex-direction: column; align-items: flex-end; } #root.sto .so-rv b { font-size: 22px; font-weight: 300; } #root.sto .so-rv small { font-size: 12px; color: var(--s-on); }
#root.sto .so-ar.sm { width: 32px; height: 32px; margin-left: auto; box-shadow: none; background: var(--s-soft); } #root.sto .so-ar.sm ha-icon { --mdc-icon-size: 18px; margin: 0; color: var(--s-ink); }
#root.sto .so-sl { display: flex; flex-direction: column; gap: 8px; } #root.sto .so-se { display: flex; align-items: center; gap: 12px; border: 0; background: var(--s-soft); color: var(--s-ink); font: inherit; text-align: left; border-radius: 16px; padding: 10px 12px; cursor: pointer; } #root.sto .so-se > span:nth-child(2) { flex: 1; min-width: 0; display: flex; flex-direction: column; }
#root.sto .so-se b { font-size: 14px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } #root.sto .so-se small { font-size: 12px; color: var(--s-mut); } #root.sto .so-se em { font-style: normal; font-size: 12px; font-weight: 600; background: var(--s-card); border-radius: 10px; padding: 4px 10px; white-space: nowrap; } #root.sto .so-se.hot em { background: var(--s-or); color: #2b1606; }
#root.sto .so-si { width: 36px; height: 36px; border-radius: 12px; background: var(--s-mint2); color: var(--s-grn2); display: grid; place-items: center; flex: none; } #root.sto.sto-d .so-si { color: var(--s-mint); } #root.sto .so-si ha-icon { --mdc-icon-size: 19px; }
#root.sto .so-lt { cursor: default; } #root.sto .so-off { margin-left: auto; display: inline-flex; align-items: center; gap: 6px; border: 0; background: var(--s-or); color: #2b1606; border-radius: 14px; padding: 6px 12px; font: inherit; font-size: 12px; font-weight: 600; cursor: pointer; } #root.sto .so-off ha-icon { --mdc-icon-size: 15px; margin: 0; color: inherit; } #root.sto .so-lt .so-h .so-cnt { margin-left: 4px; }
#root.sto .so-lg { display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 8px; max-height: 236px; overflow: auto; scrollbar-width: none; } #root.sto .so-lg::-webkit-scrollbar { display: none; }
#root.sto .so-sw { display: flex; align-items: center; gap: 10px; border: 0; background: var(--s-soft); color: var(--s-ink); font: inherit; text-align: left; border-radius: 16px; padding: 10px 12px; cursor: pointer; min-width: 0; } #root.sto .so-sw > span { flex: 1; min-width: 0; display: flex; flex-direction: column; } #root.sto .so-sw b { font-size: 13px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } #root.sto .so-sw small { font-size: 11px; color: var(--s-mut); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
#root.sto .so-sw ha-icon { --mdc-icon-size: 20px; color: var(--s-mut); flex: none; } #root.sto .so-sw.on { background: var(--s-mint2); } #root.sto .so-sw.on ha-icon { color: var(--s-or); }
#root.sto .so-tg { width: 34px; height: 20px; border-radius: 10px; background: color-mix(in srgb, var(--s-mut) 35%, transparent); position: relative; flex: none; } #root.sto .so-tg::after { content: ''; position: absolute; left: 3px; top: 3px; width: 14px; height: 14px; border-radius: 50%; background: #fff; transition: left .2s; } #root.sto .so-sw.on .so-tg { background: var(--s-grn2); } #root.sto .so-sw.on .so-tg::after { left: 17px; }
#root.sto .so-evs { display: flex; flex-direction: column; gap: 6px; margin-top: 10px; } #root.sto .so-evs button { display: grid; grid-template-columns: 8px minmax(0, 1fr) auto; align-items: center; gap: 10px; border: 0; background: var(--s-card); box-shadow: var(--s-sh); color: var(--s-ink); font: inherit; text-align: left; border-radius: 14px; padding: 10px 12px; cursor: pointer; }
#root.sto .so-evs i { width: 8px; height: 8px; border-radius: 50%; background: var(--s-grn2); } #root.sto .so-evs b { font-size: 13px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } #root.sto .so-evs small { font-size: 12px; color: var(--s-mut); white-space: nowrap; }
#root.sto .so-r3 { grid-template-columns: minmax(0, .8fr) minmax(0, 1.4fr); align-items: stretch; flex: 1 1 auto !important; min-height: 300px; }   /* kafelki wypelniaja cala wysokosc ekranu */
#root.sto .so-col > .so-pu { flex: none; } #root.sto .so-col > .so-st, #root.sto .so-col > .so-vc, #root.sto .so-col > .so-air { flex: none; } #root.sto .so-col > .so-gd { flex: 1 1 auto; }
#root.sto .so-air { padding: 14px 16px; } #root.sto .so-air .so-h { margin-bottom: 4px; } #root.sto .so-air .so-big { font-size: 30px; } #root.sto .so-air .so-am { margin: 8px 0 8px; height: 6px; } #root.sto .so-air .so-am i { width: 12px; height: 12px; } #root.sto .so-ap { margin-top: 0; font-size: 12px; } #root.sto .so-ap .so-off { padding: 5px 10px; }
#root.sto .so-gd { display: flex; flex-direction: column; gap: 8px; padding: 14px 16px; } #root.sto .so-gd .so-h { margin-bottom: 2px; }
#root.sto .so-gr { display: flex; align-items: center; gap: 10px; background: var(--s-soft); border-radius: 16px; padding: 9px 10px; } #root.sto .so-ga { position: relative; width: 36px; height: 36px; border-radius: 50%; background: var(--s-mint2); color: var(--s-grn2); display: grid; place-items: center; font-weight: 700; flex: none; } #root.sto.sto-d .so-ga { color: var(--s-mint); }
#root.sto .so-ga i { position: absolute; right: -1px; bottom: -1px; width: 11px; height: 11px; border-radius: 50%; border: 2px solid var(--s-card); }
#root.sto .so-gt { flex: 1; min-width: 0; display: flex; flex-direction: column; } #root.sto .so-gt b { font-size: 14px; font-weight: 600; } #root.sto .so-gt small { font-size: 11.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
#root.sto .so-gl { display: flex; flex-direction: column; align-items: center; gap: 1px; flex: none; } #root.sto .so-gl ha-icon { --mdc-icon-size: 18px; } #root.sto .so-gl small { font-size: 10px; color: var(--s-mut); white-space: nowrap; }
#root.sto .so-fu { display: flex; flex-direction: column; gap: 8px; } #root.sto .so-fr { display: flex; align-items: center; gap: 12px; background: var(--s-soft); border-radius: 16px; padding: 10px 12px; } #root.sto .so-fr > span:nth-child(2) { flex: 1; min-width: 0; display: flex; flex-direction: column; } #root.sto .so-fr b { font-size: 14px; font-weight: 600; } #root.sto .so-fr small { font-size: 12px; color: var(--s-mut); }
#root.sto .so-fr em { font-style: normal; font-size: 18px; font-weight: 500; white-space: nowrap; } #root.sto .so-fr em.up { color: #e2574c; } #root.sto .so-fr em.dn { color: #2a9d6a; }
#root.sto .so-vc { display: flex; align-items: center; gap: 12px; padding: 14px 16px; } #root.sto .so-vc .so-ic { margin: 0; flex: none; } #root.sto .so-vt { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px; } #root.sto .so-vt b { font-size: 15px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } #root.sto .so-vt small { font-size: 12px; color: var(--s-mut); }
#root.sto .so-vb { display: block; height: 5px; border-radius: 3px; background: var(--s-soft); overflow: hidden; margin-top: 3px; } #root.sto .so-vb i { display: block; height: 100%; background: var(--s-grn2); border-radius: 3px; }
#root.sto .so-btn.sm { margin: 0; width: 42px; height: 42px; padding: 0; justify-content: center; border-radius: 50%; }
#root.sto .so-air { display: flex; flex-direction: column; } #root.sto .so-ab { display: flex; align-items: baseline; gap: 10px; } #root.sto .so-air .so-big { font-size: 40px; }
#root.sto .so-am { position: relative; display: block; height: 8px; border-radius: 4px; margin: 14px 0 12px; background: linear-gradient(90deg, #3fe0a5, #7be495, #ffc24b, #ff9a5c, #ff5d73); } #root.sto .so-am i { position: absolute; top: 50%; width: 14px; height: 14px; border-radius: 50%; background: var(--s-card); border: 3px solid var(--ac); transform: translate(-50%, -50%); }
#root.sto .so-ap { display: flex; align-items: center; gap: 8px; margin-top: auto; font-size: 13px; color: var(--s-mut); } #root.sto .so-ap ha-icon { color: var(--s-grn2); --mdc-icon-size: 20px; } #root.sto .so-ap .so-off { margin-left: auto; } #root.sto .so-ap .so-off.on { background: var(--s-mint); color: #0a2238; }
#root.sto .so-bd { font-size: 24px; margin-right: 4px; } #root.sto .so-ban h1 { font-size: 23px; line-height: 1.25; }
#root.sto .so-lt { display: flex; flex-direction: column; } #root.sto .so-lt .so-lg { flex: 1 1 auto; grid-auto-rows: minmax(52px, 1fr); align-content: stretch; }
#root.sto .so-nt { flex: 1 1 auto; min-height: 0; display: flex; flex-direction: column; gap: 10px; cursor: default; padding: 16px 16px 12px; } #root.sto .so-nt .so-sh { margin-top: 0; } #root.sto .so-nt .so-n { box-shadow: none; background: var(--s-soft); border-color: transparent; }
#root.sto .so-cal { flex: none; } #root.sto .so-rg { grid-auto-rows: 1fr; }
#root.sto .so-st { padding: 16px 18px; } #root.sto .so-st .so-h { margin-bottom: 8px; } #root.sto .so-st .so-se { padding: 8px 10px; } #root.sto .so-st .so-si { width: 30px; height: 30px; border-radius: 10px; }
#root.sto .so-lg { max-height: none !important; overflow: visible !important; grid-template-columns: repeat(auto-fill, minmax(165px, 1fr)); gap: 7px; } #root.sto .so-sw { padding: 8px 10px; border-radius: 14px; }
#root.sto .so-pu { min-height: 190px; }
#root.sto .so-wx { position: relative; overflow: hidden; } #root.sto .so-wx > ha-icon, #root.sto .so-wx > span { position: relative; z-index: 1; } #root.sto .so-wx > ha-icon { animation: sowx 6s ease-in-out infinite; }
@keyframes sowx { 0%, 100% { transform: translateY(0) rotate(0); } 50% { transform: translateY(-3px) rotate(-4deg); } }
#root.sto .so-wk button.td:not(.on) { box-shadow: inset 0 0 0 1.5px var(--s-grn2); } #root.sto .so-evs .so-em { padding: 8px 4px; }
#root.sto #bnav { left: 18px !important; top: 20px !important; bottom: 20px !important; right: auto !important; transform: none !important; width: 64px; flex-direction: column; align-items: center; justify-content: flex-start; gap: 6px; padding: 14px 0; border-radius: 34px; background: var(--s-grn) !important; border: 0 !important; box-shadow: var(--s-sh) !important; -webkit-backdrop-filter: none !important; backdrop-filter: none !important; overflow: auto; scrollbar-width: none; }
#root.sto #bnav .bi { padding: 0 !important; width: 46px; height: 46px; justify-content: center; border-radius: 50%; color: #d6e8f7; opacity: .85; } #root.sto #bnav .bi span { display: none; } #root.sto #bnav .bi ha-icon { --mdc-icon-size: 22px; }
#root.sto #bnav .bi.on { background: var(--s-mint); color: #0a2238; opacity: 1; box-shadow: 0 0 0 6px color-mix(in srgb, var(--s-mint) 30%, transparent); } #root.sto #bnav .bi.bo { margin-top: auto; color: var(--s-or); }
#root.sto.sto-c-green { --s-grn: #0f3d33; --s-grn2: #1d6b56; --s-mint: #7fe0b8; --s-mint2: #d3f4e6; --s-on: #2fbf7e; } #root.sto.sto-d.sto-c-green { --s-grn: #0d2a23; --s-grn2: #2a8a6c; --s-mint: #6fdcb0; --s-mint2: #1a3d33; --s-on: #4fd69a; }
#root.sto.sto-c-violet { --s-grn: #2a1d52; --s-grn2: #6a4fc2; --s-mint: #b9a6ff; --s-mint2: #e8e1ff; --s-on: #7c5cff; } #root.sto.sto-d.sto-c-violet { --s-grn: #1e1640; --s-grn2: #7b62d8; --s-mint: #b3a1ff; --s-mint2: #2c2552; --s-on: #9c86ff; }
#root.sto.sto-c-coral { --s-grn: #4a1f22; --s-grn2: #c5524b; --s-mint: #ffab9a; --s-mint2: #ffe2da; --s-on: #e8604f; } #root.sto.sto-d.sto-c-coral { --s-grn: #34171a; --s-grn2: #d0645b; --s-mint: #ff9f8e; --s-mint2: #47282a; --s-on: #ff7e6b; }
#root.sto.sto-c-amber { --s-grn: #3d2a0c; --s-grn2: #b37a12; --s-mint: #ffd27a; --s-mint2: #fff0cf; --s-on: #e0a020; } #root.sto.sto-d.sto-c-amber { --s-grn: #2c1f0a; --s-grn2: #c9922a; --s-mint: #ffcf6e; --s-mint2: #3d3018; --s-on: #f0b840; }
#root.sto.sto-c-teal { --s-grn: #0c3440; --s-grn2: #167a8c; --s-mint: #7adbe8; --s-mint2: #d2f2f6; --s-on: #1fb0c4; } #root.sto.sto-d.sto-c-teal { --s-grn: #0a2830; --s-grn2: #1f8ea0; --s-mint: #6fd6e4; --s-mint2: #163c44; --s-on: #3fc8da; }
#root.sto.sto-c-graphite { --s-grn: #1f2630; --s-grn2: #4a5868; --s-mint: #a9b8c8; --s-mint2: #e5eaf0; --s-on: #5b6b7d; } #root.sto.sto-d.sto-c-graphite { --s-grn: #161b22; --s-grn2: #5d6e82; --s-mint: #a8b6c6; --s-mint2: #252d38; --s-on: #8fa1b6; }
#root.sto.sto-d #bnav { background: var(--s-grn) !important; filter: brightness(1.15); border: 1px solid rgba(255,255,255,.06) !important; }
#root.sto .so-pop { position: fixed; left: 96px; bottom: 24px; z-index: 30; min-width: 240px; background: var(--s-card); color: var(--s-ink); border: 1px solid var(--s-bd); box-shadow: 0 20px 50px rgba(0,0,0,.25); border-radius: 22px; padding: 12px; display: flex; flex-direction: column; gap: 4px; } #root.sto .so-pop b { font-size: 13px; color: var(--s-mut); padding: 4px 8px 6px; }
#root.sto .so-pop button { display: flex; align-items: center; gap: 12px; border: 0; background: transparent; color: var(--s-ink); font: inherit; font-size: 15px; padding: 10px 10px; border-radius: 14px; cursor: pointer; text-align: left; } #root.sto .so-pop button:hover { background: var(--s-soft); } #root.sto .so-pop ha-icon { color: var(--s-grn2); }
#root.sto .so-popbd { position: fixed; inset: 0; z-index: 29; } #root.sto .so-tabs .so-tb { font-style: normal; font-size: 11px; background: var(--s-or); color: #2b1606; border-radius: 8px; padding: 0 6px; margin-left: 4px; }
#root.sto .so-tabs button.hl { color: var(--s-or); font-weight: 700; position: relative; } #root.sto .so-tabs button.hl::after { content: ''; position: absolute; right: -8px; top: 6px; width: 7px; height: 7px; border-radius: 50%; background: var(--s-or); box-shadow: 0 0 0 3px color-mix(in srgb, var(--s-or) 30%, transparent); animation: sohl 1.6s ease-in-out infinite; }
@keyframes sohl { 50% { transform: scale(.6); opacity: .5; } }
#root.sto:not(.sto-m) .so { gap: 14px; } #root.sto:not(.sto-m) .so-main, #root.sto:not(.sto-m) .so-col, #root.sto:not(.sto-m) .so-side { gap: 14px; } #root.sto:not(.sto-m) .so-r3 { gap: 14px; min-height: 0; } #root.sto:not(.sto-m) .so-rg { gap: 12px; }
#root.sto:not(.sto-m) .so-k { padding: 16px 18px; } #root.sto:not(.sto-m) .so-ban { padding: 18px 24px; } #root.sto:not(.sto-m) .so-rm { padding: 10px 12px; } #root.sto:not(.sto-m) .so-ra { width: 50px; height: 50px; } #root.sto:not(.sto-m) .so-lt .so-lg { grid-auto-rows: minmax(46px, 1fr); }
#root.sto:not(.sto-m) #bento { padding: 16px 16px 16px 96px !important; }
#root.sto.sto-m #vw, #root.bn.sto.sto-m #vw { padding-left: 0 !important; }
#root.sto.sto-m #vw .vc.wxbg .wtg { grid-template-columns: repeat(4, minmax(0, 1fr)) !important; } #root.sto.sto-m #vw .vc.wxbg .big b { font-size: 60px; } #root.sto.sto-m #vw .vc.wxbg .big ha-icon { --mdc-icon-size: 64px; width: 70px; height: 70px; }
#root.sto.sto-m #vw .vb:not(.tvm) > * { max-width: 100% !important; min-width: 0 !important; } #root.sto.sto-m #vw .vb.tvm { padding-bottom: 6px !important; } #root.sto tv-guide { --tvg-sec-bg: #eef2f7; } #root.sto.sto-d tv-guide { --tvg-sec-bg: #0d141d; }   /* Program TV: nieprzezroczyste naglowki kategorii przy przewijaniu */   /* Program TV: miejsce na dock daje juz #vw - bez podwojnej przerwy */ #root.sto.sto-m #vw .vb { gap: 12px !important; padding-bottom: 96px !important; }
#root.bn.sto #vw .so-acc, #root.sto .so-acc { display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 8px; } #root.bn.sto #vw .so-acc button { display: flex; align-items: center; gap: 10px; border: 1px solid transparent; background: var(--s-soft); color: var(--s-ink); font: inherit; font-size: 13px; font-weight: 600; padding: 9px 10px; border-radius: 14px; cursor: pointer; } #root.bn.sto #vw .so-acc button.on { border-color: var(--s-grn2); background: var(--s-mint2); } #root.bn.sto #vw .so-acc i { width: 24px; height: 24px; border-radius: 50%; flex: none; }
#root.sto .so-hw { display: flex; align-items: center; gap: 16px; min-width: 0; } #root.sto .so-ht { min-width: 0; display: flex; flex-direction: column; gap: 4px; } #root.sto .so-ht h1 { margin: 0 !important; font-size: 24px !important; } #root.sto .so-ht small { font-size: 13px; opacity: .72; }
#root.sto .so-hs { width: 118px; height: 96px; flex: none; overflow: visible; color: var(--s-mint); } #root.sto .so-hs.w { color: #f6b26b; } #root.sto .so-hs.al { color: #ff5d73; }
#root.sto .so-hs .ln { fill: none; stroke: rgba(255,255,255,.82); stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; } #root.sto .so-hs .dr { stroke-width: 2; opacity: .7; }
#root.sto .so-hs .au { transform-origin: 55px 80px; animation: sohsa 5s ease-in-out infinite; } #root.sto .so-hs.w .au { animation-duration: 3s; } #root.sto .so-hs.al .au { animation-duration: 1.1s; }
@keyframes sohsa { 0%, 100% { transform: scale(.82); opacity: .55; } 50% { transform: scale(1.08); opacity: 1; } }
#root.sto .so-hs .w { fill: rgba(255,255,255,.1); stroke: rgba(255,255,255,.35); stroke-width: 1; transition: fill .6s; } #root.sto .so-hs .w.occ { fill: rgba(255,255,255,.28); } #root.sto .so-hs .w.lit { fill: #ffcf6e; stroke: #ffe2a0; filter: drop-shadow(0 0 4px rgba(255,200,90,.9)); animation: sohsw 4s ease-in-out infinite; animation-delay: var(--d); }
@keyframes sohsw { 0%, 100% { opacity: 1; } 50% { opacity: .78; } }
#root.sto .so-hs .dot { fill: currentColor; filter: drop-shadow(0 0 5px currentColor); animation: sohsp 2.6s ease-in-out infinite; transform-origin: 55px 27px; } #root.sto .so-hs.al .dot { animation-duration: .8s; }
@keyframes sohsp { 0%, 100% { transform: scale(.8); opacity: .7; } 50% { transform: scale(1.25); opacity: 1; } }
#root.sto .so-hs .sm circle { fill: rgba(255,255,255,.55); animation: sohss 3.6s ease-out infinite; } #root.sto .so-hs .sm circle:nth-child(2) { animation-delay: 1.2s; } #root.sto .so-hs .sm circle:nth-child(3) { animation-delay: 2.4s; }
@keyframes sohss { 0% { transform: translate(0, 0) scale(.6); opacity: 0; } 20% { opacity: .8; } 100% { transform: translate(8px, -20px) scale(2.2); opacity: 0; } }
#root.sto .so-nd { display: flex; align-items: center; gap: 8px; margin-top: 10px; padding: 9px 12px; border-radius: 14px; background: var(--s-card); box-shadow: var(--s-sh); font-size: 13px; color: var(--s-ink); } #root.sto .so-nd ha-icon { color: var(--s-or); --mdc-icon-size: 18px; flex: none; } #root.sto .so-nd b { font-weight: 600; margin-right: 4px; } #root.sto .so-nd em { font-style: normal; font-weight: 700; color: var(--s-or); }
#root.sto.sto-m .so-hs { width: 84px; height: 68px; } #root.sto.sto-m .so-ht h1 { font-size: 19px !important; }
#root.sto .so-ban { grid-template-columns: auto minmax(0, 1fr) auto auto !important; }
#root.sto .so-hb { position: relative; border: 0; background: transparent; padding: 0 6px 0 0; cursor: pointer; color: inherit; border-radius: 22px; } #root.sto .so-hb:active { transform: scale(.96); }
#root.sto .so-hbn { position: absolute; right: 2px; top: 6px; min-width: 22px; height: 22px; border-radius: 11px; display: grid; place-items: center; font-style: normal; font-size: 12px; font-weight: 700; background: #f6a56f; color: #2b1606; box-shadow: 0 0 0 3px var(--s-grn); } #root.sto .so-hb.al .so-hbn { background: #ff5d73; color: #fff; }
#root.sto .so-clk { align-items: flex-start; } #root.sto .so-clk .so-hl { font-size: 15px; font-weight: 500; opacity: .75; margin: 0 0 2px; text-transform: none !important; }
#root.bn.sto #sh.shs h2:first-of-type { font-size: 22px !important; font-weight: 600 !important; letter-spacing: 0 !important; text-transform: none !important; color: var(--s-ink) !important; margin: 0 0 14px !important; }
#root.sto .so-hs.ok .au { opacity: .45; } #root.sto .so-hs.ok .ln { stroke: rgba(255,255,255,.82); } #root.sto .so-hs.w .ln { stroke: #ffd7b0; } #root.sto .so-hs.al .ln { stroke: #ffc2ca; }
#root.sto .so-hs.al { filter: drop-shadow(0 0 10px rgba(255,93,115,.55)); }
#root.sto .so-alb { display: flex; align-items: center; gap: 16px; width: 100%; border: 0; border-radius: 24px; padding: 16px 22px; background: linear-gradient(135deg, #e5384f, #ff6b5a); color: #fff; font: inherit; text-align: left; cursor: pointer; box-shadow: 0 12px 30px rgba(229,56,79,.4); animation: soalb 1.6s ease-in-out infinite; flex: none; }
#root.sto .so-alb > span:nth-child(2) { flex: 1; display: flex; flex-direction: column; } #root.sto .so-alb b { font-size: 22px; letter-spacing: .12em; } #root.sto .so-alb small { font-size: 13px; opacity: .9; }
#root.sto .so-alr { width: 48px; height: 48px; border-radius: 50%; background: rgba(255,255,255,.22); display: grid; place-items: center; } #root.sto .so-alr ha-icon { --mdc-icon-size: 28px; animation: soalr .6s ease-in-out infinite alternate; }
@keyframes soalb { 50% { box-shadow: 0 12px 40px rgba(229,56,79,.75); } } @keyframes soalr { to { transform: rotate(-12deg) scale(1.1); } }
#root.bn.sto #sh.shs { top: 50% !important; left: 50% !important; right: auto !important; bottom: auto !important; width: min(620px, 90vw) !important; max-height: min(82vh, 720px) !important; transform: translate(-50%, -50%); border-radius: 28px !important; padding: 22px 24px 24px !important; background: var(--s-card) !important; color: var(--s-ink); box-shadow: 0 30px 80px rgba(0,0,0,.35) !important; animation: stopop .24s cubic-bezier(.2,.9,.3,1) both !important; }
#root.bn.sto #sh.shs.out { animation: stopopo .18s ease-in both !important; } #root.bn.sto #sh.shs .shbk { display: none !important; } #root.bn.sto #sh.shs h2 { font-size: 13px !important; color: var(--s-mut) !important; opacity: 1 !important; margin: 14px 0 8px !important; letter-spacing: .08em !important; }
#root.bn.sto.shso #ov .bd { background: rgba(10,20,35,.38) !important; -webkit-backdrop-filter: blur(4px) !important; backdrop-filter: blur(4px) !important; }
#root.sto.sto-m .so-ban { grid-template-columns: auto 1fr auto !important; grid-template-areas: "h c th" "w w w" !important; } #root.sto.sto-m .so-hb { grid-area: h; } #root.sto.sto-m .so-clk { grid-area: c; } #root.sto.sto-m .so-alb b { font-size: 18px; }
#root.sto .so-sg { display: flex; flex-direction: column; gap: 6px; margin-bottom: 8px; } #root.sto .so-sbh { display: block; font-size: 12px; font-weight: 600; color: var(--s-mut); letter-spacing: .04em; margin: 4px 2px 2px; }
#root.sto .so-sn { display: flex; align-items: center; gap: 12px; background: var(--s-soft); border-radius: 16px; padding: 10px 12px; box-shadow: inset 3px 0 0 var(--s-or); } #root.sto .so-sn > span:nth-child(2) { flex: 1; min-width: 0; display: flex; flex-direction: column; } #root.sto .so-sn b { font-size: 14px; font-weight: 600; } #root.sto .so-sn small { font-size: 12px; color: var(--s-mut); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
#root.sto:not(.sto-m) .so-ban { grid-template-columns: auto auto minmax(0, 1fr) auto !important; } #root.sto:not(.sto-m) .so-clk { align-items: center !important; text-align: center; } #root.sto:not(.sto-m) .so-clk .so-hl { margin: 0 0 2px; }
#root.sto .so-wx { justify-self: stretch; min-width: 0; } #root.sto:not(.sto-m) .so-wx { padding: 12px 20px; gap: 16px; } #root.sto:not(.sto-m) .so-wx > ha-icon { --mdc-icon-size: 54px; width: 58px; height: 58px; } #root.sto:not(.sto-m) .so-wx > span b { font-size: 40px; }
#root.sto .so-wx > span.so-wh { display: flex !important; flex-direction: row !important; align-items: stretch; gap: 6px; margin-left: auto; position: relative; z-index: 1; } #root.sto .so-wx { align-self: stretch; max-height: none; height: auto; } #root.sto .so-ban { align-items: stretch !important; } #root.sto .so-ban > .so-hb, #root.sto .so-ban > .so-clk, #root.sto .so-ban > .so-thm { align-self: center; } #root.sto .so-wh i { font-style: normal; display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 6px 8px; border-radius: 12px; background: rgba(255,255,255,.08); } #root.sto .so-wh small { font-size: 11px; opacity: .7; margin: 0; } #root.sto .so-wh ha-icon { --mdc-icon-size: 20px; width: 22px; height: 22px; color: #ffd38a; animation: none; } #root.sto .so-wh em { font-style: normal; font-size: 14px; font-weight: 600; }
#root.sto.sto-m .so-wh i:nth-child(n+4) { display: none; }
#root.sto .so-gt small { display: flex; align-items: center; gap: 4px; flex-wrap: nowrap; line-height: 16px; } #root.sto .so-gb { display: inline-flex; align-items: center; gap: 1px; font-weight: 600; line-height: 16px; } #root.sto .so-gb ha-icon { --mdc-icon-size: 14px; width: 14px; height: 14px; display: inline-flex; align-items: center; }
/* ===== Aurora Studio: kafelki ===== */
#root.sto .so.so-t { display: flex !important; flex-direction: column; gap: 12px; height: 100%; min-height: 0; grid-template-columns: none !important; }
#root.sto .st-al { flex: none; }
#root.sto .st-g { position: relative; flex: 1 1 auto; min-height: 0; display: grid; grid-template-columns: repeat(var(--c), minmax(0, 1fr)); grid-template-rows: repeat(var(--r), minmax(0, 1fr)); gap: 12px; }
#root.sto .st-g.m { flex: none; grid-template-rows: none; grid-auto-rows: var(--rh, 44px); }
#root.sto .st { position: relative; min-width: 0; min-height: 0; container-type: size; }
#root.sto .st > .so-k { position: absolute; inset: 0; margin: 0 !important; box-sizing: border-box; overflow: hidden; }
#root.sto .st-dk { background: var(--s-grn) !important; color: #f2f7fc; border: 0 !important; }
#root.sto .st-house { display: grid; place-items: center; padding: 6px !important; } #root.sto .st-house { grid-template-columns: minmax(0, 1fr) !important; grid-template-rows: minmax(0, 1fr) !important; } #root.sto .st-house .so-hb { width: 100%; height: 100%; display: grid; place-items: center; grid-column: 1 / -1; grid-row: 1 / -1; padding: 0 !important; margin: 0 !important; }   /* domek na srodku kafelka */ #root.sto .st-house .so-hs { width: min(92cqw, 120cqh) !important; height: auto !important; max-height: 92cqh; }
#root.sto .st-clk { display: flex; align-items: center; justify-content: center; gap: 4cqw; padding: 8px !important; } #root.sto .st-cc { display: flex; flex-direction: column; align-items: center; text-align: center; min-width: 0; }
#root.sto .st-tm { font-size: min(48cqh, 24cqw); font-weight: 200; line-height: 1; letter-spacing: -.02em; font-variant-numeric: tabular-nums; } #root.sto .st-clk.wx .st-tm { font-size: min(44cqh, 15cqw); }
#root.sto .st-hl, #root.sto .st-dt { font-size: clamp(10px, min(12cqh, 6cqw), 24px); opacity: .8; } #root.sto .st-dt { margin-top: 1cqh; }
#root.sto .st-clk .st-wb { flex: none; }
#root.sto .st-wx { display: flex; align-items: center; gap: 4cqw; padding: 8px 4cqw !important; } #root.sto .st-wx .wfx { position: absolute; inset: 0; pointer-events: none; }
#root.sto .st-wb { position: relative; z-index: 1; display: flex; align-items: center; gap: 3cqw; border: 0; background: transparent; color: inherit; font: inherit; cursor: pointer; padding: 0; text-align: left; min-width: 0; }
#root.sto .st-wi { --mdc-icon-size: min(52cqh, 22cqw); width: min(56cqh, 24cqw); height: min(56cqh, 24cqw); color: #ffd38a; flex: none; } #root.sto .st-clk .st-wi { --mdc-icon-size: min(36cqh, 12cqw); width: min(40cqh, 13cqw); height: min(40cqh, 13cqw); }
#root.sto .st-wv { display: flex; flex-direction: column; min-width: 0; } #root.sto .st-wv b { font-size: min(36cqh, 14cqw); font-weight: 300; line-height: 1; } #root.sto .st-clk .st-wv b { font-size: min(28cqh, 9cqw); } #root.sto .st-wv small { font-size: clamp(10px, min(11cqh, 4cqw), 18px); opacity: .75; margin-top: 4px; }
#root.sto .st-fc { position: relative; z-index: 1; display: flex; gap: 1.5cqw; margin-left: auto; height: 80cqh; } #root.sto .st-fc i { font-style: normal; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2cqh; min-width: min(12cqw, 60px); padding: 0 1cqw; border-radius: 14px; background: rgba(255,255,255,.08); } #root.sto .st-fc small { font-size: clamp(9px, 9cqh, 13px); opacity: .7; } #root.sto .st-fc ha-icon { --mdc-icon-size: min(22cqh, 6cqw); color: #ffd38a; } #root.sto .st-fc em { font-style: normal; font-size: clamp(10px, 12cqh, 16px); font-weight: 600; }
#root.sto .st-lt { display: flex; flex-direction: column; } #root.sto .st-lt .so-lg { flex: 1 1 auto; overflow: auto; grid-template-columns: repeat(auto-fill, minmax(min(160px, 46cqw), 1fr)); grid-auto-rows: minmax(min(52px, 22cqh), 1fr); }
#root.sto .st-hd { display: flex; align-items: center; gap: 8px; margin-bottom: 10px; } #root.sto .st-hd b { font-size: clamp(14px, min(10cqh, 6cqw), 20px); font-weight: 600; } #root.sto .st-hd .so-off { margin-left: auto; }
#root.sto .st-room { display: flex; flex-direction: column; gap: 1.5cqh; padding: min(10px, 6cqh) min(14px, 5cqw) !important; cursor: pointer; }
#root.sto .st-ra { position: absolute; right: 0; bottom: 0; width: min(60cqh, 45cqw); height: min(60cqh, 45cqw); opacity: .35; color: var(--rc); pointer-events: none; } #root.sto .st-ra svg, #root.sto .st-ra .art { width: 100% !important; height: 100% !important; }
#root.sto .st-rh { position: relative; display: flex; align-items: center; gap: 8px; min-width: 0; } #root.sto .st-rh b { font-size: clamp(13px, min(18cqh, 9cqw), 24px); font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } #root.sto .st-rh small { display: flex; align-items: center; gap: 4px; font-size: clamp(10px, 10cqh, 13px); color: var(--s-mut); white-space: nowrap; } #root.sto .st-rh small i { width: 7px; height: 7px; border-radius: 50%; background: #9aa5b0; } #root.sto .st-rh small i.on { background: var(--s-on); } #root.sto .st-rh .so-lo { margin-left: auto; }
#root.sto .st-rt { position: relative; display: flex; align-items: baseline; gap: 10px; } #root.sto .st-rt b { font-size: clamp(18px, min(34cqh, 15cqw), 52px); font-weight: 300; line-height: 1; } #root.sto .st-rt small { font-size: clamp(11px, 12cqh, 16px); color: var(--s-on); }
#root.sto .st-rl, #root.sto .st-rv { position: relative; display: flex; gap: 6px; flex-wrap: wrap; } #root.sto .st-rb, #root.sto .st-rv button, #root.sto .st-rc button, #root.sto .st-rm button { border: 0; border-radius: 12px; background: var(--s-soft); color: var(--s-mut); width: clamp(28px, 18cqh, 40px); height: clamp(28px, 18cqh, 40px); display: grid; place-items: center; cursor: pointer; padding: 0; font: inherit; font-size: 16px; } #root.sto .st-rb.on { background: var(--s-mint2); color: var(--s-or); }
#root.sto .st-rc, #root.sto .st-rm { position: relative; display: flex; align-items: center; gap: 6px; font-size: clamp(11px, 11cqh, 14px); min-width: 0; } #root.sto .st-rm span { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } #root.sto .st-rc span { font-weight: 600; margin-right: auto; }
#root.sto .st-cal { padding: 14px !important; overflow: auto !important; scrollbar-width: none; } #root.sto .st-cal.pl { background: transparent !important; box-shadow: none !important; border: 0 !important; padding: 0 4px !important; }
#root.sto .st > .so-ban { padding: 18px 24px !important; } #root.sto .st > .so-rm { width: 100%; height: 100%; }
#root.sto .st > .so-rm.so-rmm { grid-template-columns: min(62px, 80cqh) minmax(0, 1fr) auto !important; gap: clamp(8px, 3.4cqw, 14px) !important; }   /* pokoj: styl nowoczesny - wieksze tresci, ikona w gradiencie */
#root.sto .st > .so-rm.so-rmm .so-ra { width: min(58px, 76cqh) !important; height: min(58px, 76cqh) !important; border-radius: 30% !important; display: grid; place-items: center; background: linear-gradient(145deg, color-mix(in srgb, var(--rc) 70%, #fff 10%), color-mix(in srgb, var(--rc) 55%, #000 25%)) !important; box-shadow: inset 0 1px 0 rgba(255, 255, 255, .28), 0 6px 18px color-mix(in srgb, var(--rc) 35%, transparent); color: #fff; }
#root.sto .st > .so-rm.so-rmm .so-ra ha-icon { --mdc-icon-size: min(32px, 44cqh); color: #fff; filter: drop-shadow(0 1px 2px rgba(0, 0, 0, .25)); }
#root.sto .st > .so-rm.so-rmm .so-rt b { font-size: clamp(14px, min(32cqh, 7.4cqw), 20px); font-weight: 650; }
#root.sto .st > .so-rm.so-rmm .so-rt small { font-size: clamp(11px, min(22cqh, 5.5cqw), 14px); gap: 5px; }
#root.sto .st > .so-rm.so-rmm .so-rt small i { width: 8px; height: 8px; }
#root.sto .st > .so-rm.so-rmm .so-rv b { font-size: clamp(18px, min(44cqh, 10.4cqw), 30px); }
#root.sto .st > .so-rm.so-rmm .so-rv small { font-size: clamp(11px, min(22cqh, 5.5cqw), 14px); }
#root.sto .st > .so-rm.so-rmm .so-lo ha-icon { --mdc-icon-size: clamp(12px, 22cqh, 15px); }
#root.sto.sto-m .st > .so-rm.so-rmm { grid-template-columns: 48px minmax(0, 1fr) !important; gap: 8px 12px !important; padding: 12px !important; } #root.sto.sto-m .st > .so-rm.so-rmm .so-ra { width: 48px !important; height: 48px !important; } #root.sto.sto-m .st > .so-rm.so-rmm .so-ra ha-icon { --mdc-icon-size: 27px; } #root.sto.sto-m .st > .so-rm.so-rmm .so-rt b { font-size: 17px; } #root.sto.sto-m .st > .so-rm.so-rmm .so-rt small { font-size: 12.5px; } #root.sto.sto-m .st > .so-rm.so-rmm .so-rv b { font-size: 25px; } #root.sto.sto-m .st > .so-rm.so-rmm .so-rv small { font-size: 13px; }   /* telefon: wieksze tresci pokoju */
@container (max-width: 210px) { #root.sto .st > .so-rm.so-rmm { grid-template-columns: min(48px, 60cqh) minmax(0, 1fr) !important; } #root.sto .st > .so-rm.so-rmm .so-ra { width: min(44px, 56cqh) !important; height: min(44px, 56cqh) !important; } }
#root.sto .st > .so-ban { padding: min(18px, 9cqh) min(24px, 2.4cqw) !important; gap: min(26px, 2.4cqw) !important; align-items: center !important; overflow: hidden; }
#root.sto .st > .so-ban .so-hs { width: min(118px, 93cqh) !important; height: min(96px, 76cqh) !important; }
#root.sto .st > .so-ban .so-clk b { font-size: min(64px, 40cqh, 7.5cqw) !important; } #root.sto .st > .so-ban .so-clk small { font-size: min(14px, 10cqh) !important; margin-top: min(6px, 3cqh); } #root.sto .st > .so-ban .so-clk .so-hl { font-size: min(15px, 10.5cqh) !important; }
#root.sto .st > .so-ban .so-wx { align-self: center !important; max-height: 100%; box-sizing: border-box; padding: min(12px, 6cqh) min(18px, 1.8cqw) !important; gap: min(12px, 1.2cqw); }
#root.sto .st > .so-ban .so-wx > ha-icon { --mdc-icon-size: min(40px, 26cqh); } #root.sto .st > .so-ban .so-wx > span > b { font-size: min(32px, 22cqh) !important; } #root.sto .st > .so-ban .so-wx > span > small { font-size: min(12px, 9cqh) !important; }
#root.sto .st > .so-ban .so-wh i { padding: min(6px, 3cqh) min(8px, .8cqw) !important; gap: 0 !important; } #root.sto .st > .so-ban .so-wh small { font-size: min(11px, 8cqh) !important; } #root.sto .st > .so-ban .so-wh ha-icon { --mdc-icon-size: min(20px, 13cqh); width: auto; height: auto; } #root.sto .st > .so-ban .so-wh em { font-size: min(14px, 10cqh) !important; }
#root.sto .st > .so-ban .so-thm { width: min(34px, 24cqh); height: min(34px, 24cqh); }
@container (max-width: 820px) { #root.sto .st > .so-ban .so-wh i:nth-child(n+4) { display: none !important; } } @container (max-width: 680px) { #root.sto .st > .so-ban .so-wh i:nth-child(n+3) { display: none !important; } } @container (max-width: 560px) { #root.sto .st > .so-ban .so-wh { display: none !important; } }
#root.sto .st > .so-air .so-am { display: block !important; flex: none; align-self: stretch; width: auto; min-height: 6px; } #root.sto .st > .so-air .so-am > i { display: block; z-index: 1; box-sizing: border-box; }
#root.sto .st > .so-rm { padding: 0 clamp(8px, 4cqw, 14px) !important; gap: clamp(6px, 3cqw, 12px) !important; grid-template-columns: min(56px, 80cqh) minmax(0, 1fr) auto !important; align-content: center; }
#root.sto .st > .so-rm .so-ra { width: min(50px, 76cqh) !important; height: min(50px, 76cqh) !important; } #root.sto .st > .so-rm .so-ra ha-icon, #root.sto .st > .so-rm .so-ra svg { --mdc-icon-size: min(26px, 40cqh); max-height: 100%; }
#root.sto .st > .so-rm .so-rt b { font-size: clamp(12px, min(26cqh, 7cqw), 16px); } #root.sto .st > .so-rm .so-rt small { font-size: clamp(10px, 20cqh, 12px); } #root.sto .st > .so-rm .so-rv b { font-size: clamp(16px, min(38cqh, 10cqw), 24px); } #root.sto .st > .so-rm .so-rv small { font-size: clamp(10px, 18cqh, 12px); }
#root.sto .st-g.ed .st-f.no { border-color: #ff5d73 !important; box-shadow: 0 0 0 2px #ff5d7388 inset; }
#root.sto .st > .so-nt, #root.sto .st > .so-gd, #root.sto .st > .so-air { display: flex; flex-direction: column; } #root.sto .st > .so-vc { display: flex; flex-direction: row; align-items: center; }
@container (max-width: 430px) { #root.sto .st-fc { display: none; } }
@container (max-width: 430px) and (min-height: 150px) { #root.sto .st-wx { flex-direction: column; justify-content: center; align-items: stretch; gap: 3cqh; } #root.sto .st-wx .st-fc { display: flex; margin: 0; height: auto; justify-content: space-between; gap: 4px; } #root.sto .st-wx .st-fc i { flex: 1; min-width: 0; padding: 5px 2px; gap: 1px; } #root.sto .st-wx .st-fc i:nth-child(n+4) { display: none; } #root.sto .st-wx .st-fc small { font-size: 10px; } #root.sto .st-wx .st-fc em { font-size: 12px; } #root.sto .st-wx .st-fc ha-icon { --mdc-icon-size: 16px; } }   /* waski, wysoki kafelek Pogoda: prognoza pod temperatura */ @container (max-width: 300px) { #root.sto .st-ra { display: none; } } @container (max-height: 150px) { #root.sto .so-air .so-ap { display: none; } }
#root.sto .st > .so-nt:has(.so-nl.mq), #root.sto.sto-m .st > .so-nt:has(.so-nl.mq) { flex: 1 1 auto; min-height: 0; height: 100%; overflow: hidden; } #root.sto .st .so-nt .so-tabs { overflow-x: auto; overflow-y: hidden; flex-wrap: nowrap; scrollbar-width: none; overscroll-behavior-x: contain; } #root.sto .st .so-nt .so-tabs::-webkit-scrollbar { display: none; } #root.sto .st .so-nt .so-tabs > button { flex: none; white-space: nowrap; }   /* zakladki przewijane w poziomie, gdy sie nie mieszcza */
#root.sto.vwo:not(.vside) #bento { content-visibility: hidden; }   /* otwarty widok zaslania ekran glowny - nie licz go ani nie animuj */
#root.sto .so-nl.mq { scrollbar-width: none; overscroll-behavior: contain; } #root.sto .so-nl.mq::-webkit-scrollbar { display: none; } #root.sto .so-nl.mq.run { overflow: hidden !important; } #root.sto .so-nl.mq.run > * { animation: nlsc var(--nlt, 20s) ease-in-out infinite; will-change: transform; } #root.sto .so-nl.mq.run:hover > *, #root.sto .so-nl.mq.run.hold > * { animation-play-state: paused; } @keyframes nlsc { 0%, 10% { transform: translateY(0); } 48%, 60% { transform: translateY(calc(-1 * var(--nld, 0px))); } 100% { transform: translateY(0); } }   /* powiadomienia przewijane automatycznie */
#root.sto .st > .so-nt .so-nl { flex: 1 1 auto; min-height: 0; overflow: auto; }
#root.sto .st-fu, #root.sto .st-en, #root.sto .st-cv, #root.sto .st-th { display: flex; flex-direction: column; } #root.sto .st-fu .so-fu, #root.sto .st-cvl, #root.sto .st-enl { flex: 1 1 auto; min-height: 0; overflow: auto; scrollbar-width: none; display: flex; flex-direction: column; gap: 6px; }
#root.sto .st-enl > div { display: flex; align-items: center; gap: 10px; background: var(--s-soft); border-radius: 14px; padding: 8px 10px; } #root.sto .st-enl span:nth-child(2) { flex: 1; font-size: 13px; color: var(--s-mut); } #root.sto .st-enl b { font-size: clamp(14px, 9cqh, 20px); font-weight: 500; }
#root.sto .st-cvr { display: flex; align-items: center; gap: 8px; background: var(--s-soft); border-radius: 14px; padding: 6px 8px; } #root.sto .st-cvr > ha-icon { color: var(--s-grn2); } #root.sto .st-cvr span { flex: 1; min-width: 0; display: flex; flex-direction: column; } #root.sto .st-cvr b { font-size: 13px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } #root.sto .st-cvr small { font-size: 11px; color: var(--s-mut); } #root.sto .st-cvr button { border: 0; width: 32px; height: 32px; border-radius: 10px; background: var(--s-card); color: var(--s-ink); display: grid; place-items: center; cursor: pointer; padding: 0; } #root.sto .st-cvr button ha-icon { --mdc-icon-size: 18px; }
#root.sto .st-th { justify-content: space-between; } #root.sto .st-th.heat { box-shadow: inset 0 -4px 0 #f0a04b, var(--s-sh); } #root.sto .st-ths { color: var(--s-mut); font-size: 12px; margin-left: auto; } #root.sto .st-thv { flex: 1; display: flex; align-items: center; justify-content: space-between; gap: 6px; } #root.sto .st-thv span { display: flex; flex-direction: column; align-items: center; } #root.sto .st-thv b { font-size: clamp(20px, min(34cqh, 18cqw), 56px); font-weight: 300; line-height: 1; } #root.sto .st-thv small { font-size: 12px; color: var(--s-mut); } #root.sto .st-thv button { border: 0; width: clamp(34px, 22cqh, 52px); height: clamp(34px, 22cqh, 52px); border-radius: 50%; background: var(--s-soft); color: var(--s-ink); font-size: 22px; cursor: pointer; }
#root.sto .st-md0 { cursor: pointer; } #root.sto .st-md0 .st-mdt b { font-size: clamp(14px, 9cqh, 22px); } #root.sto .st-md0 .st-mdt small { color: var(--s-mut); }
#root.sto .st-md.sw { touch-action: pan-y; position: relative; user-select: none; -webkit-user-select: none; } #root.sto .st-mdd { position: absolute; left: 0; right: 0; bottom: 5px; display: flex; justify-content: center; gap: 5px; pointer-events: none; } #root.sto .st-mdd i { width: 6px; height: 6px; border-radius: 50%; background: currentColor; opacity: .28; transition: opacity .2s, width .2s; } #root.sto .st-mdd i.on { opacity: .85; width: 14px; border-radius: 3px; } #root.sto .st-md.sl-l > :not(.st-mdd) { animation: mdsl .35s ease-out; } #root.sto .st-md.sl-r > :not(.st-mdd) { animation: mdsr .35s ease-out; } @keyframes mdsl { from { transform: translateX(28px); opacity: 0; } } @keyframes mdsr { from { transform: translateX(-28px); opacity: 0; } }   /* Media: kilka grajacych - kropki i przesuniecie */
#root.sto .st-md { display: flex; align-items: center; gap: 4cqw; } #root.sto .st-mdi { flex: none; width: min(80cqh, 40cqw); height: min(80cqh, 40cqw); border-radius: 16px; background-size: cover; background-position: center; background-color: var(--s-soft); display: grid; place-items: center; } #root.sto .st-mdi.e ha-icon { --mdc-icon-size: min(40cqh, 18cqw); color: var(--s-mut); }
#root.sto .st-mdt { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; } #root.sto .st-mdt b { font-size: clamp(13px, min(14cqh, 7cqw), 22px); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } #root.sto .st-mdt small { font-size: 12px; color: var(--s-mut); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
#root.sto .st-mdc { display: flex; gap: 8px; margin-top: 6px; } #root.sto .st-mdc button { border: 0; width: clamp(32px, 20cqh, 46px); height: clamp(32px, 20cqh, 46px); border-radius: 50%; background: var(--s-soft); color: var(--s-ink); display: grid; place-items: center; cursor: pointer; padding: 0; } #root.sto .st-mdc .pp { background: var(--s-grn); color: #fff; }
#root.sto .st-cam { padding: 0 !important; background: #000 !important; cursor: pointer; } #root.sto .st-cam img { width: 100%; height: 100%; object-fit: cover; display: block; } #root.sto .st-camn { position: absolute; left: 10px; bottom: 10px; background: rgba(0,0,0,.55); color: #fff; font-size: 12px; font-weight: 600; padding: 4px 10px; border-radius: 10px; }
#root.sto .st-en1 { display: flex; align-items: center; gap: 4cqw; cursor: pointer; } #root.sto .st-en1 .so-ni { width: min(54cqh, 30cqw); height: min(54cqh, 30cqw); } #root.sto .st-en1 .so-ni ha-icon { --mdc-icon-size: min(30cqh, 16cqw); } #root.sto .st-e1t { display: flex; flex-direction: column; min-width: 0; } #root.sto .st-e1t small { font-size: clamp(10px, 14cqh, 14px); color: var(--s-mut); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } #root.sto .st-e1t b { font-size: clamp(14px, min(26cqh, 12cqw), 32px); font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } #root.sto .st-en1.on { background: var(--s-mint2) !important; }
#root.sto .st > .so-st { display: flex; flex-direction: column; } #root.sto .st > .so-st .so-sl { flex: 1 1 auto; min-height: 0; overflow: auto; scrollbar-width: none; }
#root.sto.sto-sv #bnav, #root.sto.sto-sv #stopop { display: none !important; } #root.sto.sto-sv #bento { padding: 3vh 3vw !important; }
#root.sto.sto-sv.svbg { background: #0b1322 !important; } #root.sto.sto-sv.svbg #bento { background: transparent !important; } #root.sto.sto-sv.svbg #sky, #root.sto.sto-sv.svbg #fx { display: block !important; }
#root.sto.sto-sv.svbg .st > .so-k { background: color-mix(in srgb, var(--s-card) 62%, transparent) !important; box-shadow: 0 16px 40px rgba(0,0,0,.25) !important; } #root.sto.sto-sv.svbg .st > .st-dk { background: color-mix(in srgb, var(--s-grn) 55%, transparent) !important; }
#root.sto.sto-sv .st-clk .st-tm { font-size: min(60cqh, 26cqw); } #root.sto.sto-sv .st > .st-clk, #root.sto.sto-sv .st > .st-alr { background: transparent !important; box-shadow: none !important; } #root.sto.sto-sv .st-clk .st-tm, #root.sto.sto-sv .st-clk .st-hl, #root.sto.sto-sv .st-clk .st-dt { text-shadow: 0 2px 24px rgba(0,0,0,.35); } #root.sto.sto-sv .st-clk, #root.sto.sto-sv.svbg .st-clk { background: transparent !important; box-shadow: none !important; }
#root.sto .st-alr { display: flex; align-items: center; overflow: hidden; padding: 0 !important; background: transparent !important; box-shadow: none !important; border: 0 !important; } #root.sto .st-alt { display: flex; gap: 14px; justify-content: center; align-items: center; width: 100%; } #root.sto .st-alt.mq { width: max-content; justify-content: flex-start; animation: stmq var(--mqd, 20s) linear infinite; }
@keyframes stmq { to { transform: translateX(calc(-50% - 7px)); } }
#root.sto .st-alt .so-n { flex: none; width: min(340px, 80vw); background: var(--s-card); } #root.sto .st-alt .so-n.w2 { box-shadow: inset 4px 0 0 #ff5d73, var(--s-sh); }
#root.sto .st-alr0 { justify-content: center; gap: 10px; font-size: clamp(13px, 20cqh, 20px); color: var(--s-mut); } #root.sto .st-alr0 ha-icon { color: var(--s-on); --mdc-icon-size: clamp(20px, 30cqh, 32px); }
#root .mpw { position: relative; display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 6px 0 4px; overflow: hidden; border-radius: 22px; } #root .mpbg { position: absolute; inset: -40px; background-size: cover; background-position: center; filter: blur(40px) saturate(1.3); opacity: .35; z-index: 0; } #root .mpw > * { position: relative; z-index: 1; }
#root .mpart { width: min(280px, 68vw); aspect-ratio: 1; border-radius: 22px; background-size: cover; background-position: center; box-shadow: 0 18px 44px rgba(0,0,0,.4); display: grid; place-items: center; } #root .mpart.e { background: rgba(127,127,127,.15); box-shadow: none; } #root .mpart.e ha-icon { --mdc-icon-size: 96px; opacity: .5; }
#root .mpin { width: 100%; text-align: center; display: flex; flex-direction: column; gap: 3px; min-width: 0; } #root .mpin small { font-size: 12px; opacity: .7; } #root .mpin b { font-size: 20px; font-weight: 600; } #root .mpin > span { font-size: 14px; opacity: .8; } #root .mpin .st-mq { display: block; overflow: hidden; white-space: nowrap; } #root .mpin .st-mq > span { display: inline-block; } #root .mpin .st-mq.run > span { animation: stmq2 var(--mqd, 8s) ease-in-out infinite alternate; }
#root .mppr { width: 100%; height: 5px; border-radius: 3px; background: rgba(127,127,127,.25); overflow: hidden; } #root .mppr i { display: block; height: 100%; background: var(--a); border-radius: 3px; transition: width 1s linear; } #root .mpti { width: 100%; display: flex; justify-content: space-between; font-size: 11px; opacity: .7; margin-top: -6px; font-variant-numeric: tabular-nums; }
#root .mpctl { display: flex; align-items: center; justify-content: center; gap: 14px; } #root .mpctl button, #root .mpvol button, #root .mpft button { border: 0; width: 48px; height: 48px; border-radius: 50%; background: rgba(127,127,127,.16); color: inherit; display: grid; place-items: center; cursor: pointer; padding: 0; } #root .mpctl button.pp { width: 66px; height: 66px; background: var(--a); color: #fff; --mdc-icon-size: 32px; } #root .mpctl button.sm { width: 38px; height: 38px; background: transparent; opacity: .55; } #root .mpctl button.sm.on { opacity: 1; color: var(--a); }
#root .mpvol { width: 100%; display: flex; align-items: center; gap: 10px; } #root .mpvol input { flex: 1; } #root .mpvol em { font-style: normal; font-size: 12px; opacity: .7; min-width: 38px; text-align: right; } #root .mpvol button { width: 38px; height: 38px; }
#root .mpft { width: 100%; display: flex; align-items: center; gap: 10px; } #root .mpft select { flex: 1; min-width: 0; padding: 9px 10px; border-radius: 12px; border: 0; background: rgba(127,127,127,.16); color: inherit; font: inherit; font-size: 13px; } #root .mpft button { width: 42px; height: 42px; } #root .mpft button.on { color: var(--a); }
#root.sto .st-mq { display: block; overflow: hidden; white-space: nowrap; text-overflow: clip !important; } #root.sto .st-mq > span { display: inline-block; white-space: nowrap; }
#root.sto .st-mq.run > span { animation: stmq2 var(--mqd, 8s) ease-in-out infinite alternate; } @keyframes stmq2 { 0%, 18% { transform: translateX(0); } 82%, 100% { transform: translateX(var(--mqx, 0)); } }
#root.sto .st-mq:not(.run) > span { overflow: hidden; text-overflow: ellipsis; max-width: 100%; }
#root.sto .st-f { border-width: 1px !important; border-radius: 20px; } #root.sto .st.sel .st-f { border-width: 1.5px !important; box-shadow: none !important; }
#root.sto .st-f span { left: 5px !important; top: 5px !important; font-size: 10px !important; padding: 2px 6px !important; border-radius: 7px !important; gap: 4px !important; opacity: .9; max-width: calc(100% - 10px) !important; }
#root.sto .st-f small { font-size: 9px; } @container (max-height: 90px) { #root.sto .st-f small { display: none; } } @container (max-width: 150px) { #root.sto .st-f small { display: none; } }
@container (max-height: 60px) { #root.sto .st:not(.sel) .st-f span { display: none; } }
#root.sto .st-z { right: 3px !important; bottom: 3px !important; width: 14px !important; height: 14px !important; border-right-width: 2px !important; border-bottom-width: 2px !important; border-radius: 0 0 12px 0 !important; }
#root.sto .st-f .st-z { position: absolute; border: 0 !important; border-radius: 0 !important; width: 22px !important; height: 22px !important; right: auto !important; bottom: auto !important; z-index: 2; touch-action: none; }
#root.sto .st-f .st-z::after { content: ''; position: absolute; background: #67c8f9; border-radius: 2px; box-shadow: 0 0 0 1px rgba(8,16,30,.55); }
#root.sto .st.sel .st-f .st-z::after { background: #ffc861; }
#root.sto .st-f .h-n, #root.sto .st-f .h-s { left: calc(50% - 16px) !important; width: 32px !important; cursor: ns-resize; } #root.sto .st-f .h-n { top: -6px; } #root.sto .st-f .h-s { top: auto; bottom: -6px !important; }
#root.sto .st-f .h-n::after, #root.sto .st-f .h-s::after { left: 6px; right: 6px; top: 9px; height: 4px; }
#root.sto .st-f .h-e, #root.sto .st-f .h-w { top: calc(50% - 16px); height: 32px !important; cursor: ew-resize; } #root.sto .st-f .h-w { left: -6px !important; } #root.sto .st-f .h-e { left: auto !important; right: -6px !important; }
#root.sto .st-f .h-e::after, #root.sto .st-f .h-w::after { top: 6px; bottom: 6px; left: 9px; width: 4px; }
#root.sto .st-f .h-nw, #root.sto .st-f .h-ne, #root.sto .st-f .h-sw, #root.sto .st-f .h-se { width: 20px !important; height: 20px !important; } #root.sto .st-f .h-nw::after, #root.sto .st-f .h-ne::after, #root.sto .st-f .h-sw::after, #root.sto .st-f .h-se::after { width: 9px; height: 9px; border-radius: 50%; top: 5px; left: 5px; }
#root.sto .st-f .h-nw { left: -5px !important; top: -5px; cursor: nwse-resize; } #root.sto .st-f .h-se { left: auto !important; right: -5px !important; top: auto; bottom: -5px !important; cursor: nwse-resize; }
#root.sto .st-f .h-ne { left: auto !important; right: -5px !important; top: -5px; cursor: nesw-resize; } #root.sto .st-f .h-sw { left: -5px !important; top: auto; bottom: -5px !important; cursor: nesw-resize; }
#root.sto .st-g.ed .st { overflow: visible; } #root.sto .st.sel { z-index: 6; }
#root.sto .st.st-bg0 > .so-k { background: transparent !important; box-shadow: none !important; border-color: transparent !important; backdrop-filter: none !important; -webkit-backdrop-filter: none !important; }
#root.sto .st.st-bgc > .so-k { background: var(--tbg) !important; } #root.sto .st.st-nb > .so-k { border: 0 !important; } #root.sto .st.st-ns > .so-k { box-shadow: none !important; } #root.sto .st.st-rd > .so-k { border-radius: var(--trad) !important; }
#root.sto .st.st-sc > .so-k { inset: auto !important; left: 0 !important; top: 0 !important; width: calc(100% / var(--tz)) !important; height: calc(100% / var(--tz)) !important; transform: scale(var(--tz)); transform-origin: 0 0; }
#root.sto .st.st-hid > .so-k { opacity: .3; filter: grayscale(1); } #root.sto .st.st-hid .st-f span::after { content: 'ukryty'; margin-left: 4px; color: #ffc861; }
#root.sto .st[data-ta] > .so-k { cursor: pointer; }
#root.sto .st-ga, #root.sto .st-gr, #root.sto .st-pp, #root.sto .st-al2, #root.sto .st-sl, #root.sto .st-td, #root.sto .st-tm2, #root.sto .st-tx { display: flex; flex-direction: column; }
#root.sto .st-gas { flex: 1; min-height: 0; width: 100%; } #root.sto .st-gav { font-size: 20px; font-weight: 300; fill: var(--s-ink); } #root.sto .st-gau { font-size: 7px; fill: var(--s-mut); }
#root.sto .st-grv { font-style: normal; margin-left: auto; font-size: clamp(13px, 12cqh, 22px); font-weight: 300; } #root.sto .st-grb { flex: 1; min-height: 0; display: flex; flex-direction: column; } #root.sto .st-grb .spk { flex: 1; min-height: 0; width: 100%; } #root.sto .st-grb .spk text { fill: var(--s-mut); font-size: 9px; } #root.sto .st-grb .spk .gl2 { stroke: var(--s-soft); } #root.sto .st-grb .mm { display: flex; justify-content: space-between; font-size: 11px; color: var(--s-mut); }
#root.sto .st-ppl { flex: 1; min-height: 0; display: flex; gap: 10px; overflow-x: auto; scrollbar-width: none; align-items: center; } #root.sto .st-pi { flex: none; border: 0; background: transparent; color: inherit; display: flex; flex-direction: column; align-items: center; gap: 3px; cursor: pointer; min-width: 64px; font: inherit; }
#root.sto .st-pa { width: clamp(34px, 34cqh, 64px); height: clamp(34px, 34cqh, 64px); border-radius: 50%; background-size: cover; background-position: center; background-color: var(--s-soft); display: grid; place-items: center; font-weight: 700; filter: grayscale(.8); opacity: .65; box-shadow: 0 0 0 3px transparent; } #root.sto .st-pi.on .st-pa { filter: none; opacity: 1; box-shadow: 0 0 0 3px var(--s-grn2); } #root.sto .st-pi b { font-size: 12.5px; } #root.sto .st-pi small { font-size: 11px; color: var(--s-mut); }
#root.sto .st-als { margin-left: auto; display: flex; align-items: center; gap: 5px; font-size: 12.5px; font-weight: 600; } #root.sto .st-als ha-icon { --mdc-icon-size: 18px; } #root.sto .st-al2.trg { box-shadow: inset 0 0 0 2px #ff5d73, var(--s-sh) !important; }
#root.sto .st-alc { flex: 1; min-height: 0; display: flex; flex-direction: column; align-items: center; gap: 4px; } #root.sto .st-ald { font-size: 18px; letter-spacing: .3em; color: var(--s-mut); } #root.sto .st-alk { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px; width: min(100%, 220px); flex: 1; min-height: 0; } #root.sto .st-alk button { border: 0; border-radius: 10px; background: var(--s-soft); color: var(--s-ink); font: inherit; font-size: 15px; cursor: pointer; }
#root.sto .st-alb { display: flex; gap: 6px; margin-top: auto; padding-top: 6px; } #root.sto .st-alb button { flex: 1; border: 0; border-radius: 12px; padding: 9px 4px; background: var(--s-soft); color: var(--s-ink); font: inherit; font-size: 13px; font-weight: 600; cursor: pointer; } #root.sto .st-alb button.on { background: var(--s-grn); color: #fff; }
#root.sto .st-slv { font-style: normal; margin-left: auto; font-size: clamp(13px, 16cqh, 20px); font-weight: 500; } #root.sto .st-sl input[type=range] { -webkit-appearance: none; appearance: none; width: 100%; height: clamp(14px, 22cqh, 34px); border-radius: 99px; margin-top: auto; background: linear-gradient(90deg, var(--s-grn2) var(--sp, 0%), var(--s-soft) var(--sp, 0%)); outline: 0; cursor: pointer; }
#root.sto .st-sl input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; width: clamp(14px, 22cqh, 34px); height: clamp(14px, 22cqh, 34px); border-radius: 50%; background: #fff; box-shadow: 0 2px 8px rgba(0,0,0,.3); }
#root.sto .st-tdl, #root.sto .st-tml { flex: 1; min-height: 0; overflow: auto; scrollbar-width: none; display: flex; flex-direction: column; gap: 5px; } #root.sto .st-tdi { display: flex; align-items: center; gap: 10px; border: 0; background: var(--s-soft); color: var(--s-ink); border-radius: 12px; padding: 8px 10px; font: inherit; font-size: 13px; text-align: left; cursor: pointer; } #root.sto .st-tdi i { flex: none; width: 16px; height: 16px; border-radius: 50%; border: 2px solid var(--s-grn2); } #root.sto .st-tdi.done { opacity: .4; text-decoration: line-through; } #root.sto .st-tdi.done i { background: var(--s-grn2); }
#root.sto .st-tmi { display: flex; align-items: center; gap: 8px; background: var(--s-soft); border-radius: 12px; padding: 6px 8px; } #root.sto .st-tmi > span { flex: 1; min-width: 0; display: flex; flex-direction: column; } #root.sto .st-tmi b { font-size: 12.5px; } #root.sto .st-tmr { font-style: normal; font-size: clamp(16px, 18cqh, 26px); font-weight: 300; font-variant-numeric: tabular-nums; } #root.sto .st-tmi.on .st-tmr { color: var(--s-grn2); } #root.sto .st-tmi button { border: 0; width: 32px; height: 32px; border-radius: 50%; background: var(--s-card); color: var(--s-ink); display: grid; place-items: center; cursor: pointer; padding: 0; }
#root.sto .st-tx { overflow: auto; scrollbar-width: none; gap: 4px; } #root.sto .st-tx h3 { margin: 0; font-size: clamp(16px, 22cqh, 30px); font-weight: 600; } #root.sto .st-tx h4 { margin: 0; font-size: 14px; color: var(--s-mut); } #root.sto .st-tx p { margin: 0; font-size: clamp(12px, 12cqh, 16px); line-height: 1.4; }
#root.sto #vb .so-tv { height: calc(100vh - 120px); min-height: 420px; } #root.sto.sto-m #vb .so-tv { height: auto; }
#root.sto .st.st-drag { z-index: 40 !important; opacity: .9; transition: none !important; } #root.sto .st.st-drag .st-f { box-shadow: 0 18px 40px rgba(0,0,0,.45); }
#root.sto .st-gh { border: 2px dashed #67c8f9; border-radius: 20px; background: rgba(103,200,249,.12); pointer-events: none; z-index: 2; } #root.sto .st-gh.sw { border-color: #ffc861; background: rgba(255,200,97,.14); } #root.sto .st-gh.no { border-color: #ff5d73; background: rgba(255,93,115,.12); }
#root.sto .st > .st-md { padding: min(14px, 9cqh) min(16px, 5cqw) !important; gap: min(16px, 4cqw) !important; }
#root.sto .st > .st-md .st-mdi { width: min(84cqh, 36cqw) !important; height: min(84cqh, 36cqw) !important; border-radius: min(16px, 9cqh) !important; }
#root.sto .st > .st-md .st-mdt { justify-content: center; gap: 1px; } #root.sto .st > .st-md .st-mdt b { font-size: clamp(11px, min(16cqh, 7cqw), 22px) !important; } #root.sto .st > .st-md .st-mdt small { font-size: clamp(9px, 10cqh, 13px) !important; }
#root.sto .st > .st-md .st-mdc { margin-top: min(6px, 3cqh) !important; gap: min(8px, 2cqw) !important; } #root.sto .st > .st-md .st-mdc button { width: clamp(24px, 26cqh, 46px) !important; height: clamp(24px, 26cqh, 46px) !important; } #root.sto .st > .st-md .st-mdc ha-icon { --mdc-icon-size: clamp(14px, 14cqh, 24px); }
@container (max-height: 120px) { #root.sto .st > .st-md .st-mdt > small:first-child { display: none; } }
@container (max-height: 84px) { #root.sto .st > .st-md .st-mdt { flex-direction: row; align-items: center; gap: 8px; } #root.sto .st > .st-md .st-mdt > small { display: none; } #root.sto .st > .st-md .st-mdt > b { flex: 1; min-width: 0; } #root.sto .st > .st-md .st-mdc { margin: 0 !important; } #root.sto .st > .st-md .st-mdc button:not(.pp) { display: none; } }
@container (max-width: 240px) { #root.sto .st > .st-md .st-mdi { display: none; } }
@container (max-width: 150px) { #root.sto .st > .st-md .st-mdc button:not(.pp) { display: none; } }
@container (max-width: 330px) and (min-height: 150px) { #root.sto .st > .so-ban, #root.sto.sto-m .st > .so-ban { grid-template-columns: 1fr !important; grid-template-areas: "h" "c" !important; justify-items: center; align-content: center; gap: 2cqh !important; padding: 8px !important; flex-direction: column !important; justify-content: center !important; align-items: center !important; }
  #root.sto .st > .so-ban > .so-wx, #root.sto .st > .so-ban > .so-thm { display: none !important; } #root.sto .st > .so-ban .so-hs { width: min(96px, 46cqh) !important; height: min(78px, 37cqh) !important; }
  #root.sto .st > .so-ban .so-clk { align-items: center !important; text-align: center; } #root.sto .st > .so-ban .so-clk b { font-size: min(44px, 21cqw, 20cqh) !important; } #root.sto .st > .so-ban .so-clk small { font-size: min(12px, 7cqw) !important; margin-top: 2px; } #root.sto .st > .so-ban .so-clk .so-hl { font-size: min(12px, 7cqw) !important; } }
#root.sto .st .wfx { overflow: hidden; border-radius: inherit; } #root.sto .st .wfx .sn { animation-name: sntile; } #root.sto .st .wfx .dr { animation-name: drtile; }   /* animacja pogody w kafelku: przez cala wysokosc */
@keyframes sntile { from { top: -6px; transform: translateX(0); } to { top: 104%; transform: translateX(16px); } } @keyframes drtile { from { top: -26px; transform: translateX(0); } to { top: 104%; transform: translateX(-16px); } }
#root.sto .st .wfx .cl { height: 46%; } #root.sto .st .wfx .sun { width: 80%; right: -20%; top: -20%; }
#root.sto .st > .so-ban.so-ch, #root.sto.sto-m .st > .so-ban.so-ch { justify-content: center; align-items: center !important; grid-template-areas: "h c" !important; grid-template-columns: auto auto !important; } #root.sto .st > .so-ban.so-ch .so-clk { align-items: center !important; text-align: center; } #root.sto .st > .so-ban.so-ch .so-clk b { font-size: min(72px, 46cqh, 17cqw) !important; }
@container (max-width: 330px) and (min-height: 150px) { #root.sto .st > .so-ban.so-ch, #root.sto.sto-m .st > .so-ban.so-ch { grid-template-areas: "h" "c" !important; grid-template-columns: 1fr !important; flex-direction: column !important; } #root.sto .st > .so-ban.so-ch .so-clk b { font-size: min(44px, 21cqw, 20cqh) !important; } }
#root.sto button.so-sn { width: 100%; border: 0; background: var(--s-soft); color: inherit; font: inherit; text-align: left; cursor: pointer; } #root.sto button.so-sn:active { filter: brightness(1.15); } #root.sto .so-sn .so-sgo { margin-left: auto; flex: none; color: var(--s-mut); --mdc-icon-size: 18px; }
/* komputer: tresc wysrodkowana, marginesy po bokach (--pcx liczone w skrypcie) */
#root.sto.sto-pc #bento { padding-left: calc(var(--pcx) + 100px) !important; padding-right: calc(var(--pcx) + 20px) !important; } #root.sto.sto-pc #bnav { left: calc(var(--pcx) + 18px) !important; }
#root.sto.sto-pc #vw, #root.bn.sto.sto-pc #vw { padding-left: calc(var(--pcx) + 84px) !important; padding-right: var(--pcx) !important; }
#root.sto .st > .so-ban.so-one, #root.sto.sto-m .st > .so-ban.so-one { display: grid !important; grid-template-columns: 1fr !important; grid-template-areas: none !important; place-items: center !important; justify-content: center !important; } #root.sto .st > .so-ban.so-one > * { grid-area: auto !important; margin: 0 auto !important; }   /* Baner z jedna czescia: na srodku */
/* edytor */
#root.sto .st-g.ed .st > :not(.st-f) { pointer-events: none !important; }
#root.sto .st-grid { position: absolute; inset: 0; pointer-events: none; background-image: linear-gradient(to right, rgba(120,170,230,.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(120,170,230,.16) 1px, transparent 1px); background-size: calc((100% + 12px) / var(--c)) calc((100% + 12px) / var(--r)); }
#root.sto .st-g.m .st-grid { background-size: calc((100% + 12px) / var(--c)) calc(var(--rh, 44px) + 12px); }
#root.sto .st-f { position: absolute; inset: 0; z-index: 5; border: 2px solid rgba(103,170,249,.85); border-radius: 22px; background: rgba(10,20,40,.18); cursor: grab; touch-action: none; pointer-events: auto !important; } #root.sto .st.sel .st-f { border-color: #ffc861; box-shadow: 0 0 0 2px #ffc861; background: rgba(255,200,97,.08); }
#root.sto .st-f span { position: absolute; left: 8px; top: 8px; background: rgba(8,16,30,.85); color: #fff; font-size: 12px; font-weight: 600; padding: 4px 8px; border-radius: 10px; display: flex; gap: 6px; align-items: center; max-width: calc(100% - 16px); overflow: hidden; white-space: nowrap; } #root.sto .st-f small { opacity: .7; font-weight: 500; }
#root.sto .st-z { position: absolute; right: 4px; bottom: 4px; width: 22px; height: 22px; border-right: 4px solid #67c8f9; border-bottom: 4px solid #67c8f9; border-radius: 0 0 14px 0; cursor: nwse-resize; }
#root.sted #bnav { display: none !important; } #root.sto.sted:not(.sto-m) #bento { padding-left: 16px !important; } #root.sto.sted #bento { padding-bottom: 100px !important; }
#root.sto .so-ndo { display: block; font-size: 13px; font-weight: 400; opacity: .7; margin-top: 6px; font-family: inherit; }
/* Aurora Studio na telefonie: jedna kolumna, dolny pasek nawigacji */
#root.sto.sto-m #bento { position: absolute; inset: 0; display: block !important; padding: calc(env(safe-area-inset-top, 0px) + 12px) 12px calc(env(safe-area-inset-bottom, 0px) + 96px) !important; overflow-y: auto !important; overflow-x: hidden; z-index: 2; }
#root.sto.sto-m .so { display: flex; flex-direction: column; gap: 14px; height: auto; } #root.sto.sto-m .so-main { overflow: visible; gap: 14px; } #root.sto.sto-m .so-side { gap: 14px; }
#root.sto.sto-m .so-ban { grid-template-columns: 1fr auto; grid-template-areas: "t th" "c c" "w w"; gap: 12px 10px; padding: 18px; } #root.sto.sto-m .so-bt { grid-area: t; } #root.sto.sto-m .so-thm { grid-area: th; } #root.sto.sto-m .so-clk { grid-area: c; align-items: flex-start; } #root.sto.sto-m .so-wx { grid-area: w; padding: 10px 12px; }
#root.sto.sto-m .so-ban h1 { font-size: 19px; } #root.sto.sto-m .so-clk b { font-size: 46px; } #root.sto.sto-m .so-clk small { font-size: 12px; } #root.sto.sto-m .so-wx { padding: 14px 18px !important; gap: 16px; } #root.sto.sto-m .so-wx > ha-icon { --mdc-icon-size: 46px; width: 50px; height: 50px; } #root.sto.sto-m .so-wx > span:not(.so-wh) b { font-size: 34px; } #root.sto.sto-m .so-wx > span:not(.so-wh) small { font-size: 13px; white-space: normal; } #root.sto.sto-m .so-wh i { padding: 5px 6px; } #root.sto.sto-m .so-wh ha-icon { --mdc-icon-size: 18px !important; width: 20px !important; height: 20px !important; }
#root.sto .so-psw { display: flex; gap: 4px; background: var(--s-soft); border-radius: 16px; padding: 4px; flex: 1; } #root.sto .so-psw button { display: flex; align-items: center; justify-content: center; text-align: center; flex: 1; border: 0; background: transparent; color: var(--s-mut); font: inherit; font-size: 14px; font-weight: 600; padding: 9px 6px; border-radius: 12px; cursor: pointer; } #root.sto .so-psw button.on { background: var(--s-grn); color: #fff; }
#root.sto.sto-m .so-nt .so-cal { margin-top: 12px; } #root.sto.sto-m .so-nt .so-sh { gap: 10px; }
#root.sto.sto-m .so-rg { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; } #root.sto.sto-m .so-rm { grid-template-columns: 40px minmax(0, 1fr); grid-template-rows: auto auto; gap: 6px 10px; padding: 10px; } #root.sto.sto-m .so-ra { width: 40px; height: 40px; border-radius: 12px; } #root.sto.sto-m .so-rv { grid-column: 1 / -1; flex-direction: row; align-items: baseline; gap: 8px; } #root.sto.sto-m .so-rv b { font-size: 20px; }
#root.sto.sto-m .so-r3 { display: flex; flex-direction: column; min-height: 0; gap: 14px; } #root.sto.sto-m .so-lg { grid-template-columns: repeat(2, minmax(0, 1fr)); grid-auto-rows: auto; } #root.sto.sto-m .so-sw .so-tg { display: none; } #root.sto.sto-m .so-lt .so-h { flex-wrap: wrap; }
#root.sto.sto-m .so-nt { flex: none; } #root.sto.sto-m .so-nl { overflow: visible; } #root.sto.sto-m .so-ch h2 { font-size: 22px; }
#root.sto.sto-m #bnav { top: auto !important; left: 10px !important; right: 10px !important; bottom: calc(env(safe-area-inset-bottom, 0px) + 10px) !important; width: auto !important; height: 62px; flex-direction: row !important; justify-content: flex-start; padding: 0 10px !important; overflow-x: auto; overflow-y: hidden; border-radius: 31px; } #root.sto.sto-m #bnav { max-width: none !important; gap: 0 !important; padding: 0 6px !important; justify-content: space-between !important; overflow: hidden !important; } #root.sto.sto-m #bnav .bi { flex: 1 1 0 !important; width: auto !important; min-width: 0 !important; max-width: 50px; height: 44px !important; } #root.sto.sto-m #bnav .bi ha-icon { --mdc-icon-size: 21px; } #root.sto.sto-m #bnav .bi.bo { margin: 0 !important; }
#root.sto.sto-m #vw { padding-left: 0; padding-bottom: 80px; } #root.sto.sto-m #vw .vh, #root.sto.sto-m #vw .vb { padding-left: 12px !important; padding-right: 12px !important; max-width: none !important; } #root.sto.sto-m #vw .vb:not(.tvm) > .vc { max-width: none !important; flex-basis: 100% !important; }
#root.sto.sto-m .so-pop { left: 12px; right: 12px; top: auto; bottom: calc(env(safe-area-inset-bottom, 0px) + 82px); }
@media (max-width: 1180px) { #root.sto .so { grid-template-columns: 1fr; } #root.sto .so-r2 { grid-template-columns: 1fr 1fr; } #root.sto .so-cl { grid-column: 1 / -1; } }
/*</STUDIO>*/
/* widoki i panele w stylu ekranu glownego (tylko uklad Kafelki; w Pulse bez zmian) */
#root.bn #vw .gl, #root.bn #vw .vc, #root.bn #sh.gl, #root.bn #rmn.gl, #root.bn #sh .vc { background: linear-gradient(160deg, rgba(255,255,255,.075), rgba(255,255,255,.03)) !important; border: 1px solid rgba(255,255,255,.1) !important; border-radius: 22px !important; box-shadow: 0 14px 34px rgba(0,0,0,.28) !important; -webkit-backdrop-filter: none !important; backdrop-filter: none !important; }
#root.bn #sh.gl, #root.bn #rmn.gl, #root.bn #menu { background: linear-gradient(160deg, rgba(20,28,48,.94), rgba(10,14,28,.96)) !important; }
#root.bn #vw .vc h4, #root.bn #sh .vc h4, #root.bn #sh h2, #root.bn #rmn h3, #root.bn #menu h3 { font-size: 11.5px; letter-spacing: .2em; text-transform: uppercase; font-weight: 500; opacity: .6; }
#root.bn #vw .vh .ti { font-size: 22px; font-weight: 300; letter-spacing: .38em; text-transform: uppercase; }
#root.bn #vw .row, #root.bn #sh .row { background: rgba(255,255,255,.055) !important; border: 1px solid rgba(255,255,255,.08) !important; border-radius: 14px; }
#root.bn #vw .row.on, #root.bn #sh .row.on { background: color-mix(in srgb, var(--a) 20%, rgba(255,255,255,.05)) !important; border-color: color-mix(in srgb, var(--a) 45%, transparent) !important; }
#root.bn #vw .kv div, #root.bn #sh .kv div { background: rgba(255,255,255,.055); border-radius: 12px; }
#root.bn #vw .chip.gl, #root.bn #sh .chip.gl { border-radius: 14px !important; }
#root.bn #vw .bk, #root.bn #vw .vh .ic { background: rgba(255,255,255,.07) !important; border: 1px solid rgba(255,255,255,.1) !important; box-shadow: none !important; }
#root.bn #vw .thm button, #root.bn #vw .tabs button, #root.bn #vw .sg button, #root.bn #vw .mpsr button, #root.bn #sh .lp { border-radius: 12px; border: 1px solid rgba(255,255,255,.1); background: rgba(255,255,255,.055); }
#root.bn #vw .thm button.on, #root.bn #vw .tabs button.on, #root.bn #vw .sg button.on, #root.bn #vw .mpsr button.on, #root.bn #sh .lp.on { background: color-mix(in srgb, var(--a) 24%, rgba(255,255,255,.05)); border-color: color-mix(in srgb, var(--a) 50%, transparent); }
/*<STUDIO>*/
/* Aurora Studio: widoki, panele i okna w stylu ekranu glownego (biale / ciemne karty, blekitne akcenty, miejsce na boczny pasek) */
#root.bn.sto { --a: var(--s-grn2) !important; --b: var(--s-mint) !important; --c: var(--s-or) !important; }
#root.bn.tb.bn.sto #vw, #root.bn.sto #vw { background: var(--s-bg) !important; -webkit-backdrop-filter: none !important; backdrop-filter: none !important; color: var(--s-ink); padding-left: 84px; }
#root.bn.sto #vw .vh .ti { font-size: 30px; font-weight: 500; letter-spacing: -.01em; text-transform: none; }
#root.bn.sto #vw .gl, #root.bn.sto #vw .vc, #root.bn.sto #sh.gl, #root.bn.sto #rmn.gl, #root.bn.sto #sh .vc, #root.bn.sto #menu { background: var(--s-card) !important; border: 1px solid var(--s-bd) !important; box-shadow: var(--s-sh) !important; color: var(--s-ink); -webkit-backdrop-filter: none !important; backdrop-filter: none !important; border-radius: 24px !important; }
#root.bn.sto #vw .vc .gl, #root.bn.sto #vw .vc .row, #root.bn.sto #sh .row, #root.bn.sto #vw .kv div, #root.bn.sto #sh .kv div, #root.bn.sto #vw .chip.gl { background: var(--s-soft) !important; border: 1px solid transparent !important; box-shadow: none !important; }
#root.bn.sto #vw .row.on, #root.bn.sto #sh .row.on, #root.bn.sto #vw .vc .gl.on { background: var(--s-mint2) !important; border-color: color-mix(in srgb, var(--s-grn2) 30%, transparent) !important; }
#root.bn.sto #vw .bk, #root.bn.sto #vw .vh .ic { background: var(--s-card) !important; border: 1px solid var(--s-bd) !important; box-shadow: var(--s-sh) !important; color: var(--s-ink) !important; }
#root.bn.sto #vw .thm button, #root.bn.sto #vw .tabs button, #root.bn.sto #vw .sg button, #root.bn.sto #vw .mpsr button, #root.bn.sto #sh .lp, #root.bn.sto #vw .vc button.gl { background: var(--s-soft) !important; border: 1px solid transparent !important; color: var(--s-ink); }
#root.bn.sto #vw .thm button.on, #root.bn.sto #vw .tabs button.on, #root.bn.sto #vw .sg button.on, #root.bn.sto #vw .mpsr button.on, #root.bn.sto #sh .lp.on { background: var(--s-grn) !important; color: #fff !important; border-color: transparent !important; }
#root.bn.sto #vw .vc h4, #root.bn.sto #sh .vc h4 { letter-spacing: .02em; text-transform: none; font-size: 17px; font-weight: 600; opacity: 1; color: var(--s-ink); }
#root.bn.sto #sh.gl, #root.bn.sto #rmn.gl, #root.bn.sto #menu { background: var(--s-card) !important; }
#root.bn.sto #ov .bd { background: rgba(10,20,35,.35) !important; -webkit-backdrop-filter: blur(4px) !important; backdrop-filter: blur(4px) !important; }
#root.bn.sto:not(.sto-d) #vw input[type=range] { accent-color: var(--s-grn2); }
#root.bn.sto #vw .row .sw, #root.bn.sto #sh .row .sw { background: color-mix(in srgb, var(--s-mut) 38%, transparent); } #root.bn.sto #vw .row.on .sw, #root.bn.sto #sh .row.on .sw { background: var(--s-grn2); }
#root.bn.sto:not(.sto-d) #vw .bp, #root.bn.sto:not(.sto-d) #sh .bp { color: #8a5a12 !important; background: #fde7c3 !important; }
#root.bn.sto:not(.sto-d) #vw .vc svg text { fill: var(--s-mut); }
#root.bn.sto #sh:not(.shs):not(.shl) { left: 50% !important; right: auto !important; top: 50% !important; bottom: auto !important; width: min(520px, 86vw) !important; max-height: min(84vh, 720px) !important; transform: translate(-50%, -50%); border-radius: 28px !important; padding: 22px 24px 24px !important; animation: stopop .24s cubic-bezier(.2,.9,.3,1) both !important; }
#root.bn.sto #sh:not(.shs):not(.shl).out { animation: stopopo .18s ease-in both !important; }
@keyframes stopop { from { opacity: 0; transform: translate(-50%, -46%) scale(.96); } to { opacity: 1; transform: translate(-50%, -50%) scale(1); } } @keyframes stopopo { to { opacity: 0; transform: translate(-50%, -48%) scale(.97); } }
#root.bn.sto #sh h2 { font-size: 22px; font-weight: 600; letter-spacing: 0; text-transform: none; opacity: 1; color: var(--s-ink); }
#root.bn.sto #sh .mpc button { background: var(--s-soft) !important; border-radius: 16px !important; color: var(--s-ink); }
#root.bn.sto #sh .rng { accent-color: var(--s-grn2); } #root.bn.sto #sh .rng.br { background: linear-gradient(90deg, color-mix(in srgb, var(--s-mut) 30%, transparent), #ffcf6a) !important; }
#root.bn.sto.shso #bento { opacity: 1; pointer-events: auto; }
#root.bn.sto #vw .so-del { margin-left: auto; width: 36px; height: 36px; border-radius: 50%; border: 0; background: transparent; color: var(--s-mut); display: grid; place-items: center; cursor: pointer; }
#root.bn.sto #vw .so-bdf { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-top: 10px; } #root.bn.sto #vw .so-bdf input, #root.bn.sto #vw .so-bdf select { flex: 1 1 110px; min-width: 0; padding: 10px 12px; border-radius: 12px; border: 1px solid var(--s-bd); background: var(--s-soft); color: var(--s-ink); font: inherit; color-scheme: light; } #root.bn.sto.sto-d #vw .so-bdf input { color-scheme: dark; }
#root.bn.sto #vw .so-bdf label { display: flex; align-items: center; gap: 6px; font-size: 13px; color: var(--s-mut); } #root.bn.sto #vw .so-add { display: inline-flex; align-items: center; gap: 6px; border: 0; border-radius: 14px; padding: 10px 16px; background: var(--s-grn); color: #fff; font: inherit; font-weight: 600; cursor: pointer; }
#root.sto:not(.sto-m) #bnav { gap: 2px; padding: 12px 0; justify-content: space-evenly !important; } #root.sto:not(.sto-m) #bnav .bi.bo { margin-top: 0 !important; } #root.sto #bnav .bi { width: 42px; height: 42px; flex: none; } #root.sto #bnav .bi ha-icon { --mdc-icon-size: 20px; }
/*</STUDIO>*/
/*<STUDIO>*/
#root.bn.sto #sh .lp { background: var(--s-soft) !important; border: 1px solid transparent !important; box-shadow: none !important; color: var(--s-ink) !important; } #root.bn.sto #sh .lp b { color: var(--s-ink) !important; } #root.bn.sto #sh .lp small, #root.bn.sto #sh .lp small * { color: var(--s-mut) !important; } #root.bn.sto #sh .lp ha-icon { color: var(--s-mut) !important; }
#root.bn.sto #sh .lp.on { background: var(--s-mint2) !important; border-color: color-mix(in srgb, var(--s-grn2) 30%, transparent) !important; } #root.bn.sto #sh .lp.on ha-icon { color: var(--s-or) !important; } #root.bn.sto #sh .lp::before, #root.bn.sto #sh .lp::after { display: none !important; }
#root.bn.sto #sh.shl { background: var(--s-card) !important; color: var(--s-ink); }
#root.sto.sto-m #sh.shl { left: 10px !important; right: 10px !important; width: auto !important; max-width: none !important; } #root.sto.sto-m #sh.shl .lts, #root.sto.sto-m #sh.shl .shg { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; display: grid !important; gap: 8px !important; } #root.sto.sto-m #sh.shl .lp { min-width: 0 !important; width: auto !important; } #root.bn.sto #sh.shl h2, #root.bn.sto #sh.shl .sec { color: var(--s-ink) !important; opacity: 1; }
#root.bn.sto #vw .chst { font-size: 14px; font-weight: 600; opacity: 1; padding: 8px 14px; border-radius: 16px; background: var(--s-card); box-shadow: var(--s-sh); }
#root.bn.sto #vw .chlog { background: var(--s-card); border: 1px solid var(--s-bd); box-shadow: var(--s-sh); border-radius: 24px; padding: 16px; max-height: calc(100vh - 260px); }
#root.bn.sto #vw .chlog .m.a, #root.bn.sto #vw .chlog .m:not(.u) { background: var(--s-soft) !important; color: var(--s-ink) !important; } #root.bn.sto #vw .chlog .m.u { background: var(--s-grn) !important; color: #fff !important; }
#root.bn.sto #vw .askf input { background: var(--s-card) !important; color: var(--s-ink) !important; border: 1px solid var(--s-bd) !important; box-shadow: var(--s-sh); } #root.bn.sto #vw .askf button { background: var(--s-grn) !important; color: #fff !important; border: 0 !important; } #root.bn.sto #vw .askf .mic { background: var(--s-or) !important; color: #2b1606 !important; }
#root.sto #bnav .bi.lit:not(.on) { color: #ffbf3c; opacity: 1; } #root.sto #bnav .bi.lit ha-icon { filter: drop-shadow(0 0 6px rgba(255, 191, 60, .65)); } #root.sto #bnav .bi.lit.on { box-shadow: 0 0 0 6px color-mix(in srgb, var(--s-mint) 30%, transparent), 0 0 14px rgba(255, 191, 60, .55); }   /* swiatlo wlaczone w tym widoku */
#root.sto .so-ni.lit { background: color-mix(in srgb, var(--cc) 26%, var(--s-card)); box-shadow: 0 0 16px color-mix(in srgb, var(--cc) 45%, transparent); } #root.sto .so-ni.lit ha-icon { filter: drop-shadow(0 0 5px color-mix(in srgb, var(--cc) 70%, transparent)); }
#root.sto #bnav .bi.bo.st-l, #root.sto #bnav .bi.bo.st-p, #root.sto #bnav .bi.bo.st-r { background: var(--s-or); color: #2b1606; animation: sohl 1.2s ease-in-out infinite; opacity: 1; }
#root.sto .so-pop { display: grid !important; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px !important; width: min(420px, 80vw); padding: 14px !important; transform-origin: 0 100%; animation: sopopin .28s cubic-bezier(.2,.9,.3,1.15) both; }
#root.sto .so-pop > b { grid-column: 1 / -1; font-size: 15px !important; color: var(--s-ink) !important; padding: 2px 4px 4px !important; }
#root.sto .so-pop button { flex-direction: column; align-items: flex-start !important; gap: 8px !important; padding: 12px !important; border-radius: 16px !important; background: var(--s-soft) !important; font-size: 13.5px !important; font-weight: 600; min-height: 74px; animation: sopopit .32s cubic-bezier(.2,.9,.3,1) both; }
#root.sto .so-pop button:hover { background: var(--s-mint2) !important; } #root.sto .so-pop button ha-icon { width: 34px; height: 34px; border-radius: 11px; background: var(--s-card); display: grid; place-items: center; --mdc-icon-size: 20px; }
#root.sto .so-pop button:nth-of-type(2) { animation-delay: .02s; } #root.sto .so-pop button:nth-of-type(3) { animation-delay: .04s; } #root.sto .so-pop button:nth-of-type(4) { animation-delay: .06s; } #root.sto .so-pop button:nth-of-type(5) { animation-delay: .08s; } #root.sto .so-pop button:nth-of-type(6) { animation-delay: .1s; } #root.sto .so-pop button:nth-of-type(n+7) { animation-delay: .12s; }
#root.sto .so-popbd { background: rgba(8,16,28,.28); animation: sobd .25s ease both; } @keyframes sobd { from { opacity: 0; } }
@keyframes sopopin { from { opacity: 0; transform: translateY(16px) scale(.92); } } @keyframes sopopit { from { opacity: 0; transform: translateY(8px); } }
#root.sto .so-pop.mob { left: 10px !important; right: 10px !important; width: auto; max-height: calc(100vh - 140px); overflow-y: auto; transform-origin: 50% 100%; } #root.sto .so-pop.mob button { min-height: 68px; }
/*</STUDIO>*/
/* widoki na caly ekran tabletu: karty w kilku kolumnach zamiast jednej waskiej */
#root.bn #vw .vh, #root.bn #vw .vb { max-width: none !important; width: 100% !important; margin-left: 0 !important; margin-right: 0 !important; box-sizing: border-box; padding-left: 44px; padding-right: 44px; }
#root.bn #vw .vb:not(.tvm) { display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-start; align-content: flex-start; padding-bottom: 124px; }
#root.bn #vw .vb:not(.tvm) > .vc, #root.bn #vw .vb #vb1 > .vc, #root.bn #vw .vb #vb2 > .vc { flex: 1 1 400px; min-width: 0; margin-bottom: 0; } #root.bn #vw .vb #vb1 > :not(.vc), #root.bn #vw .vb #vb2 > :not(.vc) { flex: 1 1 100%; min-width: 0; }   /* odkurzacz z kamera na zywo: karty sa w #vb1/#vb2 (display: contents) */ #root.bn #vw .vb #vb1 > .vc, #root.bn #vw .vb #vb2 > .vc { max-width: calc(50% - 8px); } #root.bn #vw .vb > #vcw { flex: 1 1 100% !important; max-width: none !important; } #root.bn #vw .vb > #vcw img, #root.bn #vw .vb > #vcw #vch { max-height: 46vh; } #root.bn #vw .vb:not(.tvm) > :not(.vc) { flex: 1 1 100%; min-width: 0; }
/* Kafelki: karty widokow najwyzej pol szerokosci, gdy jest ich kilka (ostatnia nieparzysta nie rozciaga sie, np. wykres wilgotnosci); wykresy nizsze */
#root.bn #vw .vb:has(> .vc ~ .vc) > .vc { max-width: calc(50% - 8px); }
#root.bn #vw .vc svg { max-height: 240px; }
/* Kafelki: Pogoda - biezaca pogoda na cala szerokosc i wieksza, najblizsze godziny pod prognoza */
#root.bn #vw .vc.wxbg { flex-basis: 100% !important; max-width: none !important; order: 0; padding: 22px 26px; }
#root.bn #vw .vc.wxbg .wfx { height: 100%; }
#root.bn #vw .vc.wxbg .big { gap: 22px; } #root.bn #vw .vc.wxbg .big ha-icon { --mdc-icon-size: 96px; width: 104px; height: 104px; } #root.bn #vw .vc.wxbg .big b { font-size: 84px; font-weight: 200; line-height: 1; } #root.bn #vw .vc.wxbg .big span { font-size: 20px; }
#root.bn #vw .wxh, #root.bn #vw .vc.wxh .wxhr { overflow-x: auto; scrollbar-width: none; }
#root.bn #vw .vc.wxbg .wtg { grid-template-columns: repeat(8, minmax(0, 1fr)); } #root.bn #vw .vc.wxbg .wtg b { font-size: 22px; }
#root.bn #vw .vc.wxd { order: 1; } #root.bn #vw .vc.wxs { order: 2; } #root.bn #vw .vc.wxh { order: 3; }
#root.bn #vw .vc.wxs, #root.bn #vw .vc.wxh, #root.bn #vw .vc.wxd { max-width: calc(50% - 8px); }
/* Kafelki: menu Swiatla z docka - panel wysuwany tuz nad dockiem, duze czytelne kafelki */
#root.bn #sh.shl { top: auto !important; bottom: 108px !important; left: max(40px, calc(50% - 470px)) !important; right: max(40px, calc(50% - 470px)) !important; width: auto !important; max-height: calc(100% - 150px) !important; border-radius: 26px !important; padding: 16px 20px 18px !important; animation: bnup .3s cubic-bezier(.2,.9,.3,1) both; }
#root.bn #sh.shl.out { animation: shd .22s cubic-bezier(.5, 0, .9, .6) forwards !important; } @keyframes bnup { from { opacity: 0; transform: translateY(40px); } }
#root.bn #sh.shl .gp { display: none; }
#root.bn #sh.shl .lts { display: grid !important; grid-template-columns: repeat(4, minmax(0, 1fr)) !important; gap: 10px !important; max-height: none !important; overflow: visible !important; grid-column: auto !important; grid-row: auto !important; padding: 0 !important; }
#root.bn #sh.shl .lp { grid-column: auto !important; grid-row: auto !important; min-height: 58px; padding: 10px 12px; border-radius: 16px; gap: 10px; } #root.bn #sh.shl .lp ha-icon { width: 34px; height: 34px; --mdc-icon-size: 20px; flex: none; } #root.bn #sh.shl .lp b { font-size: 14px; white-space: normal; line-height: 1.2; } #root.bn #sh.shl .lp small { font-size: 11.5px; }
/* Kafelki: widok pokoju - stale miejsca sekcji (lewa: stan, urzadzenia, zaslony, pralka; prawa: termostat, multimedia, energia; na dole wykresy) */
#root.bn #vw .rcl { display: block; columns: 2; column-gap: 16px; } #root.bn #vw .rcl > .vc { break-inside: avoid; -webkit-column-break-inside: avoid; margin: 0 0 16px !important; max-width: none !important; }
#root.bn #vw .rch { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; align-items: start; } #root.bn #vw .rch > .vc { margin: 0; max-width: none !important; }
/* Kafelki: "Teraz" (stan domu) na caly ekran */
#root.bn #sh.shs { top: 0 !important; left: 0 !important; right: 0 !important; bottom: 0 !important; width: auto !important; max-height: none !important; border-radius: 0 !important; border: 0 !important; padding: 26px 44px 124px !important; background: linear-gradient(180deg, rgba(6,10,24,.28), rgba(6,10,24,.5)) !important; -webkit-backdrop-filter: blur(6px) !important; backdrop-filter: blur(6px) !important; animation: fadein .25s ease both; }
#root.bn.shso #bento { opacity: 0; pointer-events: none; } #root.bn.shso #ov .bd { background: none !important; -webkit-backdrop-filter: none !important; backdrop-filter: none !important; }
#root.bn #sh.shs.out { animation: fadeout .2s ease forwards !important; } #root.bn #sh.shs .gp { display: none; } #root.bn #sh.shs .shbk { position: absolute; left: 44px; top: 20px; width: 42px; height: 42px; border-radius: 50%; display: grid; place-items: center; padding: 0; color: inherit; cursor: pointer; } #root.bn #sh.shs h2:first-of-type { padding-left: 56px; line-height: 42px; margin-top: -6px !important; }
#root.bn #sh.shs h2 { font-size: 11.5px !important; font-weight: 500 !important; letter-spacing: .2em !important; text-transform: uppercase; opacity: .6 !important; margin: 22px 0 10px !important; } #root.bn #sh.shs h2:first-of-type { font-size: 22px !important; font-weight: 300 !important; letter-spacing: .38em !important; opacity: 1 !important; margin: 0 0 18px !important; }
#root.bn #rmn { left: max(40px, calc(50% - 470px)) !important; right: max(40px, calc(50% - 470px)) !important; width: auto !important; bottom: 108px !important; max-height: calc(100% - 150px) !important; transform-origin: 50% 100%; border-radius: 26px !important; } #root.bn #sh, #root.bn #menu { bottom: 108px; border-radius: 30px 0 0 30px; } #root.bn .vb { padding-bottom: 124px; } #root.bn #toast { bottom: 120px; }
#root.sto #toast { background: var(--s-card); color: var(--s-ink); border: 1px solid color-mix(in srgb, var(--s-ink) 14%, transparent); box-shadow: 0 10px 30px rgba(0,0,0,.22); font-weight: 500; z-index: 60; }
/* Pulse: zegar i Puls domu jako osobne kafelki (karty) */
#hero .hcl { flex: 1; min-width: 0; padding: 14px 18px 16px; border-radius: 24px; }
#root:not(.tb) #hero { align-items: stretch; } #root:not(.tb) #hero .wxo { margin-top: 0; min-height: 0; align-self: stretch; }   /* telefon: pogoda rowno z kafelkiem zegara */
#pulse.pcd { overflow: hidden; border-radius: 34px; } #pulse .pbg { position: absolute; inset: 0; border-radius: 34px; pointer-events: none; z-index: 0; } #pulse > :not(.pbg) { z-index: 1; } #pulse > #rbc { z-index: 1; }
#root:not(.tb) #pulse.pcd { width: calc(100% - 44px); max-width: 360px; height: auto; aspect-ratio: 1; margin: 12px auto 0; }
#root.tb #hero .hcl { width: 100%; box-sizing: border-box; padding: 16px 20px 18px; }
#root.tb #pulse.pcd { overflow: visible !important; } #root.tb #pulse .pbg { left: calc((100% - var(--pcw, 100%)) / 2); right: auto; width: var(--pcw, 100%); }
#root.tb #pulse.pcd { width: auto !important; height: calc(100% - 20px) !important; max-width: 100%; max-height: 520px; aspect-ratio: 1; align-self: center !important; justify-self: center !important; margin: 10px 0 !important; }
/* ===== motyw standardowy (uklad Pulse): kafelki w tym samym stylu co w ukladzie Kafelki ===== */
#root.stdk:not(.bn) .gl { background: linear-gradient(160deg, rgba(255,255,255,.075), rgba(255,255,255,.03)) !important; border: 1px solid rgba(255,255,255,.1) !important; border-radius: 22px; box-shadow: 0 14px 34px rgba(0,0,0,.28) !important; -webkit-backdrop-filter: none !important; backdrop-filter: none !important; }
#root.stdk:not(.bn) .rm.gl { background: linear-gradient(160deg, color-mix(in srgb, var(--rc, #8f78e0) 22%, rgba(255,255,255,.04)), rgba(255,255,255,.025)) !important; border-color: color-mix(in srgb, var(--rc, #8f78e0) 38%, rgba(255,255,255,.08)) !important; }
#root.stdk:not(.bn) .rm::before, #root.stdk:not(.bn) .rm::after { opacity: .35; }
#root.stdk:not(.bn) .chip.gl { border-radius: 16px !important; } #root.stdk:not(.bn) .chip.gl.hot { background: linear-gradient(160deg, color-mix(in srgb, var(--cc) 16%, rgba(255,255,255,.05)), rgba(255,255,255,.03)) !important; border-color: color-mix(in srgb, var(--cc) 50%, transparent) !important; }
#root.stdk:not(.bn) .lp { background: rgba(255,255,255,.055) !important; border: 1px solid rgba(255,255,255,.1) !important; border-radius: 14px !important; box-shadow: none !important; -webkit-backdrop-filter: none !important; backdrop-filter: none !important; }
#root.stdk:not(.bn) .lp.on { background: color-mix(in srgb, #ffc24b 22%, rgba(255,255,255,.05)) !important; border-color: color-mix(in srgb, #ffc24b 55%, transparent) !important; }
#root.stdk:not(.bn) .wxo { border-radius: 22px !important; }
#root.stdk.tb:not(.bn) .chip.gl, #root.stdk.tb:not(.bn) .rm.gl, #root.stdk.tb:not(.bn) .wxo, #root.stdk.tb:not(.bn) .lp { box-shadow: none !important; }   /* tablet: bez cieni pod listami (szkola, teraz, pokoje) */
#root.stdk:not(.bn) #dock.gl { background: linear-gradient(160deg, rgba(20,28,48,.88), rgba(10,14,28,.9)) !important; border-radius: 30px; }
#root.stdk:not(.bn) #sh.gl, #root.stdk:not(.bn) #rmn.gl, #root.stdk:not(.bn) #menu { background: linear-gradient(160deg, rgba(20,28,48,.94), rgba(10,14,28,.96)) !important; }
#root.stdk:not(.bn) #vw .vc h4, #root.stdk:not(.bn) #sh .vc h4 { font-size: 11.5px; letter-spacing: .2em; text-transform: uppercase; font-weight: 500; opacity: .6; }
#root.stdk:not(.bn) #vw .row, #root.stdk:not(.bn) #sh .row { background: rgba(255,255,255,.055) !important; border: 1px solid rgba(255,255,255,.08) !important; border-radius: 14px; }
#root.stdk:not(.bn) #vw .row.on, #root.stdk:not(.bn) #sh .row.on { background: color-mix(in srgb, var(--a) 20%, rgba(255,255,255,.05)) !important; border-color: color-mix(in srgb, var(--a) 45%, transparent) !important; }
#root.stdk:not(.bn) #vw .kv div, #root.stdk:not(.bn) #sh .kv div { background: rgba(255,255,255,.055); border-radius: 12px; }
/* przewijanie uciętych tekstow w kafelkach (w te i z powrotem) */
.chip b.eqb { display: flex; align-items: center; gap: 4px; } .chip b.eqb .tx { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .chip b.eqb .eqv { flex: none; }
.mqx { text-overflow: clip !important; } .mqx .mqi { display: inline-block; white-space: nowrap; animation: mqpp var(--mqt, 8s) ease-in-out infinite alternate; will-change: transform; }
@keyframes mqpp { 0%, 18% { transform: translateX(0); } 82%, 100% { transform: translateX(calc(-1 * var(--mqw, 0px))); } }
#root.lite .mqx .mqi { animation-duration: calc(var(--mqt, 8s) * 1.5); }
/* kafelek Puls domu: ikony kategorii w rogach, opisy problemow obok (lewe ikony - opis z prawej, prawe - z lewej); w srodku sama wstega */
#pulse.pcd { --mks: 34px; --pin: 16px; --pof: calc((100% - var(--pcw, 100%)) / 2); }
#root.tb #pulse.pcd { --mks: 54px; --pin: 22px; }
#pulse.pcd .mk.k0, #pulse.pcd .mk.k1, #pulse.pcd .mk.k2, #pulse.pcd .mk.k3 { margin: 0 !important; z-index: 3; }
#pulse.pcd .mk.k3 { left: calc(var(--pof) + var(--pin)) !important; top: var(--pin) !important; right: auto !important; bottom: auto !important; }
#pulse.pcd .mk.k0 { left: auto !important; right: calc(var(--pof) + var(--pin)) !important; top: var(--pin) !important; bottom: auto !important; }
#pulse.pcd .mk.k2 { left: calc(var(--pof) + var(--pin)) !important; top: auto !important; bottom: var(--pin) !important; right: auto !important; }
#pulse.pcd .mk.k1 { left: auto !important; right: calc(var(--pof) + var(--pin)) !important; top: auto !important; bottom: var(--pin) !important; }
#pulse .mkl { display: none; }
#pulse.pcd .mkl { display: block; position: absolute; z-index: 3; max-width: calc(50% - var(--mks) - var(--pin) - 14px); font-size: 13px; font-weight: 600; line-height: 1.25; color: color-mix(in srgb, var(--mc) 70%, #fff); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; pointer-events: none; }
#root.tb #pulse.pcd .mkl { font-size: 14.5px; max-width: calc(var(--pcw, 100%) / 2 - var(--mks) - var(--pin) - 16px); }
#pulse.pcd .mkl.ok { color: rgba(255,255,255,.5); font-weight: 400; }
#pulse.pcd .mkl.k3, #pulse.pcd .mkl.k2 { left: calc(var(--pof) + var(--pin) + var(--mks) + 10px); text-align: left; }
#pulse.pcd .mkl.k0, #pulse.pcd .mkl.k1 { right: calc(var(--pof) + var(--pin) + var(--mks) + 10px); text-align: right; }
#pulse.pcd .mkl.k3, #pulse.pcd .mkl.k0 { top: calc(var(--pin) + var(--mks) / 2); transform: translateY(-50%); }
#pulse.pcd .mkl.k2, #pulse.pcd .mkl.k1 { bottom: calc(var(--pin) + var(--mks) / 2); transform: translateY(50%); }
#pulse.pcd .ctr { opacity: 0 !important; }   /* srodek: sama wstega zmieniajaca sie w znak statusu (dotkniecie nadal otwiera szczegoly) */
#pulse.pcd.al .ctr { opacity: 1 !important; }
/* jasniejszy dock (motyw standardowy) */
#root.stdk:not(.bn) #dock.gl { background: linear-gradient(160deg, rgba(255,255,255,.14), rgba(255,255,255,.07)) !important; border: 1px solid rgba(255,255,255,.16) !important; -webkit-backdrop-filter: blur(14px) !important; backdrop-filter: blur(14px) !important; }
/* equalizer radia na koncu kafelka (z prawej) */
.chip b.eqb { width: 100%; } .chip b.eqb .tx { flex: 1; } .chip b.eqb .eqv { margin-left: auto; padding-left: 8px; }
.chip > span:nth-child(2) { flex: 1; min-width: 0; }
/* srodek kafelka Pulsu: "sprawdzanie stanu domu" - obracajacy sie radar i kolejne kategorie z wynikiem */
#pulse .scan { display: none; }
#pulse.pcd .scan { display: flex; position: absolute; left: 50%; top: 50%; width: 44%; aspect-ratio: 1; transform: translate(-50%, -50%); border-radius: 50%; flex-direction: column; align-items: center; justify-content: center; z-index: 2; pointer-events: none; opacity: calc(1 - var(--mph, 0) * 1.8); }
#pulse.pcd.al .scan { display: none; }
#pulse.pcd .scan .hp { display: block; font-size: 44px; font-weight: 300; line-height: 1; color: var(--hc); } #pulse.pcd .scan .hp em { font-style: normal; font-size: .45em; opacity: .7; margin-left: 2px; }
#pulse.pcd .scan small { display: block; margin-top: 6px; font-size: 10.5px; letter-spacing: .24em; text-transform: uppercase; opacity: .6; }
#root.tb #pulse.pcd .scan .hp { font-size: 64px; } #root.tb #pulse.pcd .scan small { font-size: 12px; }
/* wysuwane okna i widoki w motywie standardowym: tlo jak tlo motywu (niebo), bez ciemnej planszy */
#root.stdk:not(.bn) #sh.gl, #root.stdk:not(.bn) #rmn.gl, #root.stdk:not(.bn) #menu { background: linear-gradient(180deg, rgba(6,10,24,.26), rgba(6,10,24,.48)) !important; -webkit-backdrop-filter: blur(30px) saturate(1.25) !important; backdrop-filter: blur(30px) saturate(1.25) !important; border: 1px solid rgba(255,255,255,.12) !important; box-shadow: 0 20px 60px rgba(0,0,0,.35) !important; }   /* Puls, Wiecej, Pokoje, Swiatla: wysuwane panele z tlem jak widoki (niebo motywu przez szklo) */
#root.stdk:not(.bn) .rt { background: linear-gradient(160deg, color-mix(in srgb, var(--rc, #8f78e0) 22%, rgba(255,255,255,.04)), rgba(255,255,255,.025)) !important; border: 1px solid color-mix(in srgb, var(--rc, #8f78e0) 38%, rgba(255,255,255,.08)) !important; border-radius: 22px !important; box-shadow: none !important; -webkit-backdrop-filter: none !important; backdrop-filter: none !important; }
#root.stdk:not(.bn) .rt::before, #root.stdk:not(.bn) .rt::after { display: none !important; }
#root.stdk:not(.bn) .fu { background: linear-gradient(160deg, rgba(255,255,255,.075), rgba(255,255,255,.03)) !important; border: 1px solid rgba(255,255,255,.1) !important; border-radius: 18px !important; box-shadow: none !important; }
#root.stdk:not(.bn):not(.vside) #vw { background: linear-gradient(180deg, rgba(6,10,24,.26), rgba(6,10,24,.48)) !important; -webkit-backdrop-filter: blur(6px) !important; backdrop-filter: blur(6px) !important; }
#root.stdk.vwo:not(.bn):not(.vside) #scroll { opacity: 0; pointer-events: none; transition: opacity .2s; } #root.stdk:not(.bn) #scroll { transition: opacity .25s; }
#root.stdk.tb.vside:not(.bn) #vw { background: linear-gradient(170deg, rgba(14,24,52,.5), rgba(8,14,34,.66)) !important; -webkit-backdrop-filter: blur(26px) saturate(1.3) !important; backdrop-filter: blur(26px) saturate(1.3) !important; }
/* Program TV: tlo jak w pozostalych widokach (motyw standardowy i Kafelki) */
#root.stdk tv-guide, #root.bn tv-guide { --tvg-toast-bg: rgba(20,28,48,.96); --tvg-toast-fg: #eef2ff; --tvg-sheet-bg: #121a2e; --tvg-toast-bd: rgba(255,255,255,.16); --tvg-toast-sh: 0 10px 30px rgba(0,0,0,.45); --card-background-color: transparent; --ha-card-background: transparent; --secondary-background-color: rgba(255,255,255,.055); --divider-color: rgba(255,255,255,.08); --primary-color: var(--a); --ha-card-box-shadow: none; --ha-card-border-width: 0; }
/* odkurzacz */
#vw .trr { display: flex; align-items: flex-start; gap: 12px; padding: 9px 0; border-bottom: 1px solid rgba(255,255,255,.08); } #vw .trr:last-child { border: 0; }
#vw .trp { flex: none; width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; color: #fff; background: var(--tc, #8f78e0); --mdc-icon-size: 22px; } #vw .trp.on { box-shadow: 0 0 0 3px rgba(5,9,18,.9), 0 0 0 5px var(--tc, #8f78e0); }
#vw .trb { flex: 1; min-width: 0; } #vw .trh { display: flex; align-items: baseline; gap: 8px; font-weight: 700; } #vw .trh small { opacity: .65; font-weight: 500; font-size: 12px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } #vw .trh em { margin-left: auto; font-style: normal; font-size: 12px; opacity: .6; flex: none; }
#vw .trx { font-size: 13px; opacity: .85; margin-top: 3px; line-height: 1.35; }
#vch { border-radius: 14px; overflow: hidden; background: rgba(0,0,0,.25); min-height: 120px; } #vch > * { --ha-card-background: transparent; --ha-card-border-width: 0; --ha-card-box-shadow: none; --ha-card-border-radius: 14px; display: block; } .vch { display: flex; align-items: center; gap: 10px; } .vch h4 { flex: 1; } .vch .vbt { flex: none; padding: 6px 10px; }
.vcst { width: 100%; } .vcst ha-icon { color: var(--a); } .vch .vbt span { margin-left: 4px; font-size: 12px; } .vch .vbt { display: inline-flex; flex-direction: row; align-items: center; }
.vcam img { display: block; width: 100%; max-height: 420px; object-fit: contain; border-radius: 14px; background: rgba(0,0,0,.25); } .vcm { display: flex; align-items: center; gap: 10px; margin-top: 8px; } .vcm small { flex: 1; opacity: .6; font-size: 12px; } .vcm .vbt { flex: none; padding: 8px 14px; }
.vmap img { display: block; width: 100%; max-height: 420px; object-fit: contain; border-radius: 14px; background: rgba(0,0,0,.15); }
.vacc .vhd { display: flex; align-items: center; gap: 14px; } .vacc .vhd > div { flex: 1; min-width: 0; } .vacc .vhd b { display: block; font-size: 18px; } .vacc .vhd small { display: block; font-size: 13px; margin-top: 2px; }
.vacc .vic { width: 54px; height: 54px; border-radius: 50%; display: grid; place-items: center; flex: none; background: color-mix(in srgb, var(--vc) 18%, rgba(255,255,255,.04)); border: 1.5px solid color-mix(in srgb, var(--vc) 55%, transparent); color: var(--vc); } .vacc .vic ha-icon { --mdc-icon-size: 30px; }
.vacc .vbat { display: inline-flex; align-items: center; gap: 4px; font-size: 16px; font-weight: 600; } .vacc .vbat ha-icon { --mdc-icon-size: 20px; opacity: .8; }
.vacc .vbts { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; margin-top: 14px; }
.vacc .vbt { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 10px 4px; border-radius: 14px; border: 1px solid rgba(255,255,255,.12); background: rgba(255,255,255,.06); color: inherit; font: inherit; font-size: 12px; cursor: pointer; } .vacc .vbt ha-icon { --mdc-icon-size: 24px; } .vacc .vbt.on { background: color-mix(in srgb, var(--a) 22%, rgba(255,255,255,.05)); border-color: color-mix(in srgb, var(--a) 50%, transparent); color: var(--a); }
/* zaslony i bramy */
.cvw { margin-bottom: 8px; } .cvw .row { margin-bottom: 0; cursor: default; } .cvb { display: flex; gap: 6px; flex: none; margin-left: auto; } .cvb button { width: 36px; height: 36px; border-radius: 50%; border: 1px solid rgba(255,255,255,.22); background: rgba(255,255,255,.09); color: inherit; display: grid; place-items: center; cursor: pointer; padding: 0; } .cvb button[disabled] { opacity: .3; cursor: default; } .cvb button ha-icon { --mdc-icon-size: 20px; } .cvw .row.mv ha-icon:first-child { animation: cvpl 1.2s ease-in-out infinite; } @keyframes cvpl { 50% { opacity: .35; } } .cvs { width: calc(100% - 8px); margin: 8px 4px 0; accent-color: var(--a, #7aa2ff); } .cvall { flex: 1; min-height: 42px; padding: 8px 12px; font: inherit; font-size: 13px; cursor: pointer; display: inline-flex; gap: 6px; align-items: center; justify-content: center; color: inherit; border-radius: 14px; border: 1px solid rgba(255,255,255,.18); background: rgba(255,255,255,.08); } .cvall ha-icon { --mdc-icon-size: 18px; }
/* zamykanie okien wysuwanych od dolu (Puls, sterowanie swiatlem, Wiecej, Pokoje, menu): animacja powrotna */
#sh.out { animation: shd .22s cubic-bezier(.5, 0, .9, .6) forwards !important; } @keyframes shd { to { transform: translateY(104%); opacity: .6; } }
#root.tb #sh.out { animation-name: shdr !important; } @keyframes shdr { to { transform: translateX(104%); opacity: .6; } }
#rmn.out, #menu.out { animation: rmout .22s cubic-bezier(.5, 0, .9, .6) forwards !important; } @keyframes rmout { to { opacity: 0; transform: translateY(100%); } }
#root.tb #menu.out { animation-name: shdr !important; }
#ov.out .bd { animation: fadeout .22s ease forwards !important; } @keyframes fadeout { to { opacity: 0; } }
/* widok Pogoda: animacja pogody jako tlo karty z biezacymi warunkami (ten sam efekt co na kafelku pogody) */
.vc.wxbg { position: relative; overflow: hidden; } .vc.wxbg > :not(.wfx) { position: relative; z-index: 1; }
.vc.wxbg .wfx { bottom: auto; height: 210px; overflow: hidden; -webkit-mask-image: linear-gradient(#000 62%, transparent); mask-image: linear-gradient(#000 62%, transparent); border-radius: inherit; }
.vc.wxbg .wfx .sun { width: 230px; right: -50px; top: -80px; }
/* termostaty i przeplyw energii */
.cl .clic { width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; flex: none; }
.cl .cls { display: flex; align-items: center; gap: 6px; } .cl .cls b { min-width: 58px; text-align: center; font-size: 24px; font-weight: 300; } .cl .cls button { width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center; background: rgba(255,255,255,.1); border: 1px solid rgba(255,255,255,.14); } .cl .cls button:disabled { opacity: .35; }
.enw { position: relative; width: 100%; max-width: 440px; margin: 0 auto; aspect-ratio: 1 / .66; } .enw svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.enw .enf { stroke-dasharray: 7 9; animation: enflow 1.1s linear infinite; } .enw .enf.enr { animation-direction: reverse; } @keyframes enflow { to { stroke-dashoffset: -16; } }
.enw .end { position: absolute; transform: translate(-50%, -50%); display: flex; flex-direction: column; align-items: center; text-align: center; gap: 2px; width: 30%; }
.enw .end .eni { width: 52px; height: 52px; border-radius: 50%; display: grid; place-items: center; color: var(--ec); background: color-mix(in srgb, var(--ec) 16%, rgba(255,255,255,.04)); border: 1.5px solid color-mix(in srgb, var(--ec) 60%, transparent); box-shadow: 0 0 18px color-mix(in srgb, var(--ec) 30%, transparent); }
.enw .end b { font-size: 16px; font-weight: 600; } .enw .end small { font-size: 11px; opacity: .7; line-height: 1.2; } .enw .end em { font-style: normal; font-size: 11px; opacity: .8; } .enw .ensoc { display: block; width: 46px; height: 5px; border-radius: 3px; background: rgba(255,255,255,.15); overflow: hidden; margin-top: 2px; } .enw .ensoc i { display: block; height: 100%; background: var(--ec); }
@media (prefers-reduced-motion: reduce) { .enw .enf { animation: none; } }
/* kontur pokoju w kafelku (ikona cienka kreska, 0,5 px, 120%, widocznosc 30%) i znacznik obecnosci w miejscu dawnej ikony */
.rm .art { position: absolute; top: -17px; right: -17px; width: 115px; height: 115px; color: var(--rc); fill: none; stroke: currentColor; stroke-width: .5px; stroke-linecap: round; stroke-linejoin: round; opacity: .3; transform: rotate(-8deg); pointer-events: none; z-index: -1; transition: opacity .4s, filter .4s; }
.rm .art * { vector-effect: non-scaling-stroke; }
.rm.act .art { opacity: .66; filter: drop-shadow(0 0 5px color-mix(in srgb, var(--rc) 65%, transparent)); }
.rm .mk { flex: none; width: 12px; height: 12px; display: grid; place-items: center; }
.rm .mk i { width: 10px; height: 10px; border-radius: 50%; background: #5f6b80; }
.rm.po .mk i { background: #3fe0a5; box-shadow: 0 0 10px #3fe0a5; animation: occp 1.8s ease-in-out infinite; }
#root.tb .rm .art { width: 150px; height: 150px; top: 50%; right: -12px; margin-top: -75px; }
/* tablet: kafelki pokoi wypelniaja cala wysokosc kolumny; przyciski (automat swiatel, zarowka) na dole z prawej, z dala od konturu */
#root.tb .rm { display: flex; flex-direction: column; flex: 1 0 auto; justify-content: space-between; }
#root.tb .rm .rv { margin-top: auto; } #root.tb .rm .rh { position: static; }
#root.tb .rm .atb { position: absolute; right: 12px; bottom: 12px; } #root.tb .rm .lbi { position: absolute; right: 50px; bottom: 15px; }

/* telefon: wieksze kafelki pokojow (2 kolumny, wyzsze, wieksze napisy i ikony) */
#root:not(.tb) .rooms { gap: 10px; }
#root:not(.tb) .rm .art { width: 92px; height: 92px; top: -14px; right: -14px; }
#root:not(.tb) .rm { min-height: 104px; padding: 11px 12px 10px; border-radius: 22px; display: flex; flex-direction: column; }
#root:not(.tb) .rm .rh { grid-template-columns: 14px minmax(0, 1fr) auto; gap: 9px; }
#root:not(.tb) .rm .ri { width: 44px; height: 44px; } #root:not(.tb) .rm .ri ha-icon { --mdc-icon-size: 24px; }
#root:not(.tb) .rm .rn { font-size: 15px; }
#root:not(.tb) .rm .rv { margin-top: auto; padding: 8px 0 0; gap: 7px; } #root:not(.tb) .rm .rv b { font-size: 26px; } #root:not(.tb) .rm .rv b em { font-size: 12px; } #root:not(.tb) .rm .rv span { font-size: 14px; }
#root:not(.tb) .rm .mk { width: 14px; height: 14px; }
#root:not(.tb) .rm.nomk .rh { grid-template-columns: minmax(0, 1fr); }
#root:not(.tb) .rm .lbi { right: 40px; bottom: 10px; --mdc-icon-size: 18px; } #root:not(.tb) .rm .atb { right: 9px; bottom: 9px; width: 26px; height: 26px; }
/* ===== desktop (duzy ekran, mysz): szersze kolumny, wiekszy Puls, kursor i podswietlenia, cienkie paski przewijania ===== */
@media (min-width: 1500px) and (min-height: 760px) {   /* desktop: caly interfejs powiekszony (zoom) i wysrodkowany; blok dock + 3 kolumny ma max ok. 1520 px (w jednostkach po powiekszeniu) */
  #root.tb { zoom: calc(1.2 * var(--zf, 1)); --dkx: max(14px, calc((100% - 1340px / var(--zf, 1)) / 2)); }
  #root.tb #dock { left: var(--dkx); width: 82px; }
  #root.tb #scroll { left: calc(var(--dkx) + 96px); right: var(--dkx); grid-template-columns: 340px minmax(0, 1fr) 380px; column-gap: 24px; padding: 22px 8px 22px 8px; }
  #root.cl.tb.nat #scroll { grid-template-columns: 340px minmax(0, 1fr) 380px !important; column-gap: 24px !important; }
  #root.tb #rmn { left: calc(var(--dkx) + 96px); }
  #root.tb #pulse { width: min(480px, 100%); }
  #root.tb #sh { width: min(600px, 40%); } #root.tb #menu { width: min(680px, 44%); }
  #root.tb #vw .vh, #root.tb #vw .vb { max-width: min(980px, calc(100% - 260px)); }
}
@media (min-width: 1900px) and (min-height: 900px) { #root.tb { zoom: calc(1.4 * var(--zf, 1)); } }
@media (min-width: 2400px) and (min-height: 1200px) { #root.tb { zoom: calc(1.75 * var(--zf, 1)); } }
@media (min-width: 900px) and (max-height: 700px) { #root.tb #pulse { width: min(340px, 100%); } #root.tb .time { font-size: 56px; } }
@media (hover: hover) and (pointer: fine) {
  #root.tb button, #root.tb .lp, #root.tb .rm, #root.tb .chip, #root.tb .row, #root.tb .rt, #root.tb .bu { cursor: pointer; transition: filter .15s, background-color .15s, transform .15s; }
  #root.tb .lp:hover, #root.tb .rm:hover, #root.tb .chip:hover, #root.tb .row:hover, #root.tb .rt:hover { filter: brightness(1.14); }
  #root.tb #dock .di:hover { opacity: 1; transform: translateY(-1px); } #root.tb .bu:hover { transform: translateY(-2px); }
  #root.tb button:focus-visible { outline: 2px solid var(--a); outline-offset: 2px; }
  #root.tb *, #root.tb #scroll, #root.tb .rooms, #root.tb .vb { scrollbar-width: thin; scrollbar-color: rgba(255,255,255,.22) transparent; }
}
#root.tb #ov .bd { background: rgba(4,7,16,.34); -webkit-backdrop-filter: blur(5px); backdrop-filter: blur(5px); }


#root.tb .lts { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 8px; } #root.tb .lp { flex: 1 1 128px; min-height: 52px; padding: 8px 10px; gap: 9px; border-radius: 17px; } #root.tb .lp ha-icon { width: 32px; height: 32px; --mdc-icon-size: 18px; border-radius: 11px; } #root.tb .lp b { font-size: 13px; } #root.tb .lp small { font-size: 10.5px; }
#pulse .wv { transform-origin: 120px 120px; } #pulse .wv path { fill: none; stroke-width: 1.8; stroke-linejoin: round; opacity: .7; } #pulse .w1 { animation: rot 52s linear infinite; } #pulse .w2 { animation: rot 52s linear infinite; } #pulse .w3 { animation: rot 52s linear infinite; } #pulse .w3 path { opacity: .4; }
.sec .lof { order: 2; flex: none; display: inline-flex; align-items: center; gap: 6px; padding: 7px 12px; border-radius: 99px; font-size: 11.5px; letter-spacing: .02em; text-transform: none; background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.14); } .sec .lof ha-icon { --mdc-icon-size: 16px; } .sec .lof.on { background: color-mix(in srgb, #ffc24b 22%, transparent); border-color: color-mix(in srgb, #ffc24b 70%, transparent); color: #ffe19a; } .sec::after { order: 1; }
#dock .tbo { display: none; } #root.tb #dock .tbo { display: flex; }
#root.tb #dock { padding: 10px 0; } 
#root.tb #dock .di:nth-child(1) { order: 1; } #root.tb #dock #drm { order: 2; } #root.tb #dock #orbw { order: 12; margin: 4px 0; } #root.tb #dock .di[data-a="events"] { order: 7; } #root.tb #dock #dmenu { order: 11; } #root.tb #dock .tbs { order: 13; }
#root.tb #orbw { height: 66px; margin: 10px 0 8px; } #root.tb #orb { width: 58px; height: 58px; margin-top: 0; }
#root.tb #scroll { grid-template-columns: 330px minmax(0, 1fr) 330px; grid-template-rows: auto minmax(0, 1fr) auto auto; }
#root.tb #secl { grid-column: 2; grid-row: 3; padding: 0; margin: 6px 0 6px; } #root.tb .lts { grid-column: 2; grid-row: 4; max-height: 180px; padding: 0; }
#root.tb #pulse { align-self: center; justify-self: center; }
 #root.tb .rooms { grid-row: 1 / span 4; }
#pulse .mk { width: 34px; height: 34px; margin: -17px 0 0 -17px; background: radial-gradient(circle at 35% 30%, color-mix(in srgb, currentColor 34%, #0b1226), #070c18 76%); border: 1.5px solid color-mix(in srgb, currentColor 80%, transparent); box-shadow: 0 0 14px color-mix(in srgb, currentColor 55%, transparent), inset 0 0 8px color-mix(in srgb, currentColor 30%, transparent); } #pulse .mk ha-icon { --mdc-icon-size: 19px; filter: drop-shadow(0 0 5px currentColor); }
#root.tb #pulse .mk { width: 54px; height: 54px; margin: -27px 0 0 -27px; border-width: 2px; } #root.tb #pulse .mk ha-icon { --mdc-icon-size: 29px; }
#root #vw .vc.wxh { display: block; } .wxh:not(.vc) { display: none; } #root.tb .wxh:not(.vc) { display: flex; justify-content: space-between; width: 100%; margin-top: 12px; padding-top: 12px; border-top: 1px solid rgba(255,255,255,.12); } .wxh span { display: flex; flex-direction: column; align-items: center; gap: 2px; } .wxh small { font-size: 10.5px; opacity: .7; max-width: none; } .wxh ha-icon { --mdc-icon-size: 24px !important; animation: none !important; filter: none !important; opacity: .95; } .wxh b { font-size: 15px !important; font-weight: 500 !important; }
#root.tb #wxt .wxo { flex-direction: column; justify-content: center; min-height: 220px; padding: 16px 16px 12px; gap: 5px; } #root.tb #wxt .wxo > ha-icon { --mdc-icon-size: 68px; } #root.tb #wxt .wxo > b { font-size: 54px; } #root.tb #wxt .wxo > small { font-size: 14px; max-width: none; } #root.tb #wxt .wxo .hm { font-size: 14px; }
#root.tb #dock .di { height: 54px; font-size: 9.5px; gap: 3px; letter-spacing: .01em; --dc: var(--a); }
#root.tb #dock .di ha-icon { width: 36px; height: 36px; --mdc-icon-size: 22px; display: grid; place-items: center; border-radius: 50%; background: radial-gradient(circle at 35% 30%, color-mix(in srgb, var(--dc) 22%, #0d1428), #080d1c 78%); border: 1.5px solid color-mix(in srgb, var(--dc) 38%, transparent); color: color-mix(in srgb, var(--dc) 85%, #fff); transition: box-shadow .25s, border-color .25s; }
#root.tb #dock .di.on { color: color-mix(in srgb, var(--dc) 80%, #fff); } #root.tb #dock .di.on ha-icon { border-color: var(--dc); box-shadow: 0 0 14px color-mix(in srgb, var(--dc) 65%, transparent), inset 0 0 8px color-mix(in srgb, var(--dc) 30%, transparent); filter: drop-shadow(0 0 4px var(--dc)); }
#root.tb #dock [data-a="rmenu"] { --dc: #a78bfa; } #root.tb #dock [data-go="szkola"] { --dc: #ffb340; } #root.tb #dock [data-go="klimat"] { --dc: #ff8a4c; } #root.tb #dock [data-go="multimedia"] { --dc: #c084fc; } #root.tb #dock [data-go="radio"] { --dc: #67e8f9; } #root.tb #dock [data-a="events"] { --dc: #f472b6; } #root.tb #dock [data-go="pogoda"] { --dc: #60a5fa; } #root.tb #dock [data-go="powietrze"] { --dc: #3fe0a5; } #root.tb #dock [data-go="historia"] { --dc: #818cf8; } #root.tb #dock #dmenu { --dc: #67e8f9; } #root.tb #dock [data-go="ustawienia"] { --dc: #94a3b8; }
#wxt { display: none; } #lc { display: contents; } #schl .sec { margin-top: 18px; } .scl { flex-direction: column; overflow: visible; } #schl .chip { max-width: none; width: 100%; } #schl .spe { padding: 4px 22px; }
#root.tb #hero { grid-column: 2; grid-row: 1; padding: 0; flex-direction: column; align-items: center; text-align: center; gap: 0; } #root.tb #hero .wxo { display: none; } #root.tb #hero .time { font-size: 60px; margin-top: 0; } #root.tb #hero .hello { font-size: 12px; }
#root.tb #lc { display: flex; flex-direction: column; grid-column: 1; grid-row: 1 / span 4; min-height: 0; gap: 10px; } #root.tb #wxt { display: block; flex: none; order: 0; } #root.tb #schl { order: 1; } #root.tb #sect { order: 2; } #root.tb #lc .chips { order: 3; } #root.tb #wxt .wxo { width: 100%; margin: 0; } #root.tb #schl { display: block; flex: none; }
#root.tb #sect { padding: 0; margin: 4px 0 0; flex: none; } #root.tb #lc .chips { flex: 1; min-height: 0; padding: 0 4px 4px 0; overflow-y: auto; overflow-x: hidden; flex-direction: column; }
.scp { display: block; width: 100%; text-align: left; padding: 12px 14px 10px; border-radius: 22px; } .sph { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; } .sph b { font-size: 14px; letter-spacing: .05em; text-transform: uppercase; opacity: .9; } .sph ha-icon { --mdc-icon-size: 20px; color: var(--a); } .sph .chv { margin-left: auto; opacity: .6; color: inherit; }
.spr { display: flex; align-items: center; gap: 10px; padding: 7px 0; border-top: 1px solid rgba(255,255,255,.08); } .spr .av { flex: none; width: 28px; height: 28px; border-radius: 50%; display: grid; place-items: center; font-size: 12px; font-weight: 700; color: #08121f; } .spt { flex: 1; min-width: 0; } .spt b { display: block; font-size: 13.5px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } .spt small { display: block; font-size: 11px; opacity: .65; } .spd { flex: none; font-size: 11.5px; font-weight: 700; padding: 4px 10px; border-radius: 99px; background: rgba(255,255,255,.09); } .spr.soon .spd { background: color-mix(in srgb, #ffb340 28%, transparent); color: #ffd9a0; } .spe { font-size: 12px; opacity: .65; padding: 6px 0 0; }
#root.tb #pulse { margin-top: 18px; width: min(400px, 100%); }
#root.tb #hero .time { font-size: 92px; } #root.tb #hero .hello { font-size: 13px; letter-spacing: .2em; } #root.tb #hero .date { font-size: 17px; }
#root.tb #wxt .wxo { flex-direction: row; justify-content: flex-start; min-height: 0; padding: 10px 16px; gap: 14px; align-items: center; } #root.tb #wxt .wxo > ha-icon { --mdc-icon-size: 46px; } #root.tb #wxt .wxo > b { font-size: 40px; } #root.tb #wxt .wxo > small { font-size: 13px; text-align: left; max-width: none; flex: 1; } #root.tb #wxt .wxo .hm { font-size: 13px; }
#root.tb #schl { display: flex; flex-direction: column; } #root.tb #schl .sec { margin: 4px 0 6px; padding: 0; } #root.tb #schl .spe { padding: 4px 0; } #root.tb .scl { padding: 0 4px 0 0; flex-direction: column; overflow: visible; } .spd { flex: none; margin-left: auto; font-size: 11.5px; font-weight: 700; padding: 4px 10px; border-radius: 99px; background: rgba(255,255,255,.09); } .chip.hot .spd { background: color-mix(in srgb, #ffb340 28%, transparent); color: #ffd9a0; } .sec .nwb { margin-left: 4px; }
#root.tb #dock #orbw { order: 13; margin: 6px 0 0; } #root.tb #dock .tbs { order: 12; }
/* ===== uklad z konfiguracji (config.layout; kreator Aurora Manager) ===== */
#root.cl #lc { display: contents !important; }
/* tryb edycji ukladu (Aurora 4) */
#root.ed #dock, #root.ed .tbs, #root.ed #orbw { display: none !important; }
#root.cl.tb.gd2 #scroll { gap: 0 !important; }
#root.cl.tb.gd2 #scroll > *:not(#edgrid), #root.cl.tb.gd2 #b-left > *, #root.gd2.tiles #rooms > .rm, #root.gd2.tiles #lts > .lp { margin: 6px !important; }   /* gesta siatka: odstepy marginesami */
#vw .vb.vfree.gd2 { gap: 0 !important; grid-auto-rows: 10px; } #vw .vb.vfree.gd2 > * { margin: 6px !important; }
#root .edf.vgrid { pointer-events: none !important; z-index: 40; background-image: linear-gradient(to right, rgba(103,232,249,.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(103,232,249,.12) 1px, transparent 1px); }
.edf.sel { border-color: #ffc861 !important; box-shadow: 0 0 0 2px #ffc861, 0 0 24px rgba(255,200,97,.35); }
/* uklad kafelkowy: pokoje i swiatla jako osobne kafelki siatki */
#root.tiles #b-rooms, #root.tiles #rooms, #root.tiles #b-lights, #root.tiles #lts { display: contents !important; }
#root.tiles #secr, #root.tiles #secl { display: none !important; }
#root.tiles #rooms > .rm, #root.tiles #lts > .lp { min-width: 0; min-height: 0 !important; height: auto !important; max-height: none; width: auto !important; max-width: none !important; margin: 0 !important; flex: none !important; overflow: hidden; }
.rm .rxs { position: relative; display: flex; flex-wrap: wrap; gap: 2px 10px; margin-top: 4px; font-size: 12px; opacity: .82; } .rm .rxs span { white-space: nowrap; }
#root.o-nodt #hero .date { display: none !important; } #root.o-nohl #hero .hello { display: none !important; }
#root.o-not .wxo > b { display: none !important; } #root.o-noh .wxo .hm { display: none !important; } #root.o-nod .wxo > small { display: none !important; }
/* tryb edycji: tresc dashboardu nieklikalna - dzialaja tylko ramki blokow, pasek edycji i lista; przewijanie zostaje */
#root.ed *, #root.ved *, #root.bed * { pointer-events: none !important; }
#root.ed #scroll, #root.ved #vw .vb, #root.bed #scroll, #root.bed #bento { pointer-events: auto !important; }
#root .edf, #root .edf *, #root #edbar, #root #edbar *, #root #edph, #root #edph * { pointer-events: auto !important; }
#root.ed #scroll { padding-bottom: 96px !important; }
#edgrid { display: grid; grid-template-columns: repeat(var(--ec), minmax(0, 1fr)); grid-template-rows: repeat(var(--er), minmax(0, 1fr)); gap: inherit; pointer-events: none; z-index: 40; position: relative; }
#edgrid { background-image: linear-gradient(to right, rgba(103,232,249,.13) 1px, transparent 1px), linear-gradient(to bottom, rgba(103,232,249,.13) 1px, transparent 1px); background-size: calc(100% / var(--ec)) calc(100% / var(--er)); margin: 0 !important; border-right: 1px solid rgba(103,232,249,.13); border-bottom: 1px solid rgba(103,232,249,.13); }
.edf { position: relative; z-index: 50; border: 2px solid rgba(103,232,249,.75); border-radius: 20px; background: rgba(8,14,28,.42); touch-action: none; cursor: grab; display: flex; align-items: flex-start; justify-content: space-between; padding: 10px; -webkit-backdrop-filter: blur(1px); backdrop-filter: blur(1px); }
.edf.drag { cursor: grabbing; border-color: #ffc24b; background: rgba(8,14,28,.25); }
.edn { font-weight: 700; font-size: 14px; background: rgba(8,14,28,.8); padding: 6px 10px; border-radius: 10px; } .edn small { margin-left: 8px; opacity: .6; font-weight: 500; }
.edx { width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center; background: rgba(8,14,28,.8); --mdc-icon-size: 18px; }
.edz { position: absolute; right: 4px; bottom: 4px; width: 26px; height: 26px; cursor: nwse-resize; border-right: 4px solid #67e8f9; border-bottom: 4px solid #67e8f9; border-radius: 0 0 14px 0; }
#edbar { position: fixed; left: 50%; bottom: calc(env(safe-area-inset-bottom, 0px) + 14px); transform: translateX(-50%); z-index: 200; display: flex; flex-wrap: wrap; align-items: center; gap: 10px 16px; max-width: calc(100% - 24px); padding: 10px 14px; border-radius: 22px; background: linear-gradient(160deg, rgba(20,28,48,.96), rgba(10,14,28,.97)); border: 1px solid rgba(255,255,255,.14); box-shadow: 0 16px 40px rgba(0,0,0,.5); }
#edbar .edt { display: flex; align-items: center; gap: 8px; } #edbar .edt small { opacity: .6; font-size: 12px; }
#edbar .edh, #edbar .edb { display: flex; flex-wrap: wrap; gap: 6px; }
#edbar button { display: inline-flex; align-items: center; gap: 6px; padding: 8px 12px; border-radius: 12px; background: rgba(255,255,255,.07); border: 1px solid rgba(255,255,255,.1); font-size: 13px; --mdc-icon-size: 18px; }
#edbar button:disabled { opacity: .35; } #edbar button.pri { background: #67e8f9; color: #07131f; font-weight: 700; border: 0; }
#edbar .edh button { border-style: dashed; }
#edph { position: fixed; left: 12px; right: 12px; top: calc(env(safe-area-inset-top, 0px) + 12px); z-index: 199; padding: 14px; border-radius: 20px; background: linear-gradient(160deg, rgba(20,28,48,.97), rgba(10,14,28,.98)); border: 1px solid rgba(255,255,255,.14); }
#edph h4 { margin: 0 0 8px; font-size: 12px; letter-spacing: .18em; text-transform: uppercase; opacity: .6; font-weight: 500; }
#edph .edr { display: flex; align-items: center; gap: 6px; padding: 6px 0; border-bottom: 1px solid rgba(255,255,255,.07); } #edph .edr b { flex: 1; } #edph .edr.off b { opacity: .4; text-decoration: line-through; }
#edph .edr button { width: 38px; height: 38px; border-radius: 12px; display: grid; place-items: center; background: rgba(255,255,255,.07); } #edph .edr button:disabled { opacity: .3; }
#root.ed:not(.tb):not(.edext) #scroll { padding-top: 330px !important; }
/* swobodny uklad Kafelek */
/* swobodny uklad widokow */
#vw .vb.vfree { display: grid !important; grid-template-columns: repeat(var(--vc, 24), minmax(0, 1fr)); grid-auto-rows: 20px; gap: 12px; align-items: stretch; align-content: start; }
#vw .vb.vfree > * { min-width: 0; min-height: 0; margin: 0 !important; max-width: none !important; flex: none !important; overflow: auto; scrollbar-width: none; }
#vw .vb.vfree > *::-webkit-scrollbar { display: none; }
#root.tb:not(.bn):not(.vside) #vw .vb.vfree, #root.tb:not(.bn):not(.vside) #vw:has(.vb.vfree) .vh { max-width: none !important; margin-left: 120px !important; margin-right: 0 !important; width: auto !important; }
#vw .vb.vord { display: flex !important; flex-direction: column; }
#vw .vb.vfree > .edf { overflow: visible; z-index: 50; }
#root.ved #dock, #root.ved #bnav { display: none !important; }
#root.ved #vw .vb { padding-bottom: 130px !important; }
.vedb { width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; background: rgba(255,255,255,.08); margin-left: auto; margin-right: 8px; --mdc-icon-size: 20px; opacity: .75; }
#root.ved .vedb { background: #67e8f9; color: #07131f; opacity: 1; }
#edbar .edh button.on { background: #67e8f9; color: #07131f; border-style: solid; }
#root.ed:not(.tb) #edbar { left: 12px; right: 12px; transform: none; max-width: none; } #root.ed:not(.tb) #edbar .edt small { display: none; }
#root.cl .lyb { display: flex; flex-direction: column; min-width: 0; min-height: 0; }
#root.cl.tb #scroll { display: grid !important; grid-template-columns: repeat(var(--cols, 12), minmax(0, 1fr)) !important; grid-template-rows: repeat(var(--rows, 8), minmax(0, 1fr)) !important; gap: 12px !important; padding: 16px 18px 16px 8px; overflow: hidden; }
#root.cl.tb #hero, #root.cl.tb #wxt, #root.cl.tb #schl, #root.cl.tb #pulse, #root.cl.tb .lyb { margin: 0 !important; min-width: 0; min-height: 0; overflow: hidden; }
#root.cl.tb #hero { display: flex; justify-content: center; align-items: center; } #root.cl.tb #hero .wxo { display: none; }
#root.cl.tb #wxt { display: flex !important; } #root.cl.tb #wxt .wxo { height: 100%; min-height: 0; margin: 0; }
#root.cl.tb #pulse { width: auto !important; height: 100% !important; max-width: 100%; aspect-ratio: 1; justify-self: center; align-self: center; }
#root.cl.tb:not(.nat) #pulse.pcd { overflow: hidden !important; }
#root.cl.tb:not(.nat) #b-rooms .rooms { overflow: visible !important; flex: none; grid-auto-rows: 100px; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); }
#root.cl.tb:not(.nat) #b-rooms .rooms .rm { height: auto !important; min-height: 0; flex: none; }
#root.cl.tb:not(.nat) #b-rooms, #root.cl.tb:not(.nat) #hero, #root.cl.tb:not(.nat) #wxt, #root.cl.tb:not(.nat) #schl { overflow: hidden; }
#root.cl.tb:not(.nat) #pulse { width: 100% !important; height: 100% !important; max-width: none; aspect-ratio: auto; justify-self: stretch; align-self: stretch; }   /* swobodny uklad (Aurora 4): puls wypelnia swoje pole, wstega rysuje sie w kole o boku = krotszy wymiar */
#root.cl .lyb > .sec { padding: 0 22px; margin: 18px 0 8px; flex: none; align-self: stretch !important; width: auto; }   /* align-self:start z ukladu natywnego skracal linie opisu sekcji (np. Pokoje) */
#root.cl.tb .lyb > .sec { padding: 0; margin: 0 0 8px; }
#root.cl.tb .lyb .chips, #root.cl.tb .lyb .rooms, #root.cl.tb .lyb .lts { flex: 1; min-height: 0; max-height: none; padding: 0 !important; overflow-y: auto; }
#root.cl.tb .lyb .rooms { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); align-content: start; gap: 10px; flex-direction: row; } #root.cl.tb .lyb .rooms .rm { width: auto; max-width: none; }
#root.cl.tb .lyb .lts { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); align-content: start; } #root.cl.tb:not(.tiles) .lyb .lts .lp { grid-column: auto !important; grid-row: auto !important; }
#root.cl .lyb > * { order: 0 !important; }
.chip.hot.in { opacity: 1 !important; transform: none !important; }   /* ostrzegawcze kafelki bez animacji wejscia - wczesniej czekaly na jej koniec */
#root.cl.tb .lyb .chips { flex-direction: column; overflow-x: hidden; scroll-snap-type: none; gap: 8px; } #root.cl.tb .lyb .chips .chip { width: 100%; max-width: none; flex: none; }
/* uklad natywny tabletu w dashboardach z Managera: trzy kolumny jak w glownym Pulsie, bloki ukladaja sie wg zawartosci (bez sztywnej siatki) */
#root.cl:not(.nat) #b-left { display: contents; }
#root.cl.tb.nat #scroll { grid-template-columns: 310px minmax(0, 1fr) 340px !important; grid-template-rows: auto minmax(0, 1fr) auto !important; column-gap: 20px !important; row-gap: 6px !important; padding: 20px 24px 20px 8px; }
#root.cl.tb.nat #b-left { display: flex; flex-direction: column; gap: 10px; min-width: 0; min-height: 0; overflow: hidden !important; }
#root.cl.tb.nat #b-left > #wxt, #root.cl.tb.nat #b-left > #schl { flex: none; } #root.cl.tb.nat #b-left > #b-now { flex: 1; overflow: hidden; }
#root.cl.tb.nat #wxt .wxo { height: auto; min-height: 0; } #root.cl.tb.nat #schl .sec, #root.cl.tb.nat .lyb > .sec { margin: 4px 0 8px; }
#root.cl.tb.nat #b-lights { max-height: 34vh; min-height: 0; overflow: hidden; }   /* duzo swiatel (np. duzy dom): lista przewija sie wewnatrz, puls zachowuje miejsce */
#root.cl.tb.nat #hero { align-self: start; } #root.cl.tb.nat #b-rooms .rooms { display: flex; flex-direction: column; gap: 10px; overflow-y: auto; } #root.cl.tb.nat #b-rooms .rooms .rm { flex: 1 0 auto; }
#root.cl:not(.tb) #scroll { display: flex; flex-direction: column; }
#root.cl:not(.tb) #scroll > *, #root.cl:not(.tb) #b-left > * { flex: none; }
#root.cl.pgrid:not(.tb) #scroll { display: grid !important; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 12px; align-content: start; grid-auto-flow: row dense; }
#root.cl.pgrid:not(.tb) #scroll > *, #root.cl.pgrid:not(.tb) #b-left > * { grid-column: 1 / -1; min-width: 0; }
#root.cl.pgrid:not(.tb) #scroll > .pw1, #root.cl.pgrid:not(.tb) #b-left > .pw1 { grid-column: span 1; }
#root.cl.pgrid:not(.tb) .lyb:not(.pfh) { min-height: auto !important; }   /* bez tego siatka telefonu sciska blok (Teraz, Swiatla, Pokoje) do samego naglowka */
#root.cl.pgrid:not(.tb) .lyb > * { flex: none !important; } #root.cl.pgrid:not(.tb) .lyb.pfh > .chips, #root.cl.pgrid:not(.tb) .lyb.pfh > .rooms, #root.cl.pgrid:not(.tb) .lyb.pfh > .lts { flex: 1 1 auto !important; min-height: 0; overflow: auto; }   /* listy w blokach: naturalna wysokosc; przy stalej wysokosci bloku przewijaja sie */
#root.cl.pgrid:not(.tb) .pfh { overflow: auto; scrollbar-width: none; } #root.cl.pgrid:not(.tb) .pfh::-webkit-scrollbar { display: none; }
#root.ed:not(.tb) #scroll > *, #root.ed:not(.tb) #b-left > * { position: relative; }
.edpf { position: absolute !important; inset: 0; z-index: 60 !important; } #root.edext:not(.tb) #edbar { display: none !important; } #root.edext:not(.tb) #scroll { padding-bottom: 40px !important; } .edpf .edz { cursor: nwse-resize; }   /* bez tego bloki w kolumnie flex kurcza sie do 0 i nachodza na siebie */
#root.cl:not(.tb) .lyb .rooms { padding-left: 22px; padding-right: 22px; }
/* ===== WYDAJNOSC (slabe tablety): bez backdrop-filter i blur, bez nieskonczonych animacji tla, wygaszanie animacji pod otwartym panelem ===== */
.gl { -webkit-backdrop-filter: none !important; backdrop-filter: none !important; background: linear-gradient(145deg, rgba(40,52,84,.78), rgba(22,30,52,.82)) !important; box-shadow: 0 4px 14px rgba(0,0,0,.22), inset 0 1px 0 rgba(255,255,255,.1) !important; }
#ov .bd { -webkit-backdrop-filter: none !important; backdrop-filter: none !important; background: rgba(4,7,16,.74) !important; animation: none !important; }
#root.tb #ov .bd { background: rgba(4,7,16,.5) !important; }
#vw { -webkit-backdrop-filter: none !important; backdrop-filter: none !important; background: linear-gradient(180deg, rgba(8,12,24,.97), rgba(5,9,18,.99)) !important; }
#root.tb #vw { background: linear-gradient(180deg, #0a1020, #060a14) !important; } #root.tb.vside #vw { background: linear-gradient(160deg, rgba(14,20,38,.98), rgba(5,9,18,.99)) !important; }
/* tablet: tlo okna widoku (takze boki w trybie pelnoekranowym) zgodne z motywem, nie z motywem standardowym */
#root.tb.mx #vw { background: #000 !important; } #root.tb.jv #vw { background: #02070f !important; } #root.tb.gt #vw { background: #14052e !important; }
#root.tb.thx #vw { background: color-mix(in srgb, var(--thbg) 94%, #000) !important; }
#root.tb[class*="th-material"] #vw { background: var(--md-s) !important; }
#sh, #rmn { -webkit-backdrop-filter: none !important; backdrop-filter: none !important; }
#sh.gl, #rmn.gl { background: linear-gradient(160deg, #1a2440, #0d1224) !important; }
.rb { filter: none !important; mix-blend-mode: normal !important; }
#root.tb.lt .rb { animation: none !important; will-change: auto !important; }
.rb.r1 { opacity: .34 !important; } .rb.r2 { opacity: .28 !important; } .rb.r3 { opacity: .16 !important; }
#root.tb.lt .chip, #root.tb.lt .chip.hot { animation: none !important; } #root.tb.lt .chip::after { display: none !important; } #root.tb.lt .rm::before { animation: none !important; }
#root.tb.lt #pulse .dots, #root.tb.lt #pulse .core { animation: none !important; }
#root.busy #s3d *, #root.busy #s3d, #root.busy #scroll *, #root.busy #scroll *::before, #root.busy #scroll *::after, #root.busy #sky * { animation-play-state: paused !important; }
#sh { animation-duration: .22s !important; } #vw.on { animation-duration: .22s !important; } #rmn { animation-duration: .2s !important; }
#scroll { scroll-behavior: auto; } #sh, #rmn, #menu, #vw, .vb { will-change: transform; transform: translateZ(0); }

`;

/* motywy tematyczne: n = nazwa, hs = kolory akcentow, fx = rodzaj animowanych czastek (canvas #mxr), reszta w CSS (#root.th-<id>) */
const PTHEMES = {
  spring: {n: 'Wiosna', hs: {a: '#f9a8d4', b: '#bef264', c: '#fde68a'}, fx: 'petal'}, summer: {n: 'Lato', hs: {a: '#fde047', b: '#38bdf8', c: '#fb923c'}, fx: 'mote'},
  autumn: {n: 'Jesień', hs: {a: '#fb923c', b: '#f59e0b', c: '#ef4444'}, fx: 'leaf'}, winter: {n: 'Zima', hs: {a: '#bfe3ff', b: '#93c5fd', c: '#e0e7ff'}, fx: 'snow'},
  space: {n: 'Kosmos', hs: {a: '#a78bfa', b: '#38bdf8', c: '#f0abfc'}, fx: 'stars'}, aurora: {n: 'Zorza polarna', hs: {a: '#4ade80', b: '#22d3ee', c: '#c084fc'}, fx: ''},
  deep: {n: 'Głębia', hs: {a: '#5eead4', b: '#38bdf8', c: '#a5f3fc'}, fx: 'bubble'}, holo: {n: 'Hologram', hs: {a: '#5ef2c9', b: '#a78bfa', c: '#7dd3fc'}, fx: 'bokeh'},
  glass: {n: 'Glass', hs: {a: '#a8d8ff', b: '#c4b5fd', c: '#ffc9e8'}, fx: ''},
  material: {n: 'Material You', hs: {a: '#d0bcff', b: '#ccc2dc', c: '#efb8c8'}, fx: ''},
  ribbon: {n: 'Strumienie (Pulse)', hs: {a: '#37d6c5', b: '#f0b35a', c: '#f6d89a'}, fx: ''},
  tech3d: {n: 'Tech 3D (telefon)', hs: {a: '#00e5ff', b: '#b6ff3b', c: '#ffb020'}, fx: '', mob: true}};
const PTH_HS = {xmas: {a: '#ff6b7a', b: '#3fe0a5', c: '#ffd166'}, matrix: {a: '#00ff6a', b: '#00c853', c: '#b6ffcf'}, jarvis: {a: '#00e5ff', b: '#4dd0ff', c: '#ffb703'}, vice: {a: '#ff3d9a', b: '#00e5d0', c: '#ffb347'}};
/* id aktualnego motywu Pulse (ta sama logika co w karcie glownej) - wygaszacz dopasowuje do niego zegar i kafelki */
/* dashboard z Managera ma wlasny domyslny motyw (cfg.theme, takze 'auto'): wybor na urzadzeniu jest wtedy zapamietywany osobno dla kazdego dashboardu, zeby nie nadpisywal motywu wybranego przy tworzeniu innego */
const pulseThemeKey = (cfg) => { if (cfg && cfg.theme !== undefined) { let seg = ''; try { seg = String(location.pathname).split('/')[1] || ''; } catch (e) { seg = ''; } if (seg) return 'pulse_theme@' + seg; } return 'pulse_theme'; };
const pulseThemeId = (cfg) => { let t = ''; try { t = localStorage.getItem(pulseThemeKey(cfg)) || ''; } catch (e) { t = ''; } t = t || (cfg && cfg.theme) || 'auto'; if (t === 'auto') { const d = new Date(); return (d.getMonth() === 11 || (d.getMonth() === 0 && d.getDate() <= 6)) ? 'xmas' : ''; } return (t === 'xmas' || PTH_HS[t] || PTHEMES[t]) ? t : ''; };
/*<STUDIO>*/
const STO_ND = {"01-01":"Mieczysław,Mieczysława,Mieszko","01-02":"Abel,Achacy,Achacjusz,Aspazja,Bazyli,Izydor,Jakobina,Jakubina,Makary,Narcyz,Ritka,Stefania,Strzeżysław,Sylwester,Sylwestra,Telesfor,Telesfora","01-03":"Danuta,Piotr,Genowefa","01-04":"Angelika,Aniela,Dobromir,Eugeniusz,Grzegorz,Izabela,Kalutek","01-05":"Edward,Emilian,Hania,Szymon","01-06":"Andrzej,Bolemir,Kacper,Kasper","01-07":"Julian,Lucjan,Walenty","01-08":"Mścisław,Seweryn","01-09":"Antoni,Borzymir,Julian,Julianna","01-10":"Dobrosław,Jan,Paweł","01-11":"Feliks,Krzesimir,Matylda","01-12":"Antoni,Arkadiusz,Benedykt,Czesław,Czesława,Ernest","01-13":"Bogumił,Bogusława,Weronika","01-14":"Feliks (k.,m.),Piotr (k.),Nina,Szczęsny,Domosław,Radogost","01-15":"Aleksander,Dąbrówka,Dobrawa,Domasław,Paweł","01-16":"Marcel,Włodzimierz,Kevin","01-17":"Antoni,Jan,Rościsław","01-18":"Bogumił,Jaropełk,Krystyna,Małgorzata,Piotr","01-19":"Andrzej,Bernard,Erwin,Henryk,Mariusz,Marta,Racimir,Sara","01-20":"Dobiegniew,Fabian,Sebastian","01-21":"Agnieszka,Jarosław,Jarosława,Marcela","01-22":"Anastazy,Dobromysł,Dorian,Marta,Wincenty","01-23":"Jan,Maria","01-24":"Felicja,Mirogniew,Rafaela,Rafał,Tymoteusz","01-25":"Miłosz,Miłowan,Miłowit,Paweł,Tatiana,Maleszka","01-26":"Paula,Paulina,Wanda","01-27":"Angelika,Ilona,Julian","01-28":"Agnieszka,Augustyn,Julian,Karol,Piotr,Radomir","01-29":"Hanna,Walerian,Zdzisław","01-30":"Feliks,Gerard,Maciej,Marcin,Martyna,Sebastian","01-31":"Euzebiusz,Jan,Piotr","02-01":"Dobrochna,Iga,Ignacy,Paweł,Siemirad,Żegota","02-02":"Joanna,Korneliusz,Maria,Miłosława,Rory","02-03":"Błażej,Ashish,Oskar,Stefan,Telimena","02-04":"Andrzej,Gilbert,Jan,Joanna,Józef,Weronika,Witosława","02-05":"Aga,Agata,Jakb,Jan,Paweł,Piotr","02-06":"Antoni,Bogdan,Bohdan,Dorota,Ksenia,Szymon","02-07":"Alfons,Parteniusz,Partenia,Romeusz,Romuald,Rozalia,Ryszard,Sulisław","02-08":"Gniewomir,Jan,Paweł,Piotr,Sebastian","02-09":"Bernard,Eryk,Eryka","02-10":"Gabriel,Jacek,Elwira,Erica","02-11":"Lucjan,Maria,Olgierd,Świętomira","02-12":"Julian,Laurenty,Nora","02-13":"Grzegorz,Jordan,Katarzyna,Toligniew,Linda","02-14":"Walenty,Dobiesława,Józef,Konrad,Krystyna,Lilian,Liliana,Mikołaj,Niemir,Niemira,Zenon,Cyryl","02-15":"Georgina,Jordan,Jowita,Józef,Klaudiusz","02-16":"Bernard,Dan,Danuta,Julianna","02-17":"Donata,Franciszek,Julian,Konstanty,Łukasz,Niegomir,Zbigniew,Zbyszko","02-18":"Albert,Alberta,Krystiana,Więcesława,Zuzanna","02-19":"Arnold,Henryk,Konrad","02-20":"Leon,Ludmiła,Ludomiła","02-21":"Eleonora,Feliks,Teodor","02-22":"Marta,Małgorzata,Piotr,Wiktor","02-23":"Bądzimir,Damian,Piotr,Roma,Seweryn","02-24":"Bogurad,Bogusz,Boguta,Maciej,Piotr","02-25":"Bolebor,Cezary,Maciej,Małgorzata","02-26":"Aleksander,Bogumił,Cezariusz,Mirosław,Ewelina,Aleksandra","02-27":"Aleksander,Anastazja,Gabriel,Gabriela,Sierosława","02-28":"Józef,Roman,Lech","02-29":"Dobronieg,Roman","03-01":"Albin,Antoni,Antonina,Amelia,Feliks,Herakles,Joanna,Józef,Piotr,Leo","03-02":"Franciszek,Helena,Henryk,Krzysztof,Michał,Paweł,Piotr,Radosław","03-03":"Hieronim,Maryna","03-04":"Adrian,Adriana,Arkadiusz,Eugeniusz,Kazimierz,Lucja","03-05":"Adrian,Adriana,Fryderyk,Jan,Oliwia,Wacław,Wacława","03-06":"Eugenia,Jordan,Klaudian,Róża,Wiktor,Wojsław","03-07":"Felicja,Paweł,Tomasz","03-08":"Beata,Jan,Julian,Miligost,Miłogost,Stefan","03-09":"Dominik,Franciszka,Katarzyna","03-10":"Aleksander,Karina,Borzysław,Cyprian","03-11":"Benedykt,Drogosława,Edwin,Konstantyn,Rozyna","03-12":"Bernard,Blizbor,Grzegorz,Józefina","03-13":"Bożena,Ernest,Kasjan,Krystyna,Marek","03-14":"Bożeciecha,Jakub,Leon,Matylda,Michał","03-15":"Gościmir,Klemens,Krzysztof,Ludwika","03-16":"Henryka,Herbert,Izabela","03-17":"Gertruda,Jan,Patryk,Zbigniew,Zbyszko","03-18":"Aleksander,Boguchwał,Cyryl,Edward","03-19":"Bogdan,Józef","03-20":"Aleksander,Aleksandra,Bogusław,Klaudia","03-21":"Benedykt,Lubomira,Mikołaj","03-22":"Bogusław,Katarzyna,Kazimierz,Paweł","03-23":"Feliks,Katarzyna,Piotr","03-24":"Gabriel,Marek,Szymon","03-25":"Ireneusz,Łucja,Lucja,Lutomysł,Maria,Wieńczysław","03-26":"Emanuel,Feliks,Manuela,Teodor","03-27":"Benedykt,Ernest,Jan,Lidia,Rupert","03-28":"Aniela,Antoni,Jan","03-29":"Cyryl","03-30":"Amelia,Aniela,Częstobor,Jan","03-31":"Balbina,Beniamin,Dobromira,Kornelia","04-01":"Grażyna,Katarzyna,Teodora,Tolisław,Zbigniew,Zbyszko","04-02":"Franciszek,Sądomir,Władysław,Władysława","04-03":"Antoni,Cieszygor,Jakub,Ryszard","04-04":"Benedykt,Izydor,Wacław,Wacława","04-05":"Borzywoj,Irena,Wincenty,Jam","04-06":"Ada,Adam,Ireneusz,Katarzyna,Świętobor","04-07":"Donata,Przecław","04-08":"Cezary,Radosław,Sieciesława","04-09":"Dobrosława,Dymitr,Maja","04-10":"Antoni,Daniel,Henryk,Małgorzata,Michał","04-11":"Filip,Jaromir,Leon,Marek,Gijs","04-12":"Andrzej,Iwan,Juliusz,Siemiodrog,Wiktor,Zenon","04-13":"Jan,Justyn,Małgorzata,Marcin,Przemysł,Przemysław","04-14":"Julianna,Justyn,Maria,Myślimir","04-15":"Anastazja,Leonid,Wacław,Wacława","04-16":"Erwin,Julia,Ksenia,Nikita,Nosisław","04-17":"Jakub,Józef,Klara,Radociech,Robert,Rudolf,Stefan","04-18":"Bogusław,Bogusława,Gościsław","04-19":"Cieszyrad,Czechasz,Czesław,Leon,Tymon,Werner,Włodzimierz","04-20":"Agnieszka,Czechoń,Czesław,Nawoj,Szymon,Teodor,Mario","04-21":"Bartosz,Drogomił,Feliks,Konrad,Jeannette","04-22":"Kajus,Kaja,Łukasz,Teodor","04-23":"Gerard,Helena,Jerzy,Wojciech","04-24":"Aleksander,Erwin,Grzegorz,Joanna","04-25":"Jarosław,Marek","04-26":"Maria,Marzena,Spycimir","04-27":"Andrzej,Bożebor,Martyn,Piotr,Zyta","04-28":"Maria,Paweł","04-29":"Angelina,Augustyn,Bogusław,Piotr,Robert","04-30":"Bartłomiej,Jakub,Katarzyna,Marian,Yvie","05-01":"Aniela,Filip,Jakub,Józef,Lubomir,Maja,Zofia","05-02":"Walter,Witomir,Zygmunt,Wouter","05-03":"Aleksander,Antonina,Maria,Mariola,Świętosława,Nilam","05-04":"Grzegorz,Michał,Monika,Florian","05-05":"Irena,Teodor,Waldemar","05-06":"Gościwit,Jan","05-07":"Benedykt,Bogumir,Ludmiła,Ludomiła","05-08":"Marek,Michał,Piotr,Stanisław","05-09":"Bożydar,Grzegorz,Karolina,Mikołaj","05-10":"Częstomir,Jan","05-11":"Filip,Franciszek,Iga,Ignacy,Lew,Lutogniew,Mira,Żegota","05-12":"Dominik,Jan,Joanna,Wszemił,Pankracy","05-13":"Andrzej,Ciechosław,Gloria,Magdalena,Piotr,Robert","05-14":"Dobiesław,Wiktor,Maciej","05-15":"Jan,Zofia,Abhishek","05-16":"Andrzej,Jędrzej,Szymon,Wieńczysław","05-17":"Bruno,Sławomir,Weronika,Wiktor","05-18":"Aleksander,Alicja,Edwin,Eryk,Eryka,Feliks,Irena,Myślibor","05-19":"Augustyn,Celestyn,Mikołaj,Pękosław,Piotr,Timur","05-20":"Bronimir,Teodor,Wiktoria","05-21":"Donata,Jan,Tymoteusz,Wiktor,Nilam","05-22":"Emil,Helena,Jan,Julia,Ryta,Wiesław,Wiesława,Wisława","05-23":"Budziwoj,Emilia,Iwona,Jan,Michał","05-24":"Cieszysława,Jan,Joanna,Maria,Milena,Zula,Zuzanna","05-25":"Grzegorz,Imisława,Maria Magdalena","05-26":"Filip,Marianna,Paulina,Ewelina,Więcemił","05-27":"Jan,Juliusz,Lucjan,Magdalena,Radowit","05-28":"Augustyn,Jaromir,Wiktor,Wrocimir","05-29":"Bogusława,Maksymilian,Maria,Magdalena,Teodor,Urszula","05-30":"Feliks,Joanna","05-31":"Aniela,Bożysława,Teodor","06-01":"Bernard,Jakub,Konrad,Magdalena,Nikodem,Symeon,Świętopełk","06-02":"Eugeniusz,Maria,Marianna,Mariana,Mikołaj,Piotr,Racisław","06-03":"Konstantyn,Leszek,Paula,Tamara,Oliwia","06-04":"Franciszek,Gościmił,Karol,Nilam","06-05":"Dobrociech,Dobromir,Dobrymir","06-06":"Dominika Rak,Norbert,Paulina,Więcerad","06-07":"Antoni,Ciechomir,Jarosław,Paweł,Robert,Wiesław,Wisław","06-08":"Maksym,Seweryn,Wyszesław","06-09":"Felicjan","06-10":"Bogumił,Edgar,Małgorzata","06-11":"Feliks,Radomił","06-12":"Antonina,Jan,Leon,Wyszemir","06-13":"Antoni,Chociemir,Lucjan,Maria,Magdalena,Tobiasz","06-14":"Eliza,Justyn,Justyna,Ninogniew","06-15":"Angelina,Jolanta,Witold,Witołd,Witolda,Witosław","06-16":"Alina,Aneta,Budzimir,Jan,Justyna","06-17":"Agnieszka,Drogomysł,Franciszek,Laura,Marcjan,Radomił","06-18":"Elżbieta,Marek,Marina,Paula","06-19":"Julianna","06-20":"Bogna,Bogumiła,Bożena,Franciszek,Michał,Rafaela,Rafał","06-21":"Alicja,Domamir,Marta,Teodor","06-22":"Broniwoj,Paulina","06-23":"Józef,Piotr,Wanda,Zenon","06-24":"Dan,Danisz,Danuta,Emilia,Jan","06-25":"Lucja,Łucja,Tolisława","06-26":"Jan,Paweł","06-27":"Maria Magdalena,Władysław,Władysława","06-28":"Ireneusz,Nilam,Józef,Leon,Paweł","06-29":"Dalebor,Paweł,Piotr","06-30":"Ciechosława,Emilia,Lucyna,Kaitlyn","07-01":"Halina,Marian,Hanya","07-02":"Maria,Piotr,Jagoda","07-03":"Jacek,Leon,Miłosław","07-04":"Elżbieta,Józef,Julian,Teodor,Wielisław","07-05":"Antoni,Bartłomiej,Jakub,Karolina,Michał","07-06":"Chociebor,Dominik,Dominika,Łucja,Lucja,Niegosław","07-07":"Antoni,Kira,Piotr,Benedykt,Cyryl,Lucjan","07-08":"Adrian,Adrianna,Chwalimir,Edgar,Elżbieta,Eugeniusz","07-09":"Łucja,Lucja,Mikołaj,Weronika,Zenon,Lauren,Sylwia","07-10":"Aleksander,Amelia,Aniela,Filip","07-11":"Cyprian,Kalina,Olga","07-12":"Andrzej,Euzebiusz,Feliks,Henryk,Paweł,Piotr,Tolimir,Weronika","07-13":"Ernest,Eugeniusz,Jakub,Justyna,Małgorzata,Radomiła,Sara","07-14":"Damian,Dobrogost,Franciszek,Izabela,Marcelina","07-15":"Daniel,Dawid,Henryk,Iga,Ignacy,Lubomysł,Niecisław,Włodzimierz,Żegota","07-16":"Andrzej,Maria Magdalena,Marika,Stefan,James","07-17":"Aleksander,Renger,Andrzej,Bogdan,Marcelina,Maria Magdalena,Aneta","07-18":"Erwin,Kamil,Karolina,Robert,Szymon,Unisław","07-19":"Lutobor,Wincenty","07-20":"Czechoń,Czesław,Małgorzata,Paweł","07-21":"Andrzej,Daniel,Paulina,Stojsław,Wiktor","07-22":"Bolesława,Bolisława,Maria Magdalena,Milenia,Więcemiła","07-23":"Bogna,Żelisław","07-24":"Antoni,Kinga,Krystyna,Olga,Wojciecha","07-25":"Jakub,Krzysztof,Sławosz,Walentyna","07-26":"Anna,Baldev,Grażyna,Mirosława","07-27":"Julia,Marta,Natalia,Wszebor","07-28":"Marcela,Świętomir,Wiktor","07-29":"Konstantyn,Maria,Marta,Olaf","07-30":"Julia,Julita,Ludmiła,Maryna","07-31":"Emilian,Helena,Iga,Ignacy,Ludomir","08-01":"Konrad,Piotr","08-02":"Borzysława,Karina,Maria,Stefan","08-03":"Augusta,Lidia,Nikodem,Szczepan","08-04":"Dominik,Maria,Mironieg,Nadia","08-05":"Emil,Maria,Stanisława","08-06":"Jakub,Sława,Stefan,Wincenty","08-07":"Anna,Dobiemir,Donata,Dorota,Kajetan","08-08":"Cyprian,Cyryl,Emil,Emilian,Emiliusz","08-09":"Jan,Klarysa,Miłorad,Roman","08-10":"Bogdan,Borys","08-11":"Aleksander,Włodzimierz,Włodziwoj,Zula,Zuzanna","08-12":"Klara,Lech,Piotr,Tara","08-13":"Diana,Helena,Jan,Kasjan,Radomiła,Wojbor","08-14":"Dobrowoj,Euzebiusz","08-15":"Maria,Stefan","08-16":"Domarad,Domarat,Joachim","08-17":"Anastazja,Angelika,Anita,Eliza,Jacek,Jaczewoj,Joanna,Julianna,Miron,Żanna","08-18":"Bogusława,Bronisław,Bradley,Bronisz,Helena,Ilona,Klara","08-19":"Bolesław,Emilia,Jan,Julian,Juliusz,Piotr","08-20":"Jan,Samuel,Samuela,Sieciech,Sobiesław,Świeciech","08-21":"Emilian,Filipina,Franciszek,Joanna,Kazimiera,Męcimir","08-22":"Cezary,Nilam,Dalegor,Maria,Namysław,Tymoteusz,Zygfryd","08-23":"Filip,Laurenty","08-24":"Bartłomiej,Cieszymir,Jerzy,Joanna,Malina,Michalina,Albert","08-25":"Grzegorz,Luiza,Michał,Sieciesław","08-26":"Dobroniega,Joanna,Konstanty,Maksym,Maria","08-27":"Cezary,Józef,Monika,Małgorzata,Teodor","08-28":"Adelina,Aleksander,Aleksy,Augustyn,Patrycja,Sobiesław,Stronisław","08-29":"Gita,Jan,Racibor,Sabina","08-30":"Częstowoj,Miron,Rebeka,Róża,Szczęsna,Szczęsny","08-31":"Bohdan,Paulina,Rajmund,Świętosław","09-01":"Bronisław,Bronisława,Bronisz","09-02":"Bohdan,Czesław,Eliza,Henryk,Julian,Stefan,Tobiasz,Witomysł","09-03":"Antoni,Bartłomiej,Bronisław,Bronisz,Izabela,Jan,Joachim,Mojmir,Szymon,Wincenty,Zenon","09-04":"Ida,Lilianna,Rościgniew,Róża,Rozalia","09-05":"Dorota,Justyna,Stronisława,Wawrzyniec","09-06":"Albin,Beata,Eugenia,Eugeniusz,Michał,Uniewit","09-07":"Domasława,Domisława,Marek,Regina,Rena,Ryszard","09-08":"Adrian,Adrianna,Maria,Radosław,Radosława,Klementyna","09-09":"Augustyna,Aureliusz,Piotr,Ścibor,Ścibora,Sergiusz,Sobiesąd","09-10":"Aldona,Łukasz,Mikołaj,Mścibor","09-11":"Feliks,Jacek,Jan,Naczesław","09-12":"Amadeusz,Maria,Piotr,Sylwin","09-13":"Aleksander,Eugenia,Filip,Lubor,Morzysław,Szeliga","09-14":"Bernard,Cyprian,Roksana,Siemomysł,Szymon","09-15":"Maria,Nikodem","09-16":"Cyprian,Edyta,Eugenia,Franciszek,Kamila,Kornel,Lucja,Łucja,Wiktor","09-17":"Drogosław,Franciszek,Justyn,Justyna,Teodora","09-18":"Dobrowit,Irena,Józef,Stefania","09-19":"Konstancja,Teodor,Więcemir","09-20":"Agnieszka,Barbara,Dionizy,Eustachiusz,Eustachy,Fausta,Faustyna,Filipina,Irena,Klemens,Mieczysława,Miłowuj,Oleg,Perpetua,Protazy","09-21":"Bożeciech,Bożydar,Jonasz,Laurenty,Mateusz,Mira","09-22":"Joachim,Maurycy,Prosimir,Scott,Tomasz","09-23":"Boguchwała,Bogusław,Elżbieta,Krzysztof,Libert,Litoriusz,Liwiusz,Piotr,Tekla,Zachariusz","09-24":"Gerard,Maria,Teodor,Tomir,Uniegost","09-25":"Aurelia,Franciszek,Kamil,Ładysław,Piotr,Świętopełk,Wincenty,Władysław,Władysława","09-26":"Cyprian,Euzebiusz,Justyna,Łękomir","09-27":"Amadeusz,Damian,Nilam","09-28":"Jan,Luba,Lubosza,Marek,Nikita,Sylwin,Wacław,Wacława,Więcesław","09-29":"Michał,Rafał,Gabriel","09-30":"Grzegorz,Hieronim,Honoriusz,Imisław,Rachela,Wera,Wiera,Wiktor,Zofia","10-01":"Danuta,Remigiusz,Cieszysław,Dan,Danisz,Igor,Jan,Remigiusz","10-02":"Stanimir,Teofil","10-03":"Gerard,Józefa,Sierosław,Teresa","10-04":"Edwin,Franciszek,Konrad,Rozalia","10-05":"Częstogniew,Donata,Igor,Justyn,Konstancjusz","10-06":"Artur,Bronisław,Bronisz,Emil,Roman","10-07":"Justyna,Marek,Maria,Rościsława,Stefan,Mirella","10-08":"Bryda,Brygida,Laurencja,Marcin,Wojsława","10-09":"Bogdan,Jan,Ludwik,Sara","10-10":"Franciszek,Lutomir,Paulina,Tomił","10-11":"Aldona,Dobromiła,Emil,Emilian,Emiliusz,Maria,Marian","10-12":"Maksymilian,Witold","10-13":"Daniel,Edward,Mikołaj,Siemisław","10-14":"Alan,Bernard,Dominik","10-15":"Jadwiga,Teresa,Nilam","10-16":"Aurelia,Gerard,Grzegorz","10-17":"Lucyna,Małgorzata,Marian,Wiktor","10-18":"Julian,Łukasz","10-19":"Ferdynand,Piotr,Siemowit,Skarbimir,Ziemowit,Oliwia","10-20":"Irena,Nilam","10-21":"Bernard,Celina,Dobromił,Elżbieta,Urszula","10-22":"Filip,Halka","10-23":"Iga,Ignacy,Jan,Marlena,Roman,Seweryn,Teodor,Włościsław,Żegota","10-24":"Antoni,Boleczest,Filip,Marcin,Rafaela,Rafał,Soyazhe","10-25":"Daria,Kryspin,Sambor,Taras","10-26":"Dymitriusz,Łucjan,Lucyna,Ludmiła,Lutosław","10-27":"Iwona,Sabina,Wincenty","10-28":"Szymon,Tadeusz,Wszeciech","10-29":"Euzebia,Franciszek,Lubogost,Teodor,Wioletta","10-30":"Edmund,Klaudiusz,Przemysław,Sądosław","10-31":"Antoni,Antonina,Godzimir,Lucylla,Łukasz,Dezemir","11-01":"Andrzej,Seweryn,Warcisław,Lucas,Wiktoryna","11-02":"Bohdana,Bożydar,Małgorzata,Stojmir,Tobiasz","11-03":"Bogumił,Cezary,Chwalisław,Hubert,Sylwia","11-04":"Mściwój,Olgierd,Karol","11-05":"Elżbieta,Florian,Jakub","11-06":"Feliks,Leonard,Trzebowit,Ziemowit","11-07":"Antoni,Florentyn,Przemił","11-08":"Dymitr,Klaudiusz,Seweryn,Wiktor","11-09":"Bogudar,Genowefa,Teodor,Ursyn","11-10":"Andrzej,Lena,Leon,Ludomir,Stefan","11-11":"Anastazja,Bartłomiej,Maciej,Marcin,Spycisław,Teodor","11-12":"Cibor,Czcibor,Jonasz,Krystyn,Marcin,Renata,Witold","11-13":"Arkadiusz,Eugeniusz,Jan,Mikołaj,Stanisław","11-14":"Aga,Damian,Elżbieta,Emil,Emiliusz,Józef,Judyta,Ścibor,Ścibora,Wszerad","11-15":"Alfons,Artur,Gurias,Idalia,Józef,Leopold,Leopoldyna,Przybygniew,Roger","11-16":"Edmund,Marek,Maria,Niedamir,Otomar,Paweł,Piotr","11-17":"Grzegorz","11-18":"Agnieszka,Aniela,Cieszymysł,Klaudyna,Roman,Tomasz","11-19":"Elżbieta,Mironiega,Paweł,Seweryn","11-20":"Edmund,Feliks,Gareth,Sędzimir","11-21":"Janusz,Konrad,Maria,Piotr,Regina,Rena,Twardosław,Wiesław,Kalutek","11-22":"Cecylia,Marek,Wszemiła","11-23":"Adela,Klemens,Przedwoj","11-24":"Dobrosław,Emilia,Emma,Franciszek,Gerard,Jan,Pęcisław","11-25":"Katarzyna,Tęgomir,Zeki","11-26":"Dobiemiest,Jan,Konrad,Lechosław,Lechosława,Leonard,Sylwester","11-27":"Dominik,Maksymilian,Stojgniew,Walery","11-28":"Gościrad,Grzegorz,Jakub,Lesław,Lesława,Zdzisław","11-29":"Błażej,Bolemysł,Fryderyk,Przemysł","11-30":"Andrzej,Justyna,Konstanty","12-01":"Blanka,Długosz,Edmund,Iwa,Natalia,Sobiesława","12-02":"Aurelia,Balbina,Bibiana,Budzisław,Budzisława,Ludwina,Paulina,Sulisław,Sylweriusz,Sylwery,Wiktoryn,Zbylut","12-03":"Franciszek,Kasjan,Lucjusz,Unimir","12-04":"Barbara,Hieronim,Krystian,Piotr","12-05":"Gerald,Krystyna,Pęcisława","12-06":"Emilian,Jarogniew,Mikołaj,Nicole","12-07":"Marcin,Ninomysł","12-08":"Boguwola,Maria,Światozar","12-09":"Joachim,Wielisława,Wiesław","12-10":"Andrzej,Daniel,Judyta,Julia,Maria","12-11":"Daniela,Julia,Stefan,Waldemar,Wojmir","12-12":"Aleksander,Dagmara","12-13":"Lucja,Łucja,Otylia","12-14":"Alfred,Izydor,Sławobor","12-15":"Celina,Iga,Ignacy,Krystiana,Nina,Wolimir,Żegota","12-16":"Alina,Zdzisława","12-17":"Florian,Jolanta,Żyrosław","12-18":"Bogusław,Gracjan,Laurencja,Wszemir,Samantha","12-19":"Beniamin,Dariusz,Gabriela,Mścigniew,Tymoteusz","12-20":"Bogumiła,Dominik","12-21":"Tomasz,Tomisław","12-22":"Beata,Drogomir,Franciszka,Zenon","12-23":"Sławomir,Sławomira,Wiktoria","12-24":"Adam,Adamina,Adela,Ewa,Ewelina,Grzegorz","12-25":"Anastazja,Eugenia,Piotr,Mikołaj","12-26":"Szczepan,Wróciwoj,Sylwia,Anna,Marie,Magdalena","12-27":"Cezary,Jan,Radomysł","12-28":"Antoni,Dobrowiest,Emma","12-29":"Dawid,Domawit,Dominik,Gosław,Jonatan,Marcin,Tomasz","12-30":"Dawid,Eugeniusz,Katarzyna,Uniedrog,Milena","12-31":"Korneliusz,Melania,Sebastian,Sylwester"};   /* polskie imieniny (dzien MM-DD -> imiona) */
/*</STUDIO>*/
const PULSE_VIEWS = {
  pogoda: ['Pogoda', 'mdi:weather-partly-cloudy'], kalendarz: ['Kalendarz', 'mdi:calendar-month-outline'], szkola: ['Szkoła', 'mdi:school-outline'], klimat: ['Klimat', 'mdi:thermometer'],
  powietrze: ['Powietrze', 'mdi:leaf'], baterie: ['Baterie', 'mdi:battery-heart-variant'], multimedia: ['Multimedia', 'mdi:play-box-outline'], radio: ['Radio', 'mdi:radio'], tv: ['Program TV', 'mdi:television-guide'],
  historia: ['Historia dnia', 'mdi:text-box-search-outline'], serwer: ['Serwer', 'mdi:server'], f1: ['Formuła 1', 'mdi:flag-checkered'], asystent: ['Asystent', 'mdi:creation'], studiov: ['Widok', 'mdi:view-dashboard-outline'], automatyzacje: ['Automatyzacje', 'mdi:robot-outline'],
  ogrzewanie: ['Ogrzewanie', 'mdi:thermostat'], bramy: ['Zasłony i bramy', 'mdi:gate'], odkurzacz: ['Odkurzacz', 'mdi:robot-vacuum'], energia: ['Energia', 'mdi:lightning-bolt-circle'], ustawienia: ['Ustawienia', 'mdi:cog-outline'], zadania: ['Zadania', 'mdi:format-list-checks'], guard: ['Aurora Guard', 'mdi:shield-lock-outline'], skform: ['Szkoła · formularz', 'mdi:email-edit-outline'], pokoj: ['Pokój', 'mdi:sofa-outline']
};

/* kontur pokoju w kafelku: ikona pomieszczenia rysowana cienka kreska w rogu (dobierana wg nazwy / ikony pokoju) */
const ROOM_LINE = {
  living: '<path d="M5 11V8.5A2.5 2.5 0 0 1 7.5 6h9A2.5 2.5 0 0 1 19 8.5V11"/><path d="M3 12.5A1.5 1.5 0 0 1 6.5 12v2h11v-2A1.5 1.5 0 0 1 21 12.5V17a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M6 18v2M18 18v2"/>',
  kitchen: '<path d="M7 14.5A3.5 3.5 0 0 1 6.5 8 4 4 0 0 1 12 5a4 4 0 0 1 5.5 3 3.5 3.5 0 0 1-.5 6.5V19H7z"/><path d="M7 16.5h10"/>',
  bath: '<path d="M6 21V8a4 4 0 0 1 4-4h3"/><path d="M13 4.5a6.5 6.5 0 0 1 6.5 6.5H13z"/><path d="M14 14.5V16M17 14.5V16M11 14.5V16M15.5 18.5V20M12.5 18.5V20M18.5 18.5V20"/>',
  hall: '<rect x="6" y="3" width="12" height="18" rx="1.2"/><circle cx="15" cy="12.5" r=".9"/><path d="M3 21h18"/>',
  kid: '<path d="M12 21v-8"/><path d="M7.5 5.5c0 4 1.7 7.5 4.5 7.5s4.5-3.5 4.5-7.5l-2.5 2L12 4 10 7.5z"/><path d="M12 18c-3 0-4.5-1.5-4.5-3.5M12 17c2.8 0 4.5-1.5 4.5-3.5"/>',
  game: '<path d="M7 8h10a4.5 4.5 0 0 1 4.3 3.2l.8 3A2.7 2.7 0 0 1 17.5 16.5L16 15H8l-1.5 1.5A2.7 2.7 0 0 1 1.9 14.2l.8-3A4.5 4.5 0 0 1 7 8z"/><path d="M8 10.5v3M6.5 12h3"/><circle cx="15.5" cy="11" r=".8"/><circle cx="17.5" cy="13" r=".8"/>',
  bed: '<path d="M3 19V6M3 15h18v4M21 15v-2.500A3.500 3.500 0 0 0 17.500 9H11v6"/><circle cx="7" cy="11" r="2"/>',
  office: '<rect x="3" y="14" width="18" height="2.500" rx="1"/><path d="M5 16.500V21M19 16.500V21"/><rect x="7" y="4" width="10" height="7" rx="1"/><path d="M12 11v3"/>',
  generic: '<path d="M4 11.500 12 4l8 7.500"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>'
};
const roomKind = (r) => { const sx = (r.name || '') + ' ' + (r.id || ''), ic = r.icon || '';
  if (/kuch|kitchen/i.test(sx) || /chef|stove|silverware|pot-steam|fridge/.test(ic)) return 'kitchen';
  if (/łazien|lazien|wc|toalet|bath/i.test(sx) || /shower|bathtub|toilet/.test(ic)) return 'bath';
  if (/przedpok|korytarz|hall|wejści|wejsci|sień|sien/i.test(sx) || /door/.test(ic)) return 'hall';
  if (/salon|living|jadal|dzienn/i.test(sx) || /sofa|couch|television/.test(ic)) return 'living';
  if (/sypial|bedroom/i.test(sx) || /(^|:)bed/.test(ic)) return 'bed';
  if (/biur|gabinet|office|pracow/i.test(sx) || /desk|laptop|monitor/.test(ic)) return 'office';
  if (/controller|gamepad/.test(ic)) return 'game';
  if (/pok[oó]j|room|dzieci|kid/i.test(sx) || /flower|teddy|baby|rocket|unicorn/.test(ic)) return 'kid';
  return 'generic'; };
const ROOM_MOD = {living: 'mdi:sofa-outline', kitchen: 'mdi:pot-steam-outline', bath: 'mdi:bathtub-outline', hall: 'mdi:coat-rack', kid: 'mdi:teddy-bear', game: 'mdi:gamepad-variant-outline', bed: 'mdi:bed-king-outline', office: 'mdi:desk', generic: 'mdi:home-outline'};   /* nowoczesne ikony pokoi (styl kafelka 'm') */
const roomArt = (r) => `<svg class="art" viewBox="0 0 24 24" aria-hidden="true">${ROOM_LINE[roomKind(r)]}</svg>`;

class AuroraPulseCard extends AuroraBase {
  constructor() { super(); this._vw = null; this._vst = []; this._view = 'home'; this._pExp = new Set(); this._pEvR = 7; this._pSk = {k: '', t: 'przeglad'}; this._pSkx = new Set(); }
  /* parent wywoluje te metody po zaladowaniu danych - w tej karcie nie ma ich elementow */
  _renderSub() { } _applyView() { } _route() { } _school() { } _now() { }
  setConfig(cfg) {
    this._config = Object.assign({aurora: true}, cfg || {});
    this._pcOwn = null; PC = PC0; if (this._config.cfg && typeof this._config.cfg === 'object') { PC = Object.assign({}, this._config.empty ? PC_EMPTY : PC0, this._config.cfg); this._pcOwn = PC;  }
    this.shadowRoot.innerHTML = `<style>${PULSE_CSS}</style><div id="root"><div id="xm"></div><div id="sky"><i class="rb r1"></i><i class="rb r2"></i><i class="rb r3"></i></div><div id="fx"></div><canvas id="mxr"></canvas>
      <div id="scroll"><div id="hero"></div><div id="pulse" class="pcd"></div><div id="lc"><div id="wxt"></div><div class="sec in" id="sect" style="--i:5">Teraz</div><div class="chips" id="chips"></div><div id="schl"></div></div>
      <div class="sec in" style="--i:7" id="secr">Pokoje</div><div class="rooms" id="rooms"></div><div class="sec in" id="secl" style="--i:8">Światła</div><div class="lts" id="lts"></div><div id="plg"></div></div>
      <div id="bento"></div>
      <div id="vw"><div class="vh"><button class="bk gl" data-a="back" aria-label="Wstecz"><ha-icon icon="mdi:arrow-left"></ha-icon></button><div class="ti" id="vt"></div><span class="ic" id="vi"></span></div><div class="vb" id="vb"></div></div>
      <nav id="dock" class="gl"><div id="orbw"><button id="orb" data-a="orb" aria-label="Asystent"><i class="rp"></i><i class="rp r2"></i><ha-icon icon="mdi:creation"></ha-icon><span class="bars"><i></i><i></i><i></i><i></i><i></i></span></button></div>
      </nav>
      <nav id="bnav"></nav>
      <div id="ov"><div class="bd" data-a="closeov"></div><div id="menu" style="display:none"></div><div id="rmn" class="gl" style="display:none"></div><div id="sh" class="gl" style="display:none"></div></div><div id="alm"></div><div id="toast"></div></div>`;
    this._built = true; this._pg = {}; this._fxK = ''; this._pDk = null;
    this._pTb(); if (!this._pRz) { this._pRz = () => this._pTb(); window.addEventListener('resize', this._pRz); }
    const r = this.shadowRoot; this._root = r.getElementById('root'); this._scr = r.getElementById('scroll'); if (this._scr && !this._pScL) { this._pScL = () => { if (!this._pScOn) { this._pScOn = true; this._root.classList.add('scr'); } clearTimeout(this._pScT); this._pScT = setTimeout(() => { this._pScOn = false; this._root.classList.remove('scr'); }, 160); }; this._root.addEventListener('scroll', this._pScL, {passive: true, capture: true});   /* capture: przewijanie dowolnej listy (tablet: kolumny) */ }   /* telefon: na czas przewijania wstrzymaj animacje (glicze kafelkow i pulsu) */
    r.addEventListener('click', (e) => this._pclick(e));
    r.addEventListener('pointerdown', (e) => { const t = e.target.closest && e.target.closest('[data-a="tg"]'); if (!t || !/^light\./.test(t.dataset.e || '')) return; const o = this._hass && this._hass.states[t.dataset.e], M = (o && o.attributes.supported_color_modes) || []; if (!M.some((m) => m !== 'onoff')) return; this._lx = e.clientX; this._ly = e.clientY; clearTimeout(this._lpT); this._lpT = setTimeout(() => { this._lpFired = true; if (navigator.vibrate) { try { navigator.vibrate(15); } catch (x) { /* ignore */ } } this._lE = t.dataset.e; this._pSheet('light'); }, 480); });
    r.addEventListener('pointerdown', (e) => { if (e.target.type === 'range') this._lDrag = 1; });
    r.addEventListener('change', (e) => { const sx = e.target.closest && e.target.closest('[data-stsrc]'); if (sx && sx.value) { this._call('media_player', 'select_source', {entity_id: sx.dataset.stsrc, source: sx.value}); return; } const x = e.target.closest && e.target.closest('[data-stsl]'); if (!x) return; const en = x.dataset.stsl, dom = en.split('.')[0], v = +x.value;   /* kafelek Suwak */
      if (dom === 'light') this._call('light', 'turn_on', {entity_id: en, brightness_pct: v}); else if (dom === 'cover') this._call('cover', 'set_cover_position', {entity_id: en, position: v}); else if (dom === 'media_player') this._call('media_player', 'volume_set', {entity_id: en, volume_level: v / 100}); else if (dom === 'fan') this._call('fan', 'set_percentage', {entity_id: en, percentage: v}); else this._call(dom === 'number' ? 'number' : 'input_number', 'set_value', {entity_id: en, value: v}); });
    r.addEventListener('input', (e) => { const x = e.target.closest && e.target.closest('[data-stsl]'); if (!x) return; const lb = x.parentElement && x.parentElement.querySelector('.st-slv'); x.style.setProperty('--sp', ((x.value - x.min) / ((x.max - x.min) || 1) * 100).toFixed(1) + '%'); if (lb) lb.textContent = String(x.value).replace('.', ',') + (lb.textContent.match(/[^0-9,.-]+$/) || [''])[0]; });
    r.addEventListener('pointerdown', (e) => { if (this._stEd || !this._pStudio()) return; const tl = e.target.closest && e.target.closest('.st[data-th]'); if (!tl) return; const x0 = e.clientX, y0 = e.clientY; clearTimeout(this._stHoldT);
      const stop = () => { clearTimeout(this._stHoldT); r.removeEventListener('pointerup', stop); r.removeEventListener('pointercancel', stop); r.removeEventListener('pointermove', mv); }, mv = (ev) => { if (Math.abs(ev.clientX - x0) > 10 || Math.abs(ev.clientY - y0) > 10) stop(); };
      r.addEventListener('pointerup', stop); r.addEventListener('pointercancel', stop); r.addEventListener('pointermove', mv);
      this._stHoldT = setTimeout(() => { stop(); if (this._pStoAct(tl.dataset.tid, 'hold', tl.closest('#vb') && this._vw && this._vw.k === 'studiov' ? this._vw.a : null)) this._lpFired = true; }, 550); });   /* przytrzymanie kafelka Studio */
    r.addEventListener('pointerdown', (e) => { if (this._stEd && e.target.closest && e.target.closest('.st-f')) this._stEdDown(e); });   /* edytor Studio */
    r.addEventListener('pointerdown', () => { if (this._pStudio() && this._pStoSv() && !this._stEd && /\/wygaszacz\/?$/.test(location.pathname)) { const HOME = '/' + location.pathname.split('/')[1] + '/home'; try { history.replaceState(null, '', HOME); window.dispatchEvent(new CustomEvent('location-changed', {detail: {replace: true}})); } catch (x) { /* ignore */ } } });   /* wygaszacz Studio: dotkniecie wraca do dashboardu */
    r.addEventListener('pointerdown', (e) => { const t = e.target.closest && e.target.closest('#bnav .bo'); if (!t) return; this._lx = e.clientX; this._ly = e.clientY; clearTimeout(this._lpT); this._lpT = setTimeout(() => { this._lpFired = true; if (navigator.vibrate) { try { navigator.vibrate(15); } catch (x) { /* ignore */ } } this._pOpen('asystent'); }, 480); });   /* pasek Kafelek / Studio: przytrzymanie asystenta = jego widok */
    r.addEventListener('pointerup', () => { setTimeout(() => { this._lDrag = 0; }, 300); });
    r.addEventListener('pointermove', (e) => { if (this._lpT && Math.hypot(e.clientX - this._lx, e.clientY - this._ly) > 10) this._lpUp(); });
    ['pointerup', 'pointercancel'].forEach((ev) => r.addEventListener(ev, () => this._lpUp()));
    r.addEventListener('contextmenu', (e) => { if (e.target.closest && e.target.closest('[data-a="tg"]')) e.preventDefault(); });
    r.addEventListener('input', (e) => { const t = e.target, a = t && t.dataset && t.dataset.a; if (a === 'lbr') { const v = this.shadowRoot.getElementById('lbv'); if (v) v.textContent = t.value + '%'; } if (a === 'lct') { const v = this.shadowRoot.getElementById('lkv'); if (v) v.textContent = t.value + ' K'; } });
    r.addEventListener('change', (e) => { const t = e.target, a = t && t.dataset && t.dataset.a, E = this._lE;
      if (a === 'lbr') { this._call('light', 'turn_on', {entity_id: E, brightness_pct: +t.value}); return; }
      if (a === 'lct') { this._call('light', 'turn_on', {entity_id: E, color_temp_kelvin: +t.value}); return; }
      if (a === 'lhue') { this._call('light', 'turn_on', {entity_id: E, hs_color: [+t.value, 100]}); return; } });
    r.addEventListener('change', (e) => { const t = e.target; if (t && t.dataset && t.dataset.a === 'cvp') this._call('cover', 'set_cover_position', {entity_id: t.dataset.e, position: +t.value}); });
    r.addEventListener('change', (e) => { const t = e.target; if (t && t.dataset && t.dataset.a === 'mps') this._call('media_player', 'volume_set', {entity_id: t.dataset.e, volume_level: Math.max(0, Math.min(1, (+t.value) / 100))}); });
    r.addEventListener('submit', (e) => { const tf = e.target.closest && e.target.closest('#tdf'); if (tf) { e.preventDefault(); const inp = r.getElementById('tdn'), tx = inp.value.trim(); if (!tx || !this._pTdEdit()) return; inp.value = ''; this._call('todo', 'add_item', {entity_id: this._tdSel, item: tx}); const c = this._tdC && this._tdC[this._tdSel]; if (c) c.sig = ''; setTimeout(() => this._pTdLoad(this._tdSel), 400); setTimeout(() => this._pTdLoad(this._tdSel), 1500); return; } });
    r.addEventListener('change', (e) => { const t = e.target; if (t && t.dataset && t.dataset.a === 'tdren' && this._pTdEdit()) { const v = t.value.trim(); if (v) this._call('todo', 'update_item', {entity_id: t.dataset.e, item: t.dataset.u, rename: v}); } });
    r.addEventListener('submit', (e) => { const f = e.target.closest('#askf'); if (!f) return; e.preventDefault(); const inp = r.getElementById('asktx'), tx = inp.value.trim(); if (!tx) return; inp.value = ''; this._askSend(tx); });
    const orb = r.getElementById('orb');
    orb.addEventListener('pointerdown', (e) => this._lpDown(e, '#orb', () => { this._lpFired = true; if (navigator.vibrate) { try { navigator.vibrate(15); } catch (x) { /* ignore */ } } this._pOpen('asystent'); }));
    ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => orb.addEventListener(ev, () => this._lpUp()));
    orb.addEventListener('contextmenu', (e) => e.preventDefault());
    this._scr.addEventListener('scroll', () => { const y = this._scr.scrollTop, cl = this._root.classList, sk = this._root.querySelector('#sky'); sk.style.transform = (cl.contains('thx') || cl.contains('gt') || cl.contains('jv') || cl.contains('mx') || cl.contains('xm')) ? '' : 'translate3d(0,' + (-y * 0.18).toFixed(1) + 'px,0)'; }, {passive: true});   /* motywy: tlo nieruchome (paralaksa odslaniala dol i ucinala grafiki) */
    if (!this._pPop) { this._pPop = () => { if (this._vw) { this._pushed = false; this._pCloseV(); } }; window.addEventListener('popstate', this._pPop); }
    if (this._config.hide_header !== false) this._pHideHdr();
    this._pStart();
  }
  _pHideHdr() {
    const root = this._kRoot(); if (!root || !root.shadowRoot) { setTimeout(() => { if (this.isConnected) this._pHideHdr(); }, 600); return; }
    let st = root.shadowRoot.getElementById('pastel-kiosk'); if (!st) { st = document.createElement('style'); st.id = 'pastel-kiosk'; root.shadowRoot.appendChild(st); }
    st.textContent = (this._pKiosk() ? '.header { display: none !important; } :host { --header-height: 0px !important; } #view { min-height: 100vh !important; padding-top: 0 !important; margin-top: 0 !important; }' : '');
  }
  _pKiosk() { try { return localStorage.getItem('pulse_hdr') !== '1'; } catch (e) { return true; } }   /* domyslnie belka HA ukryta; ustawienie 'pulse_hdr=1' ja przywraca */
  _pStart() {
    if (!this._tk) this._tk = setInterval(() => { this._pClock(); if (this._vw && ['klimat', 'pokoj', 'powietrze'].indexOf(this._vw.k) >= 0) this._pVRender(); }, 15000);
    this._vsHide(true);
    if (!document.getElementById('pulse-vs-btn')) { const st = document.createElement('style'); st.id = 'pulse-vs-btn'; st.textContent = '#voice-satellite-ui .vs-start-btn { bottom: 112px !important; right: 16px !important; width: 44px !important; height: 44px !important; opacity: .9; }'; document.head.appendChild(st); }   /* przycisk startu sesji glosowej nie moze zaslaniac doku */
  }
  _pRoomsAuto() {   /* telefon: karuzela pokoi sama sie przewija z lewej do prawej (i z powrotem); dotyk wstrzymuje na 8 s */
    if (this._tb || this._vw || this._ovK || this._svOn) return; const el = this.shadowRoot && this.shadowRoot.getElementById('rooms'); if (!el || el.scrollWidth <= el.clientWidth + 4) return;
    if (!this._rsInit) { this._rsInit = 1; ['pointerdown', 'touchstart', 'wheel'].forEach((ev) => el.addEventListener(ev, () => { this._rsPause = Date.now() + 8000; el.style.scrollSnapType = ''; }, {passive: true})); }
    if (Date.now() < (this._rsPause || 0)) return; const r = this._scr && this._scr.getBoundingClientRect(), v = r && r.bottom > 0 && r.top < window.innerHeight; if (!v) return;
    const b = el.getBoundingClientRect(); if (b.bottom < 0 || b.top > window.innerHeight) return;   /* karuzela poza ekranem: nie przewijaj */
    el.style.scrollSnapType = 'none'; const max = el.scrollWidth - el.clientWidth;
    if (!this._rsDir) this._rsDir = 1; if (this._rsHold && Date.now() < this._rsHold) return;
    el.scrollLeft += this._rsDir * 1; if (el.scrollLeft >= max - 1) { this._rsDir = -1; this._rsHold = Date.now() + 2500; } else if (el.scrollLeft <= 0 && this._rsDir < 0) { this._rsDir = 1; this._rsHold = Date.now() + 2500; }
  }
  _pApplyLayout() {
    /* uklad z konfiguracji (kreator Aurora Manager): config.layout = {tablet: {cols, rows, blocks: {id: {x, y, w, h}}, hide: []}, phone: {order: [], hide: []}} */
    const L = this._pLay(), sr = this.shadowRoot, root = sr && sr.getElementById('root'); if (!root) return;
    const nat = !!(L && this._tb && L.tablet && L.tablet.native);   /* tablet: uklad natywny (3 kolumny: pogoda/szkola/teraz | zegar/puls/swiatla | pokoje) z ukrywaniem blokow; telefon i uklad wlasny: siatka/kolejnosc */
    root.classList.toggle('cl', !!L); root.classList.toggle('nat', nat); root.classList.toggle('tiles', this._pTiles(L)); root.classList.toggle('gd2', !!(L && this._tb && !nat && L.tablet && L.tablet.g === 2)); if (!L) return; const R = (id) => sr.getElementById(id), scr = R('scroll'); if (!scr) return;
    if (!this._lyDom) {
      const mk = (id, els) => { const w = document.createElement('div'); w.id = id; w.className = 'lyb'; scr.appendChild(w); els.forEach((e) => e && w.appendChild(e)); return w; };
      const lc = R('lc'); ['wxt', 'schl'].forEach((i) => { const e = R(i); if (e) scr.appendChild(e); }); if (lc) lc.style.display = 'contents';
      mk('b-now', [R('sect'), R('chips')]); mk('b-rooms', [R('secr'), R('rooms')]); mk('b-lights', [R('secl'), R('lts')]); mk('b-left', [R('wxt'), R('schl'), R('b-now')]); R('b-left').className = 'lyl'; this._lyDom = 1;   /* lyl (nie lyb): bez reguly order:0 dla dzieci */
    }
    const map = {clock: 'hero', weather: 'wxt', school: 'schl', now: 'b-now', pulse: 'pulse', rooms: 'b-rooms', lights: 'b-lights'}, all = Object.keys(map);
    if (this._tb) {
      const T = L.tablet || {}, cols = T.cols || 12, rows = T.rows || 8, hide = T.hide || [], B = T.blocks || {};
      scr.style.setProperty('--cols', cols); scr.style.setProperty('--rows', rows);
      if (nat) { const P = {hero: [2, '1'], pulse: [2, '2'], 'b-lights': [2, '3'], 'b-left': [1, '1 / span 3'], 'b-rooms': [3, '1 / span 3']}; Object.keys(P).forEach((id) => { const el = R(id); if (!el) return; el.style.gridColumn = String(P[id][0]); el.style.gridRow = P[id][1]; });
        all.forEach((k) => { const el = R(map[k]); if (!el) return; el.style.order = ''; if (k === 'weather' || k === 'school' || k === 'now') { el.style.gridColumn = ''; el.style.gridRow = ''; } if (hide.indexOf(k) >= 0) el.style.setProperty('display', 'none', 'important'); else el.style.removeProperty('display'); }); const lf = R('b-left'); if (lf) lf.style.setProperty('display', ['weather', 'school', 'now'].every((k) => hide.indexOf(k) >= 0) ? 'none' : 'flex', 'important'); }
      else { const lf = R('b-left'); if (lf) lf.style.removeProperty('display'); const TM = !!T.tiles; all.forEach((k) => { const el = R(map[k]); if (!el) return; if (TM && (k === 'rooms' || k === 'lights')) { el.style.removeProperty('display'); el.style.gridColumn = ''; el.style.gridRow = ''; return; } const b = B[k], off = hide.indexOf(k) >= 0 || !b; el.style.order = ''; if (off) { el.style.setProperty('display', 'none', 'important'); return; } el.style.removeProperty('display'); el.style.gridColumn = (b.x + 1) + ' / span ' + b.w; el.style.gridRow = (b.y + 1) + ' / span ' + b.h; });
        if (TM) scr.querySelectorAll('#rooms > .rm[data-r], #lts > .lp[data-lk]').forEach((el) => { const k = el.dataset.lk || 'room:' + el.dataset.r, b = B[k]; if (!b || hide.indexOf(k) >= 0) { el.style.setProperty('display', 'none', 'important'); return; } el.style.removeProperty('display'); el.style.gridColumn = (b.x + 1) + ' / span ' + b.w; el.style.gridRow = (b.y + 1) + ' / span ' + b.h; }); }
    } else {
      root.classList.toggle('phl', !!L.phone && (L.phone.hide || []).indexOf('lights') < 0);
      const P = L.phone || {}, ord = P.order && P.order.length ? P.order : all, hide = P.hide || [], SZ = P.size || null; root.classList.toggle('pgrid', !!SZ);   /* telefon: siatka 2 kolumn, gdy uklad ma rozmiary kafelkow */
      all.forEach((k) => { const el = R(map[k]); if (!el) return; el.style.gridColumn = ''; el.style.gridRow = ''; const i = ord.indexOf(k); el.style.order = i < 0 ? 99 : i + 1; if (k === 'weather' || hide.indexOf(k) >= 0) el.style.setProperty('display', 'none', 'important'); else el.style.removeProperty('display');
        const z = (SZ && SZ[k]) || {}; el.classList.toggle('pw1', z.w === 1); el.classList.toggle('pfh', !!z.h); el.style.height = z.h ? z.h + 'px' : ''; });
      const wx = scr.querySelector('#hero .wxo'); if (wx) wx.style.display = hide.indexOf('weather') >= 0 ? 'none' : '';
    }
    if (this._tb && !nat) requestAnimationFrame(() => { const pu = R('pulse'); if (pu && pu.offsetWidth) pu.style.setProperty('--pcw', pu.offsetWidth + 'px'); this._pFit(true); });   /* swobodny uklad: tlo pulsu na jego szerokosc i dopasowanie zawartosci blokow od razu po zmianie ukladu */
    else this._pFitOff();
  }
  /* ===== Aurora 4: swobodny uklad ekranu glownego (tryb edycji) - uruchamiany wylacznie z Aurora Manager (podglad na zywo); w samym dashboardzie nie ma wejscia do edycji =====
     Uklad zapisany w HA (frontend system_data, klucz aurora_layout:<sciezka dashboardu>) ma pierwszenstwo przed config.layout z Managera;
     wszystkie ekrany subskrybuja zmiany (frontend/subscribe_system_data), wiec zapis widac od razu. Osobne uklady: tablet, desktop (komputer), phone. */
  _pDev() { let q = ''; try { q = new URLSearchParams(location.search).get('device') || ''; } catch (e) { /* ignore */ } if (['tablet', 'desktop', 'phone'].indexOf(q) >= 0) return q;
    const w = window.innerWidth; if (w < 900) return 'phone'; return window.matchMedia && window.matchMedia('(pointer: fine)').matches && w >= 1100 ? 'desktop' : 'tablet'; }
  _pLay() {
    const L0 = this._config && this._config.layout, base = L0 && typeof L0 === 'object' ? L0 : (L0 ? {force: L0} : null), E = this._ed, ov = this._lyOv;
    if (E) { const o = Object.assign({}, base || {}); if (E.dev === 'phone') o.phone = {order: E.order, hide: E.hide, size: E.size}; else o.tablet = {native: false, cols: E.cols, rows: E.rows, blocks: E.blocks, hide: E.hide, tiles: !!E.tiles, g: 2}; return o; }
    if (!ov || typeof ov !== 'object') return L0;
    /* zapisany uklad dotyczy tylko urzadzen, dla ktorych istnieje (np. sam komputer) - inne zostaja przy ukladzie z kreatora / klasycznym */
    const dev = this._pDev(), F = base && base.force, tb = F === 'tablet' || (F !== 'phone' && dev !== 'phone'), t = tb ? ((dev === 'desktop' && ov.desktop) || ov.tablet) : null, ph = tb ? null : ov.phone;
    if (!t && !ph) return L0; const o = Object.assign({}, base || {}); if (t) o.tablet = t; if (ph) o.phone = ph; return o;
  }
  _pLyKey() { return 'aurora_layout:' + ((location.pathname.split('/')[1]) || 'default'); }
  _pLim(k) { const E = this._ed, src = E && E.lim ? E.lim : (this._lyOv || {}).lim, n = (((src || {})[E ? E.dev : this._pDev()]) || {})[k]; return n > 0 ? n : 0; }
  _pOpt() { const E = this._ed; if (E && E.opt) return E.opt; const ov = this._lyOv; if (ov && ov.opt && typeof ov.opt === 'object') return ov.opt; const L0 = this._config && this._config.layout; return (L0 && typeof L0 === 'object' && L0.opt) || {}; }   /* ustawienia kafelkow (zegar, pogoda, pokoje, swiatla) - wspolne dla wszystkich ekranow */
  _pTiles(L) { const t = L && L.tablet; return !!(this._tb && t && typeof t === 'object' && !t.native && t.tiles && t.blocks); }   /* uklad kafelkowy: kazdy pokoj i kazde swiatlo to osobny kafelek na siatce */   /* liczba powiadomien w sekcji (Szkola / Teraz) na tym urzadzeniu; 0 = domyslnie */
  _pLySub() {
    const c = this._hass && this._hass.connection; if (this._lySub || !c || !c.subscribeMessage) return; this._lySub = 1;
    try { c.subscribeMessage((m) => { const v = m && m.value && typeof m.value === 'object' ? m.value : null; if (JSON.stringify(v) === JSON.stringify(this._lyOv || null)) return; this._lyOv = v; if (!this._ed) this._pTb(); if (this._vw && !this._ved) this._pVRender(true); if (!this._bed && this._pg) { this._pg.bento = null; if (this._hass) this._pRender(); } }, {type: 'frontend/subscribe_system_data', key: this._pLyKey()})
      .then((u) => { this._lyUn = u; }).catch(() => { this._lySub = 0; }); } catch (e) { this._lySub = 0; }
  }
  _pEdDef(rows) {   /* domyslny uklad na gestej siatce 48 kolumn: uklad 24-kolumnowy w podwojnej rozdzielczosci, ostatni rzad dociagniety do dolu */
    const f = Math.max(1, Math.round(((this._ed && this._ed.cols) || 96) / 24)), r = Math.max(8, Math.floor(rows / f)), b = this._pEdDef24(r), o = {};
    Object.keys(b).forEach((k) => { const x = b[k]; o[k] = {x: x.x * f, y: x.y * f, w: x.w * f, h: x.h * f}; if (x.y + x.h === r) o[k].h = rows - o[k].y; }); return o;
  }
  _pEdDef24(rows) {   /* domyslny swobodny uklad (24 kolumny) - odpowiada klasycznemu ukladowi Pulse */
    const R = rows, ch = Math.max(2, Math.round(R * .2)), lh = Math.max(2, Math.round(R * .27)), ph = Math.max(3, R - ch - lh), wh = Math.max(2, Math.round(R * .2)), sh = Math.max(2, Math.round((R - wh) * .45)), nh = Math.max(2, R - wh - sh);
    return {weather: {x: 0, y: 0, w: 6, h: wh}, school: {x: 0, y: wh, w: 6, h: sh}, now: {x: 0, y: wh + sh, w: 6, h: nh}, clock: {x: 6, y: 0, w: 12, h: ch}, pulse: {x: 6, y: ch, w: 12, h: ph}, lights: {x: 6, y: ch + ph, w: 12, h: lh}, rooms: {x: 18, y: 0, w: 6, h: R}};
  }
  _pEdOpen() {
    if (!this._hass || !(this._hass.user || {}).is_admin) { this._pToast('Układ może zmieniać tylko administrator'); return; }
    this._pCloseV(); const dev = this._pDev(), cur = this._pLay(), ids = ['clock', 'weather', 'school', 'now', 'pulse', 'lights', 'rooms'];
    if (!this._tb) { const P = (cur && cur.phone) || {}, ord = (P.order || []).filter((k) => ids.indexOf(k) >= 0); ids.forEach((k) => { if (ord.indexOf(k) < 0) ord.push(k); }); this._ed = {dev: 'phone', order: ord, hide: (cur && cur.phone ? (P.hide || []) : ['lights']).slice(), size: JSON.parse(JSON.stringify(P.size || {})), hist: []}; }
    else {
      const sc = this.shadowRoot.getElementById('scroll'), W = sc ? sc.clientWidth : window.innerWidth, H = sc ? sc.clientHeight : window.innerHeight, R = Math.max(32, Math.min(128, Math.round(96 * H / Math.max(W, 1))));   /* gesta siatka: 96 kolumn, kwadratowe kratki (wiersze wg proporcji ekranu) */
      const T = cur && cur.tablet && !cur.tablet.native && cur.tablet.blocks ? cur.tablet : null; let B, rows = R, hide = T ? (T.hide || []).slice() : ((cur && cur.tablet && cur.tablet.hide) || []).slice();
      if (T) { const kx = 96 / (T.cols || 24), ky = R / (T.rows || R); B = {}; Object.keys(T.blocks).forEach((k) => { const b = T.blocks[k]; B[k] = {x: Math.round(b.x * kx), y: Math.round(b.y * ky), w: Math.max(2, Math.round(b.w * kx)), h: Math.max(2, Math.round(b.h * ky))}; }); }
      else B = this._pEdDef(rows);
      const tiles = !!(T && T.tiles), base = tiles ? ['clock', 'weather', 'school', 'now', 'pulse'] : ids;
      base.forEach((k) => { if (!B[k]) { B[k] = this._pEdDef(rows)[k]; if (hide.indexOf(k) < 0) hide.push(k); } });
      this._ed = {dev, cols: 96, rows, blocks: B, hide, hist: [], tiles: true};
      if (!tiles) { const t = this._pEdTiles(B, hide); this._ed.blocks = t.B; this._ed.hide = t.H; this._ed.opt0 = t.O; this._ed.conv = true; }   /* uklad sekcji -> kafelki (pokoje i swiatla osobno) */
      else this._roomsL().forEach((r) => { const k = 'room:' + r.id; if (!B[k]) { B[k] = {x: 0, y: 0, w: 24, h: 8}; hide.push(k); } });   /* nowy pokoj: ukryty, do pokazania */
    }
    this._ed.opt = JSON.parse(JSON.stringify(this._pOptSaved())); if (this._ed.opt0) { Object.assign(this._ed.opt, this._ed.opt0); delete this._ed.opt0; } this._ed.lim = JSON.parse(JSON.stringify((this._lyOv || {}).lim || {}));
    this._ed.orig = this._ed.conv ? '' : this._pEdKey();   /* przejscie z sekcji na kafelki mozna od razu zapisac */
    this.shadowRoot.getElementById('root').classList.add('ed'); this._pTb(); this._pRender(); this._pApplyLayout(); this._pEdDraw();
  }
  _pEdKey() { const E = this._ed; return JSON.stringify([E.blocks, E.order, E.hide, E.size, E.opt, E.lim]); }
  _pEdSnap() { const E = this._ed; E.hist.push(this._pEdKey()); if (E.hist.length > 50) E.hist.shift(); }
  _pOptSaved() { const E = this._ed; this._ed = null; const o = this._pOpt(); this._ed = E; return o || {}; }
  _pEdNm(k) { const NM = {clock: 'Zegar', weather: 'Pogoda', school: 'Szkoła', now: 'Teraz', pulse: 'Puls domu', lights: 'Światła', rooms: 'Pokoje'}; if (NM[k]) return NM[k];
    if (/^room:/.test(k)) { const r = this._roomsL().find((x) => 'room:' + x.id === k); return r ? r.name : ''; }
    if (/^light:/.test(k)) { const E = this._ed, o = ((E && E.opt) || this._pOpt())[k] || {}, st = o.e && this._hass && this._hass.states[o.e]; return o.n || (st ? String(st.attributes.friendly_name || o.e) : 'Światło'); } return ''; }
  _pEdArea(r, n, mw, mh) {   /* podzial prostokata na n kafelkow (kolumny dobrane tak, by kafelek mial co najmniej mw x mh) */
    let c = 1; const maxc = Math.max(1, Math.floor(r.w / mw)); while (c < maxc && Math.floor(r.h / Math.ceil(n / c)) < mh) c++;
    const ww = Math.floor(r.w / c), hh = Math.max(mh, Math.floor(r.h / Math.max(1, Math.ceil(n / c)))), cap = c * Math.max(1, Math.floor(r.h / hh));
    return Array.from({length: Math.min(n, cap)}, (x, i) => ({x: r.x + (i % c) * ww, y: r.y + Math.floor(i / c) * hh, w: ww, h: hh}));
  }
  _pEdTiles(B, hide) {   /* uklad sekcji -> uklad kafelkowy: pole Pokoje dzielone na kafelki pokoi, pole Swiatla na kafelki swiatel */
    const out = {}, H = hide.filter((k) => k !== 'rooms' && k !== 'lights'), O = {}; ['clock', 'weather', 'school', 'now', 'pulse'].forEach((k) => { if (B[k]) out[k] = Object.assign({}, B[k]); });
    const rooms = this._roomsL(), rb = B.rooms && hide.indexOf('rooms') < 0 ? B.rooms : null, f = this._ed ? this._ed.cols / 24 : 4, ra = rb ? this._pEdArea(rb, rooms.length, 3 * f, 2 * f) : [];
    rooms.forEach((r, i) => { const k = 'room:' + r.id; if (ra[i]) out[k] = ra[i]; else { out[k] = {x: 0, y: 0, w: 6 * f, h: 2 * f}; H.push(k); } });
    const lb = B.lights && hide.indexOf('lights') < 0 ? B.lights : null;
    if (lb) { const LP = this._pLP || [], c = Math.max(1, Math.floor(lb.w / (4 * f))), ww = Math.floor(lb.w / c), cap = c * Math.max(1, Math.floor(lb.h / (2 * f)));
      LP.slice(0, cap).forEach((x, i) => { const k = 'light:' + (i + 1); out[k] = {x: lb.x + (i % c) * ww, y: lb.y + Math.floor(i / c) * 2 * f, w: ww, h: 2 * f}; O[k] = {e: x[0]}; }); }
    return {B: out, H, O};
  }
  _pEdSpot(k, w, h) { const E = this._ed; for (let hh = h; hh >= 2; hh--) for (let ww = w; ww >= 2; ww--) for (let y = 0; y + hh <= E.rows; y++) for (let x = 0; x + ww <= E.cols; x++) if (this._pEdFits(k, x, y, ww, hh)) return {x, y, w: ww, h: hh}; return null; }
  /* API dla Aurora Managera (panel ustawien wybranego kafelka) */
  _pEdSel(k) { const E = this._ed; if (!E) return; E.sel = k || null; this._pEdDraw(); }
  _pEdOptSet(k, patch) { const E = this._ed; if (!E) return; this._pEdSnap(); const o = Object.assign({}, E.opt[k] || {}, patch); Object.keys(o).forEach((x) => { if (o[x] === undefined || o[x] === null || (Array.isArray(o[x]) && !o[x].length && x !== 'show')) delete o[x]; }); if (Object.keys(o).length) E.opt[k] = o; else delete E.opt[k]; this._pRender(); this._pApplyLayout(); this._pEdDraw(); }
  _pEdLimSet(k, n) { const E = this._ed; if (!E) return; this._pEdSnap(); const d = Object.assign({}, E.lim[E.dev] || {}); if (n > 0) d[k] = n; else delete d[k]; if (Object.keys(d).length) E.lim[E.dev] = d; else delete E.lim[E.dev]; this._pRender(); this._pEdDraw(); }
  _pEdAddLight(e) { const E = this._ed; if (!E || !E.tiles) return false; let n = 1; while (E.blocks['light:' + n]) n++; const k = 'light:' + n, sp = this._pEdSpot(k, E.cols / 6, E.cols / 12); if (!sp) { this._pToast('Brak miejsca – zmniejsz inne kafelki'); return false; }
    this._pEdSnap(); E.blocks[k] = sp; E.opt[k] = {e}; E.sel = k; this._pRender(); this._pApplyLayout(); this._pEdDraw(); return true; }
  _pEdShow(k) { const b = document.createElement('button'); b.dataset.ed = 'show'; b.dataset.k = k; this._pEdAct({target: b}); }
  _pEdClose() { const sr = this.shadowRoot; this._ed = null; sr.querySelectorAll('.edf, #edgrid, #edbar, #edph').forEach((x) => x.remove()); if (typeof this._edOnDraw === 'function') this._edOnDraw(); sr.getElementById('root').classList.remove('ed'); this._pTb(); if (this._hass) this._pRender(); }
  _pEdSave(clear) {
    const E = this._ed; if (!E) return; const k = E.dev === 'phone' ? 'phone' : E.dev, v = Object.assign({}, this._lyOv || {}, {v: 2});
    if (clear) delete v[k]; else v[k] = E.dev === 'phone' ? {order: E.order, hide: E.hide, size: E.size} : {native: false, cols: E.cols, rows: E.rows, blocks: E.blocks, hide: E.hide, tiles: !!E.tiles, g: 2};
    if (!clear) { if (E.opt && Object.keys(E.opt).length) v.opt = E.opt; else delete v.opt; if (E.lim && Object.keys(E.lim).length) v.lim = E.lim; else delete v.lim; }
    if (v.phone && v.phone.size) { Object.keys(v.phone.size).forEach((k) => { const z = v.phone.size[k]; if (!z || (z.w !== 1 && !z.h)) delete v.phone.size[k]; }); if (!Object.keys(v.phone.size).length) delete v.phone.size; }
    const val = ['tablet', 'desktop', 'phone', 'views', 'bento', 'saver', 'lim', 'opt'].some((x) => v[x]) ? v : null;
    this._hass.callWS({type: 'frontend/set_system_data', key: this._pLyKey(), value: val}).then(() => { this._lyOv = val; this._pEdClose(); this._pToast(clear ? 'Przywrócono układ klasyczny' : 'Układ zapisany – widać go na wszystkich ekranach'); })
      .catch((e) => this._pToast('Nie udało się zapisać: ' + ((e && e.message) || e)));
  }
  _pEdDraw() {
    const E = this._ed, sr = this.shadowRoot; if (!E) return; const NM = {clock: 'Zegar', weather: 'Pogoda', school: 'Szkoła', now: 'Teraz', pulse: 'Puls domu', lights: 'Światła', rooms: 'Pokoje'}, DV = {tablet: 'tablet', desktop: 'komputer', phone: 'telefon'};
    sr.querySelectorAll('.edf, #edgrid, #edbar, #edph').forEach((x) => x.remove()); const root = sr.getElementById('root'), sc = sr.getElementById('scroll');
    const hid = (E.dev === 'phone' ? Object.keys(NM) : Object.keys(E.blocks)).filter((k) => E.hide.indexOf(k) >= 0 && this._pEdNm(k)), dirty = this._pEdKey() !== E.orig;
    const bar = document.createElement('div'); bar.id = 'edbar';
    bar.innerHTML = `<div class="edt"><ha-icon icon="mdi:pencil-ruler"></ha-icon><b>Układ · ${DV[E.dev]}</b><small>${E.dev === 'phone' ? 'kolejność i widoczność bloków' : 'przeciągnij blok, rozmiar zmienisz narożnikiem'}</small></div>${hid.length ? `<div class="edh">${hid.map((k) => `<button data-ed="show" data-k="${esc(k)}"><ha-icon icon="mdi:plus"></ha-icon>${esc(this._pEdNm(k))}</button>`).join('')}</div>` : ''}<div class="edb"><button data-ed="undo"${E.hist.length ? '' : ' disabled'}><ha-icon icon="mdi:undo"></ha-icon>Cofnij</button>${E.dev === 'phone' ? '' : '<button data-ed="def"><ha-icon icon="mdi:view-grid-outline"></ha-icon>Siatka domyślna</button>'}<button data-ed="classic"><ha-icon icon="mdi:backup-restore"></ha-icon>Klasyczny</button><button data-ed="cancel">Anuluj</button><button class="pri" data-ed="save"${dirty ? '' : ' disabled'}>Zapisz</button></div>`;
    root.appendChild(bar); bar.onclick = (ev) => this._pEdAct(ev);
    if (E.dev === 'phone') {
      this._pEdPhFrames(NM); if (this._edExt) { if (typeof this._edOnDraw === 'function') this._edOnDraw(); return; }   /* Manager pokazuje liste kolejnosci w swoim panelu */
      const ph = document.createElement('div'); ph.id = 'edph';
      ph.innerHTML = `<h4>Kolejność na telefonie</h4>${E.order.filter((k) => NM[k] && k !== 'weather').map((k, i, a) => `<div class="edr${E.hide.indexOf(k) >= 0 ? ' off' : ''}"><b>${NM[k]}</b><button data-ed="up" data-k="${k}"${i ? '' : ' disabled'} aria-label="W górę"><ha-icon icon="mdi:arrow-up"></ha-icon></button><button data-ed="down" data-k="${k}"${i < a.length - 1 ? '' : ' disabled'} aria-label="W dół"><ha-icon icon="mdi:arrow-down"></ha-icon></button><button data-ed="pw" data-k="${k}" aria-label="Szerokość">${(E.size[k] || {}).w === 1 ? '½' : '1'}</button><button data-ed="eye" data-k="${k}" aria-label="Pokaż / ukryj"><ha-icon icon="${E.hide.indexOf(k) >= 0 ? 'mdi:eye-off-outline' : 'mdi:eye-outline'}"></ha-icon></button></div>`).join('')}`;
      root.appendChild(ph); ph.onclick = (ev) => this._pEdAct(ev); return;
    }
    const g = document.createElement('div'); g.id = 'edgrid'; g.style.gridColumn = '1 / span ' + E.cols; g.style.gridRow = '1 / span ' + E.rows; g.style.setProperty('--ec', E.cols); g.style.setProperty('--er', E.rows); sc.appendChild(g);
    Object.keys(E.blocks).forEach((k) => { const nm = this._pEdNm(k); if (E.hide.indexOf(k) >= 0 || !nm) return; const b = E.blocks[k], f = document.createElement('div'); f.className = 'edf' + (E.sel === k ? ' sel' : ''); f.dataset.k = k;
      f.style.gridColumn = (b.x + 1) + ' / span ' + b.w; f.style.gridRow = (b.y + 1) + ' / span ' + b.h;
      f.innerHTML = `<span class="edn">${esc(nm)}<small>${b.w}×${b.h}</small></span><button class="edx" data-ed="hide" data-k="${esc(k)}" aria-label="${/^light:/.test(k) ? 'Usuń' : 'Ukryj'}"><ha-icon icon="${/^light:/.test(k) ? 'mdi:close' : 'mdi:eye-off-outline'}"></ha-icon></button><i class="edz" aria-label="Zmień rozmiar"></i>`;
      sc.appendChild(f); f.addEventListener('pointerdown', (ev) => this._pEdDown(ev, k)); f.querySelector('.edx').onclick = (ev) => { ev.stopPropagation(); this._pEdAct(ev); }; });
    if (typeof this._edOnDraw === 'function') this._edOnDraw();
  }
  _pEdPhFrames(NM) {   /* telefon: ramka na kazdym kafelku - narozkiem zmieniasz szerokosc (cala / polowa) i wysokosc, przeciagniecie zmienia kolejnosc */
    const E = this._ed, sr = this.shadowRoot, R = (id) => sr.getElementById(id), map = {clock: 'hero', school: 'schl', now: 'b-now', pulse: 'pulse', rooms: 'b-rooms', lights: 'b-lights'};
    sr.getElementById('root').classList.add('pgrid'); this._pApplyLayout();
    Object.keys(map).forEach((k) => { const el = R(map[k]); if (!el || E.hide.indexOf(k) >= 0) return; const z = E.size[k] || {}, f = document.createElement('div'); f.className = 'edf edpf' + (E.sel === k ? ' sel' : ''); f.dataset.k = k;
      f.innerHTML = `<span class="edn">${NM[k]}<small>${z.w === 1 ? '½' : 'cała'}${z.h ? ' · ' + z.h + ' px' : ''}</small></span><button class="edx" data-ed="hide" data-k="${k}" aria-label="Ukryj"><ha-icon icon="mdi:eye-off-outline"></ha-icon></button><i class="edz"></i>`;
      el.appendChild(f); f.querySelector('.edx').onclick = (ev) => { ev.stopPropagation(); this._pEdAct(ev); };
      f.addEventListener('pointerdown', (ev) => {
        if (ev.target.closest('.edx')) return; ev.preventDefault(); const rz = !!ev.target.closest('.edz'), x0 = ev.clientX, y0 = ev.clientY, r0 = el.getBoundingClientRect(), sc = R('scroll'), full = sc ? sc.clientWidth : r0.width; let moved = false; try { f.setPointerCapture(ev.pointerId); } catch (e) { /* ignore */ } f.classList.add('drag');
        const mv = (e) => { const dx = e.clientX - x0, dy = e.clientY - y0; if (!moved && Math.hypot(dx, dy) < 6) return; if (!moved) { this._pEdSnap(); moved = true; }
          if (rz) { const nz = Object.assign({}, E.size[k] || {}), w2 = r0.width + dx; nz.w = w2 < full * .72 ? 1 : 2; const h = Math.max(60, Math.round((r0.height + dy) / 10) * 10); nz.h = h; E.size[k] = nz; el.classList.toggle('pw1', nz.w === 1); el.classList.add('pfh'); el.style.height = h + 'px'; const sm = f.querySelector('.edn small'); if (sm) sm.textContent = (nz.w === 1 ? '½' : 'cała') + ' · ' + h + ' px'; }
          else { f.style.transform = `translate(${dx}px, ${dy}px)`; } };
        const up = (e) => { f.removeEventListener('pointermove', mv); f.removeEventListener('pointerup', up); f.removeEventListener('pointercancel', up); f.classList.remove('drag'); f.style.transform = '';
          if (moved && !rz) {   /* upuszczenie: kafelek trafia przed ten, nad ktorego srodkiem jest wskaznik */
            const vis = E.order.filter((x) => x !== k && x !== 'weather' && E.hide.indexOf(x) < 0 && R(map[x])); let at = vis.length;
            for (let i = 0; i < vis.length; i++) { const rr = R(map[vis[i]]).getBoundingClientRect(); if (e.clientY < rr.top + rr.height / 2 || (e.clientY < rr.bottom && e.clientX < rr.left + rr.width / 2)) { at = i; break; } }
            const rest = E.order.filter((x) => x !== k), anchor = vis[at]; rest.splice(anchor ? rest.indexOf(anchor) : rest.length, 0, k); E.order = rest; }
          if (moved) { this._pApplyLayout(); this._pEdDraw(); } else this._pEdSel(k); };
        f.addEventListener('pointermove', mv); f.addEventListener('pointerup', up); f.addEventListener('pointercancel', up);
      }); });
  }
  _pEdFits(k, x, y, w, h) { const E = this._ed; if (x < 0 || y < 0 || x + w > E.cols || y + h > E.rows) return false;
    return !Object.keys(E.blocks).some((j) => { if (j === k || E.hide.indexOf(j) >= 0) return false; const b = E.blocks[j]; return x < b.x + b.w && b.x < x + w && y < b.y + b.h && b.y < y + h; }); }
  _pEdDown(ev, k) {
    if (ev.target.closest('.edx')) return; ev.preventDefault(); const E = this._ed, sc = this.shadowRoot.getElementById('scroll'), cs = getComputedStyle(sc), gap = parseFloat(cs.columnGap) || 12, rgap = parseFloat(cs.rowGap) || gap;
    const r = sc.getBoundingClientRect(), pl = parseFloat(cs.paddingLeft) || 0, pr = parseFloat(cs.paddingRight) || 0, pt = parseFloat(cs.paddingTop) || 0, pb = parseFloat(cs.paddingBottom) || 0;
    const cw = (r.width - pl - pr - gap * (E.cols - 1)) / E.cols + gap, rh = (r.height - pt - pb - rgap * (E.rows - 1)) / E.rows + rgap, b0 = Object.assign({}, E.blocks[k]), rz = !!ev.target.closest('.edz'), x0 = ev.clientX, y0 = ev.clientY, f = ev.currentTarget;
    let moved = false; try { f.setPointerCapture(ev.pointerId); } catch (e) { /* ignore */ } f.classList.add('drag');
    const mv = (e) => { const dx = Math.round((e.clientX - x0) / cw), dy = Math.round((e.clientY - y0) / rh), b = E.blocks[k];
      const n = rz ? {x: b0.x, y: b0.y, w: Math.max(2, b0.w + dx), h: Math.max(2, b0.h + dy)} : {x: b0.x + dx, y: b0.y + dy, w: b0.w, h: b0.h};
      if ((n.x !== b.x || n.y !== b.y || n.w !== b.w || n.h !== b.h) && this._pEdFits(k, n.x, n.y, n.w, n.h)) { if (!moved) { E.blocks[k] = b0; this._pEdSnap(); moved = true; } E.blocks[k] = n; f.style.gridColumn = (n.x + 1) + ' / span ' + n.w; f.style.gridRow = (n.y + 1) + ' / span ' + n.h; const sm = f.querySelector('.edn small'); if (sm) sm.textContent = n.w + '×' + n.h; this._pApplyLayout(); } };
    const up = () => { f.removeEventListener('pointermove', mv); f.removeEventListener('pointerup', up); f.removeEventListener('pointercancel', up); f.classList.remove('drag'); if (moved) this._pEdDraw(); else this._pEdSel(k); };   /* klikniecie = wybor kafelka (ustawienia w Managerze) */
    f.addEventListener('pointermove', mv); f.addEventListener('pointerup', up); f.addEventListener('pointercancel', up);
  }
  _pEdAct(ev) {
    const b = ev.target.closest('[data-ed]'); if (!b || b.disabled) return; const E = this._ed, a = b.dataset.ed, k = b.dataset.k; if (!E) return;
    if (a === 'cancel') { this._pEdClose(); return; }
    if (a === 'save') { this._pEdSave(false); return; }
    if (a === 'classic') { if (!this._edCf) { this._edCf = 1; b.innerHTML = '<ha-icon icon="mdi:alert-outline"></ha-icon>Na pewno?'; setTimeout(() => { this._edCf = 0; if (this._ed) this._pEdDraw(); }, 3000); return; } this._edCf = 0; this._pEdSave(true); return; }
    if (a === 'undo') { const h = E.hist.pop(); if (h) { const x = JSON.parse(h); E.blocks = x[0]; if (x[1]) E.order = x[1]; E.hide = x[2]; if (x[3]) E.size = x[3]; if (x[4]) E.opt = x[4]; if (x[5]) E.lim = x[5]; } this._pRender(); }
    else { this._pEdSnap();
      if (a === 'def') { E.blocks = this._pEdDef(E.rows); E.hide = []; if (E.tiles) { const t = this._pEdTiles(E.blocks, E.hide); E.blocks = t.B; E.hide = t.H; Object.keys(E.opt).forEach((x) => { if (/^light:/.test(x)) delete E.opt[x]; }); Object.assign(E.opt, t.O); } this._pRender(); }
      else if (a === 'hide' && /^light:/.test(k)) { delete E.blocks[k]; delete E.opt[k]; if (E.sel === k) E.sel = null; this._pRender(); }   /* kafelek swiatla: usuniecie */
      else if (a === 'hide' || (a === 'eye' && E.hide.indexOf(k) < 0)) E.hide.push(k);
      else if (a === 'eye') E.hide = E.hide.filter((x) => x !== k);
      else if (a === 'pw') { const z = Object.assign({}, E.size[k] || {}); z.w = z.w === 1 ? 2 : 1; E.size[k] = z; }   /* telefon: cala szerokosc <-> polowa */
      else if (a === 'ph0') { const z = Object.assign({}, E.size[k] || {}); delete z.h; E.size[k] = z; }   /* telefon: wysokosc automatyczna */
      else if (a === 'show') { E.hide = E.hide.filter((x) => x !== k); if (E.blocks && E.blocks[k]) { const b = E.blocks[k]; if (!this._pEdFits(k, b.x, b.y, b.w, b.h)) { let done = false; for (let h = Math.min(b.h, E.rows); h >= 2 && !done; h--) for (let w = Math.min(b.w, E.cols); w >= 2 && !done; w--) for (let y = 0; y + h <= E.rows && !done; y++) for (let x = 0; x + w <= E.cols && !done; x++) if (this._pEdFits(k, x, y, w, h)) { E.blocks[k] = {x, y, w, h}; done = true; } if (!done) { E.hide.push(k); E.hist.pop(); this._pToast('Brak miejsca – zmniejsz inne bloki'); } } } }
      else if (a === 'up' || a === 'down') { const vis = E.order.filter((x) => x !== 'weather'), i = vis.indexOf(k), j = a === 'up' ? i - 1 : i + 1; if (i >= 0 && j >= 0 && j < vis.length) { vis.splice(i, 1); vis.splice(j, 0, k); E.order = vis.concat('weather'); } }   /* pogoda nie jest na liscie telefonu */
    }
    this._pApplyLayout(); this._pEdDraw();
  }
  /* swobodny uklad: zawartosc bloku skaluje sie (CSS zoom), by zmiescic sie w jego polu.
     Pokoje / zegar / pogoda / szkola: calosc musi sie zmiescic; Teraz i swiatla to listy przewijane - skala tylko, gdy blok jest za waski na kafelek.
     Liczone tylko przy zmianie rozmiaru bloku lub liczby elementow (slaby tablet). */
  _pLtTiles(LP, TB, tpos, OPT) {   /* uklad kafelkowy: kafelki swiatel z wybrana encja */
    return Object.keys(TB).filter((k) => /^light:/.test(k)).map((k) => { const o = OPT[k] || {}, e = o.e, st = e && this._hass.states[e], lx = e ? LP.find((x) => x[0] === e) : null;
      if (!st) return `<div class="lp" data-lk="${esc(k)}" style="${tpos(k)}"><ha-icon icon="mdi:lightbulb-question-outline"></ha-icon><span><b>${e ? 'Brak encji' : 'Wybierz światło'}</b><small>${esc(e || 'w Aurora Managerze')}</small></span></div>`;
      const nm = o.n || (lx ? lx[1] : String(st.attributes.friendly_name || e)), ic = (lx && lx[2]) || st.attributes.icon || (/^switch\./.test(e) ? 'mdi:power-socket-eu' : 'mdi:lightbulb-outline'), rn = lx ? lx[3] : '', bp = this._pBp(e);
      return `<button class="lp${st.state === 'on' ? ' on' : ''}" style="${tpos(k)}" data-a="tg" data-e="${esc(e)}" data-lk="${esc(k)}"><ha-icon icon="${ic}"></ha-icon><span><b>${esc(nm)}</b>${(rn || bp) ? `<small>${bp ? `<em class="bp">${bp}</em>` : ''}${rn && bp ? ' · ' : ''}${esc(rn)}</small>` : ''}</span></button>`; }).join('');
  }
  _pFitOff() { const sr = this.shadowRoot; if (!sr || !this._fitK) return; ['hero', 'wxt', 'schl', 'b-rooms', 'b-now', 'b-lights'].forEach((id) => { const el = sr.getElementById(id); if (el) el.style.zoom = ''; }); this._fitK = null; }
  _pFit(force) {
    const sr = this.shadowRoot, rt = sr && sr.getElementById('root'); if (!rt || !this._tb || !rt.classList.contains('cl') || rt.classList.contains('nat')) return;
    const K = this._fitK || (this._fitK = {}), MINW = {'b-now': 270, 'b-lights': 330};
    ['hero', 'wxt', 'schl', 'b-rooms', 'b-now', 'b-lights'].forEach((id) => {
      const el = sr.getElementById(id); if (!el || el.style.display === 'none' || getComputedStyle(el).display === 'none') return;
      const br = el.getBoundingClientRect(), cw = br.width, ch = br.height, key = Math.round(cw) + 'x' + Math.round(ch) + ':' + el.querySelectorAll('.rm, .chip, .lp, .skr, .sk').length; if (!force && K[id] === key) return; K[id] = key;
      if (!cw || !ch) return;
      if (MINW[id]) { el.style.zoom = String(Math.max(.5, Math.min(1, cw / MINW[id]))); return; }
      if (id === 'wxt') { el.style.zoom = String(Math.max(.4, Math.min(1, cw / 330, ch / 96))); return; }   /* pogoda: naturalny rozmiar ok. 330x96 (animacje chmur zawsze wystaja poza kafelek, wiec bez pomiaru przepelnienia) */
      const fits = () => el.scrollHeight <= el.clientHeight + 2 && el.scrollWidth <= el.clientWidth + 2;
      el.style.zoom = '1'; if (fits()) return; let lo = .35, hi = 1;
      for (let i = 0; i < 7; i++) { const m = (lo + hi) / 2; el.style.zoom = String(m); if (fits()) lo = m; else hi = m; }
      el.style.zoom = String(Math.floor(lo * 100) / 100);
    });
    if (rt.classList.contains('tiles')) sr.querySelectorAll('#rooms > .rm, #lts > .lp').forEach((el) => {   /* uklad kafelkowy: kazdy kafelek pokoju / swiatla skaluje zawartosc do swojego pola */
      if (el.style.display === 'none') return; const id = 't:' + (el.dataset.lk || el.dataset.r), br = el.getBoundingClientRect(), key = Math.round(br.width) + 'x' + Math.round(br.height) + ':' + el.innerHTML.length, c = K[id];
      if (!force && c && c.key === key) { if (el.style.zoom !== c.z) el.style.zoom = c.z; return; }
      el.style.zoom = '1'; const cw = el.clientWidth, ch = el.clientHeight; if (!cw || !ch) return; const cs = getComputedStyle(el), kids = [...el.children].filter((x) => getComputedStyle(x).position !== 'absolute');
      const pv = (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0), ph = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0), row = cs.flexDirection === 'row' || cs.display === 'grid';
      const nh = row ? Math.max(0, ...kids.map((x) => x.scrollHeight)) + pv : kids.reduce((a, x) => a + x.scrollHeight, 0) + (parseFloat(cs.rowGap) || 0) * Math.max(0, kids.length - 1) + pv;
      const nw = row ? kids.reduce((a, x) => a + x.scrollWidth, 0) + (parseFloat(cs.columnGap) || 0) * Math.max(0, kids.length - 1) + ph : Math.max(0, ...kids.map((x) => x.scrollWidth)) + ph;
      const z = String(Math.floor(Math.max(.4, Math.min(1, cw / Math.max(nw, 1), ch / Math.max(nh, 1))) * 100) / 100); el.style.zoom = z; K[id] = {key, z};
    });
  }
  /* ===== Aurora 4: swobodny uklad pozostalych widokow =====
     uklad w tym samym zapisie co ekran glowny: views: {klucz: {tablet, desktop, phone}}; klucz = nazwa widoku, dla pokoju 'pokoj' (wszystkie) albo 'pokoj:<id>' (ten pokoj).
     Siatka 24 kolumny, wiersze po 20 px (widok przewija sie w dol); bloki = elementy najwyzszego poziomu widoku. */
  _pVSkip(k) { return ['tv', 'radio', 'asystent', 'skform'].indexOf(k) >= 0; }
  _pVLayGet(k, a, dev) {
    const V = (this._lyOv && this._lyOv.views) || {}, pick = (key) => { const e = V[key]; if (!e) return null; return dev === 'phone' ? (e.phone || null) : ((dev === 'desktop' && e.desktop) || e.tablet || null); };
    return (a && pick(k + ':' + a)) || pick(k);
  }
  _pVFreeOn(k, a) { if (this._ved) return this._ved.k === k && this._ved.a === (a || '') && this._ved.dev !== 'phone'; const d = this._pDev(); return d !== 'phone' && !!this._pVLayGet(k, a || '', d); }
  _pVBlocks(vb) {
    const out = [], seen = {}, sl = (t) => String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 30);
    Array.from(vb.children).forEach((el) => { if (el.classList.contains('edf') || el.tagName === 'STYLE') return; let id = el.dataset.blk; if (!id) { const h = el.querySelector('h4, h3'); id = h && sl(h.textContent) ? 'h-' + sl(h.textContent) : 'c-' + sl((el.className || el.tagName).split(' ')[0]); }
      if (seen[id]) { seen[id]++; id += '-' + seen[id]; } else seen[id] = 1; el.dataset.vk = id; out.push({el, id}); });
    return out;
  }
  _pVTitle(el) { const h = el.querySelector('h4, h3'); return (h && h.textContent.trim()) || ({stan: 'Stan pokoju', termostat: 'Termostat', automatyka: 'Automatyka', panel: 'Panel', urzadzenia: 'Urządzenia', zaslony: 'Zasłony', pralka: 'Pralka', multimedia: 'Multimedia', energia: 'Energia', temp: 'Temperatura', wilg: 'Wilgotność'})[el.dataset.blk] || 'Blok'; }
  _pVLay(vb, k, a) {
    const sr = this.shadowRoot;
    if (this._pVSkip(k)) return [];
    const E = this._ved && this._ved.k === k && this._ved.a === a ? this._ved : null, dev = E ? E.dev : this._pDev();
    const L = E ? (E.dev === 'phone' ? {order: E.order, hide: E.hide} : {cols: E.cols, blocks: E.blocks, hide: E.hide, g: 2}) : this._pVLayGet(k, a, dev), B = this._pVBlocks(vb);
    vb.classList.toggle('vfree', !!L && dev !== 'phone'); vb.classList.toggle('vord', !!L && dev === 'phone'); vb.classList.toggle('gd2', !!L && dev !== 'phone' && L.g === 2);
    if (!L) { B.forEach((b) => { b.el.style.gridColumn = ''; b.el.style.gridRow = ''; b.el.style.order = ''; b.el.style.removeProperty('display'); }); return B; }
    const hide = L.hide || [];
    if (dev === 'phone') { const ord = L.order || []; B.forEach((b) => { const i = ord.indexOf(b.id); b.el.style.order = String(i < 0 ? 900 : i); if (hide.indexOf(b.id) >= 0) b.el.style.setProperty('display', 'none', 'important'); else b.el.style.removeProperty('display'); }); return B; }
    let my = 0; Object.keys(L.blocks || {}).forEach((id) => { const b = L.blocks[id]; if (hide.indexOf(id) < 0) my = Math.max(my, b.y + b.h); }); vb.style.setProperty('--vc', L.cols || 24);
    B.forEach((b) => { const p = (L.blocks || {})[b.id]; if (hide.indexOf(b.id) >= 0) { b.el.style.setProperty('display', 'none', 'important'); return; } b.el.style.removeProperty('display');
      if (p) { b.el.style.gridColumn = (p.x + 1) + ' / span ' + p.w; b.el.style.gridRow = (p.y + 1) + ' / span ' + p.h; } else { const sp = L.g === 2 ? 26 : 8; b.el.style.gridColumn = '1 / -1'; b.el.style.gridRow = (my + 1) + ' / span ' + sp; my += sp; } });   /* nowy blok (np. po dodaniu urzadzenia) - na dole, cala szerokosc */
    if (E) this._pVEdDraw(vb, B);
    return B;
  }
  _pVEdOpen() {
    if (!this._hass || !(this._hass.user || {}).is_admin) { this._pToast('Układ może zmieniać tylko administrator'); return; }
    if (!this._vw || this._pVSkip(this._vw.k)) { this._pToast('Tego widoku nie da się układać'); return; }
    const sr = this.shadowRoot, vb = sr.getElementById('vb'), k = this._vw.k, a = this._vw.a || '', dev = this._pDev(), B = this._pVBlocks(vb), own = !!(a && ((this._lyOv && this._lyOv.views) || {})[k + ':' + a]);
    if (dev === 'phone') { const cur = this._pVLayGet(k, a, 'phone'), ord = ((cur && cur.order) || []).filter((id) => B.some((b) => b.id === id)); B.forEach((b) => { if (ord.indexOf(b.id) < 0) ord.push(b.id); }); this._ved = {k, a, dev, order: ord, hide: ((cur && cur.hide) || []).slice(), hist: [], own}; }
    else {
      const cur = this._pVLayGet(k, a, dev), bl = {};
      const C = 96, kx = cur ? C / (cur.cols || 24) : 1, ky = cur && cur.g !== 2 ? 3.2 : 1;   /* stary uklad (24 kol., wiersz 32 px) -> gesta siatka (96 kol., wiersz 10 px) */
      if (cur && cur.blocks) Object.keys(cur.blocks).forEach((id) => { const o = cur.blocks[id]; bl[id] = {x: Math.round(o.x * kx), y: Math.round(o.y * ky), w: Math.max(2, Math.round(o.w * kx)), h: Math.max(2, Math.round(o.h * ky))}; });
      const vr = vb.getBoundingClientRect(), cs = getComputedStyle(vb), pl = parseFloat(cs.paddingLeft) || 0, pr = parseFloat(cs.paddingRight) || 0, pt = parseFloat(cs.paddingTop) || 0, cp = (vr.width - pl - pr + 12) / C, rp = 10;
      B.forEach((b) => { if (bl[b.id]) return; const r = b.el.getBoundingClientRect(); const x = cur ? 0 : Math.max(0, Math.min(C - 2, Math.round((r.left - vr.left - pl) / cp))), xe = cur ? C : Math.min(C, Math.round((r.right - vr.left - pl + 12) / cp)), h = Math.max(2, Math.ceil((r.height + 12) / rp)), y = cur ? 0 : Math.max(0, Math.round((r.top - vr.top - pt + vb.scrollTop) / rp)); bl[b.id] = {x, y, w: Math.max(2, xe - x), h}; });
      /* zaokraglenia moga dac nakladanie - przesuwamy w dol */
      const ids = Object.keys(bl).sort((i, j) => bl[i].y - bl[j].y || bl[i].x - bl[j].x), put = [];
      ids.forEach((id) => { const b = bl[id]; let hit = true; while (hit) { hit = put.some((o) => b.x < o.x + o.w && o.x < b.x + b.w && b.y < o.y + o.h && o.y < b.y + b.h); if (hit) b.y++; } put.push(b); });
      this._ved = {k, a, dev, cols: 96, blocks: bl, hide: ((cur && cur.hide) || []).slice(), hist: [], own};
    }
    const E = this._ved; E.orig = JSON.stringify([E.blocks, E.order, E.hide, E.own]); E.names = {}; B.forEach((b) => { E.names[b.id] = this._pVTitle(b.el); });
    sr.getElementById('root').classList.add('ved'); this._pVRender(true);
  }
  _pVEdSnap() { const E = this._ved; E.hist.push(JSON.stringify([E.blocks, E.order, E.hide, E.own])); if (E.hist.length > 50) E.hist.shift(); }
  _pVEdClose() { const sr = this.shadowRoot; this._ved = null; if (typeof this._edOnDraw === 'function') setTimeout(() => this._edOnDraw(), 0); sr.querySelectorAll('#vw .edf, #edbar, #edph').forEach((x) => x.remove()); sr.getElementById('root').classList.remove('ved'); if (this._vw) this._pVRender(true); }
  _pVEdFits(id, x, y, w, h) { const E = this._ved; if (x < 0 || y < 0 || x + w > E.cols || y + h > 2000) return false; return !Object.keys(E.blocks).some((j) => { if (j === id || E.hide.indexOf(j) >= 0) return false; const b = E.blocks[j]; return x < b.x + b.w && b.x < x + w && y < b.y + b.h && b.y < y + h; }); }
  _pVEdDraw(vb, B) {
    const E = this._ved, sr = this.shadowRoot, root = sr.getElementById('root'); sr.querySelectorAll('#vw .edf, #edbar, #edph').forEach((x) => x.remove());
    const DV = {tablet: 'tablet', desktop: 'komputer', phone: 'telefon'}, vt = (sr.getElementById('vt') || {}).textContent || '', dirty = JSON.stringify([E.blocks, E.order, E.hide, E.own]) !== E.orig, hid = Object.keys(E.names).filter((id) => E.hide.indexOf(id) >= 0);
    const bar = document.createElement('div'); bar.id = 'edbar';
    bar.innerHTML = `<div class="edt"><ha-icon icon="mdi:pencil-ruler"></ha-icon><b>Widok: ${esc(vt)} · ${DV[E.dev]}</b><small>${E.dev === 'phone' ? 'kolejność i widoczność' : 'przeciągnij blok, rozmiar narożnikiem'}</small></div>${E.a ? `<div class="edh"><button data-ved="scope" class="${E.own ? '' : 'on'}">Wszystkie pokoje</button><button data-ved="scope" class="${E.own ? 'on' : ''}">Tylko: ${esc(vt)}</button></div>` : ''}${hid.length ? `<div class="edh">${hid.map((id) => `<button data-ved="show" data-k="${esc(id)}"><ha-icon icon="mdi:plus"></ha-icon>${esc(E.names[id])}</button>`).join('')}</div>` : ''}<div class="edb"><button data-ved="undo"${E.hist.length ? '' : ' disabled'}><ha-icon icon="mdi:undo"></ha-icon>Cofnij</button><button data-ved="def"><ha-icon icon="mdi:backup-restore"></ha-icon>Domyślny</button><button data-ved="cancel">Anuluj</button><button class="pri" data-ved="save"${dirty ? '' : ' disabled'}>Zapisz</button></div>`;
    root.appendChild(bar); bar.onclick = (ev) => this._pVEdAct(ev);
    if (E.dev === 'phone' && this._edExt) { if (typeof this._edOnDraw === 'function') this._edOnDraw(); return; }
    if (E.dev === 'phone') { const ph = document.createElement('div'); ph.id = 'edph'; ph.innerHTML = `<h4>Kolejność bloków · ${esc(vt)}</h4>${E.order.map((id, i, a) => `<div class="edr${E.hide.indexOf(id) >= 0 ? ' off' : ''}"><b>${esc(E.names[id] || id)}</b><button data-ved="up" data-k="${esc(id)}"${i ? '' : ' disabled'}><ha-icon icon="mdi:arrow-up"></ha-icon></button><button data-ved="down" data-k="${esc(id)}"${i < a.length - 1 ? '' : ' disabled'}><ha-icon icon="mdi:arrow-down"></ha-icon></button><button data-ved="eye" data-k="${esc(id)}"><ha-icon icon="${E.hide.indexOf(id) >= 0 ? 'mdi:eye-off-outline' : 'mdi:eye-outline'}"></ha-icon></button></div>`).join('')}`; root.appendChild(ph); ph.onclick = (ev) => this._pVEdAct(ev); return; }
    { const gl = document.createElement('div'); gl.className = 'edf vgrid'; gl.style.cssText = 'grid-column:1 / -1;grid-row:1 / span ' + (Object.values(E.blocks).reduce((m, q) => Math.max(m, q.y + q.h), 0) + 30) + ';margin:0 !important;border:0;border-radius:0;background-color:transparent;background-size:calc(100% / ' + E.cols + ') 10px'; vb.appendChild(gl); }
    B.forEach((b) => { if (E.hide.indexOf(b.id) >= 0 || !E.blocks[b.id]) return; const p = E.blocks[b.id], f = document.createElement('div'); f.className = 'edf'; f.dataset.k = b.id;
      f.style.gridColumn = (p.x + 1) + ' / span ' + p.w; f.style.gridRow = (p.y + 1) + ' / span ' + p.h;
      f.innerHTML = `<span class="edn">${esc(E.names[b.id] || b.id)}<small>${p.w}×${p.h}</small></span><button class="edx" data-ved="hide" data-k="${esc(b.id)}" aria-label="Ukryj"><ha-icon icon="mdi:eye-off-outline"></ha-icon></button><i class="edz"></i>`;
      vb.appendChild(f); f.addEventListener('pointerdown', (ev) => this._pVEdDown(ev, b.id, vb)); f.querySelector('.edx').onclick = (ev) => { ev.stopPropagation(); this._pVEdAct(ev); }; });
  }
  _pVEdDown(ev, id, vb) {
    if (ev.target.closest('.edx')) return; ev.preventDefault(); const E = this._ved, cs = getComputedStyle(vb), r = vb.getBoundingClientRect(), pl = parseFloat(cs.paddingLeft) || 0, pr = parseFloat(cs.paddingRight) || 0, cp = (r.width - pl - pr) / E.cols, rp = 10;
    const b0 = Object.assign({}, E.blocks[id]), rz = !!ev.target.closest('.edz'), x0 = ev.clientX, y0 = ev.clientY, f = ev.currentTarget; let moved = false; try { f.setPointerCapture(ev.pointerId); } catch (e) { /* ignore */ } f.classList.add('drag');
    const el = vb.querySelector('[data-vk="' + id + '"]');
    const mv = (e) => { const dx = Math.round((e.clientX - x0) / cp), dy = Math.round((e.clientY - y0) / rp), b = E.blocks[id], n = rz ? {x: b0.x, y: b0.y, w: Math.max(2, b0.w + dx), h: Math.max(2, b0.h + dy)} : {x: b0.x + dx, y: b0.y + dy, w: b0.w, h: b0.h};
      if ((n.x !== b.x || n.y !== b.y || n.w !== b.w || n.h !== b.h) && this._pVEdFits(id, n.x, n.y, n.w, n.h)) { if (!moved) { E.blocks[id] = b0; this._pVEdSnap(); moved = true; } E.blocks[id] = n; const gc = (n.x + 1) + ' / span ' + n.w, gr = (n.y + 1) + ' / span ' + n.h; f.style.gridColumn = gc; f.style.gridRow = gr; if (el) { el.style.gridColumn = gc; el.style.gridRow = gr; } const sm = f.querySelector('.edn small'); if (sm) sm.textContent = n.w + '×' + n.h; } };
    const up = () => { f.removeEventListener('pointermove', mv); f.removeEventListener('pointerup', up); f.removeEventListener('pointercancel', up); f.classList.remove('drag'); if (moved) this._pVLay(vb, E.k, E.a); };
    f.addEventListener('pointermove', mv); f.addEventListener('pointerup', up); f.addEventListener('pointercancel', up);
  }
  _pVEdAct(ev) {
    const b = ev.target.closest('[data-ved]'); if (!b || b.disabled) return; const E = this._ved, a = b.dataset.ved, k = b.dataset.k; if (!E) return;
    if (a === 'cancel') { this._pVEdClose(); return; }
    if (a === 'save') { this._pVEdSave(false); return; }
    if (a === 'def') { if (!this._vedCf) { this._vedCf = 1; b.innerHTML = '<ha-icon icon="mdi:alert-outline"></ha-icon>Na pewno?'; setTimeout(() => { this._vedCf = 0; if (this._ved) this._pVRender(true); }, 3000); return; } this._vedCf = 0; this._pVEdSave(true); return; }
    if (a === 'undo') { const h = E.hist.pop(); if (h) { const x = JSON.parse(h); E.blocks = x[0]; E.order = x[1]; E.hide = x[2]; E.own = x[3]; } }
    else { this._pVEdSnap();
      if (a === 'scope') E.own = !E.own;
      else if (a === 'hide' || (a === 'eye' && E.hide.indexOf(k) < 0)) E.hide.push(k);
      else if (a === 'eye') E.hide = E.hide.filter((x) => x !== k);
      else if (a === 'show') { E.hide = E.hide.filter((x) => x !== k); const bb = E.blocks && E.blocks[k]; if (bb && !this._pVEdFits(k, bb.x, bb.y, bb.w, bb.h)) { let y = 0; Object.keys(E.blocks).forEach((j) => { if (j !== k && E.hide.indexOf(j) < 0) y = Math.max(y, E.blocks[j].y + E.blocks[j].h); }); E.blocks[k] = {x: 0, y, w: Math.min(bb.w, E.cols), h: bb.h}; } }
      else if (a === 'up' || a === 'down') { const i = E.order.indexOf(k), j = a === 'up' ? i - 1 : i + 1; if (i >= 0 && j >= 0 && j < E.order.length) { E.order.splice(i, 1); E.order.splice(j, 0, k); } }
    }
    this._pVRender(true);
  }
  _pVEdSave(clear) {
    const E = this._ved; if (!E) return; const key = E.a && E.own ? E.k + ':' + E.a : E.k, dk = E.dev, v = Object.assign({}, this._lyOv || {}, {v: 2}); v.views = Object.assign({}, v.views || {});
    const ent = Object.assign({}, v.views[key] || {}); if (clear) delete ent[dk]; else ent[dk] = dk === 'phone' ? {order: E.order, hide: E.hide} : {native: false, cols: E.cols, blocks: E.blocks, hide: E.hide, g: 2};
    if (Object.keys(ent).length) v.views[key] = ent; else delete v.views[key]; if (!Object.keys(v.views).length) delete v.views;
    if (E.a && !E.own && !clear && v.views && v.views[E.k + ':' + E.a] && v.views[E.k + ':' + E.a][dk]) { const o = Object.assign({}, v.views[E.k + ':' + E.a]); delete o[dk]; if (Object.keys(o).length) v.views[E.k + ':' + E.a] = o; else delete v.views[E.k + ':' + E.a]; }   /* wspolny uklad pokoi: usuwamy wlasny uklad tego pokoju */
    const val = ['tablet', 'desktop', 'phone', 'views', 'bento', 'saver', 'lim', 'opt'].some((x) => v[x]) ? v : null;
    this._hass.callWS({type: 'frontend/set_system_data', key: this._pLyKey(), value: val}).then(() => { this._lyOv = val; this._pVEdClose(); this._pToast(clear ? 'Przywrócono domyślny układ widoku' : 'Układ widoku zapisany'); })
      .catch((e) => this._pToast('Nie udało się zapisać: ' + ((e && e.message) || e)));
  }
  /* ===== Aurora 4: swobodny uklad ekranu glownego w trybie Kafelki (zapis: bento: {tablet, desktop}) ===== */
  _pNav() { return (this._config && this._config.nav) || {}; }
  _pDockIds() { const nv = this._pNav(), tb = this._tb; const L = tb ? (nv.tdock || ['rooms', 'szkola', 'klimat', 'multimedia', 'radio', 'events', 'pogoda', 'powietrze', 'historia']) : (nv.dock || ['lights', 'events']).slice(0, 3); return L.map((x) => x === 'events' ? 'kalendarz' : x); }
  _pDockBuild() {
    const dk = this.shadowRoot && this.shadowRoot.getElementById('dock'); if (!dk) return; const nv = this._pNav(), tb = !!this._tb, key = (tb ? 't' : 'p') + JSON.stringify([nv.dock, nv.tdock]); if (this._pDk === key) return; this._pDk = key;
    const CAT = {home: ['Dom', 'mdi:home-variant-outline', 'data-a="top"'], rooms: ['Pokoje', 'mdi:sofa-outline', 'data-a="rmenu" id="drm"'], lights: ['Światła', 'mdi:lightbulb-group-outline', 'data-a="lights" id="dlt"'], events: ['Wydarzenia', 'mdi:calendar-clock-outline', 'data-a="events" data-v="kalendarz"'], more: ['Więcej', 'mdi:dots-grid', 'data-a="menu" id="dmenu"']};
    const mk = (id, ord) => { let c = CAT[id]; if (!c && PULSE_VIEWS[id]) c = [PULSE_VIEWS[id][0].replace('Historia dnia', 'Historia'), PULSE_VIEWS[id][1], 'data-a="go" data-go="' + id + '" data-v="' + id + '"' + (id === 'ustawienia' ? ' class="tbs"' : '')]; if (!c) return ''; return `<button class="di${id === 'home' ? ' on' : ''}${id === 'ustawienia' ? ' tbs' : ''}" ${c[2].replace(' class="tbs"', '')} style="order:${ord}"><ha-icon icon="${c[1]}"></ha-icon><span>${c[0]}</span></button>`; };
    const seq = tb ? ['home'].concat(this._pDockIds().map((x) => x === 'kalendarz' ? 'events' : x), ['more', 'ustawienia']) : ['home'].concat((nv.dock || ['lights', 'events']).slice(0, 3));
    const ob = dk.querySelector('#orbw'); dk.querySelectorAll('.di').forEach((b) => b.remove());
    let h = ''; seq.forEach((id, i) => { h += mk(id, tb ? i + 1 : i * 2 + 2); });
    if (tb) { if (ob) ob.style.order = String(seq.length + 2); } else { const pp = Math.ceil(seq.length / 2); if (ob) ob.style.order = String(pp * 2 + 1); h += mk('more', 998); }
    dk.insertAdjacentHTML('afterbegin', h);
  }
  _pTb() { const L = this._pLay(), F = L && typeof L === 'object' ? L.force : L, tb = F === 'tablet' || (F !== 'phone' && window.innerWidth >= 900); const r = this.shadowRoot && this.shadowRoot.getElementById('root'); if (r) { r.classList.toggle('tb', !!tb); r.classList.toggle('vside', !!tb && this._pVwm() === 'side'); r.classList.toggle('rm2', !!tb && this._pRm2()); r.classList.toggle('bn', (!!tb || this._pStudio()) && this._pStyle() === 'bento'); r.classList.toggle('sto', this._pStudio()); r.classList.toggle('sto-m', !tb && this._pStudio()); r.classList.toggle('sto-d', this._pStudio() && (this._pStoSv() ? !!(this._hass && this._s('sun.sun') === 'below_horizon') : this._pStoDark())); r.classList.toggle('sto-sv', this._pStudio() && this._pStoSv()); r.classList.toggle('svbg', this._pStudio() && this._pStoSv() && this._pStoCfg().bg !== false); { const ac = this._pStudio() ? this._pStoAcc() : ''; [...r.classList].filter((c) => /^sto-c-/.test(c)).forEach((c) => r.classList.remove(c)); if (ac && ac !== 'blue') r.classList.add('sto-c-' + ac); } r.style.setProperty('--zf', String(tb ? this._pZf() : 1)); r.classList.toggle('zs', !!tb && this._pZf() < 1); let lt = false; try { lt = localStorage.getItem('pulse_lite') === '1' || localStorage.getItem('pastel_lite') === '1'; } catch (x) { /* ignore */ } r.classList.toggle('lt', !!(tb && (lt || (this._config && this._config.lite)))); } this._tb = !!tb; this._pDockBuild(); this._pApplyLayout(); }
  connectedCallback() { if (this._built) this._pStart(); }
  disconnectedCallback() { if (this._lyUn) { try { this._lyUn(); } catch (e) { /* ignore */ } this._lyUn = null; } this._lySub = 0; this._pClay(false); this._pRib(false); if (this._tdSub) { Object.keys(this._tdSub).forEach((k) => { const u = this._tdSub[k]; if (typeof u === 'function') { try { u(); } catch (e) { /* ignore */ } } }); this._tdSub = null; } if (this._tk) { clearInterval(this._tk); this._tk = null; } if (this._rsT) { clearInterval(this._rsT); this._rsT = null; } this._vsHide(false); const pb = document.getElementById('pulse-vs-btn'); if (pb) pb.remove(); }
  set hass(h) {
    this._hass = h; if (!this._built) return; this._pLySub();
    if (this._gdMapEl) { try { this._gdMapEl.hass = h; this._pGdMapAcc(); } catch (e) { /* ignore */ } }
    if (this._rq) return; this._rq = setTimeout(() => { this._rq = null; try { this._pRender(); if (this._ed && this._ed.dev === 'phone' && !this.shadowRoot.querySelector('#hero .edpf')) this._pEdDraw(); } catch (e) { console.error('aurora-pulse', e); } }, 120);
  }
  _pSet(id, html) { if (this._pg[id] === html) return false; this._pg[id] = html; const el = this.shadowRoot.getElementById(id); if (el) el.innerHTML = html; return true; }
  _pClock() { { const cams = this.shadowRoot.querySelectorAll('.st-cam img[data-src]'); if (cams.length) { const k = Math.floor(Date.now() / 20000); cams.forEach((im) => { if (im._k !== k) { im._k = k; im.src = im.dataset.src + (im.dataset.src.indexOf('?') >= 0 ? '&' : '?') + '_t=' + k; } }); } }
    { const q = this.shadowRoot.querySelectorAll('.st-tm, .st-dt'); if (q.length) { const d = new Date(); q.forEach((e) => { e.textContent = e.classList.contains('st-tm') ? String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0') + (e.dataset.s ? ':' + String(d.getSeconds()).padStart(2, '0') : '') : DAYS[d.getDay()] + ', ' + d.getDate() + ' ' + MONTHS[d.getMonth()]; }); } }
    { const d = new Date(), tt = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'), dd = DAYS[d.getDay()] + ', ' + d.getDate() + ' ' + MONTHS[d.getMonth()]; this.shadowRoot.querySelectorAll('[id="bnTm"]').forEach((x) => { x.textContent = tt; }); this.shadowRoot.querySelectorAll('[id="bnDt"]').forEach((x) => { x.textContent = dd; }); }   /* wszystkie banery / zegary z domkiem */ const el = this.shadowRoot.getElementById('tm'), dt = this.shadowRoot.getElementById('dt'); if (!el) return; const d = new Date(); el.textContent = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); dt.textContent = DAYS[d.getDay()] + ', ' + d.getDate() + ' ' + MONTHS[d.getMonth()]; }
  _pSchool() {
    let S = []; try { S = this._skS(); } catch (e) { S = []; } const el = this.shadowRoot.getElementById('schl'); if (!el) return; if (!S.length) { this._pSet('schl', ''); return; }
    S.forEach((q) => { try { this._skLoad(q.k); } catch (e) { /* ignore */ } }); const d0 = new Date(), it = []; d0.setHours(0, 0, 0, 0);
    S.forEach((q) => { const c = (this._skCal || {})[q.k]; ((c && c.duty) || []).forEach((ev) => { const dd = Math.round((new Date(ev.s.getFullYear(), ev.s.getMonth(), ev.s.getDate()) - d0) / 86400000); if (dd < 0 || dd > 14) return; const m = /^([^:]+):\s*(.*)$/.exec(ev.t) || []; it.push({nm: String(q.nm).split(' ')[0], kind: (m[1] || 'Sprawdzian').trim(), subj: (m[2] || ev.t).trim(), dd, si: S.indexOf(q)}); }); });
    it.sort((a, b) => a.dd - b.dd); const when = (d) => d <= 0 ? 'dziś' : d === 1 ? 'jutro' : 'za ' + d + ' dni', AVC = ['#7aa2ff', '#f472b6', '#34d399', '#fbbf24'], loaded = S.every((q) => (this._skCal || {})[q.k] && this._skCal[q.k].t); let nv = 0; try { nv = this._skNew() || 0; } catch (e) { nv = 0; }
    const sLim = this._pLim('school'), sMx = sLim || (this._tb ? 3 : (window.__pMX || 2));
    this._pSet('schl', `<div class="sec" data-a="go" data-go="szkola" style="cursor:pointer">Szkoła${nv > 0 ? `<span class="nwb">${nv > 99 ? '99+' : nv} NOWE</span>` : ''}</div>` + (it.length ? '<div class="chips scl">' + (this._pMore && this._pMore.schl ? it : it.slice(0, sMx)).map((x) => `<button class="chip gl${x.dd <= 1 ? ' hot' : ''}" style="--cc:${x.dd <= 1 ? '#ffb340' : AVC[x.si % 4]}" data-a="go" data-go="szkola"><span class="ci"><b style="font-size:16px">${esc(x.nm.charAt(0))}</b></span><span><b>${esc(x.subj)}</b><small>${esc(x.kind)} · ${esc(x.nm)}</small></span><span class="spd">${when(x.dd)}</span></button>`).join('') + (it.length > sMx ? (this._tb && !sLim ? `<div class="spe">+ ${it.length - 3} kolejne</div>` : `<button class="mre${sLim ? ' lim' : ''}" data-a="more" data-w="schl"><span>${this._pMore && this._pMore.schl ? 'Zwiń' : 'Pokaż jeszcze ' + (it.length - sMx)}</span><ha-icon icon="${this._pMore && this._pMore.schl ? 'mdi:chevron-up' : 'mdi:chevron-down'}"></ha-icon></button>`) : '') + '</div>' : `<div class="spe">${loaded ? 'Brak sprawdzianów i zadań na 2 tygodnie ✨' : 'Wczytuję…'}</div>`));
  }
  _pBp(e) {   /* % jasnosci wlaczonej lampy z regulacja jasnosci (puste: brak regulacji albo lampa wylaczona) */
    const o = e && this._hass && this._hass.states[e]; if (!o || o.state !== 'on' || !/^light\./.test(e)) return '';
    const b = o.attributes && o.attributes.brightness; return b == null ? '' : Math.max(1, Math.round(b / 2.55)) + '%';
  }
  _pAlOn() { return ['normal', 'unavailable', 'unknown', undefined].indexOf(this._s(PC.alarm)) < 0 || !!(PC.alarmSw && this._s(PC.alarmSw) === 'on'); }
  _pPm() { const pm = this._n(PC.pm), PL = PC.pmLv || [10, 25, 35, 50]; return pm === null ? ['Brak danych', '#b9b5cf', pm] : pm <= PL[0] ? ['Świetne', '#3fe0a5', pm] : pm <= PL[1] ? ['Dobre', '#7be495', pm] : pm <= PL[2] ? ['Umiarkowane', '#ffc24b', pm] : pm <= PL[3] ? ['Słabe', '#ff9a5c', pm] : ['Złe', '#ff5d73', pm]; }
  _pRaw() { if (this._pStudio()) return 'off';   /* Aurora Studio: wlasny wyglad (jasny / ciemny, akcenty) - bez motywow Pulse (np. swiatecznego w grudniu) na zadnym urzadzeniu */
    let t = ''; try { t = localStorage.getItem(pulseThemeKey(this._config)) || ''; } catch (e) { t = ''; } if (t === 'clay') t = 'tech3d'; return t || (this._config && this._config.theme) || 'auto'; }   /* wybor na urzadzeniu, a gdy brak - domyslny motyw z konfiguracji dashboardu */
  _pHs() { let k = ''; try { k = localStorage.getItem('hud_scheme') || ''; } catch (e) { k = ''; } k = k || (this._config && this._config.scheme) || ''; return HUD_SCH.find((x) => x.id === k) || hudSch(); }
  _pThm() { return this._pRaw(); }
  _pXm() { const t = this._pRaw(); if (t === 'xmas') return true; if (t !== 'auto') return false; const d = new Date(), m = d.getMonth(), dd = d.getDate(); return m === 11 || (m === 0 && dd <= 6); }   /* auto: 1 grudnia - 6 stycznia */
  _pMx() { return this._pRaw() === 'matrix'; }
  _pGt() { return this._pRaw() === 'vice'; }
  _pTbNow() { const L = this._pLay(), F = L && typeof L === 'object' ? L.force : L; return F === 'tablet' || (F !== 'phone' && window.innerWidth >= 900); }
  _pMdv() { return mdVId(this._config); }
  _pMdHs() { const v = MD_V.find((x) => x.id === this._pMdv()) || MD_V[0]; return {a: v.a, b: v.b, c: v.c}; }
  _pTh() { const t = this._pRaw(); if (PTHEMES[t] && PTHEMES[t].mob && this._pTbNow()) return ''; return PTHEMES[t] ? t : ''; }   /* motywy "mob" (Glina 3D) tylko na telefonie */
  _pFx(kind) {
    if (kind === this._fxKind) return; this._fxKind = kind; clearTimeout(this._mxT); this._mxOn = false;
    const cv = this.shadowRoot.getElementById('mxr'); if (!cv) return;
    if (!kind) { cv.style.display = 'none'; return; }
    if (kind === 'matrix') { cv.style.opacity = ''; this._pMxRain(true); return; }
    cv.style.display = 'block'; cv.style.opacity = '1'; this._mxOn = true;
    const ctx = cv.getContext('2d'), R = Math.random, TP = Math.PI * 2; let W = 0, H = 0, P = [];
    const N0 = {petal: 34, leaf: 26, snow: 80, bubble: 34, mote: 44, stars: 120, bokeh: 22}[kind] || 40;
    const mk = (init) => { const p = {x: R() * W, y: init ? R() * H : -20, s: 1 + R(), ph: R() * TP, vr: (R() - .5) * .05, r: R() * TP, c: (R() * 5) | 0, a: R() * TP, d: R() };
      if (kind === 'petal') { p.s = 5 + R() * 6; p.vy = .5 + R() * .9; }
      else if (kind === 'leaf') { p.s = 9 + R() * 9; p.vy = .6 + R() * 1; }
      else if (kind === 'snow') { p.s = 1.2 + R() * 3.2; p.vy = .35 + p.s * .22; }
      else if (kind === 'bubble') { p.s = 2 + R() * 8; p.vy = .4 + R() * 1.1; p.y = init ? R() * H : H + 20; }
      else if (kind === 'mote') { p.s = 1.5 + R() * 3.5; p.vy = .15 + R() * .35; p.y = init ? R() * H : H + 10; }
      else if (kind === 'stars') { p.d = init ? R() : .02 + R() * .05; p.s = .5 + R(); }
      else if (kind === 'bokeh') { p.s = 3 + R() * 13; p.vy = .05 + R() * .2; p.y = R() * H; p.x = R() * W; }
      return p; };
    const init = () => { W = this._root.clientWidth; H = this._root.clientHeight; cv.width = W; cv.height = H; P = Array.from({length: this._root.classList.contains('lt') ? Math.ceil(N0 / 2.2) : N0}, () => mk(true)); };
    const LC = ['#d9480f', '#e8590c', '#f59f00', '#c92a2a', '#a0522d'], PC2 = ['#ffc2dc', '#ffd6e7', '#ffb3d1', '#fff0f6', '#fcc2d7'];
    let t = 0;
    const step = () => {
      if (!this._mxOn) return; const rt = this._root, lite = rt.classList.contains('lt'); this._mxT = setTimeout(step, lite ? 90 : 36);
      if (document.hidden || rt.classList.contains('busy') || rt.classList.contains('scr') || this._ovK === 'sheet') return;
      if (rt.clientWidth !== W || rt.clientHeight !== H) init(); t += 1; ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < P.length; i++) { const p = P[i];
        if (kind === 'petal') { p.y += p.vy; p.x += Math.sin(t / 30 + p.ph) * .9 + .25; p.r += p.vr; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = PC2[p.c % 5]; ctx.globalAlpha = .85; ctx.beginPath(); ctx.ellipse(0, 0, p.s, p.s * .55, 0, 0, TP); ctx.fill(); ctx.restore(); if (p.y > H + 20) P[i] = mk(false); }
        else if (kind === 'leaf') { p.y += p.vy; p.x += Math.sin(t / 26 + p.ph) * 1.3; p.r += p.vr * 1.6; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = LC[p.c % 5]; ctx.globalAlpha = .9; ctx.beginPath(); ctx.moveTo(0, -p.s); ctx.quadraticCurveTo(p.s * .75, -p.s * .2, 0, p.s); ctx.quadraticCurveTo(-p.s * .75, -p.s * .2, 0, -p.s); ctx.fill(); ctx.strokeStyle = 'rgba(60,20,0,.45)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, -p.s); ctx.lineTo(0, p.s); ctx.stroke(); ctx.restore(); if (p.y > H + 24) P[i] = mk(false); }
        else if (kind === 'snow') { p.y += p.vy; p.x += Math.sin(t / 40 + p.ph) * .5; ctx.fillStyle = 'rgba(255,255,255,' + (.45 + p.s / 8).toFixed(2) + ')'; ctx.beginPath(); ctx.arc(p.x, p.y, p.s, 0, TP); ctx.fill(); if (p.y > H + 6) P[i] = mk(false); }
        else if (kind === 'bubble') { p.y -= p.vy; p.x += Math.sin(t / 28 + p.ph) * .6; ctx.strokeStyle = 'rgba(165,243,252,.55)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(p.x, p.y, p.s, 0, TP); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.arc(p.x - p.s * .3, p.y - p.s * .3, p.s * .22, 0, TP); ctx.fill(); if (p.y < -12) P[i] = mk(false); }
        else if (kind === 'mote') { p.y -= p.vy; p.x += Math.sin(t / 50 + p.ph) * .5; const al = .35 + .5 * Math.abs(Math.sin(t / 40 + p.ph)); ctx.fillStyle = 'rgba(255,230,120,' + al.toFixed(2) + ')'; ctx.shadowColor = '#ffd84a'; ctx.shadowBlur = 8; ctx.beginPath(); ctx.arc(p.x, p.y, p.s, 0, TP); ctx.fill(); ctx.shadowBlur = 0; if (p.y < -8) P[i] = mk(false); }
        else if (kind === 'bokeh') { p.y -= p.vy; p.x += Math.sin(t / 120 + p.ph) * .25; const al = .06 + .14 * Math.abs(Math.sin(t / 150 + p.ph)); ctx.fillStyle = (p.c % 3 === 0 ? 'rgba(94,242,201,' : p.c % 3 === 1 ? 'rgba(167,139,250,' : 'rgba(255,255,255,') + al.toFixed(3) + ')'; ctx.beginPath(); ctx.arc(p.x, p.y, p.s, 0, TP); ctx.fill(); if (p.y < -20) { p.y = H + 20; p.x = R() * W; } }
        else if (kind === 'stars') { p.d += .0008 + p.d * .014; const cx = W / 2, cy = H / 2, m = Math.max(W, H) * .62, x = cx + Math.cos(p.a) * p.d * m, y = cy + Math.sin(p.a) * p.d * m; ctx.fillStyle = 'rgba(255,255,255,' + Math.min(1, .25 + p.d * 1.3).toFixed(2) + ')'; ctx.beginPath(); ctx.arc(x, y, p.s * (.4 + p.d * 1.6), 0, TP); ctx.fill(); if (p.d > 1.05) P[i] = mk(false); }
      }
    };
    init(); step();
  }
  _pJv() { return this._pRaw() === 'jarvis'; }
  _pCount() {   /* liczby w kafelkach "dolatuja" od zera przy wejsciu w motyw */
    const R = this.shadowRoot; if (!R) return;
    R.querySelectorAll('.rm .rv b, #hero .wxo b').forEach((el) => {
      if (el.children.length) return; const t = el.textContent, m = /^-?\d+([.,]\d+)?/.exec(t); if (!m) return; const v = parseFloat(m[0].replace(',', '.')), dec = m[1] ? m[1].length - 1 : 0, rest = t.slice(m[0].length), t0 = performance.now();
      const f = (n) => { const k = Math.min(1, (n - t0) / 900), e = 1 - Math.pow(1 - k, 3); el.textContent = (v * e).toFixed(dec).replace('.', ',') + rest; if (k < 1) requestAnimationFrame(f); else el.textContent = t; }; requestAnimationFrame(f);
    });
  }
  _pClay(on) {   /* Glina 3D: plywajace bryly 3D w tle (paralaksa zyroskopu), nachylanie kafelkow i wytloczony zegar ruchem telefonu */
    const S = this.shadowRoot, root = this._root; if (!S || !root) return; let L = S.getElementById('s3d');
    if (!on) { if (L) L.remove(); if (this._clayH) { window.removeEventListener('deviceorientation', this._clayH.o); root.removeEventListener('pointermove', this._clayH.m); root.removeEventListener('pointerdown', this._clayH.d); cancelAnimationFrame(this._clayH.raf); if (this._clayH.sc) this._clayH.sc.removeEventListener('scroll', this._clayH.sh); root.removeEventListener('pointerdown', this._clayH.rp); this._clayH = null; ['--tx', '--ty', '--sx', '--sy'].forEach((k) => root.style.removeProperty(k)); } return; }
    const cube = (x, y, sz, d, c1, k, bl) => `<div class="o" style="left:${x}%;top:${y}%;--k:${k}"><div class="cb" style="--s:${sz}px;--d:${d}s;--c1:${c1}${bl ? ';filter:blur(' + bl + 'px)' : ''}"><i></i><i></i><i></i><i></i><i></i><i></i></div></div>`;
    const ring = (x, y, sz, c1, k, d, ax) => `<div class="o" style="left:${x}%;top:${y}%;--k:${k}"><div class="tr" style="width:${sz}px;height:${sz}px;--c1:${c1};--d:${d}s;--ax:${ax}deg"></div></div>`;
    let pts = ''; for (let n = 0; n < 16; n++) { const r1 = (Math.sin(n * 12.9898) * 43758.5453) % 1, r2 = (Math.sin(n * 78.233) * 12345.678) % 1; pts += `<div class="o" style="left:${Math.abs(r1) * 100}%;top:${Math.abs(r2) * 100}%;--k:${(1 + (n % 4) * .7).toFixed(1)}"><div class="pt" style="--c1:${n % 3 ? '#00e5ff' : '#b6ff3b'};--d:${3 + n % 5}s;animation-delay:-${n % 7}s"></div></div>`; }
    if (!L) { L = document.createElement('div'); L.id = 's3d'; L.innerHTML = '<div class="fl"><i></i></div>' + cube(76, 5, 62, 26, '#00e5ff', 2.2) + cube(2, 38, 40, 32, '#b6ff3b', 1.5, 1) + cube(84, 58, 78, 38, '#00e5ff', 3, 1.5) + cube(28, 86, 50, 30, '#ffb020', 2)
      + ring(58, 66, 130, '#00e5ff', 2.6, 18, 66) + ring(-8, 70, 160, '#b6ff3b', 3.2, 26, 72) + ring(60, 8, 90, '#ffb020', 1.8, 22, 58) + pts; root.insertBefore(L, S.getElementById('scroll')); }
    if (this._clayH) return;
    const st = {tx: 0, ty: 0, x: 0, y: 0, imp: 0, raf: 0, req: false}, cl = (v, m) => Math.max(-m, Math.min(m, v));
    const tick = () => { st.raf = 0; st.imp *= .88; const ty = st.ty + st.imp; st.x += (st.tx - st.x) * .14; st.y += (ty - st.y) * .14; root.style.setProperty('--tx', st.x.toFixed(1)); root.style.setProperty('--ty', st.y.toFixed(1)); root.style.setProperty('--sx', (-st.x * .08).toFixed(2)); root.style.setProperty('--sy', (0.9 - st.y * .06).toFixed(2)); if (Math.abs(st.tx - st.x) > .12 || Math.abs(ty - st.y) > .12 || Math.abs(st.imp) > .1) st.raf = requestAnimationFrame(tick); };
    const kick = () => { if (!st.raf && !document.hidden) st.raf = requestAnimationFrame(tick); };
    const o = (e) => { if (e.gamma == null) return; st.tx = cl(e.gamma * .45, 14); st.ty = cl(-((e.beta || 0) - 50) * .35, 14); kick(); };
    const m = (e) => { if (e.pointerType !== 'mouse') return; const r = root.getBoundingClientRect(); st.tx = cl(((e.clientX - r.left) / r.width - .5) * 28, 14); st.ty = cl(-((e.clientY - r.top) / r.height - .5) * 28, 14); kick(); };
    const d = () => { try { if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') DeviceOrientationEvent.requestPermission().catch(() => {}); } catch (x) { /* ignore */ } root.removeEventListener('pointerdown', d); };
    const sc = S.getElementById('scroll'); let lt = sc ? sc.scrollTop : 0;
    const sh = () => { const t = sc.scrollTop; st.imp = cl(st.imp + (t - lt) * .2, 12); lt = t; kick(); };   /* przewijanie nachyla plyty (impuls zanika) */
    const rp = (e) => { const el = (e.composedPath ? e.composedPath() : []).find((n) => n && n.classList && (n.classList.contains('chip') || n.classList.contains('rm') || n.classList.contains('lp') || n.classList.contains('row') || n.classList.contains('wxo'))); if (!el) return; const r = el.getBoundingClientRect(), w = document.createElement('i'); w.className = 'rpw'; w.innerHTML = '<b style="left:' + (e.clientX - r.left) + 'px;top:' + (e.clientY - r.top) + 'px"></b>'; el.appendChild(w); setTimeout(() => w.remove(), 700); };   /* fala energii od dotyku */
    if (sc) sc.addEventListener('scroll', sh, {passive: true}); root.addEventListener('pointerdown', rp);
    window.addEventListener('deviceorientation', o); root.addEventListener('pointermove', m); root.addEventListener('pointerdown', d); this._clayH = {o, m, d, sh, rp, sc, get raf() { return st.raf; }, set raf(v) { st.raf = v; }}; kick(); setTimeout(() => this._pCount(), 1200);
  }
  _pRibMorph() { let v = ''; try { v = localStorage.getItem('pulse_ribbon_morph') || ''; } catch (e) { v = ''; } return v === '0' ? '' : 'status'; }   /* wstega zamienia sie w znak statusu domu (domyslnie wlaczone; wylaczenie w ustawieniach) */
  _pStat() { const M = this._pM || [], c = M[0] ? M[0].col : ''; return c === '#3fe0a5' ? 0 : c === '#ff5d73' ? 2 : 1; }   /* 0 = dom w porzadku, 1 = ostrzezenia, 2 = alarm / powazne */   /* test: wstega zamienia sie w dom */
  _pRibMap() { try { return JSON.parse(localStorage.getItem('pulse_ribbon_map') || '{}') || {}; } catch (e) { return {}; } }
  _pRibGet(tid) { if (tid === 'ribbon') return true; const m = this._pRibMap(); if (tid in m) return !!m[tid]; if (tid === 'std') { let v = '1'; try { v = localStorage.getItem('pulse_ribbon') || '1'; } catch (e) { v = '1'; } return v !== '0'; } return false; }   /* wstega wlaczona w danym motywie (std = standardowy; domyslnie tylko tam i w "Strumieniach") */
  _pRibSet(tid, v) { const m = this._pRibMap(); m[tid] = v ? 1 : 0; try { localStorage.setItem('pulse_ribbon_map', JSON.stringify(m)); } catch (e) { /* ignore */ } }
  _pRibPal() {   /* kolory wstegi: z palety aktualnego motywu / schematu kolorow; w motywie Strumienie teal/zloto */
    const hex = (c) => { const n = parseInt(String(c).replace('#', ''), 16); return isNaN(n) ? [55, 214, 197] : [n >> 16 & 255, n >> 8 & 255, n & 255]; };
    if (this._pRibOn === 'std') { const t = this._pRibTid, h = t === 'std' ? this._pHs() : (PTH_HS[t] || (PTHEMES[t] && PTHEMES[t].hs) || this._pHs()); return [hex(h.a), hex(h.b), hex(h.c), hex(h.b)]; }
    const T = hex('#37d6c5'), G = hex('#f0b35a'); return [T, G, T, G];
  }
  _pRib(on) {   /* Strumienie: pierscien Pulsu domu jako wstega cienkich, splatanych nitek (kolory z kategorii pulsu), z czasteczkami - animowany canvas */
    const S = this.shadowRoot, el = S && S.getElementById('pulse'); if (!el) return; let cv = el.querySelector('#rbc');
    if (!on) { if (cv) cv.remove(); if (this._rbRaf) { cancelAnimationFrame(this._rbRaf); this._rbRaf = 0; } if (this._rbWas) { this._rbWas = false; el.querySelectorAll('.mk').forEach((m) => { m.style.left = ''; m.style.top = ''; }); this._pg.pulse = ''; } return; }
    this._rbWas = true; if (!cv) { cv = document.createElement('canvas'); cv.id = 'rbc'; el.insertBefore(cv, el.firstChild); }
    const cw = cv.clientWidth, ch = cv.clientHeight, R = Math.min(cw, ch) * .33;
    el.querySelectorAll('.mk').forEach((m, k) => { const a = (-45 + 90 * k) * Math.PI / 180; m.style.left = (cv.offsetLeft + cw / 2 + Math.cos(a) * R) + 'px'; m.style.top = (cv.offsetTop + ch / 2 + Math.sin(a) * R) + 'px'; });
    if (this._rbRaf) return;
    const TP = Math.PI * 2, parts = []; for (let n = 0; n < 70; n++) parts.push({a: Math.random() * TP, v: (.04 + Math.random() * .12) * (n % 2 ? 1 : -1), o: (Math.random() * 2 - 1), s: .6 + Math.random() * 1.3, p: Math.random() * TP});
    const hex = (c) => { const n = parseInt(String(c).replace('#', ''), 16); return isNaN(n) ? [55, 214, 197] : [n >> 16 & 255, n >> 8 & 255, n & 255]; }, mix = (a, b, f) => 'rgb(' + [0, 1, 2].map((i) => Math.round(a[i] * (1 - f) + b[i] * f)).join(',') + ')';
    let last = 0, gk = '', gr = null; const rgb = (a) => 'rgb(' + a.join(',') + ')';
    const frame = (ts) => {
      this._rbRaf = requestAnimationFrame(frame); const c = (this.shadowRoot.getElementById('pulse') || document.createElement('div')).querySelector('#rbc'); if (!c) { cancelAnimationFrame(this._rbRaf); this._rbRaf = 0; return; }
      const lite = this._liteU(), iv = lite ? 55 : 33, rt = this._root; if (document.hidden || (rt && (rt.classList.contains('busy') || rt.classList.contains('scr'))) || ts - last < iv) return; last = ts; this._rbN = (this._rbN || 0) + 1;   /* pod widokami/panelami i przy przewijaniu wstega stoi (oszczednosc CPU) */
      const dpr = Math.min(2, window.devicePixelRatio || 1), w = c.clientWidth, h = c.clientHeight; if (w < 40) return; if (c.width !== (w * dpr | 0)) { c.width = w * dpr | 0; c.height = h * dpr | 0; gk = ''; }
      const ctx = c.getContext('2d'), M = this._pM || [], N = lite ? 14 : 36, P = lite ? 70 : 120, cx = w / 2, cy = h / 2, R0 = Math.min(w, h) * .37, Wd = R0 * .34, tm = ts / 1000 * (this._pAlarm ? 1.5 : 1);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h); ctx.globalCompositeOperation = 'lighter'; ctx.lineWidth = 1;
      const mode = this._pRibMorph(); let m = 0; if (mode) { const t0 = ts / 1000 % 24, ss = (x) => x * x * (3 - 2 * x); m = t0 < 13 ? 0 : t0 < 14.8 ? ss((t0 - 13) / 1.8) : t0 < 19.3 ? 1 : t0 < 21.1 ? 1 - ss((t0 - 19.3) / 1.8) : 0; if (this._rbHold !== undefined) m = this._rbHold; } if (Math.abs((this._mphL === undefined ? -1 : this._mphL) - m) > .03) { this._mphL = m; el.style.setProperty('--mph', m.toFixed(2)); }   /* cykl 24 s: wstega, przejscie, znak statusu (ok. 4,5 s), powrot */
      const stLv = this._pStat(), SCc = [[63, 224, 165], [255, 194, 75], [255, 93, 115]][stLv], sm = m, gmq = Math.round(sm * 8) / 8, mixa = (a, b, f) => [0, 1, 2].map((q) => Math.round(a[q] * (1 - f) + b[q] * f));
      const pal = this._pRibPal(), key = M.map((m) => m.col).join(',') + w + pal.join(';') + gmq + stLv; if (key !== gk) { gk = key; const col = [0, 1, 2, 3].map((k) => (M[k] ? hex(M[k].col) : pal[k])), cc = col.map((x, k) => 'rgb(' + mixa(mixa(pal[k], x, this._pRibOn === 'std' ? .3 : .25), SCc, gmq * .85).join(',') + ')');
        if (ctx.createConicGradient) { gr = ctx.createConicGradient(0, cx, cy); const st = [[0, mix(hex('#000000'), [0, 0, 0], 0)], [.125, cc[1]], [.375, cc[2]], [.625, cc[3]], [.875, cc[0]], [1, cc[1]]]; st[0][1] = cc[0]; st.forEach((x) => gr.addColorStop(x[0], x[1])); } else { gr = ctx.createLinearGradient(cx - R0, cy, cx + R0, cy); gr.addColorStop(0, cc[3]); gr.addColorStop(1, cc[1]); } }
      ctx.strokeStyle = gr;
      { const co = 1 - .94 * m; if (Math.abs((this._rbCo === undefined ? 1 : this._rbCo) - co) > .02) { this._rbCo = co; const ct = c.parentNode && c.parentNode.querySelector('.ctr'); if (ct) ct.style.opacity = co.toFixed(2); } }   /* w fazie znaku statusu srodek (napis) przygasa */
      const bx = [], by = [], nx = [], ny = [];
      for (let j = 0; j <= P; j++) { const u = j / P, a2 = -Math.PI / 2 + u * TP, wob = 1 + .028 * Math.sin(2 * a2 + .7 * tm) + .02 * Math.sin(3 * a2 - .5 * tm);
        bx.push(cx + Math.cos(a2) * R0 * wob); by.push(cy + Math.sin(a2) * R0 * wob); }
      for (let j = 0; j <= P; j++) { const j0 = j === 0 ? P - 1 : j - 1, j1 = j === P ? 1 : j + 1, dx = bx[j1] - bx[j0], dy = by[j1] - by[j0], l = Math.hypot(dx, dy) || 1; nx.push(dy / l); ny.push(-dx / l); }
      const amp = 1;
      let SG = null, Nout = Math.round(N * .5), rem = N - Nout, nbar = stLv === 0 ? rem : Math.ceil(rem * .7);
      if (sm > 0) {   /* znak statusu: tarcza + (ptaszek | wykrzyknik) zbudowane z nitek; kolor wg stanu domu */
        const smp = (pts, closed) => { const n = pts.length, sg = [], cnt = closed ? n : n - 1; let tt = 0; for (let k = 0; k < cnt; k++) { const l = Math.hypot(pts[(k + 1) % n][0] - pts[k][0], pts[(k + 1) % n][1] - pts[k][1]); sg.push(l); tt += l; } return (u) => { let d = (closed ? ((u % 1) + 1) % 1 : Math.max(0, Math.min(1, u))) * tt; for (let k = 0; k < cnt; k++) { if (d <= sg[k] || k === cnt - 1) { const A = pts[k], B = pts[(k + 1) % n], f = Math.min(1, d / sg[k]); return [A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f]; } d -= sg[k]; } return pts[0]; }; };
        const circ = (cx2, cy2, r) => (u) => [cx2 + Math.cos(u * TP) * r, cy2 + Math.sin(u * TP) * r];
        const arr = (f) => { const X = [], Y = [], NX = [], NY = []; for (let j = 0; j <= P; j++) { const u = j / P, a = f(u), b2 = f(u + .004), c2 = f(u - .004), dx = b2[0] - c2[0], dy = b2[1] - c2[1], l = Math.hypot(dx, dy) || 1; X.push(cx + a[0] * R0 * .98); Y.push(cy + (a[1] - .02) * R0 * .98); NX.push(dy / l); NY.push(-dx / l); } return {x: X, y: Y, nx: NX, ny: NY}; };
        const rh = [[.35, -.94], [.7, -.83], [.88, -.68], [.9, -.4], [.88, -.05], [.8, .25], [.64, .52], [.4, .77]], shield = smp([[0, -1]].concat(rh, [[0, 1]], rh.slice().reverse().map((q) => [-q[0], q[1]])), true);
        SG = [Object.assign(arr(shield), {w: .36})];
        if (stLv === 0) SG.push(Object.assign(arr(smp([[-.4, .02], [-.1, .34], [.44, -.32]], false)), {w: .26}));
        else { SG.push(Object.assign(arr(smp([[0, -.5], [0, .12]], false)), {w: .28})); SG.push(Object.assign(arr(circ(0, .38, .09)), {w: .16})); }
      }
      for (let i = 0; i < N; i++) { const t = i / (N - 1) * 2 - 1, gi = !SG ? 0 : i < Nout ? 0 : (stLv === 0 || i - Nout < nbar) ? 1 : 2, gc = gi === 0 ? Nout : gi === 1 ? nbar : rem - nbar, gk2 = gi === 0 ? i : gi === 1 ? i - Nout : i - Nout - nbar, tg = gc > 1 ? gk2 / (gc - 1) * 2 - 1 : 0; ctx.beginPath(); ctx.globalAlpha = (.17 + .28 * (1 - Math.abs(t) * .75)) * (1 + 1.4 * sm);
        for (let j = 0; j <= P; j++) { const a2 = -Math.PI / 2 + j / P * TP, env = Math.sin(3 * a2 + 1.1 * tm + t * .55) * (.55 + .45 * Math.sin(2 * a2 - .6 * tm)), o = Wd * t * env * amp; let x = bx[j] + nx[j] * o, y = by[j] + ny[j] * o;
          if (SG) { const Gq = SG[gi], o2 = Wd * Gq.w * tg * (.7 + .3 * env); x = x * (1 - sm) + (Gq.x[j] + Gq.nx[j] * o2) * sm; y = y * (1 - sm) + (Gq.y[j] + Gq.ny[j] * o2) * sm; }
          j ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
        ctx.stroke(); }
      ctx.globalAlpha = 1; ctx.fillStyle = gr;
      for (let n = 0; n < (lite ? 0 : 14); n++) { const q = parts[n];   /* wczesniej 70 (24 w trybie oszczednym) migajacych kropek - zbyt duzo; teraz 14, a w trybie oszczednym brak */
      q.a += q.v * (iv / 1000); const u = ((q.a / TP) % 1 + 1) % 1, j = Math.round(u * P), o = Wd * q.o * 1.2 * amp, tw = .35 + .65 * Math.abs(Math.sin(tm * q.s + q.p)); ctx.globalAlpha = tw * .8 * (1 - sm); ctx.beginPath(); ctx.arc(bx[j] + nx[j] * o, by[j] + ny[j] * o, 1 + q.s * .5, 0, TP); ctx.fill(); }
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    };
    this._rbRaf = requestAnimationFrame(frame);
  }
  _pHolo(on) {
    /* Hologram: standardowy Puls domu (4 luki: uwagi, powietrze, swiatla, komfort) jako pierscien 3D - elipsa z perspektywa, luki maja grubosc (ekstruzja), kolor i dlugosc jak w wersji plaskiej. Statyczny, rysowany przy zmianie danych. */
    const el = this.shadowRoot.getElementById('pulse'); if (!el) return;
    let cv = el.querySelector('#hlc');
    if (!on) { if (cv) { cv.remove(); this._pg.pulse = ''; } this._hlSig = ''; return; }
    if (!cv) { cv = document.createElement('canvas'); cv.id = 'hlc'; el.appendChild(cv); this._hlSig = ''; }
    const W = cv.clientWidth | 0, H = cv.clientHeight | 0, M = this._pM || []; if (W < 20 || !M.length) return;
    const TP = Math.PI * 2, rad = (d) => d * Math.PI / 180, Rx = Math.min(W * .34, H * .40), ky = .42, sc = Math.max(.7, Rx / 120), cx = W / 2, cy = H * .61, dp = 15 * sc, lw = 17 * sc, sx = W ? cv.clientWidth / W : 1;
    const A = (k) => -81 + k * 90, P = (deg, r) => [cx + Math.cos(rad(deg)) * (r || Rx), cy + Math.sin(rad(deg)) * (r || Rx) * ky];
    /* znaczniki kategorii na lukach (zawsze po przebudowie zawartosci pulsu) */
    el.querySelectorAll('.mk').forEach((m, k) => { const q = P(A(k) + 36); m.style.left = (cv.offsetLeft + q[0] * sx) + 'px'; m.style.top = (cv.offsetTop + (q[1] - dp / 2) * sx) + 'px'; });
    const sig = W + 'x' + H + JSON.stringify(M.map((m) => [m.col, m.f])); if (sig === this._hlSig && cv.width === W) return; this._hlSig = sig;
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    const ctx = cv.getContext('2d'); ctx.clearRect(0, 0, W, H); ctx.lineCap = 'round';
    const ell = (rx, col, lw2, glow, y0) => { ctx.beginPath(); ctx.ellipse(cx, cy + (y0 || 0), rx, rx * ky, 0, 0, TP); ctx.strokeStyle = col; ctx.lineWidth = lw2; ctx.shadowColor = col; ctx.shadowBlur = glow; ctx.stroke(); ctx.shadowBlur = 0; };
    /* podloga: siatka i neonowe obwodki pod pierscieniem */
    ctx.lineWidth = 1; for (let k = 1; k <= 3; k++) { ctx.beginPath(); ctx.ellipse(cx, cy + dp + 6, Rx * (.4 + k * .3), Rx * (.4 + k * .3) * ky, 0, 0, TP); ctx.strokeStyle = 'rgba(94,242,201,' + (.13 - k * .025).toFixed(3) + ')'; ctx.stroke(); }
    for (let k = 0; k < 16; k++) { const a = k / 16 * TP; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * Rx * .3, cy + dp + 6 + Math.sin(a) * Rx * .3 * ky); ctx.lineTo(cx + Math.cos(a) * Rx * 1.3, cy + dp + 6 + Math.sin(a) * Rx * 1.3 * ky); ctx.strokeStyle = 'rgba(167,139,250,.10)'; ctx.stroke(); }
    ell(Rx * 1.28, 'rgba(167,139,250,.8)', 2.2, 16, dp + 6); ell(Rx * 1.18, 'rgba(228,220,255,.7)', 1.4, 10, dp + 6);
    const shade = (c, f) => { const n = parseInt(String(c).replace('#', ''), 16); if (isNaN(n)) return c; const r = Math.round((n >> 16 & 255) * f), g = Math.round((n >> 8 & 255) * f), b = Math.round((n & 255) * f); return 'rgb(' + r + ',' + g + ',' + b + ')'; };
    const arc = (a0, a1, col, glow) => { ctx.beginPath(); for (let d = a0; d <= a1 + .01; d += 2) { const q = P(d); d === a0 ? ctx.moveTo(q[0], q[1]) : ctx.lineTo(q[0], q[1]); } ctx.strokeStyle = col; ctx.shadowColor = col; ctx.shadowBlur = glow || 0; ctx.stroke(); ctx.shadowBlur = 0; };
    const draw = (k) => { const m = M[k], a0 = A(k), a1 = a0 + 72, e1 = a0 + 72 * Math.max(.04, Math.min(1, m.f));
      ctx.save(); ctx.lineWidth = lw;
      for (let y = dp; y > 0; y -= 2) { ctx.save(); ctx.translate(0, y); arc(a0, a1, 'rgba(70,74,92,.85)'); arc(a0, e1, shade(m.col, .42)); ctx.restore(); }   /* boczna sciana (grubosc) */
      arc(a0, a1, 'rgba(255,255,255,.13)'); arc(a0, e1, m.col, 18); ctx.lineWidth = lw * .28; arc(a0, e1, 'rgba(255,255,255,.55)');   /* wierzchnia powierzchnia + polysk */
      ctx.restore(); };
    [0, 3, 1, 2].forEach(draw);   /* najpierw luki tylne (gorne), potem przednie */
    this._hlGeo = {cx, cy, Rx, ky, sx, A};
    cv.onclick = (e) => { const g = this._hlGeo, r = cv.getBoundingClientRect(), x = (e.clientX - r.left) * (cv.width / r.width) - g.cx, y = (e.clientY - r.top) * (cv.height / r.height) - g.cy, rr = Math.hypot(x, y / g.ky) / g.Rx; if (rr < .55 || rr > 1.45) return; let d = Math.atan2(y / g.ky, x) * 180 / Math.PI; if (d < -90) d += 360; const k = [0, 1, 2, 3].find((i) => d >= g.A(i) - 9 && d <= g.A(i) + 81); if (k === undefined) return; e.stopPropagation(); this._pExp.add('M|' + k); this._pSheet('status'); };
  }
  _pJvFont() { try { if (document.getElementById('pulse-dseg')) return; const st = document.createElement('style'); st.id = 'pulse-dseg'; st.textContent = "@font-face{font-family:'DSEG7 Classic';src:url('/local/fonts/DSEG7Classic-Regular.woff2') format('woff2');font-display:swap}"; document.head.appendChild(st); } catch (e) { /* ignore */ } }
  _pMxRain(on) {
    const cv = this.shadowRoot.getElementById('mxr'); if (!cv) return;
    if (!on) { cv.style.display = 'none'; this._mxOn = false; clearTimeout(this._mxT); return; }
    cv.style.display = 'block'; if (this._mxOn) return; this._mxOn = true;
    const ctx = cv.getContext('2d'), CH = 'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ0123456789ABCDEF:.=*+-<>'.split('');
    let W = 0, H = 0, fs = 16, dr = [];
    const init = () => { W = this._root.clientWidth; H = this._root.clientHeight; fs = this._tb ? 22 : 16; cv.width = W; cv.height = H; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); dr = Array.from({length: Math.ceil(W / fs)}, () => -Math.floor(Math.random() * 40)); };
    const step = () => {
      if (!this._mxOn) return; const rt = this._root, lite = rt.classList.contains('lt');
      this._mxT = setTimeout(step, lite ? 110 : 55);
      if (document.hidden || rt.classList.contains('busy') || rt.classList.contains('scr') || this._ovK === 'sheet') return;   /* pod panelami i przy przewijaniu deszcz stoi (oszczednosc CPU) */
      if (rt.clientWidth !== W || rt.clientHeight !== H) init();
      ctx.fillStyle = 'rgba(0,0,0,.10)'; ctx.fillRect(0, 0, W, H); ctx.font = fs + 'px monospace';
      for (let i = 0; i < dr.length; i++) { const y = dr[i] * fs; if (y >= 0) { ctx.fillStyle = '#d6ffe4'; ctx.fillText(CH[(Math.random() * CH.length) | 0], i * fs, y); ctx.fillStyle = '#00d45a'; ctx.fillText(CH[(Math.random() * CH.length) | 0], i * fs, y - fs); } if (y > H && Math.random() > .975) dr[i] = 0; else dr[i]++; }
    };
    init(); step();
  }
  _pXmDeco(on) {
    const el = this.shadowRoot.getElementById('xm'); if (!el) return; if (!on) { if (el.innerHTML) el.innerHTML = ''; return; } if (el.innerHTML) return;
    const N = 17, COL = ['#ff4d5e', '#3fe0a5', '#ffd166', '#67b8ff'], bulbs = Array.from({length: N}, (_, i) => { const x = (i + .5) / N * 100, y = 5 + 26 * Math.abs(Math.sin(x / 100 * Math.PI * 4)), c = COL[i % 4]; return `<i class="xb" style="left:${x.toFixed(2)}%;top:${y.toFixed(1)}px;--bc:${c};animation-delay:-${((i * 7) % 11) / 5}s"></i>`; }).join('');
    const rn = (i, k) => Math.abs(Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1, flakes = Array.from({length: 16}, (_, i) => `<i class="xf" style="left:${(rn(i, 1) * 100).toFixed(1)}%;width:${(3 + rn(i, 2) * 4).toFixed(1)}px;height:${(3 + rn(i, 2) * 4).toFixed(1)}px;animation-duration:${(9 + rn(i, 3) * 9).toFixed(1)}s;animation-delay:-${(rn(i, 4) * 14).toFixed(1)}s;opacity:${(.45 + rn(i, 5) * .45).toFixed(2)}"></i>`).join('');
    el.innerHTML = `<svg class="xw" viewBox="0 0 1000 46" preserveAspectRatio="none"><path d="M0,5 Q62,40 125,5 T250,5 T375,5 T500,5 T625,5 T750,5 T875,5 T1000,5" fill="none" stroke="#0c1410" stroke-width="2.2"/></svg>${bulbs}<div class="xs">${flakes}</div>`;
  }
  _pRender() {
    if (this._pcOwn) { PC = this._pcOwn;  } else { PC = PC0;  }   /* karta bez wlasnego cfg zawsze uzywa ustawien z generatora (nie cudzych z innego dashboardu) */
    if (!this._hass || !this._hass.states) return;
    const xm = this._pXm(), mx = !xm && this._pMx(), jv = !xm && !mx && this._pJv(), gt = !xm && !mx && !jv && this._pGt(), thx = !xm && !mx && !jv && !gt ? this._pTh() : '', hs = xm ? {id: 'xmas', a: '#ff6b7a', b: '#3fe0a5', c: '#ffd166'} : thx ? Object.assign({id: thx}, thx === 'material' ? this._pMdHs() : PTHEMES[thx].hs) : gt ? {id: 'vice', a: '#ff3d9a', b: '#00e5d0', c: '#ffb347'} : jv ? {id: 'jarvis', a: '#00e5ff', b: '#4dd0ff', c: '#ffb703'} : mx ? {id: 'matrix', a: '#00ff6a', b: '#00c853', c: '#b6ffcf'} : this._pHs(), A = hs.a, B = hs.b, C = hs.c, rt = this._root; rt.classList.toggle('xm', xm); rt.classList.toggle('mx', mx); rt.classList.toggle('jv', jv); rt.classList.toggle('gt', gt); Object.keys(PTHEMES).forEach((k) => rt.classList.toggle('th-' + k, k === thx)); rt.classList.toggle('thx', !!thx); { const mdv = this._pMdv(); MD_V.forEach((v) => rt.classList.toggle('md-' + v.id, thx === 'material' && v.id === mdv)); } if (thx) this._pJvFont(); if (jv) this._pJvFont(); this._pXmDeco(xm); this._pFx(mx ? 'matrix' : thx ? PTHEMES[thx].fx : ''); this._pRibTid = xm ? 'xmas' : mx ? 'matrix' : jv ? 'jarvis' : gt ? 'vice' : thx || 'std'; this._pRibOn = thx === 'ribbon' ? 'th' : (this._pRibGet(this._pRibTid) ? 'std' : ''); this._pHoloOn = (thx === 'holo' || thx === 'tech3d') && !this._pRibOn; rt.classList.toggle('rbs', !!this._pRibOn); this._pClay(thx === 'tech3d'); rt.style.setProperty('--a', A); rt.style.setProperty('--b', B); rt.style.setProperty('--c', C);
    rt.classList.toggle('lite', this._liteU()); rt.classList.toggle('stdk', !xm && !mx && !jv && !gt && !thx);   /* motyw standardowy: kafelki w stylu ukladu Kafelki */
    if (!window.__jarvisEventsRefresh) { window.__jarvisEventsRefresh = () => this._pEvRefresh().then(() => window.__jarvisEvents); window.__jarvisEventsOwn = true; }
    if (window.__jarvisEventsOwn && Date.now() - (this._ev2At || 0) > 300000) { this._ev2At = Date.now(); this._pEvRefresh(); }
    if (Date.now() - (this._evAt || 0) > 300000) { this._evAt = Date.now(); this._loadEvents(); }
    if (Date.now() - (this._fcAt || 0) > 1800000) { this._fcAt = Date.now(); this._loadForecast(); }
    if (Date.now() - (this._skAt || 0) > 120000) { this._skAt = Date.now(); try { this._skS().forEach((q) => this._skLoad(q.k)); } catch (e) { /* ignore */ } }
    const d = new Date(), hr = d.getHours(), st0 = this._s(PC.out.weather) || '', night = st0 === 'clear-night' || this._s('sun.sun') === 'below_horizon', st = night && st0 === 'sunny' ? 'clear-night' : st0;
    const wx = WX[st] || ['mdi:weather-cloudy', st], ot = this._n(PC.out.t), oh = this._n(PC.out.h);
    const hello = hr < 5 ? 'Dobranoc' : hr < 12 ? 'Dzień dobry' : hr < 18 ? 'Miłego dnia' : 'Dobry wieczór';
    this._pSky(st, night);
    const fcH = ((this._fc || {}).h || []).filter((x) => new Date(x.datetime).getTime() >= Date.now() - 1800000).slice(0, 5), whr = fcH.length ? '<div class="wxh">' + fcH.map((x) => { const t = new Date(x.datetime), c = WX[x.condition] || ['mdi:weather-cloudy', '']; return `<span><small>${String(t.getHours()).padStart(2, '0')}:00</small><ha-icon icon="${c[0]}"></ha-icon><b>${Math.round(+x.temperature)}°</b></span>`; }).join('') + '</div>' : '';
    const xmc = this._pXm() ? (() => { const n = new Date(), y = n.getMonth() === 11 && n.getDate() > 26 || n.getMonth() === 0 ? n.getFullYear() + (n.getMonth() === 0 ? 0 : 1) : n.getFullYear(), w = new Date(y, 11, 24), dd = Math.ceil((w - new Date(n.getFullYear(), n.getMonth(), n.getDate())) / 86400000); return `<div class="xmc">🎄 ${n.getMonth() === 11 && n.getDate() >= 24 && n.getDate() <= 26 ? 'Wesołych Świąt!' : dd > 0 && dd < 330 ? 'do Wigilii: ' + dd + (dd === 1 ? ' dzień' : ' dni') : 'Wesołych Świąt!'}</div>`; })() : '';
    const wxTile = `<button class="wxo gl in" style="--i:1" data-a="go" data-go="pogoda"><div class="wfx">${this._pWfx || ''}</div><ha-icon icon="${wx[0]}"></ha-icon><b>${ot === null ? '—' : ot.toFixed(1).replace('.', ',') + '°'}</b><small>${esc(wx[1])}</small>${oh === null ? '' : `<span class="hm">💧 ${Math.round(oh)}%</span>`}</button>`;
    { const O = this._pOpt(), oc = O.clock || {}, ow = O.weather || {}; rt.classList.toggle('o-nodt', oc.date === false); rt.classList.toggle('o-nohl', oc.hello === false); rt.classList.toggle('o-not', ow.t === false); rt.classList.toggle('o-noh', ow.h === false); rt.classList.toggle('o-nod', ow.d === false); }
    this._pSet('hero', `<div class="in gl hcl" style="--i:0"><div class="hello">${hello}</div><div class="time" id="tm">--:--</div><div class="date" id="dt"></div>${xmc}</div>${wxTile}`);
    if (this._tb) this._pSet('wxt', wxTile);
    this._pSchool();
    this._pClock();
    if (this._fitK) requestAnimationFrame(() => this._pFit(false));
    if (this._tb) { const hc = this.shadowRoot.querySelector('#hero .hcl'), pu = this.shadowRoot.getElementById('pulse'); const rt = this.shadowRoot.getElementById('root'), free = rt && rt.classList.contains('cl') && !rt.classList.contains('nat'); if (pu && free && pu.offsetWidth) pu.style.setProperty('--pcw', pu.offsetWidth + 'px'); else if (hc && pu && hc.offsetWidth) pu.style.setProperty('--pcw', hc.offsetWidth + 'px'); }   /* swobodny uklad: tlo i ikony pulsu na jego wlasna szerokosc */   /* tablet: tlo kafelka Pulsu na szerokosc kolumny (jak kafelek zegara) */
    /* puls domu */
    const iss = this._issues(), alOn = this._pAlOn(), maxSev = iss.reduce((m, i) => Math.max(m, i.sev), 0), air = this._pPm();
    const lAll = (PC.lightsOff || []), lOn = lAll.filter((e) => this._s(e) === 'on').length;
    const rooms = this._roomsL(), th = this._th(), hMin = th.hMin, hMax = th.hMax, f1 = (v) => v.toFixed(1).replace('.', ',');
    const badL = rooms.map((r) => { const t = r.t ? this._n(r.t) : null, h = r.h ? this._n(r.h) : null, w = []; if (t !== null && t < th.tMin) w.push('za zimno: ' + f1(t) + '°C'); else if (t !== null && t > th.tMax) w.push('za ciepło: ' + f1(t) + '°C'); if (h !== null && h < hMin) w.push('za sucho: ' + Math.round(h) + '%'); else if (h !== null && h > hMax) w.push('za wilgotno: ' + Math.round(h) + '%'); return w.length ? {r, w} : null; }).filter(Boolean), bad = badL.length;
    const emL = [], emE = {}; rooms.forEach((r) => { if (r.occ && this._s(r.occ) === 'off') (r.dev || []).forEach((x) => { if (!(x[3] && x[3].room) && !/hdmi/i.test(x[1] + ' ' + x[0]) && /^(light|switch)\./.test(x[0]) && this._s(x[0]) === 'on' && !emE[x[0]]) { emE[x[0]] = x[1] + ' (' + r.name + ')'; emL.push(emE[x[0]]); } }); });   /* swiatlo w pustym pokoju = jedyny "nietypowy" stan lamp */
    const lbl = {}; rooms.forEach((r) => (r.dev || []).forEach((x) => { lbl[x[0]] = x[1] + ' (' + r.name + ')'; }));   /* nazwy jak na kafelkach swiatel (Piec (Kuchnia)), bez dublowania z nazwa gniazdka */
    const onL = lAll.filter((e) => this._s(e) === 'on' && !emE[e]).map((e) => lbl[e] || String((this._hass.states[e] || {attributes: {}}).attributes.friendly_name || e));
    const issNames = iss.map((i) => i.text);
    const M = [
      {ic: 'mdi:shield-home-outline', col: alOn ? '#ff5d73' : maxSev >= 2 ? '#ff5d73' : maxSev === 1 ? '#ffc24b' : '#3fe0a5', f: alOn || maxSev >= 2 ? 1 : maxSev === 1 ? .66 : 1, t: 'Alarmy i ostrzeżenia', v: alOn ? 'ALARM: ' + this._alarmSrc() : iss.length ? iss.length + (iss.length === 1 ? ' uwaga: ' : ' uwagi: ') + issNames.join(', ') : 'wszystko w porządku', warn: alOn || iss.length > 0, det: iss.map((i) => [i.text, (i.cat || '') + (i.sub ? ' · ' + i.sub : '')])},
      {ic: 'mdi:leaf', col: air[1], f: air[2] === null ? .2 : Math.max(.18, Math.min(1, 1 - (air[2] / ((PC.pmLv || [10, 25, 35, 50])[3] * 1.4)))), t: 'Jakość powietrza', v: air[0] + (air[2] === null ? '' : ' · PM2.5 ' + Math.round(air[2]) + ' µg/m³'), warn: air[2] !== null && air[2] > (PC.pmLv || [10, 25, 35, 50])[1], det: [['PM2.5', air[2] === null ? 'brak danych' : Math.round(air[2]) + ' µg/m³'], ['Ocena', air[0]], ['Progi (µg/m³)', (PC.pmLv || [10, 25, 35, 50]).join(' / ')], ['Oczyszczacz', PC.purifier ? (this._s(PC.purifier) === 'on' ? 'pracuje' : 'wyłączony') : 'brak']]},
      {ic: 'mdi:lightbulb-outline', col: emL.length ? '#ff5d73' : !lOn ? '#3fe0a5' : lOn / Math.max(1, lAll.length) <= .25 ? '#ffd24b' : lOn / Math.max(1, lAll.length) <= .5 ? '#ffa24b' : '#ff7a5c', f: lAll.length && lOn ? Math.max(.1, 1 - lOn / lAll.length) : 1, t: 'Światła', v: emL.length ? 'świeci w pustym pokoju: ' + emL.join(', ') : lOn ? lOn + ' włączone: ' + onL.join(', ') : 'wszystkie zgaszone', warn: emL.length > 0, det: (emL.length ? emL.map((n) => [n, 'świeci, nikogo nie ma']) : []).concat(lOn ? onL.map((n) => [n, 'włączone']) : [['Wszystko', 'zgaszone']])},
      {ic: 'mdi:thermometer', col: bad ? '#ffa24b' : '#3fe0a5', f: bad ? .6 : 1, t: 'Komfort w pokojach', v: bad ? bad + ' poza normą: ' + badL.map((x) => x.r.name).join(', ') : 'w normie', warn: bad > 0, det: bad ? badL.map((x) => [x.r.name, x.w.join(', ')]).concat([['Norma', '18–26 °C, wilgotność ' + hMin + '–' + hMax + ' %']]) : [['Norma', '18–26 °C, wilgotność ' + hMin + '–' + hMax + ' %']]}];
    this._pM = M;
    const plN = (n, a, b, c) => n === 1 ? a : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20)) ? b : c;
    const catL = (f) => { const g = {}; iss.forEach((i) => { const c = String(i.cat || 'inne'); if (f(c.toLowerCase())) g[c] = (g[c] || 0) + 1; }); return Object.keys(g).map((c) => g[c] + ' ' + c.toLowerCase()).join(' · '); };
    const mkLab = [catL((c) => !/klimat|powietrz/.test(c)), (catL((c) => /powietrz/.test(c)) || (air[2] !== null && air[2] > (PC.pmLv || [10, 25, 35, 50])[1] ? air[0] : '')), (emL.length ? emL.length + ' w pustym pokoju' : lOn ? lOn + ' ' + plN(lOn, 'światło', 'światła', 'świateł') : ''), catL((c) => /klimat/.test(c))];   /* opisy przy ikonach kategorii w rogach kafelka Pulsu */
    const hp = Math.max(0, Math.min(100, Math.round(100 - iss.reduce((t, i) => t + (i.sev >= 2 ? 20 : i.sev === 1 ? 8 : 3), 0) - emL.length * 4 - (air[2] !== null && air[2] > (PC.pmLv || [10, 25, 35, 50])[1] ? 8 : 0)))), hpC = hp >= 85 ? '#3fe0a5' : hp >= 60 ? '#ffc24b' : '#ff5d73';   /* procent zdrowia domu (srodek kafelka Pulsu) */
    const R = 92, cx = 120, cy = 120, rad = (a) => a * Math.PI / 180, pt = (a) => [cx + R * Math.cos(rad(a)), cy + R * Math.sin(rad(a))];
    const arcs = M.map((m, k) => { const a0 = -81 + k * 90, a1 = a0 + 72, e1 = a0 + 72 * m.f, p0 = pt(a0), p1 = pt(a1), pe = pt(e1), mid = pt((a0 + a1) / 2);
      return {track: `<path class="trk" d="M${p0[0].toFixed(1)} ${p0[1].toFixed(1)} A${R} ${R} 0 0 1 ${p1[0].toFixed(1)} ${p1[1].toFixed(1)}"/>`, arc: `<path class="arc" style="--k:${k};color:${m.col};stroke:${m.col}" pathLength="200" d="M${p0[0].toFixed(1)} ${p0[1].toFixed(1)} A${R} ${R} 0 0 1 ${pe[0].toFixed(1)} ${pe[1].toFixed(1)}"/>`, mk: `<div class="mk k${k}" style="left:${(mid[0] / 240 * 100).toFixed(1)}%;top:${(mid[1] / 240 * 100).toFixed(1)}%;color:${m.col}"><ha-icon icon="${m.ic}"></ha-icon></div><div class="mkl k${k}${mkLab[k] ? '' : ' ok'}" style="--mc:${m.col}">${esc(mkLab[k] || 'w porządku')}</div>`}; });
    const worst = alOn ? '#ff5d73' : maxSev >= 2 ? '#ff5d73' : (maxSev === 1 || bad || emL.length) ? '#ffc24b' : '#3fe0a5';
    const PLn = (n, a, b, c) => n === 1 ? a : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20)) ? b : c, gm = {};
    iss.forEach((i) => { const g = gm[i.cat] = gm[i.cat] || {n: 0, sev: 0, first: i}; g.n++; g.sev = Math.max(g.sev, i.sev); });
    const cc = Object.keys(gm).map((k) => ({lbl: k.toLowerCase(), n: gm[k].n, sev: gm[k].sev, k: k + '|' + gm[k].first.text}));   /* srodek pulsu: liczba pozycji w kategoriach (np. 3 swiatla, 2 klimat) zamiast listy nazw */
    if (lOn) cc.push({lbl: PLn(lOn, 'światło', 'światła', 'świateł'), n: lOn, sev: emL.length ? 1 : 0, k: 'M|2'});
    cc.sort((a, b) => b.sev - a.sev || b.n - a.n);
    const ccH = cc.length ? '<div class="cc">' + cc.slice(0, 4).map((c) => `<button type="button" class="s${c.sev}" data-a="status" data-k="${esc(c.k)}"><b>${c.n}</b> ${esc(c.lbl)}</button>`).join('') + (cc.length > 4 ? `<span>+${cc.length - 4}</span>` : '') + '</div>' : '';
    const ctr = alOn ? ['mdi:alarm-light', 'ALARM', esc(this._alarmSrc())] : iss.length ? ['mdi:shield-alert-outline', iss.length + (iss.length === 1 ? ' uwaga' : iss.length < 5 ? ' uwagi' : ' uwag'), esc(iss.map((i) => i.text).join(', ').slice(0, 60))] : ['mdi:shield-check-outline', 'Dom w porządku', 'wszystko pod kontrolą'];
    if (alOn && this._tb) { this._pSet('pulse', `<div class="pbg gl"></div><div class="alb"><ha-icon icon="mdi:alarm-light"></ha-icon><b>ALARM</b><small>${esc(this._alarmSrc())}</small><button data-a="alarmoff">WYŁĄCZ ALARM</button></div>`); this.shadowRoot.getElementById('pulse').classList.add('al'); if (!this._alPrev) { this._alPrev = 1; this._pCloseV(); this._pOv(null); } }
    else { this._alPrev = 0; this.shadowRoot.getElementById('pulse').classList.remove('al'); this._pSet('pulse', `<div class="pbg gl"></div><svg viewBox="0 0 240 240"><defs><radialGradient id="cg"><stop offset="0" stop-color="${worst}" stop-opacity=".34"/><stop offset="1" stop-color="${worst}" stop-opacity="0"/></radialGradient></defs><g class="wv w1"><path d="M233.0 120.0 L234.3 128.0 L234.8 136.1 L234.3 144.3 L232.4 152.2 L229.4 159.8 L225.4 166.9 L220.5 173.4 L215.1 179.4 L209.5 185.0 L203.9 190.4 L198.4 195.7 L193.1 201.1 L187.7 206.7 L182.3 212.3 L176.5 217.9 L170.2 223.0 L163.4 227.5 L156.1 231.1 L148.3 233.5 L140.2 234.7 L132.1 234.7 L124.0 233.8 L116.1 232.1 L108.4 230.0 L101.0 227.9 L93.6 225.8 L86.3 223.9 L78.8 222.0 L71.2 220.1 L63.5 217.9 L55.9 215.0 L48.6 211.4 L41.8 206.8 L35.9 201.3 L30.8 194.9 L26.7 187.8 L23.5 180.3 L21.0 172.7 L18.9 165.0 L17.1 157.5 L15.2 150.1 L13.2 142.7 L11.0 135.3 L8.9 127.8 L7.0 120.0 L5.7 112.0 L5.2 103.9 L5.7 95.7 L7.6 87.8 L10.6 80.2 L14.6 73.1 L19.5 66.6 L24.9 60.6 L30.5 55.0 L36.1 49.6 L41.6 44.3 L46.9 38.9 L52.3 33.3 L57.7 27.7 L63.5 22.1 L69.8 17.0 L76.6 12.5 L83.9 8.9 L91.7 6.5 L99.8 5.3 L107.9 5.3 L116.0 6.2 L123.9 7.9 L131.6 10.0 L139.0 12.1 L146.4 14.2 L153.7 16.1 L161.2 18.0 L168.8 19.9 L176.5 22.1 L184.1 25.0 L191.4 28.6 L198.2 33.2 L204.1 38.7 L209.2 45.1 L213.3 52.2 L216.5 59.7 L219.0 67.3 L221.1 75.0 L222.9 82.5 L224.8 89.9 L226.8 97.3 L229.0 104.7 L231.1 112.2 L233.0 120.0Z" style="stroke:var(--a)"/></g><g class="wv w2"><path d="M236.5 120.0 L235.1 128.0 L232.7 135.8 L229.7 143.3 L226.3 150.5 L222.9 157.5 L219.6 164.3 L216.4 171.3 L213.3 178.3 L210.1 185.5 L206.6 192.6 L202.5 199.6 L197.6 206.2 L191.9 212.0 L185.4 217.0 L178.2 220.9 L170.6 223.7 L162.6 225.5 L154.7 226.7 L146.8 227.3 L139.0 227.9 L131.4 228.4 L123.8 229.1 L116.2 230.0 L108.4 230.8 L100.4 231.3 L92.3 231.2 L84.2 230.3 L76.2 228.3 L68.7 225.1 L61.8 220.9 L55.5 215.6 L49.9 209.7 L45.0 203.3 L40.4 196.9 L36.1 190.4 L31.8 184.1 L27.4 177.9 L22.8 171.7 L18.2 165.3 L13.8 158.7 L9.8 151.6 L6.5 144.1 L4.3 136.3 L3.3 128.2 L3.5 120.0 L4.9 112.0 L7.3 104.2 L10.3 96.7 L13.7 89.5 L17.1 82.5 L20.4 75.7 L23.6 68.7 L26.7 61.7 L29.9 54.5 L33.4 47.4 L37.5 40.4 L42.4 33.8 L48.1 28.0 L54.6 23.0 L61.8 19.1 L69.4 16.3 L77.4 14.5 L85.3 13.3 L93.2 12.7 L101.0 12.1 L108.6 11.6 L116.2 10.9 L123.8 10.0 L131.6 9.2 L139.6 8.7 L147.7 8.8 L155.8 9.7 L163.8 11.7 L171.3 14.9 L178.2 19.1 L184.5 24.4 L190.1 30.3 L195.0 36.7 L199.6 43.1 L203.9 49.6 L208.2 55.9 L212.6 62.1 L217.2 68.3 L221.8 74.7 L226.2 81.3 L230.2 88.4 L233.5 95.9 L235.7 103.7 L236.7 111.8 L236.5 120.0Z" style="stroke:var(--b)"/></g><g class="wv w3"><path d="M229.5 120.0 L228.8 127.6 L228.1 135.2 L227.7 142.9 L227.1 150.7 L226.2 158.7 L224.8 166.6 L222.4 174.5 L219.1 181.9 L214.6 188.8 L209.2 194.8 L203.0 200.1 L196.1 204.6 L189.0 208.4 L181.9 211.7 L174.8 214.8 L167.8 218.0 L160.9 221.3 L154.0 224.7 L147.0 228.1 L139.6 231.3 L132.0 234.0 L124.0 235.9 L115.9 236.7 L107.8 236.3 L99.8 234.7 L92.1 231.9 L84.8 228.2 L78.0 224.0 L71.5 219.4 L65.2 214.8 L59.0 210.4 L52.8 206.1 L46.4 201.8 L39.9 197.4 L33.4 192.7 L27.2 187.4 L21.6 181.5 L16.9 174.8 L13.1 167.6 L10.6 159.8 L9.2 151.8 L8.7 143.7 L9.0 135.6 L9.7 127.7 L10.5 120.0 L11.2 112.4 L11.9 104.8 L12.3 97.1 L12.9 89.3 L13.8 81.3 L15.2 73.4 L17.6 65.5 L20.9 58.1 L25.4 51.2 L30.8 45.2 L37.0 39.9 L43.9 35.4 L51.0 31.6 L58.1 28.3 L65.2 25.2 L72.2 22.0 L79.1 18.7 L86.0 15.3 L93.0 11.9 L100.4 8.7 L108.0 6.0 L116.0 4.1 L124.1 3.3 L132.2 3.7 L140.2 5.3 L147.9 8.1 L155.2 11.8 L162.0 16.0 L168.5 20.6 L174.8 25.2 L181.0 29.6 L187.2 33.9 L193.6 38.2 L200.1 42.6 L206.6 47.3 L212.8 52.6 L218.4 58.5 L223.1 65.2 L226.9 72.4 L229.4 80.2 L230.8 88.2 L231.3 96.3 L231.0 104.4 L230.3 112.3 L229.5 120.0Z" style="stroke:var(--c)"/></g><circle class="core" cx="120" cy="120" r="76"/>${arcs.map((a) => a.track + a.arc).join('')}</svg>${arcs.map((a) => a.mk).join('')}
      <div class="scan" style="--hc:${hpC}"><b class="hp">${hp}<em>%</em></b><small>zdrowie domu</small></div>
      <div class="ctr" data-a="status" data-k="${iss[0] ? esc(iss[0].cat + '|' + iss[0].text) : ''}" style="--pc:${worst}"><ha-icon icon="${ctr[0]}"></ha-icon><b>${ctr[1]}</b>${alOn ? `<small>${ctr[2]}</small>` : (ccH || '<small>wszystko pod kontrolą</small>')}</div>`); }
    this.shadowRoot.getElementById('pulse').classList.toggle('bad', alOn || maxSev >= 2);
    /* teraz */
    const ch = [], nw = this._nowItems();
    this._pVacs().forEach((e) => { const o = this._hass.states[e], v = this._pVacInfo(e); if (['cleaning', 'returning', 'error', 'paused'].includes(o.state)) ch.push({ic: 'mdi:robot-vacuum', t: String(o.attributes.friendly_name || 'Odkurzacz') + ' · ' + v.st, sub: (v.bat !== null ? 'bateria ' + v.bat + '%' : '') + (v.task ? ' · ' + v.task : ''), col: o.state === 'error' ? '#ff5d73' : '#67e8f9', go: 'odkurzacz'}); });
    const doorIss = iss.some((i) => i.cat === 'DRZWI' && i.sev >= 1);   /* otwarte drzwi sa juz alarmem (zolty/czerwony) - bez drugiego, zwyklego wpisu */
    nw.filter((x) => !(doorIss && x.ic === 'mdi:door-open')).forEach((x) => ch.push({ic: x.ic, t: x.t, sub: x.sub, col: x.eq ? '#3fe0a5' : x.ic.indexOf('door') >= 0 ? '#ffb340' : A, eq: x.eq, go: x.go, act: x.act}));
    const d0 = new Date(d.getFullYear(), d.getMonth(), d.getDate()), nx = (this._events || []).filter((e) => PC.cal.includes(e.cal) && e.s >= d0)[0];
    if (nx) { const dd = Math.round((new Date(nx.s.getFullYear(), nx.s.getMonth(), nx.s.getDate()) - d0) / 86400000), hm = nx.ad ? 'cały dzień' : String(nx.s.getHours()).padStart(2, '0') + ':' + String(nx.s.getMinutes()).padStart(2, '0'); ch.push({ic: 'mdi:calendar-star', t: nx.t, sub: (dd === 0 ? 'Dziś' : dd === 1 ? 'Jutro' : DAYS[nx.s.getDay()]) + ' · ' + hm, col: B, go: 'kalendarz'}); }
    this._pTdLists().filter((l) => !l.gen).forEach((l) => { const o = parseInt(this._s(l.e), 10) || 0; if (o > 0) ch.push({ic: 'mdi:format-list-checks', t: 'Zadania ' + l.n + ': ' + o + ' do zrobienia', sub: 'dotknij, aby odhaczyć', col: '#67e8f9', go: 'zadania'}); });
    let skn = 0; try { skn = this._skNew() || 0; } catch (e) { skn = 0; }
    if (skn > 0) ch.push({ic: 'mdi:school-outline', t: 'Szkoła: ' + skn + ' nowe', sub: 'dotknij, aby zobaczyć', col: '#ffb340', go: 'szkola', hot: 1});
    iss.filter((i) => i.sev >= 1).forEach((i) => ch.unshift({ic: i.icon, t: i.text, sub: i.sub || i.cat, col: i.sev >= 2 ? '#ff5d73' : '#ffc24b', hot: 1, sev: i.sev, go: 'status', k: i.cat + '|' + i.text}));   /* ostrzezenia o wadze sredniej i waznej: zawsze wszystkie */
    const nLim = this._pLim('now'), MX = nLim || (this._tb ? 99 : (window.__pMX || 2)), mo = this._pMore && this._pMore.chips, chHi = nLim ? [] : ch.filter((c) => c.sev >= 1), chv = mo ? ch : (chHi.length > MX ? chHi : ch.slice(0, MX));   /* wlasny limit z Managera: dokladnie tyle, reszta pod 'Pokaz jeszcze' */   /* wiecej niz MX komunikatow o wadze sredniej/waznej: wszystkie one, niskie ukryte; w przeciwnym razie limit MX */
    this._pSet('chips', ch.length ? chv.map((c, i) => `<button class="chip gl in${c.hot ? ' hot' : ''}" style="--i:${i + 6};--cc:${c.col}" data-a="go" data-go="${esc(c.act === 'air' ? 'powietrze' : (c.go || 'status'))}"${c.k ? ` data-k="${esc(c.k)}"` : ''}><span class="ci"><ha-icon icon="${c.ic}"></ha-icon></span><span>${c.eq ? `<b class="eqb"><span class="tx">${esc(c.t)}</span><span class="eqv"><i></i><i></i><i></i></span></b>` : `<b>${esc(c.t)}</b>`}<small>${esc(c.sub || '')}</small></span></button>`).join('') + (ch.length > (chHi.length > MX ? chHi.length : MX) ? `<button class="mre${nLim ? ' lim' : ''}" data-a="more" data-w="chips"><span>${mo ? 'Zwiń' : 'Pokaż jeszcze ' + (ch.length - (chHi.length > MX ? chHi.length : MX))}</span><ha-icon icon="${mo ? 'mdi:chevron-up' : 'mdi:chevron-down'}"></ha-icon></button>` : '') : `<div class="chip gl in" style="--i:6;--cc:${A}"><span class="ci"><ha-icon icon="mdi:weather-night"></ha-icon></span><span><b>Spokojnie</b><small>Nic się teraz nie dzieje</small></span></div>`);
    /* pokoje */
    const OPT = this._pOpt(), LL = this._pLay(), TM = this._pTiles(LL), TB = TM ? LL.tablet.blocks : {}, TH = TM ? (LL.tablet.hide || []) : [];
    const tpos = (k) => { const b = TB[k]; return !b || TH.indexOf(k) >= 0 ? 'display:none !important' : 'grid-column:' + (b.x + 1) + ' / span ' + b.w + ';grid-row:' + (b.y + 1) + ' / span ' + b.h; };
    const fmtE = (e) => { const st = this._hass.states[e]; if (!st) return '—'; try { if (this._hass.formatEntityState) return this._hass.formatEntityState(st); } catch (x) { /* ignore */ } const u = st.attributes.unit_of_measurement, n = parseFloat(st.state); return (isNaN(n) ? st.state : (Math.round(n * 10) / 10).toString().replace('.', ',')) + (u ? ' ' + u : ''); };
    this._pSet('rooms', rooms.map((r, i) => { const ro = OPT['room:' + r.id] || {}, sh = (x) => !ro.show || ro.show.indexOf(x) >= 0, p = this._pal(r.c), col = p[1], t = r.t && sh('t') ? this._n(r.t) : null, h = r.h && sh('h') ? this._n(r.h) : null, lx = r.lux && sh('lux') ? this._n(r.lux) : null, on = r.occ && this._s(r.occ) === 'on';
      const dv = (r.dev || []).filter((x) => !(x[3] && x[3].room) && /^(light|switch)\./.test(x[0]) && !/hdmi/i.test(x[1] + ' ' + x[0])).slice(0, 4);
      const lamp = (r.dev || []).filter((x) => !(x[3] && x[3].room) && !/hdmi/i.test(x[1] + ' ' + x[0]) && /^(light|switch)\./.test(x[0]) && this._s(x[0]) === 'on'), lb = lamp.length ? `<ha-icon class="lbi" icon="mdi:lightbulb-on" title="Świeci: ${esc(lamp.map((x) => x[1]).join(', '))}"></ha-icon>` : '';
      const au = r.auto ? this._s(r.auto) : '', at = r.auto && au !== 'unavailable' ? `<button class="atb${au === 'on' ? ' on' : ''}" data-a="aut" data-e="${esc(r.auto)}" aria-label="Automatyczne gaszenie"><ha-icon icon="${au === 'on' ? 'mdi:timer-outline' : 'mdi:timer-off-outline'}"></ha-icon></button>` : '';
      const big = t !== null ? `<b>${t.toFixed(1).replace('.', ',')}<em>°C</em></b>` : lx !== null ? `<b><ha-icon icon="mdi:white-balance-sunny"></ha-icon>${Math.round(lx)}<em> lx</em></b>` : (sh('t') || sh('lux') ? '<b>—</b>' : '');   /* pokoj bez termometru (np. przedpokoj) pokazuje czujnik swiatla */
      return `<div class="rm gl in${on || lamp.length ? ' act' : ''}${on ? ' po' : ''}${r.occ && sh('occ') ? '' : ' nomk'}" style="--i:${i + 8};--rc:${col}${TM ? ';' + tpos('room:' + r.id) : ''}" data-a="room" data-r="${esc(r.id)}">${sh('art') ? roomArt(r) : ''}<div class="rh">${r.occ && sh('occ') ? '<span class="mk"><i></i></span>' : ''}<span class="rn">${esc(ro.n || r.name)}</span>${sh('light') ? lb : ''}${sh('auto') ? at : ''}</div>
        <div class="rv">${big}${h === null ? '' : `<span>${Math.round(h)}<em> %</em></span>`}${t !== null && lx !== null && h === null ? `<span style="color:#ffd36b">${Math.round(lx)}<em> lx</em></span>` : ''}</div>${(ro.ext || []).length ? `<div class="rxs">${ro.ext.filter((e) => this._hass.states[e]).map((e) => `<span title="${esc(String(this._hass.states[e].attributes.friendly_name || e))}">${esc(fmtE(e))}</span>`).join('')}</div>` : ''}
        </div>`; }).join(''));
    /* swiatla: wszystkie wlaczniki w jednym miejscu (dlugie przytrzymanie = jasnosc / kolor) */
    const seen = new Set(), LP = []; (PC.rooms || []).forEach((r) => (r.dev || []).forEach((x) => { if (/^(light|switch)\./.test(x[0]) && !(x[3] && x[3].room) && !/hdmi/i.test(x[1] + ' ' + x[0]) && !seen.has(x[0]) && this._hass.states[x[0]]) { seen.add(x[0]); LP.push([x[0], x[1], /(piec|blat)/.test(x[0]) ? 'mdi:led-strip-variant' : x[2], r.name]); } }));
    (PC.lightsOff || []).forEach((e) => { if (!seen.has(e) && this._hass.states[e]) { seen.add(e); LP.push([e, String(this._hass.states[e].attributes.friendly_name || e), 'mdi:lightbulb-outline', '']); } });
    const nOn = LP.filter((x) => this._s(x[0]) === 'on').length; this._pLP = LP; const dl = this.shadowRoot.getElementById('dlt'); if (dl) dl.classList.toggle('lit', nOn > 0);
    this._pSet('secl', 'Światła · ' + (nOn ? nOn + ' włączone' : 'zgaszone') + `<button class="lof${nOn ? ' on' : ''}" data-a="lightsoff"><ha-icon icon="mdi:lightbulb-off-outline"></ha-icon>Zgaś światła</button>`);
    const lpPos = {};   /* tablet: pomieszczenia z wieloma swiatlami w kolumnach (2 pierwsze rzedy), pojedyncze swiatla w ostatnim rzedzie */
    if (this._tb) { const G = {}; LP.forEach((x) => { (G[x[3] || x[0]] = G[x[3] || x[0]] || []).push(x); }); const gs = Object.keys(G), mu = gs.filter((k) => G[k].length > 1), sg = gs.filter((k) => G[k].length === 1), cs = mu.length ? Math.max(1, Math.floor(6 / mu.length)) : 6;
      mu.forEach((k, gi) => G[k].forEach((x, i) => { lpPos[x[0]] = `grid-column:${gi * cs + 1} / span ${cs};grid-row:${i + 1}`; }));
      const rw = mu.length ? 3 : 1, ss = sg.length ? Math.max(1, Math.floor(6 / sg.length)) : 6; sg.forEach((k, gi) => { lpPos[G[k][0][0]] = `grid-column:${gi * ss + 1} / span ${ss};grid-row:${rw}`; }); }
    this._pSet('lts', TM ? this._pLtTiles(LP, TB, tpos, OPT) : LP.map((x) => `<button class="lp${this._s(x[0]) === 'on' ? ' on' : ''}" ${lpPos[x[0]] ? `style="${lpPos[x[0]]}" ` : ''}data-a="tg" data-e="${esc(x[0])}"><ha-icon icon="${x[2] || 'mdi:lightbulb-outline'}"></ha-icon><span><b>${esc(x[1])}</b>${(x[3] || this._pBp(x[0])) ? `<small>${this._pBp(x[0]) ? `<em class="bp">${this._pBp(x[0])}</em>` : ''}${x[3] && this._pBp(x[0]) ? ' · ' : ''}${esc(x[3] || '')}</small>` : ''}</span></button>`).join(''));
    /* szybkie akcje */
    const pur = PC.purifier, purOn = pur && this._s(pur) === 'on', mu = this._mute(), muOn = mu && this._s(mu) === 'on', T = this._mplTargets();
    this._pSet('qa', `<button class="qb gl in${lOn ? ' on' : ''}" style="--i:10;--qc:#ffc24b" data-a="lightsoff"><ha-icon icon="mdi:lightbulb-off-outline"></ha-icon><span><b>Zgaś światła</b><small>${lOn ? lOn + ' włączone' : 'wszystko zgaszone'}</small></span></button>
      ${pur ? `<button class="qb gl in${purOn ? ' on' : ''}" style="--i:11;--qc:#3fe0a5" data-a="purifier"><ha-icon icon="mdi:air-purifier"></ha-icon><span><b>Oczyszczacz</b><small>${purOn ? 'pracuje' : 'wyłączony'}</small></span></button>` : ''}
      ${mu ? `<button class="qb gl in${muOn ? ' on' : ''}" style="--i:12;--qc:#ff7a8a" data-a="mute"><ha-icon icon="${muOn ? 'mdi:microphone-off' : 'mdi:microphone-outline'}"></ha-icon><span><b>Cisza</b><small>asystent ${muOn ? 'wyciszony' : 'słucha'}</small></span></button>` : ''}
      <button class="qb gl in${T.eids.length ? ' on' : ''}" style="--i:13;--qc:${B}" data-a="radio"><ha-icon icon="mdi:radio"></ha-icon><span><b>${T.eids.length ? 'Zatrzymaj radio' : 'Radio'}</b><small>${T.eids.length ? esc(T.title || 'gra') : 'otwórz odtwarzacz'}</small></span></button>`);
    try { this._pBento({iss, alOn, ch, lOn, lAll, rooms, wx, ot, oh, air, LP, hp, hpC}); } catch (e) { /* ekran Kafelki nie moze zablokowac reszty karty */ }
    if (!this._mqMO) { this._mqDirty = true; try { this._mqMO = new MutationObserver(() => { this._mqDirty = true; }); this._mqMO.observe(this.shadowRoot, {childList: true, subtree: true}); } catch (x) { this._mqMO = 1; } }   /* przewijane napisy: sprawdzaj tylko po zmianie zawartosci */
    if (!this._mqT) this._mqT = setInterval(() => { if (this.isConnected && this._mqDirty) { this._mqDirty = false; this._pMarq(); } }, 1500);
    /* orb asystenta + alarm */
    const ast = this._s(this._sat()), orb = this.shadowRoot.getElementById('orb'); ['listening', 'processing', 'responding'].forEach((k) => orb.classList.toggle('st-' + k[0], ast === k));
    const alm = this.shadowRoot.getElementById('alm'); alm.classList.toggle('on', alOn && !this._tb);
    if (alOn) this._pSet('alm', `<ha-icon icon="mdi:alarm-light"></ha-icon><b>ALARM</b><small>${esc(this._alarmSrc())}</small><button data-a="alarmoff">WYŁĄCZ ALARM</button>`);
    this._pRib(!!this._pRibOn); this._pHolo(!!this._pHoloOn);   /* pierscien widma 3D tylko w motywie Hologram (po przebudowie zawartosci pulsu canvas jest dokladany od nowa) */
    if (!this._doneT) this._doneT = setTimeout(() => rt.classList.add('done'), 2600);
    if (this._ovK === 'sheet' && this._shF && !(this._shF === 'evform' || this._shF === 'msg' || this._shF === 'gmsg') && !(this._shF === 'light' && (this._lDrag || (this.shadowRoot.activeElement && this.shadowRoot.activeElement.type === 'range')))) this._pSheet(this._shF);
    if (this._vw) this._pVRender();
  }
  /* ===== uklad "Kafelki" (bento) na tablecie: naglowek, pasek stanow, siatka kart, kolumna "Teraz", dolny pasek nawigacji ===== */
/*<STUDIO>*/
  _pStoFuSig() { return (PC.fuel || []).map(([nm, dd]) => nm + '=' + this._s(dd)).join('|'); }
  _pStoFuNew() {   /* nowe ceny paliw (zmiana wzgledem wczoraj, jeszcze nieobejrzana w zakladce Paliwa) */
    const ch = (PC.fuel || []).some(([nm, dd, jj]) => { const a = this._n(dd), b = this._n(jj); return a !== null && b !== null && Math.abs(a - b) > 0.004; }); if (!ch) return false; let seen = ''; try { seen = localStorage.getItem('sto_fu_seen') || ''; } catch (e) { seen = ''; } return seen !== this._pStoFuSig();
  }
  _pStoTmr() { const q = this.shadowRoot.querySelectorAll('.st-tmr[data-fin]'); if (!q.length) { clearInterval(this._tmrT); this._tmrT = null; return; } q.forEach((el) => { const sec = Math.max(0, Math.round((new Date(el.dataset.fin) - Date.now()) / 1000)), h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s2 = sec % 60; el.textContent = (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(s2).padStart(2, '0'); }); }
  _pStoMq() {   /* teksty za dlugie na kafelek (Media): plynne przewijanie tam i z powrotem */
    if (this.shadowRoot.querySelector('.st-tmr[data-fin]') && !this._tmrT) this._tmrT = setInterval(() => this._pStoTmr(), 1000);
    this.shadowRoot.querySelectorAll('.st-mq').forEach((el) => { const sp = el.firstElementChild; if (!sp) return; const ov = Math.ceil(sp.scrollWidth - el.clientWidth), on = ov > 3;
      if (on === el.classList.contains('run') && (!on || el._ov === ov)) return; el._ov = ov; el.style.setProperty('--mqx', -(ov + 16) + 'px'); el.style.setProperty('--mqd', Math.max(5, (ov + 16) / 22).toFixed(1) + 's'); el.classList.toggle('run', on); }); }
  _pStoFit() {   /* tablet / komputer: gdy kafelki nie mieszcza sie na ekranie, cala strona lekko sie oddala (bez przewijania) */
    const sr = this.shadowRoot, so = sr && sr.querySelector('#bento .so'), rt = sr && sr.getElementById('root'); if (!so) return; this._stoFitW = window.innerWidth + 'x' + window.innerHeight; if (so.classList.contains('so-t')) { so.style.transform = ''; so.style.width = ''; so.style.height = ''; return; }
    so.style.transform = ''; so.style.transformOrigin = ''; so.style.width = ''; so.style.height = ''; if (rt.classList.contains('sto-m')) return;
    const m = so.querySelector('.so-main'), sd = so.querySelector('.so-side'), need = Math.max(m ? m.scrollHeight / Math.max(1, m.clientHeight) : 1, sd ? sd.scrollHeight / Math.max(1, sd.clientHeight) : 1);
    if (need <= 1.01) return; const z = Math.max(.78, Math.floor(100 / need) / 100); so.style.transformOrigin = '0 0'; so.style.transform = 'scale(' + z + ')'; so.style.width = (100 / z) + '%'; so.style.height = (100 / z) + '%';   /* transform zamiast zoom: CSS zoom liczy sie inaczej w nowych WebView (Android 15) i rozciagal strone poza ekran */
  }
  _pStoHouse(X, o, alOn, hot) {
    const st = X.st, R = (X.rooms || []).slice(0, 6), lit = (r) => (r.dev || []).some((x) => /^(light|switch)\./.test(x[0]) && !/hdmi/i.test(x[1] + ' ' + x[0]) && this._s(x[0]) === 'on'), occ = (r) => !!(r.occ && this._s(r.occ) === 'on');
    const lvl = alOn ? 'al' : hot.length ? 'w' : 'ok', heat = (X.heating || 0) > 0, lOn = o.lOn || 0, nOcc = (X.rooms || []).filter(occ).length;
    const W = R.map((r, i) => { const x = 27 + (i % 3) * 17, y = 46 + Math.floor(i / 3) * 15, c = lit(r) ? 'lit' : occ(r) ? 'occ' : ''; return `<rect class="w ${c}" x="${x}" y="${y}" width="12" height="10" rx="2" style="--d:${(i * 0.37).toFixed(2)}s"><title>${esc(r.name)}${lit(r) ? ' · światło' : occ(r) ? ' · ktoś jest' : ''}</title></rect>`; }).join('');
    const svg = `<svg class="so-hs ${lvl}" viewBox="0 0 110 90" aria-hidden="true"><defs><radialGradient id="soaura"><stop offset="0" stop-color="currentColor" stop-opacity=".9"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></radialGradient></defs>
      <ellipse class="au" cx="55" cy="80" rx="48" ry="12" fill="url(#soaura)"/>
      ${heat ? '<g class="sm"><circle cx="76" cy="14" r="3"/><circle cx="76" cy="14" r="3"/><circle cx="76" cy="14" r="3"/></g>' : ''}
      <path class="ln" d="M71 30 V16 H81 V38" /><path class="ln" d="M12 42 L55 9 L98 42" /><path class="ln" d="M20 36 V80 H90 V36" /><path class="ln dr" d="M48 80 V68 a7 7 0 0 1 14 0 V80" />
      ${W}<circle class="dot" cx="55" cy="27" r="3.2"/></svg>`;
    const head = alOn ? 'Alarm' : hot.length ? (hot.length === 1 ? '1 sprawa wymaga uwagi' : hot.length + (hot.length < 5 ? ' sprawy wymagają' : ' spraw wymaga') + ' uwagi') : 'W domu spokojnie';
    const sub = alOn ? esc(this._alarmSrc()) : [lOn ? lOn + (lOn === 1 ? ' światło' : lOn < 5 ? ' światła' : ' świateł') : 'światła zgaszone', nOcc ? 'ruch w ' + nOcc + (nOcc === 1 ? ' pokoju' : ' pokojach') : 'nikogo w pokojach', heat ? 'grzeje' : (X.avgT === null ? '' : X.f1(X.avgT) + '° w środku')].filter(Boolean).join(' · ');
    void head; void sub; return `<button class="so-hb ${lvl}" data-a="status" data-k="" title="${esc(head)}" aria-label="Uwagi i problemy: ${esc(head)}">${svg}${hot.length ? `<i class="so-hbn">${hot.length}</i>` : ''}</button>`;
  }
  _pStoSkNewH() {   /* zakladka Szkola: co dokladnie przybylo od ostatniego obejrzenia (ocena, wiadomosci, uwagi, zmiany w planie, sprawdziany, nieobecnosci) */
    const D = this._stoSkD || {}, st = this._hass.states, J = (x) => { try { const v = typeof x === 'string' ? JSON.parse(x.replace(/'/g, '"')) : x; return Array.isArray(v) ? v : []; } catch (e) { return []; } };
    let out = '';
    (this._skS ? this._skS() : []).forEach((q) => { const d = D[q.k]; if (!d) return; const E = (x) => st[this._skE(q.k, x)], L = [];
      const it = (ic, col, t, sub, tab) => `<button class="so-sn" data-a="skgo" data-k="${esc(q.k)}" data-t="${tab}"><span class="so-ni" style="--cc:${col}"><ha-icon icon="${ic}"></ha-icon></span><span><b>${esc(t)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</span><ha-icon class="so-sgo" icon="mdi:chevron-right"></ha-icon></button>`;   /* klikniecie: widok Szkola, ten uczen, ta zakladka */
      if (d.g) { const g = E('ostatnia_ocena'), a = (g && g.attributes) || {}; L.push(it('mdi:star-circle-outline', '#f0b840', 'Nowa ocena: ' + (g ? g.state : ''), [a.przedmiot, a.kolumna].filter(Boolean).join(' · '), 'oceny')); }
      if (d.u) { const m = E('nieprzeczytane_wiadomosci'), ls = J(m && m.attributes.ostatnie).slice(0, 3).map((x) => typeof x === 'string' ? x : (x.temat || x.tytul || x.subject || x.title || '') + (x.nadawca || x.od ? ' – ' + (x.nadawca || x.od) : '')).filter(Boolean); L.push(it('mdi:email-outline', '#3b8fd4', d.u === 1 ? 'Nowa wiadomość' : d.u + ' nowe wiadomości', ls.join(' · '), 'wiadomosci')); }
      if (d.n) { const u = E('uwagi'), a = (u && u.attributes) || {}; L.push(it('mdi:alert-circle-outline', '#e8604f', d.n === 1 ? 'Nowa uwaga' : d.n + ' nowe uwagi', (a.negatywne ? 'negatywne: ' + a.negatywne : '') + (a.pozytywne && +a.pozytywne ? ' · pozytywne: ' + a.pozytywne : ''), 'frekwencja')); }
      if (d.z) { const z = E('zmiany_w_planie_7_dni'), ls = J(z && z.attributes.zmiany).slice(0, 3).map((x) => typeof x === 'string' ? x : [x.przedmiot || x.lekcja, x.opis || x.zmiana || x.typ, x.data].filter(Boolean).join(' – ')).filter(Boolean); L.push(it('mdi:calendar-alert', '#a06ad8', d.z === 1 ? 'Zmiana w planie' : d.z + ' zmiany w planie', ls.join(' · '), 'plan')); }
      if (d.e) L.push(it('mdi:clipboard-text-outline', '#2f9e7a', d.e === 1 ? 'Nowy sprawdzian' : d.e + ' nowe sprawdziany', 'w najbliższych 7 dniach', 'zadania'));
      if (d.j) L.push(it('mdi:file-document-alert-outline', '#f0a04b', d.j + ' do usprawiedliwienia', 'nieobecności bez usprawiedliwienia', 'frekwencja'));
      if (L.length) out += `<div class="so-sg"><b class="so-sbh">${esc(String(q.nm).split(' ')[0])} · nowe</b>${L.join('')}</div>`; });
    return out || '<div class="so-em">Nic nowego od ostatniego sprawdzenia</div>';
  }
  _pStoPop(h) {   /* menu Wiecej poza #bento - widoczne takze nad otwartym widokiem */
    const rt = this.shadowRoot.getElementById('root'); let el = this.shadowRoot.getElementById('stopop'); if (!el) { el = document.createElement('div'); el.id = 'stopop'; rt.appendChild(el); } if (el._h !== h) { el._h = h; el.innerHTML = h; }
  }
  /* ===== Aurora Studio: silnik kafelkow =====
     zapis: aurora_layout:<sciezka>.studio = {tiles: {id: {t: typ, p: wlasciwosci}}, tablet|desktop: {cols, rows, pos: {id: {x,y,w,h}}}, phone: {cols, pos}};
     wlasciwosci wspolne dla wszystkich urzadzen, polozenie i rozmiar osobno; kafelka bez pozycji na danym urzadzeniu nie widac. */
  _pStoSv() { return !!(this._config && this._config.mode === 'saver'); }   /* karta Studio w trybie wygaszacza (widok /wygaszacz) */
  _pStoKey() { const E = this._stEd; if (E) return E.dev; return this._tb ? (this._pDev() === 'desktop' ? 'desktop' : 'tablet') : 'phone'; }
  _pStoCfg() { if (this._stEd) return this._stEd.root || this._stEd.cfg; const sv = this._pStoSv(), v = this._lyOv && this._lyOv[sv ? 'studioSv' : 'studio']; if (v && v.tiles) return v; if (sv) return this._stDefSv || (this._stDefSv = this._pStoDefSv()); return this._stDefC || (this._stDefC = this._pStoDef()); }
  _pStoDefSv() {   /* domyslny wygaszacz Studio: duzy zegar, pogoda, alarmy; tlo z animacja pogody */
    const tab = {cols: 24, rows: 16, pos: {clock: {x: 1, y: 2, w: 13, h: 7}, weather: {x: 15, y: 3, w: 8, h: 5}, alerts: {x: 1, y: 11, w: 22, h: 3}}};
    return {bg: true, tiles: {clock: {t: 'clock', p: {}}, weather: {t: 'weather', p: {fc: 'h', n: 3, fx: false}}, alerts: {t: 'alerts', p: {}}}, tablet: tab, desktop: JSON.parse(JSON.stringify(tab)), phone: {cols: 4, pos: {clock: {x: 0, y: 0, w: 4, h: 4}, weather: {x: 0, y: 4, w: 4, h: 3}, alerts: {x: 0, y: 7, w: 4, h: 3}}}};
  }
  _pStoDefX() { return this._pStoSv() ? this._pStoDefSv() : this._pStoDef(); }
  _pStoDef() {   /* domyslny uklad = dawny wyglad Studio */
    const T = {}, add = (id, t, p) => { T[id] = {t, p: p || {}}; }, R = this._roomsL();
    add('banner', 'banner'); R.forEach((r) => add('room-' + r.id, 'room', {r: r.id, sty: 'c'}));
    add('vac', 'vac'); add('air', 'air'); add('guard', 'guard'); add('lights', 'lights'); add('cal', 'cal'); add('notes', 'notes');
    const tab = {cols: 48, rows: 32, pos: {banner: {x: 0, y: 0, w: 34, h: 6}, vac: {x: 0, y: 12, w: 12, h: 4}, air: {x: 0, y: 16, w: 12, h: 7}, guard: {x: 0, y: 23, w: 12, h: 9}, lights: {x: 12, y: 12, w: 22, h: 20}, cal: {x: 34, y: 0, w: 14, h: 11}, notes: {x: 34, y: 11, w: 14, h: 21}}};
    const n = R.length, rc = n <= 3 ? Math.max(1, n) : n <= 6 ? 3 : 4, rw = Math.floor(34 / rc), rh = n > rc ? 3 : 6;
    R.forEach((r, i) => { const y = 6 + Math.floor(i / rc) * rh; if (y + rh <= 12) tab.pos['room-' + r.id] = {x: (i % rc) * rw, y, w: i % rc === rc - 1 ? 34 - (i % rc) * rw : rw, h: rh}; });
    const ph = {cols: 4, pos: {banner: {x: 0, y: 0, w: 4, h: 5}, notes: {x: 0, y: 5, w: 4, h: 9}}}; let y = 14;
    R.forEach((r, i) => { ph.pos['room-' + r.id] = {x: (i % 2) * 2, y: y + Math.floor(i / 2) * 2, w: 2, h: 2}; }); y += Math.ceil(n / 2) * 2;
    ph.pos.air = {x: 0, y, w: 4, h: 4}; ph.pos.guard = {x: 0, y: y + 4, w: 4, h: 5};
    return {tiles: T, tablet: tab, desktop: JSON.parse(JSON.stringify(tab)), phone: ph};
  }
  _pArea(e) { try { const H = this._hass, r = (H.entities || {})[e] || {}, aid = r.area_id || (r.device_id && H.devices && H.devices[r.device_id] ? H.devices[r.device_id].area_id : null); return aid && H.areas && H.areas[aid] ? H.areas[aid].name : ''; } catch (x) { return ''; } }   /* obszar encji z rejestru HA */
  _pStoGuards() { return (PC.guard || []).map((g) => ({id: g.id, name: g.name})); }
  _pStoPm(e) { const pm = this._n(e), PL = PC.pmLv || [10, 25, 35, 50]; return pm === null ? ['Brak danych', '#b9b5cf', pm] : pm <= PL[0] ? ['Świetne', '#3fe0a5', pm] : pm <= PL[1] ? ['Dobre', '#7be495', pm] : pm <= PL[2] ? ['Umiarkowane', '#ffc24b', pm] : pm <= PL[3] ? ['Słabe', '#ff9a5c', pm] : ['Złe', '#ff5d73', pm]; }
  _pStoTName(t) { return ({banner: 'Baner', clockhouse: 'Zegar i żywy domek', gauge: 'Wskaźnik', graph: 'Wykres', people: 'Domownicy', alarm: 'Alarm', slider: 'Suwak', todo: 'Lista zadań', timers: 'Minutniki', text: 'Tekst', house: 'Żywy domek', alerts: 'Alarmy', clock: 'Zegar', weather: 'Pogoda', lights: 'Światła', room: 'Pokój', vac: 'Odkurzacz', air: 'Powietrze', guard: 'Aurora Guard', cal: 'Kalendarz', notes: 'Powiadomienia', school: 'Szkoła', fuel: 'Paliwa', energy: 'Energia', covers: 'Zasłony i bramy', thermo: 'Termostat', media: 'Media', camera: 'Kamera', entity: 'Encja'})[t] || t; }
  _pStoGrid(P, X, o, VC, vid) {
    this._stoPXo = [P, X, o]; const C = VC || this._pStoCfg(), dk = this._pStoKey(), L = C[dk] || C.tablet || {pos: {}}, ph = dk === 'phone', E0 = this._stEd, E = E0 && ((vid && E0.vid === vid) || (!vid && !E0.vid)) ? E0 : null, pos = L.pos || {};
    const ids = Object.keys(C.tiles || {}).filter((id) => pos[id]);
    const html = ids.map((id) => { const b = pos[id], T = C.tiles[id], vis = this._pStoVis(T.v); if (!vis && !E) return ''; let h = ''; try { h = this._pStoT(id, T.t, T.p || {}, P, X, o); } catch (e) { h = `<div class="so-k so-em">Błąd kafelka: ${esc(String(e && e.message || e))}</div>`; }
      const S0 = T.s || {}, A0 = T.a || {}, sc = S0.z && S0.z !== 100 ? S0.z / 100 : 0, cls = (S0.bg === 'none' ? ' st-bg0' : S0.bg ? ' st-bgc' : '') + (S0.nb ? ' st-nb' : '') + (S0.ns ? ' st-ns' : '') + (S0.r != null ? ' st-rd' : '') + (sc ? ' st-sc' : '') + (!vis ? ' st-hid' : '');
      const sty = (S0.bg && S0.bg !== 'none' ? `;--tbg:${esc(S0.bg)}` : '') + (S0.r != null ? `;--trad:${+S0.r}px` : '') + (sc ? `;--tz:${sc}` : '');
      return `<div class="st st-${T.t}${E && E.sel === id ? ' sel' : ''}${cls}" data-tid="${id}"${A0.tap && A0.tap.k ? ' data-ta="1"' : ''}${A0.hold && A0.hold.k ? ' data-th="1"' : ''} style="grid-column:${b.x + 1} / span ${b.w};grid-row:${b.y + 1} / span ${b.h}${sty}">${h}${E ? `<div class="st-f" data-tid="${id}"><span>${esc(T.t === 'entity' && T.p && T.p.mode === 'button' ? 'Przycisk' : this._pStoTName(T.t))}${T.t === 'room' ? ' · ' + esc(((this._roomsL().find((r) => r.id === (T.p || {}).r)) || {}).name || '?') : ''}<small>${b.w}×${b.h}</small></span>${['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw'].map((d) => `<i class="st-z h-${d}" data-h="${d}"></i>`).join('')}</div>` : ''}</div>`; }).join('');
    const cols = L.cols || (ph ? 4 : 24), prh = ph ? (L.rh || (cols >= 8 ? 16 : 44)) : 0, rows = ph ? Math.max(cols >= 8 ? 16 : 8, ...ids.map((id) => pos[id].y + pos[id].h)) + (E ? (cols >= 8 ? 8 : 4) : 0) : (L.rows || 16);
    return `<div class="so so-t${ph ? ' m' : ''}${vid ? ' so-tv' : ''}">${P.alB && !vid ? '<div class="st-al">' + P.alB + '</div>' : ''}<div class="st-g${ph ? ' m' : ''}${E ? ' ed' : ''}" style="--c:${cols};--r:${rows}${ph ? ';--rh:' + prh + 'px' : ''}">${E ? '<div class="st-grid"></div>' : ''}${html}</div></div>`;
  }
  _pStoVis(v) {   /* widocznosc kafelka: uzytkownicy + warunek stanu encji */
    if (!v || !this._hass) return true; const u = this._hass.user;
    if (Array.isArray(v.u) && v.u.length && u && v.u.indexOf(u.id) < 0) return false;
    if (v.e) { const st = this._hass.states[v.e]; if (!st) return false; const s0 = st.state, val = v.val == null ? '' : String(v.val), n0 = parseFloat(s0), n1 = parseFloat(val);
      if (v.op === 'ne') return s0 !== val; if (v.op === 'gt') return !isNaN(n0) && n0 > n1; if (v.op === 'lt') return !isNaN(n0) && n0 < n1; return s0 === val; }
    return true; }
  _pStoAct(id, kind, vid) {   /* akcja kafelka (dotkniecie / przytrzymanie) z ukladu; false = domyslne zachowanie */
    const CF = this._pStoCfg(), VV = vid && CF.views && CF.views[vid], T = ((VV || CF).tiles || {})[id], A = T && T.a && T.a[kind]; if (!A || !A.k) return false; if (A.k === 'none') return true;
    const e = A.e || (T.p && (Array.isArray(T.p.e) ? T.p.e[0] : T.p.e)) || '';
    if (A.k === 'toggle' && e) { const dom = e.split('.')[0]; if (['script', 'scene'].includes(dom)) this._call(dom, 'turn_on', {entity_id: e}); else if (['button', 'input_button'].includes(dom)) this._call(dom, 'press', {entity_id: e}); else this._call('homeassistant', 'toggle', {entity_id: e}); return true; }
    if (A.k === 'more' && e) { this._pMI(e); return true; }
    if (A.k === 'view' && A.view) { this._pGo(A.view); return true; }
    if (A.k === 'svc' && A.svc && A.svc.indexOf('.') > 0) { let d = {}; try { d = A.data ? JSON.parse(A.data) : {}; } catch (x) { d = {}; } if (A.e && !d.entity_id) d.entity_id = A.e; const q = A.svc.split('.'); this._call(q[0], q[1], d); this._pToast('Wykonano: ' + A.svc); return true; }
    return false; }
  _pStoViews() { const E = this._stEd, V = (E && E.root ? E.root : this._pStoCfg()).views || {}; return Object.keys(V).map((k) => ({id: k, name: V[k].name || 'Widok', icon: V[k].icon || 'mdi:view-dashboard-outline', room: V[k].room || ''})); }
  _vw_studiov(a) {   /* wlasny widok Studio z kafelkow */
    const E = this._stEd, V = E && E.vid === a ? E.cfg : ((this._pStoCfg().views || {})[a]); if (!V) return '<div class="vc gl"><div class="empty">Ten widok nie istnieje</div></div>';
    if (!this._stoPXo) return '<div class="empty">Wczytuję…</div>'; const [P, X, o] = this._stoPXo; return this._pStoGrid(P, X, o, V, a); }
  _pStoRoomVid(rid) { return 'r' + String(rid || '').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 10); }
  _pStoRoomView(rid) {   /* domyslny widok pokoju z kafelkow: pokoj, wykres temperatury, swiatla, termostat, zaslony, media */
    const r = this._roomsL().find((x) => x.id === rid); if (!r) return null; const st = this._hass.states, dev = (r.dev || []).map((x) => x[0]).filter((e) => st[e]);
    const lights = dev.filter((e) => /^light\./.test(e) && !/browser_mod|hdmi/i.test(e)), sw = dev.filter((e) => /^switch\./.test(e) && !/browser_mod|hdmi/i.test(e)), clim = dev.concat(r.clim ? [r.clim] : []).find((e) => /^climate\./.test(e) && st[e]), cov = dev.filter((e) => /^cover\./.test(e)), mp = (r.mp || []).concat(dev.filter((e) => /^media_player\./.test(e))).find((e) => st[e] && !/browser_mod/i.test(e));
    const T = {}, tab = {cols: 48, rows: 32, pos: {}}, ph = {cols: 4, pos: {}}; let py = 0; const add = (id, t, p, tb, pw, phh) => { T[id] = {t, p}; tab.pos[id] = tb; ph.pos[id] = {x: 0, y: py, w: pw || 4, h: phh}; py += phh; };
    add('room-1', 'room', {r: rid, sty: 'c'}, {x: 0, y: 0, w: 16, h: 5}, 4, 2);
    if (r.t && st[r.t]) add('graph-1', 'graph', {e: r.t}, {x: 16, y: 0, w: 16, h: 5}, 4, 4);
    if (r.h && st[r.h]) add('graph-2', 'graph', {e: r.h, col: '#3fb8e0'}, {x: 32, y: 0, w: 16, h: 5}, 4, 4);
    if (lights.length || sw.length) add('lights-1', 'lights', {e: lights.concat(sw)}, {x: 0, y: 5, w: 24, h: 14}, 4, 6);
    let rx = 24, ry = 5; if (clim) { add('thermo-1', 'thermo', {e: clim}, {x: rx, y: ry, w: 12, h: 8}, 4, 3); rx = 36; }
    if (cov.length) { add('covers-1', 'covers', {e: cov}, {x: rx, y: ry, w: 48 - rx, h: 8}, 4, 4); }
    if (mp) add('media-1', 'media', {e: mp}, {x: 24, y: 13, w: 24, h: 6}, 4, 3);
    return {name: r.name, icon: r.icon || 'mdi:sofa-outline', room: rid, tiles: T, tablet: tab, desktop: JSON.parse(JSON.stringify(tab)), phone: ph};
  }
  _stEdCopyLayout(from) {   /* kopiowanie ukladu z innego urzadzenia (tablet <-> komputer skalowanie, telefon - ulozenie po kolei) */
    const E = this._stEd; if (!E || from === E.dev || !E.cfg[from] || !E.cfg[from].pos) return; this._stEdSnap(); const S = E.cfg[from], ph = E.dev === 'phone', sph = from === 'phone', cur = E.cfg[E.dev] || {};
    const T = ph ? {cols: 8, rh: 16, pos: {}} : {cols: cur.cols || 48, rows: cur.rows || 32, pos: {}}, maxR = ph ? 0 : T.rows, ids = Object.keys(S.pos).sort((a, b) => S.pos[a].y - S.pos[b].y || S.pos[a].x - S.pos[b].x);
    const place = (id, w, h) => { for (let hh = h; hh >= 1; hh--) for (let y = 0; y + hh <= (ph ? 400 : maxR); y++) for (let x = 0; x + w <= T.cols; x++) if (this._stEdFits(T, id, x, y, w, hh, maxR)) { T.pos[id] = {x, y, w, h: hh}; return; } };
    if (!ph && !sph) { const kx = T.cols / (S.cols || 24), ky = T.rows / (S.rows || 16); ids.forEach((id) => { const b = S.pos[id], q = {x: Math.round(b.x * kx), y: Math.round(b.y * ky), w: Math.max(1, Math.round(b.w * kx)), h: Math.max(1, Math.round(b.h * ky))}; if (this._stEdFits(T, id, q.x, q.y, q.w, q.h, maxR)) T.pos[id] = q; else place(id, Math.min(q.w, T.cols), q.h); }); }
    else if (ph) ids.forEach((id) => { const b = S.pos[id]; place(id, b.w >= (S.cols || 48) * .4 ? 8 : 4, Math.max(4, Math.round(b.h * 1.1))); });
    else ids.forEach((id) => { const sc = S.cols || 4, srh = S.rh || (sc >= 8 ? 16 : 44), b = S.pos[id]; place(id, Math.round(T.cols * (b.w >= sc ? .5 : .25)), Math.max(2, Math.round(b.h * (srh + 12) / 32))); });
    E.cfg[E.dev] = T; E.sel = null; this._stEdRe(); this._pToast('Skopiowano układ z: ' + ({tablet: 'tablet', desktop: 'komputer', phone: 'telefon'})[from]); }
  _pStoViewList() { return Object.keys(PULSE_VIEWS).filter((k) => !['skform', 'pokoj', 'studiov'].includes(k)).map((k) => [k, PULSE_VIEWS[k][0]]).concat(this._pStoViews().map((v) => ['sv:' + v.id, v.name + ' (Studio)'])); }
  _stEdSet(id, key, val) { const E = this._stEd; if (!E || !E.cfg.tiles[id]) return; this._stEdSnap(); const T = E.cfg.tiles[id]; if (val === undefined || val === null || (typeof val === 'object' && !Array.isArray(val) && !Object.keys(val).length)) delete T[key]; else T[key] = val; this._stEdRe(); }
  _stEdType(id, t) { const E = this._stEd; if (!E || !E.cfg.tiles[id]) return; this._stEdSnap(); const T = E.cfg.tiles[id]; T.t = t; T.p = T.p && T.p.n ? {n: T.p.n} : {}; if (t === 'btn') { T.t = 'entity'; T.p.mode = 'button'; } this._stEdRe(); }
  _stEdDup(id) { const E = this._stEd; if (!E || !E.cfg.tiles[id]) return; const T = E.cfg.tiles[id], b = E.cfg[E.dev].pos[id], nid = this._stEdAdd(T.t, JSON.parse(JSON.stringify(T.p || {}))); if (!nid) return;
    ['s', 'a', 'v'].forEach((k) => { if (T[k]) E.cfg.tiles[nid][k] = JSON.parse(JSON.stringify(T[k])); }); const L = E.cfg[E.dev], nb = L.pos[nid]; if (b && this._stEdFits(L, nid, nb.x, nb.y, b.w, b.h, E.dev === 'phone' ? 0 : (L.rows || 16))) { nb.w = b.w; nb.h = b.h; } this._stEdRe(); }
  _stEdCopyTo(id, dev) { const E = this._stEd; if (!E || !E.cfg.tiles[id] || dev === E.dev) return; if (!E.cfg[dev]) E.cfg[dev] = dev === 'phone' ? {cols: 4, pos: {}} : {cols: 48, rows: 32, pos: {}}; if (E.cfg[dev].pos[id]) { this._pToast('Ten kafelek już jest na tym urządzeniu'); return; }
    const cur = E.dev; E.dev = dev; const before = E.hist.length; this._stEdPlace(id); E.dev = cur; E.sel = id; this._stEdRe(); if (E.cfg[dev].pos[id]) this._pToast('Skopiowano na: ' + ({tablet: 'tablet', desktop: 'komputer', phone: 'telefon'})[dev]); void before; }
  _pStoT(id, t, p, P, X, o) {   /* jeden kafelek */
    const st = X.st, f1 = X.f1, nm = (x, d) => `<div class="st-hd"><b>${esc(p.n || x)}</b>${d || ''}</div>`;
    if (t === 'house') return `<div class="so-k st-dk st-house">${P.hsH}</div>`;
    const em2 = (x) => `<div class="so-k so-em">${x}</div>`;
    if (t === 'gauge') { const e = p.e, o2 = e && st[e]; if (!o2) return em2('Wybierz czujnik w Managerze'); const v = parseFloat(o2.state), mn = p.min != null && p.min !== '' ? +p.min : 0, mx = p.max != null && p.max !== '' ? +p.max : 100, u = p.u != null ? p.u : (o2.attributes.unit_of_measurement || ''), fr = isNaN(v) ? 0 : Math.max(0, Math.min(1, (v - mn) / ((mx - mn) || 1)));
      const col = p.c != null && p.c !== '' && v >= +p.c ? '#ff5d73' : p.w != null && p.w !== '' && v >= +p.w ? '#ffc24b' : 'var(--s-grn2)', C = Math.PI * 40, vs = isNaN(v) ? esc(o2.state) : (Math.abs(v) >= 100 ? Math.round(v) : (Math.round(v * 10) / 10)).toString().replace('.', ',');
      return `<div class="so-k st-ga" data-a="stomi" data-e="${esc(e)}">${nm(o2.attributes.friendly_name || e)}<svg viewBox="0 0 100 62" class="st-gas"><path d="M10 55 A40 40 0 0 1 90 55" fill="none" stroke="var(--s-soft)" stroke-width="9" stroke-linecap="round"/><path d="M10 55 A40 40 0 0 1 90 55" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${(C * fr).toFixed(1)} ${C.toFixed(1)}"/><text x="50" y="47" text-anchor="middle" class="st-gav">${vs}</text><text x="50" y="60" text-anchor="middle" class="st-gau">${esc(u)}</text></svg></div>`; }
    if (t === 'graph') { const e = p.e, o2 = e && st[e]; if (!o2) return em2('Wybierz czujnik w Managerze'); const u = o2.attributes.unit_of_measurement || '', v = parseFloat(o2.state);
      return `<div class="so-k st-gr" data-a="stomi" data-e="${esc(e)}">${nm(o2.attributes.friendly_name || e, `<em class="st-grv">${isNaN(v) ? esc(o2.state) : String(Math.round(v * 10) / 10).replace('.', ',')}${esc(u ? ' ' + u : '')}</em>`)}<div class="st-grb">${this._pSpark(this._pHistPts(e), p.col || '#6ea8ff', 1, u ? ' ' + u : '')}</div></div>`; }
    if (t === 'people') { const L0 = (Array.isArray(p.e) && p.e.length ? p.e : Object.keys(st).filter((x) => x.startsWith('person.'))).filter((x) => st[x]);
      return `<div class="so-k st-pp">${nm('Domownicy', `<span class="so-cnt">${L0.filter((x) => st[x].state === 'home').length} / ${L0.length}</span>`)}<div class="st-ppl">${L0.map((e) => { const o2 = st[e], a = o2.attributes || {}, home = o2.state === 'home', pic = a.entity_picture ? (this._hass.hassUrl ? this._hass.hassUrl(a.entity_picture) : a.entity_picture) : '';
        return `<button class="st-pi${home ? ' on' : ''}" data-a="stomi" data-e="${esc(e)}">${pic ? `<span class="st-pa" style="background-image:url('${esc(pic)}')"></span>` : `<span class="st-pa e">${esc(String(a.friendly_name || '?').charAt(0))}</span>`}<b>${esc((p.nm && p.nm[e]) || a.friendly_name || e)}</b><small>${home ? 'w domu' : o2.state === 'not_home' ? 'poza domem' : esc(o2.state)}</small></button>`; }).join('') || '<div class="so-em">Brak osób</div>'}</div></div>`; }
    if (t === 'alarm') { const e = p.e || Object.keys(st).find((x) => x.startsWith('alarm_control_panel.')), o2 = e && st[e]; if (!o2) return em2('Wybierz centralę alarmu w Managerze');
      const S1 = {disarmed: ['rozbrojony', '#3fe0a5', 'mdi:shield-off-outline'], armed_home: ['uzbrojony · dom', '#ffc24b', 'mdi:shield-home'], armed_away: ['uzbrojony · wyjście', '#ff9a5c', 'mdi:shield-lock'], armed_night: ['uzbrojony · noc', '#a78bfa', 'mdi:shield-moon'], armed_vacation: ['uzbrojony · urlop', '#ff9a5c', 'mdi:shield-airplane'], arming: ['uzbrajanie…', '#ffc24b', 'mdi:shield-sync'], pending: ['odliczanie…', '#ffc24b', 'mdi:shield-sync'], triggered: ['ALARM!', '#ff5d73', 'mdi:alarm-light']}[o2.state] || [o2.state, 'var(--s-mut)', 'mdi:shield-outline'];
      const needC = !!o2.attributes.code_format, code = ((this._stAlC = this._stAlC || {})[id]) || '';
      return `<div class="so-k st-al2${o2.state === 'triggered' ? ' trg' : ''}">${nm(o2.attributes.friendly_name || 'Alarm', `<span class="st-als" style="color:${S1[1]}"><ha-icon icon="${S1[2]}"></ha-icon>${esc(S1[0])}</span>`)}
        ${needC ? `<div class="st-alc"><span class="st-ald">${code ? '•'.repeat(code.length) : 'kod'}</span><div class="st-alk">${'123456789'.split('').concat(['⌫', '0', '✓']).map((d) => `<button data-a="stoalk" data-id="${id}" data-d="${d}">${d}</button>`).join('')}</div></div>` : ''}
        <div class="st-alb"><button data-a="stoal" data-id="${id}" data-e="${esc(e)}" data-s="alarm_disarm"${o2.state === 'disarmed' ? ' class="on"' : ''}>Rozbrój</button><button data-a="stoal" data-id="${id}" data-e="${esc(e)}" data-s="alarm_arm_home"${o2.state === 'armed_home' ? ' class="on"' : ''}>Dom</button><button data-a="stoal" data-id="${id}" data-e="${esc(e)}" data-s="alarm_arm_away"${o2.state === 'armed_away' ? ' class="on"' : ''}>Wyjście</button></div></div>`; }
    if (t === 'slider') { const e = p.e, o2 = e && st[e]; if (!o2) return em2('Wybierz encję w Managerze'); const dom = e.split('.')[0], a = o2.attributes || {}; let v = 0, mn = 0, mx = 100, stp = 1, u = '%';
      if (dom === 'light') v = o2.state === 'on' ? Math.round((a.brightness || 0) / 2.55) : 0; else if (dom === 'cover') v = a.current_position || 0; else if (dom === 'media_player') v = Math.round((a.volume_level || 0) * 100); else if (dom === 'fan') v = a.percentage || 0;
      else { v = parseFloat(o2.state) || 0; mn = a.min != null ? +a.min : 0; mx = a.max != null ? +a.max : 100; stp = a.step || 1; u = a.unit_of_measurement || ''; }
      return `<div class="so-k st-sl">${nm(a.friendly_name || e, `<em class="st-slv">${String(v).replace('.', ',')}${esc(u)}</em>`)}<input type="range" min="${mn}" max="${mx}" step="${stp}" value="${v}" data-stsl="${esc(e)}" style="--sp:${((v - mn) / ((mx - mn) || 1) * 100).toFixed(1)}%"></div>`; }
    if (t === 'todo') { const e = p.e || (Object.keys(st).find((x) => x.startsWith('todo.'))), o2 = e && st[e]; if (!o2) return em2('Wybierz listę w Managerze'); this._pTdLoad(e); const c0 = ((this._tdC || {})[e] || {}).items || [], open = c0.filter((x) => x.status !== 'completed'), lim = +p.lim || 8;
      return `<div class="so-k st-td">${nm(o2.attributes.friendly_name || 'Lista', `<span class="so-cnt">${open.length}</span>`)}<div class="st-tdl">${open.slice(0, lim).map((x) => `<button class="st-tdi" data-a="stotd" data-e="${esc(e)}" data-u="${esc(x.uid || '')}" data-s="${esc(x.summary || '')}"><i></i><span>${esc(x.summary || '')}</span></button>`).join('') || '<div class="so-em">Wszystko zrobione ✨</div>'}${open.length > lim ? `<small class="so-mut">i jeszcze ${open.length - lim}…</small>` : ''}</div></div>`; }
    if (t === 'timers') { const L0 = (Array.isArray(p.e) && p.e.length ? p.e : Object.keys(st).filter((x) => x.startsWith('timer.'))).filter((x) => st[x]), dur = (x) => { const q = String(x || '0:00:00').split(':').map(Number); return (q[0] || 0) * 3600 + (q[1] || 0) * 60 + (q[2] || 0); }, fmt = (sec) => { sec = Math.max(0, Math.round(sec)); const h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s2 = sec % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(s2).padStart(2, '0'); };
      return `<div class="so-k st-tm2">${nm('Minutniki')}<div class="st-tml">${L0.map((e) => { const o2 = st[e], a = o2.attributes || {}, act = o2.state === 'active', pau = o2.state === 'paused', rem = act && a.finishes_at ? (new Date(a.finishes_at) - Date.now()) / 1000 : pau ? dur(a.remaining) : dur(a.duration);
        return `<div class="st-tmi${act ? ' on' : ''}"><span><b>${esc((p.nm && p.nm[e]) || a.friendly_name || e)}</b><em class="st-tmr"${act && a.finishes_at ? ` data-fin="${esc(a.finishes_at)}"` : ''}>${fmt(rem)}</em></span><button data-a="stotm" data-e="${esc(e)}" data-s="${act ? 'pause' : 'start'}" aria-label="${act ? 'Pauza' : 'Start'}"><ha-icon icon="${act ? 'mdi:pause' : 'mdi:play'}"></ha-icon></button>${act || pau ? `<button data-a="stotm" data-e="${esc(e)}" data-s="cancel" aria-label="Anuluj"><ha-icon icon="mdi:stop"></ha-icon></button>` : ''}</div>`; }).join('') || '<div class="so-em">Brak minutników (timer.*)</div>'}</div></div>`; }
    if (t === 'text') { const tx = String(p.txt || 'Wpisz tekst w Managerze'), rs = (x) => esc(x).replace(/\[\[([a-z_]+\.[a-z0-9_]+)\]\]/g, (m0, e) => { const o2 = st[e]; if (!o2) return '—'; let v = o2.state; try { if (this._hass.formatEntityState) v = this._hass.formatEntityState(o2); } catch (x2) { /* ignore */ } return esc(v); }).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
      return `<div class="so-k st-tx">${tx.split('\n').map((ln) => /^#\s/.test(ln) ? `<h3>${rs(ln.slice(2))}</h3>` : /^##\s/.test(ln) ? `<h4>${rs(ln.slice(3))}</h4>` : ln.trim() ? `<p>${rs(ln)}</p>` : '').join('')}</div>`; }
    if (t === 'vac') { let h0 = (p.e ? P.mkVac(p.e) : P.pul) || '<div class="so-k so-em">Brak odkurzacza</div>'; if (p.n) h0 = h0.replace(/(<span class="so-vt"><b>)[^<]*/, '$1' + esc(p.n)); return h0; }
    if (t === 'air') return p.pm || p.pu ? P.mkAir(p.pm, p.pu) : P.airC; if (t === 'guard') return (p.kids && p.kids.length ? P.mkGd(p.kids) : P.gdC) || '<div class="so-k so-em">Brak Aurora Guard</div>';
    if (t === 'cal') return `<div class="so-k st-cal${p.plain ? ' pl' : ''}">${(p.cals && p.cals.length) || p.nd === false ? P.mkWeek(p.cals, p.nd === false) : P.week}</div>`; if (t === 'notes') { const nt = (p.tabs && p.tabs.length) || p.n || p.mq ? P.mkNotes(p.tabs, p.n, p.mq) : P.notes; if (p.mq) this._pMqStart(); return this._pStoKey() === 'phone' && p.ev !== false ? P.mkPane(nt, P.week) : nt; }
    if (t === 'alerts') { const L = (o.ch || []).filter((c) => c.sev >= 1); if (!L.length) return `<div class="so-k st-alr st-alr0"><ha-icon icon="mdi:check-circle-outline"></ha-icon><span>${esc(p.n || 'Brak alarmów i ostrzeżeń')}</span></div>`;
      const it = L.map((c) => `<div class="so-n${c.sev >= 2 ? ' w2' : ' w'}"><span class="so-ni" style="--cc:${c.col || '#f0a04b'}"><ha-icon icon="${c.ic || 'mdi:alert-circle-outline'}"></ha-icon></span><span><b>${esc(c.t)}</b><small>${esc(c.sub || '')}</small></span></div>`).join('');
      return `<div class="so-k st-alr"><div class="st-alt${L.length > 2 ? ' mq' : ''}" style="--mqd:${Math.max(14, L.length * 6)}s">${it}${L.length > 2 ? it : ''}</div></div>`; }
    if (t === 'school') return P.sk || '<div class="so-k so-em">Brak danych szkoły</div>';
    if (t === 'fuel') return `<div class="so-k st-fu">${nm('Paliwa')}<div class="so-fu">${(PC.fuel || []).map(([n0, dd, jj]) => { const pd = this._n(dd), pj = this._n(jj); if (pd === null) return ''; const df = pj === null ? 0 : pd - pj; return `<div class="so-fr"><span class="so-ni" style="--cc:#3b8fd4"><ha-icon icon="mdi:gas-station"></ha-icon></span><span><b>${esc(n0)}</b><small>${df > 0.004 ? 'drożej o ' + df.toFixed(2).replace('.', ',') + ' zł' : df < -0.004 ? 'taniej o ' + Math.abs(df).toFixed(2).replace('.', ',') + ' zł' : 'bez zmian'}</small></span><em class="${df > 0.004 ? 'up' : df < -0.004 ? 'dn' : ''}">${pd.toFixed(2).replace('.', ',')} zł</em></div>`; }).join('') || '<div class="so-em">Brak danych o cenach</div>'}</div></div>`;
    if (t === 'energy') { const E0 = PC.energy || {}, fw = X.fw, R0 = [['mdi:white-balance-sunny', 'Produkcja PV', E0.solar, '#f0b840'], ['mdi:home-lightning-bolt-outline', 'Zużycie domu', E0.home, '#3b8fd4'], ['mdi:transmission-tower', 'Sieć', E0.grid, '#a06ad8'], ['mdi:battery-charging-medium', 'Bateria', E0.battery, '#2fbf7e']].filter((x) => x[2] && this._pW(x[2]) !== null);
      return `<div class="so-k st-en" data-a="go" data-go="energia">${nm('Energia')}<div class="st-enl">${R0.map((x) => `<div><span class="so-ni" style="--cc:${x[3]}"><ha-icon icon="${x[0]}"></ha-icon></span><span>${x[1]}</span><b>${fw(this._pW(x[2]))}</b></div>`).join('') || '<div class="so-em">Brak czujników energii w konfiguracji</div>'}</div></div>`; }
    if (t === 'covers') { const cv = (Array.isArray(p.e) && p.e.length ? p.e : (this._pCovers ? this._pCovers().map((c) => c.e) : [])).filter((e) => st[e]);
      return `<div class="so-k st-cv">${nm('Zasłony i bramy')}<div class="st-cvl">${cv.map((e) => { const o2 = st[e], cl = o2.state === 'closed', pos = o2.attributes.current_position; return `<div class="st-cvr"><ha-icon icon="${(p.ic && typeof p.ic === 'object' && p.ic[e]) ? p.ic[e] : /garage/.test(e) ? (cl ? 'mdi:garage' : 'mdi:garage-open') : /gate|brama/.test(e) ? (cl ? 'mdi:gate' : 'mdi:gate-open') : (cl ? 'mdi:curtains-closed' : 'mdi:curtains')}"></ha-icon><span><b>${esc((p.nm && p.nm[e]) || o2.attributes.friendly_name || e)}</b><small>${cl ? 'zamknięte' : o2.state === 'opening' ? 'otwiera…' : o2.state === 'closing' ? 'zamyka…' : 'otwarte'}${pos != null && !cl ? ' · ' + pos + '%' : ''}</small></span><button data-a="cvr" data-s="open_cover" data-e="${esc(e)}" aria-label="Otwórz"><ha-icon icon="mdi:arrow-up"></ha-icon></button><button data-a="cvr" data-s="stop_cover" data-e="${esc(e)}" aria-label="Stop"><ha-icon icon="mdi:stop"></ha-icon></button><button data-a="cvr" data-s="close_cover" data-e="${esc(e)}" aria-label="Zamknij"><ha-icon icon="mdi:arrow-down"></ha-icon></button></div>`; }).join('') || '<div class="so-em">Wybierz zasłony w Managerze</div>'}</div></div>`; }
    if (t === 'thermo') { const e = p.e || (this._pClimates ? this._pClimates()[0] : ''), o2 = e && st[e]; if (!o2) return '<div class="so-k so-em">Wybierz termostat w Managerze</div>'; const a = o2.attributes || {}, cur = a.current_temperature, tg = a.temperature, act = a.hvac_action;
      return `<div class="so-k st-th${act === 'heating' ? ' heat' : ''}">${nm(a.friendly_name || 'Termostat', `<small class="st-ths">${esc(act === 'heating' ? 'grzeje' : act === 'cooling' ? 'chłodzi' : act === 'idle' ? 'czeka' : o2.state)}</small>`)}<div class="st-thv"><button data-a="stoct" data-e="${esc(e)}" data-d="-0.5" aria-label="Mniej">−</button><span><b>${tg != null ? f1(+tg) + '°' : '—'}</b><small>teraz ${cur != null ? f1(+cur) + '°' : '—'}</small></span><button data-a="stoct" data-e="${esc(e)}" data-d="0.5" aria-label="Więcej">+</button></div></div>`; }
    if (t === 'media') { let e = p.e || '', ML = [];
      if (p.auto) {   /* aktualnie grajacy odtwarzacz; kilka grajacych - przelaczanie przeciagnieciem w lewo / prawo */
        const C = (Array.isArray(p.es) && p.es.length ? p.es : Object.keys(st).filter((x) => /^media_player\./.test(x) && !/browser_mod/i.test(x))).filter((x) => st[x]); ML = C.filter((x) => st[x].state === 'playing');
        if (!ML.length && p.idle === 'pick') return `<div class="so-k st-md st-md0" data-a="stompick" data-l="${esc(C.join(','))}"><span class="st-mdi e"><ha-icon icon="mdi:music-note-off-outline"></ha-icon></span><div class="st-mdt"><b>Nic nie gra</b><small>Dotknij, aby wybrać urządzenie</small></div></div>`;   /* nic nie gra: napis, wybor urzadzenia w oknie */
        this._mdSel = this._mdSel || {}; let cur = this._mdSel[id]; if (ML.indexOf(cur) < 0) cur = ML[0] || (st[e] ? e : C.find((x) => st[x].state === 'paused') || C[0] || ''); this._mdSel[id] = cur; e = cur; this._pMdSwInit(); }
      const o2 = e && st[e]; if (!o2) return `<div class="so-k so-em">${p.auto ? 'Nic teraz nie gra' : 'Wybierz odtwarzacz w Managerze'}</div>`; const a = o2.attributes || {}, pl = o2.state === 'playing', off = ['off', 'unavailable', 'unknown', 'standby'].includes(o2.state), pic = a.entity_picture ? (this._hass.hassUrl ? this._hass.hassUrl(a.entity_picture) : a.entity_picture) : '';
      const an = this._mdAn && this._mdAn.id === id && Date.now() - this._mdAn.t < 600 ? ' sl-' + this._mdAn.d : '', dots = ML.length > 1 ? `<span class="st-mdd">${ML.map((x) => `<i class="${x === e ? 'on' : ''}"></i>`).join('')}</span>` : '';
      return `<div class="so-k st-md${ML.length > 1 ? ' sw' : ''}${an}" data-a="stomi" data-e="${esc(e)}"${ML.length > 1 ? ` data-mdt="${esc(id)}" data-mdl="${esc(ML.join(','))}"` : ''}>${dots}${pic && !off ? `<span class="st-mdi" style="background-image:url('${esc(pic)}')"></span>` : `<span class="st-mdi e"><ha-icon icon="${esc(a.icon || 'mdi:speaker')}"></ha-icon></span>`}<div class="st-mdt"><small class="st-mq"><span>${esc(p.n || a.friendly_name || e)}</span></small><b class="st-mq"><span>${esc(off ? 'wyłączony' : (a.media_title || a.app_name || o2.state))}</span></b><small class="st-mq"><span>${esc(off ? '' : (a.media_artist || a.media_album_name || ''))}</span></small><div class="st-mdc"><button data-a="stomp" data-s="media_previous_track" data-e="${esc(e)}" aria-label="Poprzedni"><ha-icon icon="mdi:skip-previous"></ha-icon></button><button class="pp" data-a="mpp" data-e="${esc(e)}" aria-label="Odtwarzaj / pauza"><ha-icon icon="${pl ? 'mdi:pause' : 'mdi:play'}"></ha-icon></button><button data-a="stomp" data-s="media_next_track" data-e="${esc(e)}" aria-label="Następny"><ha-icon icon="mdi:skip-next"></ha-icon></button></div></div></div>`; }
    if (t === 'camera') { const e = p.e || '', o2 = e && st[e]; if (!o2) return '<div class="so-k so-em">Wybierz kamerę w Managerze</div>'; const pic = o2.attributes.entity_picture ? (this._hass.hassUrl ? this._hass.hassUrl(o2.attributes.entity_picture) : o2.attributes.entity_picture) : '';
      return `<div class="so-k st-cam" data-a="stomi" data-e="${esc(e)}">${pic ? `<img data-src="${esc(pic)}" src="${esc(pic)}" alt="">` : '<div class="so-em">Brak obrazu</div>'}<span class="st-camn">${esc(p.n || o2.attributes.friendly_name || e)}</span></div>`; }
    if (t === 'entity') { const e = p.e || '', o2 = e && st[e]; if (!o2) return '<div class="so-k so-em">Wybierz encję w Managerze</div>'; const a = o2.attributes || {}, dom = e.split('.')[0], on = ['on', 'open', 'playing', 'home', 'unlocked'].includes(o2.state), btn = p.mode === 'button' || (!p.mode && ['light', 'switch', 'fan', 'input_boolean', 'script', 'scene', 'button', 'lock', 'cover'].includes(dom));
      let val = o2.state; try { if (this._hass.formatEntityState) val = this._hass.formatEntityState(o2); } catch (x) { /* ignore */ }
      return `<div class="so-k st-en1${on ? ' on' : ''}" data-a="${btn ? 'stotog' : 'stomi'}" data-e="${esc(e)}"><span class="so-ni${on && (dom === 'light' || dom === 'switch') ? ' lit' : ''}" style="--cc:${on ? (dom === 'light' && Array.isArray(a.rgb_color) && a.rgb_color.length === 3 && Math.min(...a.rgb_color) < 235 ? 'rgb(' + a.rgb_color.join(',') + ')' : dom === 'light' || dom === 'switch' ? '#ffbf3c' : 'var(--s-or)') : 'var(--s-grn2)'}"><ha-icon icon="${esc((typeof p.ic === 'string' && p.ic) || a.icon || (dom === 'sensor' ? 'mdi:gauge' : dom === 'binary_sensor' ? 'mdi:checkbox-blank-circle-outline' : 'mdi:toggle-switch-outline'))}"></ha-icon></span><span class="st-e1t"><small>${esc(p.n || a.friendly_name || e)}</small><b>${esc(val)}</b></span></div>`; }
    if (t === 'clock') { const wx = p.wx ? this._pStoWx(p, X, o, true) : '';
      return `<div class="so-k st-dk st-clk${p.wx ? ' wx' : ''}"><div class="st-cc">${p.hello === false ? '' : `<small class="st-hl">${esc(P.hello)}</small>`}<b class="st-tm"${p.sec ? ' data-s="1"' : ''}>--:--</b>${p.date === false ? '' : '<small class="st-dt"></small>'}</div>${wx}</div>`; }
    if (t === 'weather') return `<div class="so-k st-dk st-wx">${this._pStoWx(p, X, o, false)}</div>`;
    if (t === 'lights') {
      const LP = o.LP || this._pLP || [], ents = Array.isArray(p.e) && p.e.length ? p.e : LP.map((x) => x[0]), on = ents.filter((e) => this._s(e) === 'on');
      const it = ents.filter((e) => st[e]).map((e) => { const lx = LP.find((x) => x[0] === e), a = st[e].attributes || {}, isOn = this._s(e) === 'on', bp = this._pBp(e); return `<button class="so-sw${isOn ? ' on' : ''}" data-a="tg" data-e="${esc(e)}"><ha-icon icon="${(p.ic && typeof p.ic === 'object' && p.ic[e]) || (lx && lx[2]) || a.icon || (/^switch\./.test(e) ? 'mdi:power-socket-eu' : 'mdi:lightbulb-outline')}"></ha-icon><span><b>${esc((p.nm && p.nm[e]) || (lx && lx[1]) || a.friendly_name || e)}</b><small>${bp ? bp + ' · ' : ''}${esc((lx && lx[3]) || this._pArea(e))}</small></span><i class="so-tg"></i></button>`; }).join('');
      return `<div class="so-k so-lt st-lt">${nm('Światła', `<span class="so-cnt">${on.length} / ${ents.length}</span>${p.off !== false && on.length ? `<button class="so-off" data-a="stoloff" data-e="${esc(on.join(','))}"><ha-icon icon="mdi:lightbulb-off-outline"></ha-icon>Zgaś</button>` : ''}`)}<div class="so-lg">${it || '<div class="so-em">Wybierz światła w Managerze</div>'}</div></div>`;
    }
    if (t === 'banner') return P.mkBan(p);
    if (t === 'clockhouse') return P.mkBan({bh: true, bc: true, bw: false, bt: false}).replace('class="so-k so-ban"', 'class="so-k so-ban so-ch"');   /* zegar z zywym domkiem */
    if (t === 'room') {
      const r = this._roomsL().find((x) => x.id === p.r); if (!r) return '<div class="so-k so-em">Wybierz pokój w Managerze</div>';
      if (p.sty === 'c' || p.sty === 'm') { const rx = (X.rooms || []).find((x) => x.id === p.r); if (rx) return P.mkRoomC(rx, p.sty === 'm'); }
      const S = Array.isArray(p.show) ? p.show : ['t', 'h', 'lux', 'occ', 'light', 'art'], sh = (x) => S.indexOf(x) >= 0, pal = this._pal(r.c), t0 = r.t ? this._n(r.t) : null, h0 = r.h ? this._n(r.h) : null, lx = r.lux ? this._n(r.lux) : null, occ = r.occ && this._s(r.occ) === 'on';
      const LL = (r.dev || []).filter((x) => /^(light|switch)\./.test(x[0]) && !/hdmi/i.test(x[1] + ' ' + x[0]) && st[x[0]]), lo = LL.filter((x) => this._s(x[0]) === 'on').length;
      const cl = (r.dev || []).map((x) => x[0]).concat(r.clim ? [r.clim] : []).find((e) => /^climate\./.test(e) && st[e]), cs = cl && st[cl], tg = cs && cs.attributes.temperature;
      const mp = (r.mp || []).filter((e) => st[e]), mpl = mp.find((e) => st[e].state === 'playing') || mp.find((e) => !['off', 'unavailable', 'unknown', 'standby'].includes(st[e].state));
      const cv = (r.dev || []).map((x) => x[0]).filter((e) => /^cover\./.test(e) && st[e]);
      const big = sh('t') && t0 !== null ? `${f1(t0)}°` : sh('lux') && lx !== null ? Math.round(lx) + ' lx' : '';
      const ex = [];
      if (sh('light') && LL.length) ex.push(`<div class="st-rl">${LL.slice(0, 6).map((x) => `<button class="st-rb${this._s(x[0]) === 'on' ? ' on' : ''}" data-a="tg" data-e="${esc(x[0])}" title="${esc(x[1])}"><ha-icon icon="${x[2] || 'mdi:lightbulb-outline'}"></ha-icon></button>`).join('')}</div>`);
      if (sh('clim') && cs) ex.push(`<div class="st-rc"><ha-icon icon="mdi:thermostat"></ha-icon><span>${tg != null ? f1(+tg) + '°' : esc(cs.state)}</span><button data-a="stoct" data-e="${esc(cl)}" data-d="-0.5">−</button><button data-a="stoct" data-e="${esc(cl)}" data-d="0.5">+</button></div>`);
      if (sh('media') && mpl) { const a = st[mpl].attributes || {}, pl = st[mpl].state === 'playing'; ex.push(`<div class="st-rm"><ha-icon icon="${pl ? 'mdi:music-note' : 'mdi:pause'}"></ha-icon><span>${esc(a.media_title || a.app_name || a.friendly_name || '')}</span><button data-a="mpp" data-e="${esc(mpl)}"><ha-icon icon="${pl ? 'mdi:pause' : 'mdi:play'}"></ha-icon></button></div>`); }
      if (sh('cover') && cv.length) ex.push(`<div class="st-rv">${cv.slice(0, 3).map((e) => { const cl2 = st[e].state === 'closed'; return `<button data-a="cvr" data-s="${cl2 ? 'open_cover' : 'close_cover'}" data-e="${esc(e)}"><ha-icon icon="${cl2 ? 'mdi:curtains-closed' : 'mdi:curtains'}"></ha-icon></button>`; }).join('')}</div>`);
      return `<div class="so-k st-room" data-a="room" data-r="${esc(r.id)}" style="--rc:${pal[1]}">${sh('art') ? `<span class="st-ra">${roomArt(r)}</span>` : ''}<div class="st-rh"><b>${esc(p.n || r.name)}</b>${sh('occ') && r.occ ? `<small><i class="${occ ? 'on' : ''}"></i>${occ ? 'ktoś jest' : 'pusto'}</small>` : ''}${sh('light') && lo ? `<em class="so-lo"><ha-icon icon="mdi:lightbulb-on"></ha-icon>${lo}</em>` : ''}</div><div class="st-rt">${big ? `<b>${big}</b>` : ''}${sh('h') && h0 !== null ? `<small>${Math.round(h0)}%</small>` : ''}</div>${ex.join('')}</div>`;
    }
    return `<div class="so-k so-em">${esc(this._pStoTName(t))}</div>`;
  }
  _pStoWx(p, X, o, mini) {   /* zawartosc pogody (kafelek Pogoda albo zegar z pogoda) */
    const st = X.st, f1 = X.f1, we = p.we || p.e || PC.out.weather, ws = st[we], dflt = we === PC.out.weather, c = ws ? ws.state : '', W = WX[c] || ['mdi:weather-cloudy', c];
    const tE = p.te || (dflt ? PC.out.t : ''), hE = p.he || (dflt ? PC.out.h : ''), temp = tE ? this._n(tE) : (ws && ws.attributes.temperature != null ? +ws.attributes.temperature : null), hum = hE ? this._n(hE) : (ws && ws.attributes.humidity != null ? +ws.attributes.humidity : null);
    const fc = !mini && dflt && p.fc ? (((this._fc || {})[p.fc === 'd' ? 'd' : 'h']) || []).filter((x) => p.fc === 'd' || new Date(x.datetime).getTime() >= Date.now() - 1800000).slice(p.fc === 'd' ? 0 : 1, (p.fc === 'd' ? 0 : 1) + (p.n || 4)) : [];
    const fcH = fc.length ? `<span class="st-fc">${fc.map((x) => { const tt = new Date(x.datetime), cc = WX[x.condition] || ['mdi:weather-cloudy', '']; return `<i><small>${p.fc === 'd' ? DAYS[tt.getDay()].slice(0, 3) : String(tt.getHours()).padStart(2, '0') + ':00'}</small><ha-icon icon="${cc[0]}"></ha-icon><em>${Math.round(+x.temperature)}°</em></i>`; }).join('')}</span>` : '';
    return `${!mini && p.fx !== false && dflt ? `<div class="wfx">${this._pWfx || ''}</div>` : ''}<button class="st-wb" data-a="go" data-go="pogoda"><ha-icon class="st-wi" icon="${W[0]}"></ha-icon><span class="st-wv"><b>${temp === null ? '—' : f1(temp) + '°'}</b>${p.desc === false && p.hum === false ? '' : `<small>${p.desc === false ? '' : esc(W[1] || '')}${p.hum === false || hum === null ? '' : (p.desc === false ? '' : ' · ') + Math.round(hum) + '%'}</small>`}</span></button>${fcH}`;
  }
  /* ===== edytor ukladu Studio (sterowany z Aurora Managera) ===== */
  _stEdOpen(dev, vid, init) {
    if (!this._hass || !(this._hass.user || {}).is_admin) { this._pToast('Układ może zmieniać tylko administrator'); return; }
    dev = dev || (this._tb ? (this._pDev() === 'desktop' ? 'desktop' : 'tablet') : 'phone'); const cur = JSON.parse(JSON.stringify(this._pStoCfg())), D = this._pStoDefX();
    if (!cur[dev]) cur[dev] = JSON.parse(JSON.stringify(dev === 'phone' ? D.phone : (cur.tablet || D.tablet)));
    let ed = cur; if (vid) { cur.views = cur.views || {}; if (!cur.views[vid] && init) cur.views[vid] = JSON.parse(JSON.stringify(init)); if (!cur.views[vid]) cur.views[vid] = {name: 'Nowy widok', icon: 'mdi:view-dashboard-outline', tiles: {}, tablet: {cols: 48, rows: 32, pos: {}}, desktop: {cols: 48, rows: 32, pos: {}}, phone: {cols: 4, pos: {}}}; ed = cur.views[vid]; if (!ed[dev]) ed[dev] = dev === 'phone' ? {cols: 4, pos: {}} : {cols: 48, rows: 32, pos: {}}; }
    if (!this._stWinPD) {   /* klikniecia przechwycone przez elementy HA nad karta (np. ukryty pasek boczny w podgladzie Managera) - przekaz do ramki kafelka pod kursorem */
      this._stWinPD = (ev) => { if (!this._stEd || !this.isConnected) return; const path = ev.composedPath ? ev.composedPath() : []; if (path.indexOf(this) >= 0) return;
        const inR = (el) => { const b = el.getBoundingClientRect(); return ev.clientX >= b.left && ev.clientX <= b.right && ev.clientY >= b.top && ev.clientY <= b.bottom; };
        const fr = [...this.shadowRoot.querySelectorAll('.st-f')].reverse().find(inR); if (!fr) return; ev.preventDefault(); ev.stopPropagation(); const hz = [...fr.querySelectorAll('.st-z')].find(inR);
        this._stEdDown({target: hz || fr, clientX: ev.clientX, clientY: ev.clientY, pointerId: ev.pointerId, preventDefault() {}, stopPropagation() {}}); };
      window.addEventListener('pointerdown', this._stWinPD, true); }
    const upPh = (C0) => { const L0 = C0 && C0.phone; if (!L0 || (L0.cols || 4) !== 4 || L0.rh) return; const P0 = {}; Object.keys(L0.pos || {}).forEach((k) => { const b = L0.pos[k]; P0[k] = {x: b.x * 2, y: b.y * 2, w: b.w * 2, h: b.h * 2}; }); C0.phone = {cols: 8, rh: 16, pos: P0}; };   /* gestsza siatka telefonu */
    upPh(cur); Object.keys(cur.views || {}).forEach((k) => upPh(cur.views[k]));
    this._stEd = {dev, cfg: ed, root: cur, vid: vid || null, hist: [], sel: null}; this._stEd.orig = vid ? '' : JSON.stringify(cur); this.shadowRoot.getElementById('root').classList.add('sted'); this._stEdRe();
  }
  _stEdSnap() { const E = this._stEd; E.hist.push(JSON.stringify(E.cfg)); if (E.hist.length > 60) E.hist.shift(); }
  _stEdRe() { const E = this._stEd; if (E && E.vid) { E.root.views[E.vid] = E.cfg; } this._pg.bento = null; this._stEdNR = true; try { this._pRender(); } finally { this._stEdNR = false; } if (E && E.vid && this._vw && this._vw.k === 'studiov') { this._pTitle('studiov', E.vid); this._pVRender(true); } this._stEdBar(); }
  _stEdView(patch) { const E = this._stEd; if (!E || !E.vid) return; this._stEdSnap(); Object.assign(E.cfg, patch); this._stEdRe(); try { this._pRender(); } catch (e) { /* ignore */ } }
  _stEdViewDel() { const E = this._stEd; if (!E || !E.vid) return; delete E.root.views[E.vid]; const v = Object.assign({}, this._lyOv || {}, {v: 2}); v.studio = E.root; this._hass.callWS({type: 'frontend/set_system_data', key: this._pLyKey(), value: v}).then(() => { this._lyOv = v; this._stEd = null; this.shadowRoot.getElementById('root').classList.remove('sted'); if (this._vw) this._pCloseV(); this._stEdBar(); this._pg.bento = null; this._pRender(); this._pToast('Widok usunięty'); }); }
  _stEdBar() {
    const E = this._stEd, sr = this.shadowRoot; let bar = sr.getElementById('edbar'); if (!E) { if (bar) bar.remove(); if (this._edExt && typeof this._edOnDraw === 'function') this._edOnDraw(); return; }
    if (this._edExt) { if (bar) bar.remove(); if (typeof this._edOnDraw === 'function') this._edOnDraw(); return; }   /* Manager: Cofnij / Domyslny / Anuluj / Zapisz w panelu po prawej */
    if (!bar) { bar = document.createElement('div'); bar.id = 'edbar'; sr.getElementById('root').appendChild(bar); bar.onclick = (ev) => { const b = ev.target.closest('[data-ed]'); if (b && !b.disabled) this._stEdAct(b.dataset.ed); }; }
    const dirty = JSON.stringify(E.cfg) !== E.orig; bar.innerHTML = `<div class="edt"><ha-icon icon="mdi:view-dashboard-edit-outline"></ha-icon><b>Studio · ${({tablet: 'tablet', desktop: 'komputer', phone: 'telefon'})[E.dev]}</b><small>przeciągnij kafelek, rozmiar narożnikiem</small></div><div class="edb"><button data-ed="undo"${E.hist.length ? '' : ' disabled'}><ha-icon icon="mdi:undo"></ha-icon>Cofnij</button><button data-ed="def"><ha-icon icon="mdi:backup-restore"></ha-icon>Domyślny</button><button data-ed="cancel">Anuluj</button><button class="pri" data-ed="save"${dirty ? '' : ' disabled'}>Zapisz</button></div>`;
    if (typeof this._edOnDraw === 'function') this._edOnDraw();
  }
  _stEdDirty() { const E = this._stEd; return !!E && (E.vid ? (E.root.views[E.vid] = E.cfg, true) : JSON.stringify(E.cfg) !== E.orig); }
  _stEdAct(a) {
    const E = this._stEd; if (!E) return;
    if (a === 'cancel') { this._stEd = null; this.shadowRoot.getElementById('root').classList.remove('sted'); this._stEdBar(); this._pg.bento = null; this._pRender(); if (this._vw && this._vw.k === 'studiov') this._pVRender(true); return; }
    if (a === 'undo') { const h = E.hist.pop(); if (h) E.cfg = JSON.parse(h); this._stEdRe(); return; }
    if (a === 'def') { this._stEdSnap(); if (E.vid) { E.cfg = Object.assign({}, E.cfg, {tiles: {}, tablet: {cols: 48, rows: 32, pos: {}}, desktop: {cols: 48, rows: 32, pos: {}}, phone: {cols: 4, pos: {}}}); E.sel = null; this._stEdRe(); return; } E.cfg = this._pStoDefX(); this._stDefC = null; this._stDefSv = null; E.sel = null; this._stEdRe(); return; }
    if (a === 'save') { const v = Object.assign({}, this._lyOv || {}, {v: 2}); if (E.vid) E.root.views[E.vid] = E.cfg; v[this._pStoSv() ? 'studioSv' : 'studio'] = E.vid ? E.root : E.cfg;
      this._hass.callWS({type: 'frontend/set_system_data', key: this._pLyKey(), value: v}).then(() => { this._lyOv = v; this._stEdAct('cancel'); this._pToast('Układ Studio zapisany – widać go na wszystkich ekranach'); }).catch((e) => this._pToast('Nie udało się zapisać: ' + ((e && e.message) || e))); }
  }
  _stEdBg(on) { const E = this._stEd; if (!E) return; this._stEdSnap(); E.cfg.bg = !!on; this._stEdRe(); }   /* wygaszacz: animacja pogody w tle */
  _stEdSel(id) { const E = this._stEd; if (!E) return; E.sel = id || null; this._stEdRe(); }
  _stEdProp(id, patch) { const E = this._stEd; if (!E || !E.cfg.tiles[id]) return; this._stEdSnap(); const p = Object.assign({}, E.cfg.tiles[id].p || {}, patch); Object.keys(p).forEach((k) => { if (p[k] === undefined || p[k] === null) delete p[k]; }); E.cfg.tiles[id].p = p; this._stEdRe(); }
  _stEdFits(L, id, x, y, w, h, maxR) { if (x < 0 || y < 0 || x + w > (L.cols || 24) || (maxR && y + h > maxR)) return false; return !Object.keys(L.pos).some((j) => { if (j === id) return false; const b = L.pos[j]; return x < b.x + b.w && b.x < x + w && y < b.y + b.h && b.y < y + h; }); }
  _stEdAdd(t, props) {
    const E = this._stEd; if (!E) return null; const L = E.cfg[E.dev], ph = E.dev === 'phone', maxR = ph ? 0 : (L.rows || 16), sz = ph ? {w: t === 'clock' || t === 'house' ? 2 : 4, h: 3} : ({banner: [18, 3], clockhouse: [10, 4], gauge: [4, 4], graph: [8, 4], people: [6, 3], alarm: [5, 5], slider: [5, 2], todo: [6, 6], timers: [5, 3], text: [6, 3], house: [3, 3], alerts: [12, 3], clock: [5, 3], weather: [8, 3], lights: [8, 6], room: [6, 2], vac: [5, 2], air: [5, 3], guard: [5, 4], cal: [6, 6], notes: [6, 8], school: [6, 5], fuel: [5, 4], energy: [5, 4], covers: [6, 4], thermo: [4, 3], media: [7, 3], camera: [6, 4], entity: [3, 2]})[t] || [4, 3];
    const W = ph ? Math.round(sz.w * (L.cols || 4) / 4) : Math.max(1, Math.round(sz[0] * (L.cols || 24) / 24)), H = ph ? Math.round(sz.h * 56 / ((L.rh || ((L.cols || 4) >= 8 ? 16 : 44)) + 12)) : Math.max(1, Math.round(sz[1] * (L.rows || 16) / 16)); let n = 1; while (E.cfg.tiles[t + '-' + n]) n++; const id = t + '-' + n; let spot = null;
    for (let hh = H; hh >= 1 && !spot; hh--) for (let ww = W; ww >= 1 && !spot; ww--) for (let y = 0; y + hh <= (ph ? 200 : maxR) && !spot; y++) for (let x = 0; x + ww <= (L.cols || 24) && !spot; x++) if (this._stEdFits(L, id, x, y, ww, hh, maxR)) spot = {x, y, w: ww, h: hh};
    if (!spot) { this._pToast('Brak miejsca – zmniejsz inne kafelki'); return null; }
    this._stEdSnap(); E.cfg.tiles[id] = {t, p: props || {}}; ['tablet', 'desktop', 'phone'].forEach((d) => { if (d !== E.dev && E.cfg[d] && E.cfg[d].pos) { /* na innych urzadzeniach kafelek pojawi sie po ulozeniu */ } }); L.pos[id] = spot; E.sel = id; this._stEdRe(); return id;
  }
  _stEdDel(id) { const E = this._stEd; if (!E) return; this._stEdSnap(); delete E.cfg[E.dev].pos[id]; if (!['tablet', 'desktop', 'phone'].some((d) => E.cfg[d] && E.cfg[d].pos && E.cfg[d].pos[id])) delete E.cfg.tiles[id]; if (E.sel === id) E.sel = null; this._stEdRe(); }
  _stEdPlace(id) {   /* kafelek istniejacy na innym urzadzeniu - wstaw na to */
    const E = this._stEd; if (!E || !E.cfg.tiles[id]) return; const t = E.cfg.tiles[id].t, tmp = this._stEdAdd(t, E.cfg.tiles[id].p); if (!tmp) return; E.cfg[E.dev].pos[id] = E.cfg[E.dev].pos[tmp]; delete E.cfg[E.dev].pos[tmp]; delete E.cfg.tiles[tmp]; E.hist.pop(); E.sel = id; this._stEdRe();
  }
  _stEdDown(ev) {
    const f = ev.target.closest('.st-f'); if (!f) return; ev.preventDefault(); ev.stopPropagation(); const E = this._stEd, id = f.dataset.tid, L = E.cfg[E.dev], g = this.shadowRoot.querySelector('.st-g'), r = g.getBoundingClientRect(), cs = getComputedStyle(g), gap = parseFloat(cs.columnGap) || 12;
    const ph = E.dev === 'phone', cw = (r.width + gap) / (L.cols || 24), rh = ph ? (L.rh || ((L.cols || 4) >= 8 ? 16 : 44)) + gap : (r.height + gap) / (L.rows || 16), b0 = Object.assign({}, L.pos[id]), hz = ev.target.closest('.st-z'), rz = !!hz, hd = (hz && hz.dataset.h) || 'se', x0 = ev.clientX, y0 = ev.clientY, tile = f.parentElement; let moved = false;
    try { f.setPointerCapture(ev.pointerId); } catch (e) { /* ignore */ }
    if (!rz) {   /* przesuwanie: kafelek jedzie za palcem nad innymi; po puszczeniu - wolne miejsce, zamiana z kafelkiem pod spodem albo najblizsze wolne */
      const cols = L.cols || 24, mr = ph ? 0 : (L.rows || 16), ov = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
      const inside = (q) => q.x >= 0 && q.y >= 0 && q.x + q.w <= cols && (!mr || q.y + q.h <= mr), freeEx = (q, ex) => inside(q) && !Object.keys(L.pos).some((j) => ex.indexOf(j) < 0 && ov(q, L.pos[j]));
      const clamp = (q) => ({x: Math.max(0, Math.min(cols - q.w, q.x)), y: Math.max(0, mr ? Math.min(mr - q.h, q.y) : q.y), w: q.w, h: q.h});
      const resolve = (q) => { if (freeEx(q, [id])) return {self: q};
        const over = Object.keys(L.pos).filter((j) => j !== id && ov(q, L.pos[j]));
        if (over.length === 1) { const o = L.pos[over[0]], op = clamp({x: b0.x, y: b0.y, w: o.w, h: o.h}); if (freeEx(q, [id, over[0]]) && freeEx(op, [id, over[0]]) && !ov(op, q)) return {self: q, other: [over[0], op]}; }
        if (ph) {   /* telefon: wstawienie - inne kafelki zjezdzaja w dol, luki sie domykaja */
          const P = {}; P[id] = q; const rest = Object.keys(L.pos).filter((j) => j !== id).sort((a, b) => L.pos[a].y - L.pos[b].y || L.pos[a].x - L.pos[b].x);
          const hit = (c, j) => Object.keys(P).some((k) => k !== j && ov(c, P[k]));
          rest.forEach((j) => { const c = Object.assign({}, L.pos[j]); while (hit(c, j)) c.y++; P[j] = c; });
          rest.forEach((j) => { const c = P[j]; while (c.y > 0) { const u = Object.assign({}, c, {y: c.y - 1}); if (hit(u, j)) break; c.y--; } });
          return {self: q, all: P}; }
        for (let d = 1; d <= 48; d++) { let best = null; for (let yy = -d; yy <= d; yy++) for (let xx = -d; xx <= d; xx++) { if (Math.max(Math.abs(xx), Math.abs(yy)) !== d) continue; const c2 = {x: q.x + xx, y: q.y + yy, w: q.w, h: q.h}; if (freeEx(c2, [id])) { const dist = xx * xx + yy * yy; if (!best || dist < best[0]) best = [dist, c2]; } } if (best) return {self: best[1]}; }
        return null; };
      const gh = document.createElement('div'); gh.className = 'st-gh'; g.appendChild(gh); let tgt = Object.assign({}, b0), far = false, lastE = null;
      const scE = (() => { let e = g.parentElement; while (e && e !== this.shadowRoot) { const cs = getComputedStyle(e); if (/auto|scroll/.test(cs.overflowY) && e.scrollHeight > e.clientHeight + 2) return e; e = e.parentElement; } return null; })(), sc0 = scE ? scE.scrollTop : 0;   /* przewijany obszar (telefon) */
      const asT = setInterval(() => { if (!scE || !lastE) return; const R0 = scE.getBoundingClientRect(), y = lastE.clientY; let d = 0; if (y < R0.top + 70) d = -Math.ceil((R0.top + 70 - y) / 5); else if (y > R0.bottom - 70) d = Math.ceil((y - R0.bottom + 70) / 5); if (d) { const before = scE.scrollTop; scE.scrollTop += d; if (scE.scrollTop !== before) mvm(lastE); } }, 30);
      const place = (q) => { gh.style.gridColumn = (q.x + 1) + ' / span ' + q.w; gh.style.gridRow = (q.y + 1) + ' / span ' + q.h; }; place(tgt); tile.classList.add('st-drag');
      const mvm = (e) => { lastE = {clientX: e.clientX, clientY: e.clientY}; const dsc = scE ? scE.scrollTop - sc0 : 0, dxp = e.clientX - x0, dyp = e.clientY - y0 + dsc; if (Math.abs(dxp) > Math.max(8, cw * .45) || Math.abs(dyp) > Math.max(8, rh * .45)) far = true;   /* drobne drgniecie myszy = klikniecie (zaznaczenie) */ tile.style.transform = `translate(${dxp}px, ${dyp}px)`;
        tgt = clamp({x: b0.x + Math.round(dxp / cw), y: b0.y + Math.round(dyp / rh), w: b0.w, h: b0.h}); const rs = resolve(tgt); place(rs ? rs.self : tgt); gh.classList.toggle('no', !rs); gh.classList.toggle('sw', !!(rs && rs.other)); };
      const upm = () => { clearInterval(asT); f.removeEventListener('pointermove', mvm); f.removeEventListener('pointerup', upm); f.removeEventListener('pointercancel', upm); tile.style.transform = ''; tile.classList.remove('st-drag'); gh.remove();
        if (!far) { this._stEdSel(id); return; } const rs = resolve(tgt); if (!rs) { this._pToast('Brak miejsca – zmniejsz albo przesuń inne kafelki'); this._stEdRe(); return; }
        if (rs.self.x === b0.x && rs.self.y === b0.y && !rs.other && !rs.all) { this._stEdSel(id); return; } this._stEdSnap(); if (rs.all) Object.keys(rs.all).forEach((j) => { L.pos[j] = rs.all[j]; }); L.pos[id] = rs.self; if (rs.other) L.pos[rs.other[0]] = rs.other[1]; E.sel = id; this._stEdRe(); };
      f.addEventListener('pointermove', mvm); f.addEventListener('pointerup', upm); f.addEventListener('pointercancel', upm); return;
    }
    let blocked = false; const mv = (e) => { const dx = Math.round((e.clientX - x0) / cw), dy = Math.round((e.clientY - y0) / rh); let n; const b = L.pos[id];
      if (rz) { n = {x: b0.x, y: b0.y, w: b0.w, h: b0.h};   /* uchwyty: krawedzie i rogi */
        if (hd.indexOf('e') >= 0) n.w = Math.max(1, b0.w + dx); if (hd.indexOf('w') >= 0) { const d = Math.min(dx, b0.w - 1); n.x = b0.x + d; n.w = b0.w - d; }
        if (hd.indexOf('s') >= 0) n.h = Math.max(1, b0.h + dy); if (hd.indexOf('n') >= 0) { const d = Math.min(dy, b0.h - 1); n.y = b0.y + d; n.h = b0.h - d; }
      } else n = {x: b0.x + dx, y: b0.y + dy, w: b0.w, h: b0.h};
      const mr = ph ? 0 : (L.rows || 16), fit = (q) => this._stEdFits(L, id, q.x, q.y, q.w, q.h, mr);
      if (!fit(n)) { const alt = rz ? [{x: n.x, y: b.y, w: n.w, h: b.h}, {x: b.x, y: n.y, w: b.w, h: n.h}] : [{x: n.x, y: b.y, w: n.w, h: n.h}, {x: b.x, y: n.y, w: n.w, h: n.h}]; const ok = alt.find(fit); f.classList.add('no'); blocked = true; if (ok) n = ok; else return; } else f.classList.remove('no');
      if (n.x !== b.x || n.y !== b.y || n.w !== b.w || n.h !== b.h) { if (!moved) { L.pos[id] = b0; this._stEdSnap(); moved = true; } L.pos[id] = n; tile.style.gridColumn = (n.x + 1) + ' / span ' + n.w; tile.style.gridRow = (n.y + 1) + ' / span ' + n.h; const sm = f.querySelector('small'); if (sm) sm.textContent = n.w + '×' + n.h; } };
    const up = () => { f.removeEventListener('pointermove', mv); f.removeEventListener('pointerup', up); f.removeEventListener('pointercancel', up); f.classList.remove('no'); if (blocked) this._pToast('Brak miejsca – kafelek nachodzi na inne. Najpierw zmniejsz albo przesuń sąsiednie kafelki.'); if (moved) this._stEdRe(); else this._stEdSel(id); };
    f.addEventListener('pointermove', mv); f.addEventListener('pointerup', up); f.addEventListener('pointercancel', up);
  }
  _pStoNav() {   /* kolejnosc i ukrycie ikon z ukladu Studio (Manager); Dom, Wiecej i Ustawienia zawsze widoczne */
    const ph = !this._tb, def = this._pStoNavDef(ph); let D = null; try { D = ((this._pStoSv() ? null : this._pStoCfg()) || {}).dock; } catch (e) { D = null; } D = D && D[ph ? 'ph' : 'tb']; if (!D) return def;
    const keep = ['home', 'more', 'ustawienia'], hid = (D.hide || []).filter((x) => keep.indexOf(x) < 0), ord = (D.order || []).filter((x, i, a) => def.indexOf(x) >= 0 && a.indexOf(x) === i);
    return ord.concat(def.filter((x) => ord.indexOf(x) < 0)).filter((x) => hid.indexOf(x) < 0); }
  _pMdSwInit() {   /* kafelek Media: przeciagniecie w lewo / prawo = nastepny / poprzedni grajacy odtwarzacz */
    if (this._mdSwI) return; this._mdSwI = 1; const R = this.shadowRoot; let st0 = null;
    R.addEventListener('pointerdown', (e) => { if (this._stEd) return; const el = e.target.closest && e.target.closest('.st-md[data-mdl]'); st0 = el ? {el, x: e.clientX, y: e.clientY} : null; }, true);
    R.addEventListener('pointerup', (e) => { const s0 = st0; st0 = null; if (!s0 || this._stEd) return; const dx = e.clientX - s0.x, dy = e.clientY - s0.y; if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.3) return;
      const L = (s0.el.dataset.mdl || '').split(',').filter(Boolean), id = s0.el.dataset.mdt; if (L.length < 2) return; const i = Math.max(0, L.indexOf(this._mdSel[id])), n = (i + (dx < 0 ? 1 : -1) + L.length) % L.length;
      this._mdSel[id] = L[n]; this._mdSw = Date.now(); this._mdAn = {id, d: dx < 0 ? 'l' : 'r', t: Date.now()}; if (this._pg) this._pg.bento = null; this._pRender(); }, true);
    R.addEventListener('click', (e) => { if (this._mdSw && Date.now() - this._mdSw < 450 && e.target.closest && e.target.closest('.st-md')) { e.stopPropagation(); e.preventDefault(); } }, true); }
  _pMqStart() {   /* kafelek Powiadomienia: automatyczne przewijanie listy animacja CSS (karta graficzna, bez pracy JS w tle); pauza po dotknieciu i pod myszka */
    if (this._nlT) return;
    if (!this._nlPD) { this._nlPD = (e) => { const pth = e.composedPath ? e.composedPath() : []; const el = pth.find((x) => x && x.classList && x.classList.contains('so-nl')); if (!el) return; el.classList.add('hold'); clearTimeout(el._nlH); el._nlH = setTimeout(() => el.classList.remove('hold'), 8000); }; this.shadowRoot.addEventListener('pointerdown', this._nlPD, true); }
    const chk = () => { if (!this.isConnected) { clearInterval(this._nlT); this._nlT = null; return; } this.shadowRoot.querySelectorAll('.so-nl.mq:not([data-nl])').forEach((el) => { if (!el.clientHeight) return; el.dataset.nl = '1'; const d = el.scrollHeight - el.clientHeight; if (d <= 2) return;
      const mv = d / 15, T = Math.max(8, mv * 2 / .76 + 0); el.style.setProperty('--nld', d + 'px'); el.style.setProperty('--nlt', T.toFixed(1) + 's'); el.classList.add('run'); }); };
    this._nlT = setInterval(chk, 2000); setTimeout(chk, 300); }
  _pStoNavLit(id) {   /* ikona paska/docka swieci, gdy w tym widoku jest wlaczone swiatlo z kafelkow */
    try { if (!this._pStudio() || this._pStoSv()) return false; const LP = (this._pLP || []).map((x) => x[0]), isL = (e) => /^(light|switch)\./.test(e) && !/browser_mod/i.test(e), lit = (L) => L.some((e) => isL(e) && this._s(e) === 'on');
      if (id === 'lights') return lit(LP.length ? LP : Object.keys(this._hass.states).filter((e) => /^light\./.test(e)));
      const C = this._lyOv && this._lyOv.studio; if (!C || !C.tiles) return false; let V = null; if (id === 'home') V = C; else if (/^sv:/.test(id)) V = (C.views || {})[id.slice(3)]; if (!V || !V.tiles) return false;
      const dev = this._tb ? (this._pDev() === 'desktop' ? 'desktop' : 'tablet') : 'phone', pos = (V[dev] && V[dev].pos) || null, E = [];
      Object.keys(V.tiles).forEach((k) => { if (pos && !pos[k]) return; const T = V.tiles[k] || {}, P = T.p || {}; if (T.t === 'lights') (Array.isArray(P.e) && P.e.length ? P.e : LP).forEach((e) => E.push(e)); else if (T.t === 'entity' && P.e) E.push(P.e); });
      return lit(E); } catch (x) { return false; } }
  _pStoNavInfo(id) { if (/^sv:/.test(id)) { const v = (this._pStoViews ? this._pStoViews() : []).find((x) => 'sv:' + x.id === id); return v ? [v.name, v.icon] : ['Widok', 'mdi:view-dashboard-outline']; } const C = {home: ['Dom', 'mdi:home-outline'], lights: ['Światła', 'mdi:lightbulb-group-outline'], events: ['Kalendarz', 'mdi:calendar-month-outline'], more: ['Więcej', 'mdi:dots-grid']}; return C[id] || (PULSE_VIEWS[id] ? [PULSE_VIEWS[id][0], PULSE_VIEWS[id][1]] : [id, 'mdi:circle-outline']); }
  _stEdDock(k, order, hide) { const E = this._stEd; if (!E) return; this._stEdSnap(); E.cfg.dock = Object.assign({}, E.cfg.dock || {}, {[k]: {order: order.slice(), hide: hide.slice()}}); this._stEdRe(); }
  _pStoNavDef(ph) {   /* Aurora Studio: boczny pasek = ekran glowny + wszystkie widoki z menu Wiecej (bez Swiatel - sa na ekranie glownym) */
    const L = ['home', 'szkola', 'pogoda', 'events', 'klimat', 'powietrze', 'baterie', 'multimedia'];
    if (this._radioAvail()) L.push('radio'); L.push('tv'); if (this._pTdLists().length) L.push('zadania'); if (PC.guard && PC.guard.length) L.push('guard');
    if (this._pClimates().length) L.push('ogrzewanie'); if (this._pEnOn()) L.push('energia'); if (this._pVacs().length) L.push('odkurzacz'); if (this._pCovers().length) L.push('bramy');
    (this._pStoViews ? this._pStoViews() : []).filter((v) => !v.room).forEach((v) => L.push('sv:' + v.id)); L.push('more', 'ustawienia');
    if (ph === undefined ? !this._tb : ph) { const nv = this._pNav(), dk = (nv.dock || ['lights', 'events']).slice(0, 3).map((x) => x === 'kalendarz' ? 'events' : x); if (dk.indexOf('lights') < 0) dk.unshift('lights'); const ex = ['szkola'].concat(PC.guard && PC.guard.length ? ['guard'] : [], this._radioAvail() ? ['radio'] : []).filter((x) => dk.indexOf(x) < 0); return ['home'].concat(dk.slice(0, 3), ex, ['more']); }   /* telefon: ikony jak w doku Pulse */
    return L;
  }
  _pStoBdLoad() {   /* urodziny wpisane w ustawieniach Studio (wspolne dla wszystkich ekranow: frontend system_data 'aurora_bday') */
    if (this._bdSub || !this._hass || !this._hass.connection) return; this._bdSub = 1;
    try { this._hass.connection.subscribeMessage((m) => { this._bdays = (m && Array.isArray(m.value)) ? m.value : []; if (this._pg) { this._pg.bento = null; this._pRender(); } if (this._vw && this._vw.k === 'ustawienia') this._pVRender(true); }, {type: 'frontend/subscribe_system_data', key: 'aurora_bday'}).catch(() => { this._bdSub = 0; }); } catch (e) { this._bdSub = 0; }
  }
  _pStoBdSave(list) { return this._hass.callWS({type: 'frontend/set_system_data', key: 'aurora_bday', value: list}).then(() => { this._bdays = list; this._pToast('Zapisano urodziny'); }).catch((e) => this._pToast('Nie udało się zapisać: ' + ((e && e.message) || e))); }
  _pStoSettings(OUT) {   /* Ustawienia w Aurora Studio: motyw Studio, urodziny + dzialajace sekcje z Pulse (wyglad, potok, progi, informacje) */
    const thm = (() => { try { return localStorage.getItem('pulse_sto') || ''; } catch (e) { return ''; } })() || (this._config && this._config.studio_theme) || 'auto', B = (this._bdays || []).slice().sort((a, b) => String(a.d).localeCompare(String(b.d)));
    const MN = ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'];
    const fd = (d) => { const m = /^(\d{1,2})-(\d{1,2})$/.exec(String(d || '')); return m ? (+m[2]) + ' ' + MN[+m[1] - 1] : d; };
    const T = document.createElement('template'); T.innerHTML = OUT; const keep = []; Array.from(T.content.children).filter((v) => v.classList.contains('vc')).forEach((v) => { const h = (v.querySelector('h4') || {}).textContent || ''; if (/^(Wygląd|Potok asystenta|Progi alarmów klimatu|Informacje)/.test(h)) { if (/^Wygląd/.test(h)) { v.querySelectorAll('.vc').forEach((x) => x.remove()); v.querySelectorAll('.thm, [data-a="vwm"]').forEach((x) => { const pr = x.previousElementSibling; if (pr && pr.tagName === 'DIV' && !pr.classList.length) pr.remove(); x.remove(); }); } keep.push(v.outerHTML); } }); const rl = Array.from(T.content.children).find((v) => v.dataset && v.dataset.a === 'reload');
    const ACC = [['blue','Błękit','#1f63a3','#7cc6f2'],['green','Szmaragd','#1d6b56','#7fe0b8'],['violet','Fiolet','#6a4fc2','#b9a6ff'],['coral','Koral','#c5524b','#ffab9a'],['amber','Bursztyn','#b37a12','#ffd27a'],['teal','Morski','#167a8c','#7adbe8'],['graphite','Grafit','#4a5868','#a9b8c8']], acc = this._pStoAcc();
    return `<div class="vc gl"><h4>Akcent kolorystyczny</h4><div class="so-acc">${ACC.map((x) => `<button class="${acc === x[0] ? 'on' : ''}" data-a="stoacc" data-v="${x[0]}"><i style="background:linear-gradient(135deg, ${x[2]}, ${x[3]})"></i>${x[1]}</button>`).join('')}</div><div class="note" style="font-size:12px;opacity:.65;margin-top:8px">Kolor paska, banera, przełączników i wyróżnień. Dotyczy tego urządzenia.</div></div><div class="vc gl"><h4>Motyw Studio</h4><div class="thm">${[['auto', 'Automatyczny'], ['light', 'Jasny'], ['dark', 'Ciemny']].map((x) => `<button class="${thm === x[0] ? 'on' : ''}" data-a="stoset" data-v="${x[0]}">${x[1]}</button>`).join('')}</div><div class="note" style="font-size:12px;opacity:.65;margin-top:8px">Automatyczny: jasny w dzień, ciemny po zachodzie słońca. Wybór dotyczy tego urządzenia. Wygaszacz zawsze zmienia się z porą dnia.</div></div>

      ${keep.join('')}${rl ? rl.outerHTML : ''}`;
  }
  _pStoBday() {   /* urodziny: wydarzenia z tytulem 'Urodziny ...' we wszystkich kalendarzach + lista config.birthdays [{n, d: 'MM-DD', y}] */
    const d = new Date(), t0 = new Date(d.getFullYear(), d.getMonth(), d.getDate()), L = [];
    (this._events || []).forEach((e) => { if (!e || !e.s || !/urodzin/i.test(e.t || '')) return; const n = String(e.t).replace(/^\s*(urodziny|urodzin[a-zęy]*)\s*[:\-–]?\s*/i, '').replace(/\s*[🎂🎉]+\s*/g, '').trim() || e.t; const dd = Math.round((new Date(e.s.getFullYear(), e.s.getMonth(), e.s.getDate()) - t0) / 86400000); if (dd >= 0 && dd <= 60) L.push({n, dd, age: 0}); });
    this._pStoBdLoad(); ((this._config && this._config.birthdays) || []).concat(this._bdays || []).forEach((b) => { const m = /^(\d{1,2})-(\d{1,2})$/.exec(String(b.d || '')); if (!m) return; let x = new Date(d.getFullYear(), +m[1] - 1, +m[2]); if (x < t0) x = new Date(d.getFullYear() + 1, +m[1] - 1, +m[2]); const dd = Math.round((x - t0) / 86400000); if (dd <= 60) L.push({n: b.n, dd, age: b.y ? x.getFullYear() - b.y : 0}); });
    L.sort((a, b) => a.dd - b.dd); const seen = {}, U = L.filter((x) => { const k = x.n + x.dd; if (seen[k]) return false; seen[k] = 1; return true; });
    return {today: U.filter((x) => x.dd === 0), next: U.find((x) => x.dd > 0) || null};
  }
  _pStoHtml(o, X) {
    const st = X.st, f1 = X.f1, d = new Date(), hr = d.getHours();
    const MN = ['Styczeń', 'Luty', 'Marzec', 'Kwiecień', 'Maj', 'Czerwiec', 'Lipiec', 'Sierpień', 'Wrzesień', 'Październik', 'Listopad', 'Grudzień'], DN = ['Pon', 'Wt', 'Śr', 'Czw', 'Pt', 'Sob', 'Nd'];
    const hello = hr < 5 ? 'Dobranoc' : hr < 12 ? 'Dzień dobry' : hr < 18 ? 'Miłego dnia' : 'Dobry wieczór', ch = o.ch || [], hot = X.hot || [];
    const lOn = o.lOn || 0, sev = hot.length, alOn = o.alOn;
    const state = alOn ? 'Alarm: ' + this._alarmSrc() : sev ? sev + (sev === 1 ? ' sprawa wymaga uwagi' : ' sprawy wymagają uwagi') : 'W domu wszystko w porządku';
    const thm = (() => { try { return localStorage.getItem('pulse_sto') || 'auto'; } catch (e) { return 'auto'; } })();
    /* baner: powitanie | duzy zegar z data | pogoda */
    const wx = o.wx || ['mdi:weather-cloudy', ''];
    const ndN = ((STO_ND[String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0')]) || '').split(',').filter(Boolean), hh = Object.keys(st).filter((e) => /^person\./.test(e)).map((e) => String(st[e].attributes.friendly_name || '').split(' ')[0]).filter(Boolean), ndH = ndN.filter((n) => hh.indexOf(n) >= 0);   /* imieniny dnia (kalendarz polskich imienin) + domownicy, ktorzy dzis je obchodza */
    const bdH = ndH.length ? `<span class="so-bd">🎉</span> Dziś imieniny: <em>${ndH.map(esc).join(', ')}!</em>${ndN.length > ndH.length ? `<small class="so-ndo">a także ${ndN.filter((n) => ndH.indexOf(n) < 0).slice(0, 4).map(esc).join(', ')}</small>` : ''}` : `${hello}, <em>imieniny: ${ndN.slice(0, 4).map(esc).join(', ') || '—'}</em>`;
    const hsH = this._pStoHouse(X, o, alOn, hot), alB = alOn ? `<button class="so-alb" data-a="alarmoff"><span class="so-alr"><ha-icon icon="mdi:alarm-light"></ha-icon></span><span><b>WYŁĄCZ ALARM</b><small>${esc(this._alarmSrc())}</small></span><ha-icon icon="mdi:chevron-right"></ha-icon></button>` : '';   /* zywy domek: okna = swiatla w pokojach, dym z komina = ogrzewanie, poswiata = stan domu */
    const mkBan = (q) => { q = q || {}; const on = (k) => q[k] !== false, cols = [];
      if (on('bh')) cols.push('auto'); if (on('bc')) cols.push('auto'); if (on('bw')) cols.push('minmax(0, 1fr)'); if (on('bt')) cols.push('auto');
      return `<div class="so-k so-ban${cols.length <= 1 ? ' so-one' : ''}" style="grid-template-columns:${cols.join(' ') || '1fr'}">${on('bh') ? hsH : ''}
      ${on('bc') ? `<div class="so-clk"><small class="so-hl">${hello}</small><b id="bnTm">--:--</b><small id="bnDt"></small></div>` : ''}
      ${on('bw') ? `<button class="so-wx" data-a="go" data-go="pogoda"><div class="wfx">${this._pWfx || ''}</div><ha-icon icon="${wx[0]}"></ha-icon><span><b>${o.ot === null || o.ot === undefined ? '—' : f1(o.ot) + '°'}</b><small>${esc(wx[1] || '')}${o.oh === null || o.oh === undefined ? '' : ' · ' + Math.round(o.oh) + '%'}</small></span>${(() => { const H = ((this._fc || {}).h || []).filter((x) => new Date(x.datetime).getTime() >= Date.now() - 1800000).slice(1, 5); return H.length ? `<span class="so-wh">${H.map((x) => { const t = new Date(x.datetime), c = WX[x.condition] || ['mdi:weather-cloudy', '']; return `<i><small>${String(t.getHours()).padStart(2, '0')}:00</small><ha-icon icon="${c[0]}"></ha-icon><em>${Math.round(+x.temperature)}°</em></i>`; }).join('')}</span>` : ''; })()}</button>` : ''}
      ${on('bt') ? `<button class="so-thm" data-a="stoth" title="Motyw: ${thm === 'auto' ? 'automatyczny' : thm === 'light' ? 'jasny' : 'ciemny'}"><ha-icon icon="${thm === 'auto' ? 'mdi:theme-light-dark' : thm === 'light' ? 'mdi:white-balance-sunny' : 'mdi:weather-night'}"></ha-icon></button>` : ''}</div>`; };
    const banner = mkBan();
    /* pokoje */
    const mkRoomC = (r, mod) => { const p = this._pal(r.c), t = r.t ? this._n(r.t) : null, h = r.h ? this._n(r.h) : null, lx = r.lux ? this._n(r.lux) : null, occ = r.occ && this._s(r.occ) === 'on', lo = (r.dev || []).filter((x) => /^(light|switch)\./.test(x[0]) && !/hdmi/i.test(x[1] + ' ' + x[0]) && this._s(x[0]) === 'on').length;
      return `<button class="so-k so-rm${mod ? ' so-rmm' : ''}" data-a="room" data-r="${esc(r.id)}" style="--rc:${p[1]}"><span class="so-ra">${mod ? `<ha-icon icon="${ROOM_MOD[roomKind(r)] || 'mdi:door-sliding'}"></ha-icon>` : roomArt(r)}</span><span class="so-rt"><b>${esc(r.name)}</b><small>${r.occ ? (occ ? '<i class="on"></i>ktoś jest' : '<i></i>pusto') : ''}${lo ? `<em class="so-lo"><ha-icon icon="mdi:lightbulb-on"></ha-icon>${lo}</em>` : ''}</small></span><span class="so-rv"><b>${t !== null ? f1(t) + '°' : lx !== null ? Math.round(lx) + ' lx' : '—'}</b>${h === null ? '' : `<small>${Math.round(h)}%</small>`}</span></button>`; };
    const rN = (X.rooms || []).length, rCol = rN <= 4 ? Math.max(1, rN) : rN <= 6 ? 3 : rN <= 8 ? 4 : Math.ceil(rN / 2);   /* rowne rzedy pokoi niezaleznie od szerokosci ekranu */
    const rooms = `<div class="so-rg" style="--rcol:${rCol}">${(X.rooms || []).map(mkRoomC).join('')}</div>`;
    /* szkola: najblizsze wydarzenia uczniow */
    let sk = '';
    { let S = []; try { S = this._skS(); } catch (e) { S = []; }
      if (S.length) { const d0 = new Date(); d0.setHours(0, 0, 0, 0); const it = []; let nv = 0; try { nv = this._skNew() || 0; } catch (e) { nv = 0; }
        S.forEach((q) => { try { this._skLoad(q.k); } catch (e) { /* ignore */ } const c = (this._skCal || {})[q.k]; ((c && c.duty) || []).forEach((ev) => { const dd = Math.round((new Date(ev.s.getFullYear(), ev.s.getMonth(), ev.s.getDate()) - d0) / 86400000); if (dd < 0 || dd > 21) return; const m = /^([^:]+):\s*(.*)$/.exec(ev.t) || []; it.push({nm: String(q.nm).split(' ')[0], kind: (m[1] || 'Sprawdzian').trim(), subj: (m[2] || ev.t).trim(), dd}); }); });
        it.sort((a, b) => a.dd - b.dd); const when = (x) => x <= 0 ? 'dziś' : x === 1 ? 'jutro' : 'za ' + x + ' dni', n = 12, ic = (k) => /sprawdz|test/i.test(k) ? 'mdi:clipboard-text-outline' : /kartk/i.test(k) ? 'mdi:file-document-edit-outline' : /zadan|prac/i.test(k) ? 'mdi:notebook-edit-outline' : 'mdi:school-outline';
        this._stoSkNew = nv; sk = `<div class="so-k so-st"><div class="so-h"><b>Szkoła</b>${nv > 0 ? `<span class="so-cnt">${nv} nowe</span>` : ''}<button class="so-ar sm" data-a="go" data-go="szkola" aria-label="Szkoła"><ha-icon icon="mdi:arrow-right"></ha-icon></button></div><div class="so-sl">${it.slice(0, n).map((x) => `<button class="so-se${x.dd <= 2 ? ' hot' : ''}" data-a="go" data-go="szkola"><span class="so-si"><ha-icon icon="${ic(x.kind)}"></ha-icon></span><span><b>${esc(x.subj)}</b><small>${esc(x.kind)} · ${esc(x.nm)}</small></span><em>${when(x.dd)}</em></button>`).join('') || '<div class="so-em">Brak sprawdzianów i zadań w najbliższych dniach.</div>'}${it.length > n ? `<button class="so-more" data-a="go" data-go="szkola">Pokaż jeszcze ${it.length - n}</button>` : ''}</div></div>`; } }
    /* przelaczniki swiatel */
    const LP = o.LP || this._pLP || [];
    const lights = `<div class="so-k so-lt"><div class="so-h"><b>Światła</b><span class="so-cnt">${lOn} / ${LP.length}</span>${lOn ? '<button class="so-off" data-a="lightsoff"><ha-icon icon="mdi:lightbulb-off-outline"></ha-icon>Zgaś wszystkie</button>' : ''}</div><div class="so-lg">${LP.map((x) => { const on = this._s(x[0]) === 'on', bp = this._pBp(x[0]); return `<button class="so-sw${on ? ' on' : ''}" data-a="tg" data-e="${esc(x[0])}"><ha-icon icon="${x[2] || 'mdi:lightbulb-outline'}"></ha-icon><span><b>${esc(x[1])}</b><small>${bp ? bp + ' · ' : ''}${esc(x[3] || '')}</small></span><i class="so-tg"></i></button>`; }).join('') || '<div class="so-em">Brak świateł</div>'}</div></div>`;
    /* puls domu albo odkurzacz */
    const mkVac = (ve) => { const vac = ve || (this._pVacs ? this._pVacs()[0] : null); let pul;
    if (vac && st[vac]) { const v = this._pVacInfo(vac), run = st[vac].state === 'cleaning'; pul = `<div class="so-k so-vc" data-a="go" data-go="odkurzacz"><span class="so-ic"><ha-icon icon="mdi:robot-vacuum"></ha-icon></span><span class="so-vt"><b>${esc(st[vac].attributes.friendly_name || 'Odkurzacz')}</b><small>${esc(v.st)}${v.bat === null ? '' : ' · ' + v.bat + '%'}</small><i class="so-vb"><i style="width:${v.bat === null ? 0 : v.bat}%"></i></i></span><button class="so-btn sm" data-a="vac" data-s="${run ? 'pause' : 'start'}" data-e="${esc(vac)}" aria-label="${run ? 'Wstrzymaj' : 'Sprzątaj'}"><ha-icon icon="${run ? 'mdi:pause' : 'mdi:play'}"></ha-icon></button></div>`; }
    else { const hp = o.hp === undefined ? 100 : o.hp; pul = `<div class="so-k so-pu" data-a="status" data-k=""><div class="so-pa"><span class="so-ic"><ha-icon icon="mdi:heart-pulse"></ha-icon></span><b>${hp}%</b><small>zdrowie domu</small></div><div class="so-pb"><h3>Puls domu</h3><p>${esc(state)}</p><button class="so-btn"><ha-icon icon="mdi:stethoscope"></ha-icon>Szczegóły</button></div></div>`; }
    return pul; }; const pul = mkVac();
    const mkAir = (pmE, puE) => { const air = pmE ? this._pStoPm(pmE) : (o.air || ['Brak danych', '#b9b5cf', null]), pur = puE || PC.purifier, purOn = !!(pur && this._s(pur) === 'on'), pmL = PC.pmLv || [10, 25, 35, 50], pmP = air[2] === null ? 0 : Math.min(100, Math.round(air[2] / (pmL[3] * 1.2) * 100));
    const airC = `<div class="so-k so-air" data-a="go" data-go="powietrze" style="--ac:${air[1]}"><div class="so-h"><b>Powietrze</b><span class="so-cnt" style="background:color-mix(in srgb, ${air[1]} 22%, transparent);color:${air[1]}">${esc(air[0])}</span><ha-icon icon="mdi:leaf"></ha-icon></div><div class="so-ab"><div class="so-big">${air[2] === null ? '—' : Math.round(air[2])}<em> µg/m³</em></div><small class="so-mut">PM2.5</small></div><i class="so-am"><i style="left:${pmP}%"></i></i>${pur ? `<div class="so-ap"><ha-icon icon="${purOn ? 'mdi:air-purifier' : 'mdi:air-purifier-off'}"></ha-icon><span>Oczyszczacz ${purOn ? 'pracuje' : 'wyłączony'}</span><button class="so-off${purOn ? '' : ' on'}" data-a="tg" data-e="${esc(pur)}">${purOn ? 'Wyłącz' : 'Włącz'}</button></div>` : ''}</div>`;
    return airC; }; const airC = mkAir();
    const mkGd = (ids) => { const GDS = (PC.guard || []).filter((g) => !ids || !ids.length || ids.indexOf(g.id) >= 0), gdC = GDS.length ? `<div class="so-k so-gd" data-a="go" data-go="guard"><div class="so-h"><b>Aurora Guard</b><ha-icon icon="mdi:shield-lock-outline"></ha-icon></div>${GDS.map((g) => { const S = st, s0 = S['sensor.aurora_guard_' + g.id + '_status'], at = (s0 && s0.attributes) || {}, ls = new Date(String(at.last_seen || '').replace(/(\d\d)(\d\d)$/, '$1:$2')), mn = isNaN(ls) ? null : Math.round((Date.now() - ls.getTime()) / 60000), su = parseFloat(at.sleep_until) || 0, sl = !!s0 && su * 1000 > Date.now(), on = !!s0 && s0.state === 'ok' && mn !== null && mn <= 25;
      const full = (S['input_boolean.blokada_telefon_' + g.id + '_caly'] || {}).state === 'on', app = (S['input_boolean.blokada_telefon_' + g.id] || {}).state === 'on', tr = S['device_tracker.guard_' + g.id], wh = tr && tr.attributes.latitude != null ? (tr.state === 'home' ? 'w domu' : tr.state === 'not_home' ? 'poza domem' : tr.state) : '';
      const stx = !s0 ? 'brak danych' : sl ? 'tryb nocny' : s0.state !== 'ok' ? 'usługa wyłączona' : on ? 'online' : 'offline' + (mn !== null ? ' · ' + (mn < 90 ? mn + ' min' : mn < 2880 ? Math.round(mn / 60) + ' godz.' : Math.round(mn / 1440) + ' dni') : ''), col = sl ? '#8fa3ff' : on ? '#2fbf7e' : (!s0 || s0.state !== 'ok') ? '#9aa5b0' : '#ff6b7a';   /* online zielony, offline czerwony, noc fioletowy, brak danych szary */
      const lk = full ? ['mdi:lock', '#ff6b7a', 'cały telefon'] : app ? ['mdi:lock', '#f0a04b', 'aplikacje'] : ['mdi:lock-open-variant-outline', 'var(--s-mut)', 'bez blokady'];
      return `<div class="so-gr"><span class="so-ga">${esc(g.name.charAt(0))}<i style="background:${col}"></i></span><span class="so-gt"><b>${esc(g.name)}</b><small><span style="color:${col}">${esc(stx)}</span>${on && at.battery != null ? ` · <span class="so-gb" style="color:${+at.battery >= 50 ? '#2fbf7e' : +at.battery >= 20 ? '#f0a04b' : '#ff5d73'}"><ha-icon icon="${+at.battery >= 80 ? 'mdi:battery' : +at.battery >= 50 ? 'mdi:battery-60' : +at.battery >= 20 ? 'mdi:battery-30' : 'mdi:battery-alert-variant-outline'}"></ha-icon>${esc(at.battery)}%</span>` : ''}${wh ? ' · ' + esc(wh) : ''}</small></span><span class="so-gl" title="blokada: ${lk[2]}" style="color:${lk[1]}"><ha-icon icon="${lk[0]}"></ha-icon><small>${lk[2]}</small></span></div>`; }).join('')}</div>` : '';
    return gdC; }; const gdC = mkGd();
    /* prawa kolumna: tydzien i powiadomienia */
    const mkWeek = (cl, ndOff) => {
    const mon = new Date(d.getFullYear(), d.getMonth(), d.getDate() - ((d.getDay() + 6) % 7)), days = Array.from({length: 7}, (x, i) => new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + i));
    const cals = (cl && cl.length) ? cl : ((this._config && this._config.studio_calendars) || PC.cal || null), EV = (this._events || []).filter((e) => e && e.s && (!cals || !cals.length || cals.indexOf(e.cal) >= 0));   /* tylko wybrane kalendarze (studio_calendars) */
    const same = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate(), evN = (dt) => EV.filter((e) => same(e.s, dt)).length;
    const sel = this._stoDay ? new Date(this._stoDay) : d, evs = EV.filter((e) => same(e.s, sel)).slice(0, 6), selT = same(sel, d) ? 'dziś' : DN[(sel.getDay() + 6) % 7] + ' ' + sel.getDate() + '.' + String(sel.getMonth() + 1).padStart(2, '0');
    const week = `<div class="so-cal"><div class="so-ch"><h2>${MN[d.getMonth()]}, ${d.getFullYear()}</h2><button class="so-ar" data-a="go" data-go="kalendarz" aria-label="Kalendarz"><ha-icon icon="mdi:calendar-month-outline"></ha-icon></button></div><div class="so-wk">${days.map((dt, i) => { const n = evN(dt), td = same(dt, d), on = same(dt, sel); return `<button class="${on ? 'on' : ''}${td ? ' td' : ''}" data-a="stoday" data-d="${dt.getFullYear()}-${dt.getMonth() + 1}-${dt.getDate()}"><small>${DN[i]}</small><b>${dt.getDate()}</b><i>${'•'.repeat(Math.min(3, n))}</i></button>`; }).join('')}</div>${ndOff ? '' : (() => { const k = String(sel.getMonth() + 1).padStart(2, '0') + '-' + String(sel.getDate()).padStart(2, '0'), N = ((STO_ND[k]) || '').split(',').filter(Boolean), hh = Object.keys(st).filter((e) => /^person\./.test(e)).map((e) => String(st[e].attributes.friendly_name || '').split(' ')[0]); return N.length ? `<div class="so-nd"><ha-icon icon="mdi:party-popper"></ha-icon><span><b>Imieniny</b> ${N.slice(0, 6).map((n) => hh.indexOf(n) >= 0 ? `<em>${esc(n)}</em>` : esc(n)).join(', ')}</span></div>` : ''; })()}<div class="so-evs">${evs.map((e) => { const hm = e.ad ? 'cały dzień' : String(e.s.getHours()).padStart(2, '0') + ':' + String(e.s.getMinutes()).padStart(2, '0'); return `<button data-a="go" data-go="kalendarz"><i></i><b>${esc(e.t)}</b><small>${hm}</small></button>`; }).join('') || `<div class="so-em">Brak wydarzeń · ${selT}</div>`}</div></div>`;
    return week; }; const week = mkWeek();
    const mkNotes = (tabs, nLim, mq) => { const okT = (t) => !tabs || !tabs.length || tabs.indexOf(t) >= 0;
    const tab = okT(this._stoTab || 'all') ? (this._stoTab || 'all') : tabs[0], L = ch.filter((c) => tab === 'all' || (tab === 'al' ? c.sev >= 1 : !(c.sev >= 1))), lim = nLim || (this._pLim ? (this._pLim('now') || 0) : 0), Lv = mq ? L.slice(0, 40) : lim ? L.slice(0, lim) : L.slice(0, 12);
    const notes = `<div class="so-k so-nt"><div class="so-sh"><h3>Powiadomienia</h3><span class="so-bell${hot.length ? ' on' : ''}"><ha-icon icon="${hot.length ? 'mdi:bell-ring-outline' : 'mdi:bell-outline'}"></ha-icon></span></div><div class="so-tabs">${[['all', 'Wszystkie'], ['al', 'Alarmy'], ['in', 'Informacje']].concat(sk ? [['sk', 'Szkoła' + (this._stoSkNew ? ` <i class="so-tb">${this._stoSkNew}</i>` : ''), this._stoSkNew > 0]] : []).concat((PC.fuel || []).length ? [['fu', 'Paliwa', this._pStoFuNew()]] : []).filter((t) => okT(t[0])).map((t) => `<button class="${tab === t[0] ? 'on' : ''}${t[2] && tab !== t[0] ? ' hl' : ''}" data-a="stotab" data-t="${t[0]}">${t[1]}</button>`).join('')}</div><div class="so-nl${mq ? ' mq' : ''}">${tab === 'fu' ? `<div class="so-fu">${(PC.fuel || []).map(([nm, dd, jj]) => { const pd = this._n(dd), pj = this._n(jj); if (pd === null) return ''; const df = pj === null ? 0 : pd - pj; return `<div class="so-fr"><span class="so-ni" style="--cc:#3b8fd4"><ha-icon icon="mdi:gas-station"></ha-icon></span><span><b>${esc(nm)}</b><small>${df > 0.004 ? 'drożej o ' + df.toFixed(2).replace('.', ',') + ' zł' : df < -0.004 ? 'taniej o ' + Math.abs(df).toFixed(2).replace('.', ',') + ' zł' : 'bez zmian od wczoraj'}</small></span><em class="${df > 0.004 ? 'up' : df < -0.004 ? 'dn' : ''}">${pd.toFixed(2).replace('.', ',')} zł</em></div>`; }).join('') || '<div class="so-em">Brak danych o cenach</div>'}</div>` : tab === 'sk' ? this._pStoSkNewH() + '<b class="so-sbh">Najbliższe sprawdziany i zadania</b>' + (((/<div class="so-sl">([\s\S]*)<\/div><\/div>$/.exec(sk) || [])[1]) || '<div class="so-em">Brak wydarzeń szkolnych</div>') + '<button class="so-more" data-a="go" data-go="szkola">Otwórz Szkołę</button>' : (tab === 'sk' || tab === 'fu' ? [] : Lv).map((c) => `<div class="so-n${c.sev >= 1 ? ' w' : ''}"><span class="so-ni" style="--cc:${c.col || '#3b8fd4'}"><ha-icon icon="${c.ic || 'mdi:information-outline'}"></ha-icon></span><span><b>${esc(c.t)}</b><small>${esc(c.sub || '')}</small></span><button class="so-lk" data-a="go" data-go="${esc(c.act === 'air' ? 'powietrze' : (c.go || 'status'))}"${c.k ? ` data-k="${esc(c.k)}"` : ''}><ha-icon icon="mdi:link-variant"></ha-icon>Pokaż</button></div>`).join('') || '<div class="so-em">Brak powiadomień</div>'}${tab !== 'sk' && tab !== 'fu' && L.length > Lv.length ? `<button class="so-more" data-a="status" data-k="">Pokaż jeszcze ${L.length - Lv.length}</button>` : ''}</div></div>`;
    return notes; }; const notes = mkNotes();
    const nav = this._pStoNav(), mob = !this._tb, ALLV = ['szkola', 'pogoda', 'events', 'klimat', 'powietrze', 'baterie', 'multimedia', 'radio', 'tv', 'zadania', 'guard', 'ogrzewanie', 'energia', 'odkurzacz', 'bramy', 'asystent', 'ustawienia'].filter((x) => nav.indexOf(x) < 0 && (x !== 'radio' || this._radioAvail()) && (x !== 'zadania' || this._pTdLists().length) && (x !== 'guard' || (PC.guard && PC.guard.length)) && (x !== 'ogrzewanie' || this._pClimates().length) && (x !== 'energia' || this._pEnOn()) && (x !== 'odkurzacz' || this._pVacs().length) && (x !== 'bramy' || this._pCovers().length));
    const MI = (x) => x === 'events' ? ['kalendarz', 'Kalendarz', 'mdi:calendar-month-outline'] : [x, PULSE_VIEWS[x][0], PULSE_VIEWS[x][1]];
    const morePop = this._stoMore ? `<div class="so-pop${mob ? ' mob' : ''}"><b>Więcej</b>${ALLV.map(MI).concat([['automatyzacje', 'Automatyzacje', 'mdi:robot-outline'], ['serwer', 'Serwer', 'mdi:server'], ['historia', 'Historia dnia', 'mdi:text-box-search-outline']]).concat(PC.f1 && PC.f1.on ? [['f1', 'Formuła 1', 'mdi:flag-checkered']] : []).concat([['hamenu', 'Menu Home Assistant', 'mdi:home-assistant']]).map((x) => `<button data-a="stogo" data-go="${x[0]}"><ha-icon icon="${x[2]}"></ha-icon>${x[1]}</button>`).join('')}</div><div class="so-popbd" data-a="stomore"></div>` : '';
    if (this._pStoSv() && !this._stEd && !this._svGo && Math.min(window.innerWidth, window.innerHeight) < 500 && /\/wygaszacz\/?$/.test(location.pathname)) { this._svGo = true; setTimeout(() => { try { history.replaceState(null, '', '/' + location.pathname.split('/')[1] + '/home'); window.dispatchEvent(new CustomEvent('location-changed', {detail: {replace: true}})); } catch (x) { /* ignore */ } this._svGo = false; }, 0); }   /* telefon: bez wygaszacza */
    if (this._pStoSv()) { const rt = this.shadowRoot.getElementById('root'); rt.classList.toggle('svbg', this._pStoCfg().bg !== false); rt.classList.toggle('sto-d', this._s('sun.sun') === 'below_horizon'); } else this._pStoPop(morePop); const svd = this._lyOv && this._lyOv.studio && this._lyOv.studio.tiles; const mkPane = (nt, wk) => { const pn = this._stoPane === 'e' ? 'e' : 'n', sw = `<div class="so-psw"><button class="${pn === 'n' ? 'on' : ''}" data-a="stopane" data-v="n">Powiadomienia</button><button class="${pn === 'e' ? 'on' : ''}" data-a="stopane" data-v="e">Wydarzenia</button></div>`; return pn === 'e' ? `<div class="so-k so-nt"><div class="so-sh">${sw}<button class="so-bell" data-a="go" data-go="kalendarz" aria-label="Kalendarz"><ha-icon icon="mdi:calendar-month-outline"></ha-icon></button></div>${wk}</div>` : nt.replace('<h3>Powiadomienia</h3>', sw); };
    if (this._pStoSv() || this._stEd || svd) return this._pStoGrid({hsH, mkPane, alB, notes, week, pul, airC, gdC, hello, wx, sk, mkBan, mkRoomC, mkVac, mkAir, mkGd, mkWeek, mkNotes}, X, o);   /* Studio: ekran z kafelkow (edytowalny w Managerze) */
    if (mob) { const pn = this._stoPane === 'e' ? 'e' : 'n', sw = `<div class="so-psw"><button class="${pn === 'n' ? 'on' : ''}" data-a="stopane" data-v="n">Powiadomienia</button><button class="${pn === 'e' ? 'on' : ''}" data-a="stopane" data-v="e">Wydarzenia</button></div>`;   /* telefon: powiadomienia i wydarzenia w jednym oknie z przelacznikiem */
      const pane = pn === 'e' ? `<div class="so-k so-nt"><div class="so-sh">${sw}<button class="so-bell" data-a="go" data-go="kalendarz" aria-label="Kalendarz"><ha-icon icon="mdi:calendar-month-outline"></ha-icon></button></div>${week}</div>` : notes.replace('<h3>Powiadomienia</h3>', sw);
      this._pStoPop(morePop); return `<div class="so">${banner}${alB}${pane}${rooms}${airC}${gdC}</div>`; }
    this._pStoPop(morePop); return `<div class="so"><div class="so-main">${banner}${alB}${rooms}<div class="so-r3"><div class="so-col">${pul}${airC}${gdC}</div>${lights}</div></div><div class="so-side">${week}${notes}</div></div>`;
  }
/*</STUDIO>*/
  _pBento(o) {
    const root = this.shadowRoot.getElementById('root'); if (!root || !root.classList.contains('bn')) { if (this._pg.bento) { this._pSet('bento', ''); this._pSet('bnav', ''); } return; }
    const st = this._hass.states, esc2 = esc, d = new Date(), f1 = (v) => v.toFixed(1).replace('.', ','), up = (x) => String(x || '').toUpperCase(), rooms = o.rooms || [], lOn = o.lOn, lAll = o.lAll || [], iss = o.iss, alOn = o.alOn;
    /* --- odtwarzacze --- */
    const mids = []; ((PC.media && PC.media.tvs) || []).forEach((x) => mids.push(x[0])); rooms.forEach((r) => (r.mp || []).forEach((e) => mids.push(e))); (PC.radioPlayers || []).forEach((e) => mids.push(e)); if (PC.media && PC.media.radio) mids.push(PC.media.radio);
    const mp = mids.filter((e, i) => e && st[e] && mids.indexOf(e) === i), mOn = mp.filter((e) => !['off', 'unavailable', 'unknown', 'standby'].includes(st[e].state)), mPl = mOn.filter((e) => st[e].state === 'playing')[0] || mOn[0] || null;
    const climates = this._pClimates(), heating = climates.filter((e) => st[e].attributes.hvac_action === 'heating').length;
    const temps = rooms.map((r) => (r.t ? this._n(r.t) : null)).filter((x) => x !== null), avgT = temps.length ? temps.reduce((a, b) => a + b, 0) / temps.length : null;
    const hums = rooms.map((r) => (r.h ? this._n(r.h) : null)).filter((x) => x !== null), avgH = hums.length ? hums.reduce((a, b) => a + b, 0) / hums.length : null;
    const covers = this._pCovers(), cOpen = covers.filter((c) => st[c.e].state !== 'closed').length, enOn = this._pEnOn(), E = PC.energy || {};
    const fw = (w) => w === null ? '—' : (Math.abs(w) >= 1000 ? (w / 1000).toFixed(1).replace('.', ',') + ' kW' : Math.round(Math.abs(w)) + ' W');
    const hot = (o.ch || []).filter((c) => c.sev >= 1), top = hot[0] || (o.ch || [])[0];
    if (this._pStudio() && this._stEd && !this._stEdNR) { /* edytor Studio: bez przebudowy siatki przy zmianach stanow (inaczej kafelek pod palcem znika w trakcie przeciagania) */ }
    else if (this._pStudio()) { const rt = this.shadowRoot.getElementById('root'); rt.classList.toggle('sto-d', this._pStoDark()); { const pc = this._pStoKey() === 'desktop' && !this._pStoSv(), mx = 1280; rt.classList.toggle('sto-pc', pc); rt.style.setProperty('--pcx', pc ? Math.max(0, Math.round((rt.clientWidth - mx) / 2)) + 'px' : '0px'); if (pc && !this._pcRz) { this._pcRz = () => { const r2 = this.shadowRoot.getElementById('root'); if (r2 && r2.classList.contains('sto-pc')) r2.style.setProperty('--pcx', Math.max(0, Math.round((r2.clientWidth - mx) / 2)) + 'px'); }; window.addEventListener('resize', this._pcRz); try { new ResizeObserver(() => this._pcRz()).observe(rt); } catch (x) { /* ignore */ } } } if (this._pSet('bento', this._pStoHtml(o, {st, rooms, mPl, climates, heating, avgT, avgH, covers, cOpen, enOn, E, fw, f1, hot})) || this._stoFitW !== window.innerWidth + 'x' + window.innerHeight) requestAnimationFrame(() => this._pStoFit()); requestAnimationFrame(() => this._pStoMq()); }
    this._pClock();
    /* --- dolny pasek nawigacji --- */
    const STOM = this._pStudio();
    const CAT = {home: ['Dom', 'mdi:home-variant-outline', 'data-a="top"'], rooms: ['Pokoje', 'mdi:sofa-outline', 'data-a="rmenu" id="bn_drm"'], lights: ['Światła', 'mdi:lightbulb-group-outline', 'data-a="lights" id="bn_dlt"'], events: ['Wydarzenia', 'mdi:calendar-clock-outline', 'data-a="events" data-v="kalendarz"'], more: ['Więcej', 'mdi:dots-grid', STOM ? 'data-a="stomore"' : 'data-a="menu" id="bn_dmenu"']};
    const di = this._pDockIds().filter((x) => x !== 'rooms').map((x) => x === 'kalendarz' ? 'events' : x), ids = this._pStudio() ? this._pStoNav() : ['home'].concat(di.indexOf('lights') >= 0 ? [] : ['lights'], di, ['more', 'ustawienia']), seen = new Set();
    const btn = (id) => { if (seen.has(id)) return ''; seen.add(id); let c = CAT[id]; if (!c && /^sv:/.test(id) && this._pStoNavInfo) { const nf = this._pStoNavInfo(id); c = [nf[0], nf[1], 'data-a="go" data-go="' + id + '"']; if (this._vw && this._vw.k === 'studiov' && 'sv:' + this._vw.a === id) return `<button class="bi on${this._pStoNavLit(id) ? ' lit' : ''}" title="${esc(c[0])}" ${c[2]}><ha-icon icon="${c[1]}"></ha-icon><span>${esc(up(c[0]))}</span></button>`; } if (!c && PULSE_VIEWS[id]) c = [PULSE_VIEWS[id][0].replace('Historia dnia', 'Historia'), PULSE_VIEWS[id][1], 'data-a="go" data-go="' + id + '" data-v="' + id + '"']; if (!c) return ''; return `<button class="bi${(id === 'home' && !this._vw) || (this._vw && this._vw.k === id) || (id === 'events' && this._vw && this._vw.k === 'kalendarz') ? ' on' : ''}${this._pStoNavLit && this._pStoNavLit(id) ? ' lit' : ''}" title="${esc(c[0])}" ${c[2]}><ha-icon icon="${c[1]}"></ha-icon><span>${esc(up(c[0]))}</span></button>`; };
    this.shadowRoot.getElementById('bnav').classList.toggle('cp', ids.length > 9);
    this._pSet('bnav', ids.map(btn).join('') + `<button class="bi bo${(() => { const s2 = this._s(this._sat()); return s2 === 'listening' ? ' st-l' : s2 === 'processing' ? ' st-p' : s2 === 'responding' ? ' st-r' : ''; })()}" data-a="orb" aria-label="Asystent" title="Asystent"><ha-icon icon="mdi:creation"></ha-icon></button>`);
  }
  _pMarq() {   /* teksty uciete w kafelkach (tytul, podpis): zamiast wielokropka przewijaja sie w te i z powrotem */
    const R = this.shadowRoot; if (!R) return;
    R.querySelectorAll('.chip b:not(.eqb), .chip b .tx, .chip small, .lp b, .lp small, .rm .rn, .bn-chip b, .bn-chip small, .bn-sl span, .bn-sl small, .bn-sk b, .bn-sk small, .bn-lst span, .bn-lst i, .row b, .row small, .mp b, .mp small, .ev b, .ev small, .bn-k small').forEach((el) => {
      if (el.dataset.mqd || !el.clientWidth) return; el.dataset.mqd = '1';
      const ov = el.scrollWidth - el.clientWidth; if (ov <= 3) return;
      el.classList.add('mqx'); el.innerHTML = '<span class="mqi">' + el.innerHTML + '</span>';
      el.style.setProperty('--mqw', ov + 'px'); el.style.setProperty('--mqt', Math.max(5, Math.round(ov / 22 + 4)) + 's');
    });
  }
  _pSky(st, night) {
    const xm = this._pXm(), key = st + (night ? 'n' : 'd') + (xm ? 'x' : ''); if (key === this._fxK) return; this._fxK = key;
    const sky = this.shadowRoot.getElementById('sky'), fx = this.shadowRoot.getElementById('fx'), rn = (i, k) => Math.abs(Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1;
    const cloudy = /cloud|fog|rain|pour|lightning|hail|snow/.test(st);
    const top = night ? (cloudy ? '#0a0f1c' : '#050a18') : (cloudy ? '#2a3a52' : '#14507a'), bot = night ? (cloudy ? '#101828' : '#0a1330') : (cloudy ? '#18222f' : '#0b2a45');
    sky.style.background = xm ? 'linear-gradient(180deg,#0a1c14 0%,#12301f 52%,#2a1016 100%)' : 'linear-gradient(180deg,' + top + ' 0%,' + bot + ' 70%,#050912 100%)';
    const P = (n, f) => Array.from({length: n}, (_, i) => f(i)).join(''); let h = '';
    if (night && !cloudy) h += P(16, (i) => `<i class="st" style="left:${(rn(i, 1) * 100).toFixed(1)}%;top:${(rn(i, 2) * 85).toFixed(1)}%;animation-delay:-${(rn(i, 3) * 3).toFixed(1)}s;width:${rn(i, 4) > .8 ? 3 : 2}px;height:${rn(i, 4) > .8 ? 3 : 2}px"></i>`);
    if (!night && !cloudy) h += '<i class="sun"></i>';
    if (cloudy) h += P(3, (i) => `<i class="cl" style="top:${(rn(i, 5) * 60).toFixed(0)}%;animation-duration:${(14 + rn(i, 6) * 12).toFixed(0)}s;animation-delay:-${(rn(i, 7) * 20).toFixed(0)}s"></i>`);
    if (/rain|pour|lightning|hail/.test(st)) h += P(/pour/.test(st) ? 22 : 13, (i) => `<i class="dr" style="left:${(rn(i, 8) * 105).toFixed(1)}%;animation-duration:${(0.6 + rn(i, 9) * 0.5).toFixed(2)}s;animation-delay:-${(rn(i, 10) * 2).toFixed(2)}s"></i>`);
    if (/snow/.test(st)) h += P(16, (i) => `<i class="sn" style="left:${(rn(i, 11) * 100).toFixed(1)}%;animation-duration:${(3 + rn(i, 12) * 3).toFixed(1)}s;animation-delay:-${(rn(i, 13) * 9).toFixed(1)}s;transform:scale(${(0.6 + rn(i, 14) * 0.9).toFixed(2)})"></i>`);
    if (/fog/.test(st)) h += P(3, (i) => `<i class="fg" style="top:${22 + i * 22}%;animation-duration:${12 + i * 5}s"></i>`);
    if (/lightning/.test(st)) h += '<i class="fl"></i>';
    this._pWfx = h; fx.innerHTML = '';
  }
  _pToast(t) { const el = this.shadowRoot.getElementById('toast'); el.textContent = t; el.classList.add('on'); clearTimeout(this._ttT); this._ttT = setTimeout(() => el.classList.remove('on'), 2200); }
  _pTvApply() {   /* Program TV: filtr grup kanalow (chipy nad lista); wybor zapamietany */
    const c = this._tvCfg, el = this._tvEl; if (!c || !el || !el.isConnected) return; let g = 'all'; try { g = localStorage.getItem('pulse_tvg') || 'all'; } catch (e) { g = 'all'; }
    if (g !== 'all' && !c.sections.some((x) => x.title === g)) g = 'all'; const secs = g === 'all' ? c.sections : c.sections.filter((x) => x.title === g);
    const bar = this.shadowRoot.getElementById('tvg'); if (bar) bar.innerHTML = [['all', 'Wszystkie']].concat(c.sections.map((x) => [x.title, x.title])).map((x) => `<button class="${g === x[0] ? 'on' : ''}" data-a="tvg" data-g="${esc(x[0])}">${esc(x[1])}</button>`).join('');
    try { el.setConfig(Object.assign({}, c, {sections: secs, height: '100%'})); el.hass = this._hass; } catch (e) { /* ignore */ }   /* karta wypelnia kontener (flex), ktory konczy sie nad dokiem */
  }
  async _pEvDo(m) {
    const e = this._pEvSel; if (!e) return; const msg = {type: 'calendar/event/delete', entity_id: e.cal, uid: e.uid};
    if (e.rid && m === 'one') msg.recurrence_id = e.rid; else if (e.rid && m === 'future') { msg.recurrence_id = e.rid; msg.recurrence_range = 'THISANDFUTURE'; }
    try { await this._hass.callWS(msg); this._pOv(null); this._pToast('Usunięto wydarzenie'); this._pMev = {}; await this._loadEvents(); if (this._vw && this._vw.k === 'kalendarz') this._pVRender(true); } catch (err) { this._pToast('Błąd: ' + ((err && err.message) || err)); }
  }
  _pMsgBind(f) {
    const r = (PC.rooms || []).find((x) => x.id === this._msgRoom), q = (id) => f.querySelector('#' + id), ta = q('mt'), mm = q('mm'); if (!r || !ta) return;
    const upd = () => { q('mc').textContent = ta.value.length + ' / 200'; }; ta.oninput = upd; setTimeout(() => ta.focus(), 60);
    f.querySelectorAll('[data-q]').forEach((b) => { b.onclick = () => { ta.value = b.dataset.q; upd(); ta.focus(); }; });
    f.onsubmit = async (x) => {
      x.preventDefault(); let t = ta.value.trim(); mm.style.color = ''; if (!t) { mm.textContent = 'Wpisz treść wiadomości'; return; }
      const orig = t; if (q('ma').checked) t = t.replace(/[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]/g, (c) => ({'ą': 'a', 'ć': 'c', 'ę': 'e', 'ł': 'l', 'ń': 'n', 'ó': 'o', 'ś': 's', 'ź': 'z', 'ż': 'z', 'Ą': 'A', 'Ć': 'C', 'Ę': 'E', 'Ł': 'L', 'Ń': 'N', 'Ó': 'O', 'Ś': 'S', 'Ź': 'Z', 'Ż': 'Z'}[c]));
      try { localStorage.setItem('pastel_msg_ascii', q('ma').checked ? '1' : '0'); } catch (e) { /* ignore */ }
      mm.textContent = 'Wysyłam…';
      try {
        await this._hass.callService('mqtt', 'publish', {topic: r.msg, payload: t, qos: 0, retain: false});
        try { const H = JSON.parse(localStorage.getItem('pastel_msg_hist') || '{}'); H[r.id] = [orig].concat((H[r.id] || []).filter((y) => y !== orig)).slice(0, 8); localStorage.setItem('pastel_msg_hist', JSON.stringify(H)); } catch (e) { /* ignore */ }
        this._pOv(null); this._pToast('Wysłano na panel ✓');
      } catch (e) { mm.textContent = 'Nie udało się wysłać: ' + ((e && e.message) || e); }
    };
  }
  _pEvBind(f) {
    const q = (id) => f.querySelector('#' + id), m = (t) => { q('ef_m').textContent = t; };
    const ad = () => { const h = q('ef_ad').checked; q('ef_t1').parentNode.style.display = q('ef_t2').parentNode.style.display = h ? 'none' : ''; }; q('ef_ad').onchange = ad; ad();
    const WD = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'], sel = new Set(), UN = {DAILY: 'dni', WEEKLY: 'tyg.', MONTHLY: 'mies.', YEARLY: 'lat'};
    const defWd = () => { const d = q('ef_d1').value; if (!d) return; const w = WD[new Date(d + 'T00:00:00').getDay()]; if (!sel.size) sel.add(w); paint(); };
    const paint = () => f.querySelectorAll('[data-wd]').forEach((b) => b.classList.toggle('on', sel.has(b.dataset.wd)));
    const rep = () => { const r = q('ef_rep').value; q('ef_rb').style.display = r ? '' : 'none'; q('ef_wd').style.display = r === 'WEEKLY' ? '' : 'none'; q('ef_ivl').textContent = UN[r] || ''; if (r === 'WEEKLY') defWd(); };
    q('ef_rep').onchange = rep; q('ef_end').onchange = () => { q('ef_ul').style.display = q('ef_end').value ? '' : 'none'; };
    f.querySelectorAll('[data-wd]').forEach((b) => b.onclick = () => { sel.has(b.dataset.wd) ? sel.delete(b.dataset.wd) : sel.add(b.dataset.wd); paint(); });
    f.onsubmit = async (x) => { x.preventDefault(); const title = q('ef_t').value.trim(), d1 = q('ef_d1').value, d2 = q('ef_d2').value || d1, t1 = q('ef_t1').value, t2 = q('ef_t2').value, all = q('ef_ad').checked;
      if (!title) return m('Podaj tytuł'); if (!d1) return m('Podaj datę');
      const data = {summary: title}; const loc = q('ef_l').value.trim(), desc = q('ef_o').value.trim(); if (loc) data.location = loc; if (desc) data.description = desc;
      if (all) { if (d2 < d1) return m('Koniec przed początkiem'); const z = new Date(d2 + 'T00:00:00'); z.setDate(z.getDate() + 1); data.start_date = d1; data.end_date = z.getFullYear() + '-' + String(z.getMonth() + 1).padStart(2, '0') + '-' + String(z.getDate()).padStart(2, '0'); }
      else { if (d2 + t2 <= d1 + t1) return m('Koniec musi być po początku'); data.start_date_time = d1 + ' ' + t1 + ':00'; data.end_date_time = d2 + ' ' + t2 + ':00'; }
      const fr = q('ef_rep').value; let rr = '';
      if (fr) { const iv = Math.max(1, parseInt(q('ef_iv').value, 10) || 1); rr = 'FREQ=' + fr + (iv > 1 ? ';INTERVAL=' + iv : ''); if (fr === 'WEEKLY') { if (!sel.size) return m('Wybierz dni tygodnia'); rr += ';BYDAY=' + WD.slice(1).concat('SU').filter((w) => sel.has(w)).filter((w, i, a) => a.indexOf(w) === i).join(','); }
        if (q('ef_end').value) { const u = q('ef_until').value; if (!u || u < d1) return m('Ostatni dzień przed początkiem'); rr += ';UNTIL=' + u.replace(/-/g, '') + (all ? '' : 'T235959'); } }
      m('Zapisuję…');
      try { if (rr) { const ev = {summary: title, dtstart: all ? data.start_date : data.start_date_time, dtend: all ? data.end_date : data.end_date_time, rrule: rr}; if (data.location) ev.location = data.location; if (data.description) ev.description = data.description; await this._hass.callWS({type: 'calendar/event/create', entity_id: q('ef_c').value, event: ev}); } else await this._hass.callService('calendar', 'create_event', data, {entity_id: q('ef_c').value}); this._pOv(null); this._pToast('Dodano wydarzenie'); await this._loadEvents(); if (this._vw && this._vw.k === 'kalendarz') this._pVRender(true); }
      catch (err) { m('Błąd: ' + ((err && err.message) || err)); }
    };
  }
  _pBusy() { const r = this.shadowRoot.getElementById('root'); if (r) { r.classList.toggle('busy', !!(this._ovK || this._vw)); r.classList.toggle('vwo', !!this._vw); r.querySelectorAll('#dock [data-v], #bnav [data-v]').forEach((b) => b.classList.toggle('on', !!this._vw && b.dataset.v === this._vw.k)); r.querySelectorAll('#bnav .bi[data-a="top"]').forEach((b) => b.classList.toggle('on', !this._vw)); } }
  _pOv(kind) {
    const ov = this.shadowRoot.getElementById('ov'), menu = this.shadowRoot.getElementById('menu'), sh = this.shadowRoot.getElementById('sh'), rmn = this.shadowRoot.getElementById('rmn');
    const prev = this._ovK, panels = [ov, menu, sh, rmn]; clearTimeout(this._ovT); panels.forEach((e) => e.classList.remove('out'));
    if (!kind && prev && !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {   /* zamykanie z animacja: panel chowa sie w dol (tablet: za prawa krawedz), tlo zanika */
      const pn = prev === 'menu' ? menu : prev === 'sheet' ? sh : rmn; pn.classList.add('out'); ov.classList.add('out');
      this._ovT = setTimeout(() => { panels.forEach((e) => e.classList.remove('out')); ov.classList.remove('on'); menu.style.display = 'none'; sh.style.display = 'none'; rmn.style.display = 'none'; }, 230);
    } else { ov.classList.toggle('on', !!kind); menu.style.display = kind === 'menu' ? '' : 'none'; sh.style.display = kind === 'sheet' ? '' : 'none'; rmn.style.display = (kind === 'rmenu' || kind === 'more') ? '' : 'none'; }
    this._ovK = kind;
    const T = (i, on) => { [i, 'bn_' + i].forEach((id) => { const e = this.shadowRoot.getElementById(id); if (e) e.classList.toggle('on', on); }); }; T('dmenu', kind === 'menu' || kind === 'more'); T('drm', kind === 'rmenu'); T('dlt', kind === 'sheet' && this._shF === 'lights');
    if (!kind) { this._shF = null; this.shadowRoot.getElementById('root').classList.remove('shso'); }
    this._pBusy();
  }
  _pMenu(small) {
    const f2 = (x) => x.toFixed(2).replace('.', ','), NW = (() => { try { return this._scNews('home') || {}; } catch (e) { return {}; } })(), skn = (() => { try { return this._skNew() || 0; } catch (e) { return 0; } })();
    const fu = (PC.fuel || []).map(([nm, dd, jj]) => { const pd = this._n(dd), pj = this._n(jj); if (pd === null) return ''; const df = pj === null ? 0 : pj - pd; return `<div class="fu gl"><small>${esc(nm)}</small><b>${f2(pd)}<em style="font-size:10px;opacity:.6"> zł</em></b><span class="${df > .004 ? 'up' : df < -.004 ? 'dn' : ''}">${Math.abs(df) > .004 ? (df > 0 ? '▲ ' : '▼ ') + f2(pj) : 'bez zmian'}</span></div>`; }).join('');
    const hs = this._pHs(), cols = [hs.a, hs.b, hs.c, '#ffb340', '#3fe0a5', '#67b8ff'];
    const L = [['mdi:school-outline', 'Szkoła', 'szkola', skn > 0], ['mdi:weather-partly-cloudy', 'Pogoda', 'pogoda'], ['mdi:calendar-month-outline', 'Kalendarz', 'kalendarz'], ['mdi:thermometer', 'Klimat', 'klimat'], ['mdi:leaf', 'Powietrze', 'powietrze'],
      ['mdi:battery-heart-variant', 'Baterie', 'baterie', !!NW.baterie], ['mdi:play-box-outline', 'Multimedia', 'multimedia']];
    if (this._radioAvail()) L.push(['mdi:radio', 'Radio', 'radio', !!NW.radioPlay]);
    L.push(['mdi:television-guide', 'Program TV', 'tv']);
    if (this._pTdLists().length) L.push(['mdi:format-list-checks', 'Zadania', 'zadania']);
    if (PC.guard && PC.guard.length) L.push(['mdi:shield-lock-outline', 'Aurora Guard', 'guard']);
    if (this._pClimates().length) L.push(['mdi:thermostat', 'Ogrzewanie', 'ogrzewanie', this._pClimates().some((e) => this._hass.states[e].attributes.hvac_action === 'heating')]);
    if (this._pEnOn()) L.push(['mdi:lightning-bolt-circle', 'Energia', 'energia']);
    if (this._pVacs().length) L.push(['mdi:robot-vacuum', 'Odkurzacz', 'odkurzacz', this._pVacs().some((e) => ['cleaning', 'returning'].includes(this._s(e)))]);
    if (this._pCovers().length) L.push(['mdi:gate', 'Zasłony i bramy', 'bramy', this._pCovers().some((c) => /^(open|opening|closing)$/.test(this._hass.states[c.e].state) && c.k !== 'curtain')]);
    L.push(['mdi:text-box-search-outline', 'Historia', 'historia', !!NW.dziennik], ['mdi:robot-outline', 'Automatyzacje', 'automatyzacje'], ['mdi:server', 'Serwer', 'serwer']);
    if (PC.f1 && PC.f1.on) L.push(['mdi:flag-checkered', 'Formuła 1', 'f1', !!NW.f1]);
    L.push(['mdi:creation', 'Asystent', 'asystent'], ['mdi:cog-outline', 'Ustawienia', 'ustawienia'], ['mdi:home-assistant', 'Menu HA', 'hamenu']);
    { const nv = this._pNav(), dk = this._pDockIds(), IN = this._tb ? (nv.tdock ? dk.concat(['asystent', 'kalendarz', 'ustawienia']) : ['szkola', 'pogoda', 'kalendarz', 'klimat', 'powietrze', 'multimedia', 'radio', 'asystent', 'ustawienia', 'historia']) : dk;
      for (let i = L.length - 1; i >= 0; i--) if (IN.indexOf(L[i][2]) >= 0) L.splice(i, 1);   /* widoki z docka nie powtarzaja sie w menu */
      if (Array.isArray(nv.menu)) { const keep = (id) => nv.menu.indexOf(id) >= 0 || id === 'ustawienia' || id === 'hamenu'; for (let i = L.length - 1; i >= 0; i--) if (!keep(L[i][2])) L.splice(i, 1); const ix = (id) => { const k = nv.menu.indexOf(id); return k < 0 ? 900 : k; }; L.sort((a, b) => ix(a[2]) - ix(b[2])); } }
    if (small) {
      this.shadowRoot.getElementById('rmn').innerHTML = '<h3>Więcej</h3>' + (fu && !(this._tb && this._pStyle() === 'bento') ? `<div class="fl3" style="margin-bottom:14px">${fu}</div>` : '') + `<div class="rg">${L.map((x, i) => `<button class="rt" style="--i:${i};--rc:${cols[i % cols.length]}" data-a="go" data-go="${esc(x[2])}"><span class="ri"><ha-icon icon="${x[0]}"></ha-icon>${x[3] ? '<i class="od"></i>' : ''}</span><span><b>${esc(x[1])}</b></span></button>`).join('')}</div>`;
      this._pOv('more'); return;
    }
    this.shadowRoot.getElementById('menu').innerHTML = (fu ? `<h3>Paliwa (maks.)</h3><div class="fl3">${fu}</div>` : '') + `<h3 style="margin-top:18px">Wszystko inne</h3><div class="bub">${L.map((x, i) => `<button class="bu" style="--i:${i};--bc:${cols[i % cols.length]}" data-a="go" data-go="${esc(x[2])}"><span class="bi"><ha-icon icon="${x[0]}"></ha-icon>${x[3] ? '<i></i>' : ''}</span><span>${esc(x[1])}</span></button>`).join('')}</div>`;
    this._pOv('menu');
  }
  _pRoomsMenu() {
    const rooms = this._roomsL(), hs = this._pHs();
    this.shadowRoot.getElementById('rmn').innerHTML = `<h3>Pomieszczenia</h3><div class="rg">${rooms.map((r, i) => { const p = this._pal(r.c), t = r.t ? this._n(r.t) : null, lx = r.lux ? this._n(r.lux) : null, on = r.occ && this._s(r.occ) === 'on';
      const lon = (r.dev || []).filter((x) => /^(light|switch)\./.test(x[0]) && this._s(x[0]) === 'on').length;
      return `<button class="rt" style="--i:${i};--rc:${p[1]}" data-a="room" data-r="${esc(r.id)}"><span class="ri"><ha-icon icon="${r.icon || 'mdi:home'}"></ha-icon></span><span><b>${esc(r.name)}</b><small>${t !== null ? t.toFixed(1).replace('.', ',') + '°C' : lx !== null ? Math.round(lx) + ' lx' : '—'}${lon ? ' · ' + lon + ' 💡' : ''}</small></span>${on ? '<i class="od"></i>' : ''}</button>`; }).join('')}
      <button class="rt all" style="--i:${rooms.length};--rc:${hs.a}" data-a="go" data-go="klimat"><span class="ri"><ha-icon icon="mdi:thermometer-lines"></ha-icon></span><span><b>Klimat w całym domu</b><small>temperatury, wilgotność, wykresy</small></span></button></div>`;
    this._pOv('rmenu');
  }
  _pMI(e) { if (!e || !this._hass || !this._hass.states[e]) return; if (/^media_player\./.test(e)) { this._mpE = e; this._pSheet('mplayer'); return; } if (/^light\./.test(e)) { this._lE = e; this._pSheet('light'); } else { this._miE = e; this._pSheet('ent'); } }   /* szczegoly encji w oknie karty */
  _pSheet(kind) {
    const sh = this.shadowRoot.getElementById('sh'); let h = '<div class="gp"></div>';
    if (kind === 'events') {
      const now = new Date(), d0 = new Date(now.getFullYear(), now.getMonth(), now.getDate()), list = (this._events || []).filter((e) => PC.cal.includes(e.cal) && e.s >= d0).slice(0, 10);
      h += '<h2>Najbliższe wydarzenia</h2>' + (list.length ? list.map((e) => { const hm = e.ad ? 'Cały dzień' : String(e.s.getHours()).padStart(2, '0') + ':' + String(e.s.getMinutes()).padStart(2, '0'), dd = Math.round((new Date(e.s.getFullYear(), e.s.getMonth(), e.s.getDate()) - d0) / 86400000);
        return `<div class="ev"><div class="dt"><span><b>${e.s.getDate()}</b><small>${MONTHS[e.s.getMonth()].slice(0, 3)}</small></span></div><div><div class="tt">${esc(e.t)}</div><div class="wn">${dd === 0 ? 'Dziś' : dd === 1 ? 'Jutro' : DAYS[e.s.getDay()]} · ${hm}</div></div></div>`; }).join('') : '<div class="empty">Brak nadchodzących wydarzeń</div>')
        + '<button class="row" data-a="go" data-go="kalendarz" style="margin-top:12px"><ha-icon icon="mdi:calendar-month-outline"></ha-icon><div><b>Cały kalendarz</b><small>najbliższe tygodnie</small></div></button>';
    } else if (kind === 'mppick') {   /* kafelek Media: wybor odtwarzacza, gdy nic nie gra */
      const L = this._mpPick || [], SN = {playing: 'gra', paused: 'wstrzymany', idle: 'bezczynny', on: 'włączony', off: 'wyłączony', standby: 'uśpiony', unavailable: 'niedostępny', unknown: 'nieznany'};
      h += '<h2>Wybierz urządzenie</h2>' + (L.length ? L.map((e) => { const o = this._hass.states[e], a = o.attributes || {}, ar = this._pArea ? this._pArea(e) : '', na = o.state === 'unavailable';
        return `<button class="row" data-a="stomi" data-e="${esc(e)}"${na ? ' style="opacity:.5"' : ''}><ha-icon icon="${esc(a.icon || (/radio/i.test(e) ? 'mdi:radio' : /tv|dekoder|stick|box/i.test(e) ? 'mdi:television' : 'mdi:speaker'))}"></ha-icon><div><b>${esc(a.friendly_name || e)}</b><small>${esc([ar, SN[o.state] || o.state].filter(Boolean).join(' · '))}</small></div></button>`; }).join('') : '<div class="empty">Brak wybranych urządzeń – zaznacz je w Managerze</div>');
    } else if (kind === 'light') {
      const e = this._lE, o = this._hass.states[e]; if (!o) return; const a = o.attributes || {}, M = a.supported_color_modes || [], on = o.state === 'on', br = a.brightness != null ? Math.round(a.brightness / 2.55) : (on ? 100 : 0);
      const hasBr = M.some((m) => m !== 'onoff'), hasCol = M.some((m) => ['hs', 'rgb', 'rgbw', 'rgbww', 'xy'].includes(m)), hasCt = M.includes('color_temp') || (hasCol && a.min_color_temp_kelvin), kmin = a.min_color_temp_kelvin || 2000, kmax = a.max_color_temp_kelvin || 6500;
      const SW = [['Czerwony', 0, 100], ['Pomarańczowy', 25, 100], ['Żółty', 50, 100], ['Zielony', 120, 100], ['Turkus', 175, 100], ['Niebieski', 220, 100], ['Fiolet', 270, 100], ['Róż', 320, 90], ['Biały', 0, 0]], hs = a.hs_color || [0, 0];
      h += `<h2>${esc(a.friendly_name || e)}</h2><div class="mpc"><button data-a="ltg" style="flex:none;width:100%;gap:8px;grid-auto-flow:column;color:${on ? 'var(--a)' : 'inherit'}"><ha-icon icon="mdi:lightbulb${on ? '-on' : '-outline'}"></ha-icon><b>${on ? 'Włączone · wyłącz' : 'Wyłączone · włącz'}</b></button></div>`
        + (hasBr ? `<div class="vc gl" style="margin-bottom:10px"><h4>Jasność <b id="lbv" style="float:right;opacity:.85">${br}%</b></h4><input type="range" min="1" max="100" value="${br || 1}" data-a="lbr" class="rng br"></div>` : '')
        + (hasCt ? `<div class="vc gl" style="margin-bottom:10px"><h4>Temperatura bieli <b id="lkv" style="float:right;opacity:.85">${a.color_temp_kelvin || ''}${a.color_temp_kelvin ? ' K' : ''}</b></h4><input type="range" min="${kmin}" max="${kmax}" step="50" value="${a.color_temp_kelvin || Math.round((kmin + kmax) / 2)}" data-a="lct" class="rng ct"><div style="display:flex;justify-content:space-between;font-size:11px;opacity:.6;margin-top:2px"><span>ciepła</span><span>zimna</span></div></div>` : '')
        + (hasCol ? `<div class="vc gl"><h4>Kolor</h4><div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:6px">${SW.map((c) => `<button data-a="lcl" data-h="${c[1]}" data-s="${c[2]}" aria-label="${c[0]}" style="width:42px;height:42px;border-radius:50%;background:${c[2] ? `hsl(${c[1]},${c[2]}%,55%)` : '#fff'};border:3px solid ${on && (c[2] === 0 ? a.color_mode === 'color_temp' || a.color_mode === 'white' : a.color_mode !== 'color_temp' && Math.abs(hs[0] - c[1]) < 12 && Math.abs(hs[1] - c[2]) < 15) ? '#fff' : 'rgba(255,255,255,.18)'};box-shadow:0 0 14px ${c[2] ? `hsl(${c[1]},${c[2]}%,55%)` : 'rgba(255,255,255,.6)'}"></button>`).join('')}</div><input type="range" min="0" max="360" value="${Math.round(hs[0])}" data-a="lhue" class="rng hue" style="margin-top:14px"></div>` : '')
        + (!hasBr && !hasCol ? '<div class="empty">To światło ma tylko włącznik</div>' : '');
    } else if (kind === 'evform') {
      const p2 = (n) => String(n).padStart(2, '0'), key = (d) => d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()), n = new Date(), h1 = Math.min(22, n.getHours() + 1), s0 = new Date(n.getFullYear(), n.getMonth(), n.getDate(), h1, 0), e0 = new Date(n.getFullYear(), n.getMonth(), n.getDate(), h1 + 1, 0);
      const cals = Object.keys(this._hass.states).filter((e) => e.startsWith('calendar.') && this._calMeta(e).create), pre = (PC.cal || []).find((c) => cals.indexOf(c) >= 0) || cals[0];
      h += `<h2>Nowe wydarzenie</h2><form id="evf" class="ef" autocomplete="off"><label>Tytuł<input id="ef_t" type="text" maxlength="120" placeholder="np. Wizyta u lekarza"></label>
        <label>Kalendarz<select id="ef_c">${cals.map((c) => `<option value="${esc(c)}"${c === pre ? ' selected' : ''}>${esc(this._calMeta(c).name)}</option>`).join('')}</select></label>
        <label class="ck"><input id="ef_ad" type="checkbox"> Cały dzień</label>
        <div class="tw"><label>Od<input id="ef_d1" type="date" value="${key(s0)}"></label><label class="tm">Godz.<input id="ef_t1" type="time" value="${p2(s0.getHours())}:00"></label></div>
        <div class="tw"><label>Do<input id="ef_d2" type="date" value="${key(e0)}"></label><label class="tm">Godz.<input id="ef_t2" type="time" value="${p2(e0.getHours())}:00"></label></div>
        <label>Powtarzanie<select id="ef_rep"><option value="">Nie powtarza się</option><option value="DAILY">Codziennie</option><option value="WEEKLY">Co tydzień</option><option value="MONTHLY">Co miesiąc</option><option value="YEARLY">Co rok</option></select></label>
        <div id="ef_rb" style="display:none"><div class="tw" style="grid-template-columns:auto 1fr;align-items:end"><label>Co<input id="ef_iv" type="number" min="1" max="52" value="1" style="width:76px"></label><span id="ef_ivl" style="padding-bottom:12px;opacity:.8">tydz.</span></div>
          <div id="ef_wd" class="wdr" style="display:none">${[['MO', 'Pn'], ['TU', 'Wt'], ['WE', 'Śr'], ['TH', 'Cz'], ['FR', 'Pt'], ['SA', 'So'], ['SU', 'Nd']].map((x) => `<button type="button" data-wd="${x[0]}">${x[1]}</button>`).join('')}</div>
          <label>Koniec powtarzania<select id="ef_end"><option value="">Bez końca</option><option value="d">Do daty…</option></select></label><label id="ef_ul" style="display:none">Ostatni dzień<input id="ef_until" type="date" value="${key(new Date(s0.getFullYear(), s0.getMonth() + 3, s0.getDate()))}"></label></div>
        <label>Miejsce<input id="ef_l" type="text" maxlength="120"></label><label>Opis<input id="ef_o" type="text" maxlength="300"></label>
        <div id="ef_m" class="efm"></div><div class="tw"><button type="button" class="btn2" data-a="closeov">Anuluj</button><button type="submit" class="btn2 pri2">Zapisz</button></div></form>`;
    } else if (kind === 'msg') {
      const r = (PC.rooms || []).find((x) => x.id === this._msgRoom); if (!r || !r.msg) return;
      let H = {}; try { H = JSON.parse(localStorage.getItem('pastel_msg_hist') || '{}'); } catch (e) { H = {}; } const hist = (H[r.id] || []).slice(0, 5); let ascii = false; try { ascii = localStorage.getItem('pastel_msg_ascii') === '1'; } catch (e) { /* ignore */ }
      const QK = ['Obiad gotowy', 'Czas do szkoły', 'Pora spać', 'Zejdź na dół', 'Posprzątaj pokój', 'Zadzwoń do domu'];
      h += `<h2>Wiadomość na panel · ${esc(r.name)}</h2><form id="msf" class="ef" autocomplete="off"><label>Treść<textarea id="mt" maxlength="200" rows="3" placeholder="Wpisz wiadomość…"></textarea></label><div class="mcnt" id="mc">0 / 200</div>
        <div class="chq">${QK.map((x) => `<button type="button" data-q="${esc(x)}">${esc(x)}</button>`).join('')}</div>
        ${hist.length ? `<div class="sub" style="font-size:12px;opacity:.65;margin-top:10px">Ostatnio wysłane</div><div class="chq">${hist.map((x) => `<button type="button" data-q="${esc(x)}">${esc(x)}</button>`).join('')}</div>` : ''}
        <label class="ck"><input id="ma" type="checkbox" ${ascii ? 'checked' : ''}> Zamień polskie znaki na bezogonkowe</label>
        <div id="mm" class="efm"></div><div class="tw"><button type="button" class="btn2" data-a="closeov">Anuluj</button><button type="submit" class="btn2 pri2">Wyślij</button></div></form>`;
    } else if (kind === 'lights') {
      const LP = this._pLP || [], nOn = LP.filter((x) => this._s(x[0]) === 'on').length;
      h += `<h2>Światła · ${nOn ? nOn + ' włączone' : 'zgaszone'}</h2><button class="row${nOn ? ' on' : ''}" data-a="lightsoff" style="margin-bottom:10px"><ha-icon icon="mdi:lightbulb-off-outline"></ha-icon><div><b>Zgaś wszystkie światła</b><small>${nOn ? nOn + ' włączone' : 'wszystko zgaszone'}</small></div></button><div class="lts" style="padding:0">${LP.map((x) => `<button class="lp${this._s(x[0]) === 'on' ? ' on' : ''}" data-a="tg" data-e="${esc(x[0])}"><ha-icon icon="${x[2] || 'mdi:lightbulb-outline'}"></ha-icon><span><b>${esc(x[1])}</b>${(x[3] || this._pBp(x[0])) ? `<small>${this._pBp(x[0]) ? `<em class="bp">${this._pBp(x[0])}</em>` : ''}${x[3] && this._pBp(x[0]) ? ' · ' : ''}${esc(x[3] || '')}</small>` : ''}</span></button>`).join('')}</div>`;
    } else if (kind === 'evdel') {
      const e = this._pEvSel; if (!e) return; const rec = !!e.rid, hm = e.ad ? 'cały dzień' : String(e.s.getHours()).padStart(2, '0') + ':' + String(e.s.getMinutes()).padStart(2, '0');
      h += `<h2>Usunąć wydarzenie?</h2><div class="vc gl"><b>${esc(e.t)}</b><div style="opacity:.75;font-size:13px;margin-top:4px">${e.s.getDate()} ${MONTHS[e.s.getMonth()]} · ${hm}${rec ? ' · wydarzenie cykliczne' : ''}</div></div>`
        + (rec ? `<button class="row" data-a="evdo" data-m="one"><ha-icon icon="mdi:calendar-remove-outline"></ha-icon><div><b>Tylko to wystąpienie</b><small>pozostałe zostają</small></div></button><button class="row" data-a="evdo" data-m="future"><ha-icon icon="mdi:calendar-arrow-right"></ha-icon><div><b>To i kolejne</b><small>wcześniejsze zostają</small></div></button><button class="row" data-a="evdo" data-m="all" style="border-color:#ff8a9a66"><ha-icon icon="mdi:calendar-remove" style="color:#ff8a9a"></ha-icon><div><b>Całą serię</b><small>wszystkie wystąpienia</small></div></button>`
          : `<button class="row" data-a="evdo" data-m="all" style="border-color:#ff8a9a66"><ha-icon icon="mdi:trash-can-outline" style="color:#ff8a9a"></ha-icon><div><b>Usuń wydarzenie</b><small>nieodwracalne</small></div></button>`)
        + '<button class="row" data-a="closeov"><ha-icon icon="mdi:close"></ha-icon><div><b>Anuluj</b></div></button>';
    } else if (kind === 'guardapps') {
      const id = this._gdId, g = (PC.guard || []).find((x) => x.id === id) || {name: id}, ap = ((this._hass.states['sensor.aurora_guard_' + id + '_apps'] || {attributes: {}}).attributes.apps) || [], md = this._gdMode === 'allow' ? 'allow' : 'block', items = ((this._pGd || {})[id + (md === 'allow' ? '_ok' : '')] || {}).items || [];
      const bl = new Set(items.filter((i) => i.status === 'needs_action' && String(i.summary).split('|').length < 3).map((i) => String(i.summary).split('|')[0].trim())), L = ap.slice().sort((x, y) => (bl.has(y.p) - bl.has(x.p)) || String(x.n).localeCompare(String(y.n), 'pl'));
      h += `<h2>${esc(g.name)} · ${md === 'allow' ? 'dozwolone przy blokadzie telefonu' : 'aplikacje do blokowania'}</h2><div class="note" style="font-size:12px;opacity:.7;margin:-4px 0 8px">${md === 'allow' ? 'Telefon, SMS i kontakty są zawsze dozwolone. Tu dodaj inne aplikacje, które mają działać, gdy włączony jest „Cały telefon”.' : 'Zaznaczone aplikacje są blokowane, gdy włączona jest „Blokada aplikacji” (ręcznie albo trybem auto).'}</div>`
        + (L.length ? `<input id="gdq" type="text" placeholder="Szukaj aplikacji…" style="width:100%;box-sizing:border-box;margin-bottom:10px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);border-radius:12px;padding:10px 12px;color:inherit;font:inherit">`
          + L.map((x) => `<button class="row${bl.has(x.p) ? ' on' : ''}" data-q="${esc((x.n + ' ' + x.p).toLowerCase())}" data-a="gdapp" data-g="${esc(id)}" data-m="${md}" data-p="${esc(x.p)}" data-n="${esc(x.n)}"><ha-icon icon="${bl.has(x.p) ? (md === 'allow' ? 'mdi:check-circle' : 'mdi:lock') : (md === 'allow' ? 'mdi:circle-outline' : 'mdi:lock-open-variant-outline')}"></ha-icon><div><b>${esc(x.n)}</b><small>${esc(x.p)}</small></div><span class="sw"></span></button>`).join('')
          : '<div class="vc gl"><div class="empty">Brak listy aplikacji – zainstaluj i uruchom Aurora Guard na telefonie.</div></div>');
    } else if (kind === 'gpin') {
      const n = this._pPin().length, b = this._pinBuf || '';
      h += `<h2>Aurora Guard · kod rodzica</h2><div id="pind" class="pind">${'●'.repeat(b.length)}${'○'.repeat(Math.max(0, n - b.length))}</div><div class="pk">${['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del'].map((d) => d === '' ? '<span></span>' : `<button type="button" data-a="pinkey" data-v="${d}">${d === 'del' ? '⌫' : d}</button>`).join('')}</div><div class="note" style="text-align:center;font-size:12px;opacity:.65;margin-top:12px">Kod odblokowuje pełne sterowanie telefonami dzieci do wyjścia z widoku (maks. 10 min).</div>`;
    } else if (kind === 'glim') {
      const id = this._gdId, g = (PC.guard || []).find((x) => x.id === id) || {name: id}, ap = ((this._hass.states['sensor.aurora_guard_' + id + '_apps'] || {attributes: {}}).attributes.apps) || [], items = (((this._pGd || {})[id] || {}).items || []).filter((i) => i.status === 'needs_action' && String(i.summary).split('|').length >= 3);
      const nm = (p) => { const a = ap.find((x) => x.p === p); return a ? a.n : p; }, used = new Set(items.map((i) => String(i.summary).split('|')[0].trim()));
      h += `<h2>${esc(g.name)} · limity czasu</h2><div class="note" style="font-size:12px;opacity:.7;margin:-4px 0 8px">Dzienny limit czasu w aplikacji. Po wyczerpaniu (z bonusem od rodzica) aplikacja się blokuje. Telefon musi mieć włączony „Dostęp do danych o użyciu”.</div>`
        + (items.length ? items.map((i) => { const q = String(i.summary).split('|'), mn = parseInt(q[2], 10) || 0; return `<div class="td"><span class="tt">${esc(q[1] || nm(q[0]))}<small style="display:block;opacity:.65">${mn >= 60 ? Math.floor(mn / 60) + ' godz. ' + (mn % 60 ? mn % 60 + ' min' : '') : mn + ' min'} dziennie</small></span><button class="tc" data-a="glimm" data-g="${esc(id)}" data-u="${esc(i.uid || i.summary)}" data-s="${esc(i.summary)}" data-d="-15" aria-label="Mniej"><ha-icon icon="mdi:minus"></ha-icon></button><button class="tc" data-a="glimm" data-g="${esc(id)}" data-u="${esc(i.uid || i.summary)}" data-s="${esc(i.summary)}" data-d="15" aria-label="Więcej"><ha-icon icon="mdi:plus"></ha-icon></button><button class="tx" data-a="glimx" data-g="${esc(id)}" data-u="${esc(i.uid || i.summary)}" aria-label="Usuń"><ha-icon icon="mdi:trash-can-outline"></ha-icon></button></div>`; }).join('') : '<div class="empty">Brak limitów</div>')
        + (ap.length ? `<h4 style="margin:14px 0 6px">Dodaj limit</h4><div class="ef"><select id="gl_app">${ap.filter((x) => !used.has(x.p)).slice().sort((x, y) => String(x.n).localeCompare(String(y.n), 'pl')).map((x) => `<option value="${esc(x.p)}" data-n="${esc(x.n)}">${esc(x.n)}</option>`).join('')}</select><select id="gl_min" style="margin-top:8px">${[15, 30, 45, 60, 90, 120, 180].map((m) => `<option value="${m}"${m === 60 ? ' selected' : ''}>${m >= 60 ? m / 60 + ' godz.' : m + ' min'} dziennie</option>`).join('')}</select><div class="tw" style="margin-top:10px"><button class="btn2 pri2" data-a="glimadd" data-g="${esc(id)}">Dodaj limit</button></div></div>` : '<div class="vc gl"><div class="empty">Brak listy aplikacji – uruchom Aurora Guard na telefonie.</div></div>');
    } else if (kind === 'gcfg') {
      const id = this._gdId, g = (PC.guard || []).find((x) => x.id === id) || {name: id}, c = this._gcfg || {}, row = (l, v) => `<div class="vc gl" style="margin:8px 0"><small style="opacity:.7">${l}</small><div style="display:flex;align-items:center;gap:8px;margin-top:4px"><b style="flex:1;word-break:break-all;font-size:15px;user-select:all">${esc(v)}</b><button class="tc" data-a="gcopy" data-v="${esc(v)}" aria-label="Kopiuj"><ha-icon icon="mdi:content-copy"></ha-icon></button></div></div>`;
      h += `<h2>${esc(g.name)} · dane do konfiguracji telefonu</h2><div class="note" style="font-size:12px;opacity:.7;margin:-4px 0 8px">Wpisz w aplikacji Aurora Guard (Ustawienia). Identyfikator webhooka traktuj jak hasło.</div>`
        + row('Identyfikator telefonu', id) + (c.loading ? '<div class="empty">Pobieram…</div>' : c.hook ? row('Identyfikator webhooka', c.hook) : `<div class="empty">${esc(c.err || 'Brak danych')}</div>`)
        + row('Kod otwierający aplikację (gdy ikona jest ukryta) – wpisz w aplikacji Telefon', '*#*#4827#*#*')
        + '<div class="note" style="font-size:12px;opacity:.65;margin-top:8px">Adres Home Assistanta wpisz własny (zewnętrzny i wewnętrzny). Token: Profil konta AuroraGuard → Zabezpieczenia → Długoterminowe tokeny dostępu.</div>';
    } else if (kind === 'gmsg') {
      const id = this._gdId, g = (PC.guard || []).find((x) => x.id === id) || {name: id}, QK = ['Obiad gotowy', 'Wracaj do domu', 'Zadzwoń do mnie', 'Pora spać', 'Odłóż telefon i odrób lekcje'];
      h += `<h2>Wiadomość na telefon · ${esc(g.name)}</h2><form id="gmf" class="ef" autocomplete="off"><label>Treść<textarea id="gmt" maxlength="200" rows="3" placeholder="Wpisz wiadomość…"></textarea></label><div class="chq">${QK.map((x) => `<button type="button" data-q="${esc(x)}">${esc(x)}</button>`).join('')}</div><div id="gmm" class="efm"></div><div class="tw"><button type="button" class="btn2" data-a="closeov">Anuluj</button><button type="submit" class="btn2 pri2">Wyślij</button></div></form>`;
    } else if (kind === 'mplayer') {   /* odtwarzacz: okladka, co gra, sterowanie */
      const e = this._mpE, H = this._hass, o = H.states[e]; if (!o) return; const a = o.attributes || {}, off = ['off', 'unavailable', 'unknown', 'standby'].includes(o.state), pl = o.state === 'playing';
      const pic = a.entity_picture && !off ? (H.hassUrl ? H.hassUrl(a.entity_picture) : a.entity_picture) : '', dur = +a.media_duration || 0, pos0 = +a.media_position || 0, upd = a.media_position_updated_at ? new Date(a.media_position_updated_at).getTime() : Date.now();
      const pos = Math.min(dur || 1e9, pos0 + (pl ? (Date.now() - upd) / 1000 : 0)), mm = (x) => { x = Math.max(0, Math.floor(x)); const h2 = Math.floor(x / 3600), m2 = Math.floor(x % 3600 / 60), s2 = x % 60; return (h2 ? h2 + ':' + String(m2).padStart(2, '0') : m2) + ':' + String(s2).padStart(2, '0'); };
      const vol = a.volume_level != null ? Math.round(a.volume_level * 100) : null, rp = a.repeat, sh = a.shuffle, st0 = {playing: 'odtwarza', paused: 'pauza', idle: 'bezczynny', off: 'wyłączony', standby: 'czuwanie', on: 'włączony', buffering: 'buforuje…', unavailable: 'niedostępny'}[o.state] || o.state;
      h += `<div class="mpw">${pic ? `<div class="mpbg" style="background-image:url('${esc(pic)}')"></div>` : ''}<div class="mpart${pic ? '' : ' e'}"${pic ? ` style="background-image:url('${esc(pic)}')"` : ''}>${pic ? '' : `<ha-icon icon="${esc(a.icon || 'mdi:music-circle-outline')}"></ha-icon>`}</div>
        <div class="mpin"><small>${esc(a.friendly_name || e)} · ${esc(st0)}${a.app_name ? ' · ' + esc(a.app_name) : ''}</small><b class="st-mq"><span>${esc(off ? 'Nic nie gra' : (a.media_title || a.media_channel || a.app_name || st0))}</span></b><span class="st-mq"><span>${esc(off ? '' : [a.media_artist || a.media_album_artist, a.media_album_name].filter(Boolean).join(' · '))}</span></span></div>
        ${dur ? `<div class="mppr" data-dur="${dur}" data-pos="${pos0}" data-upd="${upd}" data-pl="${pl ? 1 : 0}"><i style="width:${(Math.min(pos0, dur) / dur * 100).toFixed(1)}%"></i></div><div class="mpti"><span class="mpt0">${mm(pos0)}</span><span>${mm(dur)}</span></div>` : ''}
        <div class="mpctl">${sh != null ? `<button class="sm${sh ? ' on' : ''}" data-a="mpsh" data-e="${esc(e)}" data-v="${sh ? 0 : 1}" aria-label="Losowo"><ha-icon icon="mdi:shuffle-variant"></ha-icon></button>` : ''}<button data-a="stomp" data-s="media_previous_track" data-e="${esc(e)}" aria-label="Poprzedni"><ha-icon icon="mdi:skip-previous"></ha-icon></button><button class="pp" data-a="mpp" data-e="${esc(e)}" aria-label="Odtwarzaj / pauza"><ha-icon icon="${pl ? 'mdi:pause' : 'mdi:play'}"></ha-icon></button><button data-a="stomp" data-s="media_next_track" data-e="${esc(e)}" aria-label="Następny"><ha-icon icon="mdi:skip-next"></ha-icon></button>${rp != null ? `<button class="sm${rp && rp !== 'off' ? ' on' : ''}" data-a="mprp" data-e="${esc(e)}" data-v="${rp === 'off' ? 'all' : rp === 'all' ? 'one' : 'off'}" aria-label="Powtarzaj"><ha-icon icon="${rp === 'one' ? 'mdi:repeat-once' : rp === 'all' ? 'mdi:repeat' : 'mdi:repeat-off'}"></ha-icon></button>` : ''}</div>
        ${vol != null ? `<div class="mpvol"><button data-a="mpmu" data-e="${esc(e)}" data-v="${a.is_volume_muted ? 0 : 1}" aria-label="Wycisz"><ha-icon icon="${a.is_volume_muted ? 'mdi:volume-off' : vol < 35 ? 'mdi:volume-low' : 'mdi:volume-high'}"></ha-icon></button><input type="range" class="rng" min="0" max="100" value="${vol}" data-stsl="${esc(e)}"><em>${vol}%</em></div>` : ''}
        <div class="mpft">${Array.isArray(a.source_list) && a.source_list.length ? `<select data-stsrc="${esc(e)}"><option value="">Źródło${a.source ? ': ' + esc(a.source) : ''}</option>${a.source_list.slice(0, 60).map((x) => `<option value="${esc(x)}"${x === a.source ? ' selected' : ''}>${esc(x)}</option>`).join('')}</select>` : '<span></span>'}<button data-a="stomp" data-s="${off ? 'turn_on' : 'turn_off'}" data-e="${esc(e)}" aria-label="Zasilanie" class="${off ? '' : 'on'}"><ha-icon icon="mdi:power"></ha-icon></button></div></div>
        <button class="row" data-a="hami" data-e="${esc(e)}" style="margin-top:10px"><ha-icon icon="mdi:home-assistant"></ha-icon><div><b>Pełne szczegóły w Home Assistant</b><small>grupowanie, przeglądanie multimediów</small></div></button>`;
      clearInterval(this._mpT); this._mpT = setInterval(() => { const pr = this.shadowRoot.querySelector('#sh .mppr'); if (!pr || this._shF !== 'mplayer') { clearInterval(this._mpT); this._mpT = null; return; } if (pr.dataset.pl !== '1') return; const d2 = +pr.dataset.dur, p2 = Math.min(d2, +pr.dataset.pos + (Date.now() - +pr.dataset.upd) / 1000), i2 = pr.firstElementChild, t2 = this.shadowRoot.querySelector('#sh .mpt0'); if (i2) i2.style.width = (p2 / d2 * 100).toFixed(1) + '%'; if (t2) { const x = Math.floor(p2), h3 = Math.floor(x / 3600), m3 = Math.floor(x % 3600 / 60); t2.textContent = (h3 ? h3 + ':' + String(m3).padStart(2, '0') : m3) + ':' + String(x % 60).padStart(2, '0'); } }, 1000);
      setTimeout(() => { if (this._pStoMq) this._pStoMq(); }, 60);
    } else if (kind === 'ent') {   /* szczegoly encji w oknie (zamiast okna Home Assistanta) */
      const e = this._miE, H = this._hass, o = H.states[e]; if (!o) return; const a = o.attributes || {}, dom = e.split('.')[0], on = ['on', 'open', 'playing', 'home', 'unlocked', 'heat', 'cool', 'auto'].includes(o.state);
      let st0 = o.state; try { if (H.formatEntityState) st0 = H.formatEntityState(o); } catch (x) { /* ignore */ }
      const ic = a.icon || ({light: 'mdi:lightbulb', switch: 'mdi:toggle-switch-outline', sensor: 'mdi:gauge', binary_sensor: 'mdi:checkbox-blank-circle-outline', cover: 'mdi:curtains', climate: 'mdi:thermostat', media_player: 'mdi:speaker', lock: 'mdi:lock', person: 'mdi:account', camera: 'mdi:cctv', fan: 'mdi:fan', vacuum: 'mdi:robot-vacuum', script: 'mdi:script-text-outline', scene: 'mdi:palette-outline', automation: 'mdi:robot-outline', timer: 'mdi:timer-outline'})[dom] || 'mdi:information-outline';
      const ago = this._pAuAgo ? this._pAuAgo(o.last_changed) : '', area = this._pArea ? this._pArea(e) : '', btn = (aa, lab, icn, extra) => `<button class="row" ${aa}${extra || ''}><ha-icon icon="${icn}"></ha-icon><div><b>${lab}</b></div></button>`;
      h += `<h2 style="display:flex;align-items:center;gap:10px"><ha-icon icon="${esc(ic)}" style="color:${on ? 'var(--a)' : 'inherit'}"></ha-icon>${esc(a.friendly_name || e)}</h2>
        <div class="vc gl" style="margin-bottom:10px"><div style="display:flex;align-items:baseline;gap:10px;flex-wrap:wrap"><b style="font-size:30px;font-weight:300">${esc(st0)}</b><small style="opacity:.7">${esc([area, ago ? 'zmiana ' + ago : ''].filter(Boolean).join(' · '))}</small></div></div>`;
      let ctl = '';
      if (['switch', 'input_boolean', 'fan', 'automation', 'siren', 'humidifier'].includes(dom)) ctl = btn(`data-a="tg" data-e="${esc(e)}"`, on ? 'Wyłącz' : 'Włącz', on ? 'mdi:toggle-switch' : 'mdi:toggle-switch-off-outline');
      else if (['script', 'scene', 'button', 'input_button'].includes(dom)) ctl = btn(`data-a="stotog" data-e="${esc(e)}"`, 'Uruchom', 'mdi:play');
      else if (dom === 'lock') ctl = btn(`data-a="stotog" data-e="${esc(e)}"`, o.state === 'locked' ? 'Otwórz zamek' : 'Zamknij zamek', o.state === 'locked' ? 'mdi:lock-open-variant-outline' : 'mdi:lock');
      else if (dom === 'cover') ctl = `<div class="mpc"><button data-a="cvr" data-s="open_cover" data-e="${esc(e)}"><ha-icon icon="mdi:arrow-up"></ha-icon></button><button data-a="cvr" data-s="stop_cover" data-e="${esc(e)}"><ha-icon icon="mdi:stop"></ha-icon></button><button data-a="cvr" data-s="close_cover" data-e="${esc(e)}"><ha-icon icon="mdi:arrow-down"></ha-icon></button></div>` + (a.current_position != null ? `<div class="vc gl"><h4>Położenie <b style="float:right">${a.current_position}%</b></h4><input type="range" class="rng" min="0" max="100" value="${a.current_position}" data-stsl="${esc(e)}"></div>` : '');
      else if (dom === 'climate') ctl = `<div class="vc gl" style="display:flex;align-items:center;justify-content:space-between;gap:10px"><button class="row" style="width:auto;margin:0" data-a="stoct" data-e="${esc(e)}" data-d="-0.5">−</button><div style="text-align:center"><b style="font-size:34px;font-weight:300">${a.temperature != null ? String(a.temperature).replace('.', ',') + '°' : '—'}</b><small style="display:block;opacity:.7">teraz ${a.current_temperature != null ? String(a.current_temperature).replace('.', ',') + '°' : '—'}</small></div><button class="row" style="width:auto;margin:0" data-a="stoct" data-e="${esc(e)}" data-d="0.5">+</button></div>`;
      else if (dom === 'media_player') ctl = `<div class="mpc"><button data-a="stomp" data-s="media_previous_track" data-e="${esc(e)}"><ha-icon icon="mdi:skip-previous"></ha-icon></button><button data-a="mpp" data-e="${esc(e)}"><ha-icon icon="${o.state === 'playing' ? 'mdi:pause' : 'mdi:play'}"></ha-icon></button><button data-a="stomp" data-s="media_next_track" data-e="${esc(e)}"><ha-icon icon="mdi:skip-next"></ha-icon></button></div>` + (a.volume_level != null ? `<div class="vc gl"><h4>Głośność <b style="float:right">${Math.round(a.volume_level * 100)}%</b></h4><input type="range" class="rng" min="0" max="100" value="${Math.round(a.volume_level * 100)}" data-stsl="${esc(e)}"></div>` : '');
      else if (['input_number', 'number'].includes(dom)) ctl = `<div class="vc gl"><h4>Wartość <b style="float:right">${esc(o.state)}</b></h4><input type="range" class="rng" min="${a.min != null ? a.min : 0}" max="${a.max != null ? a.max : 100}" step="${a.step || 1}" value="${parseFloat(o.state) || 0}" data-stsl="${esc(e)}"></div>`;
      else if (dom === 'camera' && a.entity_picture) ctl = `<div class="vc gl" style="padding:0;overflow:hidden"><img src="${esc(H.hassUrl ? H.hassUrl(a.entity_picture) : a.entity_picture)}" style="width:100%;display:block" alt=""></div>`;
      if (['unavailable', 'unknown'].includes(o.state) && dom !== 'camera') ctl = '';
      const num = parseFloat(o.state), hist = ['sensor', 'input_number', 'number'].includes(dom) && !isNaN(num) && /^-?[0-9.]+$/.test(String(o.state)) ? `<div class="vc gl"><h4>Ostatnie 24 h</h4>${this._pSpark(this._pHistPts(e), 'var(--a)', 1, a.unit_of_measurement ? ' ' + a.unit_of_measurement : '')}</div>` : '';
      const SKIP = ['friendly_name', 'icon', 'entity_picture', 'supported_features', 'supported_color_modes', 'attribution', 'device_class', 'state_class', 'unit_of_measurement', 'restored', 'editable', 'id', 'entity_id', 'hs_color', 'rgb_color', 'xy_color', 'effect_list', 'source_list', 'sound_mode_list', 'preset_modes', 'hvac_modes', 'fan_modes', 'swing_modes', 'options', 'user_id', 'device_trackers', 'context_id', 'access_token'];
      const fa = (k) => { try { return H.formatEntityAttributeName ? H.formatEntityAttributeName(o, k) : k; } catch (x) { return k; } }, fv = (k) => { try { return H.formatEntityAttributeValue ? H.formatEntityAttributeValue(o, k) : String(a[k]); } catch (x) { return String(a[k]); } };
      const at = Object.keys(a).filter((k) => !SKIP.includes(k) && a[k] !== null && a[k] !== '' && typeof a[k] !== 'object').slice(0, 14).map((k) => `<div class="kvl"><span>${esc(fa(k))}</span><b>${esc(String(fv(k)).slice(0, 60))}</b></div>`).join('');
      h += ctl + hist + (at ? `<div class="vc gl"><h4>Atrybuty</h4>${at}</div>` : '') + `<button class="row" data-a="hami" data-e="${esc(e)}" style="margin-top:6px"><ha-icon icon="mdi:home-assistant"></ha-icon><div><b>Pełne szczegóły w Home Assistant</b><small>historia, ustawienia encji</small></div></button>`;
    } else if (kind === 'status') {
      const iss = this._issues(), key = (i) => i.cat + '|' + i.text;
      h += '<h2>Puls domu</h2>' + (this._pM || []).map((m, mi) => { const k = 'M|' + mi, det = (m.det || []).map((x) => `<div class="kvl"><span>${esc(x[0])}</span><b>${esc(x[1])}</b></div>`).join('');
          return `<div class="iw${this._pExp.has(k) ? ' open' : ''}"><button class="row" data-a="exp" data-k="${k}"><ha-icon icon="${m.ic}" style="color:${m.col}"></ha-icon><div><b>${m.t}</b><small>${esc(m.v)}</small></div><ha-icon class="chev" icon="mdi:chevron-down"></ha-icon></button><div class="det">${det || '<p>Brak szczegółów.</p>'}</div></div>`; }).join('')
        + (iss.length ? '<h2 style="margin-top:16px;font-size:15px;opacity:.85">Uwagi — dotknij, aby rozwinąć</h2>' + iss.map((i) => { const k = key(i), det = (i.sub ? `<p>${esc(i.sub)}</p>` : '') + (i.more || []).filter((x) => x && x[1]).map((x) => `<div class="kvl"><span>${esc(x[0])}</span><b>${esc(x[1])}</b></div>`).join('');
          return `<div class="iw${this._pExp.has(k) ? ' open' : ''}"><button class="row" data-a="exp" data-k="${esc(k)}"><ha-icon icon="${i.icon}" style="color:${i.sev >= 2 ? '#ff5d73' : '#ffc24b'}"></ha-icon><div><b>${esc(i.text)}</b><small>${esc(i.cat)}${i.sub ? ' · ' + esc(String(i.sub).slice(0, 38)) : ''}</small></div><ha-icon class="chev" icon="mdi:chevron-down"></ha-icon></button><div class="det">${det || '<p>Brak dodatkowych informacji.</p>'}</div></div>`; }).join('') : '');
    }
    const live = this._ovK === 'sheet' && this._shF === kind;
    if (live && this._shH === h) return;   /* bez zmian: nie przebudowuj panelu (to powodowalo mruganie) */
    if (kind === 'status' && this._tb && this._pStyle() === 'bento') h = '<button class="bk gl shbk" data-a="closeov" aria-label="Wstecz"><ha-icon icon="mdi:arrow-left"></ha-icon></button>' + h;   /* Kafelki: Puls domu na caly ekran ze strzalka powrotu */
    this._shH = h; const y = live ? sh.scrollTop : 0; sh.innerHTML = h; this._shF = kind; sh.classList.toggle('shl', kind === 'lights'); sh.classList.toggle('shs', kind === 'status'); this.shadowRoot.getElementById('root').classList.toggle('shso', kind === 'status'); sh.classList.toggle('an', !live); if (live) { sh.scrollTop = y; return; } sh.querySelectorAll('.lp, .row, .iw, .ev, .vc, .tk, h2').forEach((el, i) => el.style.setProperty('--i', Math.min(i, 14))); this._pOv('sheet');
  }
  /* ---------- widoki ---------- */
  _pTitle(k, a) { const T = PULSE_VIEWS[k] || [k, 'mdi:information-outline']; let tt = T[0], ic = T[1]; if (k === 'studiov' && this._pStoViews) { const v = this._pStoViews().find((x) => x.id === a); if (v) { tt = v.name; ic = v.icon; } } if (k === 'pokoj') { const r = (PC.rooms || []).find((x) => x.id === a); if (r) { tt = r.name; ic = r.icon || ic; } } this.shadowRoot.getElementById('vt').innerHTML = esc(tt); this.shadowRoot.getElementById('vi').innerHTML = `<ha-icon icon="${ic}"></ha-icon>`; }
  _pPin() { const e = this._hass.states['input_text.guard_pin'], v = e && e.state && !['unknown', 'unavailable'].includes(e.state) ? String(e.state) : ''; return v; }
  _pGdEdit() { return this._pTdEdit() || !!this._gdUnl; }   /* pelny dostep do Aurora Guard: konta rodzicow albo odblokowanie kodem (do wyjscia z widoku) */
  _pPinNeeded() { return !!this._pPin() && !this._pTdEdit(); }   /* kod do widoku Aurora Guard na urzadzeniach bez prawa edycji (Tab10 = konto Panel); pytany za kazdym razem */
  _pPinAsk() { this._pinBuf = ''; this._pSheet('gpin'); }
  _pOpen(k, a) {
    if (k === 'pokoj' && this._pStoRoomVid && this._pStudio()) { const VV = (this._pStoCfg().views || {}), vid = this._pStoRoomVid(a); if (VV[vid] || (this._stEd && this._stEd.vid === vid)) { k = 'studiov'; a = vid; } }   /* Studio: pokoj z kafelkow */
    if (k === 'guard') { if (this._pPinNeeded() && !this._pPinOk) { this._pRepl = false; this._pPinAsk(); return; } this._pPinOk = false; }
    if (this._vw && (this._vw.k !== k || this._vw.a !== a)) { this._pLeaveSk(); if (this._vw.k === 'szkola') this._pSkN = null; if (!this._pRepl) this._vst.push(this._vw); }
    this._pRepl = false;
    if (!this._vw) { try { history.pushState({pulse: 1}, ''); this._pushed = true; } catch (e) { this._pushed = false; } }
    this._vw = {k, a}; this._pOv(null); this._pg.vb = null; this._radioEl = null; this._tvEl = null;
    const vw = this.shadowRoot.getElementById('vw'), rt0 = this.shadowRoot.getElementById('root'); clearTimeout(this._vwT); clearTimeout(this._vwHT); if (vw.classList.contains('on') && !vw.classList.contains('out')) { vw.classList.remove('on'); requestAnimationFrame(() => { if (this._vw) vw.classList.add('on'); }); } else { vw.classList.remove('on', 'out'); vw.classList.add('on'); }   /* bez wymuszonego przeliczenia ukladu (wolne tablety) */
    this._vwHT = setTimeout(() => { if (this._vw && rt0) rt0.classList.add('vwo'); }, 450);   /* ekran glowny pod otwartym widokiem: nie rysowany */
    this._pTitle(k, a);
    if (k === 'pogoda') this._loadForecast();
    if (k === 'szkola') { try { this._skS().forEach((q) => this._skLoad(q.k)); } catch (e) { /* ignore */ } }
    this.shadowRoot.getElementById('vb').scrollTop = 0; this._pVRender(true);
  }
  _pBack() {
    if (this._vst.length) { this._pLeaveSk(); this._pSkN = null; const p = this._vst.pop(); this._vw = p; this._pg.vb = null; this._radioEl = null; this._tvEl = null; this._pTitle(p.k, p.a); this._pVRender(true); return; }
    if (this._pushed) { try { history.back(); return; } catch (e) { /* ignore */ } }
    this._pCloseV();
  }
  _pCloseV() { if (this._ved) { this._ved = null; const sr0 = this.shadowRoot; sr0.querySelectorAll('#vw .edf, #edbar, #edph').forEach((x) => x.remove()); sr0.getElementById('root').classList.remove('ved'); } this._pVacStop(); this._gdUnl = false; clearTimeout(this._gdUnlT); this._pLeaveSk(); this._pSkN = null; this._vw = null; this._pBusy(); this._vst = []; this._pushed = false; { const vw = this.shadowRoot.getElementById('vw'); clearTimeout(this._vwT); clearTimeout(this._vwHT); { const rt1 = this.shadowRoot.getElementById('root'); if (rt1) rt1.classList.remove('vwo'); } if (vw.classList.contains('on') && !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) { vw.classList.add('out'); this._vwT = setTimeout(() => { vw.classList.remove('on', 'out'); }, 250); } else vw.classList.remove('on', 'out'); } this._pg.vb = null; this._radioEl = null; this._tvEl = null; }
  _pVRender(force) {
    if (!this._vw || !this._hass) return; if (!force && this._stEd && this._stEd.vid && this._vw.k === 'studiov') return;   /* edytor widoku Studio: bez odswiezania w trakcie edycji */ const k = this._vw.k, vb = this.shadowRoot.getElementById('vb');
    if (k === 'asystent') { if (!vb.querySelector('#chlog')) { vb.innerHTML = `<div class="chst" id="chst"><i></i>Gotowy</div><div class="chlog" id="chlog"></div><form class="askf" id="askf" autocomplete="off"><button type="button" class="mic" data-a="listen" aria-label="Mów"><ha-icon icon="mdi:microphone-message"></ha-icon></button><input id="asktx" type="text" placeholder="Napisz do asystenta…" autocomplete="off"><button type="submit" aria-label="Wyślij"><ha-icon icon="mdi:send"></ha-icon></button></form>`; this._askRefresh(true); } this._askLiveUpdate(); return; }
    vb.classList.toggle('tvm', k === 'tv');
    if (k === 'tv') {
      if (!this._tvEl || !vb.contains(this._tvEl)) {
        if (!customElements.get('tv-guide')) { vb.innerHTML = '<div class="empty">Karta „Program TV” nie jest dostępna (integracja tv_guide)</div>'; return; }
        vb.innerHTML = '<div class="tabs" id="tvg" style="margin:0 -18px 8px;padding:0 18px"></div><div id="tvhost" style="margin:0 -18px -18px"></div>'; const host = vb.querySelector('#tvhost');
        const el = document.createElement('tv-guide'); this._tvEl = el; host.appendChild(el);
        /* dymek (toast) karty bierze kolory z tla karty, ktore w motywie standardowym jest przezroczyste -> wlasne kolory przez zmienne --tvg-toast-* (toast jest w shadow root samego tv-guide) */
        const tfix = () => { const r = el.shadowRoot; if (!r || r.__tvt) return; const sb = getComputedStyle(el).getPropertyValue('--tvg-sheet-bg').trim(); const st = document.createElement('style'); st.textContent = (sb ? 'tvg-sheet{--card-background-color:' + sb + '}' : '') + '.section{background:var(--tvg-sec-bg,rgba(10,16,30,.96))!important;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);box-shadow:0 6px 10px -6px rgba(0,0,0,.35)}' + '.toast{background:var(--tvg-toast-bg,var(--primary-text-color))!important;color:var(--tvg-toast-fg,var(--card-background-color))!important;border:1px solid var(--tvg-toast-bd,transparent);box-shadow:var(--tvg-toast-sh,none)}'; r.appendChild(st); r.__tvt = 1; };
        [0, 400, 1500].forEach((t) => setTimeout(tfix, t));
        (this._tvCfg ? Promise.resolve(this._tvCfg) : (this._config && this._config.tv ? Promise.resolve(this._config.tv) : fetch('/local/jarvis/tv-guide-config.json?_=' + Date.now()).then((r) => r.json()))).then((c) => { this._tvCfg = c; this._pTvApply(); }).catch(() => { host.innerHTML = '<div class="empty">Brak konfiguracji Programu TV</div>'; });
      } else { this._tvEl.hass = this._hass; }
      return;
    }
    if (k === 'radio') { if (!this._radioEl || !vb.contains(this._radioEl)) { vb.innerHTML = '<div id="radiohost"></div>'; const el = document.createElement('radio-pl-card'); try { el.setConfig(Object.assign({title: ''}, (PC.radioPlayers || []).length ? {players: PC.radioPlayers} : {})); } catch (e) { vb.innerHTML = '<div class="empty">Integracja radio_pl nie jest dostępna</div>'; return; } this._radioEl = el; vb.firstChild.appendChild(el); } this._radioEl.hass = this._hass; return; }
    if (k === 'automatyzacje') {
      if (!vb.querySelector('#aul')) { vb.innerHTML = `<div class="au-q"><ha-icon icon="mdi:magnify"></ha-icon><input id="auq" type="search" placeholder="Szukaj automatyzacji…" autocomplete="off" value="${esc(this._auQ || '')}"></div><div id="aul"></div>`; this._pg.aul = null;
        const q = vb.querySelector('#auq'); q.addEventListener('input', () => { this._auQ = q.value; this._pAuList(); }); q.addEventListener('keydown', (e) => e.stopPropagation()); }
      this._pAuList(); return; }
    if (k === 'skform') { if (!vb.querySelector('#skf')) { vb.innerHTML = '<div id="skf"></div>'; this._pSkFR(); } return; }
    let h = '';
    try { h = this['_vw_' + k](this._vw.a); } catch (e) { h = '<div class="empty">Nie udało się wczytać widoku: ' + esc(e.message || e) + '</div>'; }
    if (k !== 'odkurzacz' && this._vcamOn) this._pVacStop();
    const vm = k === 'odkurzacz' && /<!--VCAM:([^>]+)-->/.exec(h);
    if (vm) { this._pVacLive(vb, h, vm[1], force); return; }
    if (this._ved && !force && vb.querySelector('.edf')) return;   /* edycja ukladu widoku: tresc zamrozona, zeby nie znikaly ramki */
    if (force || this._pg.vb !== h) { const y = vb.scrollTop; this._pg.vb = h; vb.innerHTML = h; if (!force) vb.scrollTop = y; this._pVLay(vb, k, (this._vw && this._vw.a) || ''); if (k === 'f1') this._radBind(vb); if (k === 'odkurzacz') vb.querySelectorAll('.vcam img').forEach((im) => { let n = 0; im.onerror = () => { if (++n > 3) return; setTimeout(() => { im.src = im.src.replace(/([?&])r=\d+/, '$1').replace(/[?&]$/, '') + (im.src.indexOf('?') >= 0 ? '&' : '?') + 'r=' + Date.now(); }, 6000); }; }); }   /* zdjecie z chmury moze nie zdazyc za pierwszym razem - ponow */
    if (h.indexOf('Wczytuję') >= 0 && !this._ldT) { this._ldT = setTimeout(() => { this._ldT = null; if (this._vw) this._pVRender(); }, 1500); }   /* wykresy / prognoza doladowuja sie asynchronicznie */
  }
  /* podglad na zywo z kamery odkurzacza w karcie: karta HA picture-entity (camera_view: live) w stalej ramce - odswiezanie reszty widoku nie zrywa strumienia */
  _pVacStop() { this._vcamOn = null; clearTimeout(this._vcamT); if (this._vcamEl) this._vcamEl.remove(); this._vcamEl = null; this._vcamE = null; }
  _pVacLive(vb, h, cam, force) {
    const i = h.indexOf('<!--VCAM:'), j = h.indexOf('-->', i) + 3, h1 = h.slice(0, i), h2 = h.slice(j);
    if (!vb.querySelector('#vcw')) {
      vb.innerHTML = `<div id="vb1" style="display:contents"></div><div class="vc gl vcam" id="vcw"><div class="vch"><h4>Kamera · na żywo</h4><button class="vbt" data-a="vcaml" data-e="${esc(cam)}" aria-label="Pełny ekran"><ha-icon icon="mdi:fullscreen"></ha-icon></button><button class="vbt" data-a="vcamoff" aria-label="Wyłącz podgląd"><ha-icon icon="mdi:video-off-outline"></ha-icon><span>Wyłącz</span></button></div><div id="vch"></div></div><div id="vb2" style="display:contents"></div>`;
      this._pg.vb1 = this._pg.vb2 = null; force = true;
    }
    const b1 = vb.querySelector('#vb1'), b2 = vb.querySelector('#vb2'), host = vb.querySelector('#vch');
    if (force || this._pg.vb1 !== h1) { this._pg.vb1 = h1; b1.innerHTML = h1; }
    if (force || this._pg.vb2 !== h2) { this._pg.vb2 = h2; b2.innerHTML = h2; }
    this._pg.vb = h;
    if (this._vcamEl && this._vcamE === cam) { if (!host.contains(this._vcamEl)) host.appendChild(this._vcamEl); this._vcamEl.hass = this._hass; return; }
    this._vcamE = cam; this._vcamEl = null; host.innerHTML = '<div class="empty">Łączenie z kamerą…</div>';
    window.loadCardHelpers().then((H) => H.createCardElement({type: 'picture-entity', entity: cam, camera_view: 'live', show_name: false, show_state: false, tap_action: {action: 'none'}, hold_action: {action: 'none'}})).then((el) => {
      if (this._vcamE !== cam) return; this._vcamEl = el; el.hass = this._hass; const hs = this.shadowRoot.getElementById('vch'); if (hs) { hs.innerHTML = ''; hs.appendChild(el); }
    }).catch(() => { const hs = this.shadowRoot.getElementById('vch'); if (hs) hs.innerHTML = '<div class="empty">Nie udało się uruchomić podglądu</div>'; });
  }
  _pSpark(pts, color, dec, unit) {
    if (!pts || pts.length < 2) return '<div class="empty">Wczytuję wykres…</div>';
    const hours = 24, t0 = Date.now() - hours * 3600000, t1 = Date.now(); if (pts.length > 110) { const n = 96, w = (t1 - t0) / n, b = Array.from({length: n}, () => []); pts.forEach((p) => { const i = Math.min(n - 1, Math.max(0, Math.floor((p[0] - t0) / w))); b[i].push(p[1]); }); pts = b.map((v, i) => v.length ? [t0 + (i + .5) * w, v.reduce((x, y) => x + y, 0) / v.length] : null).filter(Boolean); }
    if (pts.length < 2) return '<div class="empty">Za mało danych do wykresu</div>';
    const W = 320, H = 112, pl = 38, pr = 6, pt = 10, pb = 18; let mn = Math.min(...pts.map((p) => p[1])), mx = Math.max(...pts.map((p) => p[1])); if (mx - mn < 1) { mn -= .5; mx += .5; }
    const X = (t) => pl + (Math.max(t, t0) - t0) / (t1 - t0) * (W - pl - pr), Y = (v) => pt + (1 - (v - mn) / (mx - mn)) * (H - pt - pb), id = 'sg' + Math.random().toString(36).slice(2, 7);
    let d = ''; pts.forEach((p, i) => { d += (i ? ' L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1); }); d += ' L' + X(t1).toFixed(1) + ' ' + Y(pts[pts.length - 1][1]).toFixed(1);
    const fd = Math.max(dec, mx - mn < 3 ? 1 : 0), ft = (v) => v.toFixed(fd).replace('.', ','), lbl = (hh) => String(new Date(t1 - hh * 3600000).getHours()).padStart(2, '0') + ':00';
    const tk = [mn, (mn + mx) / 2, mx].map((v) => `<line class="gl2" x1="${pl}" x2="${W - pr}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}"/><text x="${pl - 4}" y="${(Y(v) + 3).toFixed(1)}" text-anchor="end">${ft(v)}</text>`).join('');
    return `<svg class="spk" viewBox="0 0 ${W} ${H}"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${color}" stop-opacity=".4"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs>${tk}
      <path d="${d} L${X(t1).toFixed(1)} ${H - pb} L${X(pts[0][0]).toFixed(1)} ${H - pb} Z" fill="url(#${id})"/><path d="${d}" fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="${pl}" y="${H - 4}">${lbl(24)}</text><text x="${W / 2}" y="${H - 4}" text-anchor="middle">${lbl(12)}</text><text x="${W - pr}" y="${H - 4}" text-anchor="end">teraz</text></svg>
      <div class="mm"><span>min <b>${ft(mn)}${unit}</b></span><span>max <b>${ft(mx)}${unit}</b></span><span>teraz <b>${ft(pts[pts.length - 1][1])}${unit}</b></span></div>`;
  }
  _pHistPts(eid) { const H = this._hist([eid], 24); if (!H) return null; const a = H.find((x) => x && x[0] && x[0].entity_id === eid) || H[0]; return a ? this._series(a) : null; }
  _vw_pogoda() {
    const w = this._hass.states[PC.out.weather], A = (w && w.attributes) || {}, st0 = w ? w.state : '', night = this._s('sun.sun') === 'below_horizon', st = night && st0 === 'sunny' ? 'clear-night' : st0, wx = WX[st] || ['mdi:weather-cloudy', st], fc = this._fc || {h: [], d: []};
    const ot = this._n(PC.out.t), oh = this._n(PC.out.h), now = Date.now(), r0 = (v) => v == null || isNaN(+v) ? '—' : Math.round(+v);
    const warns = this._warns().map((x) => `<div class="row" style="border-color:#ffc24b66"><ha-icon icon="${this._wIcon(x.event)}" style="color:#ffc24b"></ha-icon><div><b>${esc(x.event || 'Ostrzeżenie')}</b><small>stopień ${esc(x.level || '')}</small></div></div>`).join('');
    const hrs = fc.h.filter((x) => new Date(x.datetime).getTime() >= now - 1800000).slice(0, 18).map((x) => { const t = new Date(x.datetime), c = WX[x.condition] || ['mdi:weather-cloudy', '']; return `<div class="hr"><small>${String(t.getHours()).padStart(2, '0')}:00</small><ha-icon icon="${c[0]}"></ha-icon><b>${r0(x.temperature)}°</b><em>${x.precipitation_probability != null ? Math.round(x.precipitation_probability) + '%' : (+x.precipitation > 0 ? (+x.precipitation).toFixed(1) + ' mm' : '')}</em></div>`; }).join('');
    const days = fc.d.slice(0, 8), lo = Math.min(...days.map((x) => +x.templow).filter((v) => !isNaN(v)), 99), hi = Math.max(...days.map((x) => +x.temperature).filter((v) => !isNaN(v)), -99);
    const dl = days.map((x) => { const t = new Date(x.datetime), c = WX[x.condition] || ['mdi:weather-cloudy', ''], a = (+x.templow - lo) / ((hi - lo) || 1) * 100, b = (+x.temperature - lo) / ((hi - lo) || 1) * 100;
      return `<div class="dl"><span class="dn">${['Nd', 'Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'So'][t.getDay()]} ${t.getDate()}</span><ha-icon icon="${c[0]}"></ha-icon><span class="lo">${r0(x.templow)}°</span><span class="rg2"><i style="left:${isNaN(a) ? 0 : a}%;width:${isNaN(a) || isNaN(b) ? 0 : Math.max(8, b - a)}%"></i></span><span class="hi">${r0(x.temperature)}°</span><span class="rn2">${+x.precipitation > 0 ? (+x.precipitation).toFixed(1) + 'mm' : ''}</span></div>`; }).join('');
    const num = (v) => { const x = parseFloat(v); return isNaN(x) ? null : x; }, f1 = (v) => v === null ? '—' : v.toFixed(1).replace('.', ','), p0 = (v) => v === null ? '—' : String(Math.round(v)), pm = this._n(PC.pm);
    const tmp = ot !== null ? ot : num(A.temperature), hum = oh !== null ? oh : num(A.humidity), app = num(A.apparent_temperature), pr = num(A.pressure), wsp = num(A.wind_speed), wg = num(A.wind_gust_speed), cl = num(A.cloud_coverage), vis = num(A.visibility), uv = num(A.uv_index), dp = num(A.dew_point), br = num(A.wind_bearing);
    const DIR = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'], dir = br === null ? '' : ' ' + DIR[Math.round(br / 22.5) % 16];
    const sunE = this._hass.states['sun.sun'], sa = (sunE && sunE.attributes) || {}, srI = A.sunrise || sa.next_rising, ssI = A.sunset || sa.next_setting, hm = (iso) => { const d = new Date(iso); return isNaN(d) ? '—' : String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
    let dlen = ''; if (A.sunrise && A.sunset) { const m = Math.round((new Date(A.sunset) - new Date(A.sunrise)) / 60000); if (!isNaN(m)) dlen = Math.floor(m / 60) + ' h ' + (m % 60) + ' min'; }
    const tl = (k, v, u, ic) => `<div><b>${v}<em>${u}</em></b><small>${k}</small></div>`;
    const tiles = tl(ot !== null ? 'Temp. (czujnik)' : 'Temperatura', f1(tmp), ' °C') + tl('Odczuwalna (IMGW)', f1(app), ' °C') + tl('Wilgotność', p0(hum), ' %') + tl('Ciśnienie', p0(pr), ' hPa') + tl('Wiatr', p0(wsp), ' km/h' + dir) + tl('Porywy', p0(wg), ' km/h') + tl('Zachmurzenie', p0(cl), ' %') + (uv !== null ? tl('Indeks UV', f1(uv), '') : vis !== null ? tl('Widoczność', f1(vis), ' km') : tl('Opady', f1(num(A.precipitation)), ' mm'));
    const pills = `<div class="pls"><span>${esc(wx[1])}</span>${A.location ? `<span>${esc(A.location)}</span>` : ''}${pm !== null ? `<span>PM2.5 ${Math.round(pm)} µg/m³</span>` : ''}${dp !== null ? `<span>Punkt rosy ${f1(dp)}°</span>` : ''}</div>`;
    const sunb = `<div class="vc gl wxs"><h4>Słońce</h4><div class="kv"><div><b>${srI ? hm(srI) : '—'}</b><small>wschód</small></div><div><b>${ssI ? hm(ssI) : '—'}</b><small>zachód</small></div><div><b>${dlen || '—'}</b><small>długość dnia</small></div></div></div>`;
    return `${warns}<div class="vc gl wxbg"><div class="wfx">${this._pWfx || ''}</div><div class="big"><ha-icon icon="${wx[0]}"></ha-icon><div><b>${tmp === null ? '—' : f1(tmp) + '°'}</b><span>${esc(wx[1])}</span></div></div>${pills}<div class="tg wtg">${tiles}</div></div>
      <div class="vc gl wxh"><h4>Najbliższe godziny</h4>${hrs ? `<div class="hrs">${hrs}</div>` : '<div class="empty">Wczytuję prognozę…</div>'}</div>
      <div class="vc gl wxd"><h4>Prognoza dzienna</h4>${dl || '<div class="empty">Wczytuję prognozę…</div>'}</div>${sunb}`;
  }
  _pTdLists() {   /* listy zadan dzieci: z konfiguracji (PC.todo.lists) albo automatycznie wszystkie todo.zadania_* */
    const st = this._hass.states, cf = PC.todo && PC.todo.lists;
    const out = cf && cf.length ? cf.filter((l) => st[l.e]).map((l) => ({e: l.e, n: l.n || (st[l.e].attributes.friendly_name || l.e)})) : Object.keys(st).filter((e) => /^todo\.zadania_/.test(e)).map((e) => ({e, n: String(st[e].attributes.friendly_name || e).replace(/^Zadania\s+/i, '')}));
    if (st['todo.aurora_do_zrobienia'] && this._pTdIn(PC.todo && PC.todo.viewers, this._pTdEdit())) out.push({e: 'todo.aurora_do_zrobienia', n: 'Do zrobienia', gen: true});   /* trzecia zakladka (lista ogolna) - tylko dla kont z prawem edycji */
    return out;
  }
  _pTdIn(list, dflt) { const u = this._hass.user || {}, nm = String(u.name || '').toLowerCase(); return list && list.length ? list.some((x) => String(x).toLowerCase() === nm || x === u.id) : dflt; }
  _pTdEdit() { return this._pTdIn(PC.todo && PC.todo.editors, !!(this._hass.user || {}).is_admin); }
  _pTdLoad(e) {
    const c = (this._tdC = this._tdC || {}), o = this._hass.states[e], sig = o ? o.state + '|' + o.last_updated : '', SB = (this._tdSub = this._tdSub || {});
    if (!SB[e] && this._hass.connection) { SB[e] = true; this._hass.connection.subscribeMessage((ev) => { c[e] = Object.assign({}, c[e], {items: (ev && ev.items) || [], busy: false}); if (this._vw && this._vw.k === 'zadania' && !this._tdEm) this._pVRender(true); if (this._pStudio && this._pStudio() && this._pg) { this._pg.bento = null; this._pRender(); } }, {type: 'todo/item/subscribe', entity_id: e}).then((u) => { if (this._tdSub === SB) SB[e] = u; else u(); }).catch(() => { SB[e] = null; }); }
    if (c[e] && (c[e].sig === sig || c[e].busy)) return; c[e] = Object.assign({}, c[e], {busy: true, sig});
    this._hass.callWS({type: 'todo/item/list', entity_id: e}).then((r) => { c[e] = {items: (r && r.items) || [], sig, busy: false}; if (this._vw && this._vw.k === 'zadania') this._pVRender(); if (this._pStudio && this._pStudio() && this._pg) { this._pg.bento = null; this._pRender(); } }).catch(() => { c[e] = Object.assign({}, c[e], {busy: false}); });
  }
  _vw_zadania() {
    const L = this._pTdLists(); if (!L.length) return '<div class="vc gl"><div class="empty">Brak list zadań</div></div>';
    const cur = L.find((l) => l.e === this._tdSel) || L[0], ed = this._pTdEdit(), em = ed && this._tdEm; this._tdSel = cur.e; L.forEach((l) => this._pTdLoad(l.e));
    const c = (this._tdC || {})[cur.e], items = ((c && c.items) || []).slice().sort((a, b) => (a.status === 'completed') - (b.status === 'completed')), total = items.length, done = items.filter((x) => x.status === 'completed').length, pc = total ? Math.round(done / total * 100) : 100;
    const tabs = '<div class="tabs">' + L.map((l) => { const o = parseInt(this._s(l.e), 10) || 0, pn = (((this._tdC || {})[l.e] || {}).items || []).filter((x) => x.status !== 'completed' && String(x.description || '').indexOf('⏳') === 0).length; return `<button class="${l.e === cur.e ? 'on' : ''}" data-a="tdtab" data-e="${esc(l.e)}">${esc(l.n)}${o ? `<span class="nwb">${o}</span>` : ''}${pn ? `<span class="nwb" style="background:#ffb340;color:#222">⏳${pn}</span>` : ''}</button>`; }).join('') + '</div>';
    const head = `<div class="vc gl"><div class="big" style="gap:14px"><svg viewBox="0 0 80 80" width="76" height="76" style="flex:none"><circle cx="40" cy="40" r="32" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="7"/><circle cx="40" cy="40" r="32" fill="none" stroke="${pc === 100 ? '#3fe0a5' : '#67e8f9'}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${(2 * Math.PI * 32 * pc / 100).toFixed(1)} 300" transform="rotate(-90 40 40)"/><text x="40" y="46" text-anchor="middle" fill="#fff" font-size="19" font-weight="300">${pc}%</text></svg>
      <div><b style="font-size:22px">${total ? (pc === 100 ? 'Wszystko zrobione!' : done + ' z ' + total + ' zrobione') : 'Brak zadań na dziś'}</b><span style="display:block;opacity:.7;font-size:13px;margin-top:2px">${pc === 100 && total ? 'Dobra robota 🎉' : total ? 'zostało ' + (total - done) : ''}</span></div></div></div>`;
    const rows = items.map((x) => { const dn = x.status === 'completed', pend = !dn && String(x.description || '').indexOf('⏳') === 0, da = `data-e="${esc(cur.e)}" data-u="${esc(x.uid)}"`;
      const ctl = !ed ? `<span class="tc" style="pointer-events:none"><ha-icon icon="${dn ? 'mdi:check-circle' : pend ? 'mdi:timer-sand' : 'mdi:circle-outline'}"></ha-icon></span>`
        : pend ? `<button class="tc" data-a="tdok" ${da} aria-label="Akceptuj" style="color:#3fe0a5"><ha-icon icon="mdi:check-circle-outline"></ha-icon></button><button class="tc" data-a="tdno" ${da} aria-label="Odrzuć" style="color:#ff7a8a"><ha-icon icon="mdi:close-circle-outline"></ha-icon></button>`
        : `<button class="tc" data-a="tdt" ${da} data-s="${dn ? 'needs_action' : 'completed'}" aria-label="Zaznacz"><ha-icon icon="${dn ? 'mdi:check-circle' : 'mdi:circle-outline'}"></ha-icon></button>`;
      return `<div class="td${dn ? ' dn' : ''}">${ctl}${em ? `<input class="tin" type="text" maxlength="120" value="${esc(x.summary)}" data-a="tdren" data-e="${esc(cur.e)}" data-u="${esc(x.uid)}"><button class="tx" data-a="tddel" data-e="${esc(cur.e)}" data-u="${esc(x.uid)}" aria-label="Usuń"><ha-icon icon="mdi:trash-can-outline"></ha-icon></button>` : `<span class="tt">${esc(x.summary)}${pend ? '<small style="display:block;opacity:.7;color:#ffb340">⏳ czeka na akceptację' + (ed ? '' : ' rodzica') + '</small>' : ''}</span>`}</div>`; }).join('');
    const add = em ? `<form id="tdf" class="tda"><input id="tdn" type="text" maxlength="120" placeholder="Nowe zadanie dla: ${esc(cur.n)}"><button type="submit" class="btn2 pri2">Dodaj</button></form>` : '';
    return tabs + head + `<div class="vc gl">${rows || '<div class="empty">Lista jest pusta' + (ed ? ' – włącz edycję i dodaj zadania' : '') + '</div>'}${add}</div>` + (ed ? `<button class="row${em ? ' on' : ''}" data-a="tded"><ha-icon icon="mdi:pencil-outline"></ha-icon><div><b>${em ? 'Zakończ edycję' : 'Edytuj listę'}</b><small>${em ? 'zmiany zapisują się od razu' : 'dodawanie, zmiana nazw i usuwanie zadań'}</small></div></button>` : '');
  }
  _pEvItem(e, col, past, cur) {
    const R = (this._pEvReg = this._pEvReg || []), i = R.push(e) - 1, del = this._calMeta(e.cal).del, hm = e.ad ? 'cały dzień' : String(e.s.getHours()).padStart(2, '0') + ':' + String(e.s.getMinutes()).padStart(2, '0') + '–' + String(e.e.getHours()).padStart(2, '0') + ':' + String(e.e.getMinutes()).padStart(2, '0');
    return `<div class="ie" style="border-left:3px solid ${col};${past ? 'opacity:.5;' : ''}${cur ? `box-shadow:0 0 18px ${col}66;` : ''}"><b style="font-weight:600">${esc(e.t)}</b><small>${hm}${cur ? ' · trwa teraz' : ''}${e.loc ? ' · ' + esc(e.loc) : ''}</small>${e.desc ? `<small style="opacity:.55;margin-top:3px">${esc(String(e.desc).slice(0, 120))}</small>` : ''}${del ? `<button class="evx" data-a="evdel" data-i="${i}" aria-label="Usuń wydarzenie"><ha-icon icon="mdi:trash-can-outline"></ha-icon></button>` : ''}</div>`;
  }
  async _pLoadMonth(y, m) {
    const k = y + '-' + m, c = (this._pMev = this._pMev || {}); if (c[k] && (c[k].busy || Date.now() - c[k].t < 120000)) return; c[k] = Object.assign({list: []}, c[k], {busy: true, t: Date.now()});
    try { const l = await this._fetchEv(new Date(y, m, 1 - 7), new Date(y, m + 1, 8)); c[k] = {list: l, t: Date.now()}; } catch (e) { c[k] = {list: (c[k] && c[k].list) || [], t: Date.now()}; }
    if (this._vw && this._vw.k === 'kalendarz') this._pVRender(true);
  }
  _pMonthHtml() {
    const now = new Date(), cm = this._pCm || (this._pCm = {y: now.getFullYear(), m: now.getMonth()}), k = cm.y + '-' + cm.m; this._pLoadMonth(cm.y, cm.m);
    const hs = this._pHs(), cols = [hs.a, hs.b, hs.c, '#ffb340', '#3fe0a5', '#67b8ff'], L = ((this._pMev && this._pMev[k] && this._pMev[k].list) || []).filter((e) => PC.cal.includes(e.cal));
    const p2 = (n) => String(n).padStart(2, '0'), key = (d) => d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()), today = key(now);
    const first = new Date(cm.y, cm.m, 1), off = (first.getDay() + 6) % 7, days = new Date(cm.y, cm.m + 1, 0).getDate(), weeks = Math.ceil((off + days) / 7);
    const on = (d) => { const a = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(), b = a + 86400000; return L.filter((e) => e.s.getTime() < b && e.e.getTime() > a || (e.s.getTime() >= a && e.s.getTime() < b)); };
    if (!this._pCd || this._pCd.slice(0, 7) !== cm.y + '-' + p2(cm.m + 1)) this._pCd = (now.getFullYear() === cm.y && now.getMonth() === cm.m) ? today : key(first);
    let cells = ''; for (let i = 0; i < weeks * 7; i++) { const d = new Date(cm.y, cm.m, 1 - off + i), inM = d.getMonth() === cm.m, E = on(d), kk = key(d), dots = E.slice(0, 3).map((e) => `<i style="background:${cols[Math.max(0, PC.cal.indexOf(e.cal)) % cols.length]}"></i>`).join('');
      cells += `<button class="mc${inM ? '' : ' om'}${kk === today ? ' td' : ''}${kk === this._pCd ? ' sl' : ''}" data-a="cmd" data-d="${kk}"><b>${d.getDate()}</b><span>${dots}</span>${E.length > 3 ? `<em>+${E.length - 3}</em>` : ''}</button>`; }
    const sd = new Date(this._pCd + 'T00:00:00'), SE = on(sd).sort((a, b) => a.s - b.s);
    const dl = SE.length ? SE.map((e) => this._pEvItem(e, cols[Math.max(0, PC.cal.indexOf(e.cal)) % cols.length], e.e.getTime() < now.getTime(), e.s.getTime() <= now.getTime() && e.e.getTime() >= now.getTime())).join('') : '<div class="empty">Brak wydarzeń tego dnia</div>';
    return `<div class="vc gl"><div class="mh"><button data-a="cmn" data-d="-1" aria-label="Poprzedni miesiąc"><ha-icon icon="mdi:chevron-left"></ha-icon></button><b>${MONTHS[cm.m].replace(/^./, (c) => c.toUpperCase())} ${cm.y}</b><button data-a="cmn" data-d="1" aria-label="Następny miesiąc"><ha-icon icon="mdi:chevron-right"></ha-icon></button><button class="tdb" data-a="cmn" data-d="0">Dziś</button></div>
      <div class="mg">${['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'So', 'Nd'].map((x) => `<span class="wh">${x}</span>`).join('')}${cells}</div></div>
      <div class="vc gl"><h4>${DAYS[sd.getDay()].replace(/^./, (c) => c.toUpperCase())}, ${sd.getDate()} ${MONTHS[sd.getMonth()]}</h4>${dl}</div>`;
  }
  _vw_kalendarz() {
    this._pEvReg = [];
    const now = new Date(), d0 = new Date(now.getFullYear(), now.getMonth(), now.getDate()), R = this._pEvR || 7, lim = d0.getTime() + R * 86400000, hs = this._pHs(), cols = [hs.a, hs.b, hs.c, '#ffb340', '#3fe0a5', '#67b8ff'];
    const all = (this._events || []).filter((e) => PC.cal.includes(e.cal) && e.e.getTime() >= now.getTime() - 3600000), list = all.filter((e) => e.s.getTime() < lim), nx = all.find((e) => e.s.getTime() > now.getTime() - 1800000);
    const rng = `<div class="sg" style="margin:0 0 12px">${[[1, 'Dziś'], [7, '7 dni'], [30, 'Miesiąc'], [90, 'Kwartał']].map((x) => `<button class="${R === x[0] ? 'on' : ''}" data-a="evr" data-r="${x[0]}">${x[1]}</button>`).join('')}</div>`;
    const md = this._pCmode === 'month', sw = `<div class="sg" style="margin:0 0 12px"><button class="${md ? '' : 'on'}" data-a="cmode" data-v="list">Lista</button><button class="${md ? 'on' : ''}" data-a="cmode" data-v="month">Miesiąc</button></div>`;
    if (md) return sw + '<button class="row" data-a="evnew" style="margin:0 0 12px"><ha-icon icon="mdi:calendar-plus"></ha-icon><div><b>Dodaj wydarzenie</b><small>do wybranego kalendarza</small></div></button>' + this._pMonthHtml();
    let hero = '';
    if (nx) { const ms = nx.s.getTime() - now.getTime(), C = 2 * Math.PI * 34, fr = ms <= 0 ? 1 : Math.max(.04, Math.min(1, 1 - ms / 86400000)), dd = Math.floor(ms / 864e5), hh = Math.floor(ms % 864e5 / 36e5), mm = Math.floor(ms % 36e5 / 6e4), col = cols[Math.max(0, PC.cal.indexOf(nx.cal)) % cols.length];
      const cd = ms <= 0 ? 'trwa teraz' : ms < 6e4 ? 'za chwilę' : 'za ' + (dd ? dd + ' d ' : '') + (hh ? hh + ' godz ' : '') + (dd ? '' : mm + ' min'), tm = nx.ad ? 'cały dzień' : String(nx.s.getHours()).padStart(2, '0') + ':' + String(nx.s.getMinutes()).padStart(2, '0') + (nx.e ? '–' + String(nx.e.getHours()).padStart(2, '0') + ':' + String(nx.e.getMinutes()).padStart(2, '0') : '');
      hero = `<div class="vc gl" style="--cc:${col}"><div class="big" style="gap:14px"><svg viewBox="0 0 80 80" width="84" height="84" style="flex:none"><defs><filter id="glw1" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur in="SourceGraphic" stdDeviation="3.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="7"/><circle cx="40" cy="40" r="34" fill="none" stroke="${col}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${(C * fr).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 40 40)" filter="url(#glw1)"/><text x="40" y="38" text-anchor="middle" fill="#fff" font-size="19" font-weight="300">${nx.s.getDate()}</text><text x="40" y="52" text-anchor="middle" fill="rgba(255,255,255,.65)" font-size="8.5" letter-spacing="1">${MONTHS[nx.s.getMonth()].slice(0, 3).toUpperCase()}</text></svg>
        <div style="min-width:0"><div style="font-size:11px;letter-spacing:.14em;text-transform:uppercase;opacity:.65">Najbliższe</div><div style="font-size:20px;font-weight:600;line-height:1.2;margin:2px 0">${esc(nx.t)}</div><div style="font-size:13px;opacity:.8">${cd} · ${tm}</div>${nx.loc ? `<div style="font-size:12px;opacity:.6;margin-top:2px">📍 ${esc(nx.loc)}</div>` : ''}</div></div></div>`; }
    const addb = '<button class="row" data-a="evnew" style="margin:0 0 12px"><ha-icon icon="mdi:calendar-plus"></ha-icon><div><b>Dodaj wydarzenie</b><small>do wybranego kalendarza</small></div></button>';
    if (!list.length) return sw + rng + addb + hero + '<div class="vc gl"><div class="empty">Brak wydarzeń w tym okresie ✨</div></div>';
    const g = {}; list.forEach((e) => { const k = e.s.getFullYear() + '-' + e.s.getMonth() + '-' + e.s.getDate(); (g[k] = g[k] || {d: e.s, L: []}).L.push(e); });
    return sw + rng + addb + hero + '<div class="tl">' + Object.keys(g).map((k, gi) => { const x = g[k], dd = Math.round((new Date(x.d.getFullYear(), x.d.getMonth(), x.d.getDate()) - d0) / 86400000);
      return `<div class="tk${dd === 0 ? ' td' : ''}"><div class="dh">${dd === 0 ? 'Dziś' : dd === 1 ? 'Jutro' : DAYS[x.d.getDay()]} · ${x.d.getDate()} ${MONTHS[x.d.getMonth()]}</div>${x.L.map((e) => { const col = cols[Math.max(0, PC.cal.indexOf(e.cal)) % cols.length], past = e.e.getTime() < now.getTime(), cur = e.s.getTime() <= now.getTime() && e.e.getTime() >= now.getTime();
        return this._pEvItem(e, col, past, cur); }).join('')}</div>`; }).join('') + '</div>';
  }
  _pSkFR() {
    const host = this.shadowRoot.getElementById('skf'); if (!host) return; const f = this._pSkF || {}, S = this._skS(), q = S.find((x) => x.k === f.k) || S[0]; if (!q) { host.innerHTML = '<div class="empty">Brak uczniów</div>'; return; }
    const IN = 'width:100%;box-sizing:border-box;border-radius:14px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.08);color:inherit;font:inherit;padding:12px 14px;margin:6px 0', st = this._hass.states;
    let h = `<div class="stu" style="margin:0 0 10px">${esc(q.nm)}</div>`;
    if (f.mode === 'msg') {
      const R = (this._skR || {})[q.k] || {};
      if (R.err) h += `<div class="vc gl"><div class="empty" style="color:#ffc24b">${/PREMIUM/i.test(R.err) ? 'Lista odbiorców wymaga konta eduVULCAN Premium, więc wysyłanie wiadomości z HA nie jest możliwe dla tego konta.' : 'Nie udało się pobrać listy odbiorców.'}<br><small>${esc(R.err)}</small></div></div>`;
      else if (!R.list) h += '<div class="vc gl"><div class="empty">Wczytuję listę odbiorców…</div></div>';
      else if (!f.rcpt) { const fl = (f.flt || '').toLowerCase(), L = R.list.filter((n) => !fl || n.toLowerCase().includes(fl)).slice(0, 200); h += `<div class="vc gl"><h4>Wybierz odbiorcę (${R.list.length})</h4><input id="sff" placeholder="Szukaj…" value="${esc(f.flt || '')}" style="${IN}"><div id="sfl">${L.map((n) => `<button class="row" data-a="sfr" data-v="${esc(n)}" style="margin-bottom:5px"><ha-icon icon="mdi:account-outline"></ha-icon><div><b style="font-weight:500">${esc(n)}</b></div></button>`).join('')}</div></div>`; }
      else h += `<div class="vc gl"><div class="row" style="margin:0 0 6px;border:0;background:none;padding:0"><ha-icon icon="mdi:account-arrow-right-outline"></ha-icon><div><small>Do:</small><b>${esc(f.rcpt)}</b></div><button data-a="sfc" style="margin-left:auto;padding:7px 13px;border-radius:99px;background:rgba(255,255,255,.14)">Zmień</button></div><input id="sfs" maxlength="200" placeholder="Temat" value="${esc(f.subj || '')}" style="${IN}"><textarea id="sfb" rows="6" maxlength="10000" placeholder="Treść wiadomości" style="${IN}">${esc(f.body || '')}</textarea>${f.cf ? `<div class="foot" style="color:#ffc24b;margin:6px 0">Wiadomość zostanie wysłana do: ${esc(f.rcpt)}. Wysyłka jest nieodwracalna i wlicza się w dzienny limit zapisów. Potwierdzić?</div>` : ''}${f.err ? `<div class="foot" style="color:#ff8a9a;margin:6px 0">${esc(f.err)}</div>` : ''}<button class="row" data-a="sfsend" style="margin:8px 0 0;justify-content:center;background:color-mix(in srgb,var(--a) 28%,transparent)"><ha-icon icon="mdi:send"></ha-icon><div><b>${f.busy ? 'Wysyłam…' : f.cf ? 'Tak, wyślij' : 'Wyślij'}</b></div></button></div>`;
    } else {
      const at = (st[this._skE(q.k, 'do_usprawiedliwienia')] || {attributes: {}}).attributes || {}, items = at.do_usprawiedliwienia || [], dates = [...new Set(items.map((x) => x.data))].sort(), d = dates.includes(f.date) ? f.date : dates[0];
      if (!dates.length) h += '<div class="vc gl"><div class="empty">Brak nieobecności do usprawiedliwienia ✨</div></div>';
      else { const ls = items.filter((x) => x.data === d && x.lekcja != null), sel = f.les || ls.map((x) => x.lekcja), RS = ['Choroba', 'Wizyta lekarska', 'Sprawy rodzinne', 'Ważne sprawy domowe'];
        h += `<div class="vc gl"><h4>Dzień nieobecności</h4><div class="mpsr">${dates.map((x) => `<button class="${x === d ? 'on' : ''}" data-a="sfd" data-v="${esc(x)}">${esc(x)}</button>`).join('')}</div>${ls.length ? `<h4 style="margin-top:14px">Lekcje</h4><div class="mpsr">${ls.map((x) => `<button class="${sel.includes(x.lekcja) ? 'on' : ''}" data-a="sfl" data-v="${x.lekcja}">${x.lekcja}${x.przedmiot ? ' · ' + esc(x.przedmiot) : ''}</button>`).join('')}</div>` : ''}<h4 style="margin-top:14px">Powód</h4><div class="mpsr">${RS.map((x) => `<button data-a="sfp" data-v="${esc(x)}">${esc(x)}</button>`).join('')}</div><textarea id="sfj" rows="3" placeholder="Powód (min. 3 znaki)" style="${IN}">${esc(f.reason || '')}</textarea>${f.cf ? `<div class="foot" style="color:#ffc24b;margin:6px 0">Usprawiedliwienie z dnia ${esc(d)} zostanie wysłane do dziennika i jest nieodwracalne. Potwierdzić?</div>` : ''}${f.err ? `<div class="foot" style="color:#ff8a9a;margin:6px 0">${esc(f.err)}</div>` : ''}<button class="row" data-a="sfjs" style="margin:8px 0 0;justify-content:center;background:color-mix(in srgb,var(--a) 28%,transparent)"><ha-icon icon="mdi:check-decagram-outline"></ha-icon><div><b>${f.busy ? 'Wysyłam…' : f.cf ? 'Tak, usprawiedliw' : 'Usprawiedliw'}</b></div></button></div>`; f.date = d; f.les = sel; }
    }
    host.innerHTML = h;
    const tx = (id, key) => { const e = host.querySelector('#' + id); if (e) e.oninput = () => { f[key] = e.value; if (f.cf) { f.cf = false; this._pSkFR(); const n = host.querySelector('#' + id); if (n) { n.focus(); n.setSelectionRange(n.value.length, n.value.length); } } }; };
    tx('sfs', 'subj'); tx('sfb', 'body'); tx('sfj', 'reason');
    const fl = host.querySelector('#sff'); if (fl) fl.oninput = () => { f.flt = fl.value; const R = (this._skR || {})[q.k] || {}, ql = fl.value.toLowerCase(); host.querySelector('#sfl').innerHTML = (R.list || []).filter((n) => !ql || n.toLowerCase().includes(ql)).slice(0, 200).map((n) => `<button class="row" data-a="sfr" data-v="${esc(n)}" style="margin-bottom:5px"><ha-icon icon="mdi:account-outline"></ha-icon><div><b style="font-weight:500">${esc(n)}</b></div></button>`).join(''); };
  }
  async _pSkSend() {
    const f = this._pSkF, q = this._skS().find((x) => x.k === f.k); if (!q || f.busy) return; const j = f.mode === 'jus';
    if (j) { if ((f.reason || '').trim().length < 3) { f.err = 'Wpisz powód (min. 3 znaki).'; f.cf = false; return this._pSkFR(); } if (!(f.les || []).length && this._hass.states[this._skE(q.k, 'do_usprawiedliwienia')] && ((this._hass.states[this._skE(q.k, 'do_usprawiedliwienia')].attributes.do_usprawiedliwienia || []).some((x) => x.data === f.date && x.lekcja != null))) { f.err = 'Zaznacz co najmniej jedną lekcję.'; f.cf = false; return this._pSkFR(); } }
    else if (!f.rcpt || !(f.subj || '').trim() || !(f.body || '').trim()) { f.err = 'Wybierz odbiorcę oraz wpisz temat i treść.'; f.cf = false; return this._pSkFR(); }
    if (!f.cf) { f.cf = true; f.err = ''; return this._pSkFR(); }
    f.busy = true; f.err = ''; this._pSkFR();
    try { const data = j ? {date: f.date, reason: f.reason.trim()} : {recipient: f.rcpt, subject: f.subj.trim(), message: f.body.trim()}; if (j && (f.les || []).length) data.lessons = f.les;
      await this._hass.callWS({type: 'call_service', domain: 'vulcan_dom', service: j ? 'justify_absence' : 'send_message', service_data: Object.assign({pupil: q.nm}, data), return_response: true});
      this._pToast(j ? 'Usprawiedliwiono nieobecność' : 'Wysłano wiadomość'); if (this._skM && this._skM[q.k]) this._skM[q.k].t = 0; this._pSkF = null; this._pBack(); }
    catch (e) { f.busy = false; f.cf = false; f.err = (e && (e.message || e.code)) || 'Nie udało się'; this._pSkFR(); }
  }
  _pSkSeen() { let sn = {}; try { sn = JSON.parse(localStorage.getItem('pastel_sk_seen') || '{}') || {}; } catch (e) { sn = {}; } const cur = this._skSnap(), o = {}; Object.keys(cur).forEach((k) => { const c = cur[k], b = sn[k] || c; o[k] = {u: c.u > b.u, j: c.j > b.j, n: c.n > b.n, z: c.z > b.z, e: c.e > b.e, g: !!c.g && c.g !== b.g}; }); return o; }
  _skIt(k) {   /* konkretne pozycje ucznia do oznaczania nowosci: oceny, wiadomosci, sprawdziany/zadania, zmiany w planie, nieobecnosci */
    const st = this._hass.states, A = (x) => (st[this._skE(k, x)] || {attributes: {}}).attributes || {}, J = (x) => typeof x === 'string' ? x : JSON.stringify(x), o = {};
    const P = A('oceny').przedmioty; if (Array.isArray(P)) o.g = [].concat(...P.map((p) => (p.oceny || []).map((g) => [p.przedmiot, g.kolumna, g.ocena, g.data].join('|'))));
    const un = A('nieprzeczytane_wiadomosci').ostatnie; if (Array.isArray(un)) o.m = un.map((x) => 'u:' + (typeof x === 'string' ? x : (x.temat || x.subject || x.title || J(x))));
    const mm = (this._skM || {})[k]; if (mm && Array.isArray(mm.list)) o.mb = mm.list.map((x, i) => String(x.key || (x.subject || '') + '|' + (x.sent || i)));
    const cal = (this._skCal || {})[k]; if (cal && cal.t) o.d = (cal.duty || []).map((e) => e.t + '|' + (e.s && e.s.toISOString ? e.s.toISOString().slice(0, 10) : ''));
    const ch = A('zmiany_w_planie_7_dni').zmiany; if (Array.isArray(ch)) o.z = ch.map(J);
    const ju = A('do_usprawiedliwienia').do_usprawiedliwienia; if (Array.isArray(ju)) o.j = ju.map(J);
    return o; }
  _skItLoad() { try { return JSON.parse(localStorage.getItem('aurora_sk_items') || '{}') || {}; } catch (e) { return {}; } }
  _skItSave() { let S = []; try { S = this._skS(); } catch (e) { S = []; } if (!S.length) return; const sv = this._skItLoad();
    S.forEach((q) => { const cur = this._skIt(q.k), b = sv[q.k] = sv[q.k] || {}; Object.keys(cur).forEach((t) => { b[t] = cur[t]; }); });
    try { localStorage.setItem('aurora_sk_items', JSON.stringify(sv)); } catch (e) { /* ignore */ } }
  _pLeaveSk() { if (this._vw && this._vw.k === 'szkola') { try { this._skSeen(); this._skItSave(); } catch (e) { /* ignore */ } this._pSkB = null; } }
  _vw_szkola() {
    let S = []; try { S = this._skS(); } catch (e) { S = []; } if (!S.length) return '<div class="vc gl"><div class="empty">Nie znaleziono encji szkoły (integracja eduVULCAN)</div></div>';
    const q = S.find((x) => x.k === this._pSk.k) || S[0]; this._pSk.k = q.k; const t = this._pSk.t || 'przeglad', st = this._hass.states, k = q.k;
    if (!this._pSkN) this._pSkN = this._pSkSeen();   /* nowosci liczone wzgledem ostatniej wizyty; oznaczamy po wyjsciu z widoku */
    const NW = Object.assign({}, this._pSkN[k] || {}), V = (x) => { const o = st[this._skE(k, x)]; return o ? o.state : undefined; }, A = (x) => (st[this._skE(k, x)] || {attributes: {}}).attributes || {}, ok = (v) => v !== undefined && v !== 'unknown' && v !== 'unavailable' && v !== '';
    const nb = (f) => f ? '<span class="nwb">NOWE</span>' : '', AVC = ['#7aa2ff', '#f472b6', '#34d399', '#fbbf24'], si = S.indexOf(q), d0 = new Date(); d0.setHours(0, 0, 0, 0);
    const gc = (g) => { const d = parseInt((String(g).match(/[0-9]/) || [''])[0], 10); return !d ? 'g0' : d >= 6 ? 'g6' : 'g' + d; }, fm = (n) => String(n).replace('.', ',');
    this._skLoad(k); const cal = (this._skCal || {})[k] || {plan: [], duty: [], t: 0};
    if (!this._pSkB) this._pSkB = this._skItLoad();
    const IB = this._pSkB[k] || null, IC = this._skIt(k), isN = (t, key) => !!(IB && Array.isArray(IB[t]) && IB[t].indexOf(key) < 0), nwL = (t) => (IC[t] || []).filter((x) => isN(t, x));
    if (!IB) { try { const sv = this._skItLoad(); if (!sv[k]) { sv[k] = IC; localStorage.setItem('aurora_sk_items', JSON.stringify(sv)); } } catch (e) { /* ignore */ } }
    const NG = nwL('g'), NM = nwL('m').concat(nwL('mb')), ND = nwL('d'), NZ = nwL('z'), NJ = nwL('j'), gKey = (p, g) => [p.przedmiot, g.kolumna, g.ocena, g.data].join('|');
    if (NG.length) NW.g = true; if (NM.length) NW.u = true; if (ND.length) NW.e = true; if (NZ.length) NW.z = true; if (NJ.length) NW.j = true;
    const nwAny = (x) => x && (x.u || x.j || x.n || x.z || x.e || x.g);
    const sel = `<div class="tabs">${S.map((x, i) => `<button class="${x.k === k ? 'on' : ''}" data-a="skp" data-k="${esc(x.k)}"><span style="display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;background:${AVC[i % 4]};color:#08121f;font-weight:700;font-size:11px;margin-right:7px">${esc(String(x.nm).charAt(0))}</span>${esc(String(x.nm).split(' ')[0])}${nwAny(x.k === k ? NW : this._pSkN[x.k]) ? '<span class="nwb">•</span>' : ''}</button>`).join('')}</div>`;
    const TB = [['przeglad', 'Przegląd'], ['oceny', 'Oceny'], ['plan', 'Plan'], ['zadania', 'Zadania'], ['frekwencja', 'Frekwencja'], ['wiadomosci', 'Wiadomości']];
    const tabs = `<div class="tabs">${TB.map((x) => `<button class="${t === x[0] ? 'on' : ''}" data-a="skt" data-t="${x[0]}">${x[1]}${x[0] === 'oceny' && NW.g ? '<span class="nwb">•</span>' : x[0] === 'wiadomosci' && NW.u ? '<span class="nwb">•</span>' : x[0] === 'frekwencja' && NW.j ? '<span class="nwb">•</span>' : x[0] === 'zadania' && NW.e ? '<span class="nwb">•</span>' : x[0] === 'plan' && NW.z ? '<span class="nwb">•</span>' : ''}</button>`).join('')}</div>`;
    const lt = (iso) => { const d = new Date(iso); return isNaN(d) ? '—' : String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
    let body = '';
    if (t === 'przeglad') {
      const avg = ok(V('oceny')) ? parseFloat(V('oceny')) : null, la = A('ostatnia_ocena'), lg = V('ostatnia_ocena'), at = A('do_usprawiedliwienia'), nt = A('uwagi'), l0 = A('pierwsza_lekcja_dzis'), l1 = A('pierwsza_lekcja_jutro'), chg = A('zmiany_w_planie_7_dni').zmiany || [];
      const NWC = [].concat(NG.map((x) => { const f = x.split('|'); return ['mdi:star-circle-outline', 'Nowa ocena ' + f[2], f[0] + (f[1] ? ' · ' + f[1] : ''), 'oceny']; }), NM.map((x) => ['mdi:email-alert-outline', 'Nowa wiadomość', x.replace(/^u:/, '').split('|')[0], 'wiadomosci']),
        ND.map((x) => { const f = x.split('|'); return ['mdi:clipboard-text-clock-outline', 'Nowy wpis: ' + (f[0].split(':')[0] || 'sprawdzian'), (f[0].split(':').slice(1).join(':').trim() || f[0]) + (f[1] ? ' · ' + f[1].slice(8, 10) + '.' + f[1].slice(5, 7) : ''), 'zadania']; }),
        NZ.map((x) => ['mdi:swap-horizontal', 'Zmiana w planie', (() => { try { const o2 = JSON.parse(x); return typeof o2 === 'object' ? (o2.przedmiot || o2.opis || o2.zmiana || '') + (o2.data ? ' · ' + o2.data : '') : String(o2); } catch (e) { return x; } })(), 'plan']),
        NJ.map((x) => ['mdi:calendar-alert', 'Nieobecność do usprawiedliwienia', (() => { try { const o2 = JSON.parse(x); return typeof o2 === 'object' ? [o2.data || o2.date, o2.przedmiot].filter(Boolean).join(' · ') : String(o2); } catch (e) { return x; } })(), 'frekwencja']),
        NW.n ? [['mdi:alert-decagram-outline', 'Nowa uwaga', 'sprawdź w zakładce Frekwencja', 'frekwencja']] : []);
      const nwCard = NWC.length ? `<div class="vc gl sknw"><h4>Co nowego<span class="nwb">${NWC.length}</span></h4>${NWC.slice(0, 12).map((x) => `<button class="row" data-a="skt" data-t="${x[3]}" style="margin-bottom:6px"><ha-icon icon="${x[0]}" style="color:#ffb340"></ha-icon><div style="min-width:0"><b>${esc(x[1])}</b><small>${esc(x[2])}</small></div><ha-icon icon="mdi:chevron-right" style="opacity:.5;color:inherit"></ha-icon></button>`).join('')}</div>` : '';
      body = nwCard + `<div class="vc gl"><div class="tg"><div><b style="color:${avg >= 5 ? '#3fe0a5' : avg >= 4 ? '#b4e36b' : avg >= 3 ? '#ffc24b' : avg ? '#ff6b81' : 'inherit'}">${avg === null || isNaN(avg) ? '—' : fm(avg.toFixed(2))}</b><small>średnia</small></div><div><b>${ok(lg) ? esc(lg) : '—'}</b><small>ostatnia ocena${nb(NW.g)}</small>${la && la.przedmiot ? `<small style="text-transform:none;letter-spacing:0;margin-top:3px">${esc(la.przedmiot)}</small>` : ''}</div>
        <div><b>${at.frekwencja_procent != null ? fm(Math.round(at.frekwencja_procent * 10) / 10) + '%' : '—'}</b><small>frekwencja${nb(NW.j)}</small></div><div><b>${ok(V('szczesliwy_numerek')) ? esc(V('szczesliwy_numerek')) : '—'}</b><small>szczęśliwy numerek</small></div>
        <div><b>${nt.pozytywne != null ? '+' + nt.pozytywne + ' / −' + nt.negatywne : '—'}</b><small>uwagi${nb(NW.n)}</small></div><div><b>${ok(V('nieprzeczytane_wiadomosci')) ? esc(V('nieprzeczytane_wiadomosci')) : '0'}</b><small>nieprzeczytane${nb(NW.u)}</small></div></div></div>
        <div class="vc gl"><h4>Najbliższe lekcje</h4>${[['Dziś', l0], ['Jutro', l1]].map(([lb, a]) => a && a.przedmiot ? `<div class="ls"><div class="tm"><b style="font-size:15px">${lt(V(lb === 'Dziś' ? 'pierwsza_lekcja_dzis' : 'pierwsza_lekcja_jutro'))}</b>${lb}</div><div><b>${esc(a.przedmiot)}</b><small>${a.lekcja ? 'lekcja ' + a.lekcja + ' · ' : ''}${a.sala ? 'sala ' + esc(a.sala) : ''}${a.nauczyciel ? ' · ' + esc(a.nauczyciel) : ''}${a.zmiana ? ' · zmiana w planie' : ''}</small></div></div>` : `<div class="ls"><div class="tm">${lb}</div><div><b style="opacity:.6">brak zajęć</b></div></div>`).join('')}</div>
        ${chg.length ? `<div class="vc gl" style="border-color:#ffb34088"><h4>Zmiany w planie${nb(NW.z)}</h4>${chg.slice(0, 6).map((x) => `<div class="row${isN('z', typeof x === 'string' ? x : JSON.stringify(x)) ? ' nw' : ''}" style="margin-bottom:6px"><ha-icon icon="mdi:swap-horizontal"></ha-icon><div><b>${esc(typeof x === 'string' ? x : (x.przedmiot || x.opis || x.zmiana || JSON.stringify(x)))}${isN('z', typeof x === 'string' ? x : JSON.stringify(x)) ? '<span class="nwb">NOWE</span>' : ''}</b><small>${esc(typeof x === 'object' ? (x.data || x.dzien || '') : '')}</small></div></div>`).join('')}</div>` : ''}
        ${ok(V('najblizszy_sprawdzian')) ? `<div class="vc gl"><h4>Najbliższy sprawdzian</h4><div style="font-size:16px;font-weight:600">${esc(V('najblizszy_sprawdzian'))}</div></div>` : ''}`;
    } else if (t === 'oceny') {
      const P = (A('oceny').przedmioty || []).slice().sort((a, b) => String(a.przedmiot).localeCompare(String(b.przedmiot), 'pl'));
      body = P.length ? P.map((p, i) => { const gs = (p.oceny || []).slice().sort((a, b) => String(b.data).localeCompare(String(a.data))), vals = gs.map((g) => { const d = parseInt((String(g.ocena).match(/[0-9]/) || [''])[0], 10); if (!d) return null; return [d + (/\+/.test(g.ocena) ? .5 : /[-−]/.test(g.ocena) ? -.25 : 0), g.waga || 1]; }).filter(Boolean), wsum = vals.reduce((x, y) => x + y[1], 0), av = wsum ? vals.reduce((x, y) => x + y[0] * y[1], 0) / wsum : null, key = 'sj:' + k + ':' + i, open = this._pSkx.has(key);
        const pN = gs.some((g) => isN('g', gKey(p, g)));
        return `<div class="sj${open ? ' open' : ''}${pN ? ' nw' : ''}"><button data-a="exp" data-k="${esc(key)}"><span class="sn">${esc(p.przedmiot)}${pN ? '<span class="nwb">NOWE</span>' : ''}</span><span class="sa" style="color:${av === null ? 'inherit' : av >= 5 ? '#3fe0a5' : av >= 4 ? '#b4e36b' : av >= 3 ? '#ffc24b' : '#ff6b81'}">${av === null ? '' : fm(av.toFixed(2))}</span><ha-icon class="chev" icon="mdi:chevron-down" style="opacity:.6"></ha-icon></button>
          <div class="gl3">${gs.slice(0, 8).map((g) => `<span class="gd ${gc(g.ocena)}${isN('g', gKey(p, g)) ? ' nw' : ''}">${esc(g.ocena)}</span>`).join('')}</div><div class="sdt">${gs.map((g) => `<div class="gr"><span class="gd ${gc(g.ocena)}${isN('g', gKey(p, g)) ? ' nw' : ''}">${esc(g.ocena)}</span><div style="flex:1;min-width:0"><b style="font-weight:500">${esc(g.kolumna || '')}${isN('g', gKey(p, g)) ? '<span class="nwb">NOWA</span>' : ''}</b><small>${esc(String(g.data || '').slice(0, 10))} · waga ${esc(g.waga != null ? g.waga : 1)}</small></div></div>`).join('')}</div></div>`; }).join('') : '<div class="vc gl"><div class="empty">Brak ocen</div></div>';
    } else if (t === 'plan') {
      const ev = (cal.plan || []).slice().sort((a, b) => a.s - b.s), now = Date.now(), days = {};
      ev.forEach((e) => { const dk = e.s.getFullYear() + '-' + e.s.getMonth() + '-' + e.s.getDate(); (days[dk] = days[dk] || {d: e.s, L: []}).L.push(e); });
      const ks = Object.keys(days).slice(0, 6);
      body = ks.length ? ks.map((dk) => { const x = days[dk], dd = Math.round((new Date(x.d.getFullYear(), x.d.getMonth(), x.d.getDate()) - d0) / 86400000);
        return `<div class="sec" style="padding:0;margin:14px 0 8px">${dd === 0 ? 'Dziś' : dd === 1 ? 'Jutro' : DAYS[x.d.getDay()]} · ${x.d.getDate()} ${MONTHS[x.d.getMonth()]}</div>` + x.L.map((e, i) => { const cur = e.s.getTime() <= now && e.e.getTime() >= now, past = e.e.getTime() < now; return `<div class="ls${cur ? ' cur' : ''}${past ? ' past' : ''}"><div class="tm"><b style="font-size:14px">${lt(e.s)}</b>${lt(e.e)}</div><div><b>${esc(e.t)}</b><small>${e.loc ? 'sala ' + esc(e.loc) : ''}${cur ? ' · trwa teraz' : ''}${e.desc ? ' · ' + esc(String(e.desc).slice(0, 60)) : ''}</small></div></div>`; }).join(''); }).join('') : `<div class="vc gl"><div class="empty">${cal.t ? 'Brak zajęć w najbliższych dniach' : 'Wczytuję plan…'}</div></div>`;
    } else if (t === 'zadania') {
      const duty = (cal.duty || []).map((ev) => { const dd = Math.round((new Date(ev.s.getFullYear(), ev.s.getMonth(), ev.s.getDate()) - d0) / 86400000), m = /^([^:]+):\s*(.*)$/.exec(ev.t) || []; return {dd, kind: (m[1] || 'Sprawdzian').trim(), subj: (m[2] || ev.t).trim(), s: ev.s, desc: ev.desc, nw: isN('d', ev.t + '|' + (ev.s && ev.s.toISOString ? ev.s.toISOString().slice(0, 10) : ''))}; }).filter((x) => x.dd >= 0).sort((a, b) => a.dd - b.dd);
      body = duty.length ? duty.map((x) => `<div class="sk${x.nw ? ' nw' : ''}"><ha-icon icon="${/^zadanie/i.test(x.kind) ? 'mdi:notebook-edit-outline' : 'mdi:clipboard-text-clock-outline'}" style="color:var(--a)"></ha-icon><div><b>${esc(x.subj)}${x.nw ? '<span class="nwb">NOWE</span>' : ''}</b><small>${esc(x.kind)} · ${x.s.getDate()} ${MONTHS[x.s.getMonth()]}${x.desc ? ' · ' + esc(String(x.desc).slice(0, 70)) : ''}</small></div><span class="wh${x.dd <= 1 ? ' soon' : ''}">${x.dd === 0 ? 'dziś' : x.dd === 1 ? 'jutro' : 'za ' + x.dd + ' dni'}</span></div>`).join('') : `<div class="vc gl"><div class="empty">${cal.t ? 'Brak sprawdzianów i zadań na najbliższe tygodnie ✨' : 'Wczytuję…'}</div></div>`;
    } else if (t === 'frekwencja') {
      const at = A('do_usprawiedliwienia'), nt = A('uwagi'), pc = at.frekwencja_procent, C = 2 * Math.PI * 52, lst = at.do_usprawiedliwienia || [];
      body = `<div class="vc gl" style="text-align:center"><svg viewBox="0 0 120 120" width="170" height="170"><circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="9"/><circle cx="60" cy="60" r="52" fill="none" stroke="${pc >= 90 ? '#3fe0a5' : pc >= 75 ? '#ffc24b' : '#ff5d73'}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${(C * Math.max(.03, (pc || 0) / 100)).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 60 60)" style="filter:drop-shadow(0 0 8px ${pc >= 90 ? '#3fe0a5' : '#ffc24b'})"/><text x="60" y="66" text-anchor="middle" fill="#fff" font-size="24" font-weight="300">${pc != null ? fm(Math.round(pc * 10) / 10) + '%' : '—'}</text></svg>
        <div class="kv" style="grid-template-columns:repeat(3,1fr)"><div><b>${at.nieobecnosci != null ? at.nieobecnosci : '—'}</b><small>nieobecności</small></div><div><b>${at.spoznienia != null ? at.spoznienia : '—'}</b><small>spóźnienia</small></div><div><b>${at.lekcji_w_oknie != null ? at.lekcji_w_oknie : '—'}</b><small>lekcji w oknie</small></div></div></div>
        <div class="vc gl"><h4>Do usprawiedliwienia${nb(NW.j)}</h4>${lst.length ? lst.map((x) => `<div class="row${isN('j', typeof x === 'string' ? x : JSON.stringify(x)) ? ' nw' : ''}" style="margin-bottom:6px"><ha-icon icon="mdi:calendar-alert"></ha-icon><div><b>${esc(typeof x === 'string' ? x : (x.data || x.date || x.przedmiot || JSON.stringify(x)))}${isN('j', typeof x === 'string' ? x : JSON.stringify(x)) ? '<span class="nwb">NOWE</span>' : ''}</b><small>${esc(typeof x === 'object' ? [x.przedmiot, x.lekcja != null ? 'lekcja ' + x.lekcja : '', x.rodzaj].filter(Boolean).join(' · ') : '')}</small></div></div>`).join('') : '<div class="empty">Wszystko usprawiedliwione ✨</div>'}${lst.length ? '<button class="row" data-a="skform" data-m="jus" style="margin:10px 0 0"><ha-icon icon="mdi:check-decagram-outline"></ha-icon><div><b>Usprawiedliw nieobecność</b><small>wyślij do dziennika</small></div></button>' : ''}</div>
        <div class="vc gl"><h4>Uwagi${nb(NW.n)}</h4><div class="kv" style="grid-template-columns:1fr 1fr;margin-top:0"><div><b style="color:#3fe0a5">${nt.pozytywne != null ? nt.pozytywne : '—'}</b><small>pozytywne</small></div><div><b style="color:#ff6b81">${nt.negatywne != null ? nt.negatywne : '—'}</b><small>negatywne</small></div></div></div>`;
    } else {
      const un = A('nieprzeczytane_wiadomosci'), unl = un.ostatnie || [], mm = (this._skM || {})[k], nU = ok(V('nieprzeczytane_wiadomosci')) ? parseInt(V('nieprzeczytane_wiadomosci'), 10) || 0 : 0;
      if (!mm || (!mm.busy && Date.now() - (mm.t || 0) > 120000)) setTimeout(() => this._skMsgs(q), 0);   /* skrzynka laduje sie sama, co najwyzej raz na 2 min; tresc nie siedzi w encjach */
      const prem = ((this._skR || {})[k] || {}).err && /PREMIUM/i.test(this._skR[k].err), fd = (iso) => { const d = new Date(iso); return isNaN(d) ? '' : d.toLocaleString('pl-PL', {day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit'}); };
      body = `<div class="vc gl"><div class="big" style="gap:12px"><ha-icon icon="mdi:email-outline"></ha-icon><div><b style="font-size:40px">${nU}</b><span>nieprzeczytane${nb(NW.u)}</span></div></div></div>`
        + (unl.length ? `<div class="vc gl"><h4>Nieprzeczytane</h4>${unl.map((x) => { const uk = 'u:' + (typeof x === 'string' ? x : (x.temat || x.subject || x.title || JSON.stringify(x))); return `<div class="row${isN('m', uk) ? ' nw' : ''}" style="margin-bottom:6px"><ha-icon icon="mdi:email-alert-outline" style="color:#ffb340"></ha-icon><div><b>${esc(typeof x === 'string' ? x : (x.temat || x.subject || x.title || 'Wiadomość'))}${isN('m', uk) ? '<span class="nwb">NOWA</span>' : ''}</b></div></div>`; }).join('')}</div>` : '')
        + (!mm || (mm.busy && !mm.list && !mm.err) ? '<div class="vc gl"><div class="empty">Wczytuję wiadomości…</div></div>'
          : mm.err ? `<div class="vc gl"><div class="empty" style="color:#ff8a9a">Nie udało się pobrać wiadomości: ${esc(mm.err)}</div></div>`
          : mm.list && mm.list.length ? mm.list.map((x, i) => { const key = 'msg:' + k + ':' + (x.key || i), open = this._pExp.has(key), txt = this._skTxt(x.content).slice(0, 3500), mN = isN('mb', String(x.key || (x.subject || '') + '|' + (x.sent || i)));
            return `<div class="iw${open ? ' open' : ''}"><button class="row" data-a="exp" data-k="${esc(key)}"><ha-icon icon="${x.read ? 'mdi:email-open-outline' : 'mdi:email-alert-outline'}" style="color:${x.read ? 'var(--a)' : '#ffb340'}"></ha-icon><div style="min-width:0"><b style="${x.read && !mN ? 'font-weight:500' : ''}">${esc(x.subject || '(bez tematu)')}${!x.read || mN ? '<span class="nwb">NOWA</span>' : ''}</b><small>${esc(x.sender || '')}${x.sent ? ' · ' + fd(x.sent) : ''}</small></div><ha-icon class="chev" icon="mdi:chevron-down"></ha-icon></button><div class="det" style="padding-left:14px;white-space:pre-wrap">${esc(txt) || '<span style="opacity:.6">(brak treści)</span>'}</div></div>`; }).join('')
          : `<div class="vc gl"><div class="empty">${prem ? 'Skrzynka jest niedostępna: dziennik wymaga konta eduVULCAN Premium (błąd 111), więc nie można odczytać wiadomości.' : 'Brak wiadomości'}</div></div>`)
        + `<button class="row" data-a="skform" data-m="msg"><ha-icon icon="mdi:email-edit-outline"></ha-icon><div><b>Napisz wiadomość</b><small>do nauczyciela lub wychowawcy</small></div></button>`
        + `<button class="row" data-a="skmsgs"><ha-icon icon="mdi:email-sync-outline"></ha-icon><div><b>${mm && mm.busy ? 'Odświeżam…' : 'Odśwież wiadomości'}</b><small>pobierz skrzynkę z dziennika</small></div></button>`;
    }
    return `<div class="stu" style="margin:0 0 10px"><span class="av" style="background:${AVC[si % 4]}">${esc(String(q.nm).charAt(0))}</span>${esc(q.nm)}</div>` + (S.length > 1 ? sel : '') + tabs + body;
  }
  _pAuAgo(t) { if (!t) return 'nigdy nie uruchomiona'; const d = new Date(t), s0 = (Date.now() - d.getTime()) / 1000; if (isNaN(s0)) return ''; if (s0 < 60) return 'przed chwilą'; if (s0 < 3600) return Math.floor(s0 / 60) + ' min temu'; if (s0 < 86400) return Math.floor(s0 / 3600) + ' godz. temu';
    const dd = Math.floor(s0 / 86400); return dd === 1 ? 'wczoraj, ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0') : dd < 7 ? dd + ' dni temu' : d.toLocaleDateString('pl-PL', {day: 'numeric', month: 'short', year: d.getFullYear() === new Date().getFullYear() ? undefined : 'numeric'}); }
  _pAuList() {   /* widok Automatyzacje: lista z filtrem, szukaniem, grupami po obszarach, uruchamianiem i wlaczaniem */
    const vb = this.shadowRoot.getElementById('vb'), box = vb && vb.querySelector('#aul'); if (!box || !this._hass) return;
    const H = this._hass, st = H.states, ER = H.entities || {}, DV = H.devices || {}, AR = H.areas || {}, f = this._auF || 'all', q = (this._auQ || '').trim().toLowerCase();
    const all = Object.keys(st).filter((e) => e.startsWith('automation.')).map((e) => { const o = st[e], r = ER[e] || {}, aid = r.area_id || (r.device_id && DV[r.device_id] ? DV[r.device_id].area_id : null);
      return {e, n: String(o.attributes.friendly_name || e), on: o.state === 'on', bad: o.state === 'unavailable', lt: o.attributes.last_triggered, cur: o.attributes.current || 0, a: aid && AR[aid] ? AR[aid].name : ''}; });
    const nOn = all.filter((x) => x.on).length, L = all.filter((x) => (f === 'all' || (f === 'on' ? x.on : !x.on)) && (!q || x.n.toLowerCase().indexOf(q) >= 0 || x.e.indexOf(q) >= 0 || x.a.toLowerCase().indexOf(q) >= 0));
    const G = {}; L.forEach((x) => { (G[x.a] = G[x.a] || []).push(x); }); const keys = Object.keys(G).sort((a, b) => (a ? 0 : 1) - (b ? 0 : 1) || a.localeCompare(b, 'pl'));
    const arm = this._auArm && Date.now() - this._auArm.t < 3500 ? this._auArm.e : '';
    const row = (x) => `<div class="row au-r${x.on ? ' on' : ''}${x.bad ? ' bad' : ''}"><ha-icon icon="${x.bad ? 'mdi:robot-off-outline' : x.cur ? 'mdi:robot-excited-outline' : x.on ? 'mdi:robot-outline' : 'mdi:robot-off-outline'}"></ha-icon><div class="au-t"><b>${esc(x.n)}</b><small>${x.bad ? 'niedostępna' : (x.cur ? 'działa teraz · ' : '') + esc(this._pAuAgo(x.lt))}</small></div>
      <button class="au-run${arm === x.e ? ' arm' : ''}" data-a="aurun" data-e="${esc(x.e)}" aria-label="Uruchom teraz"${x.bad ? ' disabled' : ''}><ha-icon icon="mdi:play"></ha-icon><span>${arm === x.e ? 'Na pewno?' : 'Uruchom'}</span></button>
      <button class="au-sw" data-a="autog" data-e="${esc(x.e)}" aria-label="${x.on ? 'Wyłącz' : 'Włącz'}"${x.bad ? ' disabled' : ''}><span class="sw"></span></button></div>`;
    const h = `<div class="au-f">${[['all', 'Wszystkie', all.length], ['on', 'Włączone', nOn], ['off', 'Wyłączone', all.length - nOn]].map((c) => `<button class="${f === c[0] ? 'on' : ''}" data-a="auf" data-v="${c[0]}">${c[1]}<em>${c[2]}</em></button>`).join('')}</div>`
      + (keys.length ? keys.map((k) => `<div class="vc gl au-g"><h4>${esc(k || (keys.length > 1 ? 'Bez obszaru' : 'Automatyzacje'))}<em>${G[k].length}</em></h4>${G[k].sort((a, b) => a.n.localeCompare(b.n, 'pl')).map(row).join('')}</div>`).join('')
        : `<div class="vc gl"><div class="empty">${all.length ? 'Brak automatyzacji pasujących do wyszukiwania' : 'Brak automatyzacji'}</div></div>`);
    if (this._pg.aul !== h) { this._pg.aul = h; box.innerHTML = h; }
  }
  _vw_baterie() {
    const nm = (e) => String((this._hass.states[e] || {attributes: {}}).attributes.friendly_name || e).replace(/\s*(bateria|battery|poziom baterii)\s*$/i, ''), low = PC.batLow || 30, crit = PC.batCrit || 10;
    const L = (PC.bats || []).map((e) => ({e, n: nm(e), v: this._n(e)})).sort((a, b) => (a.v === null ? 999 : a.v) - (b.v === null ? 999 : b.v)); if (!L.length) return '<div class="vc gl"><div class="empty">Brak skonfigurowanych baterii</div></div>';
    const col = (v) => v === null ? '#8b94a8' : v <= crit ? '#ff5d73' : v <= low ? '#ffc24b' : '#3fe0a5', bad = L.filter((x) => x.v !== null && x.v <= low).length;
    return `<div class="vc gl"><div class="big"><ha-icon icon="mdi:battery-heart-variant"></ha-icon><div><b style="font-size:40px">${L.length}</b><span>${bad ? bad + ' do wymiany lub ładowania' : 'wszystkie baterie w porządku'}</span></div></div></div><div class="vc gl">${L.map((x) => `<div class="bt"><div class="nm">${esc(x.n)}</div><div class="bw"><div class="barw"><i style="width:${x.v === null ? 0 : Math.max(3, x.v)}%;background:${col(x.v)};box-shadow:0 0 10px ${col(x.v)}"></i></div></div><b style="color:${col(x.v)}">${x.v === null ? '—' : Math.round(x.v) + '%'}</b></div>`).join('')}</div>`;
  }
  _vw_klimat() {
    const rooms = this._roomsL().filter((r) => r.t || r.h);
    return rooms.map((r) => { const p = this._pal(r.c), t = r.t ? this._n(r.t) : null, h = r.h ? this._n(r.h) : null, pts = r.t ? this._pHistPts(r.t) : null;
      return `<button class="vc gl" style="width:100%;text-align:left" data-a="room" data-r="${esc(r.id)}"><div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span style="width:38px;height:38px;border-radius:13px;display:grid;place-items:center;background:color-mix(in srgb,${p[1]} 28%,transparent);color:${p[1]}"><ha-icon icon="${r.icon || 'mdi:home'}"></ha-icon></span><b style="font-size:17px;flex:1">${esc(r.name)}</b><b style="font-size:26px;font-weight:300">${t === null ? '—' : t.toFixed(1).replace('.', ',') + '°'}</b>${h === null ? '' : `<span style="color:#8fd6ff;font-size:15px">${Math.round(h)}%</span>`}</div>${this._pSpark(pts, p[1], 1, '°')}</button>`; }).join('') || '<div class="vc gl"><div class="empty">Brak czujników</div></div>';
  }
  _vw_powietrze() {
    const air = this._pPm(), pur = PC.purifier, o = pur ? this._hass.states[pur] : null, on = o && o.state === 'on', modes = (o && o.attributes.preset_modes) || [], pm = o && o.attributes.preset_mode, C = 2 * Math.PI * 52;
    const frac = air[2] === null ? 0 : Math.min(1, air[2] / ((PC.pmLv || [10, 25, 35, 50])[3] * 1.4)), pts = PC.pm ? this._pHistPts(PC.pm) : null; let fl = null; try { fl = this._flt(); } catch (e) { fl = null; }
    return `<div class="vc gl" style="text-align:center"><svg viewBox="0 0 120 120" width="190" height="190"><defs><filter id="glw2" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur in="SourceGraphic" stdDeviation="4.0" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="9"/><circle cx="60" cy="60" r="52" fill="none" stroke="${air[1]}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${(C * Math.max(.04, frac)).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 60 60)" filter="url(#glw2)"/><text x="60" y="64" text-anchor="middle" fill="#fff" font-size="26" font-weight="300">${air[2] === null ? '—' : Math.round(air[2])}</text><text x="60" y="80" text-anchor="middle" fill="rgba(255,255,255,.6)" font-size="9">µg/m³ PM2.5</text></svg>
      <div style="font-size:22px;font-weight:600;color:${air[1]}">${air[0]}</div><div style="opacity:.65;font-size:12px;margin-top:2px">norma WHO: 15 µg/m³ (doba)</div></div>
      ${pur ? `<div class="vc gl"><h4>Oczyszczacz</h4><button class="row${on ? ' on' : ''}" data-a="purifier"><ha-icon icon="mdi:air-purifier"></ha-icon><div><b>${on ? 'Pracuje' : 'Wyłączony'}</b><small>${pm ? 'tryb: ' + esc(pm) : 'dotknij, aby ' + (on ? 'wyłączyć' : 'włączyć')}</small></div><span class="sw"></span></button>${modes.length ? `<div class="sg">${modes.map((m) => `<button class="${m === pm ? 'on' : ''}" data-a="pmode" data-m="${esc(m)}">${esc(m.charAt(0).toUpperCase() + m.slice(1))}</button>`).join('')}</div>` : ''}</div>` : ''}
      <div class="vc gl"><h4>PM2.5 · 24 h</h4>${this._pSpark(pts, air[1], 0, '')}</div>${fl ? `<div class="vc gl"><h4>Filtr</h4><div class="barw"><i style="width:${fl.life}%;background:${fl.sev ? (fl.sev > 1 ? '#ff5d73' : '#ffc24b') : '#3fe0a5'}"></i></div><div class="mm"><span>pozostało <b>${Math.round(fl.life)}%</b></span><span>${fl.left != null ? '≈ ' + fl.left + ' godz. do wymiany' : ''}</span></div></div>` : ''}`;
  }
  _vw_pokoj(id) {
    const r = (PC.rooms || []).find((x) => x.id === id); if (!r) return '<div class="empty">Nie znaleziono pokoju</div>';
    const t = r.t ? this._n(r.t) : null, h = r.h ? this._n(r.h) : null, lx = r.lux ? this._n(r.lux) : null, on = r.occ && this._s(r.occ) === 'on', st = this._hass.states;
    const dev = (r.dev || []).filter((x) => !/^cover\./.test(x[0])), cvs = (r.dev || []).filter((x) => /^cover\./.test(x[0]) && st[x[0]]), mp = (r.mp || []).filter((e) => st[e]);
    const cT = r.t ? this._pSpark(this._pHistPts(r.t), '#ff6b81', 1, '°') : '', cH = r.h ? this._pSpark(this._pHistPts(r.h), '#5ec8ff', 0, '%') : '';
    const kv = [t === null ? '' : `<div><b>${t.toFixed(1).replace('.', ',')}°</b><small>temperatura</small></div>`, h === null ? '' : `<div><b>${Math.round(h)}%</b><small>wilgotność</small></div>`, lx === null ? '' : `<div><b>${Math.round(lx)} lx</b><small>światło</small></div>`].filter(Boolean);   /* pokazuje tylko czujniki, ktore pokoj ma (np. przedpokoj: samo swiatlo) */
    const P = [`<div class="vc gl"><div class="kv" style="margin-top:0;grid-template-columns:repeat(${Math.max(1, kv.length)},1fr)">${kv.join('')}</div>${r.occ ? `<div style="margin-top:12px;text-align:center"><span class="occ${on ? ' on' : ''}"><i></i>${on ? 'ktoś jest w pokoju' : 'pusto'}</span></div>` : ''}</div>`,
      `${r.climate && st[r.climate] ? this._pClimateCard(r.climate, 'Termostat') : ''}`,
      `${(() => { const au = r.auto ? this._s(r.auto) : ''; if (!r.auto || au === 'unavailable' || !au) return ''; const o = au === 'on', fn = (st[r.auto].attributes || {}).friendly_name || 'Automatyka świateł'; return `<div class="vc gl"><h4>Automatyka</h4><button class="row${o ? ' on' : ''}" data-a="aut" data-e="${esc(r.auto)}"><ha-icon icon="${o ? 'mdi:timer-outline' : 'mdi:timer-off-outline'}"></ha-icon><div><b>Automatyczne gaszenie świateł</b><small>${esc(fn)} · ${o ? 'włączona' : 'wyłączona'}</small></div><span class="sw"></span></button></div>`; })()}`,
      `${r.msg ? `<div class="vc gl"><h4>Panel w pokoju</h4><button class="row" data-a="msgdlg" data-r="${esc(r.id)}"><ha-icon icon="mdi:message-text-outline"></ha-icon><div><b>Wyślij wiadomość na panel</b><small>tekst wyświetli się na ekranie w pokoju</small></div></button></div>` : ''}`,
      `${dev.length ? '<div class="vc gl"><h4>Urządzenia</h4>' + dev.map((x) => { const s = this._s(x[0]), o = s === 'on'; return `<button class="row${o ? ' on' : ''}" data-a="tg" data-e="${esc(x[0])}"><ha-icon icon="${x[2] || 'mdi:power'}"></ha-icon><div><b>${esc(x[1])}</b><small>${o ? 'włączone' : s === 'unavailable' ? 'niedostępne' : 'wyłączone'}</small></div>${this._pBp(x[0]) ? `<i class="bp">${this._pBp(x[0])}</i>` : ''}<span class="sw"></span></button>`; }).join('') + '</div>' : ''}`,
      `${cvs.length ? '<div class="vc gl"><h4>Zasłony i bramy</h4>' + cvs.map((x) => this._pCoverRow(x[0], x[1])).join('') + '</div>' : ''}`,
      `${(PC.wash && PC.wash.status && PC.wash.room === r.id) ? this._pWashCard() : ''}`,
      `${mp.length ? '<div class="vc gl"><h4>Multimedia</h4>' + mp.map((e) => this._pMp(e)).join('') + '</div>' : ''}`,
      `${(r.energy && this._pEnOn()) ? this._vw_energia() : ''}`,
      `${cT ? `<div class="vc gl"><h4>Temperatura · 24 h</h4>${cT}</div>` : ''}`,
      `${cH ? `<div class="vc gl"><h4>Wilgotność · 24 h</h4>${cH}</div>` : ''}`];   /* 0 stan, 1 termostat, 2 automatyka, 3 panel, 4 urzadzenia, 5 zaslony, 6 pralka, 7 multimedia, 8 energia, 9 wykres temp., 10 wykres wilg. */
    ['stan', 'termostat', 'automatyka', 'panel', 'urzadzenia', 'zaslony', 'pralka', 'multimedia', 'energia', 'temp', 'wilg'].forEach((nm, i) => { if (P[i]) P[i] = P[i].replace(/^(\s*<[a-z]+)/, '$1 data-blk="' + nm + '"'); });   /* stale nazwy blokow dla swobodnego ukladu widoku */
    if (this._tb && this._pStyle() === 'bento' && !this._pVFreeOn('pokoj', id)) return `<div class="rcl">${[0, 1, 4, 5, 7, 6, 8, 2, 3].map((k) => P[k]).join('')}</div><div class="rch">${P[9]}${P[10]}</div>`;   /* uklad Kafelki: kazdy pokoj ma te same miejsca na sekcje */
    return P.join('\n      ');
  }
  _pMp(e) {
    const o = this._hass.states[e]; if (!o) return ''; const a = o.attributes || {}, on = !['off', 'unavailable', 'unknown', 'standby'].includes(o.state), pl = o.state === 'playing', nm = a.friendly_name || e, key = 'mp:' + e, open = this._pExp.has(key), sf = a.supported_features || 0;
    const bt = (act, ic, lb, x) => `<button data-a="${act}" data-e="${esc(e)}"${x || ''} aria-label="${lb}"><ha-icon icon="${ic}"></ha-icon></button>`, vol = a.volume_level != null ? Math.round(a.volume_level * 100) : null, srcs = (a.source_list || []).slice(0, 10);
    return `<div class="iw mpx${open ? ' open' : ''}${on ? ' on' : ''}"><div class="mp${on ? ' on' : ''}" data-a="exp" data-k="${esc(key)}" style="margin:0;border:0;cursor:pointer"><span class="mi"><ha-icon icon="${/radio/i.test(nm) ? 'mdi:radio' : /dekoder|decoder|box/i.test(nm) ? 'mdi:set-top-box' : 'mdi:television'}"></ha-icon></span><div><b>${esc(nm)}</b><small>${esc(a.media_title || (o.state === 'unavailable' ? 'niedostępny' : o.state === 'off' ? 'wyłączony' : o.state))}</small></div><div class="ct">${on ? bt('mpp', pl ? 'mdi:pause' : 'mdi:play', 'Odtwarzanie') : ''}<ha-icon class="chev" icon="mdi:chevron-down" style="align-self:center"></ha-icon></div></div>
      <div class="det mpd"><div class="mpc">${bt('mpa', 'mdi:skip-previous', 'Poprzedni', ' data-s="media_previous_track"')}${bt('mpp', pl ? 'mdi:pause' : 'mdi:play', 'Odtwarzanie')}${bt('mpa', 'mdi:skip-next', 'Następny', ' data-s="media_next_track"')}${bt('mpa', 'mdi:stop', 'Stop', ' data-s="media_stop"')}${bt('mpa', o.state === 'off' ? 'mdi:power' : 'mdi:power-standby', 'Zasilanie', ' data-s="' + (o.state === 'off' ? 'turn_on' : 'turn_off') + '"')}</div>
      ${vol !== null ? `<div class="mpc" style="gap:10px"><button data-a="mpm" data-e="${esc(e)}" aria-label="Wycisz"><ha-icon icon="${a.is_volume_muted ? 'mdi:volume-off' : 'mdi:volume-high'}"></ha-icon></button><input type="range" min="0" max="100" value="${vol}" data-a="mps" data-e="${esc(e)}" style="flex:1;accent-color:var(--a)"><b style="width:38px;text-align:right;font-size:13px">${vol}%</b></div>` : ''}
      ${srcs.length ? `<div class="mpsr">${srcs.map((x) => `<button class="${a.source === x ? 'on' : ''}" data-a="mpsrc" data-e="${esc(e)}" data-v="${esc(x)}">${esc(x)}</button>`).join('')}</div>` : ''}</div></div>`;
  }
  _pGdLoad(id, force, mode) {
    const key = id + (mode === 'allow' ? '_ok' : ''), ent = 'todo.guard_' + id + (mode === 'allow' ? '_dozwolone' : '');
    this._pGd = this._pGd || {}; const c = this._pGd[key]; if (c && (c.busy || (!force && Date.now() - c.t < 60000))) return; this._pGd[key] = Object.assign({items: []}, c, {busy: true, t: Date.now()});
    this._hass.callWS({type: 'todo/item/list', entity_id: ent}).then((r) => { this._pGd[key] = {items: (r && r.items) || [], t: Date.now()}; }).catch(() => { this._pGd[key] = {items: (c && c.items) || [], t: Date.now()}; })
      .then(() => { if (this._ovK === 'sheet' && (this._shF === 'guardapps' || this._shF === 'glim')) this._pSheet(this._shF); else if (this._vw && this._vw.k === 'guard') this._pVRender(true); });
  }
  _pGdTime(g) {   /* czas w aplikacjach, bonus, prosby, znajdz telefon, harmonogram, nagroda */
    const S = this._hass.states, id = g.id, u = S['sensor.aurora_guard_' + id + '_usage'], at = (u && u.attributes) || {}, apps = (at.apps || []).slice(0, 5), wk = at.week || [], tot = u ? parseInt(u.state, 10) || 0 : 0, num = (e) => { const x = S[e]; return x ? Math.round(parseFloat(x.state)) || 0 : null; };
    const fm = (m) => m >= 60 ? Math.floor(m / 60) + ' godz. ' + (m % 60 ? m % 60 + ' min' : '') : m + ' min', bonus = num('input_number.guard_bonus_' + id), rew = num('input_number.guard_nagroda_' + id), mx = Math.max.apply(null, apps.map((x) => x.m).concat([1])), wmx = Math.max.apply(null, wk.concat([1]));
    const DN = ['Nd', 'Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'So'], p2 = (n) => String(n).padStart(2, '0'), days = at.days || [], dayOff = (this._gdDay = this._gdDay || {})[id] || 0, maxOff = Math.max(days.length ? days.length - 1 : 0, wk.length ? wk.length - 1 : 0, 0);
    const dk = (o) => { const d = new Date(Date.now() - o * 86400000); return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }, ent = (o) => days.find((x) => x.d === dk(o)), tt = (o) => { if (o === 0) return tot; const e = ent(o); return e ? e.t : (wk.length > o ? wk[wk.length - 1 - o] : null); };
    const off = Math.min(dayOff, maxOff), dd = new Date(Date.now() - off * 86400000), lbl = off === 0 ? 'Dziś' : off === 1 ? 'Wczoraj' : DN[dd.getDay()] + ' ' + dd.getDate() + ' ' + MONTHS[dd.getMonth()] + ' · ' + off + ' dni temu';
    const dApps = off === 0 ? apps.length ? (at.apps || []).slice(0, 8) : [] : ((ent(off) || {}).a || []).slice(0, 8), dT = tt(off), mx2 = Math.max.apply(null, dApps.map((x) => x.m).concat([1]));
    const upd = at.updated ? new Date(at.updated) : null, um = upd && !isNaN(upd) ? Math.max(0, Math.round((Date.now() - upd.getTime()) / 60000)) : null;   /* ostatni raport czasu z telefonu (wysylany co ok. 30 min) */
    const syn = `<div style="text-align:center;font-size:12px;opacity:.65;margin-top:6px;color:${um !== null && um > 75 ? '#ffc24b' : 'inherit'}"><ha-icon icon="mdi:sync" style="--mdc-icon-size:14px;vertical-align:-2px"></ha-icon> Ostatnia synchronizacja: ${um === null ? 'brak' : (upd.toDateString() === new Date().toDateString() ? '' : upd.getDate() + ' ' + MONTHS[upd.getMonth()] + ' ') + p2(upd.getHours()) + ':' + p2(upd.getMinutes()) + ' · ' + (um < 1 ? 'przed chwilą' : um < 90 ? um + ' min temu' : Math.round(um / 60) + ' godz. temu')}</div>`;
    const nav = `<div style="display:flex;align-items:center;gap:8px;margin-top:8px"><button type="button" class="tc" data-a="gdday" data-g="${esc(id)}" data-o="${off + 1}" aria-label="Wcześniej"${off >= maxOff ? ' disabled style="opacity:.3"' : ''}><ha-icon icon="mdi:chevron-left"></ha-icon></button><div style="flex:1;text-align:center"><b>${esc(lbl)}</b><small style="display:block;opacity:.7">${dT === null ? 'brak danych' : fm(dT)}</small></div><button type="button" class="tc" data-a="gdday" data-g="${esc(id)}" data-o="${off - 1}" aria-label="Później"${off <= 0 ? ' disabled style="opacity:.3"' : ''}><ha-icon icon="mdi:chevron-right"></ha-icon></button></div>${syn}`;
    const ser = []; for (let o = Math.min(maxOff, 13); o >= 0; o--) ser.push(o); const smx = Math.max.apply(null, ser.map((o) => tt(o) || 0).concat([1]));
    const bars = ser.length > 1 ? `<div style="display:flex;gap:4px;align-items:flex-end;height:70px;margin-top:8px">${ser.map((o) => { const v = tt(o) || 0, d = new Date(Date.now() - o * 86400000); return `<button type="button" data-a="gdday" data-g="${esc(id)}" data-o="${o}" style="flex:1;text-align:center;font-size:10px;padding:0;background:none;color:inherit;opacity:${o === off ? 1 : .6}"><div style="height:${Math.max(3, Math.round(v / smx * 46))}px;background:${o === off ? 'var(--a)' : 'rgba(255,255,255,.35)'};border-radius:5px"></div>${DN[d.getDay()]}<br><span style="opacity:.6">${d.getDate()}</span></button>`; }).join('')}</div>` : '';
    const lst = dApps.length ? dApps.map((x) => `<div style="display:flex;align-items:center;gap:8px;margin-top:6px;font-size:13px"><span style="width:38%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(x.n)}</span><div style="flex:1;height:8px;border-radius:5px;background:rgba(255,255,255,.1)"><div style="width:${Math.round(x.m / mx2 * 100)}%;height:100%;border-radius:5px;background:var(--a)"></div></div><b style="min-width:54px;text-align:right;font-weight:500">${fm(x.m)}</b></div>`).join('') : `<div style="opacity:.6;font-size:13px;margin-top:6px">${off === 0 ? 'Brak danych (włącz „Dostęp do danych o użyciu” w aplikacji na telefonie)' : dT !== null ? 'Brak szczegółów aplikacji z tego dnia (zapisują się od aktualizacji aplikacji do 2.3)' : 'Brak danych z tego dnia'}</div>`;
    const pr = S['input_text.guard_prosba_' + id], pv = pr && pr.state && pr.state !== 'unknown' ? String(pr.state).split('|') : null;
    const req = pv && pv[0] ? `<div class="vc" style="margin-top:10px;border:1px solid #ffb340;box-shadow:0 0 14px rgba(255,179,64,.25)"><b>⏳ ${esc(g.name)} prosi o czas</b><small style="display:block;opacity:.8;margin:2px 0 8px">${esc(pv[1] || 'Telefon')} · ${pv[3] === 'limit' ? 'limit wyczerpany' : pv[3] === 'full' ? 'telefon zablokowany' : 'aplikacja zablokowana'}</small><div class="chq">${pv[3] === 'full' && !(S['input_boolean.guard_limit_blok_' + id] && S['input_boolean.guard_limit_blok_' + id].state === 'on') ? `<button type="button" data-a="gdreq" data-g="${esc(id)}" data-v="unlock">Odblokuj telefon</button>` : pv[3] === 'blocked' ? `<button type="button" data-a="gdreq" data-g="${esc(id)}" data-v="a15">Odblokuj 15 min</button><button type="button" data-a="gdreq" data-g="${esc(id)}" data-v="a30">Odblokuj 30 min</button>` : `<button type="button" data-a="gdreq" data-g="${esc(id)}" data-v="15">+15 min</button><button type="button" data-a="gdreq" data-g="${esc(id)}" data-v="30">+30 min</button>`}<button type="button" data-a="gdreq" data-g="${esc(id)}" data-v="no">Odmów</button></div></div>` : '';
    /* kto i dlaczego jest zablokowany: reczna blokada rodzica albo wyczerpany limit czasu (limit + bonus) */
    if (!(this._gdClosed && this._gdClosed.has('time'))) this._pGdLoad(id);
    const gi = (((this._pGd || {})[id] || {}).items || []).filter((i) => i.status === 'needs_action'), apn = ((S['sensor.aurora_guard_' + id + '_apps'] || {attributes: {}}).attributes.apps) || [], nmOf = (p) => (apn.find((x) => x.p === p) || {}).n || p;
    const man = gi.filter((i) => String(i.summary).split('|').length < 3).map((i) => String(i.summary).split('|')[0].trim()), lims = gi.filter((i) => String(i.summary).split('|').length >= 3).map((i) => { const q = String(i.summary).split('|'); return {p: q[0].trim(), l: parseInt(q[2], 10) || 0}; });
    const usedM = (p) => { const x = (at.apps || []).find((y) => y.p === p); return x ? x.m : 0; }, exh = lims.filter((x) => x.l > 0 && usedM(x.p) >= x.l + (bonus || 0)), lockOn = S['input_boolean.blokada_telefon_' + id] && S['input_boolean.blokada_telefon_' + id].state === 'on';
    const blk = (man.length || exh.length) ? `<div style="margin-top:10px;font-size:13px"><b style="font-size:14px">Blokady teraz</b>${man.map((p) => `<div style="display:flex;gap:8px;align-items:center;margin-top:5px"><ha-icon icon="mdi:lock" style="--mdc-icon-size:18px;color:${lockOn ? '#ff8a9a' : '#9aa7c7'}"></ha-icon><span style="flex:1">${esc(nmOf(p))}</span><small style="opacity:.8">ręcznie przez rodzica${lockOn ? '' : ' (blokada wyłączona)'}</small></div>`).join('')}${exh.map((x) => `<div style="display:flex;gap:8px;align-items:center;margin-top:5px"><ha-icon icon="mdi:timer-lock-outline" style="--mdc-icon-size:18px;color:#ffb340"></ha-icon><span style="flex:1">${esc(nmOf(x.p))}</span><small style="opacity:.8">limit czasu wyczerpany (${fm(usedM(x.p))} z ${fm(x.l + (bonus || 0))})</small></div>`).join('')}</div>` : '';
    const tg = (e, txt) => S[e] ? `<button type="button" class="${S[e].state === 'on' ? 'on' : ''}" data-a="gdset" data-e="${e}" data-v="tg">${txt}: ${S[e].state === 'on' ? 'wł.' : 'wył.'}</button>` : '';
    return `<div style="padding:8px 0;border-top:1px solid rgba(255,255,255,.08)"><div style="display:flex;align-items:center;gap:8px"><b style="font-size:16px">${esc(g.name)}</b><small style="opacity:.8">dziś ${fm(tot)}${bonus ? ' · bonus +' + bonus + ' min' : ''}${um !== null ? ` · <span style="color:${um > 75 ? '#ffc24b' : 'inherit'}">synchr. ${upd.toDateString() === new Date().toDateString() ? '' : upd.getDate() + '.' + p2(upd.getMonth() + 1) + ' '}${p2(upd.getHours())}:${p2(upd.getMinutes())}</span>` : ''}</small></div>${req}${blk}${nav}${lst}${bars}
      <div class="lks" style="margin-top:10px"><button class="lk" data-a="gdlim" data-g="${esc(id)}"><ha-icon icon="mdi:timer-sand"></ha-icon><span><b>Limity czasu</b><small>dzienne limity aplikacji</small></span></button><button class="lk" data-a="gdring" data-g="${esc(id)}"><ha-icon icon="mdi:bell-ring-outline"></ha-icon><span><b>Znajdź telefon</b><small>głośny alarm (90 s)</small></span></button><button class="lk" data-a="gdmsg" data-g="${esc(id)}"><ha-icon icon="mdi:message-text-outline"></ha-icon><span><b>Wiadomość na ekran</b><small>pojawi się na telefonie</small></span></button>${(this._hass.user || {}).is_admin && this._pTdEdit() ? `<button class="lk" data-a="gdcfg" data-g="${esc(id)}"><ha-icon icon="mdi:key-variant"></ha-icon><span><b>Dane konfiguracji</b><small>identyfikator webhooka</small></span></button>` : ''}</div>
      ${num('input_number.guard_limit_telefonu_' + id) !== null ? (() => { const lm = num('input_number.guard_limit_telefonu_' + id), lf = S['input_boolean.guard_limit_blok_' + id], lbl = (v) => v === 0 ? 'Wył.' : v < 60 ? v + ' min' : Math.floor(v / 60) + ' godz.' + (v % 60 ? ' ' + (v % 60) + ' min' : ''); return `<small style="opacity:.6;display:block;margin-top:10px">Dzienny limit telefonu (po przekroczeniu cały telefon się blokuje do północy)</small><div class="chq">${[0, 60, 90, 120, 180, 240].map((v) => `<button type="button" class="${lm === v ? 'on' : ''}" data-a="gdset" data-e="input_number.guard_limit_telefonu_${esc(id)}" data-v="${v}">${lbl(v)}</button>`).join('')}</div>${lm > 0 ? `<small style="display:block;margin-top:6px;opacity:.8">Dziś ${fm(tot)} z ${fm(lm + (bonus || 0))}${lf && lf.state === 'on' ? ' · <b style="color:#ffb340">limit wyczerpany – telefon zablokowany</b>' : ''}</small>` : ''}`; })() : ''}
      ${bonus !== null ? `<small style="opacity:.6;display:block;margin-top:10px">Bonusowe minuty na dziś (do wszystkich limitów)</small><div class="chq"><button type="button" data-a="gdbonus" data-g="${esc(id)}" data-v="15">+15 min</button><button type="button" data-a="gdbonus" data-g="${esc(id)}" data-v="30">+30 min</button><button type="button" data-a="gdbonus" data-g="${esc(id)}" data-v="reset">Zeruj</button></div>` : ''}
      ${rew !== null ? `<small style="opacity:.6;display:block;margin-top:10px">Nagroda za zaakceptowane zadanie</small><div class="chq">${[0, 5, 10, 15, 30].map((v) => `<button type="button" class="${rew === v ? 'on' : ''}" data-a="gdset" data-e="input_number.guard_nagroda_${esc(id)}" data-v="${v}">${v ? '+' + v + ' min' : 'brak'}</button>`).join('')}</div>` : ''}
      <small style="opacity:.6;display:block;margin-top:10px">Automatyzacje</small><div class="chq">${S['input_boolean.guard_harmonogram_' + id] ? (() => { const on = S['input_boolean.guard_harmonogram_' + id].state === 'on'; return `<button type="button" style="${on ? 'background:rgba(63,224,165,.22);border-color:#3fe0a5;color:#7dffd0' : 'background:rgba(255,107,122,.2);border-color:#ff6b7a;color:#ff9aa6'}" data-a="gdset" data-e="input_boolean.guard_harmonogram_${esc(id)}" data-v="tg">● Harmonogram (cisza nocna / lekcje): ${on ? 'włączony' : 'wyłączony'}</button>`; })() : ''}${tg('input_boolean.guard_strefa_' + id, 'Blokada w strefie Szkoła')}</div></div>`;
  }
  /* pelnoekranowa mapa telefonow dzieci: mapa HA (ha-map, kafelki wg ustawien HA); bez niej - mapa OpenStreetMap w ramce */
  _pGdMapFs(id) {
    const root = this.shadowRoot.getElementById('root'); if (!root) return; const old = this.shadowRoot.getElementById('gdmfs'); if (old) old.remove(); this._gdMapEl = null;
    const st = this._hass.states, pos = (PC.guard || []).map((g) => ({g, t: st['device_tracker.guard_' + g.id]})).filter((x) => x.t && x.t.attributes.latitude != null);
    if (!pos.length) { this._pToast('Brak danych o lokalizacji telefonów'); return; }
    this._gdMapSel = id || ''; const sel = id ? pos.filter((x) => x.g.id === id) : pos; if (!sel.length) return;
    const COL = ['#ff957c', '#8fe9d3', '#7aa2ff', '#f472b6', '#fbbf24', '#a3e635'], colOf = (gid) => COL[Math.max(0, pos.findIndex((x) => x.g.id === gid)) % COL.length], ini = (g) => { const nm = String(g.name || g.id || '?').trim(), one = nm.charAt(0).toUpperCase(); return pos.filter((x) => String(x.g.name || x.g.id || '?').trim().charAt(0).toUpperCase() === one).length > 1 ? nm.slice(0, 2) : one; };
    const box = document.createElement('div'); box.id = 'gdmfs';
    box.innerHTML = `<div class="gmh"><button class="bk gl" data-a="gdmapx" aria-label="Zamknij mapę"><ha-icon icon="mdi:arrow-left"></ha-icon></button><div class="gmti"><b>Mapa telefonów</b><small class="gmac"></small></div><button class="gl gmt" data-a="gdmapth" aria-label="Jasna / ciemna mapa" hidden><ha-icon icon="mdi:theme-light-dark"></ha-icon></button><div class="gmc">${pos.length > 1 ? `<button class="${id ? '' : 'on'}" data-a="gdmapf" data-g="">Wszyscy</button>` : ''}${pos.map((x) => `<button class="${id === x.g.id ? 'on' : ''}" data-a="gdmapf" data-g="${esc(x.g.id)}"><i style="background:${colOf(x.g.id)}"></i>${esc(x.g.name)}</button>`).join('')}</div></div><div class="gmb"></div>`;
    root.appendChild(box); const mb = box.querySelector('.gmb');
    const osm = () => { const la = sel.map((x) => x.t.attributes.latitude), lo = sel.map((x) => x.t.attributes.longitude), pad = 0.004, a = Math.min.apply(null, la), b = Math.max.apply(null, la), c = Math.min.apply(null, lo), d = Math.max.apply(null, lo);
      mb.innerHTML = `<iframe src="https://www.openstreetmap.org/export/embed.html?bbox=${c - pad * 1.6},${a - pad},${d + pad * 1.6},${b + pad}&layer=mapnik${sel.length === 1 ? `&marker=${la[0]},${lo[0]}` : ''}"></iframe>`; };
    const hm = () => { const el = document.createElement('ha-map'); el.hass = this._hass; el.entities = sel.map((x) => ({entity_id: 'device_tracker.guard_' + x.g.id, name: ini(x.g), color: colOf(x.g.id)})); el.zoom = 16; el.autoFit = true; el.themeMode = this._pGdMapTh(); this._gdMapEl = el; mb.appendChild(el); const tb = box.querySelector('.gmt'); if (tb) tb.hidden = false; };
    if (customElements.get('ha-map')) hm();
    else if (window.loadCardHelpers) window.loadCardHelpers().then((H) => H.createCardElement({type: 'map', entities: ['device_tracker.guard_' + sel[0].g.id]})).then(() => customElements.whenDefined('ha-map')).then(() => hm()).catch(osm);
    else osm();
    this._pGdMapAcc();
    setTimeout(() => { if (!this._gdMapEl && !mb.firstChild) osm(); }, 4000);
  }
  /* dokladnosc lokalizacji (gps_accuracy, m) w naglowku mapy; powyzej 100 m pozycja jest przyblizona (np. z sieci) */
  _pGdMapAcc() {
    const el = this.shadowRoot.querySelector('#gdmfs .gmac'); if (!el) return; const st = this._hass.states, id = this._gdMapSel || '';
    const L = (PC.guard || []).filter((g) => !id || g.id === id).map((g) => ({g, a: (st['device_tracker.guard_' + g.id] || {attributes: {}}).attributes})).filter((x) => x.a.latitude != null);
    const part = L.map((x) => esc(x.g.name) + (x.a.gps_accuracy ? ' ±' + Math.round(x.a.gps_accuracy) + ' m' : ' · brak dokładności')), rough = L.some((x) => x.a.gps_accuracy > 100);
    el.innerHTML = part.join(' · ') + (rough ? ' · pozycja przybliżona' : ''); el.classList.toggle('wn', rough);
  }
  _pRibAll() { const ks = ['std', 'xmas', 'matrix', 'jarvis', 'vice'].concat(Object.keys(PTHEMES)).filter((k) => k !== 'ribbon'); return ks.every((k) => this._pRibGet(k)); }
  _pStoAcc() { let v = ''; try { v = localStorage.getItem('pulse_sto_acc') || ''; } catch (e) { v = ''; } return v || (this._config && this._config.studio_accent) || 'blue'; }   /* akcent kolorystyczny Studio (na urzadzeniu albo z konfiguracji) */
  _pStudio() { return true; }   /* Aurora Studio: osobny dashboard w jasnym / ciemnym stylu (oparty na mechanice Kafelek) */
  _pStoDark() { let v = ''; try { v = localStorage.getItem('pulse_sto') || ''; } catch (e) { v = ''; } v = v || (this._config && this._config.studio_theme) || 'auto'; if (v === 'dark') return true; if (v === 'light') return false; return !!(this._hass && this._hass.states['sun.sun'] && this._hass.states['sun.sun'].state === 'below_horizon'); }
  _pStyle() { return this._pStudio() ? 'bento' : ''; }   /* uklad Kafelki usuniety z Pulse - jego mechanike (pasek, widoki na caly ekran) wykorzystuje tylko Aurora Studio */
  _pBnCp() { return (this._pDockIds().length + 3) > 9; }
  _pRm2() { return !!(this._config && String(this._config.roomCols) === '2'); }   /* tablet: kafelki pokoi po 2 w rzedzie (ustawiane w kreatorze) */
  _pZf() { let v = ''; try { v = localStorage.getItem('pulse_zf') || ''; } catch (e) { v = ''; } v = parseFloat(v) || 1; return v === 0.5 || v === 0.75 ? v : 1; }   /* skala interfejsu na tablecie / desktopie: 1, 0.75, 0.5 (wiecej kafelkow na ekranie) */
  _pVwm() { let v = ''; if (this._pStyle() === 'bento') return 'full'; /* uklad Kafelki: okna zawsze na caly ekran */ try { v = localStorage.getItem('pulse_vwm') || ''; } catch (e) { v = ''; } return v === 'side' ? 'side' : 'full'; }   /* tablet: okna widokow = pelny ekran (domyslnie) albo panel boczny */
  /* harmonogram blokady: edycja godzin (od-do) harmonogramow HA guard_noc_<id> (blokada calego telefonu) i guard_lekcje_<id> (blokada aplikacji); noc moze przechodzic przez polnoc */
  _pSchLoad(force) {
    const c = this._pSch; if (c && (c.busy || (!force && Date.now() - c.t < 60000))) return;
    this._pSch = Object.assign({items: {}}, c, {busy: true, t: Date.now()});
    this._hass.callWS({type: 'schedule/list'}).then((r) => { const it = {}; (r || []).forEach((x) => { it[x.id] = x; }); this._pSch = {items: it, t: Date.now()}; }).catch(() => { this._pSch = {items: (c && c.items) || {}, t: Date.now()}; })
      .then(() => { if (this._vw && this._vw.k === 'guard') this._pVRender(true); });
  }
  _pSchParse(cfg, night) {
    const hm = (t) => String(t || '').slice(0, 5), end = (r) => /^(23:59|24:00)/.test(String(r.to)), ev = (d) => ((cfg || {})[d] || []).find(end), mo = (d) => ((cfg || {})[d] || []).find((r) => /^00:00/.test(String(r.from)) && !end(r));
    const def = night ? ['21:30', '06:30'] : ['08:00', '15:00'], one = (dEv, dMo) => { if (night) { const e = ev(dEv); return e ? {on: true, od: hm(e.from), do: hm((mo(dMo) || {}).to) || def[1]} : {on: false, od: def[0], do: def[1]}; } const r = ((cfg || {})[dEv] || [])[0]; return r ? {on: true, od: hm(r.from), do: hm(r.to)} : {on: false, od: def[0], do: def[1]}; };
    return {wd: one('monday', 'tuesday'), we: one('saturday', 'sunday')};
  }
  _pSchEd(g) {
    this._pSchLoad(false); const items = (this._pSch || {}).items || {}, id = g.id, esc2 = esc;
    const inp = 'background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);border-radius:10px;padding:7px 8px;color:inherit;font:inherit';
    const row = (k, grp, lab, v) => `<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:8px"><label style="display:flex;align-items:center;gap:6px;min-width:150px"><input type="checkbox" data-sk="${k}" data-sg="${grp}" data-gi="${esc2(id)}" data-f="on"${v.on ? ' checked' : ''}>${lab}</label><input type="time" style="${inp}" data-sk="${k}" data-sg="${grp}" data-gi="${esc2(id)}" data-f="od" value="${esc2(v.od)}"><span>–</span><input type="time" style="${inp}" data-sk="${k}" data-sg="${grp}" data-gi="${esc2(id)}" data-f="do" value="${esc2(v.do)}"></div>`;
    const card = (k, title, note) => { const cfg = items['guard_' + k + '_' + id]; if (!cfg) return `<div class="note" style="font-size:12px;opacity:.6;margin-top:8px">${title}: brak harmonogramu guard_${k}_${esc2(id)} w HA.</div>`; const x = this._pSchParse(cfg, k === 'noc'); return `<div style="margin-top:10px"><b style="font-size:14px">${title}</b><small style="display:block;opacity:.65;margin:2px 0 2px">${note}</small>${row(k, 'wd', 'Dni robocze (Pn–Pt)', x.wd)}${row(k, 'we', 'Weekend (So–Nd)', x.we)}<div class="chq" style="margin-top:8px"><button type="button" data-a="gdschsave" data-gi="${esc2(id)}" data-k="${k}">Zapisz</button></div></div>`; };
    const hb = this._hass.states['input_boolean.guard_harmonogram_' + id];
    return `<div style="padding:8px 0;border-top:1px solid rgba(255,255,255,.08)"><div style="display:flex;align-items:center;gap:8px"><b style="font-size:16px">${esc(g.name)}</b>${hb ? `<button type="button" style="width:auto;height:auto;padding:7px 15px;border-radius:99px;font:inherit;font-size:13px;${hb.state === 'on' ? 'background:rgba(63,224,165,.22);border:1px solid #3fe0a5;color:#7dffd0' : 'background:rgba(255,107,122,.2);border:1px solid #ff6b7a;color:#ff9aa6'}" data-a="gdset" data-e="${hb.entity_id}" data-v="tg">● Harmonogram: ${hb.state === 'on' ? 'włączony' : 'wyłączony'}</button>` : ''}</div>${card('noc', 'Cisza nocna – blokada całego telefonu', 'Telefon jest zablokowany od–do (np. 21:30–06:30 przechodzi przez północ)')}${card('lekcje', 'Lekcje – blokada aplikacji z listy', 'Aplikacje z listy blokowania są zablokowane od–do, o ile tryb auto jest wyłączony')}</div>`;
  }
  _pSchSave(id, k) {
    const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'], R = {}; days.forEach((d) => { R[d] = []; });
    const night = k === 'noc', q = (grp, f) => this.shadowRoot.querySelector(`[data-sk="${k}"][data-sg="${grp}"][data-gi="${id}"][data-f="${f}"]`), cfg = ((this._pSch || {}).items || {})['guard_' + k + '_' + id]; if (!cfg) return;
    const put = (end) => { days.forEach((d) => { R[d] = []; });
      [['wd', [0, 1, 2, 3, 4]], ['we', [5, 6]]].forEach(([grp, idx]) => { const on = q(grp, 'on'), od = q(grp, 'od'), dd = q(grp, 'do'); if (!on || !on.checked || !od || !dd || !od.value || !dd.value || od.value === dd.value) return;
        idx.forEach((i) => { if (od.value > dd.value) { R[days[i]].push({from: od.value + ':00', to: end}); R[days[(i + 1) % 7]].push({from: '00:00:00', to: dd.value + ':00'}); } else R[days[i]].push({from: od.value + ':00', to: dd.value + ':00'}); }); });
      days.forEach((d) => R[d].sort((a, b) => String(a.from).localeCompare(String(b.from)))); };
    const send = (end) => { put(end); return this._hass.callWS(Object.assign({type: 'schedule/update', schedule_id: 'guard_' + k + '_' + id, name: cfg.name}, cfg.icon ? {icon: cfg.icon} : {}, R)); };
    send('24:00:00').catch(() => send('23:59:59')).then(() => { this._pToast('Zapisano harmonogram'); this._pSchLoad(true); }).catch((e) => this._pToast('Nie udało się zapisać (wymagane konto administratora)'));
  }
  _pGdMapTh() { let t = ''; try { t = localStorage.getItem('pulse_gdmap') || ''; } catch (e) { /* ignore */ } return t === 'dark' ? 'dark' : 'light'; }
  _pGdSet(g) {   /* ustawienia aplikacji na telefonie, sterowane z HA (helpery guard_*) */
    const S = this._hass.states, lo = S['input_boolean.guard_lokalizacja_' + g.id], ea = 'input_number.guard_lok_poza_' + g.id, eh = 'input_number.guard_lok_dom_' + g.id; if (!lo) return '';
    const ch = (e, vals, unit) => { const cur = S[e] ? Math.round(parseFloat(S[e].state)) : null; return vals.map((v) => `<button type="button" class="${cur === v ? 'on' : ''}" data-a="gdset" data-e="${e}" data-v="${v}">${v < 60 ? v + ' min' : v / 60 + ' godz.'}</button>`).join(''); };
    const sn = S['input_boolean.guard_sen_' + g.id], sf = S['input_datetime.guard_sen_od_' + g.id], st2 = S['input_datetime.guard_sen_do_' + g.id], hmv = (e) => e && e.state && e.state !== 'unknown' ? String(e.state).slice(0, 5) : '';
    const nightH = sn ? `<small style="opacity:.6;display:block;margin-top:8px">Tryb nocny (aplikacja śpi i oszczędza baterię)</small><div class="chq"><button type="button" class="${sn.state === 'on' ? 'on' : ''}" data-a="gdset" data-e="${sn.entity_id}" data-v="tg">Tryb nocny: ${sn.state === 'on' ? 'włączony' : 'wyłączony'}</button></div>${sf ? `<small style="opacity:.6;display:block;margin-top:6px">Usypia o</small><div class="chq">${['21:00', '21:30', '22:00', '22:30', '23:00'].map((v) => `<button type="button" class="${hmv(sf) === v ? 'on' : ''}" data-a="gdtime" data-e="${sf.entity_id}" data-v="${v}:00">${v}</button>`).join('')}</div>` : ''}${st2 ? `<small style="opacity:.6;display:block;margin-top:6px">Budzi się o</small><div class="chq">${['05:30', '06:00', '06:30', '07:00', '07:30'].map((v) => `<button type="button" class="${hmv(st2) === v ? 'on' : ''}" data-a="gdtime" data-e="${st2.entity_id}" data-v="${v}:00">${v}</button>`).join('')}</div>` : ''}` : '';
    return `<div style="margin-top:10px"><small style="opacity:.7">Ustawienia aplikacji na telefonie</small><div class="chq"><button type="button" class="${lo.state === 'on' ? 'on' : ''}" data-a="gdset" data-e="${lo.entity_id}" data-v="tg">Lokalizacja: ${lo.state === 'on' ? 'włączona' : 'wyłączona'}</button></div>${S[ea] ? `<small style="opacity:.6;display:block;margin-top:8px">Pozycja poza domem co</small><div class="chq">${ch(ea, [5, 10, 15, 30, 60])}</div>` : ''}${S[eh] ? `<small style="opacity:.6;display:block;margin-top:8px">Pozycja w domowym Wi-Fi co</small><div class="chq">${ch(eh, [30, 60, 120, 240])}</div>` : ''}${nightH}</div>`;
  }
  _pGdStat(g) {   /* stan telefonu na zwinietym kafelku: online/offline + wersja aplikacji */
    const st = this._hass.states['sensor.aurora_guard_' + g.id + '_status'], at = (st && st.attributes) || {}, ls = new Date(String(at.last_seen || '').replace(/(\d\d)(\d\d)$/, '$1:$2')), mn = isNaN(ls) ? null : Math.round((Date.now() - ls.getTime()) / 60000);
    const su = parseFloat(at.sleep_until) || 0, sl = !!st && su * 1000 > Date.now(), swk = sl ? new Date(su * 1000 - 1800000) : null, on = !!st && st.state === 'ok' && mn !== null && mn <= 25, off = mn === null ? '' : mn < 90 ? mn + ' min' : mn < 2880 ? Math.round(mn / 60) + ' godz.' : Math.round(mn / 1440) + ' dni';
    const txt = !st ? 'brak danych' : sl ? 'śpi do ' + String(swk.getHours()).padStart(2, '0') + ':' + String(swk.getMinutes()).padStart(2, '0') : st.state !== 'ok' ? 'usługa wyłączona' : on ? 'online' : 'offline' + (off ? ' od ' + off : '');
    return `<span style="display:inline-flex;align-items:center;gap:5px;line-height:1.5"><span style="color:${sl ? '#8fa3ff' : on ? '#3fe0a5' : '#ff8a9a'}">●</span><span>${esc(g.name)} · ${txt}${at.version ? ' · v' + esc(at.version) : ''}${on && at.battery != null ? ' · ' + esc(at.battery) + '%' : ''}</span>${this._pGdLock(g)}</span>`;
  }
  /* ikona klodki: czerwona = caly telefon zablokowany, bursztynowa = blokada aplikacji, zielona otwarta = bez blokady */
  _pGdLock(g) {
    const S = this._hass.states, full = (S['input_boolean.blokada_telefon_' + g.id + '_caly'] || {}).state === 'on', app = (S['input_boolean.blokada_telefon_' + g.id] || {}).state === 'on';
    const ic = full ? ['mdi:lock', '#ff6b7a', 'cały telefon zablokowany'] : app ? ['mdi:lock', '#ffb340', 'blokada aplikacji włączona'] : ['mdi:lock-open-variant-outline', '#3fe0a5', 'odblokowany'];
    return `<ha-icon icon="${ic[0]}" title="${ic[2]}" style="--mdc-icon-size:15px;width:15px;height:15px;color:${ic[1]};display:inline-flex;align-items:center;justify-content:center;flex:none"></ha-icon>`;
  }
  /* kazde dziecko w sekcji Guard jako osobne okno rozwijalne (klucz sekcja:id w this._gdOpen); blok dziecka = <div padding:8px 0 border-top> z naglowkiem (pierwszy div flex) */
  _pKidWrap(cat, body) {
    const M = '<div style="padding:8px 0;border-top:1px solid rgba(255,255,255,.08)">', H = '<div style="display:flex;align-items:center;gap:8px">'; let out = '', pos = 0;
    for (;;) {
      const i = body.indexOf(M, pos); if (i < 0) { out += body.slice(pos); break; } out += body.slice(pos, i);
      let depth = 1, end = -1, m; const re = /<div\b|<\/div>/g; re.lastIndex = i + M.length;
      while ((m = re.exec(body))) { if (m[0] === '</div>') { if (--depth === 0) { end = m.index; break; } } else depth++; }
      if (end < 0) { out += body.slice(i); break; }
      const inner = body.slice(i + M.length, end), he = inner.indexOf('</div>'), head = inner.slice(0, he), rest = inner.slice(he + 6);
      const id = (/data-g(?:i)?="([^"]+)"/.exec(inner) || [])[1] || String(i), key = cat + ':' + id, open = (this._gdOpen = this._gdOpen || new Set()).has(key);
      out += M + (head.indexOf(H) === 0 ? `<div class="gkh" role="button" data-a="gdacc" data-k="${esc(key)}" style="display:flex;align-items:center;gap:8px;cursor:pointer">` + head.slice(H.length) : head) + `<ha-icon icon="${open ? 'mdi:chevron-up' : 'mdi:chevron-down'}" style="margin-left:auto;opacity:.7"></ha-icon></div>` + (open ? `<div class="gkb">${rest}</div>` : '') + '</div>';
      pos = end + 6;
    }
    return out;
  }
  _pGdAcc(k, t, sub, body, html) {   /* zwijany kafelek sekcji (domyslnie zwiniety) */
    const o = !(this._gdClosed = this._gdClosed || new Set()).has(k);   /* kategorie domyslnie rozwiniete */
    return `<div class="vc gl gacc"><button type="button" class="gah" data-a="gdacc" data-k="${k}"><span><h4 style="margin:0">${esc(t)}</h4><small>${html ? sub : esc(sub)}</small></span><ha-icon icon="${o ? 'mdi:chevron-up' : 'mdi:chevron-down'}"></ha-icon></button>${o ? `<div class="gab">${['tel', 'loc', 'time', 'sched'].indexOf(k) >= 0 ? this._pKidWrap(k, body) : body}</div>` : ''}</div>`;
  }
  _vw_guard() {
    const GDS = PC.guard || [], gdh = GDS.length ? this._pGdAcc('tel', 'Telefony dzieci · Aurora Guard', GDS.map((g) => this._pGdStat(g)).join('<br>'), `${GDS.map((g) => { const S = this._hass.states, lk = S['input_boolean.blokada_telefon_' + g.id], au = S['input_boolean.auto_blokada_telefonu_' + g.id], st = S['sensor.aurora_guard_' + g.id + '_status'], on = !!lk && lk.state === 'on', auto = !!au && au.state === 'on', full = (S['input_boolean.blokada_telefon_' + g.id + '_caly'] || {}).state === 'on';
        let sub = 'brak danych z telefonu', col = '#ff8a9a'; const su2 = st ? parseFloat(st.attributes.sleep_until) || 0 : 0; if (st && su2 * 1000 > Date.now() && st.state === 'ok') { const w2 = new Date(su2 * 1000 - 1800000); sub = 'tryb nocny – wróci o ' + String(w2.getHours()).padStart(2, '0') + ':' + String(w2.getMinutes()).padStart(2, '0'); col = '#8fa3ff'; } else if (st && st.state === 'ok') { const ls = new Date(String(st.attributes.last_seen || '').replace(/(\d\d)(\d\d)$/, '$1:$2')), mn = isNaN(ls) ? 0 : Math.round((Date.now() - ls.getTime()) / 60000); sub = mn > 25 ? 'brak kontaktu od ' + (mn < 90 ? mn + ' min' : mn < 2880 ? Math.round(mn / 60) + ' godz.' : Math.round(mn / 1440) + ' dni') : 'połączony · bateria ' + (st.attributes.battery != null ? st.attributes.battery + '%' : '—'); col = mn > 25 ? '#ff8a9a' : '#3fe0a5';   /* telefon raportuje co ~10 min; brak raportu > 25 min = offline / odinstalowana aplikacja */ } else if (st) { sub = 'usługa dostępności wyłączona na telefonie!'; col = '#ff8a9a'; }
        this._pGdLoad(g.id); this._pGdLoad(g.id, false, 'allow'); const it = ((this._pGd || {})[g.id] || {}).items, nb = it ? it.filter((i) => i.status === 'needs_action').length : '…', ia = ((this._pGd || {})[g.id + '_ok'] || {}).items, na = ia ? ia.filter((i) => i.status === 'needs_action').length : 0;
        return `<div style="padding:8px 0;border-top:1px solid rgba(255,255,255,.08)"><div style="display:flex;align-items:center;gap:8px"><b style="font-size:16px">${esc(g.name)}</b><small style="color:${col}">${esc(sub)}</small></div><div class="lks" style="margin-top:8px"><button class="lk${on ? ' on' : ''}" data-a="gdlk" data-g="${esc(g.id)}"><ha-icon icon="${on ? 'mdi:cellphone-lock' : 'mdi:cellphone'}"></ha-icon><span><b>Blokada aplikacji</b><small>${on ? 'włączona' : 'wyłączona'}${auto ? ' · steruje tryb auto' : ''}</small></span></button><button class="lk${auto ? ' on' : ''}" data-a="gdauto" data-g="${esc(g.id)}"><ha-icon icon="mdi:robot-outline"></ha-icon><span><b>Tryb auto</b><small>${auto ? 'blokada do wykonania zadań' : 'ręczny'}</small></span></button><button class="lk${full ? ' on' : ''}" data-a="gdfull" data-g="${esc(g.id)}"><ha-icon icon="${full ? 'mdi:cellphone-off' : 'mdi:cellphone-check'}"></ha-icon><span><b>Cały telefon</b><small>${full ? 'zablokowany (dozwolone: telefon, SMS, kontakty)' : 'odblokowany'}</small></span></button><button class="lk" data-a="gdapps" data-g="${esc(g.id)}"><ha-icon icon="mdi:apps"></ha-icon><span><b>Aplikacje do blokowania</b><small>${nb} zaznaczonych</small></span></button><button class="lk" data-a="gdallow" data-g="${esc(g.id)}"><ha-icon icon="mdi:cellphone-check"></ha-icon><span><b>Dozwolone przy blokadzie telefonu</b><small>telefon, SMS i kontakty zawsze${na ? ' + ' + na + ' z listy' : ''}</small></span></button></div></div>`; }).join('')}`, true) : '';
    const gdl = GDS.length && this._pGdEdit() ? this._pGdAcc('loc', 'Lokalizacja telefonów', GDS.map((g) => { const t = this._hass.states['device_tracker.guard_' + g.id]; return g.name + ': ' + (t && t.attributes.latitude != null ? (t.state === 'home' ? 'w domu' : t.state === 'not_home' ? 'poza domem' : t.state) : 'brak danych'); }).join(' · '), `${GDS.map((g) => { const t = this._hass.states['device_tracker.guard_' + g.id], at = (t && t.attributes) || {}, ok = t && at.latitude != null;
      const mn = ok ? Math.max(0, Math.round((Date.now() - new Date(t.last_updated).getTime()) / 60000)) : 0, ago = mn < 2 ? 'przed chwilą' : mn < 90 ? mn + ' min temu' : mn < 2880 ? Math.round(mn / 60) + ' godz. temu' : Math.round(mn / 1440) + ' dni temu';
      const where = !ok ? 'brak danych (włącz lokalizację w aplikacji na telefonie)' : (t.state === 'home' ? 'w domu' : t.state === 'not_home' ? 'poza domem' : t.state) + ' · ' + ago + (at.gps_accuracy ? ' · ±' + at.gps_accuracy + ' m' : '');
      const map = ok && this._gdMap === g.id ? `<iframe loading="lazy" style="width:100%;height:230px;border:0;border-radius:14px;margin-top:8px" src="https://www.openstreetmap.org/export/embed.html?bbox=${at.longitude - 0.004},${at.latitude - 0.0025},${at.longitude + 0.004},${at.latitude + 0.0025}&layer=mapnik&marker=${at.latitude},${at.longitude}"></iframe>` : '';
      return `<div style="padding:8px 0;border-top:1px solid rgba(255,255,255,.08)"><div style="display:flex;align-items:center;gap:8px"><b style="font-size:16px">${esc(g.name)}</b><small style="opacity:.8">${esc(where)}</small></div><div class="lks" style="margin-top:8px"><button class="lk" data-a="gdloc" data-g="${esc(g.id)}"><ha-icon icon="mdi:crosshairs-gps"></ha-icon><span><b>Gdzie jest telefon?</b><small>poproś o aktualną pozycję</small></span></button>${ok ? `<button class="lk${this._gdMap === g.id ? ' on' : ''}" data-a="gdmap" data-g="${esc(g.id)}"><ha-icon icon="mdi:map-marker-radius-outline"></ha-icon><span><b>${this._gdMap === g.id ? 'Ukryj mapę' : 'Pokaż mapę'}</b><small>ostatnia znana pozycja</small></span></button><button class="lk" data-a="gdmapf" data-g="${esc(g.id)}"><ha-icon icon="mdi:fullscreen"></ha-icon><span><b>Mapa na pełnym ekranie</b><small>${GDS.length > 1 ? 'także wszystkie telefony' : 'duża mapa'}</small></span></button>` : ''}</div>${map}${this._pGdSet(g)}</div>`; }).join('')}`) : '';
    const gdt = GDS.length && this._pGdEdit() ? this._pGdAcc('time', 'Czas, limity i bezpieczeństwo', GDS.map((g) => { const u = this._hass.states['sensor.aurora_guard_' + g.id + '_usage'], m = u ? parseInt(u.state, 10) || 0 : 0, rq = this._hass.states['input_text.guard_prosba_' + g.id]; return g.name + ' ' + (m >= 60 ? Math.floor(m / 60) + ' godz. ' + (m % 60) + ' min' : m + ' min') + (rq && rq.state && rq.state !== 'unknown' ? ' · prośba o czas!' : ''); }).join(' · '), `${GDS.map((g) => this._pGdTime(g)).join('')}<div class="note" style="font-size:12px;opacity:.6;margin-top:8px">Godziny ciszy nocnej (blokada całego telefonu) i lekcji (blokada aplikacji) ustawisz w sekcji „Harmonogram blokady” poniżej – konto administratora, po kodzie rodzica; w HA: Ustawienia → Urządzenia i usługi → Pomocniki → „Guard noc …” / „Guard lekcje …”.</div>`) : '';
    const gds = GDS.length && this._pGdEdit() && (this._hass.user || {}).is_admin ? this._pGdAcc('sched', 'Harmonogram blokady', GDS.map((g) => { const c = (this._pSch || {}).items; return g.name + ': ' + (c ? ['noc', 'lekcje'].map((k) => { const x = this._pSchParse(c['guard_' + k + '_' + g.id], k === 'noc'); return (k === 'noc' ? 'noc ' : 'lekcje ') + (x.wd.on ? x.wd.od + '–' + x.wd.do : 'wył.'); }).join(', ') : '…'); }).join(' · '), GDS.map((g) => this._pSchEd(g)).join('')) : '';
    return gdh ? gdh + gdl + gdt + gds : '<div class="vc gl"><div class="empty">Brak telefonów dzieci w konfiguracji dashboardu.</div></div>';
  }
  _pLocks() { const st = this._hass.states; return (PC.deviceLocks || []).filter((e) => st[e]).map((e) => ({e, n: String(st[e].attributes.friendly_name || e).replace(/^Blokada\s+/i, ''), on: st[e].state === 'on'})); }   /* przelaczniki blokad urzadzen (np. TV) wybierane w konfiguracji - bez wlasnej listy sekcja sie nie pokazuje */
  _vw_multimedia() {
    const LK = this._pLocks(), ed = this._pTdEdit(), lkh = LK.length ? `<div class="vc gl"><h4>Blokada urządzeń</h4><div class="lks">${LK.map((l) => `<button class="lk${l.on ? ' on' : ''}" data-a="lktg" data-e="${esc(l.e)}"><ha-icon icon="${l.on ? 'mdi:lock' : 'mdi:lock-open-variant-outline'}"></ha-icon><span><b>${esc(l.n)}</b><small>${l.on ? 'zablokowany – po włączeniu wyłączy się sam' : 'odblokowany'}</small></span></button>`).join('')}</div>${ed ? '' : '<div class="note" style="font-size:12px;opacity:.65;margin-top:8px">Blokadę zmieniają tylko wybrane konta.</div>'}</div>` : '';
    const ids = []; ((PC.media && PC.media.tvs) || []).forEach((x) => ids.push(x[0])); (PC.rooms || []).forEach((r) => (r.mp || []).forEach((e) => ids.push(e))); if (PC.media && PC.media.radio) ids.push(PC.media.radio);
    const u = [...new Set(ids)].filter((e) => this._hass.states[e]); const act = u.filter((e) => ['playing', 'paused', 'on', 'buffering'].includes(this._hass.states[e].state)), rest = u.filter((e) => act.indexOf(e) < 0);
    return lkh + (act.length ? '<div class="vc gl"><h4>Włączone</h4>' + act.map((e) => this._pMp(e)).join('') + '</div>' : '<div class="vc gl"><div class="empty">Nic nie jest teraz włączone</div></div>') + (rest.length ? '<div class="vc gl"><h4>Pozostałe</h4>' + rest.map((e) => this._pMp(e)).join('') + '</div>' : '')
      + ((PC.tvHome || []).length ? `<div class="vc gl"><h4>Dom na TV</h4><div class="lks" style="grid-template-columns:1fr">${(PC.tvHome || []).map((x) => `<div class="lk" style="display:flex;align-items:center;gap:8px"><ha-icon icon="${x[2]}"></ha-icon><span style="flex:1"><b>${x[1]}</b><small>${(this._hass.states[x[0]] || {}).state === 'idle' && ((this._hass.states[x[0]] || {}).attributes || {}).app_name === 'DashCast' ? 'wyświetla stronę Dom' : 'ekran informacyjny, ◀ ▶ pilotem zmienia ekran'}</small></span><button class="tdb" data-a="tvhome" data-e="${x[0]}" style="padding:8px 14px;border-radius:99px;background:rgba(255,255,255,.1)">Pokaż</button><button class="tdb" data-a="tvhomex" data-e="${x[0]}" style="padding:8px 14px;border-radius:99px;background:rgba(255,93,115,.15)">Zamknij</button></div>`).join('')}</div></div>` : '')
      + (this._radioAvail() ? '<button class="row" data-a="go" data-go="radio"><ha-icon icon="mdi:radio"></ha-icon><div><b>Radio</b><small>stacje RMF ON, Eurozet, Eska i inne</small></div></button>' : '');
  }
  /* dziennik zdarzen (widok Historia dnia): wlasny loader z logbooka HA (dawniej zewnetrzny jarvis-events.js); wynik w window.__jarvisEvents = {t, items, all} */
  _pEvSpecs() {
    if ((PC.events || []).length) return PC.events;
    const L = [], up = (x) => String(x || '').toUpperCase();   /* brak listy w konfiguracji: wyprowadz z pokoi i czujnikow domu */
    (PC.rooms || []).forEach((r) => { if (r.occ) L.push({entity: r.occ, type: 'motion', name: up(r.name), room: up(r.name)}); });
    if (PC.door) L.push({entity: PC.door, type: 'door', name: 'WEJŚCIOWE', room: ''});
    if (PC.floodK) L.push({entity: PC.floodK, type: 'leak', name: 'KUCHNIA', room: 'KUCHNIA'}); if (PC.floodL) L.push({entity: PC.floodL, type: 'leak', name: 'ŁAZIENKA', room: 'ŁAZIENKA'});
    if (PC.gas) L.push({entity: PC.gas, type: 'gas', name: 'KUCHNIA', room: 'KUCHNIA'});
    if (PC.alarm) L.push({entity: PC.alarm, type: 'alarm', name: 'ALARM', room: 'DOM'});
    if (PC.wash && PC.wash.status) { const wr = (PC.rooms || []).find((x) => x.id === PC.wash.room); L.push({entity: PC.wash.status, type: 'washer', name: 'PRALKA', room: wr ? up(wr.name) : 'ŁAZIENKA'}); }
    if (PC.pm) L.push({entity: PC.pm, type: 'air', name: 'POWIETRZE', room: ''});
    return L.filter((x) => x.entity);
  }
  async _pEvRefresh() {
    if (this._pEvBusy || !this._hass || !this._hass.callWS) return; this._pEvBusy = true;
    try {
      const hass = this._hass, now = Date.now(), cfg = this._pEvSpecs(), specs = {}; cfg.forEach((c) => { specs[c.entity] = c; });
      const fmt = (spec, st) => { const n = spec.name || '';
        switch (spec.type) {
          case 'motion': return st === 'on' ? {text: 'RUCH · ' + n, sev: 0} : null;
          case 'door': return st === 'on' ? {text: 'DRZWI OTWARTE · ' + n, sev: 1} : (st === 'off' ? {text: 'DRZWI ZAMKNIĘTE · ' + n, sev: 0} : null);
          case 'leak': return st === 'on' ? {text: 'ZALANIE · ' + n, sev: 2} : (st === 'off' ? {text: 'ZALANIE USTĄPIŁO · ' + n, sev: 0} : null);
          case 'gas': return st === 'on' ? {text: 'WYCIEK GAZU · ' + n, sev: 2} : (st === 'off' ? {text: 'GAZ · ALARM USTAŁ', sev: 0} : null);
          case 'alarm': return ['unavailable', 'unknown', 'normal'].includes(st) ? (st === 'normal' ? {text: 'ALARM DŹWIĘKOWY WYCISZONY', sev: 0} : null) : {text: 'ALARM DŹWIĘKOWY', sev: 2};
          case 'washer': return ({running: {text: 'PRALKA · START PRANIA', sev: 0}, drying: {text: 'PRALKA · SUSZENIE', sev: 0}, end: {text: 'PRALKA · KONIEC PRANIA', sev: 1}, power_off: {text: 'PRALKA · WYŁĄCZONA', sev: 0}, error: {text: 'PRALKA · BŁĄD', sev: 2}})[st] || null;
          default: return null; } };
      const items = [], t0 = new Date(now - 24 * 3600e3).toISOString(), t1 = new Date(now).toISOString(), ids = cfg.filter((c) => c.type !== 'air').map((c) => c.entity);
      let res = []; if (ids.length) { try { res = await hass.callWS({type: 'logbook/get_events', start_time: t0, end_time: t1, entity_ids: ids}); } catch (e) { res = []; } }
      for (const sp of cfg.filter((c) => c.type === 'air')) {   /* jakosc powietrza: zdarzenia z przekroczen progow PM2.5 */
        try { const h = await hass.callWS({type: 'history/history_during_period', start_time: t0, end_time: t1, entity_ids: [sp.entity], minimal_response: true, no_attributes: true, significant_changes_only: false}); let lv = null;
          for (const x of ((h || {})[sp.entity] || [])) { const v = parseFloat(x.s); if (isNaN(v)) continue; const l = v > 50 ? 2 : (v > 25 ? 1 : 0);
            if (lv !== null && l !== lv) items.push({t: Math.round((x.lu || x.lc) * 1000), sev: l, room: sp.room || '', ty: 'air', text: (l === 0 ? 'POWIETRZE · WRÓCIŁO DO NORMY' : (l === 2 ? 'POWIETRZE · ZŁA JAKOŚĆ' : 'POWIETRZE · UMIARKOWANA JAKOŚĆ')) + ' · PM2.5 ' + v.toFixed(0)}); lv = l; }
        } catch (e) { /* brak historii powietrza */ } }
      const prev = {};
      for (const ev of (res || []).slice().sort((x, y) => x.when - y.when)) {
        const spec = specs[ev.entity_id]; if (!spec || !ev.state) continue; const pv = prev[ev.entity_id]; prev[ev.entity_id] = ev.state;
        if (ev.state === 'off' && ['leak', 'door', 'gas'].includes(spec.type) && pv !== undefined && pv !== 'on') continue;
        const o = ev.state === 'unavailable' ? {text: 'BRAK ŁĄCZNOŚCI · ' + (spec.name || spec.entity), sev: 1} : fmt(spec, ev.state); if (!o) continue;
        items.push({t: Math.round(ev.when * 1000), text: o.text, sev: o.sev, room: spec.room || '', ty: ev.state === 'unavailable' ? 'offline' : spec.type, st: ev.state}); }
      items.sort((a, b) => b.t - a.t);
      const out = []; for (const it of items) { const win = it.text.startsWith('RUCH') ? 900e3 : 120e3; if (out.some((x) => x.text === it.text && Math.abs(x.t - it.t) < win)) continue; out.push(it); if (out.length >= 120) break; }
      let nm = 0; window.__jarvisEvents = {t: now, items: out.filter((i) => !i.text.startsWith('RUCH') || ++nm <= 30), all: out};
    } catch (e) { /* przy nastepnym odswiezeniu sprobuje ponownie */ }
    this._pEvBusy = false;
  }
  /* ----- termostaty (encje climate) ----- */
  _pClimates() { const st = this._hass ? this._hass.states : {}, L = []; (PC.rooms || []).forEach((r) => { if (r.climate && st[r.climate] && L.indexOf(r.climate) < 0) L.push(r.climate); }); (PC.climates || []).forEach((e) => { if (st[e] && L.indexOf(e) < 0) L.push(e); }); return L; }
  _pClimateCard(e, label) {
    const o = this._hass.states[e]; if (!o) return ''; const A = o.attributes || {}, nm = label || A.friendly_name || e, cur = parseFloat(A.current_temperature), tg = parseFloat(A.temperature), off = o.state === 'off' || o.state === 'unavailable';
    const ACT = {heating: ['Grzeje', '#ff9a6c', 'mdi:fire'], cooling: ['Chłodzi', '#67b8ff', 'mdi:snowflake'], idle: ['Czeka', '#9aa7c7', 'mdi:thermometer'], off: ['Wyłączony', '#6f7a93', 'mdi:power'], drying: ['Osusza', '#67b8ff', 'mdi:water-percent'], fan: ['Wentyluje', '#9aa7c7', 'mdi:fan']};
    const ac = ACT[off ? 'off' : (A.hvac_action || 'idle')] || ACT.idle, HM = {heat: 'Grzanie', cool: 'Chłodzenie', heat_cool: 'Auto', auto: 'Auto', off: 'Wył.', dry: 'Osuszanie', fan_only: 'Wentylator'}, PM = {none: 'Brak', away: 'Poza domem', comfort: 'Komfort', eco: 'Eko', home: 'W domu', sleep: 'Sen', boost: 'Szybkie', activity: 'Aktywność'};
    const f1 = (v) => isNaN(v) ? '—' : v.toFixed(1).replace('.', ','), can = !off && !isNaN(tg), pct = !isNaN(cur) && !isNaN(tg) && tg > 0 ? Math.max(0, Math.min(100, cur / tg * 100)) : 0;
    return `<div class="vc gl cl"><div style="display:flex;align-items:center;gap:10px"><span class="clic" style="color:${ac[1]};background:color-mix(in srgb, ${ac[1]} 18%, transparent)"><ha-icon icon="${ac[2]}"></ha-icon></span><div style="flex:1;min-width:0"><b style="font-size:16px">${esc(nm)}</b><small style="display:block;color:${ac[1]}">${ac[0]}${!isNaN(cur) ? ' · teraz ' + f1(cur) + '°' : ''}</small></div>
      <div class="cls"><button data-a="clt" data-e="${esc(e)}" data-d="-1" aria-label="Mniej"${can ? '' : ' disabled'}><ha-icon icon="mdi:minus"></ha-icon></button><b>${can ? f1(tg) + '°' : (off ? 'wył.' : '—')}</b><button data-a="clt" data-e="${esc(e)}" data-d="1" aria-label="Więcej"${can ? '' : ' disabled'}><ha-icon icon="mdi:plus"></ha-icon></button></div></div>
      ${can && !isNaN(cur) ? `<div class="barw" style="margin-top:10px"><i style="width:${pct.toFixed(0)}%;background:${ac[1]}"></i></div>` : ''}
      ${(A.hvac_modes || []).length > 1 ? `<div class="sg" style="margin:10px 0 0">${A.hvac_modes.map((m) => `<button class="${o.state === m ? 'on' : ''}" data-a="clm" data-e="${esc(e)}" data-v="${esc(m)}">${esc(HM[m] || m)}</button>`).join('')}</div>` : ''}
      ${(A.preset_modes || []).length > 1 && !off ? `<div class="sg" style="margin:8px 0 0">${A.preset_modes.map((m) => `<button class="${A.preset_mode === m ? 'on' : ''}" data-a="clp" data-e="${esc(e)}" data-v="${esc(m)}">${esc(PM[m] || m)}</button>`).join('')}</div>` : ''}</div>`;
  }
  _vw_ogrzewanie() {
    const L = this._pClimates(); if (!L.length) return '<div class="vc gl"><div class="empty">Brak termostatów (encji climate) w konfiguracji dashboardu</div></div>';
    const H = L.filter((e) => this._hass.states[e].attributes.hvac_action === 'heating').length, nm = (e) => { const r = (PC.rooms || []).find((x) => x.climate === e); return r ? r.name : (this._hass.states[e].attributes.friendly_name || e); };
    return `<div class="vc gl"><div class="kv" style="margin-top:0;grid-template-columns:repeat(2,1fr)"><div><b>${L.length}</b><small>termostaty</small></div><div><b style="color:${H ? '#ff9a6c' : 'inherit'}">${H}</b><small>grzeje teraz</small></div></div></div>` + L.map((e) => this._pClimateCard(e, nm(e))).join('');
  }
  /* ----- odkurzacz (vacuum): status, sterowanie, tryb, pokoje, czesci eksploatacyjne ----- */
  _pVacs() { const st = this._hass ? this._hass.states : {}, cf = PC.vacuums; return (Array.isArray(cf) ? cf : Object.keys(st).filter((e) => /^vacuum\./.test(e))).filter((e) => st[e] && st[e].state !== 'unavailable'); }   /* lista z Managera (modul Odkurzacz; pusta = wylaczony), bez konfiguracji - wszystkie encje vacuum */
  _pVacRel(e) { const R = this._hass.entities || {}, dv = R[e] && R[e].device_id, st = this._hass.states; if (!dv) return []; return Object.keys(R).filter((k) => k !== e && R[k].device_id === dv && st[k]); }   /* encje tego samego urzadzenia (bateria, czesci, tryb) */
  _pVacInfo(e) {
    const o = this._hass.states[e], a = o.attributes || {}, rel = this._pVacRel(e), st = this._hass.states;
    const batE = rel.find((k) => /^sensor\./.test(k) && st[k].attributes.device_class === 'battery'), bat = a.battery_level != null ? Math.round(a.battery_level) : batE ? Math.round(parseFloat(st[batE].state)) : null;
    const ST = {cleaning: 'sprząta', docked: 'w stacji', paused: 'pauza', returning: 'wraca do stacji', idle: 'czeka', error: 'błąd', unavailable: 'niedostępny'};
    const TK = {dryingMop: 'suszenie mopa', continueCharging: 'ładowanie', standby: 'gotowy', clean: 'sprzątanie', inspect: 'sprawdzanie', cleanPause: 'pauza', inspectPause: 'pauza', cleanDoneRecharge: 'koniec – powrót', inspectDoneRecharge: 'powrót', remoteControl: 'sterowanie ręczne', fixedMotion: 'ruch punktowy'};
    const task = a.task_state ? (TK[a.task_state] || a.task_state) : (a.charging ? 'ładowanie' : '');
    const err = a.error || a.exception;
    return {bat: isNaN(bat) ? null : bat, st: err ? 'błąd' : (ST[o.state] || o.state), task: err ? String(err) : (a.charging && o.state === 'docked' && !/ładow/.test(task) ? task + ' · ładuje' : task), rel};
  }
  _vw_odkurzacz() {
    const L = this._pVacs(), st = this._hass.states; if (!L.length) return '<div class="vc gl"><div class="empty">Brak odkurzacza (encji vacuum) w Home Assistant</div></div>';
    const MOD = {sweepAndMop: 'Odkurzanie i mopowanie', sweep_and_mop: 'Odkurzanie i mopowanie', sweepThenMop: 'Najpierw odkurzanie, potem mopowanie', sweep_then_mop: 'Najpierw odkurzanie, potem mopowanie', sweep: 'Tylko odkurzanie', mop: 'Tylko mopowanie', quiet: 'Cicho', normal: 'Standard', strong: 'Mocno', super: 'Super', low: 'Mało', middle: 'Średnio', high: 'Dużo'};
    const svc = this._hass.services || {}, canRooms = !!(svc.ezviz_vacuum && svc.ezviz_vacuum.clean_rooms);
    return L.map((e) => { const o = st[e], a = o.attributes || {}, v = this._pVacInfo(e), run = o.state === 'cleaning', pau = o.state === 'paused', col = o.state === 'error' ? '#ff5d73' : run ? '#3fe0a5' : o.state === 'returning' ? '#ffc24b' : 'var(--a)';
      const btn = (s2, ic, lb, on) => `<button class="vbt${on ? ' on' : ''}" data-a="vac" data-s="${s2}" data-e="${esc(e)}"><ha-icon icon="${ic}"></ha-icon><span>${lb}</span></button>`;
      const sels = v.rel.filter((k) => /^select\./.test(k) && st[k].state !== 'unavailable'), has = (k, x) => (st[k].attributes.options || []).includes(x);
      const fmtF = (so, x) => MOD[x] || (this._hass.formatEntityState ? this._hass.formatEntityState(so, x) : x);
      const selFan = sels.find((k) => has(k, 'quiet') || has(k, 'strong')), selWat = sels.find((k) => k !== selFan && (has(k, 'middle') || has(k, 'high'))), sel = sels.find((k) => k !== selFan && k !== selWat), so = sel && st[sel], opts = so ? (so.attributes.options || []) : [];
      const fmt = (x) => fmtF(so, x), num = v.rel.find((k) => /^number\./.test(k) && st[k].state !== 'unavailable'), no = num && st[num];
      const chips = (k, title) => { const x = k && st[k]; if (!x) return ''; return `<div class="vc gl"><h4>${title}</h4><div class="thm">${(x.attributes.options || []).map((y) => `<button class="${x.state === y ? 'on' : ''}" data-a="vmode" data-e="${esc(k)}" data-v="${esc(y)}">${esc(fmtF(x, y))}</button>`).join('')}</div></div>`; };
      const passes = no ? `<div class="vc gl"><h4>Liczba przejść</h4><div class="thm">${(() => { const a2 = no.attributes, mn = +a2.min || 1, mx = Math.min(+a2.max || 3, mn + 5), out = []; for (let i = mn; i <= mx; i++) out.push(`<button class="${Math.round(parseFloat(no.state)) === i ? 'on' : ''}" data-a="vnum" data-e="${esc(num)}" data-v="${i}">${i}×</button>`); return out.join(''); })()}</div></div>` : '';
      const cons = v.rel.filter((k) => /^sensor\./.test(k) && st[k].attributes.device_class !== 'battery' && /^(h|godz)/i.test(String(st[k].attributes.unit_of_measurement || '')));
      const mapE = (PC.vacuumMaps && PC.vacuumMaps[e]) || v.rel.find((k) => /^image\./.test(k) && /map|mapa/i.test(k + ' ' + (st[k].attributes.friendly_name || ''))) || v.rel.find((k) => /^camera\./.test(k) && /map|mapa/i.test(k + ' ' + (st[k].attributes.friendly_name || ''))) || v.rel.find((k) => /^image\./.test(k)), mo = mapE && st[mapE], mPic = mo && mo.state !== 'unavailable' && mo.attributes.entity_picture;   /* mapa domu z integracji (encja image / camera tego samego urzadzenia); bez mapy sekcja sie nie pokazuje */
      /* kamera robota (encja camera tego urzadzenia, nie mapa): zdjecie odswiezane co 30 s tylko przy otwartym widoku; na zywo - okno HA (strumien), gdy integracja go udostepnia */
      const camE = v.rel.find((k) => /^camera\./.test(k) && k !== mapE && st[k].state !== 'unavailable'), co = camE && st[camE], camLive = !!co && ((co.attributes.supported_features || 0) & 2);
      const camPic = co && co.attributes.entity_picture ? co.attributes.entity_picture + (co.attributes.entity_picture.indexOf('?') >= 0 ? '&' : '?') + 't=' + Math.floor(Date.now() / 30000) : '';
      /* kamera tylko na zadanie: bez wlaczenia nie ma ani strumienia, ani zdjec (wylacza sie po wyjsciu z widoku lub po 5 min) */
      const camOn = !!camE && this._vcamOn === camE, camOff = `<button class="vbt" data-a="vcamoff" aria-label="Wyłącz podgląd"><ha-icon icon="mdi:video-off-outline"></ha-icon><span>Wyłącz</span></button>`;
      const camH = !camE ? '' : !camOn ? `<div class="vc gl vcam"><h4>Kamera</h4><button class="row vcst" data-a="vcamon" data-e="${esc(camE)}"><ha-icon icon="mdi:video-outline"></ha-icon><div><b>Włącz podgląd</b><small>${camLive ? 'obraz na żywo' : 'zdjęcie odświeżane co 30 s'} · wyłączy się sam po 5 min</small></div></button></div>`
        : camLive && window.loadCardHelpers ? `<!--VCAM:${camE}-->`
        : camPic ? `<div class="vc gl vcam"><div class="vch"><h4>Kamera</h4>${camOff}</div><img src="${esc(this._hass.hassUrl ? this._hass.hassUrl(camPic) : camPic)}" alt="Kamera odkurzacza"><div class="vcm"><small>zdjęcie odświeżane co 30 s · podgląd na żywo po zapisaniu klucza kamery w opcjach integracji</small></div></div>` : '';
      const rooms = a.rooms && typeof a.rooms === 'object' ? Object.keys(a.rooms).map((id) => [id, a.rooms[id]]) : [], selR = new Set(((this._vacSel || {})[e]) || []);
      return `<div class="vc gl vacc"><div class="vhd"><span class="vic" style="--vc:${col}"><ha-icon icon="mdi:robot-vacuum"></ha-icon></span><div><b>${esc(a.friendly_name || e)}</b><small style="color:${col}">${esc(v.st)}${v.task ? ' · ' + esc(v.task) : ''}</small></div>${v.bat !== null ? `<span class="vbat"><ha-icon icon="${a.charging ? 'mdi:battery-charging' : 'mdi:battery'}"></ha-icon>${v.bat}%</span>` : ''}</div>
        <div class="vbts">${run ? btn('pause', 'mdi:pause', 'Pauza', true) : btn('start', 'mdi:play', pau ? 'Wznów' : 'Start', false)}${btn('stop', 'mdi:stop', 'Stop', false)}${btn('return_to_base', 'mdi:home-import-outline', 'Do stacji', o.state === 'returning')}${btn('locate', 'mdi:map-marker-radius-outline', 'Znajdź', false)}</div></div>
        ${camH}
        ${mPic ? `<div class="vc gl vmap"><h4>Mapa</h4><img src="${esc(this._hass.hassUrl ? this._hass.hassUrl(mPic) : mPic)}" alt="Mapa domu" loading="lazy"></div>` : ''}
        ${opts.length ? `<div class="vc gl"><h4>Tryb sprzątania</h4><div class="thm">${opts.map((x) => `<button class="${so.state === x ? 'on' : ''}" data-a="vmode" data-e="${esc(sel)}" data-v="${esc(x)}">${esc(fmt(x))}</button>`).join('')}</div></div>` : ''}
        ${chips(selFan, 'Moc ssania')}${chips(selWat, 'Ilość wody')}${passes}
        ${rooms.length && canRooms ? `<div class="vc gl"><h4>Sprzątanie pokoi</h4><div class="thm">${rooms.map(([id, n]) => `<button class="${selR.has(String(id)) ? 'on' : ''}" data-a="vroom" data-e="${esc(e)}" data-r="${esc(id)}">${esc(n)}</button>`).join('')}</div><button class="row" data-a="vrooms" data-e="${esc(e)}" style="margin-top:10px"><ha-icon icon="mdi:broom"></ha-icon><div><b>Sprzątaj wybrane${selR.size ? ' (' + selR.size + ')' : ''}</b><small>${selR.size ? 'odkurzacz pojedzie tylko do zaznaczonych pokoi' : 'zaznacz pokoje powyżej'}</small></div></button>${rooms.some(([id, n]) => /^pok[oó]j \d+$/i.test(n)) ? '<div class="note" style="font-size:12px;opacity:.6;margin-top:8px">Nazwy pokoi ustawisz w Home Assistant: Urządzenia i usługi → Odkurzacz EZVIZ → Konfiguruj.</div>' : ''}</div>` : ''}
        ${cons.length ? `<div class="vc gl"><h4>Części eksploatacyjne</h4>${cons.map((k) => { const x = st[k], n = String(x.attributes.friendly_name || k).replace(String(a.friendly_name || ''), '').replace(/^\s*[-–·]?\s*/, ''), hv = parseFloat(x.state); return `<div class="bt"><div class="nm">${esc(n)}</div><b style="width:auto;color:${!isNaN(hv) && hv < 20 ? '#ffc24b' : 'inherit'}">${isNaN(hv) ? '—' : Math.round(hv) + ' h'}</b></div>`; }).join('')}</div>` : ''}`; }).join('');
  }
  /* ----- zaslony, bramy, garaz (cover) ----- */
  _pCovers() { const st = this._hass.states; return (PC.covers || []).filter((c) => c && st[c.e]); }
  _pCoverRow(e, nm) {
    const o = this._hass.states[e]; if (!o) return ''; const a = o.attributes || {}, s = o.state, pos = a.current_position, mv = s === 'opening' || s === 'closing', cl = s === 'closed', cfg = (PC.covers || []).find((c) => c.e === e), dc = String(a.device_class || ''),
      k = cfg ? cfg.k : /garage/.test(dc) ? 'garage' : /gate/.test(dc) ? 'gate' : 'curtain', sf = a.supported_features || 0, hasPos = (sf & 4) && pos !== undefined && pos !== null;
    const ic = k === 'garage' ? (cl ? 'mdi:garage' : 'mdi:garage-open') : k === 'gate' ? (cl ? 'mdi:gate' : 'mdi:gate-open') : (cl ? 'mdi:curtains-closed' : 'mdi:curtains');
    const tx = s === 'unavailable' ? 'niedostępne' : s === 'opening' ? 'otwiera się…' : s === 'closing' ? 'zamyka się…' : cl ? (k === 'curtain' ? 'zasłonięte' : 'zamknięta') : (k === 'curtain' ? (hasPos && pos < 100 ? 'odsłonięte ' + pos + '%' : 'odsłonięte') : 'otwarta');
    const bt = (sv, i, lb, dis) => `<button data-a="cvr" data-s="${sv}" data-e="${esc(e)}" aria-label="${lb}"${dis ? ' disabled' : ''}><ha-icon icon="${i}"></ha-icon></button>`;
    return `<div class="cvw"><div class="row cv${cl ? '' : ' on'}${mv ? ' mv' : ''}"><ha-icon icon="${ic}"></ha-icon><div><b>${esc(nm || a.friendly_name || e)}</b><small>${tx}</small></div><span class="cvb">${bt('open_cover', 'mdi:arrow-up', 'Otwórz', s === 'open' && (!hasPos || pos >= 100))}${mv ? bt('stop_cover', 'mdi:stop', 'Stop') : ''}${bt('close_cover', 'mdi:arrow-down', 'Zamknij', cl)}</span></div>${hasPos ? `<input type="range" class="cvs" min="0" max="100" value="${pos}" data-a="cvp" data-e="${esc(e)}" aria-label="Pozycja">` : ''}</div>`;
  }
  _vw_bramy() {
    const L = this._pCovers(); if (!L.length) return '<div class="vc gl"><div class="empty">Brak zasłon i bram (encji cover) w konfiguracji dashboardu</div></div>';
    const cur = L.filter((c) => c.k === 'curtain'), gt = L.filter((c) => c.k !== 'curtain'), isOpen = (c) => this._hass.states[c.e].state !== 'closed', nO = gt.filter(isOpen).length, grp = (arr, def) => { const m = {}; arr.forEach((c) => { const g = c.r || def; (m[g] = m[g] || []).push(c); }); return m; };
    const card = (title, arr, all) => `<div class="vc gl"><h4>${esc(title)}</h4>${arr.map((c) => this._pCoverRow(c.e, c.n)).join('')}${all ? `<div class="mpc" style="margin-top:8px"><button class="cvall" data-a="cvall" data-s="open_cover" data-g="${esc(arr.map((c) => c.e).join(','))}"><ha-icon icon="mdi:arrow-up"></ha-icon> Otwórz</button><button class="cvall" data-a="cvall" data-s="close_cover" data-g="${esc(arr.map((c) => c.e).join(','))}"><ha-icon icon="mdi:arrow-down"></ha-icon> Zamknij</button></div>` : ''}</div>`;
    const gg = grp(gt, 'Na zewnątrz'), cg = grp(cur, 'Pozostałe');
    return `<div class="vc gl"><div class="kv" style="margin-top:0;grid-template-columns:repeat(2,1fr)"><div><b style="color:${nO ? '#ffc24b' : 'inherit'}">${nO}</b><small>${gt.length ? 'bram otwartych z ' + gt.length : 'bram'}</small></div><div><b>${cur.filter(isOpen).length}</b><small>zasłon odsłoniętych z ${cur.length}</small></div></div></div>`
      + Object.keys(gg).map((g) => card(g, gg[g], gg[g].length > 1)).join('') + (cur.length ? `<div class="vc gl"><h4>Wszystkie zasłony</h4><div class="mpc"><button class="cvall" data-a="cvall" data-s="open_cover" data-g="${esc(cur.map((c) => c.e).join(','))}"><ha-icon icon="mdi:curtains"></ha-icon> Odsłoń wszystkie</button><button class="cvall" data-a="cvall" data-s="close_cover" data-g="${esc(cur.map((c) => c.e).join(','))}"><ha-icon icon="mdi:curtains-closed"></ha-icon> Zasłoń wszystkie</button></div></div>` : '')
      + Object.keys(cg).map((g) => card('Zasłony · ' + g, cg[g], false)).join('');
  }
  /* ----- pralka (status z konfiguracji: PC.wash {status, end, idle, phase, room}) ----- */
  _pWashCard() {
    const W = PC.wash || {}, o = W.status && this._hass.states[W.status]; if (!o) return '';
    const s = o.state, idle = (W.idle || ['idle', 'off']).indexOf(s) >= 0 || s === 'unavailable' || s === 'unknown', fin = s === 'end', ph = (W.phase || {})[s] || ({washing: 'Pranie', rinsing: 'Płukanie', spin: 'Wirowanie', drying: 'Suszenie', running: 'Pranie', end: 'Pranie zakończone'})[s] || (idle ? 'wolna' : s);
    let tm = ''; const eo = W.end && this._hass.states[W.end]; if (eo && !idle && !fin) { const t = Date.parse(eo.state); if (!isNaN(t) && t > Date.now()) { const m = Math.round((t - Date.now()) / 60000), d = new Date(t); tm = ' · koniec za ' + (m >= 60 ? Math.floor(m / 60) + ' h ' + (m % 60) + ' min' : m + ' min') + ' (' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0') + ')'; } }
    return `<div class="vc gl"><h4>Pralka</h4><div class="row${idle ? '' : ' on'}"><ha-icon icon="mdi:washing-machine"></ha-icon><div><b>${esc(ph)}</b><small>${fin ? 'czeka na wyjęcie prania' : idle ? 'gotowa do użycia' : 'pracuje' + tm}</small></div></div></div>`;
  }
  /* ----- przeplyw energii (siec, PV, bateria, dom) ----- */
  _pEnOn() { const E = PC.energy; return !!(E && (E.grid || E.solar || E.battery || E.home)); }
  _pW(e) { const o = e && this._hass.states[e]; if (!o) return null; const v = parseFloat(o.state); if (isNaN(v)) return null; const u = String((o.attributes || {}).unit_of_measurement || '').toLowerCase(); return u === 'kw' ? v * 1000 : u === 'mw' ? v * 1e6 : v; }
  _pKwh(e) { const o = e && this._hass.states[e]; if (!o) return null; const v = parseFloat(o.state); if (isNaN(v)) return null; const u = String((o.attributes || {}).unit_of_measurement || '').toLowerCase(); return u === 'wh' ? v / 1000 : u === 'mwh' ? v * 1000 : v; }
  _vw_energia() {
    const E = PC.energy || {}, fw = (w) => w === null ? '—' : (Math.abs(w) >= 1000 ? (w / 1000).toFixed(2).replace('.', ',') + ' kW' : Math.round(Math.abs(w)) + ' W');
    const sol = this._pW(E.solar), soc = E.soc ? this._pW(E.soc) : null; let grid = this._pW(E.grid), bat = this._pW(E.battery);
    if (grid !== null && E.gridSign === 'export') grid = -grid; if (bat !== null && E.batSign === 'discharge') bat = -bat;   /* grid: + pobor z sieci, bat: + ladowanie */
    let home = this._pW(E.home); if (home === null && (sol !== null || grid !== null)) home = Math.max(0, (sol || 0) + (grid || 0) - (bat || 0));
    const COL = {sol: '#ffc933', gi: '#7aa2ff', go: '#3fe0a5', bc: '#3fe0a5', bd: '#ff9a6c', home: '#c4b5fd'}, on = (w) => w !== null && Math.abs(w) >= 20;
    const line = (x1, y1, x2, y2, col, w, rev) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${on(w) ? col : 'rgba(255,255,255,.14)'}" class="${on(w) ? 'enf' + (rev ? ' enr' : '') : ''}" fill="none" stroke-width="2.5" stroke-linecap="round" vector-effect="non-scaling-stroke"/>`;
    const node = (x, y, ic, col, val, lab, extra) => `<div class="end" style="left:${x}%;top:${y}%;--ec:${col}"><span class="eni"><ha-icon icon="${ic}"></ha-icon></span><b>${val}</b><small>${lab}</small>${extra || ''}</div>`;
    const gLab = grid === null ? 'sieć' : grid > 20 ? 'pobór z sieci' : grid < -20 ? 'oddawanie do sieci' : 'sieć', bLab = bat === null ? 'bateria' : bat > 20 ? 'ładowanie' : bat < -20 ? 'rozładowanie' : 'bateria';
    const svg = `<svg viewBox="0 0 100 100" preserveAspectRatio="none">${E.solar ? line(50, 30, 50, 52, COL.sol, sol, false) : ''}${E.grid ? (grid !== null && grid < 0 ? line(40, 68, 24, 68, COL.go, grid, false) : line(24, 68, 40, 68, COL.gi, grid, false)) : ''}${E.battery ? (bat !== null && bat < 0 ? line(76, 68, 60, 68, COL.bd, bat, false) : line(60, 68, 76, 68, COL.bc, bat, false)) : ''}</svg>`;
    const dayRow = [['solarDay', 'Produkcja PV'], ['homeDay', 'Zużycie domu'], ['gridInDay', 'Pobór z sieci'], ['gridOutDay', 'Oddanie do sieci']].filter((x) => E[x[0]] && this._pKwh(E[x[0]]) !== null).map((x) => `<div><b>${this._pKwh(E[x[0]]).toFixed(1).replace('.', ',')}</b><small>${x[1]} kWh</small></div>`).join('');
    const aut = home && home > 20 ? Math.max(0, Math.min(100, Math.round((home - Math.max(0, grid || 0)) / home * 100))) : null;
    const sp = (e, col, lab, d) => { const pts = e ? this._pHistPts(e) : null; return pts ? `<div class="vc gl"><h4>${lab} · 24 h</h4>${this._pSpark(pts, col, d, '')}</div>` : ''; };
    return `<div class="vc gl"><div class="enw">${svg}${E.solar ? node(50, 17, 'mdi:white-balance-sunny', COL.sol, fw(sol), 'produkcja PV') : ''}${E.grid ? node(14, 68, 'mdi:transmission-tower', grid !== null && grid < 0 ? COL.go : COL.gi, fw(grid), gLab) : ''}${node(50, 68, 'mdi:home-lightning-bolt-outline', COL.home, fw(home), 'zużycie domu')}${E.battery ? node(86, 68, bat !== null && bat < 0 ? 'mdi:battery-arrow-down-outline' : 'mdi:battery-charging-outline', bat !== null && bat < 0 ? COL.bd : COL.bc, fw(bat), bLab, soc !== null ? `<i class="ensoc"><i style="width:${Math.max(0, Math.min(100, soc))}%"></i></i><em>${Math.round(soc)}%</em>` : '') : ''}</div>
      ${aut !== null ? `<div class="kv" style="grid-template-columns:repeat(${dayRow ? 1 : 1},1fr);margin-top:6px"><div><b style="color:${aut >= 70 ? '#3fe0a5' : aut >= 30 ? '#ffc24b' : 'inherit'}">${aut}%</b><small>zużycia pokrywa własna energia</small></div></div>` : ''}</div>
      ${dayRow ? `<div class="vc gl"><h4>Dziś</h4><div class="kv" style="margin-top:0;grid-template-columns:repeat(2,1fr)">${dayRow}</div></div>` : ''}${sp(E.solar, COL.sol, 'Produkcja PV', 0)}${sp(E.home || E.grid, COL.home, E.home ? 'Zużycie domu' : 'Moc z sieci', 0)}`;
  }
  _vw_historia() {
    const ev = window.__jarvisEvents; if (window.__jarvisEventsRefresh && (!this._logT || Date.now() - this._logT > 60000)) { this._logT = Date.now(); window.__jarvisEventsRefresh().then(() => { if (this._vw && this._vw.k === 'historia') this._pVRender(); }).catch(() => { /* ignore */ }); }
    if (!ev || !ev.items) return '<div class="vc gl"><div class="empty">Wczytuję historię…</div></div>';
    const f = this._hf || '', IC = {motion: 'mdi:motion-sensor', door: 'mdi:door-closed', leak: 'mdi:water-alert', gas: 'mdi:gas-cylinder', alarm: 'mdi:bell-ring', washer: 'mdi:washing-machine', air: 'mdi:air-filter', offline: 'mdi:lan-disconnect'};
    const L = ev.items.filter((i) => !f || i.sev >= 1).slice(0, 60);
    return `<div class="sg" style="margin-bottom:12px"><button class="${f ? '' : 'on'}" data-a="hf" data-f="">Wszystko</button><button class="${f ? 'on' : ''}" data-a="hf" data-f="!">Alerty</button></div>` + (L.length ? '<div class="tl">' + L.map((i) => { const t = new Date(i.t); return `<div class="tk${i.sev >= 2 ? ' td' : ''}"><div class="ie"><span style="display:flex;gap:8px;align-items:center"><ha-icon icon="${i.ty === 'door' && i.st === 'on' ? 'mdi:door-open' : (IC[i.ty] || 'mdi:information-outline')}" style="--mdc-icon-size:18px;color:${i.sev >= 2 ? '#ff5d73' : i.sev === 1 ? '#ffc24b' : 'var(--a)'}"></ha-icon>${esc(String(i.text).split(' · ').map((x) => /^PM/.test(x) ? x : x.charAt(0) + x.slice(1).toLowerCase()).join(' · '))}</span><small>${String(t.getHours()).padStart(2, '0')}:${String(t.getMinutes()).padStart(2, '0')}${i.room ? ' · ' + esc(String(i.room).charAt(0) + String(i.room).slice(1).toLowerCase()) : ''}</small></div></div>`; }).join('') + '</div>' : '<div class="vc gl"><div class="empty">Brak zdarzeń</div></div>');
  }
  _vw_serwer() {
    const S = PC.server || {nodes: [], guests: [], storages: []}, col = (v, a, b) => v === null ? '#8b94a8' : v < a ? '#3fe0a5' : v < b ? '#ffc24b' : '#ff5d73', pc = (v) => v === null ? '—' : (v >= 100 ? Math.round(v) : v.toFixed(1).replace('.', ',')) + '%';
    const bar = (v, a, b) => `<div class="barw" style="flex:1"><i style="width:${v === null ? 0 : Math.min(100, Math.max(3, v))}%;background:${col(v, a, b)}"></i></div>`;
    const row = (lab, v, a, b) => `<div style="display:flex;align-items:center;gap:10px;margin-top:8px"><span style="width:38px;font-size:12px;opacity:.7">${lab}</span>${bar(v, a, b)}<b style="width:48px;text-align:right;font-size:13px">${pc(v)}</b></div>`;
    const nodes = (S.nodes || []).map((n) => { const up = this._s(n.status) === 'on', c = this._n(n.cpu), m = this._n(n.mem); return `<div class="vc gl"><div style="display:flex;align-items:center;gap:8px;font-weight:600"><ha-icon icon="mdi:server" style="color:var(--a)"></ha-icon>${esc(n.name)}<span style="margin-left:auto;font-size:11px;color:${up ? '#3fe0a5' : '#ff5d73'}">${up ? 'online' : 'offline'}</span></div>${row('CPU', c, 60, 90)}${row('RAM', m, 75, 90)}</div>`; }).join('');
    const gs = (S.guests || []).map((g) => { const up = ['running', 'on'].includes(this._s(g.status)), c = this._n(g.cpu), m = this._n(g.mem); return `<div class="vc gl" style="padding:12px 16px"><div style="display:flex;align-items:center;gap:8px;font-weight:600;font-size:14px"><i style="width:9px;height:9px;border-radius:50%;background:${up ? '#3fe0a5' : '#ff5d73'};box-shadow:0 0 8px ${up ? '#3fe0a5' : '#ff5d73'}"></i>${esc(g.name)}<small style="margin-left:auto;opacity:.55;font-weight:400">${esc(g.kind || '')}</small></div>${row('CPU', c, 60, 90)}${row('RAM', m, 75, 90)}</div>`; }).join('');
    const sto = (S.storages || []).map((s) => `<div class="bt"><div class="nm">${esc(s.name)}</div><div class="bw">${bar(this._n(s.usage), 70, 90)}</div><b>${pc(this._n(s.usage))}</b></div>`).join('');
    return (nodes + (gs ? '<div class="sec" style="padding:0;margin:14px 0 8px">Maszyny i kontenery</div>' + gs : '') + (sto ? '<div class="vc gl"><h4>Dyski</h4>' + sto + '</div>' : '')) || '<div class="vc gl"><div class="empty">Brak danych serwera</div></div>';
  }
  _pF1Live() {   /* zakladka "Na zywo": sesja, flaga, klasyfikacja z oponami i stratami, najszybsze okrazenie, komunikaty, pogoda toru */
    const S = this._hass.states, A = (e) => (S[e] && S[e].attributes) || {}, V = (e) => (S[e] ? S[e].state : ''), ok = (v) => v && v !== 'unknown' && v !== 'unavailable';
    const st = V('sensor.f1_session_status'), SN = {pre: ['Przed startem', '#8fa3ff'], live: ['NA ŻYWO', '#ff5d73'], suspended: ['Przerwana', '#ffc24b'], break: ['Przerwa', '#ffc24b'], finished: ['Zakończona', '#9aa7c7'], finalised: ['Zakończona', '#9aa7c7'], ended: ['Zakończona', '#9aa7c7']};
    const sess = A('sensor.f1_current_session'), SES = {'Race': 'Wyścig', 'Qualifying': 'Kwalifikacje', 'Sprint': 'Sprint', 'Sprint Qualifying': 'Kwalifikacje sprintu', 'Practice 1': 'Trening 1', 'Practice 2': 'Trening 2', 'Practice 3': 'Trening 3'}, sname = SES[V('sensor.f1_current_session')] || V('sensor.f1_current_session');
    if (!ok(st) || !SN[st]) return '<div class="vc gl"><div class="empty">Brak aktywnej sesji. Dane na żywo pojawią się w trakcie treningów, kwalifikacji i wyścigu.</div></div>';
    const ss = A('sensor.f1_session_status'), tk = V('sensor.f1_track_status'), TKS = {CLEAR: ['Tor wolny', '#3fe0a5', 'mdi:flag-outline'], YELLOW: ['Żółta flaga', '#ffd24b', 'mdi:flag'], VSC: ['Wirtualny samochód bezpieczeństwa', '#ffc24b', 'mdi:car-brake-alert'], SC: ['Samochód bezpieczeństwa', '#ffc24b', 'mdi:car-emergency'], RED: ['Czerwona flaga', '#ff5d73', 'mdi:flag-variant']};
    const T = TKS[tk] || [tk || '—', '#9aa7c7', 'mdi:flag-outline'], lap = parseInt(V('sensor.f1_race_lap_count'), 10), tot = A('sensor.f1_race_lap_count').total_laps, rem = V('sensor.f1_session_time_remaining'), el = V('sensor.f1_session_time_elapsed');
    const raceLike = /^(Race|Sprint)$/.test(V('sensor.f1_current_session')) && lap > 0;
    const dp = A('sensor.f1_driver_positions'), D = (dp.drivers || []).slice().sort((x, y) => (parseInt(x.current_position, 10) || 99) - (parseInt(y.current_position, 10) || 99)), tyres = {}; (A('sensor.f1_current_tyres').drivers || []).forEach((t) => { tyres[t.tla] = t; });
    const fl = dp.fastest_lap, rc = A('sensor.f1_race_control'), inv = A('sensor.f1_investigations'), tw = A('sensor.f1_track_weather'), rad = A('sensor.f1_team_radio'), fm = (n, d) => (n === undefined || n === null ? '—' : String(Math.round(n * Math.pow(10, d)) / Math.pow(10, d)).replace('.', ','));
    const hdr = `<div class="vc gl"><div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><span style="font-size:12px;font-weight:700;letter-spacing:.08em;padding:3px 10px;border-radius:99px;background:color-mix(in srgb, ${SN[st][1]} 22%, transparent);color:${SN[st][1]}">${SN[st][0]}</span><b style="font-size:18px">${esc(sname)}</b><small style="opacity:.7">${esc(ss.meeting_name || sess.meeting_name || '')}</small></div>
      <div class="kv" style="margin-top:10px"><div><b>${raceLike ? lap + (tot ? '/' + tot : '') : '—'}</b><small>okrążenie</small></div><div><b style="font-size:15px">${ok(rem) ? esc(rem) : '—'}</b><small>do końca</small></div><div><b style="font-size:15px">${ok(el) ? esc(el) : '—'}</b><small>upłynęło</small></div></div>
      <div style="display:flex;align-items:center;gap:8px;margin-top:12px;padding:9px 12px;border-radius:14px;background:color-mix(in srgb, ${T[1]} 16%, transparent)"><ha-icon icon="${T[2]}" style="color:${T[1]}"></ha-icon><b style="color:${T[1]}">${esc(T[0])}</b></div></div>`;
    const TYR = (c) => c ? `<span style="display:inline-grid;place-items:center;min-width:20px;height:20px;border-radius:50%;font-size:11px;font-weight:800;color:#111;background:${esc(c.compound_color || '#ccc')}">${esc(c.compound_short || '?')}</span>` : '';
    const rows = D.map((d) => { const p = parseInt(d.current_position, 10), t = tyres[d.tla], lead = p === 1, gap = lead ? (raceLike ? 'lider' : '') : (d.gap_to_leader || ''), itv = d.interval_to_position_ahead || '', ll = d.last_lap_status || {}, retired = d.retired || d.stopped, nm = String(d.name || '').split(' ').slice(-1)[0];
      return `<div class="f1r" style="${retired ? 'opacity:.45' : ''}"><span class="ps">${esc(d.current_position || '–')}</span><span class="tc" style="background:${esc(d.team_color || '#888')}"></span><span class="nm2"><b>${esc(d.tla)}</b> <span style="opacity:.75">${esc(nm.charAt(0) + nm.slice(1).toLowerCase())}</span><small>${esc(d.team || '')}${d.in_pit ? ' · <b style="color:#ffc24b">PIT</b>' : ''}${retired ? ' · wycofany' : ''}${ll.time ? ' · ost. <span style="color:' + (ll.overall_fastest ? '#c77dff' : ll.personal_fastest ? '#3fe0a5' : 'inherit') + '">' + esc(ll.time) + '</span>' : ''}</small></span><span style="display:flex;align-items:center;gap:8px">${TYR(t)}<span class="pt" style="min-width:64px;text-align:right">${esc(lead ? gap : itv)}${!lead && gap && gap !== itv ? `<small style="display:block;opacity:.6;font-weight:500">${esc(gap)}</small>` : ''}</span></span></div>`; }).join('');
    const flc = fl && fl.time ? `<div class="vc gl"><h4>Najszybsze okrążenie</h4><div style="display:flex;align-items:center;gap:10px"><span style="width:6px;align-self:stretch;border-radius:3px;background:${esc(fl.team_color || '#c77dff')}"></span><div style="flex:1"><b style="font-size:16px">${esc(fl.name || fl.tla)}</b><small style="display:block;opacity:.7">${esc(fl.team || '')} · okr. ${esc(fl.lap)}</small></div><b style="font-size:20px;color:#c77dff">${esc(fl.time)}</b></div></div>` : '';
    const msg = ok(rc.message) ? `<div class="vc gl"><h4>Komunikat dyrekcji wyścigu</h4><div style="font-size:14px;line-height:1.4">${esc(rc.message)}</div>${inv.under_investigation && inv.under_investigation.length ? `<small style="display:block;margin-top:8px;color:#ffc24b">Pod obserwacją: ${inv.under_investigation.length}</small>` : ''}${inv.penalties && inv.penalties.length ? `<small style="display:block;margin-top:4px;color:#ff8a9a">Kary: ${inv.penalties.length}</small>` : ''}</div>` : '';
    const wx = tw.air_temperature !== undefined ? `<div class="vc gl"><h4>Pogoda na torze</h4><div class="kv"><div><b>${fm(tw.track_temperature, 1)}°</b><small>tor</small></div><div><b>${fm(tw.air_temperature, 1)}°</b><small>powietrze</small></div><div><b>${fm(tw.humidity, 0)}%</b><small>wilgotność</small></div><div><b>${tw.rainfall > 0 ? '🌧 ' + fm(tw.rainfall, 1) : '0'}</b><small>deszcz mm</small></div></div></div>` : '';
    /* radio zespolow: ostatnie komunikaty z odtwarzaniem (jeden Audio karty - _radBind; odswiezanie widoku nie przerywa nagrania) */
    const TRH = (Array.isArray(rad.history) ? rad.history : (rad.clip_url ? [rad] : [])).filter((x) => x && x.clip_url).slice(0, 12);
    const trT = (u) => { const d = new Date(u); return isNaN(d) ? '' : d.toLocaleTimeString('pl-PL', {hour: '2-digit', minute: '2-digit', second: '2-digit'}); };
    const radio = TRH.length ? `<div class="vc gl"><h4>Radio zespołów · ${TRH.length}</h4>${TRH.map((x) => { const pl = this._radId === x.clip_url; return `<div class="trr"><button type="button" class="trp${pl ? ' on' : ''}" data-src="${esc(x.clip_url)}" style="--tc:${esc(x.team_color || '#8f78e0')}" aria-label="Odtwórz"><ha-icon icon="${pl ? 'mdi:stop' : 'mdi:play'}"></ha-icon></button><div class="trb"><div class="trh">${esc(x.driver_tla || x.racing_number || '')}<small>${esc(x.driver_name || '')}${x.team_name ? ' · ' + esc(x.team_name) : ''}</small><em>${esc(trT(x.utc))}</em></div>${ok(x.transcription_text) ? `<div class="trx">${esc(x.transcription_text)}</div>` : ''}</div></div>`; }).join('')}</div>` : '';
    return hdr + `<div class="vc gl"><h4>Klasyfikacja na żywo · ${D.length}</h4>${rows || '<div class="empty">Brak danych o pozycjach</div>'}</div>` + flc + msg + wx + radio;
  }
  _vw_f1() {
    const A = (e) => (this._hass.states[e] && this._hass.states[e].attributes) || {}, a = A('sensor.f1_next_race'), ds = A('sensor.f1_driver_standings'), cs = A('sensor.f1_constructor_standings'), lr = A('sensor.f1_last_race_results'); if (!a.race_name) return '<div class="vc gl"><div class="empty">Brak danych z integracji F1</div></div>';
    const liveNow = ['live', 'suspended', 'break'].indexOf(this._s('sensor.f1_session_status')) >= 0, tab = this._pF1t || (liveNow ? 'live' : 'ov'), tcol = (id) => (typeof F1_TEAM !== 'undefined' && F1_TEAM[id]) || 'var(--a)', DR = ds.driver_standings || [], TM = cs.constructor_standings || [], RS = lr.results || [];
    const tabs = `<div class="sg" style="margin:0 0 12px">${[['live', 'Na żywo'], ['ov', 'Przegląd'], ['dr', 'Kierowcy'], ['tm', 'Zespoły'], ['rc', 'Wyścig']].map((x) => `<button class="${tab === x[0] ? 'on' : ''}" data-a="f1t" data-t="${x[0]}">${x[0] === 'live' && liveNow ? '<span style="color:#ff5d73">●</span> ' : ''}${x[1]}</button>`).join('')}</div>`;
    const dRow = (x, full) => { const d = x.Driver || {}, c = (x.Constructors || [])[0] || {}; return `<div class="f1r"><span class="ps">${esc(x.position)}</span><span class="tc" style="background:${tcol(c.constructorId)}"></span><span class="nm2">${esc(d.givenName || '')} <b>${esc(d.familyName || '')}</b>${full ? `<small>${esc(c.name || '')}${+x.wins ? ' · ' + x.wins + ' wygr.' : ''}</small>` : ''}</span><span class="pt">${esc(x.points)}</span></div>`; };
    const tRow = (x) => { const c = x.Constructor || {}; return `<div class="f1r"><span class="ps">${esc(x.position)}</span><span class="tc" style="background:${tcol(c.constructorId)}"></span><span class="nm2"><b>${esc(c.name || '')}</b>${+x.wins ? `<small>${x.wins} wygr.</small>` : ''}</span><span class="pt">${esc(x.points)}</span></div>`; };
    const rRow = (x) => { const d = x.driver || {}, c = x.constructor || {}, g = +x.grid, p = +x.position, df = g && p ? g - p : 0, ok = /^(finished|\+\d+ lap)/i.test(x.status || '') || x.time; return `<div class="f1r"><span class="ps">${esc(x.position)}</span><span class="tc" style="background:${tcol(c.constructorId)}"></span><span class="nm2"><b>${esc(d.familyName || d.code || '')}</b><small>${esc(c.name || '')}${g ? ' · start ' + g : ''}${df ? (df > 0 ? ' <i style="color:#3fe0a5;font-style:normal">▲' + df + '</i>' : ' <i style="color:#ff8a9a;font-style:normal">▼' + (-df) + '</i>') : ''}</small></span><span class="pt" style="text-align:right">${esc(x.time || x.status || '')}${+x.points ? `<small style="display:block;opacity:.7;font-weight:500">+${esc(x.points)} pkt</small>` : ''}</span></div>`; };
    if (tab === 'live') return tabs + this._pF1Live();
    if (tab === 'dr') return tabs + `<div class="vc gl"><h4>Klasyfikacja kierowców · ${DR.length}</h4>${DR.map((x) => dRow(x, true)).join('') || '<div class="empty">Brak danych</div>'}</div>`;
    if (tab === 'tm') return tabs + `<div class="vc gl"><h4>Klasyfikacja zespołów · ${TM.length}</h4>${TM.map(tRow).join('') || '<div class="empty">Brak danych</div>'}</div>`;
    if (tab === 'rc') return tabs + `<div class="vc gl"><h4>${esc(lr.race_name || 'Ostatni wyścig')}${lr.round ? ' · runda ' + esc(lr.round) : ''}</h4>${RS.map(rRow).join('') || '<div class="empty">Brak wyników</div>'}</div>`;
    const ms = new Date(a.race_start_utc || a.race_date) - Date.now(); let cd = 'wyścig trwa lub już po'; if (ms > 0) { const dd = Math.floor(ms / 864e5), h = Math.floor(ms % 864e5 / 36e5), m = Math.floor(ms % 36e5 / 6e4); cd = (dd ? dd + ' dni ' : '') + h + ' godz ' + m + ' min'; }
    const more = (t, n) => n > 0 ? `<button class="mre" data-a="f1t" data-t="${t}" style="margin:8px 0 0;width:100%"><span>Pokaż całość (${n})</span><ha-icon icon="mdi:chevron-right"></ha-icon></button>` : '';
    return tabs + `<div class="vc gl"><h4>Najbliższy wyścig · runda ${esc(a.round)}</h4><div style="font-size:22px;font-weight:600">${esc(a.race_name)}</div><div style="opacity:.7;font-size:13px;margin-top:2px">${esc(a.circuit_name || '')}</div><div class="kv"><div><b>${esc(String(a.race_date || '').slice(5).replace('-', '.'))}</b><small>wyścig</small></div><div><b style="font-size:13px">${cd}</b><small>do startu</small></div><div><b>${esc(a.scheduled_laps || '—')}</b><small>okrążeń</small></div></div></div>
      ${DR.length ? `<div class="vc gl"><h4>Klasyfikacja kierowców</h4>${DR.slice(0, 5).map((x) => dRow(x, false)).join('')}${more('dr', DR.length - 5)}</div>` : ''}${TM.length ? `<div class="vc gl"><h4>Klasyfikacja zespołów</h4>${TM.slice(0, 5).map(tRow).join('')}${more('tm', TM.length - 5)}</div>` : ''}${RS.length ? `<div class="vc gl"><h4>Ostatni wyścig · ${esc(lr.race_name || '')}</h4>${RS.slice(0, 5).map(rRow).join('')}${more('rc', RS.length - 5)}</div>` : ''}`;
  }
  _vw_ustawienia() {
    const hs = this._pHs(); let lite = false, hdr = false; try { lite = localStorage.getItem('pastel_lite') === '1'; hdr = localStorage.getItem('pulse_hdr') === '1'; } catch (e) { /* ignore */ }
    const u = this._hass.user && this._hass.user.name, std = !this._pXm() && !this._pMx() && !this._pJv() && !this._pGt() && !this._pTh();   /* kolorystyka dziala tylko w motywie standardowym */
    const mdp = this._pTh() === 'material' ? `<div class="vc gl"><h4>Kolorystyka</h4><div class="schm">${MD_V.map((x) => `<button class="${this._pMdv() === x.id ? 'on' : ''}" data-a="mdv" data-s="${x.id}"><i style="background:linear-gradient(135deg,${x.a},${x.b},${x.c})"></i>${esc(x.n)}</button>`).join('')}</div></div>` : '';
    const OUT = `${mdp}${std ? `<div class="vc gl"><h4>Kolorystyka</h4><div class="schm">${HUD_SCH.map((x) => `<button class="${hs.id === x.id ? 'on' : ''}" data-a="scheme" data-s="${x.id}"><i style="background:linear-gradient(135deg,${x.a},${x.b},${x.c})"></i>${esc(x.n)}</button>`).join('')}</div></div>` : ''}
      <div class="vc gl"><h4>Wygląd</h4><button class="row${lite ? ' on' : ''}" data-a="lite"><ha-icon icon="mdi:speedometer"></ha-icon><div><b>Tryb oszczędny</b><small>wyłącza animacje tła i kafelków; zegar i pogoda zostają animowane</small></div><span class="sw"></span></button>${this._tb && this._pStyle() !== 'bento' ? `<button class="row${this._pVwm() === 'side' ? '' : ' on'}" data-a="vwm" data-v="${this._pVwm() === 'side' ? 'full' : 'side'}" style="margin-top:8px;margin-bottom:12px"><ha-icon icon="mdi:fullscreen"></ha-icon><div><b>Okna widoków na pełnym ekranie</b><small>${this._pVwm() === 'side' ? 'wyłączone – okno jako panel boczny' : 'włączone – okno na cały ekran, dock na wierzchu'}</small></div><span class="sw"></span></button>` : ''}
      ${this._tb ? `<div style="font-size:12px;opacity:.7;margin:10px 4px 6px">Rozmiar interfejsu (tablet / desktop)</div><div class="thm" style="margin-bottom:12px">${[[1, 'Normalny'], [0.75, 'Mniejszy (0,75×)'], [0.5, 'Najmniejszy (0,5×)']].map((o) => `<button class="${this._pZf() === o[0] ? 'on' : ''}" data-a="zf" data-v="${o[0]}">${o[1]}</button>`).join('')}</div>` : ''}
      <div class="vc gl" style="margin-bottom:10px"><h4>Motyw</h4><div class="thm">${[['auto', 'Auto (grudzień)'], ['xmas', 'Świąteczny'], ['matrix', 'Matrix'], ['jarvis', 'Jarvis'], ['vice', 'Vice City']].concat(Object.keys(PTHEMES).filter((k) => !(PTHEMES[k].mob && this._pTbNow())).map((k) => [k, PTHEMES[k].n])).concat([['off', 'Standardowy']]).map((x) => `<button class="${(this._pThm() === x[0]) ? 'on' : ''}" data-a="pthm" data-v="${x[0]}">${x[1]}</button>`).join('')}</div>${this._pRibTid === 'ribbon' ? '<div class="note" style="font-size:12px;opacity:.7;margin-top:10px">Wstęga jest częścią motywu „Strumienie”.</div>' : `<button class="row${this._pRibGet(this._pRibTid) ? ' on' : ''}" data-a="pribt" style="margin-top:10px"><ha-icon icon="mdi:chart-bell-curve"></ha-icon><div><b>Wstęga Pulsu w tym motywie</b><small>${this._pRibGet(this._pRibTid) ? 'włączona – animowany pierścień w kolorach motywu' : 'wyłączona – pierścień motywu'}</small></div><span class="sw"></span></button>`}<button class="row${this._pRibAll() ? ' on' : ''}" data-a="pribw" data-v="${this._pRibAll() ? '0' : '1'}" style="margin-top:8px"><ha-icon icon="mdi:chart-bell-curve-cumulative"></ha-icon><div><b>Wstęga we wszystkich motywach</b><small>${this._pRibAll() ? 'włączona we wszystkich motywach' : 'dotknij, aby włączyć we wszystkich motywach'}</small></div><span class="sw"></span></button><button class="row${this._pRibMorph() ? ' on' : ''}" data-a="pribm" style="margin-top:8px"><ha-icon icon="mdi:shield-home-outline"></ha-icon><div><b>Wstęga zamienia się w znak statusu</b><small>${this._pRibMorph() ? 'włączone – wstęga przechodzi w znak statusu domu' : 'wyłączone – sama wstęga'}</small></div><span class="sw"></span></button></div>
      <button class="row${hdr ? ' on' : ''}" data-a="hdr"><ha-icon icon="mdi:dock-top"></ha-icon><div><b>Górna belka Home Assistanta</b><small>pokaż pasek z nazwą dashboardu</small></div><span class="sw"></span></button></div>
      ${(() => { const pe = this._pipe(), po = pe && this._hass.states[pe]; if (!po) return ''; return `<div class="vc gl"><h4>Potok asystenta</h4><div class="note" style="font-size:12px;opacity:.65;margin:-4px 0 8px">Dotyczy tego urządzenia (${esc(po.attributes.friendly_name || pe)}).</div><div class="ppl">${(po.attributes.options || []).map((x) => `<button class="${x === po.state ? 'on' : ''}" data-a="pipe" data-v="${esc(x)}">${esc(x.charAt(0).toUpperCase() + x.slice(1))}</button>`).join('')}</div></div>`; })()}
      <div class="vc gl"><h4>Progi alarmów klimatu</h4><div class="note" style="font-size:12px;opacity:.65;margin:-4px 0 8px">Poza tymi widełkami pokój trafia do uwag (Puls domu, kafelki „Teraz”).</div>${[['tMin', 'Temperatura – minimum', '°C', .5, 5, 35], ['tMax', 'Temperatura – maksimum', '°C', .5, 10, 40], ['hMin', 'Wilgotność – minimum', '%', 1, 10, 70], ['hMax', 'Wilgotność – maksimum', '%', 1, 30, 90]].map((x) => { const th = this._th(), v = th[x[0]]; return `<div class="thr"><span>${x[1]}</span><button data-a="thr" data-k="${x[0]}" data-d="-${x[3]}" data-lo="${x[4]}" data-hi="${x[5]}" aria-label="Mniej">−</button><b>${String(v).replace('.', ',')}${x[2]}</b><button data-a="thr" data-k="${x[0]}" data-d="${x[3]}" data-lo="${x[4]}" data-hi="${x[5]}" aria-label="Więcej">+</button></div>`; }).join('')}</div>
      <div class="vc gl"><h4>Informacje</h4><div class="bt"><div class="nm">Użytkownik</div><b style="width:auto">${esc(u || '—')}</b></div><div class="bt"><div class="nm">${this._pStudio() ? 'Aurora Studio' : 'Aurora Pulse'}</div><b style="width:auto">v${esc(PVER)}</b></div><div class="bt"><div class="nm">Home Assistant</div><b style="width:auto">${esc((this._hass.config && this._hass.config.version) || '—')}</b></div></div>
      <button class="row" data-a="reload"><ha-icon icon="mdi:refresh"></ha-icon><div><b>Odśwież dashboard</b><small>przeładuj stronę</small></div></button>`;
    return this._pStudio() ? this._pStoSettings(OUT) : OUT;
  }
  _pGo(go) {
    const m = String(go);
    this._pRepl = !!(this._tb && this._pVwm() === 'side');   /* panel boczny: nowy widok z docka/menu zastepuje poprzedni (bez stosu powrotu) */
    if (m === 'status') { this._pSheet('status'); return; }
    if (m === 'hamenu') { this._pOv(null); this.dispatchEvent(new CustomEvent('hass-toggle-menu', {bubbles: true, composed: true})); return; }
    const r = /^pokoj-(.+)$/.exec(m); if (r) { this._pOpen('pokoj', r[1]); return; }
    const map = {odkurzacz: 'odkurzacz', vacuum: 'odkurzacz', bramy: 'bramy', zaslony: 'bramy', ogrzewanie: 'ogrzewanie', termostaty: 'ogrzewanie', energia: 'energia', energy: 'energia', szkola: 'szkola', 'szkola-wiadomosci': 'szkola', pogoda: 'pogoda', kalendarz: 'kalendarz', klimat: 'klimat', 'stan-domu': 'klimat', powietrze: 'powietrze', baterie: 'baterie', multimedia: 'multimedia', radio: 'radio', tv: 'tv', tv: 'tv', zadania: 'zadania', guard: 'guard', dziennik: 'historia', historia: 'historia', serwer: 'serwer', f1: 'f1', f1live: 'f1', asystent: 'asystent', ustawienia: 'ustawienia', zdrowie: 'baterie', automatyzacje: 'automatyzacje', automations: 'automatyzacje'};
    if (map[m]) { this._pOpen(map[m]); return; }
    if (/^sv:/.test(m)) { this._pOpen('studiov', m.slice(3)); return; }
    this._pToast('Ten widok nie jest dostępny w Aurora Pulse');
  }
  _pclick(e) {
    if (this._lpFired) { this._lpFired = false; return; }
    if (!this._stEd && this._pStudio()) { const tl = e.target.closest && e.target.closest('.st[data-ta]'); if (tl) { const inn = e.target.closest('button, [data-a]'); if ((!inn || inn === tl.firstElementChild || !tl.contains(inn) || (inn.classList && inn.classList.contains('so-k'))) && this._pStoAct(tl.dataset.tid, 'tap', tl.closest('#vb') && this._vw && this._vw.k === 'studiov' ? this._vw.a : null)) return; } }
    const b = e.target.closest('[data-a]'); if (!b) return; const a = b.dataset.a;
    if ((this._ed || this._ved || this._bed) && !b.closest('#edbar, #edph, .edf')) return;   /* tryb edycji ukladu: dashboard nieklikalny */
    if (a === 'closeov') { this._pOv(null); return; }
    if (a === 'style') { try { if (b.dataset.v) localStorage.setItem('pulse_style', b.dataset.v); else localStorage.setItem('pulse_style', 'pulse'); } catch (x) { /* ignore */ } this._pTb(); this._pRender(); this._pVRender(true); return; }
    if (a === 'zf') { try { localStorage.setItem('pulse_zf', b.dataset.v); } catch (x) { /* ignore */ } this._pTb(); this._pVRender(true); return; }
    if (a === 'vwm') { try { localStorage.setItem('pulse_vwm', b.dataset.v === 'side' ? 'side' : 'full'); } catch (x) { /* ignore */ } this._pTb(); this._pg.vb = null; this._pVRender(true); return; }
    if (a === 'back') { this._pBack(); return; }
    if (a === 'ltg') { this._call('light', 'toggle', {entity_id: this._lE}); setTimeout(() => { if (this._shF === 'light') this._pSheet('light'); }, 500); return; }
    if (a === 'lcl') { const o = this._hass.states[this._lE], M = (o && o.attributes.supported_color_modes) || [], mn = (o && o.attributes.min_color_temp_kelvin) || 2000, mx = (o && o.attributes.max_color_temp_kelvin) || 6500; const wh = +b.dataset.s === 0;
      if (wh) this._call('light', 'turn_on', M.includes('color_temp') ? {entity_id: this._lE, color_temp_kelvin: Math.max(mn, Math.min(mx, 4000))} : {entity_id: this._lE, rgb_color: [255, 255, 255]});   /* biel = temperatura barwowa (hs 0,0 u wielu zarowek daje blady czerwony) */
      else this._call('light', 'turn_on', {entity_id: this._lE, hs_color: [+b.dataset.h, +b.dataset.s]}); setTimeout(() => { if (this._shF === 'light') this._pSheet('light'); }, 600); return; }
    if (a === 'vac') { e.stopPropagation(); this._call('vacuum', b.dataset.s, {entity_id: b.dataset.e}); this._pToast({start: 'Odkurzacz rusza', pause: 'Pauza', stop: 'Zatrzymano', return_to_base: 'Odkurzacz wraca do stacji', locate: 'Odkurzacz daje sygnał'}[b.dataset.s] || 'Wysłano'); return; }
    if (a === 'vmode') { e.stopPropagation(); this._call('select', 'select_option', {entity_id: b.dataset.e, option: b.dataset.v}); return; }
    if (a === 'vcamon') { e.stopPropagation(); this._vcamOn = b.dataset.e; clearTimeout(this._vcamT); this._vcamT = setTimeout(() => { this._pVacStop(); if (this._vw && this._vw.k === 'odkurzacz') this._pVRender(true); }, 300000); this._pVRender(true); return; }
    if (a === 'vcamoff') { e.stopPropagation(); this._pVacStop(); this._pVRender(true); return; }
    if (a === 'vcaml') { e.stopPropagation(); this._more(b.dataset.e); return; }
    if (a === 'vnum') { e.stopPropagation(); this._call('number', 'set_value', {entity_id: b.dataset.e, value: +b.dataset.v}); return; }
    if (a === 'vroom') { e.stopPropagation(); this._vacSel = this._vacSel || {}; const k = b.dataset.e, s0 = new Set(this._vacSel[k] || []), r = b.dataset.r; if (s0.has(r)) s0.delete(r); else s0.add(r); this._vacSel[k] = [...s0]; this._pVRender(true); return; }
    if (a === 'vrooms') { e.stopPropagation(); const k = b.dataset.e, ids = ((this._vacSel || {})[k] || []).map((x) => +x); if (!ids.length) { this._pToast('Zaznacz pokoje'); return; } this._call('ezviz_vacuum', 'clean_rooms', {entity_id: k, rooms: ids}); this._vacSel[k] = []; this._pToast('Sprzątanie wybranych pokoi'); this._pVRender(true); return; }
    if (a === 'cvr') { e.stopPropagation(); this._call('cover', b.dataset.s, {entity_id: b.dataset.e}); return; }
    if (a === 'cvall') { e.stopPropagation(); this._call('cover', b.dataset.s, {entity_id: b.dataset.g.split(',')}); return; }
    if (a === 'tg') { e.stopPropagation(); this._call('homeassistant', 'toggle', {entity_id: b.dataset.e}); b.classList.toggle('on'); return; }
    if (a === 'stoth') { const c = ['auto', 'light', 'dark'], cur = (() => { try { return localStorage.getItem('pulse_sto') || 'auto'; } catch (e) { return 'auto'; } })(), nx = c[(c.indexOf(cur) + 1) % 3]; try { localStorage.setItem('pulse_sto', nx); } catch (e) { /* ignore */ } this._pTb(); this._pg.bento = null; this._pRender(); this._pToast(nx === 'auto' ? 'Motyw: automatycznie (po zachodzie słońca ciemny)' : nx === 'light' ? 'Motyw: jasny' : 'Motyw: ciemny'); return; }
    if (a === 'stopane') { this._stoPane = b.dataset.v; this._pg.bento = null; this._pRender(); return; }
    if (a === 'stomore') { this._stoMore = !this._stoMore; this._pg.bento = null; this._pRender(); return; }
    if (a === 'stogo') { this._stoMore = false; this._pg.bento = null; this._pRender(); if (b.dataset.go === 'hamenu') { const m = this.shadowRoot.querySelector('[data-a="hamenu"]'); try { this.dispatchEvent(new Event('hass-toggle-menu', {bubbles: true, composed: true})); } catch (x) { /* ignore */ } void m; return; } this._pGo(b.dataset.go); return; }
    if (a === 'stoacc') { try { localStorage.setItem('pulse_sto_acc', b.dataset.v); } catch (x) { /* ignore */ } this._pTb(); this._pg.bento = null; this._pRender(); if (this._vw) this._pVRender(true); return; }
    if (a === 'stoalk') { const C0 = (this._stAlC = this._stAlC || {}), id = b.dataset.id, d = b.dataset.d; if (d === '⌫') C0[id] = (C0[id] || '').slice(0, -1); else if (d === '✓') { /* kod wpisany - wybierz akcje */ } else C0[id] = ((C0[id] || '') + d).slice(0, 12); this._pg.bento = null; this._pRender(); return; }
    if (a === 'stoal') { const C0 = (this._stAlC = this._stAlC || {}), id = b.dataset.id, d = {entity_id: b.dataset.e}; if (C0[id]) d.code = C0[id]; this._call('alarm_control_panel', b.dataset.s, d); C0[id] = ''; this._pToast(b.dataset.s === 'alarm_disarm' ? 'Rozbrajam…' : 'Uzbrajam…'); return; }
    if (a === 'stotd') { this._call('todo', 'update_item', {entity_id: b.dataset.e, item: b.dataset.u || b.dataset.s, status: 'completed'}); b.classList.add('done'); return; }
    if (a === 'stotm') { this._call('timer', b.dataset.s, {entity_id: b.dataset.e}); return; }
    if (a === 'stomp') { this._call('media_player', b.dataset.s, {entity_id: b.dataset.e}); return; }
    if (a === 'stotog') { const e = b.dataset.e, dom = e.split('.')[0]; if (dom === 'button' || dom === 'input_button') this._call(dom, 'press', {entity_id: e}); else if (dom === 'script' || dom === 'scene') this._call(dom, 'turn_on', {entity_id: e}); else if (dom === 'lock') this._call('lock', this._s(e) === 'locked' ? 'unlock' : 'lock', {entity_id: e}); else this._call('homeassistant', 'toggle', {entity_id: e}); return; }
    if (a === 'stomi') { this._pMI(b.dataset.e); return; }
    if (a === 'stompick') { this._mpPick = (b.dataset.l || '').split(',').filter((x) => x && this._hass.states[x]); this._pSheet('mppick'); return; }
    if (a === 'mpsh') { this._call('media_player', 'shuffle_set', {entity_id: b.dataset.e, shuffle: b.dataset.v === '1'}); return; }
    if (a === 'mprp') { this._call('media_player', 'repeat_set', {entity_id: b.dataset.e, repeat: b.dataset.v}); return; }
    if (a === 'mpmu') { this._call('media_player', 'volume_mute', {entity_id: b.dataset.e, is_volume_muted: b.dataset.v === '1'}); return; }
    if (a === 'hami') { this._pOv(null); this.dispatchEvent(new CustomEvent('hass-more-info', {bubbles: true, composed: true, detail: {entityId: b.dataset.e}})); return; }
    if (a === 'stoloff') { (b.dataset.e || '').split(',').filter(Boolean).forEach((e) => this._call(e.split('.')[0], 'turn_off', {entity_id: e})); return; }
    if (a === 'stoct') { const e = b.dataset.e, o2 = this._hass.states[e], t0 = o2 && +o2.attributes.temperature; if (o2 && !isNaN(t0)) this._call('climate', 'set_temperature', {entity_id: e, temperature: Math.round((t0 + (+b.dataset.d)) * 2) / 2}); return; }
    if (a === 'stoset') { try { localStorage.setItem('pulse_sto', b.dataset.v); } catch (x) { /* ignore */ } this._pTb(); this._pg.bento = null; this._pRender(); if (this._vw) this._pVRender(true); return; }
    if (a === 'bdadd') { const sr = this.shadowRoot, n = (sr.getElementById('bdn').value || '').trim(), dd = +sr.getElementById('bdD').value, mm = +sr.getElementById('bdM').value, y = parseInt(sr.getElementById('bdy').value, 10); if (!n) { this._pToast('Podaj imię'); return; } const L = (this._bdays || []).concat([Object.assign({n, d: String(mm).padStart(2, '0') + '-' + String(dd).padStart(2, '0')}, y > 1900 && y < 2100 ? {y} : {})]); this._pStoBdSave(L); return; }
    if (a === 'bddel') { const B = (this._bdays || []).slice().sort((x, y) => String(x.d).localeCompare(String(y.d))), it = B[+b.dataset.i]; if (!it) return; this._pStoBdSave((this._bdays || []).filter((x) => x !== it)); return; }
    if (a === 'stoday') { const p2 = (b.dataset.d || '').split('-').map(Number); this._stoDay = p2.length === 3 ? new Date(p2[0], p2[1] - 1, p2[2]).getTime() : null; this._pg.bento = null; this._pRender(); return; }
    if (a === 'stotab') { if (b.dataset.t === 'sk') { try { this._stoSkD = this._skNewD(); this._skSeen(); this._stoSkNew = 0; } catch (x) { /* ignore */ } }   /* otwarcie zakladki Szkola = nowosci przeczytane (lista zostaje widoczna do zmiany zakladki) */
      this._stoTab = b.dataset.t || 'all'; if (this._stoTab === 'fu') { try { localStorage.setItem('sto_fu_seen', this._pStoFuSig()); } catch (x) { /* ignore */ } } this._pg.bento = null; this._pRender(); return; }
    if (a === 'top') { if (this._vw) { this._vst = []; this._pBack(); } this._scr.scrollTo({top: 0}); this._pOv(null); this.shadowRoot.querySelectorAll('#dock .di, #bnav .bi').forEach((x) => x.classList.toggle('on', x.dataset.a === 'top')); return; }
    if (a === 'rmenu') { if (this._ovK === 'rmenu') this._pOv(null); else this._pRoomsMenu(); return; }
    if (a === 'orb') { const st = this._s(this._sat()), bz = ['listening', 'processing', 'responding'].includes(st); if (this._pAlOn()) return;
      if (this._pStudio()) { if (!st || st === 'unavailable' || st === 'unknown') { this._pOpen('asystent'); return; } if (bz) this._voiceStop(); else { this._listen(); this._pToast('Asystent słucha…'); } return; }   /* Studio: dotkniecie = rozmowa, przytrzymanie = widok Asystenta */   /* Studio: widok Asystenta (stan, rozmowa, pole tekstowe) + nasluchiwanie */ if (!st || st === 'unavailable' || st === 'unknown') this._pOpen('asystent'); else if (bz) this._voiceStop(); else this._listen(); return; }
    if (a === 'listen') { this._listen(); return; }
    if (a === 'events') { this._pOv(null); this._pRepl = !!(this._tb && this._pVwm() === 'side'); this._pOpen('kalendarz'); return; }
    if (a === 'status') { if (b.dataset.k) this._pExp.add(b.dataset.k); (this._pM || []).forEach((m, i) => { if (m.warn) this._pExp.add('M|' + i); }); this._pSheet('status'); return; }
    if (a === 'menu') { if (this._ovK === 'more') this._pOv(null); else this._pMenu(true); return; }
    if (a === 'room') { this._pOv(null); this._pRepl = !!(this._tb && this._pVwm() === 'side'); this._pOpen('pokoj', b.dataset.r); return; }
    if (a === 'pipe') { this._call('select', 'select_option', {entity_id: this._pipe(), option: b.dataset.v}); return; }
    if (a === 'thr') { const E = {tMin: 'input_number.pastel_temperatura_min', tMax: 'input_number.pastel_temperatura_max', hMin: 'input_number.pastel_wilgotnosc_min', hMax: 'input_number.pastel_wilgotnosc_max'}[b.dataset.k], o = this._hass.states[E]; if (!o) { this._pToast('Brak pomocnika ' + b.dataset.k); return; }
      const v = Math.max(+b.dataset.lo, Math.min(+b.dataset.hi, (parseFloat(o.state) || 0) + parseFloat(b.dataset.d))); this._call('input_number', 'set_value', {entity_id: E, value: v}); return; }
    if (a === 'more') { const m = (this._pMore = this._pMore || {}); m[b.dataset.w] = !m[b.dataset.w]; this._sig = ''; if (this._hass) this.hass = this._hass; return; }
    if (a === 'exp') { const k = b.dataset.k, w = b.closest('.iw, .sj'); if (w) { w.classList.toggle('open'); const st = w.classList.contains('open'), set = w.classList.contains('sj') ? this._pSkx : this._pExp; if (st) set.add(k); else set.delete(k); } return; }
    if (a === 'go') { const kk = b.dataset.k; if (kk && b.dataset.go === 'status') this._pExp.add(kk); this._pOv(null); this._pGo(b.dataset.go); return; }
    if (a === 'aut') { e.stopPropagation(); const on = this._s(b.dataset.e) === 'on'; this._call('automation', on ? 'turn_off' : 'turn_on', {entity_id: b.dataset.e}); this._pToast(on ? 'Automatyczne gaszenie wyłączone' : 'Automatyczne gaszenie włączone'); return; }
    if (a === 'alarmoff') { this._call('script', 'jarvis_reset_alarmow', {}); return; }
    if (a === 'lightsoff') { const on = (PC.lightsOff || []).filter((x) => this._s(x) === 'on'); if (on.length) { this._call('homeassistant', 'turn_off', {entity_id: on}); this._pToast('Gaszę światła (' + on.length + ')'); } else this._pToast('Wszystko już zgaszone'); return; }
    if (a === 'auf') { this._auF = b.dataset.v; this._pAuList(); return; }
    if (a === 'autog') { const e = b.dataset.e, on = this._s(e) === 'on'; this._call('automation', on ? 'turn_off' : 'turn_on', {entity_id: e}); this._pToast((on ? 'Wyłączono: ' : 'Włączono: ') + ((this._hass.states[e] || {attributes: {}}).attributes.friendly_name || e)); return; }
    if (a === 'aurun') { const e = b.dataset.e; if (!this._auArm || this._auArm.e !== e || Date.now() - this._auArm.t > 3500) { this._auArm = {e, t: Date.now()}; this._pAuList(); clearTimeout(this._auArmT); this._auArmT = setTimeout(() => { this._auArm = null; this._pAuList(); }, 3600); return; }
      this._auArm = null; clearTimeout(this._auArmT); this._call('automation', 'trigger', {entity_id: e, skip_condition: true}); this._pToast('Uruchomiono: ' + ((this._hass.states[e] || {attributes: {}}).attributes.friendly_name || e)); this._pAuList(); return; }
    if (a === 'purifier') { const on = this._s(PC.purifier) === 'on'; this._call('fan', on ? 'turn_off' : 'turn_on', {entity_id: PC.purifier}); this._pToast(on ? 'Oczyszczacz wyłączony' : 'Oczyszczacz włączony'); return; }
    if (a === 'pmode') { this._call('fan', 'set_preset_mode', {entity_id: PC.purifier, preset_mode: b.dataset.m}); return; }
    if (a === 'mute') { const mu = this._mute(), on = this._s(mu) === 'on'; this._call('switch', on ? 'turn_off' : 'turn_on', {entity_id: mu}); this._pToast(on ? 'Asystent słucha' : 'Asystent wyciszony'); return; }
    if (a === 'radio') { const T = this._mplTargets(); if (T.eids.length) { this._call('radio_pl', 'stop', {entity_id: T.eids}); this._pToast('Zatrzymuję radio'); } else this._pOpen('radio'); return; }
    if (a === 'mpa') { this._call('media_player', b.dataset.s, {entity_id: b.dataset.e}); return; }
    if (a === 'mpm') { const o = this._hass.states[b.dataset.e]; this._call('media_player', 'volume_mute', {entity_id: b.dataset.e, is_volume_muted: !(o && o.attributes.is_volume_muted)}); return; }
    if (a === 'mpsrc') { this._call('media_player', 'select_source', {entity_id: b.dataset.e, source: b.dataset.v}); return; }
    if (a === 'clt') { const o = this._hass.states[b.dataset.e]; if (!o) return; const A = o.attributes || {}, step = Math.max(0.5, parseFloat(A.target_temp_step) || 0.5), cur = parseFloat(A.temperature), base = isNaN(cur) ? (parseFloat(A.current_temperature) || 20) : cur, mn = parseFloat(A.min_temp) || 5, mx = parseFloat(A.max_temp) || 35, t = Math.round(Math.max(mn, Math.min(mx, base + (+b.dataset.d) * step)) * 10) / 10; this._call('climate', 'set_temperature', {entity_id: b.dataset.e, temperature: t}); return; }
    if (a === 'clm') { this._call('climate', 'set_hvac_mode', {entity_id: b.dataset.e, hvac_mode: b.dataset.v}); return; }
    if (a === 'clp') { this._call('climate', 'set_preset_mode', {entity_id: b.dataset.e, preset_mode: b.dataset.v}); return; }
    if (a === 'mpp') { this._call('media_player', 'media_play_pause', {entity_id: b.dataset.e}); return; }
    if (a === 'mpv') { this._call('media_player', b.dataset.d === '1' ? 'volume_up' : 'volume_down', {entity_id: b.dataset.e}); return; }
    if (a === 'skgo') { this._pSk = Object.assign(this._pSk || {}, {k: b.dataset.k, t: b.dataset.t || 'przeglad'}); if (this._vw && this._vw.k === 'szkola') { this._pVRender(true); const v = this.shadowRoot.getElementById('vb'); if (v) v.scrollTop = 0; } else this._pGo('szkola'); return; }   /* powiadomienie szkolne -> sekcja widoku Szkola */
    if (a === 'skp') { this._pSk.k = b.dataset.k; this._pVRender(true); return; }
    if (a === 'skt') { this._pSk.t = b.dataset.t; this._pVRender(true); const v = this.shadowRoot.getElementById('vb'); v.scrollTop = 0; return; }
    if (a === 'skform') { const q = (this._skS() || []).find((x) => x.k === this._pSk.k) || (this._skS() || [])[0]; if (!q) return; this._pSkF = {mode: b.dataset.m, k: q.k}; if (b.dataset.m === 'msg') this._skRcpt(q).then(() => this._pSkFR()); this._pOpen('skform'); return; }
    if (a === 'sfr') { this._pSkF.rcpt = b.dataset.v; this._pSkF.cf = false; this._pSkFR(); return; }
    if (a === 'sfc') { this._pSkF.rcpt = ''; this._pSkF.cf = false; this._pSkFR(); return; }
    if (a === 'sfd') { this._pSkF.date = b.dataset.v; this._pSkF.les = null; this._pSkF.cf = false; this._pSkFR(); return; }
    if (a === 'sfl') { const f = this._pSkF, n = +b.dataset.v, l = (f.les || []).slice(); f.les = l.includes(n) ? l.filter((x) => x !== n) : l.concat(n); f.cf = false; this._pSkFR(); return; }
    if (a === 'sfp') { this._pSkF.reason = b.dataset.v; this._pSkF.cf = false; this._pSkFR(); return; }
    if (a === 'sfsend' || a === 'sfjs') { this._pSkSend(); return; }
    if (a === 'skmsgs') { const q = (this._skS() || []).find((x) => x.k === this._pSk.k); if (q) { if (this._skM && this._skM[q.k]) this._skM[q.k].t = 0; this._skMsgs(q); this._pToast('Pobieram wiadomości…'); this._pVRender(true); } return; }
    if (a === 'skrefresh') { this._call('vulcan_dom', 'refresh', {}); this._pToast('Odświeżam dane ze szkoły…'); return; }
    if (a === 'evr') { this._pEvR = +b.dataset.r; this._pVRender(true); return; }
    if (a === 'hf') { this._hf = b.dataset.f; this._pVRender(true); return; }
    if (a === 'mdv') { try { localStorage.setItem('pulse_md', b.dataset.s); } catch (x) { /* ignore */ } this._pg.vb = null; this._pRender(); this._pVRender(true); return; }
    if (a === 'scheme') { try { localStorage.setItem('hud_scheme', b.dataset.s); } catch (x) { /* ignore */ } this._pg.vb = null; this._pRender(); return; }
    if (a === 'pthm') { try { localStorage.setItem(pulseThemeKey(this._config), b.dataset.v); } catch (x) { /* ignore */ } this._fxK = ''; const x = this.shadowRoot.getElementById('xm'); if (x) x.innerHTML = ''; this._pRender(); this._pVRender(true); return; }
    if (a === 'tvhome') { this._call('radio_pl', 'show_home', {entity_id: b.dataset.e}); this._pToast('Wysyłam stronę Dom na TV…'); return; }
    if (a === 'tvhomex') { this._call('media_player', 'turn_off', {entity_id: b.dataset.e}); this._pToast('Zamykam stronę na TV'); return; }
    if (a === 'gdlk' || a === 'gdauto') { if (!this._pGdEdit()) { this._pToast('Blokadę zmieniają tylko wybrane konta'); return; } const id = a === 'gdlk' ? 'input_boolean.blokada_telefon_' + b.dataset.g : 'input_boolean.auto_blokada_telefonu_' + b.dataset.g; this._call('input_boolean', 'toggle', {entity_id: id}); return; }
    if (a === 'msgdlg') { this._msgRoom = b.dataset.r; this._pSheet('msg'); setTimeout(() => { const f = this.shadowRoot.getElementById('msf'); if (f) this._pMsgBind(f); }, 40); return; }
    if (a === 'pribt') { this._pRibSet(this._pRibTid, !this._pRibGet(this._pRibTid)); this._fxK = ''; this._pRender(); this._pVRender(true); return; }
    if (a === 'pribm') { const on = !this._pRibMorph(); try { localStorage.setItem('pulse_ribbon_morph', on ? '1' : '0'); } catch (x) { /* ignore */ } this._pVRender(true); this._pToast(on ? 'Wstęga co jakiś czas zamienia się w znak statusu domu' : 'Znak statusu wyłączony'); return; }
    if (a === 'pribw') { const on = b.dataset.v === '1', ks = ['std', 'xmas', 'matrix', 'jarvis', 'vice'].concat(Object.keys(PTHEMES)); ks.forEach((k) => { if (k !== 'ribbon') this._pRibSet(k, on); }); this._fxK = ''; this._pRender(); this._pVRender(true); return; }
    if (a === 'pinkey') { const pin = this._pPin(), now = Date.now(); if (this._pinLock && now < this._pinLock) { this._pToast('Za dużo prób – spróbuj za chwilę'); return; }
      this._pinBuf = b.dataset.v === 'del' ? (this._pinBuf || '').slice(0, -1) : ((this._pinBuf || '') + b.dataset.v).slice(0, pin.length);
      const d = this.shadowRoot.getElementById('pind'); if (d) { d.textContent = '●'.repeat(this._pinBuf.length) + '○'.repeat(Math.max(0, pin.length - this._pinBuf.length)); d.classList.remove('bad'); }
      if (this._pinBuf.length === pin.length) { if (this._pinBuf === pin) { this._pinFail = 0; this._pinBuf = ''; this._pPinOk = true; this._gdUnl = true; clearTimeout(this._gdUnlT); this._gdUnlT = setTimeout(() => { this._gdUnl = false; if (this._vw && this._vw.k === 'guard') { this._pCloseV(); this._pToast('Widok zablokowany'); } }, 600000); this._pOv(null); this._pOpen('guard'); } else { this._pinFail = (this._pinFail || 0) + 1; this._pinBuf = ''; if (this._pinFail >= 5) { this._pinLock = now + 30000; this._pinFail = 0; this._pToast('Błędny kod – blokada na 30 s'); } else this._pToast('Błędny kod'); if (d) { void d.offsetWidth; d.textContent = '○'.repeat(pin.length); d.classList.add('bad'); } } }
      return; }
    if (a === 'gdacc') { const kk = b.dataset.k, O = kk.indexOf(':') >= 0 ? (this._gdOpen = this._gdOpen || new Set()) : (this._gdClosed = this._gdClosed || new Set()); if (O.has(kk)) O.delete(kk); else O.add(kk); this._pVRender(true); return; }
    if (a === 'gdday') { (this._gdDay = this._gdDay || {})[b.dataset.g] = Math.max(0, parseInt(b.dataset.o, 10) || 0); this._pVRender(true); return; }
    if (a === 'gdbonus' || a === 'gdreq') { const id = b.dataset.g, v = b.dataset.v, e = 'input_number.guard_bonus_' + id, cur = parseFloat(this._s(e)) || 0; if (v === 'reset') this._call('input_number', 'set_value', {entity_id: e, value: 0}); else if (v === 'unlock') this._call('input_boolean', 'turn_off', {entity_id: 'input_boolean.blokada_telefon_' + id + '_caly'}); else if (v === 'a15' || v === 'a30') { const m = v === 'a15' ? 15 : 30, pr = String(this._s('input_text.guard_prosba_' + id)).split('|'), t0 = Math.floor(Date.now() / 1000), cur = String(this._s('input_text.guard_odblokuj_' + id)), keep = (cur && cur !== 'unknown' && cur !== 'unavailable' ? cur.split(';') : []).filter((x) => { const q = x.split('|'); return q.length === 2 && parseInt(q[1], 10) > t0 && q[0] !== pr[2]; }); if (pr[2]) { keep.push(pr[2] + '|' + (t0 + m * 60)); this._call('input_text', 'set_value', {entity_id: 'input_text.guard_odblokuj_' + id, value: keep.join(';')}); } this._gdUn = {n: pr[1] || 'aplikację', m};} else if (v !== 'no') this._call('input_number', 'set_value', {entity_id: e, value: Math.min(600, cur + parseInt(v, 10))}); if (a === 'gdreq') { this._call('input_text', 'set_value', {entity_id: 'input_text.guard_prosba_' + id, value: ''}); this._call('input_text', 'set_value', {entity_id: 'input_text.guard_wiadomosc_' + id, value: Math.floor(Date.now() / 1000) + '|' + (v === 'no' ? 'Rodzic odrzucił Twoją prośbę o więcej czasu.' : v === 'unlock' ? 'Rodzic odblokował Twój telefon.' : (v === 'a15' || v === 'a30') ? 'Rodzic odblokował ' + ((this._gdUn || {}).n || 'aplikację') + ' na ' + ((this._gdUn || {}).m || 15) + ' min.' : 'Rodzic dodał Ci ' + v + ' min.')}); } this._pToast(a === 'gdreq' && v === 'no' ? 'Odmówiono' : v === 'unlock' ? 'Telefon odblokowany' : (v === 'a15' || v === 'a30') ? 'Aplikacja odblokowana' : 'Dodano czas'); return; }
    if (a === 'gdcfg') { const id = b.dataset.g; this._gdId = id; this._gcfg = {loading: true}; this._pSheet('gcfg');
      this._hass.callApi('GET', 'config/automation/config/aurora_guard_prosba_' + id).then((r) => { const t = ((r && r.triggers) || (r && r.trigger) || [])[0] || {}; this._gcfg = t.webhook_id ? {hook: t.webhook_id} : {err: 'Nie znaleziono identyfikatora w automatyzacji'}; }).catch(() => { this._gcfg = {err: 'Brak dostępu (tylko administrator)'}; }).then(() => { if (this._ovK === 'sheet' && this._shF === 'gcfg') this._pSheet('gcfg'); }); return; }
    if (a === 'gcopy') { const v = b.dataset.v; try { navigator.clipboard.writeText(v).then(() => this._pToast('Skopiowano'), () => this._pToast('Zaznacz i skopiuj ręcznie')); } catch (x) { this._pToast('Zaznacz i skopiuj ręcznie'); } return; }
    if (a === 'gdring') { this._call('input_button', 'press', {entity_id: 'input_button.guard_dzwon_' + b.dataset.g}); this._pToast('Alarm uruchomiony na telefonie (ponowne dotknięcie wycisza)'); return; }
    if (a === 'gdmsg') { this._gdId = b.dataset.g; this._pSheet('gmsg'); setTimeout(() => { const f = this.shadowRoot.getElementById('gmf'); if (!f) return; const ta = f.querySelector('#gmt'), mm = f.querySelector('#gmm'); f.querySelectorAll('[data-q]').forEach((x) => { x.onclick = () => { ta.value = x.dataset.q; ta.focus(); }; }); f.onsubmit = (ev) => { ev.preventDefault(); const t = ta.value.trim(); if (!t) { mm.textContent = 'Wpisz treść'; return; } this._call('input_text', 'set_value', {entity_id: 'input_text.guard_wiadomosc_' + this._gdId, value: Math.floor(Date.now() / 1000) + '|' + t}); this._pOv(null); this._pToast('Wysłano na telefon ✓'); }; }, 40); return; }
    if (a === 'gdlim') { this._gdId = b.dataset.g; this._pGdLoad(b.dataset.g, true); this._pSheet('glim'); return; }
    if (a === 'glimm' || a === 'glimx' || a === 'glimadd') { if (!this._pGdEdit()) { this._pToast('Limity zmieniają tylko wybrane konta'); return; } const id = b.dataset.g, ent = 'todo.guard_' + id;
      if (a === 'glimx') this._call('todo', 'remove_item', {entity_id: ent, item: [b.dataset.u]});
      else if (a === 'glimm') { const q = String(b.dataset.s).split('|'), mn = Math.max(5, Math.min(600, (parseInt(q[2], 10) || 0) + parseInt(b.dataset.d, 10))); this._call('todo', 'update_item', {entity_id: ent, item: b.dataset.u, rename: q[0] + '|' + (q[1] || '') + '|' + mn}); }
      else { const sel = this.shadowRoot.getElementById('gl_app'), mn = this.shadowRoot.getElementById('gl_min'); if (!sel || !sel.value) return; const o = sel.options[sel.selectedIndex]; this._call('todo', 'add_item', {entity_id: ent, item: sel.value + '|' + (o.dataset.n || sel.value) + '|' + mn.value}); }
      setTimeout(() => this._pGdLoad(id, true), 700); return; }
    if (a === 'gdtime') { this._call('input_datetime', 'set_datetime', {entity_id: b.dataset.e, time: b.dataset.v}); this._pToast('Zapisano – telefon zastosuje zmianę'); return; }
    if (a === 'gdschsave') { this._pSchSave(b.dataset.gi, b.dataset.k); return; }
    if (a === 'gdset') { const e = b.dataset.e, v = b.dataset.v; if (v === 'tg') this._call('input_boolean', 'toggle', {entity_id: e}); else this._call('input_number', 'set_value', {entity_id: e, value: parseFloat(v)}); this._pToast('Zapisano – telefon zastosuje zmianę'); return; }
    if (a === 'gdloc') { this._call('input_button', 'press', {entity_id: 'input_button.lokalizacja_telefon_' + b.dataset.g}); this._pToast('Poproszono telefon o pozycję…'); return; }
    if (a === 'gdmapf') { this._pGdMapFs(b.dataset.g || ''); return; }
    if (a === 'gdmapth') { const t = this._pGdMapTh() === 'dark' ? 'light' : 'dark'; try { localStorage.setItem('pulse_gdmap', t); } catch (e) { /* ignore */ } if (this._gdMapEl) this._gdMapEl.themeMode = t; this._pToast(t === 'dark' ? 'Ciemna mapa' : 'Jasna mapa'); return; }
    if (a === 'gdmapx') { const m = this.shadowRoot.getElementById('gdmfs'); if (m) m.remove(); this._gdMapEl = null; return; }
    if (a === 'gdmap') { this._gdMap = this._gdMap === b.dataset.g ? null : b.dataset.g; this._pVRender(true); return; }
    if (a === 'gdfull') { if (!this._pGdEdit()) { this._pToast('Blokadę zmieniają tylko wybrane konta'); return; } this._call('input_boolean', 'toggle', {entity_id: 'input_boolean.blokada_telefon_' + b.dataset.g + '_caly'}); return; }
    if (a === 'gdapps' || a === 'gdallow') { this._gdId = b.dataset.g; this._gdMode = a === 'gdallow' ? 'allow' : 'block'; this._pGdLoad(b.dataset.g, true, this._gdMode); this._pSheet('guardapps'); setTimeout(() => { const q = this.shadowRoot.getElementById('gdq'); if (q) q.oninput = () => { const v = q.value.toLowerCase(); this.shadowRoot.querySelectorAll('#sh [data-q]').forEach((r) => { r.style.display = r.dataset.q.indexOf(v) >= 0 ? '' : 'none'; }); }; }, 40); return; }
    if (a === 'gdapp') { if (!this._pGdEdit()) { this._pToast('Listę zmieniają tylko wybrane konta'); return; } const id = b.dataset.g, md = this._gdMode === 'allow' ? 'allow' : 'block', ent = 'todo.guard_' + id + (md === 'allow' ? '_dozwolone' : ''), it = (((this._pGd || {})[id + (md === 'allow' ? '_ok' : '')] || {}).items || []).find((i) => String(i.summary).split('|')[0].trim() === b.dataset.p);
      if (it) this._call('todo', 'remove_item', {entity_id: ent, item: [it.uid || it.summary]}); else this._call('todo', 'add_item', {entity_id: ent, item: b.dataset.p + '|' + b.dataset.n});
      setTimeout(() => this._pGdLoad(id, true, md), 700); return; }
    if (a === 'lktg') { if (!this._pTdEdit()) { this._pToast('Blokadę zmieniają tylko wybrane konta'); return; } const on = this._s(b.dataset.e) === 'on'; this._call('input_boolean', on ? 'turn_off' : 'turn_on', {entity_id: b.dataset.e}); this._pToast(on ? 'Odblokowano' : 'Zablokowano'); return; }
    if (a === 'lights') { if (this._ovK === 'sheet' && this._shF === 'lights') this._pOv(null); else this._pSheet('lights'); return; }
    if (a === 'tdtab') { this._tdSel = b.dataset.e; this._pVRender(true); return; }
    if (a === 'tded') { this._tdEm = !this._tdEm; this._pVRender(true); return; }
    if (a === 'tdok') { const m = /^todo\.zadania_(.+)$/.exec(b.dataset.e || ''); if (m) { const id = m[1], rw = parseFloat(this._s('input_number.guard_nagroda_' + id)) || 0, be = 'input_number.guard_bonus_' + id; if (rw > 0 && this._hass.states[be]) this._call('input_number', 'set_value', {entity_id: be, value: Math.min(600, (parseFloat(this._s(be)) || 0) + rw)}); if (this._hass.states['counter.guard_zadania_' + id]) this._call('counter', 'increment', {entity_id: 'counter.guard_zadania_' + id}); } }
    if (a === 'tdok' || a === 'tdno') { const c = this._tdC && this._tdC[b.dataset.e]; if (c) { const it = c.items.find((x) => x.uid === b.dataset.u); if (it) { it.description = ''; if (a === 'tdok') it.status = 'completed'; } this._pVRender(true); } this._call('todo', 'update_item', Object.assign({entity_id: b.dataset.e, item: b.dataset.u, description: ''}, a === 'tdok' ? {status: 'completed'} : {})); return; }
    if (a === 'tdt') { const c = this._tdC && this._tdC[b.dataset.e]; if (c) { const it = c.items.find((x) => x.uid === b.dataset.u); if (it) it.status = b.dataset.s; this._pVRender(true); } this._call('todo', 'update_item', {entity_id: b.dataset.e, item: b.dataset.u, status: b.dataset.s}); return; }
    if (a === 'tddel') { if (!this._pTdEdit()) return; this._call('todo', 'remove_item', {entity_id: b.dataset.e, item: b.dataset.u}); const c = this._tdC && this._tdC[b.dataset.e]; if (c) { c.items = c.items.filter((x) => x.uid !== b.dataset.u); this._pVRender(true); } return; }
    if (a === 'f1t') { this._pF1t = b.dataset.t; this._pVRender(true); return; }
    if (a === 'cmode') { this._pCmode = b.dataset.v; this._pVRender(true); return; }
    if (a === 'cmn') { const d = +b.dataset.d, n = new Date(), cm = this._pCm || (this._pCm = {y: n.getFullYear(), m: n.getMonth()}); if (!d) { this._pCm = {y: n.getFullYear(), m: n.getMonth()}; this._pCd = null; } else { const t = new Date(cm.y, cm.m + d, 1); this._pCm = {y: t.getFullYear(), m: t.getMonth()}; this._pCd = null; } this._pVRender(true); return; }
    if (a === 'cmd') { this._pCd = b.dataset.d; this._pVRender(true); return; }
    if (a === 'evdel') { const e = (this._pEvReg || [])[+b.dataset.i]; if (!e) return; this._pEvSel = e; this._pSheet('evdel'); return; }
    if (a === 'evdo') { this._pEvDo(b.dataset.m); return; }
    if (a === 'evnew') { this._pSheet('evform'); setTimeout(() => { const f = this.shadowRoot.getElementById('evf'); if (f) this._pEvBind(f); }, 30); return; }
    if (a === 'tvg') { try { localStorage.setItem('pulse_tvg', b.dataset.g); } catch (x) { /* ignore */ } this._pTvApply(); return; }
    if (a === 'lite') { try { localStorage.setItem('pastel_lite', this._liteU() ? '0' : '1'); localStorage.removeItem('pulse_lite'); } catch (x) { /* ignore */ } this._pTb(); this._pRender(); this._pVRender(true); return; }
    if (a === 'hdr') { try { localStorage.setItem('pulse_hdr', localStorage.getItem('pulse_hdr') === '1' ? '0' : '1'); } catch (x) { /* ignore */ } this._pHideHdr(); this._pVRender(true); return; }
    if (a === 'reload') { location.reload(); }
  }
  getCardSize() { return 12; }
}
class AuroraStudioCard extends AuroraPulseCard { setConfig(c) { super.setConfig(Object.assign({}, c || {}, {style: 'studio'})); } }
if (!customElements.get('aurora-studio-card')) customElements.define('aurora-studio-card', AuroraStudioCard);
const SAVER_CSS = `
/*<STUDIO>*/
.sv.so-sv { background: linear-gradient(160deg, #cfe2f3 0%, #e8eef6 50%, #f4ece3 100%) !important; color: #101d2b; font-family: Inter, Roboto, 'Segoe UI', sans-serif; }
.sv.so-sv.so-svd { background: linear-gradient(160deg, #0a1422 0%, #0d1520 55%, #18120d 100%) !important; color: #e6edf5; }
.sv.so-sv:not(.so-svd) .fxl { filter: none; opacity: 1; }
.sv.so-sv:not(.so-svd).c-sunny { background: linear-gradient(165deg, #7db7ec 0%, #b8d8f4 55%, #f6dcc0 100%) !important; }
.sv.so-sv:not(.so-svd).c-partlycloudy, .sv.so-sv:not(.so-svd).c-windy { background: linear-gradient(165deg, #86b0da 0%, #bfd3ea 55%, #e8ddd0 100%) !important; }
.sv.so-sv:not(.so-svd).c-cloudy { background: linear-gradient(165deg, #8e9db2 0%, #b7c2d0 55%, #d9dee5 100%) !important; }
.sv.so-sv:not(.so-svd).c-rain, .sv.so-sv:not(.so-svd).c-pouring { background: linear-gradient(165deg, #6b7e96 0%, #8fa1b6 55%, #b6c2cf 100%) !important; }
.sv.so-sv:not(.so-svd).c-snow { background: linear-gradient(165deg, #8298b3 0%, #a9bbcf 55%, #d2dce7 100%) !important; }
.sv.so-sv:not(.so-svd).c-fog { background: linear-gradient(165deg, #a7b1bd 0%, #c6ccd4 55%, #e2e5e9 100%) !important; }
.sv.so-sv:not(.so-svd).c-storm { background: linear-gradient(165deg, #5d6880 0%, #7e8aa0 55%, #a3acbc 100%) !important; }
.sv.so-sv:not(.so-svd) .fxl .cl { filter: blur(7px) brightness(1.08); }
.sv.so-sv:not(.so-svd) .ssv, .sv.so-sv:not(.so-svd) .ssv .tm, .sv.so-sv:not(.so-svd) .ssv .dt { color: #101d2b !important; -webkit-text-fill-color: #101d2b; } .sv.so-sv.so-svd .ssv, .sv.so-sv.so-svd .ssv .tm { color: #e6edf5 !important; -webkit-text-fill-color: #e6edf5; }
.sv.so-sv:not(.so-svd) .ssv-clk .tm { text-shadow: 0 2px 30px rgba(255,255,255,.6); }
.ssv { position: absolute; inset: 0; z-index: 3; display: flex; flex-direction: column; justify-content: center; gap: 4vh; padding: 6vh 7vw; }
.ssv-hello { font-size: min(3.4vw, 32px); font-weight: 500; opacity: .8; text-align: center; margin-bottom: .5vh; }
.ssv-top { display: flex; align-items: center; justify-content: space-between; gap: 4vw; }
.ssv-clk { display: flex; flex-direction: column; align-items: center; text-align: center; } .ssv-clk .tm { font-size: min(22vw, 220px); font-weight: 200; line-height: .95; letter-spacing: -.04em; font-variant-numeric: tabular-nums; color: inherit; background: none; -webkit-text-fill-color: currentColor; animation: none; }
.ssv-clk .dt { font-size: min(3.8vw, 36px); font-weight: 400; opacity: .85; margin-top: 1.2vh; text-align: center; text-transform: capitalize; letter-spacing: 0; display: block; } .ssv-clk .dt::before, .ssv-clk .dt::after { display: none; }
.ssv-wx { display: flex; align-items: center; gap: 22px; padding: 26px 34px; border-radius: 34px; background: rgba(255,255,255,.72); box-shadow: 0 20px 50px rgba(16,29,43,.12); -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px); }
.so-svd .ssv-wx { background: rgba(20,29,40,.72); box-shadow: 0 20px 50px rgba(0,0,0,.35); }
.ssv-wx ha-icon { --mdc-icon-size: min(9vw, 92px); width: min(9vw, 92px); height: min(9vw, 92px); color: #f3a64b; animation: ssvf 6s ease-in-out infinite; } .ssv-wx span { display: flex; flex-direction: column; } .ssv-wx b { font-size: min(8vw, 76px); font-weight: 300; line-height: 1; } .ssv-wx small { font-size: min(2vw, 17px); opacity: .7; margin-top: 6px; }
@keyframes ssvf { 0%, 100% { transform: translateY(0) rotate(0); } 50% { transform: translateY(-5px) rotate(-5deg); } }
.ssv-al { display: flex; justify-content: center; align-items: flex-start; overflow: hidden; flex: none; height: auto; } .ssv-alt { display: flex; gap: 14px; justify-content: center; align-items: flex-start; flex-wrap: nowrap; flex: none; height: auto; } .ssv-alt > .ssv-n { align-self: flex-start; height: auto; } .ssv-alt > .ssv-n { flex: none; width: min(340px, 80vw); box-sizing: border-box; } .ssv-alt > .ssv-n.big { width: min(560px, 86vw); }
.ssv-al.mq { justify-content: flex-start; -webkit-mask-image: linear-gradient(90deg, transparent, #000 5%, #000 95%, transparent); mask-image: linear-gradient(90deg, transparent, #000 5%, #000 95%, transparent); } .ssv-al.mq .ssv-alt { justify-content: flex-start; animation: ssvmq var(--mqd, 24s) linear infinite; } @keyframes ssvmq { to { transform: translateX(calc(-50% - 7px)); } }
.ssv-n { display: flex; align-items: center; gap: 14px; padding: 16px 18px; border-radius: 24px; background: rgba(255,255,255,.78); box-shadow: 0 12px 30px rgba(16,29,43,.1), inset 4px 0 0 #f6a56f; -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px); }
.so-svd .ssv-n { background: rgba(20,29,40,.78); box-shadow: 0 12px 30px rgba(0,0,0,.3), inset 4px 0 0 #f0a06a; } .ssv-n.s2 { box-shadow: 0 12px 30px rgba(16,29,43,.1), inset 4px 0 0 #ff5d73; }
.ssv-n > span:last-child { display: flex; flex-direction: column; min-width: 0; } .ssv-n b { font-size: 17px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } .ssv-n small { font-size: 13px; opacity: .7; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ssv-ni { width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; flex: none; background: #fbe2cf; color: #c96a20; } .so-svd .ssv-ni { background: #4a3326; color: #f0a06a; } .ssv-n.s2 .ssv-ni { background: #ffd6dc; color: #d92f48; }
.ssv-n.big { grid-column: 1 / -1; padding: 22px 26px; } .ssv-n.big b { font-size: 28px; letter-spacing: .1em; } .ssv-more { align-self: center; font-size: 14px; opacity: .65; }
/*</STUDIO>*/
.pvw { position: absolute; inset: 0; z-index: 3; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0; padding: 20px 4vw; transition: transform 60s linear; color: #eaf2ff; font-family: Roboto, 'Segoe UI', sans-serif; }
.pvw .hello { font-size: min(2.2vw, 16px); letter-spacing: .32em; text-transform: uppercase; opacity: .65; }
.pvw .tm { font-size: min(25vw, 238px); font-weight: 200; line-height: 1; letter-spacing: -.035em; margin-top: 4px; background: linear-gradient(100deg, #fff 20%, var(--a) 45%, var(--b) 55%, #fff 80%); background-size: 220% 100%; -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; animation: pvshine 11s linear infinite; text-shadow: none; }
@keyframes pvshine { to { background-position: -220% 0; } }
.pvw .dt { display: flex; align-items: center; gap: 16px; margin-top: 8px; font-size: min(3.4vw, 26px); letter-spacing: .14em; text-transform: uppercase; opacity: .85; font-weight: 300; }
.pvw .dt::before, .pvw .dt::after { content: ''; width: min(10vw, 90px); height: 1px; background: linear-gradient(90deg, transparent, rgba(255,255,255,.5)); } .pvw .dt::after { transform: scaleX(-1); }
.pvw .tl { display: flex; gap: 16px; margin-top: min(5vh, 44px); }
.pvw .t { display: flex; align-items: center; gap: 14px; padding: 14px 26px 14px 16px; border-radius: 30px; background: linear-gradient(145deg, rgba(40,52,84,.72), rgba(14,20,38,.82)); border: 1px solid rgba(255,255,255,.14); box-shadow: 0 6px 24px rgba(0,0,0,.35), inset 0 1px 0 rgba(255,255,255,.1); }
.pvw .t .ic { flex: none; width: 58px; height: 58px; border-radius: 50%; display: grid; place-items: center; background: radial-gradient(circle at 35% 30%, color-mix(in srgb, var(--tc) 36%, #0b1226), #070c18 76%); border: 1.5px solid color-mix(in srgb, var(--tc) 80%, transparent); box-shadow: 0 0 20px color-mix(in srgb, var(--tc) 50%, transparent); color: var(--tc); } .pvw .t .ic ha-icon { --mdc-icon-size: 32px; filter: drop-shadow(0 0 6px var(--tc)); }
.pvw .t b { display: block; font-size: min(5.6vw, 44px); font-weight: 300; line-height: 1.05; white-space: nowrap; } .pvw .t b em { font-style: normal; font-size: .5em; opacity: .65; margin-left: 2px; } .pvw .t small { display: block; font-size: min(2vw, 14px); letter-spacing: .14em; text-transform: uppercase; opacity: .6; margin-top: 3px; }
.pvw .t.d b { font-size: min(3.6vw, 28px); font-weight: 400; max-width: 20ch; white-space: normal; }
.pvw .al { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; margin-top: min(4vh, 34px); max-width: 92%; }
.pvw .al .alt { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; }
.pvw .al.mq { flex-wrap: nowrap; overflow: hidden; width: 92%; -webkit-mask-image: linear-gradient(90deg, transparent, #000 5%, #000 95%, transparent); mask-image: linear-gradient(90deg, transparent, #000 5%, #000 95%, transparent); }
.pvw .al.mq .alt { flex: none; flex-wrap: nowrap; justify-content: flex-start; width: max-content; padding-right: 12px; animation: almq var(--mqd, 30s) linear infinite; } @keyframes almq { to { transform: translateX(-50%); } }
.pvw .a { display: flex; align-items: center; gap: 12px; padding: 9px 20px 9px 9px; border-radius: 99px; background: linear-gradient(145deg, rgba(40,52,84,.72), rgba(14,20,38,.82)); border: 1px solid color-mix(in srgb, var(--tc) 65%, transparent); box-shadow: 0 0 22px color-mix(in srgb, var(--tc) 28%, transparent); }
.pvw .a .ic { width: 42px; height: 42px; border-radius: 50%; display: grid; place-items: center; background: radial-gradient(circle at 35% 30%, color-mix(in srgb, var(--tc) 36%, #0b1226), #070c18 76%); border: 1.5px solid var(--tc); color: var(--tc); box-shadow: 0 0 14px color-mix(in srgb, var(--tc) 55%, transparent); } .pvw .a .ic ha-icon { --mdc-icon-size: 24px; }
.pvw .a b { display: block; font-size: min(2.8vw, 20px); font-weight: 600; } .pvw .a small { display: block; font-size: min(1.9vw, 13px); opacity: .7; margin-top: 1px; }
.pvw .a.s2 { animation: pvhot 2s ease-in-out infinite; } @keyframes pvhot { 50% { box-shadow: 0 0 34px color-mix(in srgb, var(--tc) 55%, transparent); } }
.pvw .a.big { padding: 14px 34px 14px 14px; } .pvw .a.big .ic { width: 62px; height: 62px; } .pvw .a.big b { font-size: min(4vw, 30px); letter-spacing: .1em; }
.sv.nofx .pvw .tm { animation: none; }
/* motyw standardowy: kafelki wygaszacza w stylu kafelkow ekranu glownego (Kafelki / Pulse) */
.sv:not(.tv) .pvw .t { background: linear-gradient(160deg, rgba(12,20,44,.46), rgba(12,20,44,.3)); border: 1px solid rgba(255,255,255,.12); border-radius: 22px; box-shadow: 0 14px 34px rgba(0,0,0,.28); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); }
.sv:not(.tv) .pvw .a { background: linear-gradient(160deg, color-mix(in srgb, var(--tc) 18%, rgba(12,20,44,.46)), rgba(12,20,44,.32)); border: 1px solid color-mix(in srgb, var(--tc) 50%, transparent); border-radius: 16px; box-shadow: none !important; -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); }
.sv:not(.tv) .pvw .t .ic, .sv:not(.tv) .pvw .a .ic { background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.14); box-shadow: none; }
.sv:not(.tv) .pvw .a.s2 { animation: none; }
.pvw .t b, .pvw .a b, .pvw .dt, .pvw .t b em { color: #f4f8ff !important; opacity: 1; } .pvw .t b em { opacity: .65; } .pvw .t small, .pvw .a small { color: #c9d6ee !important; }

/* wygaszacz zgodny z motywem Pulse: zmienia sie zegar i kafelki (temperatura/pogoda/wilgotnosc, powiadomienia, alarm); efekty pogody wspolne */
.sv.tv .pvw .tm { animation: none; background: linear-gradient(180deg, #fff 12%, var(--a) 100%); -webkit-background-clip: text; background-clip: text; filter: drop-shadow(0 0 22px color-mix(in srgb, var(--a) 45%, transparent)); }
.sv.tv .pvw .t, .sv.tv .pvw .a { background: linear-gradient(135deg, color-mix(in srgb, var(--a) 24%, rgba(8,12,24,.7)), rgba(8,12,24,.8) 72%); border: 1px solid color-mix(in srgb, var(--a) 48%, transparent); box-shadow: 0 0 18px color-mix(in srgb, var(--a) 20%, transparent); }
.sv.tv .pvw .a { border-color: color-mix(in srgb, var(--tc) 70%, transparent); box-shadow: 0 0 22px color-mix(in srgb, var(--tc) 30%, transparent); }
.sv.tv .pvw .hello, .sv.tv .pvw .dt { color: var(--a) !important; }
.sv.th-xmas .pvw .tm { background: linear-gradient(180deg, #fff3c4 10%, #ffd166 100%); -webkit-background-clip: text; background-clip: text; filter: drop-shadow(0 0 22px rgba(255,107,122,.55)); }
.sv.th-xmas .pvw .t, .sv.th-xmas .pvw .a { border-color: rgba(255,107,122,.6); background: linear-gradient(135deg, rgba(255,77,94,.22), rgba(10,40,26,.8) 72%); }
.sv.th-matrix .pvw, .sv.th-matrix .pvw * { font-family: 'Courier New', Consolas, 'Liberation Mono', monospace !important; }
.sv.th-matrix .pvw .tm { background: none; -webkit-text-fill-color: #00ff6a; color: #00ff6a; font-weight: 300; text-shadow: 0 0 22px #00ff6a, 0 0 3px #b6ffcf; filter: none; }
.sv.th-matrix .pvw .t, .sv.th-matrix .pvw .a { border-radius: 12px; background: linear-gradient(135deg, rgba(0,255,106,.14), rgba(0,14,6,.86) 70%); border-color: rgba(0,255,106,.45); }
.sv.th-matrix .pvw .hello::after { content: '_'; animation: pvcur 1s steps(1) infinite; } @keyframes pvcur { 50% { opacity: 0; } }
.sv.th-jarvis .pvw .tm { background: none; -webkit-text-fill-color: #00e5ff; color: #00e5ff; font-family: 'DSEG7 Classic', 'Courier New', monospace; font-weight: 400; letter-spacing: .03em; text-shadow: 0 0 26px #00e5ff, 0 0 4px #bff7ff; filter: none; font-size: min(17vw, 164px); margin: 14px 0 6px; }
.sv.th-jarvis .pvw .t, .sv.th-jarvis .pvw .a { border-radius: 6px; background: linear-gradient(135deg, rgba(0,229,255,.16), rgba(2,14,26,.88) 62%); border-color: rgba(0,229,255,.5); }
.sv.th-jarvis .pvw .hello, .sv.th-jarvis .pvw .dt { letter-spacing: .3em; }
.sv.th-vice .pvw .tm { background: linear-gradient(180deg, #ffe27a 10%, #ff4f6d 55%, #ff2e93 95%); -webkit-background-clip: text; background-clip: text; font-family: 'Arial Black', 'Helvetica Neue', Impact, sans-serif; font-style: italic; font-weight: 900; filter: drop-shadow(0 0 22px rgba(255,61,154,.75)); }
.sv.th-vice .pvw .t, .sv.th-vice .pvw .a { background: linear-gradient(135deg, rgba(255,61,154,.32), rgba(24,6,48,.82) 70%); border-color: rgba(255,140,200,.6); }
.sv.th-vice .pvw .hello, .sv.th-vice .pvw .dt { font-style: italic; font-weight: 800; color: #ffe27a !important; }
.sv.th-aurora .pvw .tm, .sv.th-deep .pvw .tm, .sv.th-space .pvw .tm { font-weight: 100; }
.sv.th-winter .pvw .t, .sv.th-winter .pvw .a { border-color: rgba(220,240,255,.55); }
/* wygaszacz: motyw zmienia tylko kafelki (pogodowe tlo i animacje zostaja) */
.sv.tv.th-glass .pvw .t, .sv.tv.th-glass .pvw .a { background: linear-gradient(135deg, rgba(88,110,168,.4), rgba(8,14,34,.62)); border: 1px solid rgba(255,255,255,.24); border-radius: 28px; -webkit-backdrop-filter: blur(22px) saturate(1.6); backdrop-filter: blur(22px) saturate(1.6); box-shadow: 0 10px 32px rgba(4,10,44,.3), inset 0 1px 0 rgba(255,255,255,.6); }
.sv.tv.th-glass .pvw .t b, .sv.tv.th-glass .pvw .t small, .sv.tv.th-glass .pvw .a b, .sv.tv.th-glass .pvw .a small { color: #fff !important; }
.sv.tv.th-summer .pvw .t, .sv.tv.th-summer .pvw .a { background: linear-gradient(135deg, rgba(10,40,70,.62), rgba(10,60,95,.50)); border-color: rgba(253,224,71,.55); }
.sv.tv.th-autumn .pvw .t, .sv.tv.th-autumn .pvw .a { background: linear-gradient(135deg, rgba(120,50,15,.55), rgba(26,14,7,.82) 72%); border-color: rgba(251,146,60,.55); }
.sv.tv.th-spring .pvw .t, .sv.tv.th-spring .pvw .a { background: linear-gradient(135deg, rgba(249,168,212,.22), rgba(11,31,26,.78) 72%); border-color: rgba(249,168,212,.55); }
.sv.tv.th-holo .pvw .t, .sv.tv.th-holo .pvw .a { background: linear-gradient(145deg, rgba(46,48,60,.70), rgba(22,23,31,.80)); border: 1px solid rgba(255,255,255,.09); border-radius: 22px; box-shadow: 0 10px 30px rgba(0,0,0,.38); }
.sv.tv.th-ribbon .pvw .t, .sv.tv.th-ribbon .pvw .a { background: linear-gradient(160deg, rgba(36,28,18,.9), rgba(12,10,8,.94)); border-color: rgba(240,179,90,.5); }
.sv.tv.th-tech3d .pvw .t, .sv.tv.th-tech3d .pvw .a { background: linear-gradient(165deg, rgba(22,40,52,.80), rgba(7,14,20,.88)); border: 1px solid rgba(0,229,255,.26); border-left: 3px solid var(--tc, #00e5ff); border-radius: 18px; box-shadow: none; }
${MD_VARS_CSS}
/* Material You: caly wygaszacz w stylu Material (plaskie ksztalty, tonalne kolory, animacje pogody jako proste figury) */
.sv.tv.th-material { color: var(--md-on); background: linear-gradient(180deg, #2f80d8, #8cc4f2) !important; }   /* niebo wg pogody i pory dnia (plaskie, bez poswiat) */
.sv.tv.th-material.c-partlycloudy, .sv.tv.th-material.c-windy { background: linear-gradient(180deg, #3f86d0, #9cc3e6) !important; }
.sv.tv.th-material.c-cloudy { background: linear-gradient(180deg, #6f8199, #a9b6c6) !important; }
.sv.tv.th-material.c-rain { background: linear-gradient(180deg, #4b5b73, #7a8aa3) !important; }
.sv.tv.th-material.c-storm { background: linear-gradient(180deg, #3a3f58, #61668a) !important; }
.sv.tv.th-material.c-snow { background: linear-gradient(180deg, #8fa6c2, #cfdbea) !important; }
.sv.tv.th-material.c-fog { background: linear-gradient(180deg, #8d98a8, #bcc4cf) !important; }
.sv.tv.th-material.n { background: linear-gradient(180deg, #0b1636, #1b2a5a) !important; }
.sv.tv.th-material.n.c-cloudy, .sv.tv.th-material.n.c-partlycloudy, .sv.tv.th-material.n.c-fog, .sv.tv.th-material.n.c-windy { background: linear-gradient(180deg, #161c2f, #2a3350) !important; }
.sv.tv.th-material.n.c-rain, .sv.tv.th-material.n.c-snow { background: linear-gradient(180deg, #121a2e, #26324f) !important; }
.sv.tv.th-material.n.c-storm { background: linear-gradient(180deg, #141226, #2a2848) !important; }
.sv.tv.th-material .pvw, .sv.tv.th-material .pvw * { font-family: 'Google Sans', 'Product Sans', Roboto, 'Segoe UI', sans-serif; }
.sv.tv.th-material .pvw .tm { background: none; -webkit-text-fill-color: var(--md-on); color: var(--md-on); font-weight: 300; letter-spacing: -.03em; filter: none; animation: none; }
.sv.tv.th-material .pvw .hello { text-transform: none; letter-spacing: .02em; font-size: min(3vw, 22px); color: #fff !important; opacity: .92; }
.sv.tv.th-material .pvw .dt { text-transform: none; letter-spacing: .02em; color: #fff !important; opacity: .92; } .sv.tv.th-material .pvw .dt::before, .sv.tv.th-material .pvw .dt::after { display: none; }
.sv.tv.th-material .sun { background: #ffd54a !important; box-shadow: 0 0 0 5vh rgba(255,213,74,.30), 0 0 0 11vh rgba(255,213,74,.14) !important; width: 24vh !important; height: 24vh !important; right: 12vw !important; top: 12vh !important; animation: mdsun 9s ease-in-out infinite !important; }
@keyframes mdsun { 50% { transform: scale(1.08); } }
.sv.tv.th-material .cl { filter: none !important; }
.sv.tv.th-material .moon { color: #fff3c4 !important; filter: none !important; } .sv.tv.th-material .moon svg { fill: #fff3c4 !important; }
.sv.tv.th-material .st { background: #e8eaf6 !important; box-shadow: none !important; width: .8vh !important; height: .8vh !important; }
.sv.tv.th-material .cl { width: 36vw !important; height: 11vh !important; border-radius: 99px !important; background: #f4f8ff !important; }
.sv.tv.th-material .cl::before { content: '' !important; position: absolute !important; left: 18% !important; bottom: 40% !important; width: 9vh !important; height: 9vh !important; border-radius: 50% !important; background: #f4f8ff !important; }
.sv.tv.th-material .cl::after { content: '' !important; position: absolute !important; left: 44% !important; bottom: 40% !important; width: 13vh !important; height: 13vh !important; border-radius: 50% !important; background: #f4f8ff !important; }
.sv.tv.th-material.dk .cl, .sv.tv.th-material.dk .cl::before, .sv.tv.th-material.dk .cl::after { background: #8e9aab !important; }
.sv.tv.th-material.n .cl, .sv.tv.th-material.n .cl::before, .sv.tv.th-material.n .cl::after { background: #3a4666 !important; } .sv.tv.th-material.n.dk .cl, .sv.tv.th-material.n.dk .cl::before, .sv.tv.th-material.n.dk .cl::after { background: #2a3350 !important; }
.sv.tv.th-material .dr { width: .55vh !important; height: 4.5vh !important; border-radius: 99px !important; background: #d6e9ff !important; } .sv.tv.th-material.n .dr { background: #7fb0ff !important; }
.sv.tv.th-material .sn { background: #ffffff !important; box-shadow: none !important; width: 1.3vh !important; height: 1.3vh !important; }
.sv.tv.th-material .fg { background: rgba(200,210,225,.30) !important; height: 9vh !important; border-radius: 99px !important; }
.sv.tv.th-material .fl { background: rgba(255,244,200,.38) !important; }
.sv.th-material .pvw .t, .sv.th-material .pvw .a { background: var(--md-ch); border: 0; border-radius: 28px; box-shadow: none; }
.sv.th-material .pvw .a { background: var(--md-pc); border-radius: 99px; } .sv.th-material .pvw .a b { color: var(--md-onpc) !important; } .sv.th-material .pvw .a small { color: var(--md-onpc) !important; opacity: .8; }
.sv.th-material .pvw .t .ic, .sv.th-material .pvw .a .ic { background: var(--md-sc); border: 0; box-shadow: none; color: var(--md-onsc); }
.sv.th-material .pvw .t b, .sv.th-material .pvw .dt, .sv.th-material .pvw .t b em { color: var(--md-on) !important; } .sv.th-material .pvw .t small { color: var(--md-onv) !important; text-transform: none; letter-spacing: .02em; opacity: 1; }
.sv.th-material .pvw .a.s2 { animation: none; }
.sv.th-material .pvw .t .ic ha-icon, .sv.th-material .pvw .a .ic ha-icon { color: var(--md-onsc) !important; }
.sv.th-material .pvw .a .ic ha-icon { color: var(--md-onpc) !important; }
`;
/* Aurora 4: uklad (system_data aurora_layout:<dashboard>) i rodzaj urzadzenia - wspolne dla karty i wygaszacza */
function auroraLyKey() { return 'aurora_layout:' + ((location.pathname.split('/')[1]) || 'default'); }
function auroraDev() { let q = ''; try { q = new URLSearchParams(location.search).get('device') || ''; } catch (e) { /* ignore */ } if (['tablet', 'desktop', 'phone'].indexOf(q) >= 0) return q; const w = window.innerWidth; if (w < 900) return 'phone'; return window.matchMedia && window.matchMedia('(pointer: fine)').matches && w >= 1100 ? 'desktop' : 'tablet'; }
function auroraLySub(card, cb) {
  const c = card._hass && card._hass.connection; if (card._lySub || !c || !c.subscribeMessage) return; card._lySub = 1;
  try { c.subscribeMessage((m) => { const v = m && m.value && typeof m.value === 'object' ? m.value : null; if (JSON.stringify(v) === JSON.stringify(card._lyOv || null)) return; card._lyOv = v; cb(); }, {type: 'frontend/subscribe_system_data', key: auroraLyKey()}).then((u) => { card._lyUn = u; }).catch(() => { card._lySub = 0; }); } catch (e) { card._lySub = 0; }
}
const SV_ED_CSS = `
.sved * { pointer-events: none !important; } .sved .edf, .sved .edf *, #edbar, #edbar * { pointer-events: auto !important; }
.pvw.svfree { display: grid; grid-template-columns: repeat(var(--vc, 24), minmax(0, 1fr)); grid-template-rows: repeat(var(--vr, 15), minmax(0, 1fr)); gap: 10px; padding: 3vh 3vw; align-items: stretch; justify-items: stretch; }
.pvw.svfree.gd2 { gap: 0; } .edf.vgrid { pointer-events: none !important; z-index: 40 !important; background-image: linear-gradient(to right, rgba(20,120,150,.32) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,120,150,.32) 1px, transparent 1px) !important; } .svfree.gd2 > * { margin: 5px !important; }
.svfree > .svb { min-width: 0; min-height: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; overflow: hidden; }
.svfree > .svb > .tl, .svfree > .svb > .al { margin-top: 0; } .svfree > .svb[data-sb="alarms"] { contain: paint; justify-content: center; } .svfree > .svb[data-sb="alarms"] .al { max-width: 100%; } .svfree > .svb .al.mq { width: 100%; } .svfree > .svb .dt { margin-top: 4px; }
.svfree > .svb.ph::before { content: attr(data-ph); font-size: 14px; letter-spacing: .14em; text-transform: uppercase; opacity: .45; border: 1px dashed rgba(255,255,255,.3); border-radius: 18px; padding: 16px 22px; }
.sv.sed .pvw { transform: none !important; transition: none !important; }
.edf { position: relative; z-index: 50; border: 2px solid rgba(103,232,249,.75); border-radius: 20px; background: rgba(8,14,28,.32); touch-action: none; cursor: grab; display: flex; align-items: flex-start; justify-content: space-between; padding: 10px; font-family: Roboto, 'Segoe UI', sans-serif; }
.edf.drag { cursor: grabbing; border-color: #ffc24b; }
.edn { font-weight: 700; font-size: 14px; background: rgba(8,14,28,.82); padding: 6px 10px; border-radius: 10px; color: #eaf2ff; } .edn small { margin-left: 8px; opacity: .6; font-weight: 500; }
.edx { width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center; background: rgba(8,14,28,.82); color: #eaf2ff; border: 0; cursor: pointer; --mdc-icon-size: 18px; }
.edz { position: absolute; right: 4px; bottom: 4px; width: 26px; height: 26px; cursor: nwse-resize; border-right: 4px solid #67e8f9; border-bottom: 4px solid #67e8f9; border-radius: 0 0 14px 0; }
#edbar { position: fixed; left: 50%; bottom: 14px; transform: translateX(-50%); z-index: 2147483000; display: flex; flex-wrap: wrap; align-items: center; gap: 10px 16px; max-width: calc(100% - 24px); padding: 10px 14px; border-radius: 22px; background: linear-gradient(160deg, rgba(20,28,48,.96), rgba(10,14,28,.97)); border: 1px solid rgba(255,255,255,.14); box-shadow: 0 16px 40px rgba(0,0,0,.5); color: #eaf2ff; font-family: Roboto, 'Segoe UI', sans-serif; }
#edbar .edt { display: flex; align-items: center; gap: 8px; } #edbar .edt small { opacity: .6; font-size: 12px; } #edbar .edh, #edbar .edb { display: flex; flex-wrap: wrap; gap: 6px; }
#edbar button { display: inline-flex; align-items: center; gap: 6px; padding: 8px 12px; border-radius: 12px; background: rgba(255,255,255,.07); border: 1px solid rgba(255,255,255,.1); color: inherit; font: inherit; font-size: 13px; cursor: pointer; --mdc-icon-size: 18px; }
#edbar button:disabled { opacity: .35; } #edbar button.pri { background: #67e8f9; color: #07131f; font-weight: 700; border: 0; } #edbar .edh button { border-style: dashed; }
#svtoast { position: fixed; left: 50%; top: 18px; transform: translateX(-50%); z-index: 2147483001; padding: 10px 16px; border-radius: 14px; background: rgba(14,20,38,.95); color: #eaf2ff; font: 14px Roboto, sans-serif; opacity: 0; transition: opacity .3s; pointer-events: none; } #svtoast.on { opacity: 1; }
`;
class AuroraPulseSaver extends AuroraSaverBase {
  _pHs() { let k = ''; try { k = localStorage.getItem('hud_scheme') || ''; } catch (e) { k = ''; } k = k || (this._config && this._config.scheme) || ''; return HUD_SCH.find((x) => x.id === k) || hudSch(); }
  setConfig(cfg) {
    const HOME = '/' + location.pathname.split('/')[1] + '/home', go = () => { try { history.replaceState(null, '', HOME); window.dispatchEvent(new CustomEvent('location-changed', {detail: {replace: true}})); } catch (e) { /* ignore */ } };
    this._config = Object.assign({aurora: true}, cfg || {}); this._wasAur = true;
    this.shadowRoot.innerHTML = `<div id="sty">${this._svStyles()}<style>${SAVER_CSS}${SV_ED_CSS}</style></div><div class="sv" id="sv"></div><div id="svtoast"></div>`;
    this._built = true; this._sg = '';
    if (Math.min(window.innerWidth, window.innerHeight) < 500) { this._phone = true; this.shadowRoot.getElementById('sv').style.display = 'none'; setTimeout(go, 0); return; }
    this.shadowRoot.getElementById('sv').addEventListener('pointerdown', () => { if (!this._sed) go(); });   /* dotkniecie = powrot do Pulse (nie w trybie edycji ukladu) */
    if (!this._tk) this._tk = setInterval(() => { this._svClock(); this._svDrift(); this._svMq(); }, 5000); try { if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => this._svMq()); } catch (e) { /* ignore */ } window.addEventListener('resize', () => this._svMq());
    this._svVis = () => { const on = /\/wygaszacz\/?$/.test(location.pathname); const sv = this.shadowRoot.getElementById('sv'); if (sv) sv.style.display = on ? '' : 'none'; return on; };
    window.addEventListener('location-changed', this._svVis); window.addEventListener('popstate', this._svVis); this._svVis();
  }
  /* ===== Aurora 4: uklad wygaszacza (zapis saver: {tablet, desktop}); siatka 24 kolumn x wiersze dopasowane do ekranu ===== */
  _svLay() { if (this._sed) return {cols: this._sed.cols, rows: this._sed.rows, blocks: this._sed.blocks, hide: this._sed.hide, g: 2}; const S = this._lyOv && this._lyOv.saver; if (!S) return null; const d = auroraDev(); return (d === 'desktop' && S.desktop) || S.tablet || null; }
  _svFit() {   /* zawartosc bloku skaluje sie do jego pola (zegar w malym polu itd.) */
    this.shadowRoot.querySelectorAll('.svfree > .svb:not([data-sb="alarms"])').forEach((el) => { const fits = () => el.scrollHeight <= el.clientHeight + 2 && el.scrollWidth <= el.clientWidth + 2; el.style.zoom = '1'; if (fits()) return; let lo = .2, hi = 1; for (let i = 0; i < 7; i++) { const m = (lo + hi) / 2; el.style.zoom = String(m); if (fits()) lo = m; else hi = m; } el.style.zoom = String(Math.floor(lo * 100) / 100); });
  }
  _svToast(t) { const e = this.shadowRoot.getElementById('svtoast'); if (!e) return; e.textContent = t; e.classList.add('on'); clearTimeout(this._svTT); this._svTT = setTimeout(() => e.classList.remove('on'), 2400); }
  _svEdOpen() {
    if (!this._hass || !(this._hass.user || {}).is_admin) { this._svToast('Układ może zmieniać tylko administrator'); return; }
    const sv = this.shadowRoot.getElementById('sv'); if (!sv) return; const dev = auroraDev() === 'desktop' ? 'desktop' : 'tablet', W = sv.clientWidth || window.innerWidth, H = sv.clientHeight || window.innerHeight, R = Math.max(32, Math.min(128, Math.round(96 * H / Math.max(W, 1))));   /* gesta siatka: 96 kolumn, kwadratowe kratki */
    const S = this._lyOv && this._lyOv.saver, cur = S && ((dev === 'desktop' && S.desktop) || S.tablet), bl = {};
    if (cur && cur.blocks) { const kx = 96 / (cur.cols || 24), ky = R / (cur.rows || R); Object.keys(cur.blocks).forEach((id) => { const b = cur.blocks[id]; bl[id] = {x: Math.round(b.x * kx), y: Math.round(b.y * ky), w: Math.max(1, Math.round(b.w * kx)), h: Math.max(1, Math.round(b.h * ky))}; }); }
    else {   /* pomiar obecnego wygladu -> siatka */
      const br = sv.getBoundingClientRect(), cp = br.width / 96, rp = br.height / R, pv = sv.querySelector('.pvw'), tiles = pv ? pv.querySelectorAll('.tl > .t') : [];
      const meas = (id, els) => { const R2 = els.filter(Boolean).map((e) => e.getBoundingClientRect()).filter((r) => r.width); if (!R2.length) return; const l = Math.min(...R2.map((r) => r.left)), t = Math.min(...R2.map((r) => r.top)), r = Math.max(...R2.map((r) => r.right)), b = Math.max(...R2.map((r) => r.bottom)); const x = Math.max(0, Math.min(95, Math.floor((l - br.left) / cp))), y = Math.max(0, Math.min(R - 1, Math.floor((t - br.top) / rp))); bl[id] = {x, y, w: Math.max(1, Math.min(96 - x, Math.ceil((r - br.left) / cp) - x)), h: Math.max(1, Math.min(R - y, Math.ceil((b - br.top) / rp) - y))}; };   /* krawedzie na zewnatrz - element nie mniejszy niz oryginal */
      if (pv) { meas('hello', [pv.querySelector('.hello')]); meas('clock', [pv.querySelector('.tm'), pv.querySelector('.dt')]); meas('temp', [tiles[0]]); meas('weather', [tiles[1]]); meas('hum', [tiles[2]]); meas('alarms', [pv.querySelector('.al')]); }
      const k2 = R / 15, dflt = {hello: [6, 1, 12, 1], clock: [3, 2, 18, 5], temp: [2, 8, 6, 2], weather: [9, 8, 6, 2], hum: [16, 8, 6, 2], alarms: [2, 12, 20, 2]};
      Object.keys(dflt).forEach((id) => { if (!bl[id]) { const d = dflt[id], h = Math.max(1, Math.round(d[3] * k2)); bl[id] = {x: d[0] * 4, y: Math.min(Math.round(d[1] * k2), R - h), w: d[2] * 4, h}; } });
      /* zaokraglenie na zewnatrz daje nakladanie o 1 kratke: skracamy blok od strony sasiada (po rowno w poziomie lub w pionie), dopiero potem przesuwamy w dol */
      const ids = Object.keys(bl).sort((i, j) => bl[i].y - bl[j].y || bl[i].x - bl[j].x), put = [], ov = (b, o) => b.x < o.x + o.w && o.x < b.x + b.w && b.y < o.y + o.h && o.y < b.y + b.h;
      ids.forEach((id) => { const b = bl[id]; put.forEach((o) => { if (!ov(b, o)) return; const dx = o.x + o.w - b.x, dy = o.y + o.h - b.y; if (b.x > o.x && dx > 0 && dx < b.w && (dy >= b.h || dx <= dy)) { b.x += dx; b.w -= dx; } else if (dy > 0 && dy < b.h) { b.y += dy; b.h -= dy; } });
        let g = 0; while (put.some((o) => ov(b, o)) && g++ < 60) { if (b.y + b.h < R) b.y++; else break; } put.push(b); });
    }
    this._sed = {dev, cols: 96, rows: R, blocks: bl, hide: ((cur && cur.hide) || []).slice(), hist: []}; this._sed.orig = JSON.stringify([bl, this._sed.hide]); const svR = this.shadowRoot.getElementById('sv'); if (svR) svR.classList.add('sved');
    this._sg = ''; this.hass = this._hass;
  }
  _svName(id) { return ({hello: 'Powitanie', clock: 'Zegar i data', temp: 'Temperatura', weather: 'Pogoda', hum: 'Wilgotność', alarms: 'Alarmy'})[id] || id; }
  _svFits(id, x, y, w, h) { const E = this._sed; if (x < 0 || y < 0 || x + w > E.cols || y + h > E.rows) return false; return !Object.keys(E.blocks).some((j) => { if (j === id || E.hide.indexOf(j) >= 0) return false; const b = E.blocks[j]; return x < b.x + b.w && b.x < x + w && y < b.y + b.h && b.y < y + h; }); }
  _svEdDraw() {
    const E = this._sed, sr = this.shadowRoot, box = sr.querySelector('.pvw.svfree'); if (!E || !box) return; sr.querySelectorAll('.edf, #edbar').forEach((x) => x.remove());
    const DV = {tablet: 'tablet', desktop: 'komputer'}, dirty = JSON.stringify([E.blocks, E.hide]) !== E.orig, hid = (this._svItems || []).filter((id) => E.hide.indexOf(id) >= 0);
    const bar = document.createElement('div'); bar.id = 'edbar';
    bar.innerHTML = `<div class="edt"><ha-icon icon="mdi:pencil-ruler"></ha-icon><b>Wygaszacz · ${DV[E.dev]}</b><small>przeciągnij element, rozmiar narożnikiem</small></div>${hid.length ? `<div class="edh">${hid.map((id) => `<button data-sed="show" data-k="${id}"><ha-icon icon="mdi:plus"></ha-icon>${this._svName(id)}</button>`).join('')}</div>` : ''}<div class="edb"><button data-sed="undo"${E.hist.length ? '' : ' disabled'}><ha-icon icon="mdi:undo"></ha-icon>Cofnij</button><button data-sed="def"><ha-icon icon="mdi:backup-restore"></ha-icon>Domyślny</button><button data-sed="cancel">Anuluj</button><button class="pri" data-sed="save"${dirty ? '' : ' disabled'}>Zapisz</button></div>`;
    sr.appendChild(bar); bar.onclick = (ev) => this._svEdAct(ev);
    { const gl = document.createElement('div'); gl.className = 'edf vgrid'; gl.style.cssText = 'grid-column:1 / -1;grid-row:1 / -1;margin:0 !important;border:0;border-radius:0;background-color:transparent;background-size:calc(100% / ' + E.cols + ') calc(100% / ' + E.rows + ')'; box.appendChild(gl); }
    (this._svItems || []).forEach((id) => { if (E.hide.indexOf(id) >= 0 || !E.blocks[id]) return; const p = E.blocks[id], f = document.createElement('div'); f.className = 'edf'; f.dataset.k = id; f.style.gridColumn = (p.x + 1) + ' / span ' + p.w; f.style.gridRow = (p.y + 1) + ' / span ' + p.h;
      f.innerHTML = `<span class="edn">${this._svName(id)}<small>${p.w}×${p.h}</small></span><button class="edx" data-sed="hide" data-k="${id}" aria-label="Ukryj"><ha-icon icon="mdi:eye-off-outline"></ha-icon></button><i class="edz"></i>`;
      box.appendChild(f); f.addEventListener('pointerdown', (ev) => this._svEdDown(ev, id, box)); f.querySelector('.edx').onclick = (ev) => { ev.stopPropagation(); this._svEdAct(ev); }; });
  }
  _svEdDown(ev, id, box) {
    if (ev.target.closest('.edx')) return; ev.preventDefault(); ev.stopPropagation(); const E = this._sed, cs = getComputedStyle(box), r = box.getBoundingClientRect(), pl = parseFloat(cs.paddingLeft) || 0, pr = parseFloat(cs.paddingRight) || 0, pt = parseFloat(cs.paddingTop) || 0, pb = parseFloat(cs.paddingBottom) || 0, g = isNaN(parseFloat(cs.columnGap)) ? 10 : parseFloat(cs.columnGap);
    const cp = (r.width - pl - pr + g) / E.cols, rp = (r.height - pt - pb + g) / E.rows, b0 = Object.assign({}, E.blocks[id]), rz = !!ev.target.closest('.edz'), x0 = ev.clientX, y0 = ev.clientY, f = ev.currentTarget, el = box.querySelector('[data-sb="' + id + '"]'); let moved = false; try { f.setPointerCapture(ev.pointerId); } catch (e) { /* ignore */ } f.classList.add('drag');
    const mv = (e) => { const dx = Math.round((e.clientX - x0) / cp), dy = Math.round((e.clientY - y0) / rp), b = E.blocks[id], n = rz ? {x: b0.x, y: b0.y, w: Math.max(1, b0.w + dx), h: Math.max(1, b0.h + dy)} : {x: b0.x + dx, y: b0.y + dy, w: b0.w, h: b0.h};
      if ((n.x !== b.x || n.y !== b.y || n.w !== b.w || n.h !== b.h) && this._svFits(id, n.x, n.y, n.w, n.h)) { if (!moved) { E.blocks[id] = b0; E.hist.push(JSON.stringify([E.blocks, E.hide])); moved = true; } E.blocks[id] = n; const gc = (n.x + 1) + ' / span ' + n.w, gr = (n.y + 1) + ' / span ' + n.h; f.style.gridColumn = gc; f.style.gridRow = gr; if (el) { el.style.gridColumn = gc; el.style.gridRow = gr; } const sm = f.querySelector('.edn small'); if (sm) sm.textContent = n.w + '×' + n.h; } };
    const up = () => { f.removeEventListener('pointermove', mv); f.removeEventListener('pointerup', up); f.removeEventListener('pointercancel', up); f.classList.remove('drag'); if (moved) { this._sg = ''; this.hass = this._hass; } };
    f.addEventListener('pointermove', mv); f.addEventListener('pointerup', up); f.addEventListener('pointercancel', up);
  }
  _svEdClose() { this._sed = null; const svR = this.shadowRoot.getElementById('sv'); if (svR) svR.classList.remove('sved'); this.shadowRoot.querySelectorAll('.edf, #edbar').forEach((x) => x.remove()); this._sg = ''; if (this._hass) this.hass = this._hass; }
  _svEdAct(ev) {
    ev.stopPropagation(); const b = ev.target.closest('[data-sed]'); if (!b || b.disabled) return; const E = this._sed, a = b.dataset.sed, k = b.dataset.k; if (!E) return;
    if (a === 'cancel') { this._svEdClose(); return; }
    if (a === 'save' || a === 'def') {
      if (a === 'def' && !this._svCf) { this._svCf = 1; b.innerHTML = '<ha-icon icon="mdi:alert-outline"></ha-icon>Na pewno?'; setTimeout(() => { this._svCf = 0; if (this._sed) this._svEdDraw(); }, 3000); return; } this._svCf = 0;
      const v = Object.assign({}, this._lyOv || {}, {v: 2}), sv = Object.assign({}, v.saver || {}); if (a === 'def') delete sv[E.dev]; else sv[E.dev] = {native: false, cols: E.cols, rows: E.rows, blocks: E.blocks, hide: E.hide, g: 2};
      if (Object.keys(sv).length) v.saver = sv; else delete v.saver; const val = ['tablet', 'desktop', 'phone', 'views', 'bento', 'saver', 'lim', 'opt'].some((x) => v[x]) ? v : null;
      this._hass.callWS({type: 'frontend/set_system_data', key: auroraLyKey(), value: val}).then(() => { this._lyOv = val; this._svEdClose(); this._svToast(a === 'def' ? 'Przywrócono domyślny wygaszacz' : 'Układ wygaszacza zapisany'); }).catch((e) => this._svToast('Nie udało się zapisać: ' + ((e && e.message) || e)));
      return;
    }
    if (a === 'undo') { const h = E.hist.pop(); if (h) { const x = JSON.parse(h); E.blocks = x[0]; E.hide = x[1]; } }
    else { E.hist.push(JSON.stringify([E.blocks, E.hide]));
      if (a === 'hide') E.hide.push(k);
      else if (a === 'show') { E.hide = E.hide.filter((x) => x !== k); const bb = E.blocks[k]; if (bb && !this._svFits(k, bb.x, bb.y, bb.w, bb.h)) { let ok = false; for (let h = bb.h; h >= 1 && !ok; h--) for (let w = bb.w; w >= 2 && !ok; w--) for (let y = 0; y + h <= E.rows && !ok; y++) for (let x = 0; x + w <= E.cols && !ok; x++) if (this._svFits(k, x, y, w, h)) { E.blocks[k] = {x, y, w, h}; ok = true; } if (!ok) { E.hide.push(k); this._svToast('Brak miejsca – zmniejsz inne elementy'); } } }
    }
    this._sg = ''; this.hass = this._hass;
  }
  _svDrift() { const w = this.shadowRoot.querySelector('.pvw'); if (!w || this._sed) return; const a = Date.now() / 60000; w.style.transform = `translate(${(Math.sin(a / 3) * 2.2).toFixed(2)}vw, ${(Math.cos(a / 4) * 2.4).toFixed(2)}vh)`; }
  set hass(h) {
    this._hass = h; if (!this._built || this._phone) return; auroraLySub(this, () => { this._sg = ''; if (this._hass && !this._sed) this.hass = this._hass; }); if (!this._svVis()) return;
    if (!document.getElementById('pastel-vs-hide')) { const vh = document.createElement('style'); vh.id = 'pastel-vs-hide'; vh.textContent = '#voice-satellite-ui > *:not(.vs-start-btn):not([class*="toast"]), #voice-satellite-ui canvas { display: none !important; pointer-events: none !important; }'; document.head.appendChild(vh); }   /* wygaszacz: bez nakladki asystenta (rozmyte tlo) - karta ekranu glownego usuwa ten styl przy odlaczeniu */ const c0 = this._config && this._config.cfg; if (c0 && typeof c0 === 'object') { if (!this._pcSv) this._pcSv = Object.assign({}, this._config.empty ? PC_EMPTY : PC0, c0); PC = this._pcSv; } else PC = PC0;    /* wlasne ustawienia wygaszacza, niezalezne od innych dashboardow */
    let st = this._s(PC.out.weather) || ''; const night = st === 'clear-night' || this._s('sun.sun') === 'below_horizon'; if (night && st === 'sunny') st = 'clear-night';
    const ot = this._n(PC.out.t), oh = this._n(PC.out.h), wx = WX[st] || ['mdi:weather-cloudy', st], hs = this._pHs(), th = pulseThemeId(this._config), mdv = th === 'material' ? mdVId(this._config) : '', thc = th ? (th === 'material' ? MD_V.find((x) => x.id === mdv) : (PTH_HS[th] || PTHEMES[th].hs)) : null;
    const alOn = ['normal', 'unavailable', 'unknown', undefined].indexOf(this._s(PC.alarm)) < 0 || !!(PC.alarmSw && this._s(PC.alarmSw) === 'on'), al = this._issues().filter((i) => i.sev >= 1), shown = al.slice(0, 12), more = al.length - shown.length;   /* wszystkie alarmy; gdy nie mieszcza sie w jednej linii, lista sama sie przewija (_svMq) */
    const sig = [st, night, ot === null ? '' : ot.toFixed(1), oh === null ? '' : Math.round(oh), alOn, alOn ? this._alarmSrc() : '', shown.map((i) => i.sev + i.text + i.sub).join('|'), more, hs.id, th, mdv, JSON.stringify(this._svLay())].join('~');
    if (sig === this._sg) return; this._sg = sig;
    const fx = this._svFx(st, night), hr = new Date().getHours(), hello = hr < 5 ? 'Dobranoc' : hr < 12 ? 'Dzień dobry' : hr < 18 ? 'Miłego dnia' : 'Dobry wieczór', hum = oh === null ? 0 : Math.max(0, Math.min(100, oh)), C = 2 * Math.PI * 22;
    const sv = this.shadowRoot.getElementById('sv'); sv.className = 'sv c-' + fx.c + (night ? ' n' : '') + (fx.dk ? ' dk' : '') + (th ? ' tv th-' + th : '') + (mdv ? ' md-' + mdv : '');
    if (th === 'jarvis') { try { if (!document.getElementById('pulse-dseg')) { const st2 = document.createElement('style'); st2.id = 'pulse-dseg'; st2.textContent = "@font-face{font-family:'DSEG7 Classic';src:url('/local/fonts/DSEG7Classic-Regular.woff2') format('woff2');font-display:swap}"; document.head.appendChild(st2); } } catch (e) { /* ignore */ } }
    const ca = (thc || hs); sv.style.setProperty('--a', ca.a); sv.style.setProperty('--b', ca.b); sv.style.setProperty('--c', ca.c);
    const tile = (col, ic, big, small, cls) => `<div class="t ${cls || ''}" style="--tc:${col}"><span class="ic"><ha-icon icon="${ic}"></ha-icon></span><span>${big}<small>${small}</small></span></div>`;
    const T1 = tile('#ff9a5c', 'mdi:thermometer', `<b>${ot === null ? '—' : ot.toFixed(1).replace('.', ',')}<em>°C</em></b>`, 'na zewnątrz'), T2 = tile(hs.a, wx[0], `<b>${esc(wx[1])}</b>`, 'pogoda teraz', 'd');
    const T3 = oh === null ? '' : `<div class="t" style="--tc:#60a5fa"><span class="ic"><svg viewBox="0 0 56 56" width="58" height="58" style="position:absolute"><circle cx="28" cy="28" r="22" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="3"/><circle cx="28" cy="28" r="22" fill="none" stroke="#60a5fa" stroke-width="3" stroke-linecap="round" stroke-dasharray="${(C * hum / 100).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 28 28)"/></svg><ha-icon icon="mdi:water-percent"></ha-icon></span><span><b>${Math.round(oh)}<em>%</em></b><small>wilgotność</small></span></div>`;
    const ALH = alOn ? `<div class="al"><div class="a s2 big" style="--tc:#ff5d73"><span class="ic"><ha-icon icon="mdi:alarm-light"></ha-icon></span><span><b>ALARM</b><small>${esc(this._alarmSrc())}</small></span></div></div>` : shown.length ? `<div class="al"><div class="alt">${shown.map((i) => `<div class="a s${i.sev}" style="--tc:${i.sev >= 2 ? '#ff5d73' : '#ffc24b'}"><span class="ic"><ha-icon icon="${i.icon}"></ha-icon></span><span><b>${esc(i.text)}</b>${i.sub ? `<small>${esc(i.sub)}</small>` : ''}</span></div>`).join('')}${more > 0 ? `<div class="a" style="--tc:${hs.a}"><span><b>+${more}</b></span></div>` : ''}</div></div>` : '';
    const L = this._svLay(), E = this._sed, STU = !!(this._config && this._config.style === 'studio');
    if (STU) {   /* Aurora Studio: wygaszacz w stylu dashboardu - animacje pogody, duzy zegar, pogoda i najwazniejsze powiadomienia */
      const dk = this._s('sun.sun') === 'below_horizon';   /* wygaszacz: jasny w dzien, ciemny po zachodzie slonca - niezaleznie od motywu ekranu glownego */
      sv.classList.add('so-sv'); sv.classList.toggle('so-svd', dk);
      const card = (i) => `<div class="ssv-n${i.sev >= 2 ? ' s2' : ''}"><span class="ssv-ni"><ha-icon icon="${i.icon || 'mdi:alert-circle-outline'}"></ha-icon></span><span><b>${esc(i.text)}</b>${i.sub ? `<small>${esc(i.sub)}</small>` : ''}</span></div>`;
      const alH = alOn ? `<div class="ssv-n s2 big"><span class="ssv-ni"><ha-icon icon="mdi:alarm-light"></ha-icon></span><span><b>ALARM</b><small>${esc(this._alarmSrc())}</small></span></div>` : shown.map(card).join('');
      sv.innerHTML = `<div class="fxl">${fx.h}</div><div class="ssv"><div class="ssv-top"><div class="ssv-clk"><div class="ssv-hello">${hello}</div><b class="tm" id="tm">--:--</b><small class="dt" id="dt"></small></div><div class="ssv-wx"><ha-icon icon="${wx[0]}"></ha-icon><span><b>${ot === null ? '—' : ot.toFixed(1).replace('.', ',') + '°'}</b><small>${esc(wx[1] || '')}${oh === null ? '' : ' · wilgotność ' + Math.round(oh) + '%'}</small></span></div></div>${alH ? `<div class="ssv-al"><div class="ssv-alt">${alH}</div></div>` : ''}</div>`;
    } else if (L) {   /* Aurora 4: swobodny uklad wygaszacza - kazdy element w swoim polu siatki */
      const items = [['hello', `<div class="hello">${hello}</div>`], ['clock', '<div class="tm" id="tm">--:--</div><div class="dt" id="dt"></div>'], ['temp', T1], ['weather', T2], ['hum', T3], ['alarms', ALH]], hide = L.hide || [];
      this._svItems = items.map((x) => x[0]);
      sv.innerHTML = `<div class="fxl">${fx.h}</div><div class="pvw svfree${L.g === 2 ? ' gd2' : ''}" style="--vc:${L.cols || 24};--vr:${L.rows || 15}">${items.filter(([id, h]) => hide.indexOf(id) < 0 && L.blocks[id] && (h || E)).map(([id, h]) => { const b = L.blocks[id]; return `<div class="svb${h ? '' : ' ph'}" data-sb="${id}" data-ph="${id === 'alarms' ? 'Alarmy (gdy są)' : id === 'hum' ? 'Wilgotność' : ''}" style="grid-column:${b.x + 1} / span ${b.w};grid-row:${b.y + 1} / span ${b.h}">${h}</div>`; }).join('')}</div>`;
    } else sv.innerHTML = `<div class="fxl">${fx.h}</div><div class="pvw"><div class="hello">${hello}</div><div class="tm" id="tm">--:--</div><div class="dt" id="dt"></div>
      <div class="tl">${T1}${T2}${T3}</div>
      ${ALH}</div>`;
    sv.classList.toggle('sed', !!E);
    this._svClock(); this._svDrift(); requestAnimationFrame(() => { this._svMq(); if (L) this._svFit(); if (E) this._svEdDraw(); });
  }
  _svStoMq() {   /* wygaszacz Studio: powiadomienia wysrodkowane; gdy sie nie mieszcza - przewijaja sie w kolko */
    const al = this.shadowRoot.querySelector('.ssv-al'), t = al && al.querySelector('.ssv-alt'); if (!t) return;
    const items = [...t.children].filter((x) => !x.hasAttribute('data-dup')), nat = items.reduce((a, x) => a + x.offsetWidth, 0) + 14 * Math.max(0, items.length - 1), on = al.classList.contains('mq'), need = nat > al.clientWidth + 1 && items.length > 1;
    if (need === on) { if (on) t.style.setProperty('--mqd', Math.max(16, Math.round(nat / 50)) + 's'); return; }
    t.querySelectorAll('[data-dup]').forEach((x) => x.remove()); if (!need) { al.classList.remove('mq'); return; }
    al.classList.add('mq'); items.forEach((x) => { const c = x.cloneNode(true); c.setAttribute('data-dup', '1'); t.appendChild(c); }); t.style.setProperty('--mqd', Math.max(16, Math.round(nat / 50)) + 's');
  }
  _svMq() { this._svStoMq();   /* alarmy w jednej linii: gdy sie nie mieszcza, przewijaja sie automatycznie (ciagla petla); sprawdzane przy kazdym odswiezeniu, takze po zaladowaniu czcionek / zmianie rozmiaru */
    const al = this.shadowRoot.querySelector('.pvw .al'), t = al && al.querySelector('.alt'); if (!t) return;
    const items = [...t.children].filter((x) => !x.hasAttribute('data-dup')), pvw = al.parentElement, cs = getComputedStyle(pvw), avail = (pvw.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)) * 0.92;
    const nat = items.reduce((a, x) => a + x.offsetWidth, 0) + 12 * Math.max(0, items.length - 1), on = al.classList.contains('mq'), need = nat > avail + 1 && items.length > 1;
    if (need === on) { if (on) t.style.setProperty('--mqd', Math.max(14, Math.round(nat / 55)) + 's'); return; }
    t.querySelectorAll('[data-dup]').forEach((x) => x.remove());
    if (!need) { al.classList.remove('mq'); return; }
    al.classList.add('mq'); items.forEach((x) => { const c = x.cloneNode(true); c.setAttribute('data-dup', '1'); t.appendChild(c); });
    t.style.setProperty('--mqd', Math.max(14, Math.round(nat / 55)) + 's');
  }
}
class AuroraStudioSaver extends AuroraPulseSaver { setConfig(c) { super.setConfig(Object.assign({}, c || {}, {style: 'studio'})); } }
if (!customElements.get('aurora-studio-saver-card')) customElements.define('aurora-studio-saver-card', AuroraStudioSaver);
window.customCards = window.customCards || [];
window.customCards.push({type: 'aurora-studio-saver-card', name: 'Aurora Studio - wygaszacz', description: 'Wygaszacz Studio: animacje pogody, zegar, pogoda i najważniejsze powiadomienia'});
window.customCards.push({type: 'aurora-studio-card', name: 'Aurora Studio', description: 'Jasny / ciemny dashboard Aurora Studio: zegar, pogoda, imieniny, pokoje, światła, kalendarz i powiadomienia'});
