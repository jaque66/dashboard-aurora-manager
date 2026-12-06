/* Aurora Manager 3 - konfigurator dashboardow Aurora Pulse */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const api = async (p, o) => { const r = await fetch(p, o && o.body !== undefined ? {method: o.method || 'POST', body: JSON.stringify(o.body), headers: {'Content-Type': 'application/json'}} : (o || {})); const j = await r.json().catch(() => ({error: 'błąd odpowiedzi'})); if (!r.ok) throw new Error(j.error || r.statusText); return j; };
const toast = (m) => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 3600); };

const THEMES = {
  auto: ['Auto (świąteczny w grudniu)', '#67e8f9,#a78bfa,#f472b6'], off: ['Standardowy', '#67e8f9,#a78bfa,#f472b6'], xmas: ['Świąteczny', '#0a3a26,#ff6b7a,#ffd166'], matrix: ['Matrix', '#000,#00ff6a,#003b14'], jarvis: ['Jarvis', '#02070f,#00e5ff,#ffb703'],
  vice: ['Vice City', '#3a0a5e,#ff3d9a,#ffb347'], spring: ['Wiosna', '#14473f,#f9a8d4,#bef264'], summer: ['Lato', '#0a4a82,#fde047,#f5b04a'], autumn: ['Jesień', '#4a2410,#fb923c,#a8481a'],
  winter: ['Zima', '#12305c,#bfe3ff,#3c6ea8'], space: ['Kosmos', '#02010c,#a78bfa,#38bdf8'], aurora: ['Zorza polarna', '#04162a,#4ade80,#c084fc'], deep: ['Głębia', '#03304d,#5eead4,#38bdf8'], holo: ['Hologram', '#14131c,#5ef2c9,#a78bfa'], material: ['Material You', '#141218,#d0bcff,#efb8c8'], glass: ['Glass', '#0d1b3e,#6ba8ff,#c78bff']};
const SCHEMES = [['', 'Domyślna (Aurora)', '#67e8f9,#a78bfa,#f472b6'], ['ocean', 'Ocean', '#60a5fa,#22d3ee,#818cf8'], ['forest', 'Las', '#6ee7b7,#38bdf8,#a3e635'], ['sunset', 'Zachód', '#fdba74,#f472b6,#fb7185'], ['rose', 'Róż', '#f9a8d4,#c084fc,#fda4af'],
  ['gold', 'Złoto', '#fcd34d,#fb923c,#f87171'], ['mono', 'Grafit', '#e2e8f0,#94a3b8,#64748b'], ['midnight', 'Północ', '#818cf8,#6366f1,#38bdf8'], ['violet', 'Fiolet', '#c4b5fd,#a78bfa,#e879f9'], ['sakura', 'Sakura', '#fbcfe8,#f9a8d4,#fde68a'],
  ['crimson', 'Karmazyn', '#fb7185,#f43f5e,#fdba74'], ['lava', 'Lawa', '#fb923c,#ef4444,#fbbf24'], ['copper', 'Miedź', '#fdba74,#d97706,#f59e0b'], ['olive', 'Oliwka', '#bef264,#a3e635,#fde047'], ['mint', 'Mięta', '#5eead4,#34d399,#67e8f9'],
  ['arctic', 'Arktyka', '#bae6fd,#7dd3fc,#e0f2fe'], ['pulse', 'Pulse', '#67e8f9,#a78bfa,#f472b6'], ['neon', 'Neon', '#4ade80,#22d3ee,#e879f9']];
const ROOMC = ['lav', 'peach', 'butter', 'rose', 'sky', 'aqua', 'mint', 'sand'];
const ROOMCC = {lav: '#8f78e0', peach: '#f08a5d', butter: '#d9a521', rose: '#e5719a', sky: '#5a9be0', aqua: '#35aaa0', mint: '#3fb27f', sand: '#b58a5e'};
const STEPS = [['start', '1 · Start'], ['rooms', '2 · Pokoje'], ['home', '3 · Dom'], ['modules', '4 · Moduły'], ['main', '5 · Ekran główny'], ['nav', '6 · Dock i menu'], ['save', '7 · Zapis']];

let INFO = null, CAT = null, D = null, STEP = 'start', LIST = [], SAVED = null;
const grad = (c) => 'linear-gradient(135deg,' + c + ')';

async function boot() {
  INFO = await api('api/info'); $('#ver').textContent = 'v' + INFO.version;
  $$('[data-go="list"]').forEach((a) => a.onclick = (e) => { e.preventDefault(); showList(); });
  $$('[data-go="guard"]').forEach((a) => a.onclick = (e) => { e.preventDefault(); showGuard(); });
  showList();
}

/* ---------------- lista dashboardow ---------------- */
async function showList() {
  D = null; SAVED = null; const app = $('#app'); app.innerHTML = '<div class="card">Wczytywanie…</div>';
  try { LIST = await api('api/dashboards'); } catch (e) { app.innerHTML = '<div class="card err">Błąd: ' + esc(e.message) + '</div>'; return; }
  app.innerHTML = `<h1>Dashboardy Aurora Pulse</h1><div class="sub">Tu tworzysz i poprawiasz dashboardy Aurora Pulse. Każdy ma własne pokoje, ekran główny, dock, menu „Więcej” i motyw.</div>
    <div class="row" style="margin:14px 0"><button id="new">+ Nowy dashboard</button></div>
    <div class="grid">${LIST.map((r) => `<div class="card"><h3>${esc(r.name)}</h3><div class="sub">/${esc(r.path)} · ${r.rooms} pomieszczeń · motyw: ${esc((THEMES[r.theme] || [r.theme])[0])}${r.legacy ? ' · <span class="warn">z kreatora 2.x</span>' : ''}</div>
      <div class="row" style="margin-top:10px"><button class="s" data-edit="${esc(r.id)}">Konfiguruj</button><button class="s g" data-lay="${esc(r.id)}">Układ</button><a class="btn g s" href="/${esc(r.path)}/home" target="_top">Otwórz</a><button class="s d" data-del="${esc(r.id)}">Usuń</button></div></div>`).join('') || '<div class="card sub">Nie masz jeszcze dashboardów. Kliknij „Nowy dashboard”.</div>'}</div>
    <h2>Karty Aurory w Home Assistant</h2><div class="card" id="cardsbox"><span class="sub">Sprawdzanie…</span></div>`;
  $('#new').onclick = () => startNew();
  $$('[data-edit]').forEach((b) => b.onclick = () => startEdit(b.dataset.edit));
  $$('[data-lay]').forEach((b) => b.onclick = () => showLayout(LIST.find((x) => x.id === b.dataset.lay)));
  $$('[data-del]').forEach((b) => b.onclick = async () => { const r = LIST.find((x) => x.id === b.dataset.del); if (!confirm('Usunąć dashboard „' + r.name + '” z Home Assistanta i z Managera?')) return; try { await api('api/dashboards/' + encodeURIComponent(r.id) + '?ha=1', {method: 'DELETE', body: {}}); toast('Usunięto.'); showList(); } catch (e) { toast('Błąd: ' + e.message); } });
  cardsBox();
}
async function cardsBox() {
  try {
    CAT = CAT || await api('api/catalog'); const c = CAT.cards, box = $('#cardsbox'); if (!box) return;
    const row = (n, t) => { const s = c[n]; return `<div class="row"><b>${t}</b><span class="sub">${s.foreign ? 'zainstalowana inną drogą – Manager jej nie zmienia' : s.managed ? (s.current ? '<span class="ok">aktualna</span>' : '<span class="warn">jest nowsza wersja w dodatku</span>') : '<span class="warn">nie zainstalowana</span>'}</span></div>`; };
    box.innerHTML = row('aurora-pulse-card.js', 'Aurora Pulse') + '<div class="row" style="margin-top:10px"><button class="s g" id="inst">Zainstaluj / zaktualizuj karty</button></div><div class="sub" style="margin-top:6px">Karty instalują się też automatycznie przy zapisie dashboardu.</div>';
    $('#inst').onclick = async () => { try { const r = await api('api/cards/install', {body: {}}); CAT.cards = r.cards; toast(r.messages.join(' ')); cardsBox(); } catch (e) { toast('Błąd: ' + e.message); } };
  } catch (e) { const b = $('#cardsbox'); if (b) b.innerHTML = '<span class="err">' + esc(e.message) + '</span>'; }
}

/* ---------------- kreator ---------------- */
const modViews = () => INFO.modules.flatMap((m) => m.views);
const modOf = (v) => (INFO.modules.find((m) => m.views.includes(v)) || {}).id;
const UI0 = () => ({roomCols: '', style: ''});
const blank = () => ({id: '', name: '', path: '', theme: 'auto', scheme: '', ui: UI0(), w: 1280, h: 800, areas: [], cfg: null, blocks: {order: INFO.blocks.map((b) => b.id), hide: []}, modules: [], nav: {dock: ['lights', 'events'], tdock: ['rooms', 'klimat', 'multimedia', 'events', 'pogoda', 'powietrze'], menu: INFO.views.map((v) => v.id).filter((v) => !['ustawienia', 'asystent'].includes(v) && !modViews().includes(v))}});
async function loadCat() { if (!CAT || !CAT.areas) CAT = await api('api/catalog'); else { try { CAT = await api('api/catalog'); } catch (e) { /* zostaw stary */ } } }
async function startNew() { D = blank(); STEP = 'start'; $('#app').innerHTML = '<div class="card">Wczytywanie obszarów Home Assistanta…</div>'; try { await loadCat(); } catch (e) { toast('Błąd: ' + e.message); return showList(); } render(); }
async function startEdit(id) { try { D = await api('api/dashboards/' + encodeURIComponent(id)); } catch (e) { return toast('Błąd: ' + e.message); } D.areas = D.areas || []; D.blocks = D.blocks || blank().blocks; D.ui = Object.assign(UI0(), D.ui || {}); D.nav = Object.assign(blank().nav, D.nav || {}); D.scheme = D.scheme || ''; if (!Array.isArray(D.modules)) { const all = [].concat(D.nav.menu || [], D.nav.dock || [], D.nav.tdock || []); D.modules = INFO.modules.filter((m) => m.views.some((v) => all.includes(v)) || (m.id === 'f1' && D.cfg.f1 && D.cfg.f1.on) || (m.id === 'guard' && (D.cfg.guard || []).length)).map((m) => m.id); } STEP = 'start'; $('#app').innerHTML = '<div class="card">Wczytywanie…</div>'; try { await loadCat(); } catch (e) { toast('Błąd: ' + e.message); return showList(); } render(); }

function render() {
  const idx = STEPS.findIndex((s) => s[0] === STEP), app = $('#app');
  app.innerHTML = `<h1>${D.id ? 'Konfiguracja: ' + esc(D.name) : 'Nowy dashboard Aurora Pulse'}</h1><div class="steps">${STEPS.map((s, i) => `<button class="${s[0] === STEP ? 'on' : i < idx ? 'ok' : ''}" data-step="${s[0]}">${s[1]}</button>`).join('')}</div><div id="step"></div>
    <div class="foot"><button class="g" id="prev" ${idx === 0 ? 'disabled' : ''}>← Wstecz</button>${STEP === 'save' ? '<button id="save">' + (D.id ? 'Zapisz zmiany' : 'Utwórz dashboard') + '</button>' : '<button id="next">Dalej →</button>'}</div>`;
  $$('[data-step]').forEach((b) => b.onclick = () => go(b.dataset.step));
  $('#prev').onclick = () => idx > 0 && go(STEPS[idx - 1][0]);
  const nx = $('#next'); if (nx) nx.onclick = () => go(STEPS[idx + 1][0]);
  const sv = $('#save'); if (sv) sv.onclick = doSave;
  ({start: stepStart, rooms: stepRooms, home: stepHome, modules: stepModules, main: stepMain, nav: stepNav, save: stepSave})[STEP]($('#step'));
  window.scrollTo(0, 0);
}
async function go(s) {
  if (STEP === 'start' && s !== 'start' && !D.cfg) {
    if (!D.name.trim()) return toast('Podaj nazwę dashboardu.');
    if (!D.areas.length) return toast('Wybierz co najmniej jeden obszar (pokój).');
    $('#step').innerHTML = '<div class="card">Dobieram encje z wybranych obszarów…</div>';
    try { const p = await api('api/propose', {body: {areas: D.areas}}); D.cfg = p.cfg; D.nav = p.nav; D.blocks = p.blocks; D.modules = p.modules || []; CAT.views = p.views; } catch (e) { toast('Błąd: ' + e.message); return render(); }
  }
  if (STEP === 'start') { const n = $('#nm'); if (n) D.name = n.value; }
  STEP = s; render();
}

/* 1. Start */
function stepStart(el) {
  const sch = (D.theme === 'auto' || D.theme === 'off');
  el.innerHTML = `<div class="card"><label class="f">Nazwa dashboardu</label><input type="text" id="nm" value="${esc(D.name)}" placeholder="np. Dom" maxlength="40">${D.id ? '' : `<label class="f">Adres (opcjonalnie)</label><input type="text" id="pth" value="${esc(D.path)}" placeholder="aurora-dom">`}</div>
    ${D.cfg && D.id ? '' : `<h2>Obszary Home Assistanta</h2><div class="card"><div class="sub">Zaznacz pomieszczenia, które mają być w dashboardzie. Encje dobiorę automatycznie – w kolejnym kroku możesz je poprawić.</div>
      ${CAT.areas.map((a) => `<label class="c"><input type="checkbox" data-area="${esc(a.id)}" ${D.areas.includes(a.id) ? 'checked' : ''}>${esc(a.name)}<small>${a.entities.length} encji${a.outdoor ? ' · na zewnątrz: posłuży jako czujnik zewnętrzny (nie powstanie pokój)' : ''}</small></label>`).join('') || '<div class="warn">Brak obszarów z encjami – przypisz urządzenia do obszarów w Home Assistant.</div>'}</div>`}
    <h2>Motyw</h2><div class="card"><div class="th">${INFO.themes.map((t) => `<button data-theme="${t}" class="${D.theme === t ? 'on' : ''}"><i style="background:${grad((THEMES[t] || ['', '#555,#999'])[1])}"></i><span>${esc((THEMES[t] || [t])[0])}</span></button>`).join('')}</div></div>
    ${sch ? `<h2>Kolorystyka</h2><div class="card"><div class="sub" style="margin-bottom:8px">Działa tylko z motywem Standardowym / Auto – pozostałe motywy mają własne kolory.</div><div class="sch">${SCHEMES.map((s) => `<button data-scheme="${s[0]}" class="${D.scheme === s[0] ? 'on' : ''}"><i style="background:${grad(s[2])}"></i><span>${esc(s[1])}</span></button>`).join('')}</div></div>` : ''}
    <div class="sub">Motyw i kolorystykę każdy użytkownik może później zmienić w Ustawieniach dashboardu na swoim urządzeniu; tu wybierasz domyślne.</div>`;
  $('#nm').oninput = (e) => { D.name = e.target.value; }; const pt = $('#pth'); if (pt) pt.oninput = (e) => { D.path = e.target.value.trim(); };
  $$('[data-area]', el).forEach((c) => c.onchange = () => { D.areas = $$('[data-area]', el).filter((x) => x.checked).map((x) => x.dataset.area); D.cfg = null; });
  $$('[data-theme]', el).forEach((b) => b.onclick = () => { D.theme = b.dataset.theme; if (!['auto', 'off'].includes(D.theme)) D.scheme = ''; stepStart(el); });
  $$('[data-scheme]', el).forEach((b) => b.onclick = () => { D.scheme = b.dataset.scheme; stepStart(el); });
}

/* 2. Pokoje */
const areaEnts = (r) => { const a = CAT.areas.find((x) => x.name.slice(0, 24) === r.name || x.id === r.area); return a ? a.entities : []; };
const optList = (list, cur, none) => `<option value="">${none || '— brak —'}</option>` + list.map((x) => `<option value="${esc(x.id)}" ${x.id === cur ? 'selected' : ''}>${esc(x.name)} (${esc(x.id)})</option>`).join('') + (cur && !list.some((x) => x.id === cur) ? `<option value="${esc(cur)}" selected>${esc(cur)}</option>` : '');
function stepRooms(el) {
  const R = D.cfg.rooms, ok = new Set(); void ok;
  R.forEach((r) => { r.mp = r.mp || []; r.dev = r.dev.filter((d) => { if (!d[0].startsWith('media_player.')) return true; if (!r.mp.includes(d[0])) r.mp.push(d[0]); return false; }); });   /* odtwarzacze -> Multimedia */
  const sel = (r, k, label, dom, dcs, glob) => { const own = areaEnts(r).filter((e) => e.domain === dom && (dcs.includes('*') || dcs.includes(e.dc))), all = (CAT.g[glob] || []).filter((x) => !own.some((o) => o.id === x.id)); return `<div><label class="f">${label}</label><select data-rk="${k}">${optList(own.concat(all), r[k])}</select></div>`; };
  el.innerHTML = `<div class="sub" style="margin-bottom:10px">Każde pomieszczenie to kafelek na ekranie głównym i widok z czujnikami oraz urządzeniami. Kliknij pokój, aby wybrać jego encje.</div>` + R.map((r, i) => {
    const E = areaEnts(r).filter((e) => ['light', 'switch', 'media_player', 'fan', 'cover', 'climate'].includes(e.domain)), have = new Set(r.dev.map((d) => d[0]).concat(r.mp || []));
    return `<div class="room ${i === 0 ? 'open' : ''}" data-i="${i}"><div class="h"><span style="color:${ROOMCC[r.c] || '#8f78e0'}">●</span><b>${esc(r.name)}</b><span class="sub">${r.dev.length} urządz.${(r.mp || []).length ? ' · ' + r.mp.length + ' multimedia' : ''}</span><button class="s g" data-up="${i}">↑</button><button class="s g" data-dn="${i}">↓</button></div>
      <div class="b"><div class="two"><div><label class="f">Nazwa</label><input type="text" data-rk="name" value="${esc(r.name)}" maxlength="24"></div><div><label class="f">Ikona (mdi:…)</label><input type="text" data-rk="icon" value="${esc(r.icon)}"></div></div>
        <label class="f">Panel w pokoju – temat MQTT do wiadomości (opcjonalnie, np. panele/panel-salon/wiadomosc)</label><input type="text" data-rk="msg" value="${esc(r.msg || '')}" placeholder="puste = bez wiadomości na panel">
        <label class="c" style="margin-top:8px"><input type="checkbox" data-rk-b="energy" ${r.energy ? 'checked' : ''}>Pokaż przepływ energii w widoku tego pokoju (np. kotłownia; wymaga modułu Energia)</label>
        <label class="f">Kolor kafelka</label><div class="chips">${ROOMC.map((c) => `<button data-rc="${c}" class="${r.c === c ? 'on' : ''}"><span style="color:${ROOMCC[c]}">●</span> ${c}</button>`).join('')}</div>
        <div class="two">${sel(r, 't', 'Temperatura', 'sensor', ['temperature'], 'temp')}${sel(r, 'h', 'Wilgotność', 'sensor', ['humidity'], 'hum')}${sel(r, 'occ', 'Obecność / ruch', 'binary_sensor', ['motion', 'occupancy', 'presence'], 'door')}${sel(r, 'lux', 'Natężenie światła', 'sensor', ['illuminance'], 'temp')}${sel(r, 'climate', 'Termostat (moduł Termostaty)', 'climate', ['*'], 'climate')}</div>
        <label class="f">Urządzenia w pokoju (światła, gniazdka, wentylatory…; odtwarzacze trafiają do kategorii Multimedia; bez limitu liczby)</label>${E.map((e) => `<div class="dev"><input type="checkbox" data-dv="${esc(e.id)}" ${have.has(e.id) ? 'checked' : ''}><input type="text" data-dl="${esc(e.id)}" value="${esc((r.dev.find((d) => d[0] === e.id) || [0, e.name.slice(0, 18)])[1])}"><span class="id">${esc(e.id)}</span></div>`).join('') || '<div class="sub">Brak urządzeń przypisanych do tego obszaru.</div>'}
        <div class="row" style="margin-top:12px"><button class="s d" data-rm="${i}">Usuń pokój</button></div></div></div>`;
  }).join('') + `<div class="row"><select id="addarea" style="max-width:300px"><option value="">+ Dodaj pokój z obszaru…</option>${CAT.areas.filter((a) => !R.some((r) => r.name === a.name.slice(0, 24))).map((a) => `<option value="${esc(a.id)}">${esc(a.name)}</option>`).join('')}</select></div>`;
  $$('.room > .h', el).forEach((h) => h.onclick = (e) => { if (e.target.closest('button')) return; h.parentElement.classList.toggle('open'); });
  $$('.room', el).forEach((box) => { const r = R[+box.dataset.i];
    $$('[data-rk]', box).forEach((i) => i.onchange = i.oninput = () => { r[i.dataset.rk] = i.value; if (i.dataset.rk === 'name') $('.h b', box).textContent = i.value; });
    $$('[data-rk-b]', box).forEach((i) => i.onchange = () => { r[i.dataset.rkB] = i.checked; });
    $$('[data-rc]', box).forEach((b) => b.onclick = () => { r.c = b.dataset.rc; stepRooms(el); });
    $$('[data-dv]', box).forEach((c) => c.onchange = () => { const id = c.dataset.dv, lab = $(`[data-dl="${id}"]`, box).value; r.dev = r.dev.filter((d) => d[0] !== id); r.mp = (r.mp || []).filter((m) => m !== id); if (c.checked && id.startsWith('media_player.')) r.mp.push(id); else if (c.checked) { const e = areaEnts(r).find((x) => x.id === id); r.dev.push([id, lab, ({light: 'mdi:lightbulb-outline', switch: 'mdi:power-socket-eu', media_player: 'mdi:television', fan: 'mdi:fan', cover: 'mdi:blinds', climate: 'mdi:thermostat'})[e.domain] || 'mdi:power']); } syncLights(); });
    $$('[data-dl]', box).forEach((t) => t.oninput = () => { const d = r.dev.find((x) => x[0] === t.dataset.dl); if (d) d[1] = t.value; });
  });
  const mv = (i, d) => { const j = i + d; if (j < 0 || j >= R.length) return; [R[i], R[j]] = [R[j], R[i]]; stepRooms(el); };
  $$('[data-up]', el).forEach((b) => b.onclick = () => mv(+b.dataset.up, -1)); $$('[data-dn]', el).forEach((b) => b.onclick = () => mv(+b.dataset.dn, 1));
  $$('[data-rm]', el).forEach((b) => b.onclick = () => { if (R.length < 2) return toast('Potrzebny jest co najmniej jeden pokój.'); if (confirm('Usunąć pokój?')) { R.splice(+b.dataset.rm, 1); syncLights(); stepRooms(el); } });
  $('#addarea', el).onchange = async (e) => { if (!e.target.value) return; try { const p = await api('api/propose', {body: {areas: [e.target.value]}}); const nr = p.cfg.rooms[0]; if (nr) { nr.id = (nr.id || 'pokoj') + '_' + R.length; R.push(nr); syncLights(); } } catch (x) { toast('Błąd: ' + x.message); } stepRooms(el); };
}
function syncLights() { const keep = new Set(D.cfg.lightsOff || []), all = new Set(D.cfg.rooms.flatMap((r) => r.dev.filter((d) => /^(light|switch)\./.test(d[0])).map((d) => d[0]))); D.cfg.lightsOff = [...new Set([...(D.cfg.lightsOff || []).filter((x) => all.has(x)), ...[...all].filter((x) => !keep.has(x) && !D._lightsTouched)])]; }

/* 3. Dom */
const CHK = [['bat', 'Baterie – niski poziom i brak łączności czujników baterii'], ['offline', 'Brak łączności urządzeń kluczowych (gaz, zalanie, drzwi, alarm, PM2.5, czujniki obecności)'], ['climate', 'Klimat w pokojach (progi temperatury i wilgotności)'],
  ['door', 'Drzwi wejściowe otwarte zbyt długo'], ['air', 'Jakość powietrza i filtr oczyszczacza'], ['wash', 'Pranie zakończone'], ['utility', 'Przerwy w dostawie ciepła i prądu'], ['weather', 'Ostrzeżenia pogodowe']];
function checksHtml() { const k = D.cfg.checks || {}; return `<h2>Co sprawdzać (alarmy i uwagi)</h2><div class="card"><div class="sub" style="margin-bottom:6px">Wyłącz kategorie, których nie chcesz widzieć w „Pulsie domu” i w kafelkach „Teraz”.</div>${CHK.map((x) => `<label class="c"><input type="checkbox" data-ck="${x[0]}" ${k[x[0]] === false ? '' : 'checked'}>${esc(x[1])}</label>`).join('')}</div>`; }
function batHtml() {
  const c = D.cfg, all = CAT.g.battery.concat(c.bats.filter((id) => !CAT.g.battery.some((x) => x.id === id)).map((id) => ({id, name: id, state: 'unavailable', junk: /browser_mod|tablet|panel/i.test(id)}))), q = (D._bq || '').toLowerCase(), bad = (b) => b.junk || ['unavailable', 'unknown'].includes(b.state), junkN = all.filter(bad).length;
  const selBad = all.filter((b) => c.bats.includes(b.id) && bad(b)).length;
  const vis = all.filter((b) => (D._bj || !bad(b) || c.bats.includes(b.id)) && (!q || (b.name + b.id).toLowerCase().includes(q)));
  return `<h2>Czujniki baterii do sprawdzania (${c.bats.length})</h2><div class="card"><div class="row"><input type="text" id="bq" placeholder="Szukaj…" value="${esc(D._bq || '')}" style="max-width:240px"><label class="c" style="padding:0"><input type="checkbox" id="bj" ${D._bj ? 'checked' : ''}>pokaż niedostępne i urządzenia przeglądarek (${junkN})</label></div>
    ${selBad ? `<div class="warn" style="margin:6px 0">Na liście wybranych jest ${selBad} niedostępnych lub należących do przeglądarek/tabletów – to one dają fałszywe alarmy. <button class="s" id="bat-clean">Usuń je z listy</button></div>` : ''}
    <div class="sub" style="margin:6px 0">Domyślnie pomijam baterie niedostępne oraz tabletów, telefonów i przeglądarek (Browser mod) – to one najczęściej dają fałszywe alarmy.</div>
    ${vis.map((x) => `<label class="c"><input type="checkbox" data-mk="bats" value="${esc(x.id)}" ${c.bats.includes(x.id) ? 'checked' : ''}>${esc(x.name)}<small>${x.junk ? 'przeglądarka/tablet · ' : ''}${['unavailable', 'unknown'].includes(x.state) ? 'niedostępny · ' : ''}${esc(x.id)}</small></label>`).join('') || '<div class="sub">Brak pasujących czujników.</div>'}
    <div class="row" style="margin-top:8px"><button class="s g" id="bat-all">Zaznacz widoczne</button><button class="s g" id="bat-none">Odznacz widoczne</button></div></div>`;
}
function stepHome(el) {
  const c = D.cfg, g = CAT.g, one = (k, label, list, get, set, none) => `<div><label class="f">${label}</label><select data-hk="${k}">${optList(list, get(), none)}</select></div>`;
  const multi = (title, list, cur, key, extra) => `<h2>${title}</h2><div class="card">${list.map((x) => `<label class="c"><input type="checkbox" data-mk="${key}" value="${esc(x.id)}" ${cur.includes(x.id) ? 'checked' : ''}>${esc(x.name)}<small>${esc(x.id)}</small></label>`).join('') || '<div class="sub">Brak encji tego typu.</div>'}${extra || ''}</div>`;
  el.innerHTML = `<h2>Pogoda i powietrze</h2><div class="card"><div class="two">${one('weather', 'Pogoda (prognoza)', g.weather, () => c.out.weather, 0)}${one('out.t', 'Temperatura na zewnątrz', g.temp, () => c.out.t, 0, '— z pogody —')}${one('out.h', 'Wilgotność na zewnątrz', g.hum, () => c.out.h, 0, '— z pogody —')}${one('pm', 'Czujnik PM2.5', g.pm, () => c.pm, 0)}${one('purifier', 'Oczyszczacz powietrza', g.purifier, () => c.purifier, 0)}</div></div>
    <h2>Bezpieczeństwo</h2><div class="card"><div class="two">${one('door', 'Drzwi wejściowe', g.door, () => c.door, 0)}${one('gas', 'Czujnik gazu / dymu', g.gas, () => c.gas, 0)}${one('floodK', 'Czujnik zalania 1', g.flood, () => c.floodK, 0)}${one('floodL', 'Czujnik zalania 2', g.flood, () => c.floodL, 0)}${one('alarm', 'Stan alarmu (opcjonalnie)', g.alarm, () => c.alarm, 0)}${one('alarmSw', 'Wyłącznik alarmu (opcjonalnie)', g.alarmsw, () => c.alarmSw, 0)}</div><div class="sub" style="margin-top:6px">Alarm: encja select/sensor, której stan inny niż „normal” oznacza alarm. Pomiń, jeśli nie masz takiej.</div></div>
    ${multi('Kalendarze (Wydarzenia)', g.calendar, c.cal, 'cal')}${multi('Blokady urządzeń w Multimediach (opcjonalnie)', g.locks || [], c.deviceLocks || [], 'deviceLocks', '<div class="sub" style="margin-top:6px">Przełączniki (input_boolean), którymi blokujesz np. telewizor albo dekoder. Bez zaznaczenia sekcja „Blokada urządzeń” się nie pokazuje.</div>')}${multi('Światła na ekranie głównym i „Zgaś światła”', g.light, c.lightsOff || [], 'lightsOff')}
    <h2>Pralka (opcjonalnie)</h2><div class="card"><div class="sub" style="margin-bottom:6px">Status pralki pojawia się w widoku pokoju, w którym stoi, oraz w historii dnia i uwagach („Pranie zakończone”).</div><div class="two">${one('wash.status', 'Czujnik statusu pralki', g.wash || [], () => (c.wash || {}).status, 0)}${one('wash.end', 'Czujnik czasu zakończenia (opcjonalnie)', g.wash || [], () => (c.wash || {}).end, 0)}</div><div><label class="f">Pokój, w którym stoi pralka</label><select data-hk="wash.room"><option value="">— bez pokoju —</option>${c.rooms.map((r) => `<option value="${esc(r.id)}" ${(c.wash || {}).room === r.id ? 'selected' : ''}>${esc(r.name)}</option>`).join('')}</select></div></div>
    ${checksHtml()}${batHtml()}`;
  const setp = (k, v) => { if (k.includes('.')) { const [a, b] = k.split('.'); c[a] = c[a] || {}; c[a][b] = v; if (k === 'wash.status' && v && !(c.wash.idle || []).length) { c.wash.idle = ['idle', 'off', 'power_off']; c.wash.phase = {washing: 'Pranie', rinsing: 'Płukanie', spin: 'Wirowanie', drying: 'Suszenie'}; } } else c[k] = v; };
  $$('[data-hk]', el).forEach((s) => s.onchange = () => setp(s.dataset.hk, s.value));
  const setMk = (k) => { const vis = $$(`[data-mk="${k}"]`, el), ids = vis.map((x) => x.value); c[k] = (c[k] || []).filter((x) => !ids.includes(x)).concat(vis.filter((x) => x.checked).map((x) => x.value)); if (k === 'lightsOff') D._lightsTouched = true; };
  $$('[data-mk]', el).forEach((cb) => cb.onchange = () => setMk(cb.dataset.mk));
  $$('[data-ck]', el).forEach((cb) => cb.onchange = () => { c.checks = c.checks || {}; c.checks[cb.dataset.ck] = cb.checked; });
  const bs = (on) => { $$('[data-mk="bats"]', el).forEach((x) => x.checked = on); setMk('bats'); stepHome(el); };
  const ba = $('#bat-all', el); if (ba) { ba.onclick = () => bs(true); $('#bat-none', el).onclick = () => bs(false); }
  const bc = $('#bat-clean', el); if (bc) bc.onclick = () => { const all = CAT.g.battery, bad = (id) => { const b = all.find((x) => x.id === id); return !b || b.junk || ['unavailable', 'unknown'].includes(b.state); }; c.bats = c.bats.filter((id) => !bad(id)); stepHome(el); };
  const bq = $('#bq', el); if (bq) bq.onchange = () => { D._bq = bq.value; stepHome(el); };
  const bj = $('#bj', el); if (bj) bj.onchange = () => { D._bj = bj.checked; stepHome(el); };
}

/* 4. Moduly opcjonalne */
function stepModules(el) {
  const c = D.cfg, g = CAT.g, mods = D.modules = D.modules || [], det = (id) => (CAT.modules || {})[id] || {ok: true};
  c.guard = c.guard || []; c.radioPlayers = c.radioPlayers || [];
  const extra = (m) => {
    if (!mods.includes(m.id)) return '';
    if (m.id === 'radio') return `<label class="f">Odtwarzacze, na których gra radio</label>${g.media.map((x) => `<label class="c"><input type="checkbox" data-rp="${esc(x.id)}" ${c.radioPlayers.includes(x.id) ? 'checked' : ''}>${esc(x.name)}<small>${esc(x.id)}</small></label>`).join('') || '<div class="sub">Brak odtwarzaczy w Home Assistant.</div>'}`;
    if (m.id === 'termostaty') { const rc = new Set(c.rooms.map((r) => r.climate).filter(Boolean)), rest = (g.climate || []).filter((x) => !rc.has(x.id)); return `<label class="f">Dodatkowe termostaty (poza przypisanymi do pokoi w kroku Pokoje)</label>${rest.map((x) => `<label class="c"><input type="checkbox" data-cl="${esc(x.id)}" ${(c.climates || []).includes(x.id) ? 'checked' : ''}>${esc(x.name)}<small>${esc(x.id)}</small></label>`).join('') || '<div class="sub">Wszystkie termostaty są przypisane do pokoi (lub brak encji climate).</div>'}`; }
    if (m.id === 'energia') { const E = c.energy = c.energy || {}, one = (k, label, list, none) => `<div><label class="f">${label}</label><select data-en="${k}">${optList(list, E[k] || '', none)}</select></div>`, sign = (k, label, opts) => `<div><label class="f">${label}</label><select data-en="${k}">${opts.map((o) => `<option value="${o[0]}" ${(E[k] || opts[0][0]) === o[0] ? 'selected' : ''}>${o[1]}</option>`).join('')}</select></div>`;
      return `<div class="two">${one('grid', 'Moc sieci (W/kW)', g.power, '— brak —')}${one('solar', 'Produkcja PV (W/kW)', g.power, '— brak —')}${one('battery', 'Moc baterii (W/kW)', g.power, '— brak —')}${one('soc', 'Stan naładowania baterii (%)', g.soc, '— brak —')}${one('home', 'Zużycie domu (W/kW; puste = wyliczane)', g.power, '— wyliczane —')}</div>
      <div class="two">${sign('gridSign', 'Dodatnia moc sieci oznacza', [['import', 'pobór z sieci'], ['export', 'oddawanie do sieci']])}${sign('batSign', 'Dodatnia moc baterii oznacza', [['charge', 'ładowanie'], ['discharge', 'rozładowanie']])}</div>
      <div class="two">${one('solarDay', 'Produkcja PV dziś (kWh)', g.energy, '— brak —')}${one('homeDay', 'Zużycie domu dziś (kWh)', g.energy, '— brak —')}${one('gridInDay', 'Pobór z sieci dziś (kWh)', g.energy, '— brak —')}${one('gridOutDay', 'Oddanie do sieci dziś (kWh)', g.energy, '— brak —')}</div>`; }
    if (m.id === 'odkurzacz') { if (!Array.isArray(c.vacuums)) c.vacuums = (g.vacuum || []).map((x) => x.id);
      return `<label class="f">Odkurzacze w widoku</label>${(g.vacuum || []).map((x) => `<label class="c"><input type="checkbox" data-vac="${esc(x.id)}" ${c.vacuums.includes(x.id) ? 'checked' : ''}>${esc(x.name)}<small>${esc(x.id)}</small></label>`).join('') || '<div class="sub">Brak encji vacuum w Home Assistant.</div>'}<div class="sub" style="margin-top:6px">Mapę domu karta bierze automatycznie z encji image / camera tego samego urządzenia (jeśli integracja ją udostępnia).</div>`; }
    if (m.id === 'bramy') { c.covers = c.covers || []; const KS = [['curtain', 'Zasłona / roleta'], ['garage', 'Brama garażowa'], ['gate', 'Brama wjazdowa / furtka']];
      return `<label class="f">Zasłony i bramy w widoku (rodzaj i pokój – pokój pusty = „Na zewnątrz” / „Pozostałe”)</label>${(g.covers || []).map((x) => { const cv = c.covers.find((y) => y.e === x.id); return `<div class="dev"><input type="checkbox" data-cv="${esc(x.id)}" ${cv ? 'checked' : ''}><span style="flex:1;min-width:0">${esc(x.name)}<small class="id" style="display:block">${esc(x.id)}</small></span><select data-cvk="${esc(x.id)}" style="max-width:190px">${KS.map((k) => `<option value="${k[0]}" ${(cv ? cv.k : x.k) === k[0] ? 'selected' : ''}>${k[1]}</option>`).join('')}</select><input type="text" data-cvr="${esc(x.id)}" value="${esc(cv ? cv.r : (x.k === 'gate' ? '' : x.area))}" placeholder="pokój / miejsce" style="max-width:150px"></div>`; }).join('') || '<div class="sub">Brak encji cover w Home Assistant.</div>'}`; }
    if (m.id === 'guard') return `<label class="f">Dzieci z telefonem Aurora Guard (identyfikator = końcówka encji, np. „ola” dla sensor.aurora_guard_ola_status)</label>${c.guard.map((k, i) => `<div class="row"><input type="text" data-gid="${i}" value="${esc(k.id)}" placeholder="id (małe litery)" style="max-width:160px"><input type="text" data-gnm="${i}" value="${esc(k.name)}" placeholder="imię" style="max-width:200px"><button class="s d" data-grm="${i}">Usuń</button></div>`).join('')}<div class="row" style="margin-top:6px"><button class="s g" id="gadd">+ Dodaj dziecko</button></div>`;
    return '';
  };
  el.innerHTML = `<div class="sub" style="margin-bottom:10px">Podstawowy dashboard (pokoje, światła, klimat, pogoda, kalendarz, baterie, multimedia) działa bez dodatkowych integracji. Poniższe moduły są opcjonalne – włącz tylko te, które masz skonfigurowane. Przy każdym opisano, czego wymaga.</div>` + INFO.modules.map((m) => { const d = det(m.id), on = mods.includes(m.id);
    return `<div class="card" style="margin-bottom:10px"><label class="c"><input type="checkbox" data-md="${m.id}" ${on ? 'checked' : ''}><b>${esc(m.name)}</b><small>${d.ok ? '<span class="ok">wykryto w Home Assistant</span>' : '<span class="warn">nie wykryto: ' + esc(d.why || '') + '</span>'}</small></label>
      <div class="sub" style="margin:2px 0 6px 28px">${esc(m.desc)}</div><div class="sub" style="margin-left:28px;border-left:3px solid var(--a);padding-left:8px">ℹ ${esc(m.need)}</div>${on && !d.ok ? '<div class="warn" style="margin:6px 0 0 28px">Moduł jest włączony, ale wymagane elementy nie zostały wykryte – widok może być pusty, dopóki ich nie skonfigurujesz.</div>' : ''}<div style="margin-left:28px">${extra(m)}</div></div>`; }).join('');
  $$('[data-md]', el).forEach((cb) => cb.onchange = () => { const id = cb.dataset.md; D.modules = mods.filter((x) => x !== id); if (cb.checked) { D.modules.push(id); if (id === 'guard' && !c.guard.length) c.guard.push({id: '', name: ''}); } stepModules(el); });
  const cvOf = (id) => { let o = c.covers.find((y) => y.e === id); if (!o) { const x = g.covers.find((y) => y.id === id); o = {e: id, n: x.name.slice(0, 22), k: x.k, r: x.k === 'gate' ? '' : x.area}; c.covers.push(o); } return o; };
  $$('[data-cv]', el).forEach((cb) => cb.onchange = () => { c.covers = (c.covers || []).filter((y) => y.e !== cb.dataset.cv); if (cb.checked) cvOf(cb.dataset.cv); });
  $$('[data-cvk]', el).forEach((sl) => sl.onchange = () => { const cb = $(`[data-cv="${sl.dataset.cvk}"]`, el); if (cb && cb.checked) cvOf(sl.dataset.cvk).k = sl.value; });
  $$('[data-cvr]', el).forEach((i) => i.oninput = () => { const cb = $(`[data-cv="${i.dataset.cvr}"]`, el); if (cb && cb.checked) cvOf(i.dataset.cvr).r = i.value; });
  $$('[data-vac]', el).forEach((cb) => cb.onchange = () => { c.vacuums = (c.vacuums || []).filter((x) => x !== cb.dataset.vac); if (cb.checked) c.vacuums.push(cb.dataset.vac); });
  $$('[data-cl]', el).forEach((cb) => cb.onchange = () => { c.climates = (c.climates || []).filter((x) => x !== cb.dataset.cl); if (cb.checked) c.climates.push(cb.dataset.cl); });
  $$('[data-en]', el).forEach((sl) => sl.onchange = () => { c.energy = c.energy || {}; c.energy[sl.dataset.en] = sl.value; });
  $$('[data-rp]', el).forEach((cb) => cb.onchange = () => { c.radioPlayers = c.radioPlayers.filter((x) => x !== cb.dataset.rp); if (cb.checked) c.radioPlayers.push(cb.dataset.rp); });
  $$('[data-gid]', el).forEach((i) => i.oninput = () => { c.guard[+i.dataset.gid].id = i.value.toLowerCase().replace(/[^a-z0-9_]/g, ''); });
  $$('[data-gnm]', el).forEach((i) => i.oninput = () => { c.guard[+i.dataset.gnm].name = i.value; });
  $$('[data-grm]', el).forEach((b) => b.onclick = () => { c.guard.splice(+b.dataset.grm, 1); stepModules(el); });
  const ga = $('#gadd', el); if (ga) ga.onclick = () => { c.guard.push({id: '', name: ''}); stepModules(el); };
}


/* Realistyczny podglad ekranu glownego (telefon / tablet) z prawdziwymi nazwami pokoi, kolorami i motywem; wartosci liczbowe sa przykladowe */
const pvDark = (c) => { const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(c); if (!m) return true; let h = m[1]; if (h.length === 3) h = h.replace(/./g, '$&$&'); const v = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); return (v[0] * 299 + v[1] * 587 + v[2] * 114) / 1000 < 150; };
function pvTheme() { const t = (THEMES[D.theme] || THEMES.off)[1].split(','); return pvDark(t[0]) ? {bg: t[0], a: t[1], b: t[2]} : {bg: '#0b1020', a: t[0], b: t[1]}; }   /* pierwszy kolor to tlo tylko w ciemnych motywach; w pozostalych to akcenty */
function pvBlock(id, big) {
  const c = D.cfg, rooms = c.rooms || [], th = pvTheme(), tmp = (i) => (22.4 + (i * 7 % 15) / 10).toFixed(1).replace('.', ',') + '°', hum = (i) => (44 + i * 3 % 12) + '%';
  const kids = (c.guard || []).map((k) => k.name).filter(Boolean), lamps = rooms.flatMap((r) => (r.dev || []).filter((d) => /^(light|switch)\./.test(d[0])).map((d) => ({n: d[1], r: r.name}))).slice(0, big ? 8 : 6);
  const sec = (t) => `<div class="pv-sec">${esc(t)}<i></i></div>`;
  if (id === 'clock') return `<div class="pv-clock"><b>18:40</b><small>poniedziałek, 30 listopada</small></div>`;
  if (id === 'weather') return `<div class="pv-wx"><span class="pv-ic">☁</span><b>3,2°</b><small>Pochmurno</small></div>`;
  if (id === 'pulse') return `<div class="pv-pulse"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" class="tr"/><path d="M50 10 A40 40 0 0 1 90 50" class="s1"/><path d="M50 90 A40 40 0 0 1 10 50" class="s2"/><circle cx="50" cy="10" r="6"/><circle cx="90" cy="50" r="6"/><circle cx="50" cy="90" r="6"/><circle cx="10" cy="50" r="6"/></svg><div><b>2 uwagi</b><small>bateria · klimat</small></div></div>`;
  if (id === 'now') return sec('Teraz') + `<div class="pv-row warn"><i></i><div><b>Czujnik drzwi</b><small>Bateria 23%</small></div></div>` + (big ? `<div class="pv-row warn"><i></i><div><b>${esc((rooms[0] || {name: 'Salon'}).name)}: 27,1°C</b><small>Za ciepło</small></div></div>` : '');
  if (id === 'school') return sec('Szkoła') + (kids.length ? kids : ['Wiktoria', 'Michał']).slice(0, big ? 3 : 2).map((k, i) => `<div class="pv-row"><i class="ch">${esc(k[0])}</i><div><b>${['Matematyka', 'Religia', 'Język polski'][i % 3]}</b><small>Zadanie · ${esc(k)}</small></div><em>${['dziś', 'za 3 dni', 'za 7 dni'][i % 3]}</em></div>`).join('');
  if (id === 'rooms') return sec('Pokoje') + `<div class="pv-rooms ${big ? 'big' : ''}">${(rooms.length ? rooms : [{name: 'Salon', c: 'lav'}, {name: 'Kuchnia', c: 'peach'}, {name: 'Sypialnia', c: 'sky'}, {name: 'Łazienka', c: 'aqua'}]).map((r, i) => `<div class="pv-rm" style="--rc:${ROOMCC[r.c] || '#8f78e0'}"><span class="d${i % 3 === 0 ? ' on' : ''}"></span><b>${esc(r.name)}</b><span>${tmp(i)}<small>${hum(i)}</small></span></div>`).join('')}</div>`;
  if (id === 'lights') return sec('Światła') + `<div class="pv-lts">${(lamps.length ? lamps : [{n: 'Lampa', r: 'Salon'}, {n: 'Lampa', r: 'Kuchnia'}, {n: 'Taśma LED', r: 'Salon'}]).map((l, i) => `<div class="pv-lp${i === 1 ? ' on' : ''}"><b>${esc(l.n)}</b><small>${esc(l.r)}</small></div>`).join('')}</div>`;
  return `<div class="pv-row"><div><b>${esc(id)}</b></div></div>`;
}
function previewPhone(vis) {
  const th = pvTheme(), dk = pvDark(th.bg), ids = vis.filter((x) => x !== 'clock' && x !== 'weather'), head = vis.filter((x) => x === 'clock' || x === 'weather');
  return `<div class="mock pv ${dk ? '' : 'lt'}" style="--pa:${th.a};--pb:${th.b};--pbg:${th.bg}"><div class="pv-scr">${head.length ? `<div class="pv-top">${head.map((x) => pvBlock(x)).join('')}</div>` : ''}${ids.map((x) => `<div class="pv-b">${pvBlock(x)}</div>`).join('')}</div>${dockMock()}</div><div class="sub" style="text-align:center;margin-top:6px">Kolejność bloków na telefonie (przewijany ekran)</div>`;
}
function previewTablet(hide) {
  const th = pvTheme(), dk = pvDark(th.bg), L = 12, W = 1280, H = 800, R = Math.max(6, Math.min(10, Math.round(H / (W / L)))), ph = Math.max(3, R - 4), lh = Math.max(1, R - 1 - ph), wh = R >= 7 ? 2 : 1, sh = Math.max(1, Math.floor((R - wh) * 3 / 5)), nh = Math.max(1, R - wh - sh);
  const T = {weather: [0, 0, 3, wh], school: [0, wh, 3, sh], now: [0, wh + sh, 3, nh], clock: [3, 0, 6, 1], pulse: [3, 1, 6, ph], lights: [3, 1 + ph, 6, lh], rooms: [9, 0, 3, R]};
  const tiles = Object.keys(T).filter((k) => !hide.includes(k)).map((k) => { const [x, y, w, h] = T[k]; return `<div class="pv-t t-${k}${k === 'rooms' && D.ui && D.ui.roomCols === '2' ? ' rc2' : ''}" style="grid-column:${x + 1}/span ${w};grid-row:${y + 1}/span ${h}">${pvBlock(k, true)}</div>`; }).join('');
  return `<div class="mock pv tab ${dk ? '' : 'lt'}" style="--pa:${th.a};--pb:${th.b};--pbg:${th.bg}"><div class="pv-rail">${'<i></i>'.repeat(6)}<i class="o"></i></div><div class="pv-grid" style="grid-template-rows:repeat(${R},1fr)">${tiles}</div></div><div class="sub" style="text-align:center;margin-top:6px">Układ tabletu (3 kolumny, siatka automatyczna)</div>`;
}

/* 5. Ekran glowny */
function stepMain(el) {
  const B = D.blocks, nm = Object.fromEntries(INFO.blocks.map((b) => [b.id, b])), vis = B.order.filter((id) => !B.hide.includes(id));
  D.ui = Object.assign(UI0(), D.ui || {}); const nR = (D.cfg.rooms || []).length, sug = nR >= 6; if (D.ui.roomCols === '') D.ui.roomCols = sug ? '2' : '1';
  const stHtml = `<div class="card" style="margin-top:12px"><h3>Układ ekranu głównego (tablet)</h3><div class="sub" style="margin-bottom:8px"><b>Pulse</b> – klasyczny układ z pierścieniem Puls domu i dockiem z lewej. <b>Kafelki</b> – siatka kart (pogoda, światła, klimat, multimedia, brama, energia, pralka i każdy pokój), pasek stanów u góry, kolumna „Teraz” z prawej i dolny pasek nawigacji. Użytkownik może to zmienić w Ustawieniach dashboardu.</div><div class="chips"><button data-ui="style" data-v="" class="${D.ui.style === 'bento' ? '' : 'on'}">Pulse</button><button data-ui="style" data-v="bento" class="${D.ui.style === 'bento' ? 'on' : ''}">Kafelki</button></div></div>`;
  const rcHtml = stHtml + `<div class="card" style="margin-top:12px"><h3>Kafelki pokoi na tablecie</h3><div class="sub" style="margin-bottom:8px">${sug ? 'Masz ' + nR + ' pokoi – <b>zalecamy 2 kafelki w rzędzie</b>: kolumna pokoi jest wtedy szersza, a kafelki mają stałą wysokość.' : 'Przy 6 i więcej pokojach polecamy 2 kafelki w rzędzie.'}</div><div class="chips"><button data-rc2="1" class="${D.ui.roomCols === '2' ? '' : 'on'}">1 w rzędzie</button><button data-rc2="2" class="${D.ui.roomCols === '2' ? 'on' : ''}">2 w rzędzie</button></div></div>`;
  el.innerHTML = `<div class="cols"><div><div class="sub" style="margin-bottom:8px">Co ma być na ekranie głównym. Na telefonie bloki układają się jeden pod drugim w tej kolejności; na tablecie siatka jest ułożona automatycznie (ukryte bloki znikają).</div><div class="list">${B.order.map((id, i) => `<div class="it ${B.hide.includes(id) ? 'off' : ''}"><input type="checkbox" data-bt="${id}" ${B.hide.includes(id) ? '' : 'checked'}><b>${esc(nm[id].name)}</b><button class="s g" data-bu="${i}">↑</button><button class="s g" data-bd="${i}">↓</button></div>`).join('')}</div>${rcHtml}</div>
    <div class="pvs"><div><div class="pvt">Telefon</div>${previewPhone(vis)}</div><div><div class="pvt">Tablet</div>${previewTablet(B.hide)}</div></div></div>`;
  $$('[data-rc2]', el).forEach((b) => b.onclick = () => { D.ui.roomCols = b.dataset.rc2; stepMain(el); });
  $$('[data-ui]', el).forEach((b) => b.onclick = () => { D.ui[b.dataset.ui] = b.dataset.v; stepMain(el); });
  $$('[data-bt]', el).forEach((c) => c.onchange = () => { const id = c.dataset.bt; B.hide = B.hide.filter((x) => x !== id); if (!c.checked) B.hide.push(id); stepMain(el); });
  const mv = (i, d) => { const j = i + d; if (j < 0 || j >= B.order.length) return; [B.order[i], B.order[j]] = [B.order[j], B.order[i]]; stepMain(el); };
  $$('[data-bu]', el).forEach((b) => b.onclick = () => mv(+b.dataset.bu, -1)); $$('[data-bd]', el).forEach((b) => b.onclick = () => mv(+b.dataset.bd, 1));
}

/* 5. Dock i menu */
const viewMeta = () => Object.fromEntries(INFO.views.concat(INFO.dockExtra).map((v) => [v.id, v]));
function dockItems() { const N = D.nav, M = viewMeta(), seq = ['home'].concat(N.dock.slice(0, 3)), half = Math.ceil(seq.length / 2), cell = (id) => id === 'home' ? '⌂<br>Dom' : `${esc((M[id] || {name: id}).name)}`; return {seq, half, cell}; }
function dockMock() { const {seq, half, cell} = dockItems(); return `<div class="dk">${seq.slice(0, half).map((id) => `<div>${cell(id)}</div>`).join('')}<div class="o"></div>${seq.slice(half).map((id) => `<div>${cell(id)}</div>`).join('')}<div>Więcej</div></div>`; }
function stepNav(el) {
  const N = D.nav, M = viewMeta(), ok = (id) => (!modOf(id) || (D.modules || []).includes(modOf(id))) && (!CAT.views[id] || CAT.views[id].ok), why = (id) => (modOf(id) && !(D.modules || []).includes(modOf(id))) ? 'moduł wyłączony (krok Moduły)' : (CAT.views[id] || {}).why || '';
  const phoneOpts = INFO.dockExtra.concat(INFO.views.filter((v) => !['ustawienia', 'asystent', 'kalendarz'].includes(v.id)));
  const tabOpts = phoneOpts.filter((v) => v.id !== 'lights').concat([]);
  const chips = (opts, cur, key, max) => `<div class="chips">${opts.map((v) => `<button data-nk="${key}" data-id="${v.id}" class="${cur.includes(v.id) ? 'on' : ''}" ${(!ok(v.id) || (!cur.includes(v.id) && cur.length >= max)) ? 'disabled' : ''} title="${esc(ok(v.id) ? '' : why(v.id))}">${esc(v.name)}</button>`).join('')}</div>`;
  const inDock = new Set(N.dock.map((x) => x === 'events' ? 'kalendarz' : x)), inT = new Set(N.tdock.map((x) => x === 'events' ? 'kalendarz' : x));
  const menuAll = INFO.views.filter((v) => v.id !== 'ustawienia' && v.id !== 'asystent' && ok(v.id));
  const mo = N.menu.filter((id) => menuAll.some((v) => v.id === id));
  D.ui = Object.assign(UI0(), D.ui || {});
  el.innerHTML = `<div class="cols"><div><h3>Dock telefonu</h3><div class="sub" style="margin-bottom:8px">Dom jest zawsze pierwszy, a „Więcej” zawsze ostatnie. Wybierz do 3 skrótów pomiędzy.</div>${chips(phoneOpts, N.dock, 'dock', 3)}
      <div class="mock" style="margin-top:12px"><div class="sub" style="text-align:center">Kolejność</div>${dockMock()}</div>
      <div class="list" style="margin-top:8px">${N.dock.map((id, i) => `<div class="it"><b>${esc((M[id] || {name: id}).name)}</b><button class="s g" data-du="${i}">↑</button><button class="s g" data-dd="${i}">↓</button></div>`).join('')}</div></div>
    <div><h3>Pasek boczny tabletu</h3><div class="sub" style="margin-bottom:8px">Skróty po lewej stronie na tablecie (Dom, „Więcej” i Ustawienia są zawsze).</div>${chips(tabOpts, N.tdock, 'tdock', 12)}
      <div class="list" style="margin-top:8px">${N.tdock.map((id, i) => `<div class="it"><b>${esc((M[id] || {name: id}).name)}</b><button class="s g" data-tu="${i}">↑</button><button class="s g" data-td="${i}">↓</button></div>`).join('')}</div></div>
    <div><h3>Menu „Więcej”</h3><div class="sub" style="margin-bottom:8px">Widoki w menu (poza tymi, które są w docku). „Ustawienia” i „Menu HA” są zawsze na końcu.</div><div class="list">${menuAll.map((v) => `<div class="it ${mo.includes(v.id) ? '' : 'off'}"><input type="checkbox" data-mn="${v.id}" ${mo.includes(v.id) ? 'checked' : ''}><b>${esc(v.name)}</b>${inDock.has(v.id) ? '<small>w docku</small>' : inT.has(v.id) ? '<small>na pasku tabletu</small>' : ''}${mo.includes(v.id) ? `<button class="s g" data-mu="${v.id}">↑</button><button class="s g" data-md="${v.id}">↓</button>` : ''}</div>`).join('')}${INFO.views.filter((v) => !ok(v.id)).map((v) => `<div class="it off"><b>${esc(v.name)}</b><small>${esc(why(v.id))}</small></div>`).join('')}</div></div></div>`;
  $$('[data-nk]', el).forEach((b) => b.onclick = () => { const L = N[b.dataset.nk], id = b.dataset.id, i = L.indexOf(id); if (i >= 0) L.splice(i, 1); else L.push(id); stepNav(el); });
  const mv = (L, i, d) => { const j = i + d; if (j < 0 || j >= L.length) return; [L[i], L[j]] = [L[j], L[i]]; stepNav(el); };
  $$('[data-du]', el).forEach((b) => b.onclick = () => mv(N.dock, +b.dataset.du, -1)); $$('[data-dd]', el).forEach((b) => b.onclick = () => mv(N.dock, +b.dataset.dd, 1));
  $$('[data-tu]', el).forEach((b) => b.onclick = () => mv(N.tdock, +b.dataset.tu, -1)); $$('[data-td]', el).forEach((b) => b.onclick = () => mv(N.tdock, +b.dataset.td, 1));
  $$('[data-mn]', el).forEach((c) => c.onchange = () => { const id = c.dataset.mn; N.menu = N.menu.filter((x) => x !== id); if (c.checked) N.menu.push(id); stepNav(el); });
  $$('[data-mu]', el).forEach((b) => b.onclick = () => mv(N.menu, N.menu.indexOf(b.dataset.mu), -1)); $$('[data-md]', el).forEach((b) => b.onclick = () => mv(N.menu, N.menu.indexOf(b.dataset.md), 1));
}

/* 6. Zapis */
function stepSave(el) {
  const c = D.cfg, miss = [];
  if (!c.out.weather) miss.push('brak encji pogody (ekran główny pokaże „—”)'); if (!c.rooms.some((r) => r.t)) miss.push('żaden pokój nie ma czujnika temperatury');
  el.innerHTML = `<div class="card"><h3>${esc(D.name || 'Dashboard')}</h3><div class="sub">Adres: /${esc(D.path || 'aurora-' + (D.name || '').toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''))} · motyw: ${esc((THEMES[D.theme] || [D.theme])[0])}${D.scheme ? ' · kolorystyka: ' + esc(D.scheme) : ''}</div>
    <ul><li>Pokoje: ${c.rooms.map((r) => esc(r.name)).join(', ')}</li><li>Ekran główny: ${D.blocks.order.filter((x) => !D.blocks.hide.includes(x)).map((x) => esc(INFO.blocks.find((b) => b.id === x).name)).join(' → ')}</li>
    <li>Moduły opcjonalne: ${(D.modules || []).map((x) => esc((INFO.modules.find((m) => m.id === x) || {name: x}).name)).join(', ') || 'brak (dashboard podstawowy)'}</li><li>Dock telefonu: Dom, ${D.nav.dock.map((x) => esc((viewMeta()[x] || {name: x}).name)).join(', ') || '—'}, Więcej</li><li>Menu „Więcej”: ${D.nav.menu.map((x) => esc((viewMeta()[x] || {name: x}).name)).join(', ') || '—'}</li></ul>
    ${miss.length ? '<div class="warn">Uwaga: ' + miss.map(esc).join('; ') + '.</div>' : ''}</div>
    <div class="sub">Zapis utworzy (lub zaktualizuje) dashboard w Home Assistant oraz zainstaluje potrzebne karty, jeśli ich jeszcze nie ma. Po zapisie odśwież dashboard na urządzeniu.</div><div id="res"></div>`;
}
async function doSave() {
  const b = $('#save'); b.disabled = true; b.textContent = 'Zapisywanie…';
  try { const r = await api('api/save', {body: D}); D.id = r.record.id; D.path = r.record.path; $('#res').innerHTML = `<div class="card ok"><b>Gotowe.</b> Dashboard: <a href="/${esc(r.record.path)}/home" target="_top" style="color:var(--a)">/${esc(r.record.path)}</a>${r.messages.length ? '<div class="sub">' + r.messages.map(esc).join('<br>') + '</div>' : ''}</div>`; toast('Zapisano dashboard.'); b.textContent = 'Zapisz zmiany'; }
  catch (e) { $('#res').innerHTML = '<div class="card err">Błąd: ' + esc(e.message) + '</div>'; b.textContent = D.id ? 'Zapisz zmiany' : 'Utwórz dashboard'; }
  b.disabled = false;
}


/* ---------------- Urzadzenia Aurora Guard + kreator dodawania ---------------- */
let GW = null;
const slugId = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l').replace(/Ł/g, 'L').toLowerCase().replace(/[^a-z0-9_]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 20);
const idOk = (i) => /^[a-z][a-z0-9_]{1,19}$/.test(i);
async function showGuard() {
  D = null; GW = null; const app = $('#app'); app.innerHTML = '<div class="card">Wczytywanie urządzeń Guard…</div>';
  let devs; try { devs = await api('api/guard/devices'); } catch (e) { app.innerHTML = '<div class="card err">Błąd: ' + esc(e.message) + '</div>'; return; }
  const ago = (iso) => { const t = Date.parse(String(iso || '').replace(/(\d\d)(\d\d)$/, '$1:$2')); if (isNaN(t)) return '—'; const m = Math.round((Date.now() - t) / 60000); return m < 2 ? 'przed chwilą' : m < 90 ? m + ' min temu' : m < 2880 ? Math.round(m / 60) + ' godz. temu' : Math.round(m / 1440) + ' dni temu'; };
  app.innerHTML = `<h1>Urządzenia Aurora Guard</h1><div class="sub">Telefony i tablety dzieci pod kontrolą rodzica. Kreator tworzy w Home Assistancie wszystko, czego potrzebuje nowe urządzenie, i pokazuje dane do wpisania w aplikacji.</div>
    <div class="row" style="margin:14px 0"><button id="gnew">+ Dodaj urządzenie</button></div>
    <div class="grid">${devs.map((d) => `<div class="card"><h3>${esc(d.name)} <small class="sub">(${esc(d.id)})</small></h3>
      <div class="sub">${d.last_seen ? 'ostatni kontakt: ' + esc(ago(d.last_seen)) : 'brak kontaktu z aplikacją'}${d.version ? ' · v' + esc(d.version) : ''}${d.battery != null ? ' · bateria ' + esc(d.battery) + '%' : ''}</div>
      <div class="sub" style="margin-top:4px">${d.full ? '🔒 cały telefon zablokowany' : d.apps ? '🔒 blokada aplikacji' : '🔓 bez blokady'}</div>
      <div class="row" style="margin-top:10px">${d.wizard ? `<button class="s d" data-grm="${esc(d.id)}">Usuń urządzenie</button>` : '<span class="sub">dodane ręcznie – usuń w Home Assistancie</span>'}</div></div>`).join('') || '<div class="card sub">Brak urządzeń.</div>'}</div>`;
  $('#gnew').onclick = () => startGuardWizard();
  $$('[data-grm]').forEach((b) => b.onclick = async () => { const id = b.dataset.grm; if (!confirm('Usunąć urządzenie „' + id + '” razem ze wszystkimi pomocnikami, listami i automatyzacjami, które utworzył kreator? Aplikację na telefonie odinstaluj osobno.')) return; b.disabled = true; try { const r = await api('api/guard/remove', {body: {id}}); toast('Usunięto urządzenie.'); showGuard(); } catch (e) { toast('Błąd: ' + e.message); b.disabled = false; } });
}
async function startGuardWizard() {
  $('#app').innerHTML = '<div class="card">Sprawdzanie Home Assistanta…</div>';
  let o; try { o = await api('api/guard/options'); } catch (e) { toast('Błąd: ' + e.message); return showGuard(); }
  GW = {step: 1, name: '', id: '', idTouched: false, notify: (o.default_notify || []).filter((n) => o.notify.includes(n)), dashboards: o.dashboards.map((d) => d.url_path), auto: false, opt: o, res: null};
  renderGW();
}
function renderGW() {
  const W = GW, steps = ['1 · Urządzenie', '2 · Powiadomienia i dashboardy', '3 · Podsumowanie', '4 · Dane do aplikacji'], app = $('#app');
  app.innerHTML = `<h1>Nowe urządzenie Aurora Guard</h1><div class="steps">${steps.map((t, i) => `<button class="${W.step === i + 1 ? 'on' : i + 1 < W.step ? 'ok' : ''}" disabled>${t}</button>`).join('')}</div><div id="gstep"></div>
    <div class="foot"><button class="g" id="gback" ${W.step === 1 || W.step === 4 ? 'disabled' : ''}>← Wstecz</button>${W.step === 3 ? '<button id="gdo">Utwórz urządzenie</button>' : W.step === 4 ? '<button id="gdone">Zakończ</button>' : '<button id="gnext">Dalej →</button>'}</div>`;
  const el = $('#gstep');
  if (W.step === 1) {
    el.innerHTML = `<div class="card"><label class="f">Nazwa (np. imię dziecka lub „Tablet salon”)</label><input type="text" id="gn" value="${esc(W.name)}" maxlength="30" placeholder="np. Ola">
      <label class="f">Identyfikator (małe litery, cyfry i _; tworzy nazwy encji w HA)</label><input type="text" id="gi" value="${esc(W.id)}" maxlength="20" placeholder="np. ola">
      <div class="sub" id="gih" style="margin-top:6px"></div>
      <div class="sub" style="margin-top:12px">Identyfikator wpiszesz też w aplikacji na urządzeniu. Nie można go później zmienić. Istniejące urządzenia: ${W.opt.devices.map((d) => esc(d.id)).join(', ') || 'brak'}.</div></div>`;
    const gn = $('#gn'), gi = $('#gi'), hint = () => { const i = W.id; $('#gih').innerHTML = !i ? '' : !idOk(i) ? '<span class="err">Identyfikator: litera na początku, potem małe litery, cyfry lub _ (2–20 znaków).</span>' : W.opt.devices.some((d) => d.id === i) ? '<span class="err">Takie urządzenie już istnieje.</span>' : '<span class="ok">OK – encje będą miały nazwy np. input_boolean.blokada_telefon_' + esc(i) + '</span>'; };
    gn.oninput = () => { W.name = gn.value; if (!W.idTouched) { W.id = slugId(W.name); gi.value = W.id; } hint(); };
    gi.oninput = () => { W.idTouched = true; W.id = gi.value.toLowerCase().replace(/[^a-z0-9_]/g, ''); gi.value = W.id; hint(); }; hint();
  } else if (W.step === 2) {
    const o = W.opt;
    el.innerHTML = `<div class="card"><h3>Powiadomienia dla rodziców</h3><div class="sub" style="margin-bottom:6px">Na te telefony trafią prośby o czas, ostrzeżenia o ingerencji, brak kontaktu i raport tygodniowy. Zaznacz telefony <b>rodziców</b> (nie dzieci).${W.notify.length ? ' Zaznaczyłem te, które dostają już powiadomienia Aurora Guard.' : ''}</div>
      ${o.notify.map((n) => `<label class="c"><input type="checkbox" data-n="${esc(n)}" ${W.notify.includes(n) ? 'checked' : ''}>${esc(n.replace('notify.mobile_app_', ''))}<small>${esc(n)}</small></label>`).join('') || '<div class="sub warn">Nie znaleziono telefonów z aplikacją Home Assistant (notify.mobile_app_…). Powiadomienia nie zostaną utworzone.</div>'}</div>
      <div class="card"><h3>Dashboardy Aurora Pulse</h3><div class="sub" style="margin-bottom:6px">Urządzenie pojawi się w widoku Aurora Guard wybranych dashboardów.</div>
      ${o.dashboards.map((d) => `<label class="c"><input type="checkbox" data-d="${esc(d.url_path)}" ${W.dashboards.includes(d.url_path) ? 'checked' : ''}>${esc(d.title)}<small>/${esc(d.url_path)}</small></label>`).join('') || '<div class="sub">Nie znaleziono dashboardów z kartą Aurora Pulse.</div>'}</div>
      <div class="card"><label class="c"><input type="checkbox" id="gauto" ${W.auto ? 'checked' : ''}>Tryb auto (blokada do wykonania zadań)<small>tworzy listę zadań „Zadania ${esc(W.id)}” i czujnik „zadania wykonane”</small></label></div>`;
    $$('[data-n]', el).forEach((c) => c.onchange = () => { W.notify = $$('[data-n]', el).filter((x) => x.checked).map((x) => x.dataset.n); });
    $$('[data-d]', el).forEach((c) => c.onchange = () => { W.dashboards = $$('[data-d]', el).filter((x) => x.checked).map((x) => x.dataset.d); });
    $('#gauto').onchange = (e) => { W.auto = e.target.checked; };
  } else if (W.step === 3) {
    el.innerHTML = `<div class="card"><h3>${esc(W.name)} <small class="sub">(${esc(W.id)})</small></h3>
      <ul><li>27 pomocników (blokady, limity, harmonogramy, liczniki, komunikaty)</li><li>listy Local To-do: aplikacje do blokowania, dozwolone${W.auto ? ', zadania dziecka' : ''}</li><li>czujniki z webhooka: status, aplikacje, użycie, reguły, lokalizacja</li><li>${W.auto ? 9 : 8} automatyzacji (prośby o czas, ingerencja, brak kontaktu, harmonogram, limit, strefa Szkoła)</li>
      <li>powiadomienia: ${W.notify.length ? W.notify.map((n) => esc(n.replace('notify.mobile_app_', ''))).join(', ') : '<span class="warn">brak</span>'}</li><li>dashboardy: ${W.dashboards.length ? W.dashboards.map(esc).join(', ') : 'żaden'}</li></ul>
      <div class="sub">Kreator zapisze plik <code>templates/aurora_guard_${esc(W.id)}.yaml</code> i przeładuje szablony oraz automatyzacje w Home Assistancie. Nic nie jest usuwane ani nadpisywane (poza raportem tygodniowym i zerowaniem bonusu, które obejmą nowe urządzenie).</div></div><div id="gres"></div>`;
  } else {
    const r = W.res, a = r.app || {};
    el.innerHTML = `<div class="card ${r.ok ? '' : 'err'}"><h3>${r.ok ? 'Urządzenie dodane' : 'Nie udało się dokończyć'}</h3><div class="list">${r.steps.map((s) => `<div class="it"><b>${s.ok ? '✓' : '✕'} ${esc(s.t)}</b><small>${esc(s.m || '')}</small></div>`).join('')}</div></div>
      ${r.ok ? `<div class="card"><h3>Dane do wpisania w aplikacji na urządzeniu</h3>
        <ol class="sub" style="line-height:1.7;padding-left:18px"><li>Pobierz aplikację: <a href="${esc(a.apk)}" target="_blank" style="color:var(--a)">Aurora Guard (najnowsze wydanie)</a> i zainstaluj APK (może wymagać wyłączenia skanowania Play Protect).</li>
        <li>Włącz usługę dostępności Aurora Guard (lista Uprawnienia w aplikacji prowadzi do ustawień) i zezwól na dostęp do danych o użyciu.</li>
        <li>W Ustawienia (⚙) → Połączenie z HA wpisz:</li></ol>
        ${[['Adres zewnętrzny', a.url_external || 'https://twoj-adres-ha'], ['Adres wewnętrzny (Wi-Fi)', a.url_internal || ''], ['Identyfikator telefonu', a.device], ['Identyfikator webhooka', a.webhook]].map((x) => `<div class="row" style="margin:6px 0"><div style="flex:1"><div class="sub">${x[0]}</div><b style="word-break:break-all">${esc(x[1]) || '—'}</b></div>${x[1] ? `<button class="s g" data-copy="${esc(x[1])}">Kopiuj</button>` : ''}</div>`).join('')}
        <div class="sub" style="margin-top:8px"><b>Token dostępu</b> utwórz w Home Assistancie: Profil (zwykłe konto bez uprawnień administratora, najlepiej osobne dla aplikacji) → Zabezpieczenia → Długoterminowe tokeny dostępu. Webhook traktuj jak hasło.</div>
        <div class="sub" style="margin-top:8px">Po zapisaniu ustawień w aplikacji urządzenie zgłosi się w Pulse (widok Aurora Guard) po kilku minutach.</div></div>` : ''}`;
    $$('[data-copy]', el).forEach((b) => b.onclick = () => { try { navigator.clipboard.writeText(b.dataset.copy); toast('Skopiowano.'); } catch (e) { toast('Skopiuj ręcznie.'); } });
  }
  $('#gback') && ($('#gback').onclick = () => { W.step--; renderGW(); });
  const nx = $('#gnext'); if (nx) nx.onclick = () => { if (W.step === 1) { if (!W.name.trim()) return toast('Podaj nazwę urządzenia.'); if (!idOk(W.id)) return toast('Popraw identyfikator.'); if (W.opt.devices.some((d) => d.id === W.id)) return toast('Takie urządzenie już istnieje.'); } W.step++; renderGW(); };
  const dn = $('#gdone'); if (dn) dn.onclick = () => showGuard();
  const go = $('#gdo'); if (go) go.onclick = async () => { go.disabled = true; go.textContent = 'Tworzenie… (to potrwa kilkanaście sekund)'; try { W.res = await api('api/guard/create', {body: {name: W.name, id: W.id, notify: W.notify, dashboards: W.dashboards, auto_mode: W.auto}}); } catch (e) { W.res = {ok: false, steps: [{t: 'Kreator', ok: false, m: e.message}]}; } W.step = 4; renderGW(); };
}

boot().catch((e) => { $('#app').innerHTML = '<div class="card err">Błąd: ' + esc(e.message) + '</div>'; });


/* ===== Aurora 4: swobodny uklad ekranu glownego (ten sam zapis co tryb edycji w karcie; wszystkie ekrany widza zmiane od razu) ===== */
const LY_IDS = ['clock', 'weather', 'school', 'now', 'pulse', 'lights', 'rooms'];
const LY_NM = {clock: 'Zegar', weather: 'Pogoda', school: 'Szkoła', now: 'Teraz', pulse: 'Puls domu', lights: 'Światła', rooms: 'Pokoje'};
const LY_DEV = {tablet: ['Tablet', 'mdi:tablet'], desktop: ['Komputer', 'mdi:monitor'], phone: ['Telefon', 'mdi:cellphone']};
let LY = null;
function lyDef(R) {
  const ch = Math.max(2, Math.round(R * .2)), lh = Math.max(2, Math.round(R * .27)), ph = Math.max(3, R - ch - lh), wh = Math.max(2, Math.round(R * .2)), sh = Math.max(2, Math.round((R - wh) * .45)), nh = Math.max(2, R - wh - sh);
  return {weather: {x: 0, y: 0, w: 6, h: wh}, school: {x: 0, y: wh, w: 6, h: sh}, now: {x: 0, y: wh + sh, w: 6, h: nh}, clock: {x: 6, y: 0, w: 12, h: ch}, pulse: {x: 6, y: ch, w: 12, h: ph}, lights: {x: 6, y: ch + ph, w: 12, h: lh}, rooms: {x: 18, y: 0, w: 6, h: R}};
}
function lyGrid(dev) {   /* siatka 24 kolumn; liczba wierszy z proporcji ekranu (tablet: rozdzielczosc z kreatora, komputer 16:9) */
  const W = dev === 'desktop' ? 1920 : (LY.rec.w || 1280), H = dev === 'desktop' ? 1080 : (LY.rec.h || 800);
  return {cols: 24, rows: Math.max(8, Math.min(24, Math.round(24 * (H - 140) / W))), ar: W / H};
}
function lyCur(dev) {
  const V = LY.val || {}, t = V[dev];
  if (dev === 'phone') { const o = ((t && t.order) || []).filter((k) => LY_IDS.includes(k)); LY_IDS.forEach((k) => { if (!o.includes(k)) o.push(k); }); return {order: o, hide: ((t && t.hide) || []).slice()}; }
  const g = lyGrid(dev); if (t && t.blocks) { const B = JSON.parse(JSON.stringify(t.blocks)); LY_IDS.forEach((k) => { if (!B[k]) B[k] = lyDef(t.rows || g.rows)[k]; }); return {native: false, cols: t.cols || 24, rows: t.rows || g.rows, blocks: B, hide: (t.hide || []).slice(), own: true}; }
  return {native: false, cols: g.cols, rows: g.rows, blocks: lyDef(g.rows), hide: [], own: false};
}
async function showLayout(rec) {
  const app = $('#app'); app.innerHTML = '<div class="card">Wczytywanie układu…</div>';
  let v = null; try { v = (await api('api/layout?path=' + encodeURIComponent(rec.path))).value; } catch (e) { app.innerHTML = '<div class="card err">Błąd: ' + esc(e.message) + '</div>'; return; }
  LY = {rec, val: v, dev: 'tablet', hist: [], dirty: false}; LY.cur = {tablet: lyCur('tablet'), desktop: lyCur('desktop'), phone: lyCur('phone')}; lyRender();
}
function lySnap() { LY.hist.push(JSON.stringify(LY.cur)); if (LY.hist.length > 60) LY.hist.shift(); LY.dirty = true; }
function lyFits(T, k, x, y, w, h) { if (x < 0 || y < 0 || x + w > T.cols || y + h > T.rows) return false; return !Object.keys(T.blocks).some((j) => { if (j === k || T.hide.includes(j)) return false; const b = T.blocks[j]; return x < b.x + b.w && b.x < x + w && y < b.y + b.h && b.y < y + h; }); }
function lyRender() {
  const app = $('#app'), dev = LY.dev, T = LY.cur[dev], V = LY.val || {};
  const tabs = Object.keys(LY_DEV).map((d) => `<button class="s ${d === dev ? '' : 'g'}" data-ldev="${d}">${LY_DEV[d][0]}${V[d] ? ' ●' : ''}</button>`).join('');
  let body = '';
  if (dev === 'phone') body = `<div class="card lyp">${T.order.filter((k) => k !== 'weather').map((k, i, a) => `<div class="lyr${T.hide.includes(k) ? ' off' : ''}"><b>${LY_NM[k]}</b><button class="s g" data-lup="${k}"${i ? '' : ' disabled'}>↑</button><button class="s g" data-ldn="${k}"${i < a.length - 1 ? '' : ' disabled'}>↓</button><button class="s g" data-leye="${k}">${T.hide.includes(k) ? 'Pokaż' : 'Ukryj'}</button></div>`).join('')}<div class="sub" style="margin-top:8px">Pogoda na telefonie jest częścią kafelka zegara.</div></div>`;
  else { const g = lyGrid(dev), hid = LY_IDS.filter((k) => T.hide.includes(k));
    body = `${hid.length ? `<div class="row" style="margin:0 0 10px;flex-wrap:wrap;gap:6px"><span class="sub">Ukryte:</span>${hid.map((k) => `<button class="s g" data-lshow="${k}">+ ${LY_NM[k]}</button>`).join('')}</div>` : ''}
      <div class="lyc" id="lyc" style="--c:${T.cols};--r:${T.rows};aspect-ratio:${g.ar.toFixed(3)}"><div class="lyg">${'<i></i>'.repeat(T.cols * T.rows)}</div>${LY_IDS.filter((k) => !T.hide.includes(k)).map((k) => { const b = T.blocks[k]; return `<div class="lyb" data-k="${k}" style="grid-column:${b.x + 1} / span ${b.w};grid-row:${b.y + 1} / span ${b.h}"><b>${LY_NM[k]}</b><small>${b.w}×${b.h}</small><button class="lyx" data-lhide="${k}" title="Ukryj">×</button><i class="lyz"></i></div>`; }).join('')}</div>
      <div class="sub" style="margin-top:8px">Przeciągnij blok, by go przesunąć; narożnikiem zmienisz rozmiar. Siatka ${T.cols}×${T.rows}${dev === 'desktop' ? ' (ekran 16:9). Bez własnego układu komputer używa układu tabletu.' : ' (proporcje ekranu z kreatora).'}</div>`; }
  app.innerHTML = `<h1>Układ ekranu głównego · ${esc(LY.rec.name)}</h1><div class="sub">Ten sam układ zmienisz też w samym dashboardzie (Ustawienia → Edytuj układ, na komputerze klawisz E). Zapis widać od razu na wszystkich ekranach.</div>
    <div class="row" style="margin:14px 0;flex-wrap:wrap;gap:6px">${tabs}</div>${body}
    <div class="row" style="margin-top:14px;flex-wrap:wrap;gap:8px"><button class="g" id="lback">← Wróć</button><button class="g" id="lundo"${LY.hist.length ? '' : ' disabled'}>Cofnij</button>${dev === 'phone' ? '' : '<button class="g" id="ldef">Siatka domyślna</button>'}<button class="g" id="lcls">Klasyczny dla: ${LY_DEV[dev][0].toLowerCase()}</button><button id="lsave"${LY.dirty ? '' : ' disabled'}>Zapisz układ</button></div>`;
  $$('[data-ldev]').forEach((b) => b.onclick = () => { LY.dev = b.dataset.ldev; lyRender(); });
  $('#lback').onclick = () => { if (LY.dirty && !confirm('Wyjść bez zapisu zmian układu?')) return; showList(); };
  $('#lundo').onclick = () => { const h = LY.hist.pop(); if (h) { LY.cur = JSON.parse(h); lyRender(); } };
  if ($('#ldef')) $('#ldef').onclick = () => { lySnap(); T.blocks = lyDef(T.rows); T.hide = []; T.own = true; lyRender(); };
  $('#lcls').onclick = () => { lySnap(); LY.cur[dev] = dev === 'phone' ? {order: LY_IDS.slice(), hide: [], clear: true} : {native: false, cols: 24, rows: lyGrid(dev).rows, blocks: lyDef(lyGrid(dev).rows), hide: [], clear: true}; toast('Po zapisie ' + LY_DEV[dev][0].toLowerCase() + ' wróci do układu z kreatora.'); lyRender(); };
  $('#lsave').onclick = async () => {
    const out = Object.assign({}, LY.val || {});
    Object.keys(LY_DEV).forEach((d) => { const c = LY.cur[d]; if (c.clear) { delete out[d]; return; } if (d === 'phone') { if (out.phone || c.touched) out.phone = {order: c.order, hide: c.hide}; return; } if (c.own) out[d] = {native: false, cols: c.cols, rows: c.rows, blocks: c.blocks, hide: c.hide}; });
    try { const r = await api('api/layout', {body: {path: LY.rec.path, value: out}}); LY.val = r.value; LY.dirty = false; LY.hist = []; LY.cur = {tablet: lyCur('tablet'), desktop: lyCur('desktop'), phone: lyCur('phone')}; toast('Układ zapisany – ekrany już go pokazują.'); lyRender(); } catch (e) { toast('Błąd: ' + e.message); }
  };
  if (dev === 'phone') {
    const mv = (k, d) => { const vis = T.order.filter((x) => x !== 'weather'), i = vis.indexOf(k), j = i + d; if (i < 0 || j < 0 || j >= vis.length) return; lySnap(); T.touched = true; vis.splice(i, 1); vis.splice(j, 0, k); T.order = vis.concat('weather'); lyRender(); };   /* pogoda nie jest na liscie (na telefonie jest w kafelku zegara) */
    $$('[data-lup]').forEach((b) => b.onclick = () => mv(b.dataset.lup, -1)); $$('[data-ldn]').forEach((b) => b.onclick = () => mv(b.dataset.ldn, 1));
    $$('[data-leye]').forEach((b) => b.onclick = () => { lySnap(); T.touched = true; const k = b.dataset.leye; T.hide = T.hide.includes(k) ? T.hide.filter((x) => x !== k) : T.hide.concat(k); lyRender(); });
    return;
  }
  $$('[data-lhide]').forEach((b) => { b.onpointerdown = (e) => e.stopPropagation(); b.onclick = () => { lySnap(); T.own = true; T.hide.push(b.dataset.lhide); lyRender(); }; });
  $$('[data-lshow]').forEach((b) => b.onclick = () => { const k = b.dataset.lshow, bb = T.blocks[k]; lySnap(); T.own = true; T.hide = T.hide.filter((x) => x !== k);
    if (!lyFits(T, k, bb.x, bb.y, bb.w, bb.h)) { let ok = false; for (let h = bb.h; h >= 2 && !ok; h--) for (let w = bb.w; w >= 2 && !ok; w--) for (let y = 0; y + h <= T.rows && !ok; y++) for (let x = 0; x + w <= T.cols && !ok; x++) if (lyFits(T, k, x, y, w, h)) { T.blocks[k] = {x, y, w, h}; ok = true; } if (!ok) { T.hide.push(k); toast('Brak miejsca – zmniejsz inne bloki.'); } }
    lyRender(); });
  const C = $('#lyc');
  $$('.lyb', C).forEach((f) => f.onpointerdown = (ev) => {
    ev.preventDefault(); const k = f.dataset.k, r = C.getBoundingClientRect(), cw = r.width / T.cols, rh = r.height / T.rows, b0 = Object.assign({}, T.blocks[k]), rz = !!ev.target.closest('.lyz'), x0 = ev.clientX, y0 = ev.clientY; let moved = false;
    try { f.setPointerCapture(ev.pointerId); } catch (e) { /* ignore */ } f.classList.add('drag');
    f.onpointermove = (e) => { const dx = Math.round((e.clientX - x0) / cw), dy = Math.round((e.clientY - y0) / rh), b = T.blocks[k], n = rz ? {x: b0.x, y: b0.y, w: Math.max(2, b0.w + dx), h: Math.max(2, b0.h + dy)} : {x: b0.x + dx, y: b0.y + dy, w: b0.w, h: b0.h};
      if ((n.x !== b.x || n.y !== b.y || n.w !== b.w || n.h !== b.h) && lyFits(T, k, n.x, n.y, n.w, n.h)) { if (!moved) { T.blocks[k] = b0; lySnap(); moved = true; T.own = true; } T.blocks[k] = n; f.style.gridColumn = (n.x + 1) + ' / span ' + n.w; f.style.gridRow = (n.y + 1) + ' / span ' + n.h; f.querySelector('small').textContent = n.w + '×' + n.h; } };
    f.onpointerup = f.onpointercancel = () => { f.onpointermove = null; f.classList.remove('drag'); if (moved) lyRender(); };
  });
}
