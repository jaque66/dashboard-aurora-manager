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
  INFO = await api('api/info'); shellInit();
  await loadList();
  let last = ''; try { last = localStorage.getItem('am_cur') || ''; } catch (e) { /* ignore */ } CUR = LIST.find((r) => r.id === last) || LIST[0] || null;
  setTab('dash');
}

/* ---------------- lista dashboardow ---------------- */
async function showList() {
  D = null; SAVED = null; TAB = 'dash'; tabsDraw(); const app = $('#app'); app.innerHTML = '<div class="card">Wczytywanie…</div>';
  try { await loadList(true); } catch (e) { app.innerHTML = '<div class="card err">Błąd: ' + esc(e.message) + '</div>'; return; }
  app.innerHTML = `<h1>Dashboardy Aurora Pulse</h1><div class="sub">Tu tworzysz i poprawiasz dashboardy Aurora Pulse. Każdy ma własne pokoje, ekran główny, dock, menu „Więcej” i motyw.</div>
    <div class="row" style="margin:14px 0"><button id="new">+ Nowy dashboard</button></div>
    <div class="grid">${LIST.map((r) => `<div class="card pick${CUR && CUR.id === r.id ? ' sel' : ''}" data-pick="${esc(r.id)}"><h3>${esc(r.name)}</h3><div class="sub">/${esc(r.path)}${r.adopted ? ' · przejęty' : ''}${r.external ? '' : ` · ${r.rooms} pomieszczeń · motyw: ${esc((THEMES[r.theme] || [r.theme])[0])}`}${r.legacy ? ' · <span class="warn">z kreatora 2.x</span>' : ''}</div>
      ${r.external ? '<div class="sub" style="margin-top:4px">utworzony poza Managerem – przejmij go, aby edytować pokoje i elementy</div>' : ''}<div class="row" style="margin-top:10px">${r.external ? `<button class="s" data-adopt="${esc(r.path)}">Przejmij do Managera</button>` : `<button class="s" data-edit="${esc(r.id)}">Konfiguruj</button>`}<button class="s g" data-lay="${esc(r.id)}">Układ</button><a class="btn g s" href="/${esc(r.path)}/home" target="_top">Otwórz</a>${r.external ? '' : r.adopted ? `<button class="s g" data-unadopt="${esc(r.id)}" title="Usuwa tylko rekord z Managera – dashboard w Home Assistant zostaje">Odłącz</button>` : `<button class="s d" data-del="${esc(r.id)}">Usuń</button>`}</div></div>`).join('') || '<div class="card sub">Nie masz jeszcze dashboardów. Kliknij „Nowy dashboard”.</div>'}</div>
    <h2>Karty Aurory w Home Assistant</h2><div class="card" id="cardsbox"><span class="sub">Sprawdzanie…</span></div>`;
  $('#new').onclick = () => { TAB = 'cfg'; tabsDraw(); startNew(); };
  $$('[data-edit]').forEach((b) => b.onclick = (e) => { e.stopPropagation(); selectDash(b.dataset.edit); setTab('cfg'); });
  $$('[data-lay]').forEach((b) => b.onclick = (e) => { e.stopPropagation(); selectDash(b.dataset.lay); setTab('lay'); });
  $$('[data-pick]').forEach((c) => c.onclick = (e) => { if (e.target.closest('button, a')) return; selectDash(c.dataset.pick); showList(); });
  $$('[data-adopt]').forEach((b) => b.onclick = (e) => { e.stopPropagation(); adoptDash(b.dataset.adopt); });
  $$('[data-unadopt]').forEach((b) => b.onclick = async (e) => { e.stopPropagation(); const r = LIST.find((x) => x.id === b.dataset.unadopt); if (!confirm('Odłączyć „' + r.name + '” od Managera?\n\nDashboard w Home Assistant zostaje bez zmian – znika tylko z kreatora.')) return; try { await api('api/dashboards/' + encodeURIComponent(r.id) + '?ha=0', {method: 'DELETE', body: {}}); toast('Odłączono.'); showList(); } catch (x) { toast('Błąd: ' + x.message); } });
  barDraw(); canvasDraw();
  $$('[data-del]').forEach((b) => b.onclick = async () => { const r = LIST.find((x) => x.id === b.dataset.del); if (!confirm('Usunąć dashboard „' + r.name + '” z Home Assistanta i z Managera?')) return; try { await api('api/dashboards/' + encodeURIComponent(r.id) + '?ha=1', {method: 'DELETE', body: {}}); toast('Usunięto.'); showList(); } catch (e) { toast('Błąd: ' + e.message); } });
  cardsBox();
}
async function cardsBox() {
  try {
    CAT = CAT || await api('api/catalog'); const c = CAT.cards, box = $('#cardsbox'); if (!box) return;
    const row = (n, t) => { const s = c[n]; return `<div class="row"><b>${t}</b><span class="sub">${s.foreign ? 'zainstalowana inną drogą – Manager jej nie zmienia' : s.managed ? (s.current ? '<span class="ok">aktualna</span>' : '<span class="warn">jest nowsza wersja w dodatku</span>') : '<span class="warn">nie zainstalowana</span>'}</span></div>`; };
    box.innerHTML = row('aurora-pulse-card.js', 'Aurora Pulse') + row('aurora-studio-card.js', 'Aurora Studio') + '<div class="row" style="margin-top:10px"><button class="s g" id="inst">Zainstaluj / zaktualizuj karty</button></div><div class="sub" style="margin-top:6px">Karty instalują się też automatycznie przy zapisie dashboardu.</div>';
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
async function startEdit(id) { try { D = await api('api/dashboards/' + encodeURIComponent(id)); } catch (e) { return toast('Błąd: ' + e.message); } setTimeout(() => { if (D && D.id === id) D._snap = snapOf(D); }, 0); D.areas = D.areas || []; D.blocks = D.blocks || blank().blocks; D.ui = Object.assign(UI0(), D.ui || {}); D.nav = Object.assign(blank().nav, D.nav || {}); D.scheme = D.scheme || ''; if (!Array.isArray(D.modules)) { const all = [].concat(D.nav.menu || [], D.nav.dock || [], D.nav.tdock || []); D.modules = INFO.modules.filter((m) => m.views.some((v) => all.includes(v)) || (m.id === 'f1' && D.cfg.f1 && D.cfg.f1.on) || (m.id === 'guard' && (D.cfg.guard || []).length)).map((m) => m.id); } STEP = 'start'; $('#app').innerHTML = '<div class="card">Wczytywanie…</div>'; try { await loadCat(); } catch (e) { toast('Błąd: ' + e.message); return showList(); } render(); }

function render() {
  const idx = STEPS.findIndex((s) => s[0] === STEP), app = $('#app');
  app.innerHTML = `<h1>${D.id ? 'Konfiguracja: ' + esc(D.name) : 'Nowy dashboard Aurora ' + (D.ui && D.ui.style === 'studio' ? 'Studio' : 'Pulse')}</h1><div class="steps">${STEPS.map((s, i) => `<button class="${s[0] === STEP ? 'on' : i < idx ? 'ok' : ''}" data-step="${s[0]}">${s[1]}</button>`).join('')}</div><div id="step"></div>
    <div class="foot"><button class="g" id="prev" ${idx === 0 ? 'disabled' : ''}>← Wstecz</button>${STEP === 'save' ? '<button id="save">' + (D.id ? 'Zapisz zmiany' : 'Utwórz dashboard') + '</button>' : '<button id="next">Dalej →</button>'}</div>`;
  $$('[data-step]').forEach((b) => b.onclick = () => go(b.dataset.step));
  $('#prev').onclick = () => idx > 0 && go(STEPS[idx - 1][0]);
  const nx = $('#next'); if (nx) nx.onclick = () => go(STEPS[idx + 1][0]);
  const sv = $('#save'); if (sv) sv.onclick = doSave;
  ({start: stepStart, rooms: stepRooms, home: stepHome, modules: stepModules, main: stepMain, nav: stepNav, save: stepSave})[STEP]($('#step'));
  const pb = $('#pbody'); if (pb) pb.scrollTop = 0; barDraw(); canvasDraw();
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
  D.ui = Object.assign(UI0(), D.ui || {}); const sto = D.ui.style === 'studio';
  const sch = (D.theme === 'auto' || D.theme === 'off') && !sto;
  el.innerHTML = `<div class="card"><label class="f">Nazwa dashboardu</label><input type="text" id="nm" value="${esc(D.name)}" placeholder="np. Dom" maxlength="40">${D.id ? '' : `<label class="f">Adres (opcjonalnie)</label><input type="text" id="pth" value="${esc(D.path)}" placeholder="aurora-dom">`}</div>
    <h2>Styl dashboardu</h2><div class="card"><div class="th sty">${[['', 'Aurora Pulse', 'pierścień Puls domu, dock, ciemne szkło', '#0b1530,#2a5fd6,#7a3fd0'], ['studio', 'Aurora Studio', 'jasne lub ciemne karty, boczny pasek, edytor kafelków', '#eef2f7,#9cc3ea,#0f2747']].map((x) => `<button data-sty="${x[0]}" class="${(D.ui.style || '') === x[0] ? 'on' : ''}"><i style="background:${grad(x[3])}"></i><span><b>${x[1]}</b><small style="display:block;opacity:.7;font-size:11.5px;margin-top:2px">${x[2]}</small></span></button>`).join('')}</div><div class="sub" style="margin-top:8px">Styl możesz później zmienić w kroku „Ekran główny”.</div></div>
    ${D.cfg && D.id ? '' : `<h2>Obszary Home Assistanta</h2><div class="card"><div class="sub">Zaznacz pomieszczenia, które mają być w dashboardzie. Encje dobiorę automatycznie – w kolejnym kroku możesz je poprawić.</div>
      ${CAT.areas.map((a) => `<label class="c"><input type="checkbox" data-area="${esc(a.id)}" ${D.areas.includes(a.id) ? 'checked' : ''}>${esc(a.name)}<small>${a.entities.length} encji${a.outdoor ? ' · na zewnątrz: posłuży jako czujnik zewnętrzny (nie powstanie pokój)' : ''}</small></label>`).join('') || '<div class="warn">Brak obszarów z encjami – przypisz urządzenia do obszarów w Home Assistant.</div>'}</div>`}
    ${sto ? '<h2>Motyw</h2><div class="card"><div class="sub">Aurora Studio ma własny motyw jasny / ciemny / automatyczny (po zachodzie słońca ciemny) i kolory akcentu – ustawisz je w Ustawieniach na dashboardzie.</div></div>' : `<h2>Motyw</h2><div class="card"><div class="th">${INFO.themes.map((t) => `<button data-theme="${t}" class="${D.theme === t ? 'on' : ''}"><i style="background:${grad((THEMES[t] || ['', '#555,#999'])[1])}"></i><span>${esc((THEMES[t] || [t])[0])}</span></button>`).join('')}</div></div>`}
    ${sch ? `<h2>Kolorystyka</h2><div class="card"><div class="sub" style="margin-bottom:8px">Działa tylko z motywem Standardowym / Auto – pozostałe motywy mają własne kolory.</div><div class="sch">${SCHEMES.map((s) => `<button data-scheme="${s[0]}" class="${D.scheme === s[0] ? 'on' : ''}"><i style="background:${grad(s[2])}"></i><span>${esc(s[1])}</span></button>`).join('')}</div></div>` : ''}
    <div class="sub">Motyw i kolorystykę każdy użytkownik może później zmienić w Ustawieniach dashboardu na swoim urządzeniu; tu wybierasz domyślne.</div>`;
  $('#nm').oninput = (e) => { D.name = e.target.value; }; const pt = $('#pth'); if (pt) pt.oninput = (e) => { D.path = e.target.value.trim(); };
  $$('[data-area]', el).forEach((c) => c.onchange = () => { D.areas = $$('[data-area]', el).filter((x) => x.checked).map((x) => x.dataset.area); D.cfg = null; });
  $$('[data-theme]', el).forEach((b) => b.onclick = () => { D.theme = b.dataset.theme; if (!['auto', 'off'].includes(D.theme)) D.scheme = ''; stepStart(el); });
  $$('[data-scheme]', el).forEach((b) => b.onclick = () => { D.scheme = b.dataset.scheme; stepStart(el); });
  $$('[data-sty]', el).forEach((b) => b.onclick = () => { D.ui.style = b.dataset.sty; LIVE = null; render(); });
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

/* 5. Ekran glowny - Aurora Studio: podglad ukladu z kafelkow (zamiast blokow Pulse) */
function previewStudio() {
  const R = (D.cfg.rooms || []).map((r) => r.name).slice(0, 8), bx = (txt, st, sub) => `<div style="background:#16233a;border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:6px 8px;font-size:10.5px;color:#dfe9f5;overflow:hidden;${st || ''}"><b style="font-weight:600">${txt}</b>${sub ? `<div style="opacity:.6;font-size:9.5px;margin-top:2px">${sub}</div>` : ''}</div>`;
  const rc = Math.min(3, Math.max(1, R.length)), rooms = R.map((n) => bx(esc(n), '', '22,5° · 55%')).join('') || bx('Pokoje');
  const tab = `<div class="mock" style="background:#0b1220;border-radius:16px;padding:8px;display:grid;grid-template-columns:22px 1fr;gap:8px;aspect-ratio:16/10"><div style="background:#13203a;border-radius:11px;display:flex;flex-direction:column;align-items:center;gap:6px;padding:6px 0">${'<i style="width:10px;height:10px;border-radius:50%;background:#2c4a73;display:block"></i>'.repeat(7)}</div>
    <div style="display:grid;grid-template-columns:2fr 1fr;gap:6px;min-height:0"><div style="display:grid;grid-template-rows:auto auto 1fr;gap:6px;min-height:0">${bx('Baner: domek, zegar, pogoda', 'background:linear-gradient(135deg,#123058,#0d2342);min-height:34px')}<div style="display:grid;grid-template-columns:repeat(${rc},1fr);gap:5px">${rooms}</div><div style="display:grid;grid-template-columns:1fr 2fr;gap:6px">${bx('Powietrze · Guard', '', 'odkurzacz')}${bx('Światła', '', 'przełączniki')}</div></div>
      <div style="display:grid;grid-template-rows:1fr 1.4fr;gap:6px">${bx('Kalendarz', '', 'tydzień, imieniny')}${bx('Powiadomienia', '', 'alarmy, szkoła, paliwa')}</div></div></div>`;
  const ph = `<div class="mock" style="background:#0b1220;border-radius:22px;padding:8px;width:150px;margin:0 auto;display:flex;flex-direction:column;gap:6px">${bx('Baner', 'background:linear-gradient(135deg,#123058,#0d2342);min-height:40px', 'zegar, pogoda')}${bx('Powiadomienia', 'min-height:46px', '3 + Pokaż jeszcze')}<div style="display:grid;grid-template-columns:1fr 1fr;gap:5px">${R.slice(0, 4).map((n) => bx(esc(n))).join('')}</div><div style="height:16px;border-radius:9px;background:#13203a"></div></div>`;
  return `<div class="pvs"><div><div class="pvt">Telefon</div>${ph}</div><div><div class="pvt">Tablet / komputer</div>${tab}</div></div>`;
}
function stepMain(el) {
  if (D.ui && D.ui.style === 'studio') {   /* Studio: ekran glowny z kafelkow */
    el.innerHTML = `<div class="cols"><div><div class="card"><h3>Ekran główny Aurora Studio</h3><div class="sub">Ekran główny Studio składa się z kafelków. Po utworzeniu dashboardu dostaniesz gotowy układ: baner z zegarem i pogodą, kafelki wybranych pokoi, światła, powietrze, kalendarz i powiadomienia – osobno dla telefonu, tabletu i komputera.</div><div class="sub" style="margin-top:8px">Kafelki przestawisz, dodasz z katalogu i ustawisz w zakładce <b>Układ</b> (edytor w podglądzie na żywo).</div></div>
      <div class="card" style="margin-top:12px"><h3>Styl dashboardu</h3><div class="chips"><button data-ui="style" data-v="">Pulse</button><button data-ui="style" data-v="studio" class="on">Studio</button></div></div></div>${previewStudio()}</div>`;
    $$('[data-ui]', el).forEach((b) => b.onclick = () => { D.ui[b.dataset.ui] = b.dataset.v; stepMain(el); }); return;
  }
  const B = D.blocks, nm = Object.fromEntries(INFO.blocks.map((b) => [b.id, b])), vis = B.order.filter((id) => !B.hide.includes(id));
  D.ui = Object.assign(UI0(), D.ui || {}); const nR = (D.cfg.rooms || []).length, sug = nR >= 6; if (D.ui.roomCols === '') D.ui.roomCols = sug ? '2' : '1';
  const stHtml = `<div class="card" style="margin-top:12px"><h3>Styl dashboardu</h3><div class="sub" style="margin-bottom:8px"><b>Pulse</b> – klasyczny układ z pierścieniem Puls domu i dockiem. <b>Studio</b> – jasne lub ciemne karty z akcentem kolorystycznym, boczny pasek, baner z zegarem i pogodą, pokoje, światła, kalendarz i powiadomienia (osobna karta Aurora Studio).</div><div class="chips"><button data-ui="style" data-v="" class="${D.ui.style === 'studio' ? '' : 'on'}">Pulse</button><button data-ui="style" data-v="studio" class="${D.ui.style === 'studio' ? 'on' : ''}">Studio</button></div></div>`;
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
  if (D.ui && D.ui.style === 'studio') { const h3 = [...el.querySelectorAll('h3')].find((x) => /Pasek boczny tabletu/.test(x.textContent)); if (h3) h3.parentElement.innerHTML = '<h3>Pasek boczny (Studio)</h3><div class="sub">W Aurora Studio pasek boczny na tablecie i komputerze pokazuje wszystkie dostępne widoki. Kolejność i ukrywanie ikon ustawisz po utworzeniu dashboardu w zakładce <b>Układ</b> → „Pasek boczny”.</div>'; }   /* Studio: wlasny pasek boczny */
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
  try { D.touched = touchedOf(D); const r = await api('api/save', {body: D}); PVD = false; D.id = r.record.id; D.path = r.record.path; try { await loadList(); } catch (e2) { /* ignore */ } selectDash(r.record.id); LIVE = null; canvasDraw(); barStatus('Zapisano'); $('#res').innerHTML = `<div class="card ok"><b>Gotowe.</b> Dashboard: <a href="/${esc(r.record.path)}/home" target="_top" style="color:var(--a)">/${esc(r.record.path)}</a>${r.messages.length ? '<div class="sub">' + r.messages.map(esc).join('<br>') + '</div>' : ''}</div>`; toast('Zapisano dashboard.'); b.textContent = 'Zapisz zmiany'; }
  catch (e) { $('#res').innerHTML = '<div class="card err">Błąd: ' + esc(e.message) + '</div>'; b.textContent = D.id ? 'Zapisz zmiany' : 'Utwórz dashboard'; }
  b.disabled = false;
}


/* ---------------- Urzadzenia Aurora Guard + kreator dodawania ---------------- */
let GW = null;
const slugId = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l').replace(/Ł/g, 'L').toLowerCase().replace(/[^a-z0-9_]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 20);
const idOk = (i) => /^[a-z][a-z0-9_]{1,19}$/.test(i);
async function showGuard() {
  D = null; GW = null; TAB = 'guard'; tabsDraw(); barDraw(); canvasDraw(); const app = $('#app'); app.innerHTML = '<div class="card">Wczytywanie urządzeń Guard…</div>';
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
  LY = {rec, val: v, dev: DEV, hist: [], dirty: false}; LY.cur = {tablet: lyCur('tablet'), desktop: lyCur('desktop'), phone: lyCur('phone')}; lyRender();
}
function lySnap() { LY.hist.push(JSON.stringify(LY.cur)); if (LY.hist.length > 60) LY.hist.shift(); LY.dirty = true; barStatus('Niezapisane zmiany'); }
function lyFits(T, k, x, y, w, h) { if (x < 0 || y < 0 || x + w > T.cols || y + h > T.rows) return false; return !Object.keys(T.blocks).some((j) => { if (j === k || T.hide.includes(j)) return false; const b = T.blocks[j]; return x < b.x + b.w && b.x < x + w && y < b.y + b.h && b.y < y + h; }); }
function lyRender() {
  const app = $('#app'), dev = LY.dev, T = LY.cur[dev], V = LY.val || {};
  const tabs = Object.keys(LY_DEV).map((d) => `<button class="seg${d === dev ? ' on' : ''}" data-ldev="${d}">${LY_DEV[d][0]}${V[d] ? ' ●' : ''}</button>`).join('');
  let body = '';
  if (dev === 'phone') body = `<div class="card lyp">${T.order.filter((k) => k !== 'weather').map((k, i, a) => `<div class="lyr${T.hide.includes(k) ? ' off' : ''}"><b>${LY_NM[k]}</b><button class="s g" data-lup="${k}"${i ? '' : ' disabled'}>↑</button><button class="s g" data-ldn="${k}"${i < a.length - 1 ? '' : ' disabled'}>↓</button><button class="s g" data-leye="${k}">${T.hide.includes(k) ? 'Pokaż' : 'Ukryj'}</button></div>`).join('')}<div class="sub" style="margin-top:8px">Pogoda na telefonie jest częścią kafelka zegara.</div></div>`;
  else { const g = lyGrid(dev), hid = LY_IDS.filter((k) => T.hide.includes(k));
    body = `${hid.length ? `<div class="row" style="margin:0 0 10px;flex-wrap:wrap;gap:6px"><span class="sub">Ukryte:</span>${hid.map((k) => `<button class="s g" data-lshow="${k}">+ ${LY_NM[k]}</button>`).join('')}</div>` : ''}
      <div class="lyc" id="lyc" style="--c:${T.cols};--r:${T.rows};aspect-ratio:${g.ar.toFixed(3)}"><div class="lyg">${'<i></i>'.repeat(T.cols * T.rows)}</div>${LY_IDS.filter((k) => !T.hide.includes(k)).map((k) => { const b = T.blocks[k]; return `<div class="lyb" data-k="${k}" style="grid-column:${b.x + 1} / span ${b.w};grid-row:${b.y + 1} / span ${b.h}"><b>${LY_NM[k]}</b><small>${b.w}×${b.h}</small><button class="lyx" data-lhide="${k}" title="Ukryj">×</button><i class="lyz"></i></div>`; }).join('')}</div>
      <div class="sub" style="margin-top:8px">Przeciągnij blok, by go przesunąć; narożnikiem zmienisz rozmiar. Siatka ${T.cols}×${T.rows}${dev === 'desktop' ? ' (ekran 16:9). Bez własnego układu komputer używa układu tabletu.' : ' (proporcje ekranu z kreatora).'}</div>`; }
  const ctl = dev === 'phone' ? '' : (body.split('<div class="lyc"')[0] || '');
  $('#canvas').innerHTML = `<div class="lyw ${dev}">${dev === 'phone' ? body : '<div class="lyc"' + body.split('<div class="lyc"')[1]}</div>`;
  app.innerHTML = `<div class="ph2"><h2 class="pt">Układ · ${esc(LY.rec.name)}</h2><div class="segs">${tabs}</div></div>
    <div class="sub">Przeciągnij blok w podglądzie, narożnikiem zmienisz rozmiar. Układ zmieniasz tylko w Aurora Managerze; zapis widać od razu na wszystkich ekranach.</div>
    ${ctl ? '<h3 class="lbl">Ukryte bloki</h3>' + (ctl.indexOf('data-lshow') >= 0 ? ctl : '<div class="sub">Brak – wszystkie bloki są na ekranie. Ukryjesz blok krzyżykiem w jego rogu.</div>') : ''}
    <h3 class="lbl">Siatka</h3><div class="row"><button class="g" id="lundo"${LY.hist.length ? '' : ' disabled'}>${ic('undo')}Cofnij</button>${dev === 'phone' ? '' : `<button class="g" id="ldef">${ic('view-grid-outline')}Siatka domyślna</button>`}<button class="g" id="lcls">${ic('backup-restore')}Klasyczny: ${LY_DEV[dev][0].toLowerCase()}</button></div>
    <div class="sub" style="margin-top:10px">Urządzenie zmienisz też na dolnym pasku. ● = urządzenie ma własny zapisany układ.</div>
    <div class="row" style="margin-top:14px"><button id="lsave"${LY.dirty ? '' : ' disabled'}>${ic('check')}Zapisz układ</button><button class="g" id="lback">Wróć do listy</button><button class="g" id="llive">${ic('pencil-outline')}Edycja na żywo</button></div>`;
  barDraw();
  $$('[data-ldev]').forEach((b) => b.onclick = () => { LY.dev = DEV = b.dataset.ldev; lyRender(); });
  $('#lback').onclick = () => { if (LY.dirty && !confirm('Wyjść bez zapisu zmian układu?')) return; showList(); };
  if ($('#llive')) $('#llive').onclick = () => { LAYM = 'live'; layLive(); };
  $('#lundo').onclick = () => { const h = LY.hist.pop(); if (h) { LY.cur = JSON.parse(h); lyRender(); } };
  if ($('#ldef')) $('#ldef').onclick = () => { lySnap(); T.blocks = lyDef(T.rows); T.hide = []; T.own = true; lyRender(); };
  $('#lcls').onclick = () => { lySnap(); LY.cur[dev] = dev === 'phone' ? {order: LY_IDS.slice(), hide: [], clear: true} : {native: false, cols: 24, rows: lyGrid(dev).rows, blocks: lyDef(lyGrid(dev).rows), hide: [], clear: true}; toast('Po zapisie ' + LY_DEV[dev][0].toLowerCase() + ' wróci do układu z kreatora.'); lyRender(); };
  $('#lsave').onclick = async () => {
    const out = Object.assign({}, LY.val || {});
    Object.keys(LY_DEV).forEach((d) => { const c = LY.cur[d]; if (c.clear) { delete out[d]; return; } if (d === 'phone') { if (out.phone || c.touched) out.phone = {order: c.order, hide: c.hide}; return; } if (c.own) out[d] = {native: false, cols: c.cols, rows: c.rows, blocks: c.blocks, hide: c.hide}; });
    try { const r = await api('api/layout', {body: {path: LY.rec.path, value: out}}); LY.val = r.value; LY.dirty = false; LY.hist = []; LY.cur = {tablet: lyCur('tablet'), desktop: lyCur('desktop'), phone: lyCur('phone')}; toast('Układ zapisany – ekrany już go pokazują.'); barStatus('Zapisano'); lyRender(); } catch (e) { toast('Błąd: ' + e.message); }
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


/* ===== Aurora Manager 4.1: powloka w stylu edytora (podglad + zadokowany panel z zakladkami + dolny pasek) ===== */
const ICO = {"eye-outline": "M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9M12,4.5C17,4.5 21.27,7.61 23,12C21.27,16.39 17,19.5 12,19.5C7,19.5 2.73,16.39 1,12C2.73,7.61 7,4.5 12,4.5M3.18,12C4.83,15.36 8.24,17.5 12,17.5C15.76,17.5 19.17,15.36 20.82,12C19.17,8.64 15.76,6.5 12,6.5C8.24,6.5 4.83,8.64 3.18,12Z", "eye-off-outline": "M2,5.27L3.28,4L20,20.72L18.73,22L15.65,18.92C14.5,19.3 13.28,19.5 12,19.5C7,19.5 2.73,16.39 1,12C1.69,10.24 2.79,8.69 4.19,7.46L2,5.27M12,9A3,3 0 0,1 15,12C15,12.35 14.94,12.69 14.83,13L11,9.17C11.31,9.06 11.65,9 12,9M12,4.5C17,4.5 21.27,7.61 23,12C22.18,14.08 20.79,15.88 19,17.19L17.58,15.76C18.94,14.82 20.06,13.54 20.82,12C19.17,8.64 15.76,6.5 12,6.5C10.91,6.5 9.84,6.68 8.84,7L7.3,5.47C8.74,4.85 10.33,4.5 12,4.5M3.18,12C4.83,15.36 8.24,17.5 12,17.5C12.69,17.5 13.37,17.43 14,17.29L11.72,15C10.29,14.85 9.15,13.71 9,12.28L5.6,8.87C4.61,9.72 3.78,10.78 3.18,12Z", "refresh": "M17.65,6.35C16.2,4.9 14.21,4 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20C15.73,20 18.84,17.45 19.73,14H17.65C16.83,16.33 14.61,18 12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6C13.66,6 15.14,6.69 16.22,7.78L13,11H20V4L17.65,6.35Z", "backup-restore": "M12,3A9,9 0 0,0 3,12H0L4,16L8,12H5A7,7 0 0,1 12,5A7,7 0 0,1 19,12A7,7 0 0,1 12,19C10.5,19 9.09,18.5 7.94,17.7L6.5,19.14C8.04,20.3 9.94,21 12,21A9,9 0 0,0 21,12A9,9 0 0,0 12,3M14,12A2,2 0 0,0 12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12Z", "monitor": "M21,16H3V4H21M21,2H3C1.89,2 1,2.89 1,4V16A2,2 0 0,0 3,18H10V20H8V22H16V20H14V18H21A2,2 0 0,0 23,16V4C23,2.89 22.1,2 21,2Z", "home-variant-outline": "M9,13H15V19H18V10L12,5.5L6,10V19H9V13M4,21V9L12,3L20,9V21H4Z", "pencil-outline": "M14.06,9L15,9.94L5.92,19H5V18.08L14.06,9M17.66,3C17.41,3 17.15,3.1 16.96,3.29L15.13,5.12L18.88,8.87L20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18.17,3.09 17.92,3 17.66,3M14.06,6.19L3,17.25V21H6.75L17.81,9.94L14.06,6.19Z", "plus": "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z", "view-dashboard-outline": "M19,5V7H15V5H19M9,5V11H5V5H9M19,13V19H15V13H19M9,17V19H5V17H9M21,3H13V9H21V3M11,3H3V13H11V3M21,11H13V21H21V11M11,15H3V21H11V15Z", "view-grid-outline": "M3 11H11V3H3M5 5H9V9H5M13 21H21V13H13M15 15H19V19H15M3 21H11V13H3M5 15H9V19H5M13 3V11H21V3M19 9H15V5H19Z", "tablet": "M19,18H5V6H19M21,4H3C1.89,4 1,4.89 1,6V18A2,2 0 0,0 3,20H21A2,2 0 0,0 23,18V6C23,4.89 22.1,4 21,4Z", "puzzle-outline": "M22,13.5C22,15.26 20.7,16.72 19,16.96V20A2,2 0 0,1 17,22H13.2V21.7A2.7,2.7 0 0,0 10.5,19C9,19 7.8,20.21 7.8,21.7V22H4A2,2 0 0,1 2,20V16.2H2.3C3.79,16.2 5,15 5,13.5C5,12 3.79,10.8 2.3,10.8H2V7A2,2 0 0,1 4,5H7.04C7.28,3.3 8.74,2 10.5,2C12.26,2 13.72,3.3 13.96,5H17A2,2 0 0,1 19,7V10.04C20.7,10.28 22,11.74 22,13.5M17,15H18.5A1.5,1.5 0 0,0 20,13.5A1.5,1.5 0 0,0 18.5,12H17V7H12V5.5A1.5,1.5 0 0,0 10.5,4A1.5,1.5 0 0,0 9,5.5V7H4V9.12C5.76,9.8 7,11.5 7,13.5C7,15.5 5.75,17.2 4,17.88V20H6.12C6.8,18.25 8.5,17 10.5,17C12.5,17 14.2,18.25 14.88,20H17V15Z", "dock-left": "M20 4H4A2 2 0 0 0 2 6V18A2 2 0 0 0 4 20H20A2 2 0 0 0 22 18V6A2 2 0 0 0 20 4M20 18H9V6H20Z", "dock-bottom": "M20 4H4A2 2 0 0 0 2 6V18A2 2 0 0 0 4 20H20A2 2 0 0 0 22 18V6A2 2 0 0 0 20 4M20 13H4V6H20Z", "delete-outline": "M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19M8,9H16V19H8V9M15.5,4L14.5,3H9.5L8.5,4H5V6H19V4H15.5Z", "dock-right": "M20 4H4A2 2 0 0 0 2 6V18A2 2 0 0 0 4 20H20A2 2 0 0 0 22 18V6A2 2 0 0 0 20 4M15 18H4V6H15Z", "palette-outline": "M12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2C17.5,2 22,6 22,11A6,6 0 0,1 16,17H14.2C13.9,17 13.7,17.2 13.7,17.5C13.7,17.6 13.8,17.7 13.8,17.8C14.2,18.3 14.4,18.9 14.4,19.5C14.5,20.9 13.4,22 12,22M12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20C12.3,20 12.5,19.8 12.5,19.5C12.5,19.3 12.4,19.2 12.4,19.1C12,18.6 11.8,18.1 11.8,17.5C11.8,16.1 12.9,15 14.3,15H16A4,4 0 0,0 20,11C20,7.1 16.4,4 12,4M6.5,10C7.3,10 8,10.7 8,11.5C8,12.3 7.3,13 6.5,13C5.7,13 5,12.3 5,11.5C5,10.7 5.7,10 6.5,10M9.5,6C10.3,6 11,6.7 11,7.5C11,8.3 10.3,9 9.5,9C8.7,9 8,8.3 8,7.5C8,6.7 8.7,6 9.5,6M14.5,6C15.3,6 16,6.7 16,7.5C16,8.3 15.3,9 14.5,9C13.7,9 13,8.3 13,7.5C13,6.7 13.7,6 14.5,6M17.5,10C18.3,10 19,10.7 19,11.5C19,12.3 18.3,13 17.5,13C16.7,13 16,12.3 16,11.5C16,10.7 16.7,10 17.5,10Z", "open-in-new": "M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z", "cog-outline": "M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10M10,22C9.75,22 9.54,21.82 9.5,21.58L9.13,18.93C8.5,18.68 7.96,18.34 7.44,17.94L4.95,18.95C4.73,19.03 4.46,18.95 4.34,18.73L2.34,15.27C2.21,15.05 2.27,14.78 2.46,14.63L4.57,12.97L4.5,12L4.57,11L2.46,9.37C2.27,9.22 2.21,8.95 2.34,8.73L4.34,5.27C4.46,5.05 4.73,4.96 4.95,5.05L7.44,6.05C7.96,5.66 8.5,5.32 9.13,5.07L9.5,2.42C9.54,2.18 9.75,2 10,2H14C14.25,2 14.46,2.18 14.5,2.42L14.87,5.07C15.5,5.32 16.04,5.66 16.56,6.05L19.05,5.05C19.27,4.96 19.54,5.05 19.66,5.27L21.66,8.73C21.79,8.95 21.73,9.22 21.54,9.37L19.43,11L19.5,12L19.43,13L21.54,14.63C21.73,14.78 21.79,15.05 21.66,15.27L19.66,18.73C19.54,18.95 19.27,19.04 19.05,18.95L16.56,17.95C16.04,18.34 15.5,18.68 14.87,18.93L14.5,21.58C14.46,21.82 14.25,22 14,22H10M11.25,4L10.88,6.61C9.68,6.86 8.62,7.5 7.85,8.39L5.44,7.35L4.69,8.65L6.8,10.2C6.4,11.37 6.4,12.64 6.8,13.8L4.68,15.36L5.43,16.66L7.86,15.62C8.63,16.5 9.68,17.14 10.87,17.38L11.24,20H12.76L13.13,17.39C14.32,17.14 15.37,16.5 16.14,15.62L18.57,16.66L19.32,15.36L17.2,13.81C17.6,12.64 17.6,11.37 17.2,10.2L19.31,8.65L18.56,7.35L16.15,8.39C15.38,7.5 14.32,6.86 13.12,6.62L12.75,4H11.25Z", "shield-account-outline": "M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,3.18L19,6.3V11.22C19,12.92 18.5,14.65 17.65,16.17C16,14.94 13.26,14.5 12,14.5C10.74,14.5 8,14.94 6.35,16.17C5.5,14.65 5,12.92 5,11.22V6.3L12,3.18M12,6A3.5,3.5 0 0,0 8.5,9.5A3.5,3.5 0 0,0 12,13A3.5,3.5 0 0,0 15.5,9.5A3.5,3.5 0 0,0 12,6M12,8A1.5,1.5 0 0,1 13.5,9.5A1.5,1.5 0 0,1 12,11A1.5,1.5 0 0,1 10.5,9.5A1.5,1.5 0 0,1 12,8M12,16.5C13.57,16.5 15.64,17.11 16.53,17.84C15.29,19.38 13.7,20.55 12,21C10.3,20.55 8.71,19.38 7.47,17.84C8.37,17.11 10.43,16.5 12,16.5Z", "cellphone": "M17,19H7V5H17M17,1H7C5.89,1 5,1.89 5,3V21A2,2 0 0,0 7,23H17A2,2 0 0,0 19,21V3C19,1.89 18.1,1 17,1Z", "check": "M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z", "undo": "M12.5,8C9.85,8 7.45,9 5.6,10.6L2,7V16H11L7.38,12.38C8.77,11.22 10.54,10.5 12.5,10.5C16.04,10.5 19.05,12.81 20.1,16L22.47,15.22C21.08,11.03 17.15,8 12.5,8Z"};
Object.assign(ICO, {"home-clock-outline": "M16.5 16.25L19.36 17.94L18.61 19.16L15 17V12H16.5V16.25M23 16C23 19.87 19.87 23 16 23C13.62 23 11.53 21.81 10.26 20H4V12H1L11 3L18 9.29C20.89 10.15 23 12.83 23 16M9.29 18C9.11 17.37 9 16.7 9 16C9 12.54 11.5 9.68 14.8 9.11L11 5.69L6 10.19V18H9.29M21 16C21 13.24 18.76 11 16 11S11 13.24 11 16 13.24 21 16 21 21 18.76 21 16Z", "view-dashboard-outline": "M19,5V7H15V5H19M9,5V11H5V5H9M19,13V19H15V13H19M9,17V19H5V17H9M21,3H13V9H21V3M11,3H3V13H11V3M21,11H13V21H21V11M11,15H3V21H11V15Z", "alarm-light-outline": "M6,6.9L3.87,4.78L5.28,3.37L7.4,5.5L6,6.9M13,1V4H11V1H13M20.13,4.78L18,6.9L16.6,5.5L18.72,3.37L20.13,4.78M4.5,10.5V12.5H1.5V10.5H4.5M19.5,10.5H22.5V12.5H19.5V10.5M6,20H18A2,2 0 0,1 20,22H4A2,2 0 0,1 6,20M12,5A6,6 0 0,1 18,11V19H6V11A6,6 0 0,1 12,5M12,7A4,4 0 0,0 8,11V17H16V11A4,4 0 0,0 12,7Z", "clock-outline": "M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z", "weather-partly-cloudy": "M12.74,5.47C15.1,6.5 16.35,9.03 15.92,11.46C17.19,12.56 18,14.19 18,16V16.17C18.31,16.06 18.65,16 19,16A3,3 0 0,1 22,19A3,3 0 0,1 19,22H6A4,4 0 0,1 2,18A4,4 0 0,1 6,14H6.27C5,12.45 4.6,10.24 5.5,8.26C6.72,5.5 9.97,4.24 12.74,5.47M11.93,7.3C10.16,6.5 8.09,7.31 7.31,9.07C6.85,10.09 6.93,11.22 7.41,12.13C8.5,10.83 10.16,10 12,10C12.7,10 13.38,10.12 14,10.34C13.94,9.06 13.18,7.86 11.93,7.3M13.55,3.64C13,3.4 12.45,3.23 11.88,3.12L14.37,1.82L15.27,4.71C14.76,4.29 14.19,3.93 13.55,3.64M6.09,4.44C5.6,4.79 5.17,5.19 4.8,5.63L4.91,2.82L7.87,3.5C7.25,3.71 6.65,4.03 6.09,4.44M18,9.71C17.91,9.12 17.78,8.55 17.59,8L19.97,9.5L17.92,11.73C18.03,11.08 18.05,10.4 18,9.71M3.04,11.3C3.11,11.9 3.24,12.47 3.43,13L1.06,11.5L3.1,9.28C3,9.93 2.97,10.61 3.04,11.3M19,18H16V16A4,4 0 0,0 12,12A4,4 0 0,0 8,16H6A2,2 0 0,0 4,18A2,2 0 0,0 6,20H19A1,1 0 0,0 20,19A1,1 0 0,0 19,18Z", "lightbulb-group-outline": "M7 19A2.93 2.93 0 0 0 7.17 20H6A1 1 0 0 1 5 19V18H7M10 19A1 1 0 0 0 11 20H13A1 1 0 0 0 14 19V18H10M4 16A1 1 0 0 0 5 17H7V14.88A6.92 6.92 0 0 1 5 10A6.79 6.79 0 0 1 5.68 7A4 4 0 0 0 4 14.45M17 19A2.93 2.93 0 0 1 16.83 20H18A1 1 0 0 0 19 19V18H17M17 10A5 5 0 0 1 15 14V16A1 1 0 0 1 14 17H10A1 1 0 0 1 9 16V14A5 5 0 1 1 17 10M15 10A3 3 0 1 0 11 12.82V15H13V12.82A3 3 0 0 0 15 10M18.32 7A6.79 6.79 0 0 1 19 10A6.92 6.92 0 0 1 17 14.88V17H19A1 1 0 0 0 20 16V14.45A4 4 0 0 0 18.32 7Z", "sofa-outline": "M21 9V7C21 5.35 19.65 4 18 4H14C13.23 4 12.53 4.3 12 4.78C11.47 4.3 10.77 4 10 4H6C4.35 4 3 5.35 3 7V9C1.35 9 0 10.35 0 12V17C0 18.65 1.35 20 3 20V22H5V20H19V22H21V20C22.65 20 24 18.65 24 17V12C24 10.35 22.65 9 21 9M14 6H18C18.55 6 19 6.45 19 7V9.78C18.39 10.33 18 11.12 18 12V14H13V7C13 6.45 13.45 6 14 6M5 7C5 6.45 5.45 6 6 6H10C10.55 6 11 6.45 11 7V14H6V12C6 11.12 5.61 10.33 5 9.78V7M22 17C22 17.55 21.55 18 21 18H3C2.45 18 2 17.55 2 17V12C2 11.45 2.45 11 3 11S4 11.45 4 12V16H20V12C20 11.45 20.45 11 21 11S22 11.45 22 12V17Z", "home-heart": "M2,12L12,3L22,12H19V20H5V12H2M12,18L12.72,17.34C15.3,15 17,13.46 17,11.57C17,10.03 15.79,8.82 14.25,8.82C13.38,8.82 12.55,9.23 12,9.87C11.45,9.23 10.62,8.82 9.75,8.82C8.21,8.82 7,10.03 7,11.57C7,13.46 8.7,15 11.28,17.34L12,18Z", "bell-outline": "M10 21H14C14 22.1 13.1 23 12 23S10 22.1 10 21M21 19V20H3V19L5 17V11C5 7.9 7 5.2 10 4.3V4C10 2.9 10.9 2 12 2S14 2.9 14 4V4.3C17 5.2 19 7.9 19 11V17L21 19M17 11C17 8.2 14.8 6 12 6S7 8.2 7 11V18H17V11Z", "calendar-month-outline": "M7 11H9V13H7V11M21 5V19C21 20.11 20.11 21 19 21H5C3.89 21 3 20.1 3 19V5C3 3.9 3.9 3 5 3H6V1H8V3H16V1H18V3H19C20.11 3 21 3.9 21 5M5 7H19V5H5V7M19 19V9H5V19H19M15 13V11H17V13H15M11 13V11H13V13H11M7 15H9V17H7V15M15 17V15H17V17H15M11 17V15H13V17H11Z", "robot-vacuum": "M12,2C14.65,2 17.19,3.06 19.07,4.93L17.65,6.35C16.15,4.85 14.12,4 12,4C9.88,4 7.84,4.84 6.35,6.35L4.93,4.93C6.81,3.06 9.35,2 12,2M3.66,6.5L5.11,7.94C4.39,9.17 4,10.57 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,10.57 19.61,9.17 18.88,7.94L20.34,6.5C21.42,8.12 22,10.04 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12C2,10.04 2.58,8.12 3.66,6.5M12,6A6,6 0 0,1 18,12C18,13.59 17.37,15.12 16.24,16.24L14.83,14.83C14.08,15.58 13.06,16 12,16C10.94,16 9.92,15.58 9.17,14.83L7.76,16.24C6.63,15.12 6,13.59 6,12A6,6 0 0,1 12,6M12,8A1,1 0 0,0 11,9A1,1 0 0,0 12,10A1,1 0 0,0 13,9A1,1 0 0,0 12,8Z", "leaf": "M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z", "shield-lock-outline": "M21,11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1L21,5V11M12,21C15.75,20 19,15.54 19,11.22V6.3L12,3.18L5,6.3V11.22C5,15.54 8.25,20 12,21M14.8,11V9.5C14.8,8.1 13.4,7 12,7C10.6,7 9.2,8.1 9.2,9.5V11C8.6,11 8,11.6 8,12.2V15.7C8,16.4 8.6,17 9.2,17H14.7C15.4,17 16,16.4 16,15.8V12.3C16,11.6 15.4,11 14.8,11M13.5,11H10.5V9.5C10.5,8.7 11.2,8.2 12,8.2C12.8,8.2 13.5,8.7 13.5,9.5V11Z", "school-outline": "M12 3L1 9L5 11.18V17.18L12 21L19 17.18V11.18L21 10.09V17H23V9L12 3M18.82 9L12 12.72L5.18 9L12 5.28L18.82 9M17 16L12 18.72L7 16V12.27L12 15L17 12.27V16Z", "gas-station": "M18,10A1,1 0 0,1 17,9A1,1 0 0,1 18,8A1,1 0 0,1 19,9A1,1 0 0,1 18,10M12,10H6V5H12M19.77,7.23L19.78,7.22L16.06,3.5L15,4.56L17.11,6.67C16.17,7 15.5,7.93 15.5,9A2.5,2.5 0 0,0 18,11.5C18.36,11.5 18.69,11.42 19,11.29V18.5A1,1 0 0,1 18,19.5A1,1 0 0,1 17,18.5V14C17,12.89 16.1,12 15,12H14V5C14,3.89 13.1,3 12,3H6C4.89,3 4,3.89 4,5V21H14V13.5H15.5V18.5A2.5,2.5 0 0,0 18,21A2.5,2.5 0 0,0 20.5,18.5V9C20.5,8.31 20.22,7.68 19.77,7.23Z", "lightning-bolt-circle": "M11.5,20L16.36,10.27H13V4L8,13.73H11.5V20M12,2C14.75,2 17.1,3 19.05,4.95C21,6.9 22,9.25 22,12C22,14.75 21,17.1 19.05,19.05C17.1,21 14.75,22 12,22C9.25,22 6.9,21 4.95,19.05C3,17.1 2,14.75 2,12C2,9.25 3,6.9 4.95,4.95C6.9,3 9.25,2 12,2Z", "curtains": "M23 3H1V1H23V3M2 22H6C6 19 4 17 4 17C10 13 11 4 11 4H2V22M22 4H13C13 4 14 13 20 17C20 17 18 19 18 22H22V4Z", "thermostat": "M16.95,16.95L14.83,14.83C15.55,14.1 16,13.1 16,12C16,11.26 15.79,10.57 15.43,10L17.6,7.81C18.5,9 19,10.43 19,12C19,13.93 18.22,15.68 16.95,16.95M12,5C13.57,5 15,5.5 16.19,6.4L14,8.56C13.43,8.21 12.74,8 12,8A4,4 0 0,0 8,12C8,13.1 8.45,14.1 9.17,14.83L7.05,16.95C5.78,15.68 5,13.93 5,12A7,7 0 0,1 12,5M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12C22,6.47 17.5,2 12,2Z", "play-box-outline": "M19,19H5V5H19M19,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3M10,8V16L15,12L10,8Z", "cctv": "M6.03 12.03L8.03 15.5L5.5 18.68L2 12.62L6.03 12.03M17 18V15.29C17.88 14.9 18.5 14.03 18.5 13C18.5 12.43 18.3 11.9 17.97 11.5L19.94 10.35C20.95 9.76 21.3 8.47 20.71 7.46L19.33 5.06C18.74 4.05 17.45 3.7 16.44 4.28L8.31 9C7.36 9.53 7.03 10.75 7.58 11.71L9.08 14.31C9.63 15.26 10.86 15.59 11.81 15.04L13.69 13.96C13.94 14.55 14.41 15.03 15 15.29V18C15 19.1 15.9 20 17 20H22V18H17Z", "toggle-switch-outline": "M17 6H7C3.69 6 1 8.69 1 12S3.69 18 7 18H17C20.31 18 23 15.31 23 12S20.31 6 17 6M17 16H7C4.79 16 3 14.21 3 12S4.79 8 7 8H17C19.21 8 21 9.79 21 12S19.21 16 17 16M17 9C15.34 9 14 10.34 14 12S15.34 15 17 15 20 13.66 20 12 18.66 9 17 9Z", "gesture-tap-button": "M13 5C15.21 5 17 6.79 17 9C17 10.5 16.2 11.77 15 12.46V11.24C15.61 10.69 16 9.89 16 9C16 7.34 14.66 6 13 6S10 7.34 10 9C10 9.89 10.39 10.69 11 11.24V12.46C9.8 11.77 9 10.5 9 9C9 6.79 10.79 5 13 5M20 20.5C19.97 21.32 19.32 21.97 18.5 22H13C12.62 22 12.26 21.85 12 21.57L8 17.37L8.74 16.6C8.93 16.39 9.2 16.28 9.5 16.28H9.7L12 18V9C12 8.45 12.45 8 13 8S14 8.45 14 9V13.47L15.21 13.6L19.15 15.79C19.68 16.03 20 16.56 20 17.14V20.5M20 2H4C2.9 2 2 2.9 2 4V12C2 13.11 2.9 14 4 14H8V12L4 12L4 4H20L20 12H18V14H20V13.96L20.04 14C21.13 14 22 13.09 22 12V4C22 2.9 21.11 2 20 2Z", "gauge": "M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12C20,14.4 19,16.5 17.3,18C15.9,16.7 14,16 12,16C10,16 8.2,16.7 6.7,18C5,16.5 4,14.4 4,12A8,8 0 0,1 12,4M14,5.89C13.62,5.9 13.26,6.15 13.1,6.54L11.81,9.77L11.71,10C11,10.13 10.41,10.6 10.14,11.26C9.73,12.29 10.23,13.45 11.26,13.86C12.29,14.27 13.45,13.77 13.86,12.74C14.12,12.08 14,11.32 13.57,10.76L13.67,10.5L14.96,7.29L14.97,7.26C15.17,6.75 14.92,6.17 14.41,5.96C14.28,5.91 14.15,5.89 14,5.89M10,6A1,1 0 0,0 9,7A1,1 0 0,0 10,8A1,1 0 0,0 11,7A1,1 0 0,0 10,6M7,9A1,1 0 0,0 6,10A1,1 0 0,0 7,11A1,1 0 0,0 8,10A1,1 0 0,0 7,9M17,9A1,1 0 0,0 16,10A1,1 0 0,0 17,11A1,1 0 0,0 18,10A1,1 0 0,0 17,9Z", "chart-line": "M16,11.78L20.24,4.45L21.97,5.45L16.74,14.5L10.23,10.75L5.46,19H22V21H2V3H4V17.54L9.5,8L16,11.78Z", "account-group-outline": "M12,5A3.5,3.5 0 0,0 8.5,8.5A3.5,3.5 0 0,0 12,12A3.5,3.5 0 0,0 15.5,8.5A3.5,3.5 0 0,0 12,5M12,7A1.5,1.5 0 0,1 13.5,8.5A1.5,1.5 0 0,1 12,10A1.5,1.5 0 0,1 10.5,8.5A1.5,1.5 0 0,1 12,7M5.5,8A2.5,2.5 0 0,0 3,10.5C3,11.44 3.53,12.25 4.29,12.68C4.65,12.88 5.06,13 5.5,13C5.94,13 6.35,12.88 6.71,12.68C7.08,12.47 7.39,12.17 7.62,11.81C6.89,10.86 6.5,9.7 6.5,8.5C6.5,8.41 6.5,8.31 6.5,8.22C6.2,8.08 5.86,8 5.5,8M18.5,8C18.14,8 17.8,8.08 17.5,8.22C17.5,8.31 17.5,8.41 17.5,8.5C17.5,9.7 17.11,10.86 16.38,11.81C16.5,12 16.63,12.15 16.78,12.3C16.94,12.45 17.1,12.58 17.29,12.68C17.65,12.88 18.06,13 18.5,13C18.94,13 19.35,12.88 19.71,12.68C20.47,12.25 21,11.44 21,10.5A2.5,2.5 0 0,0 18.5,8M12,14C9.66,14 5,15.17 5,17.5V19H19V17.5C19,15.17 14.34,14 12,14M4.71,14.55C2.78,14.78 0,15.76 0,17.5V19H3V17.07C3,16.06 3.69,15.22 4.71,14.55M19.29,14.55C20.31,15.22 21,16.06 21,17.07V19H24V17.5C24,15.76 21.22,14.78 19.29,14.55M12,16C13.53,16 15.24,16.5 16.23,17H7.77C8.76,16.5 10.47,16 12,16Z", "shield-home-outline": "M21,11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1L21,5V11M12,21C15.75,20 19,15.54 19,11.22V6.3L12,3.18L5,6.3V11.22C5,15.54 8.25,20 12,21M11,14H13V17H16V12H18L12,7L6,12H8V17H11V14", "tune-vertical": "M7 3H5V9H7V3M19 3H17V13H19V3M3 13H5V21H7V13H9V11H3V13M15 7H13V3H11V7H9V9H15V7M11 21H13V11H11V21M15 15V17H17V21H19V17H21V15H15Z", "format-list-checks": "M3,5H9V11H3V5M5,7V9H7V7H5M11,7H21V9H11V7M11,15H21V17H11V15M5,20L1.5,16.5L2.91,15.09L5,17.17L9.59,12.59L11,14L5,20Z", "timer-outline": "M12,20A7,7 0 0,1 5,13A7,7 0 0,1 12,6A7,7 0 0,1 19,13A7,7 0 0,1 12,20M19.03,7.39L20.45,5.97C20,5.46 19.55,5 19.04,4.56L17.62,6C16.07,4.74 14.12,4 12,4A9,9 0 0,0 3,13A9,9 0 0,0 12,22C17,22 21,17.97 21,13C21,10.88 20.26,8.93 19.03,7.39M11,14H13V8H11M15,1H9V3H15V1Z", "text-box-outline": "M5,3C3.89,3 3,3.89 3,5V19C3,20.11 3.89,21 5,21H19C20.11,21 21,20.11 21,19V5C21,3.89 20.11,3 19,3H5M5,5H19V19H5V5M7,7V9H17V7H7M7,11V13H17V11H7M7,15V17H14V15H7Z", "magnify": "M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z", "chevron-up": "M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z", "chevron-down": "M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z", "close": "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z", "content-save-outline": "M17 3H5C3.89 3 3 3.9 3 5V19C3 20.1 3.89 21 5 21H19C20.1 21 21 20.1 21 19V7L17 3M19 19H5V5H16.17L19 7.83V19M12 12C10.34 12 9 13.34 9 15S10.34 18 12 18 15 16.66 15 15 13.66 12 12 12M6 6H15V10H6V6Z", "restore": "M13,3A9,9 0 0,0 4,12H1L4.89,15.89L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3Z", "content-copy": "M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z", "plus-box-multiple-outline": "M18 11H15V14H13V11H10V9H13V6H15V9H18M20 4V16H8V4H20M20 2H8C6.9 2 6 2.9 6 4V16C6 17.11 6.9 18 8 18H20C21.11 18 22 17.11 22 16V4C22 2.9 21.11 2 20 2M4 6H2V20C2 21.11 2.9 22 4 22H18V20H4V6Z"});   /* ikony katalogu kafelkow Studio (Material Design Icons, Apache 2.0) */
const ic = (n) => ICO[n] ? `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICO[n]}"/></svg>` : '';
const TABS = [['dash', 'Dashboardy', 'view-dashboard-outline'], ['cfg', 'Konfiguracja', 'cog-outline'], ['lay', 'Układ', 'view-grid-outline'], ['guard', 'Guard', 'shield-account-outline'], ['cards', 'Karty', 'puzzle-outline']];
const DEVS = {tablet: ['Tablet', 'tablet', 1280, 800], desktop: ['Komputer', 'monitor', 1920, 1080], phone: ['Telefon', 'cellphone', 390, 844]};
let TAB = 'dash', DEV = 'tablet', CUR = null, LIVE = null, STAT = '';
function shellInit() {
  let dk = 'right'; try { dk = localStorage.getItem('am_dock') || 'right'; } catch (e) { /* ignore */ } dockSet(dk);
  try { DEV = localStorage.getItem('am_dev') || 'tablet'; } catch (e) { /* ignore */ } if (!DEVS[DEV]) DEV = 'tablet';
  tabsDraw(); barDraw(); new ResizeObserver(() => fitLive()).observe($('#stage'));
}
function dockSet(d) { document.body.classList.remove('dock-left', 'dock-right', 'dock-bottom'); document.body.classList.add('dock-' + d); try { localStorage.setItem('am_dock', d); } catch (e) { /* ignore */ } setTimeout(fitLive, 50); }
function selectDash(id) { CUR = LIST.find((r) => r.id === id) || CUR; try { localStorage.setItem('am_cur', CUR ? CUR.id : ''); } catch (e) { /* ignore */ } }
function tabsDraw() { const t = $('#tabs'); if (!t) return; t.innerHTML = TABS.map((x) => `<button class="${TAB === x[0] ? 'on' : ''}" data-tab="${x[0]}">${ic(x[2])}<span>${x[1]}</span></button>`).join('') + `<span class="ver">v${esc(INFO.version)}</span>`;
  $$('[data-tab]', t).forEach((b) => b.onclick = () => setTab(b.dataset.tab)); }
async function setTab(t) {
  if (PVD || PICK) { PVD = false; pickSet(false); LIVE = null; }   /* niezapisany szkic w podgladzie - wroc do zapisanej wersji */
  if (TAB === 'lay' && t !== 'lay') LIVE = null;
  TAB = t; tabsDraw(); const app = $('#app');
  if (t === 'dash') return showList();
  if (t === 'cfg') { if (D && (!D.id || (CUR && D.id === CUR.id))) return render(); if (CUR && CUR.external) { D = null; app.innerHTML = `<h2 class="pt">Konfiguracja</h2><div class="card"><b>${esc(CUR.name)}</b> powstał poza Aurora Managerem. Po <b>przejęciu</b> edytujesz w kreatorze jego pokoje, urządzenia, moduły, dock i motyw – z podglądem na żywo. Zapis zmienia tylko kartę Aurory i tylko to, co zmienisz; reszta dashboardu zostaje, a poprzednia wersja trafia do kopii.</div><div class="row"><button id="cfgadopt">${ic('check')}Przejmij do Managera</button><button class="g" id="cfglay">${ic('view-grid-outline')}Tylko układ</button></div>`; $('#cfgadopt').onclick = () => adoptDash(CUR.path); $('#cfglay').onclick = () => setTab('lay'); barDraw(); return canvasDraw(); } if (!CUR) { app.innerHTML = '<div class="card">Nie masz jeszcze dashboardu.</div>'; return startNew(); } app.innerHTML = '<div class="card">Wczytywanie konfiguracji…</div>'; await loadCat().catch(() => {}); return startEdit(CUR.id); }
  if (t === 'lay') { if (!CUR) { app.innerHTML = '<div class="card">Najpierw utwórz dashboard (zakładka Dashboardy).</div>'; barDraw(); return canvasDraw(); } return LAYM === 'live' ? layLive() : showLayout(CUR); }
  if (t === 'guard') return showGuard();
  if (t === 'cards') { D = null; app.innerHTML = `<h2 class="pt">Karty i kopie</h2><div class="sub">Karty Aurory, których potrzebują dashboardy, oraz kopie zapasowe ustawień.</div><h3 class="lbl">Karty w Home Assistant</h3><div class="card" id="cardsbox"><span class="sub">Sprawdzanie…</span></div><h3 class="lbl">Kopie zapasowe</h3><div class="card"><div class="sub" style="margin-bottom:10px">Kopie konfiguracji dashboardów i przywracanie.</div><a class="btn g" href="manager/">${ic('backup-restore')}Otwórz kopie zapasowe</a></div>`; cardsBox(); barDraw(); return canvasDraw(); }
}
function barStatus(s) { STAT = s; const e = $('#bstat'); if (e) e.textContent = s; }
function barDraw() {
  const b = $('#bar'); if (!b) return; const ll = TAB === 'lay' && LAYM === 'live', lay = TAB === 'lay' && LAYM !== 'live' && LY, cfg = TAB === 'cfg' && D, can = ll || (lay ? LY.dirty : !!cfg);
  b.innerHTML = `<button class="done" id="bsave"${can ? '' : ' disabled'}>${ic('check')}${cfg && !D.id ? 'Utwórz' : 'Zapisz'}</button>
    <button id="bundo" title="Cofnij"${ll || (lay && LY.hist.length) ? '' : ' disabled'}>${ic('undo')}</button>${cfg && D.cfg ? `<button id="bpick" class="${PICK ? 'on' : ''}" title="Wskaż element w podglądzie">${ic('pencil-outline')}Wskaż</button>` : ''}
    <select id="bdash" title="Dashboard">${LIST.map((r) => `<option value="${esc(r.id)}"${CUR && CUR.id === r.id ? ' selected' : ''}>${esc(r.name)}</option>`).join('') || '<option>— brak dashboardów —</option>'}</select>
    <select id="bdev" title="Urządzenie">${Object.keys(DEVS).map((d) => `<option value="${d}"${d === DEV ? ' selected' : ''}>${DEVS[d][0]}</option>`).join('')}</select>
    <span class="docks">${['left', 'bottom', 'right'].map((d) => `<button data-dock="${d}" class="${document.body.classList.contains('dock-' + d) ? 'on' : ''}" title="Panel: ${({left: 'z lewej', bottom: 'na dole', right: 'z prawej'})[d]}">${ic('dock-' + d)}</button>`).join('')}</span>
    ${CUR ? `<a class="btn g" id="bopen" href="/${esc(CUR.path)}/home" target="_top" title="Otwórz dashboard">${ic('open-in-new')}</a>` : ''}<span id="bstat">${esc(STAT)}</span>`;
  $('#bsave').onclick = async () => { if (ll) return edCard('save'); if (lay) return $('#lsave') && $('#lsave').click(); if (cfg) { if (STEP !== 'save') await go('save'); if ($('#save')) doSave(); } };
  $('#bundo').onclick = () => { if (ll) return edCard('undo'); if (lay && $('#lundo')) $('#lundo').click(); };
  if ($('#bpick')) $('#bpick').onclick = () => pickSet(!PICK);
  $('#bdash').onchange = (e) => { selectDash(e.target.value); LIVE = null; if (TAB === 'cfg') { D = null; setTab('cfg'); } else if (TAB === 'lay') setTab('lay'); else { if (TAB === 'dash') showList(); canvasDraw(); barDraw(); } };
  $('#bdev').onchange = (e) => { DEV = e.target.value; try { localStorage.setItem('am_dev', DEV); } catch (x) { /* ignore */ } if (TAB === 'lay' && LAYM === 'live') return layLive(); if (TAB === 'lay' && LY) { LY.dev = DEV; lyRender(); } else canvasDraw(); };
  $$('[data-dock]', b).forEach((x) => x.onclick = () => { dockSet(x.dataset.dock); barDraw(); });
}
/* podglad: zywy dashboard (prawdziwa karta z danymi z HA) w ramce urzadzenia; nowy, niezapisany dashboard - podglad schematyczny */
function canvasDraw() {
  const c = $('#canvas'); if (!c || (TAB === 'lay' && LAYM !== 'live')) return;
  if (D && !D.id && D.cfg && STEP !== 'start' && LIST.length) { const sto = !!(D.ui && D.ui.style === 'studio'), host = LIST.find((x) => !!x.studio === sto) || LIST[0], key = 'draft|' + host.path + '|' + DEV;   /* szkic Studio w dashboardzie z karta Studio, Pulse w Pulse */ if (LIVE !== key || !c.querySelector('iframe')) { LIVE = key; const d = DEVS[DEV]; c.innerHTML = `<div class="devf ${DEV}"><div class="devs" style="width:${d[2]}px;height:${d[3]}px"><iframe src="/${esc(host.path)}/home?device=${DEV}" title="Podgląd szkicu"></iframe></div><div class="devl">${ic(d[1])}Szkic: ${esc(D.name || 'nowy dashboard')} · ${d[0]} · przed utworzeniem</div></div>`; const f = c.querySelector('iframe'); f.onload = () => { hideSide(f); pvQueue(); }; } fitLive(); return pvQueue(); }
  if (D && !D.id) { if (STEP === 'start' || !D.cfg) { c.innerHTML = `<div class="ph">${ic('view-dashboard-outline')}<b>Nowy dashboard</b><span>Podgląd pojawi się po wybraniu pokoi.</span></div>`; LIVE = null; return; }
    const vis = D.blocks.order.filter((id) => !D.blocks.hide.includes(id)); c.innerHTML = `<div class="schem ${DEV}">${DEV === 'phone' ? previewPhone(vis) : previewTablet(D.blocks.hide)}<div class="sub" style="text-align:center;margin-top:8px">Podgląd schematyczny – prawdziwy dashboard zobaczysz po zapisie.</div></div>`; LIVE = null; return; }
  if (!CUR) { c.innerHTML = `<div class="ph">${ic('view-dashboard-outline')}<b>Brak dashboardu</b><span>Utwórz pierwszy dashboard w zakładce Dashboardy.</span></div>`; LIVE = null; return; }
  const key = CUR.path + '|' + DEV; if (LIVE === key && c.querySelector('iframe')) return fitLive(); LIVE = key; const d = DEVS[DEV];
  c.innerHTML = `<div class="devf ${DEV}"><div class="devs" style="width:${d[2]}px;height:${d[3]}px"><iframe src="/${esc(CUR.path)}/home?device=${DEV}" title="Podgląd ${esc(CUR.name)}"></iframe></div><div class="devl">${ic(d[1])}${esc(CUR.name)} · ${d[0]} · na żywo</div></div>`;
  const f = c.querySelector('iframe'); f.onload = () => { hideSide(f); PVC = null; if (TAB === 'cfg' && D && D.cfg) pvQueue(); if (TAB === 'lay' && LAYM === 'live') edOpenSoon(); }; fitLive();
  if (TAB === 'cfg' && D && D.cfg) pvQueue();
}
function fitLive() { const s = $('#stage'), w = s && s.querySelector('.devs'); if (!w) return; const d = DEVS[DEV], k = DEV === 'phone' ? Math.min((s.clientWidth - 16) / d[2], (s.clientHeight - 40) / d[3], 1) : (s.clientWidth - 16) / d[2];   /* tablet / komputer: zawsze cala dostepna szerokosc (proporcje ekranu zachowane, przy niskim oknie podglad sie przewija) */   /* tablet / komputer: podglad na cala dostepna szerokosc (takze powiekszony) */ w.style.transform = 'scale(' + Math.max(.15, k) + ')'; w.parentNode.style.width = (d[2] * k) + 'px'; w.parentNode.style.height = (d[3] * k + 30) + 'px'; }
/* w podgladzie chowamy pasek boczny Home Assistanta (tylko w tej ramce, bez zmiany ustawien uzytkownika) */
function hideSide(f) {
  /* straznik adresu: polecenia Browser Mod (np. „przejdz na strone”) trafiaja tez do HA w ramce podgladu - wracamy na podgladany dashboard */
  if (!f.__amWatch) { const want = '/' + ((f.getAttribute('src') || '').split('/')[1] || ''); f.__amWatch = setInterval(() => { if (!f.isConnected) { clearInterval(f.__amWatch); return; } try { const p = f.contentWindow.location.pathname; if (want.length > 1 && p !== want && !p.startsWith(want + '/')) { PVC = null; f.contentWindow.location.replace(f.getAttribute('src')); } } catch (e) { /* ignore */ } }, 1500); }
  let n = 0; const t = setInterval(() => { n++; try {
  const d = f.contentDocument, ha = d && d.querySelector('home-assistant'), mn = ha && ha.shadowRoot && ha.shadowRoot.querySelector('home-assistant-main'), r = mn && mn.shadowRoot, dr = r && r.querySelector('ha-drawer');
  if (dr && dr.shadowRoot) { const add = (root, css) => { if (root.querySelector('#amhide')) return; const s = d.createElement('style'); s.id = 'amhide'; s.textContent = css; root.appendChild(s); };
    add(r, 'ha-sidebar{display:none!important}'); add(dr.shadowRoot, '.mdc-drawer{display:none!important}.mdc-drawer-app-content{margin-left:0!important;padding-left:0!important;width:100%!important;--mdc-drawer-width:0px}'); dr.style.setProperty('--mdc-drawer-width', '0px'); clearInterval(t); } } catch (e) { clearInterval(t); } if (n > 60) clearInterval(t); }, 400); }

async function loadList() { const own = await api('api/dashboards'); let ext = []; try { ext = await api('api/dashboards/external'); } catch (e) { /* ignore */ } LIST = own.concat(ext); }


/* ===== Aurora Manager 4.2: edycja z podgladem na zywo ===== */
let PVD = false, PVC = null, PVT = null, PICK = false, LAYM = 'live';
const SNAPK = ['nav', 'blocks', 'theme', 'scheme', 'modules', 'ui'];
function snapOf(d) { const o = {}; SNAPK.forEach((k) => { o[k] = JSON.stringify(d[k] === undefined ? null : d[k]); }); return o; }
function touchedOf(d) { const s = d._snap; if (!s) return SNAPK.slice(); return SNAPK.filter((k) => JSON.stringify(d[k] === undefined ? null : d[k]) !== s[k]); }
/* karta Aurory w ramce podgladu (ten sam adres co Manager - dostep bezposredni) */
function pvCard() {
  const f = $('#canvas iframe'); if (!f) return null; if (PVC && PVC.isConnected) return PVC;
  try { const find = (root) => { const x = root.querySelector('aurora-pulse-card, aurora-studio-card'); if (x) return x; for (const e of root.querySelectorAll('*')) { if (e.shadowRoot) { const y = find(e.shadowRoot); if (y) return y; } } return null; }; PVC = f.contentDocument ? find(f.contentDocument) : null; } catch (e) { PVC = null; }
  return PVC;
}
/* szkic z kreatora -> prawdziwa karta w podgladzie (bez zapisu); odswiezane po kazdej zmianie w panelu */
function pvQueue() { if (TAB !== 'cfg' || !D || !D.cfg) return; clearTimeout(PVT); PVT = setTimeout(pvApply, 450); }
async function pvApply(n) {
  const card = pvCard(); if (!card || !card._hass) { if ((n || 0) < 40) PVT = setTimeout(() => pvApply((n || 0) + 1), 500); return; }
  let conf; try { conf = await api('api/preview', {body: Object.assign({}, D, {touched: touchedOf(D), name: D.name || 'Podgląd'})}); } catch (e) { return barStatus('Podgląd: ' + e.message); }
  if (TAB !== 'cfg' || !D) return; if (!D.id) conf = Object.assign({}, conf, {draft: true}); const key = JSON.stringify(conf); if (card.__amKey === key) return; card.__amKey = key;
  try { const h = card._hass; card.setConfig(conf); card.hass = h; PVD = true; barStatus(D.id ? 'Podgląd zmian – niezapisane' : 'Podgląd szkicu'); if (PICK) pickStyle(true); } catch (e) { barStatus('Podgląd: ' + e.message); }
}
document.addEventListener('change', (e) => { if (e.target.closest && e.target.closest('#app')) pvQueue(); }, true);
document.addEventListener('input', (e) => { if (e.target.closest && e.target.closest('#app')) pvQueue(); }, true);
document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('#app')) pvQueue(); }, true);
/* Wskaz element: klik w podgladzie otwiera jego ustawienia w panelu */
const PICK_SEL = '[data-a="room"][data-r], [data-e], #wxt, #hero, #schl, #chips, #sect, #pulse, #dock, #bnav, .bn-c';
function pickStyle(on) { const c = pvCard(); if (!c || !c.shadowRoot) return; let s = c.shadowRoot.getElementById('ampick'); if (!on) { if (s) s.remove(); return; } if (!s) { s = document.createElement('style'); s.id = 'ampick'; c.shadowRoot.appendChild(s); }
  s.textContent = PICK_SEL.split(', ').join(':hover, ') + ':hover { outline: 2px solid #7aa2ff !important; outline-offset: 3px; cursor: crosshair !important; border-radius: 16px; } #root { cursor: crosshair; }'; }
function pickSet(on) {
  PICK = !!on; const c = pvCard(); pickStyle(PICK);
  if (c && c.shadowRoot && !c.__amPick) { c.__amPick = (ev) => { if (!PICK) return; ev.preventDefault(); ev.stopPropagation(); ev.stopImmediatePropagation(); pickHit(ev); }; c.shadowRoot.addEventListener('click', c.__amPick, true); }
  if (PICK && !c) toast('Podgląd jeszcze się wczytuje…'); barDraw();
}
async function pickHit(ev) {
  const t = ev.composedPath ? ev.composedPath()[0] : ev.target, el = t && t.closest ? t : null; if (!el || !D || !D.cfg) return;
  const R = D.cfg.rooms || [], rm = el.closest('[data-a="room"][data-r]'), en = el.closest('[data-e]');
  let i = -1;
  if (rm) i = R.findIndex((r) => (r.id || '') === rm.dataset.r || slugId(r.name) === rm.dataset.r);
  if (i < 0 && en) { const e = en.dataset.e; i = R.findIndex((r) => (r.dev || []).some((d) => d[0] === e) || (r.mp || []).includes(e) || [r.t, r.h, r.lux, r.occ, r.climate].includes(e)); }
  if (i >= 0) { await go('rooms'); const rows = $$('.room'); rows.forEach((x) => x.classList.toggle('open', +x.dataset.i === i)); const row = rows.find((x) => +x.dataset.i === i); if (row) row.scrollIntoView({block: 'start', behavior: 'smooth'}); return toast('Pokój: ' + R[i].name); }
  if (el.closest('#dock, #bnav')) { await go('nav'); return toast('Dock i menu'); }
  if (el.closest('#wxt, #hero, #schl, #chips, #sect, #pulse, .bn-c')) { await go('home'); const pos = el.closest('#chips, #sect, #pulse') ? $$('#app h2').find((h) => /sprawdza/i.test(h.textContent)) : $$('#app h2')[0]; if (pos) pos.scrollIntoView({block: 'start', behavior: 'smooth'}); return toast(el.closest('#chips, #sect, #pulse') ? 'Alarmy i uwagi (Teraz, Puls domu)' : 'Pogoda i dom'); }
  toast('Ten element nie ma osobnych ustawień – wybierz pokój, światło, pogodę, Teraz albo dock.');
}
/* przejecie dashboardu spoza Managera */
async function adoptDash(path) {
  if (!confirm('Przejąć dashboard /' + path + ' do Aurora Managera?\n\nKreator będzie mógł zmieniać jego pokoje, urządzenia, moduły, dock i motyw. Zapis zmienia tylko kartę Aurory i tylko to, co zmienisz; poprzednia wersja trafia do kopii.')) return;
  try { const r = await api('api/adopt', {body: {path}}); await loadList(); selectDash(r.record.id); toast('Przejęto – możesz edytować.'); LIVE = null; setTab('cfg'); } catch (e) { toast('Błąd: ' + e.message); }
}
/* Uklad: tryb edycji samej karty w zywym podgladzie */
function layLive() {
  const app = $('#app'); LIVE = null; canvasDraw();
  app.innerHTML = `<div class="ph2"><h2 class="pt">Układ · ${esc(CUR.name)}</h2><div class="segs">${Object.keys(DEVS).map((d) => `<button class="seg${d === DEV ? ' on' : ''}" data-ldv="${d}">${DEVS[d][0]}</button>`).join('')}</div></div>
    <div class="sub">Edytujesz w podglądzie na żywo: każdy pokój i każde światło to osobny kafelek. Przeciągnij kafelek, narożnikiem zmienisz rozmiar, <b>kliknij kafelek</b>, by wybrać, co na nim widać. Zapis (dolny pasek) widać od razu na wszystkich ekranach.</div>
    <h3 class="lbl">Widok do ułożenia</h3><select id="lyview"><option value="home">Ekran główny</option></select>
    <div class="sub" style="margin-top:6px">Pokój możesz ułożyć wspólnie dla wszystkich pokoi albo osobno („Tylko: …” na pasku edycji). Bez zapisanego układu widok wygląda jak dotąd.</div>
    <div id="tilebox"></div><div id="phlist"></div>
    <div class="row" style="margin-top:12px"><button id="lyreopen">${ic('pencil-outline')}Edytuj w podglądzie</button></div>`;
  lyViews();
  $$('[data-ldv]').forEach((b) => b.onclick = () => { DEV = b.dataset.ldv; try { localStorage.setItem('am_dev', DEV); } catch (e) { /* ignore */ } layLive(); });
  $('#lyreopen').onclick = () => edOpenSoon(); $('#lyview').onchange = () => { svPanel(); tilePanel(); edOpenSoon(); }; 
  barDraw();
}
function edOpenSoon(n) {
  { const sv0 = ($('#lyview') || {}).value || 'home', f0 = $('#canvas iframe'); let onSv0 = false; try { onSv0 = /\/wygaszacz\/?$/.test(f0.contentWindow.location.pathname); } catch (e) { onSv0 = false; }   /* powrot z podgladu wygaszacza: najpierw przejdz na /home (na stronie wygaszacza nie ma karty dashboardu) */
    if (f0 && onSv0 && sv0 !== 'saver') { PVC = null; f0.contentWindow.location.replace('/' + CUR.path + '/home?device=' + DEV); return setTimeout(() => edOpenSoon(), 2500); } }
  const c = pvCard(); if (!c || !c._hass || !c._built) { if ((n || 0) < 40) setTimeout(() => edOpenSoon((n || 0) + 1), 500); return; }
  c._edExt = DEV === 'phone'; c._edOnDraw = () => { phList(); tilePanel(); }; const rt = c.shadowRoot.getElementById('root'); if (rt) rt.classList.toggle('edext', c._edExt);   /* telefon: lista kolejnosci w panelu Managera, nie w podgladzie */
  const sv = ($('#lyview') || {}).value || 'home', f = $('#canvas iframe'), onSv = (() => { try { return /\/wygaszacz\/?$/.test(f.contentWindow.location.pathname); } catch (e) { return false; } })();
  if (sv === 'saver') return svOpenSoon(f, onSv);
  if (onSv) { PVC = null; f.contentWindow.location.replace('/' + CUR.path + '/home?device=' + DEV); return setTimeout(() => edOpenSoon(), 2500); }
  if (/^sv:|^svnew$|^svroom:/.test(sv) && c._pStudio && c._pStudio() && c._stEdOpen) {   /* wlasny widok Studio z kafelkow (takze widok pokoju) */
    const rid = /^svroom:/.test(sv) ? sv.slice(7) : '', vid = rid ? c._pStoRoomVid(rid) : sv === 'svnew' ? 'v' + Date.now().toString(36).slice(-6) : sv.slice(3), init = rid ? c._pStoRoomView(rid) : null, dv = DEV === 'phone' ? 'phone' : DEV === 'desktop' ? 'desktop' : 'tablet'; if (c._ved) c._pVEdClose(); if (c._stEd && c._stEd.vid !== vid) c._stEdAct('cancel');
    c._edExt = true; c._edOnDraw = stPanel; c._pOpen('studiov', vid); setTimeout(() => { if (!c._stEd) c._stEdOpen(dv, vid, init); c._pVRender(true); stPanel(); const s2 = $('#lyview'); if (s2 && sv === 'svnew') { const o = document.createElement('option'); o.value = 'sv:' + vid; o.textContent = 'Nowy widok'; s2.querySelector('option[value="svnew"]').before(o); s2.value = 'sv:' + vid; } barStatus('Edycja widoku Studio w podglądzie'); }, 700); return; }
  if (c._stEd && c._stEd.vid) c._stEdAct('cancel');
  if (sv !== 'home') { if (c._ed) c._pEdClose(); if (c._ved) c._pVEdClose(); const [k, a] = sv.split(':'); c._pOpen(k, a); setTimeout(() => { if (c._vw && !c._ved) c._pVEdOpen(); barStatus('Edycja widoku w podglądzie'); }, 900); return; }
  if (c._ved) c._pVEdClose(); if (c._vw) c._pCloseV();
  if (typeof c._stEdOpen === 'function' && c._pStudio && c._pStudio()) { c._edExt = true; c._edOnDraw = stPanel; if (!c._stEd) c._stEdOpen(DEV === 'phone' ? 'phone' : DEV === 'desktop' ? 'desktop' : 'tablet'); barStatus('Edycja kafelków Studio w podglądzie'); return; }   /* Aurora Studio */
  if (!c._ed) c._pEdOpen(); if (!c.__amEdHook) { c.__amEdHook = 1; const o = c._pEdClose.bind(c); c._pEdClose = () => { o(); barStatus('Układ zapisany lub zamknięty'); }; } barStatus('Edycja układu w podglądzie'); }
function edCard(a) { const sc = pvSaver(), c = pvCard(), b = (sc && sc._sed && sc.shadowRoot.querySelector('#edbar [data-sed="' + a + '"]')) || (c && c.shadowRoot && c.shadowRoot.querySelector('#edbar [data-ed="' + a + '"], #edbar [data-ved="' + a + '"], #edbar [data-bed="' + a + '"]')); if (b && !b.disabled) b.click(); else if (a === 'save') toast('Brak zmian do zapisania'); }

/* lista widokow do ulozenia: pokoje i widoki odczytane z karty w podgladzie */
function lyViews(n) {
  const sel = $('#lyview'), c = pvCard(); if (!sel) return; if (!c || !c._built || !c.shadowRoot.querySelector('[data-a="room"][data-r]')) { if ((n || 0) < 40) setTimeout(() => lyViews((n || 0) + 1), 600); return; }
  const cur = sel.value, seen = new Set(), rooms = [];
  c.shadowRoot.querySelectorAll('[data-a="room"][data-r]').forEach((x) => { const id = x.dataset.r; if (seen.has(id)) return; seen.add(id); const b = x.querySelector('b, .rn'); rooms.push([id, (b && b.textContent.trim()) || id]); });
  const skip = ['tv', 'radio', 'asystent', 'pokoj', 'ustawienia'], vs = (INFO.views || []).filter((v) => !skip.includes(v.id));
  const sto = !!(c._pStudio && c._pStudio() && c._pStoRoomVid);   /* Studio: pokoje i widoki z kafelkow; bez edytora widokow Pulse */
  sel.innerHTML = `<option value="home">Ekran główny</option><optgroup label="Pokoje${sto ? ' (z kafelków)' : ''}">${rooms.map((r) => `<option value="${sto ? 'svroom' : 'pokoj'}:${esc(r[0])}">Pokój: ${esc(r[1])}</option>`).join('')}</optgroup>${sto ? '' : `<optgroup label="Widoki">${vs.map((v) => `<option value="${esc(v.id)}">${esc(v.name)}</option>`).join('')}<option value="ustawienia">Ustawienia</option></optgroup>`}${c._pStoViews ? `<optgroup label="Widoki Studio (z kafelków)">${c._pStoViews().filter((v) => !v.room).map((v) => `<option value="sv:${esc(v.id)}">${esc(v.name)}</option>`).join('')}<option value="svnew">+ Nowy widok Studio…</option></optgroup>` : ''}<optgroup label="Wygaszacz"><option value="saver">Wygaszacz ekranu</option></optgroup>`;
  if ([...sel.options].some((o) => o.value === cur)) sel.value = cur;
}

/* wygaszacz: edycja w podgladzie (widok /wygaszacz), tworzenie widoku, adres dla aplikacji kiosku */
function pvSaver() { const f = $('#canvas iframe'); if (!f) return null; try { const find = (root) => { const x = root.querySelector('aurora-pulse-saver-card, aurora-studio-saver-card'); if (x) return x; for (const e of root.querySelectorAll('*')) { if (e.shadowRoot) { const y = find(e.shadowRoot); if (y) return y; } } return null; }; return f.contentDocument ? find(f.contentDocument) : null; } catch (e) { return null; } }
async function svPanel() {
  const box = $('#svbox'); if (box) box.remove(); if ((($('#lyview') || {}).value) !== 'saver' || !CUR) return;
  const d = document.createElement('div'); d.id = 'svbox'; d.className = 'card'; d.style.marginTop = '12px'; d.innerHTML = '<span class="sub">Sprawdzanie wygaszacza…</span>'; $('#lyview').after(d);
  let info; try { info = await api('api/saver?path=' + encodeURIComponent(CUR.path)); } catch (e) { d.innerHTML = '<span class="err">Błąd: ' + esc(e.message) + '</span>'; return; }
  const url = location.origin + '/' + CUR.path + '/wygaszacz';
  d.innerHTML = info.has ? `<b>Wygaszacz jest gotowy</b><div class="sub" style="margin:6px 0">Adres do aplikacji kiosku (np. Kiosk Satellite, Fully Kiosk) – otwierany po bezczynności; dotknięcie wraca do dashboardu:</div><div class="row"><input type="text" readonly value="${esc(url)}" id="svurl"><button class="g s" id="svcopy">Kopiuj</button></div><div class="sub" style="margin-top:6px">Na telefonach wygaszacz się nie pokazuje (od razu wraca do dashboardu).</div>${info.legacy ? `<div class="card" style="margin-top:10px;border-color:var(--warn,#e0a040)"><b>Ten wygaszacz jest w starej wersji</b><div class="sub" style="margin:6px 0">Powstał przed wygaszaczem z kafelków, więc nie da się go edytować. Zamienię go na wygaszacz z kafelków Studio (domyślnie: zegar, pogoda, powiadomienia – potem ułożysz go po swojemu). Adres się nie zmienia, poprzednia wersja trafi do kopii.</div><button id="svconv">${ic('edit')}Zamień na wygaszacz z kafelków</button></div>` : ''}`
    : `<b>Ten dashboard nie ma wygaszacza</b><div class="sub" style="margin:6px 0">Utworzę widok <b>/${esc(CUR.path)}/wygaszacz</b> z zegarem, pogodą i alarmami z tego dashboardu (reszta dashboardu bez zmian, poprzednia wersja trafi do kopii).</div><button id="svmake">${ic('plus')}Utwórz wygaszacz</button>`;
  if ($('#svcopy')) $('#svcopy').onclick = async () => { try { await navigator.clipboard.writeText(url); toast('Skopiowano adres'); } catch (e) { $('#svurl').select(); } };
  if ($('#svconv')) $('#svconv').onclick = async () => { const b = $('#svconv'); b.disabled = true; try { await api('api/saver', {body: {path: CUR.path, convert: true}}); toast('Wygaszacz zamieniony – teraz można go edytować'); PVC = null; const f = $('#canvas iframe'); try { f.contentWindow.location.replace('/' + CUR.path + '/home?device=' + (DEV === 'phone' ? 'tablet' : DEV)); } catch (e) { /* ignore */ } svPanel(); setTimeout(() => edOpenSoon(), 2500); } catch (e) { b.disabled = false; toast('Błąd: ' + e.message); } };
  if ($('#svmake')) $('#svmake').onclick = async () => { try { await api('api/saver', {body: {path: CUR.path}}); toast('Wygaszacz utworzony'); svPanel(); edOpenSoon(); } catch (e) { toast('Błąd: ' + e.message); } };
}
function svOpenSoon(f, onSv, n) {
  if (!f) return; if (!onSv) { PVC = null; try { f.contentWindow.location.replace('/' + CUR.path + '/wygaszacz?device=' + (DEV === 'phone' ? 'tablet' : DEV)); } catch (e) { /* ignore */ } return setTimeout(() => svOpenSoon(f, true, 0), 2500); }
  { const c = pvCard(); if (c && c._hass && typeof c._pStoSv === 'function' && c._pStoSv()) { c._edExt = true; c._edOnDraw = stPanel; if (!c._stEd) c._stEdOpen(DEV === 'phone' ? 'phone' : DEV === 'desktop' ? 'desktop' : 'tablet'); barStatus('Edycja wygaszacza Studio w podglądzie'); return; } }   /* wygaszacz Studio = karta Studio w trybie wygaszacza */
  if (pvSaver() && /studio-saver/i.test(pvSaver().tagName)) { barStatus('Stary wygaszacz – zamień go na wygaszacz z kafelków (panel po prawej)'); const bx = $('#stbox'); if (bx) bx.innerHTML = ''; return; }
  const s = pvSaver(); if (!s || !s._hass || !s._built) { if ((n || 0) < 30) setTimeout(() => svOpenSoon(f, true, (n || 0) + 1), 600); else barStatus('Brak wygaszacza w tym dashboardzie'); return; }
  if (!s._sed) s._svEdOpen(); barStatus('Edycja wygaszacza w podglądzie');
}

/* telefon: kolejnosc, widocznosc i rozmiar kafelkow w panelu (podglad pokazuje ramki do przeciagania i zmiany rozmiaru) */
function phList() {
  const box = $('#phlist'), c = pvCard(); if (!box) return; const E = c && (c._ed || c._ved); if (!c || !E || E.dev !== 'phone') { box.innerHTML = ''; return; }
  const main = !!c._ed, ids = main ? E.order.filter((k) => LY_NM[k] && k !== 'weather') : E.order, nm = (k) => main ? LY_NM[k] : ((E.names || {})[k] || k), at = main ? 'data-ed' : 'data-ved';
  box.innerHTML = `<h3 class="lbl">Kafelki na telefonie</h3><div class="sub" style="margin-bottom:6px">${main ? 'W podglądzie: przeciągnij kafelek, by zmienić kolejność; narożnikiem ustawisz szerokość (cała / ½) i wysokość.' : 'Kolejność i widoczność bloków widoku na telefonie.'}</div>
    <div class="card lyp">${ids.map((k, i) => { const z = (E.size || {})[k] || {}, off = E.hide.indexOf(k) >= 0; return `<div class="lyr${off ? ' off' : ''}"><b>${esc(nm(k))}${main && (z.w === 1 || z.h) ? `<small style="opacity:.6;font-weight:500"> · ${z.w === 1 ? '½' : 'cała'}${z.h ? ' · ' + z.h + ' px' : ''}</small>` : ''}</b>
      <button class="s g" data-pa="up" data-k="${esc(k)}"${i ? '' : ' disabled'} title="W górę">↑</button><button class="s g" data-pa="down" data-k="${esc(k)}"${i < ids.length - 1 ? '' : ' disabled'} title="W dół">↓</button>
      ${main ? `<button class="s g" data-pa="pw" data-k="${esc(k)}" title="Szerokość: cała / połowa">${z.w === 1 ? '½' : '1'}</button>${z.h ? `<button class="s g" data-pa="ph0" data-k="${esc(k)}" title="Wysokość automatyczna">auto</button>` : ''}` : ''}
      <button class="s g" data-pa="eye" data-k="${esc(k)}">${off ? 'Pokaż' : 'Ukryj'}</button></div>`; }).join('')}</div>
    <div class="row" style="margin-top:8px"><button class="g s" data-pa="${main ? 'classic' : 'def'}">${ic('backup-restore')}${main ? 'Klasyczny układ telefonu' : 'Domyślny'}</button><button class="g s" data-pa="cancel">Anuluj edycję</button><span class="sub">Zapisz i Cofnij – na dolnym pasku.</span></div>`;
  $$('[data-pa]', box).forEach((b) => b.onclick = () => { const x = document.createElement('button'); x.setAttribute(at, b.dataset.pa); x.dataset.k = b.dataset.k; if (main) c._pEdAct({target: x}); else c._pVEdAct({target: x}); setTimeout(phList, 50); });
}

/* ustawienia wybranego kafelka (klikniecie kafelka w podgladzie) + dodawanie kafelkow swiatel i ukrytych kafelkow */
function tilePanel() {
  { const c0 = pvCard(); if (c0 && c0._stEd) return stPanel(); }   /* Studio ma wlasny panel kafelkow */
  const box = $('#tilebox'), c = pvCard(); if (!box) return; const E = c && c._ed; if (!E || (($('#lyview') || {}).value || 'home') !== 'home') { box.innerHTML = ''; return; }
  const h = c._hass, k = E.sel, O = (E.opt || {})[k] || {}, phone = E.dev === 'phone', dv = DEVS[DEV][0].toLowerCase();
  const cb = (f, lbl, on) => `<label class="c"><input type="checkbox" data-tf="${f}"${on ? ' checked' : ''}>${esc(lbl)}</label>`;
  let body = '';
  if (!k) body = `<div class="sub">Kliknij kafelek w podglądzie, by zmienić jego ustawienia.</div>`;
  else if (k === 'clock') body = cb('date', 'Data pod zegarem', O.date !== false) + cb('hello', 'Powitanie (Dzień dobry…)', O.hello !== false);
  else if (k === 'weather') body = cb('t', 'Temperatura', O.t !== false) + cb('h', 'Wilgotność', O.h !== false) + cb('d', 'Opis pogody', O.d !== false);
  else if (k === 'school' || k === 'now') { const n = (((E.lim || {})[E.dev]) || {})[k] || 0, def = k === 'school' ? (phone ? 2 : 3) : (phone ? 2 : 0);
    body = `<label class="f">Liczba widocznych powiadomień · ${esc(dv)}</label><select data-tl="${k}"><option value="0">Domyślnie (${def || 'wszystkie'})</option>${Array.from({length: 12}, (x, i) => i + 1).map((v) => `<option value="${v}"${n === v ? ' selected' : ''}>${v}</option>`).join('')}</select><div class="sub" style="margin-top:6px">Pozostałe chowają się pod „Pokaż jeszcze”. Liczbę ustawiasz osobno dla tabletu, komputera i telefonu.</div>`; }
  else if (k === 'pulse') body = '<div class="sub">Puls domu nie ma dodatkowych ustawień – zmieniasz jego położenie i rozmiar.</div>';
  else if (/^room:/.test(k)) {
    const r = c._roomsL().find((x) => 'room:' + x.id === k) || {}, sh = O.show || ['t', 'h', 'lux', 'occ', 'light', 'auto', 'art'], F = [['t', 'Temperatura', r.t], ['h', 'Wilgotność', r.h], ['lux', 'Jasność (lx)', r.lux], ['occ', 'Obecność (kropka)', r.occ], ['light', 'Ikona włączonego światła', 1], ['auto', 'Przycisk auto-gaszenia', r.auto], ['art', 'Grafika pokoju', 1]];
    const areaOf = (e) => { const en = h.entities && h.entities[e]; if (!en) return null; return en.area_id || (en.device_id && h.devices && h.devices[en.device_id] ? h.devices[en.device_id].area_id : null); };
    const area = [r.t, r.h, r.occ, r.lux].concat((r.dev || []).map((x) => x[0])).filter(Boolean).map(areaOf).find(Boolean), an = area && h.areas && h.areas[area] ? h.areas[area].name : '';
    const ext = O.ext || [], cand = area ? Object.keys(h.entities || {}).filter((e) => areaOf(e) === area && /^(sensor|binary_sensor|climate|cover|fan|media_player|light|switch|lock|vacuum)\./.test(e) && !h.entities[e].entity_category && !h.entities[e].hidden && h.states[e]).sort((a, b) => String(h.states[a].attributes.friendly_name || a).localeCompare(String(h.states[b].attributes.friendly_name || b), 'pl')) : [];
    body = `<label class="f">Nazwa na kafelku</label><input type="text" data-tn value="${esc(O.n || '')}" placeholder="${esc(r.name || '')}">
      <label class="f">Co widać na kafelku</label>${F.filter((f) => f[2]).map((f) => cb('s:' + f[0], f[1], sh.indexOf(f[0]) >= 0)).join('')}
      <label class="f">Dodatkowe wartości z obszaru ${an ? '„' + esc(an) + '”' : ''} (do 6)</label>${cand.length ? `<div style="max-height:220px;overflow:auto">${cand.map((e) => `<label class="c"><input type="checkbox" data-te="${esc(e)}"${ext.indexOf(e) >= 0 ? ' checked' : ''}>${esc(String(h.states[e].attributes.friendly_name || e))}<small>${esc(c._pBp ? '' : '')}${esc(h.formatEntityState ? h.formatEntityState(h.states[e]) : h.states[e].state)}</small></label>`).join('')}</div>` : '<div class="sub">Nie znaleziono obszaru Home Assistant dla czujników tego pokoju.</div>'}
      ${phone ? '' : `<div class="row" style="margin-top:8px"><button class="g s" data-tact="hide">${ic('eye-off-outline')}Ukryj kafelek</button></div>`}`;
  } else if (/^light:/.test(k)) {
    const ents = Object.keys(h.states).filter((e) => /^(light|switch)\./.test(e)).sort((a, b) => String(h.states[a].attributes.friendly_name || a).localeCompare(String(h.states[b].attributes.friendly_name || b), 'pl'));
    body = `<label class="f">Sterowana encja</label><select data-tle>${O.e ? '' : '<option value="">— wybierz —</option>'}${ents.map((e) => `<option value="${esc(e)}"${O.e === e ? ' selected' : ''}>${esc(String(h.states[e].attributes.friendly_name || e))} · ${esc(e)}</option>`).join('')}</select>
      <label class="f">Nazwa na kafelku</label><input type="text" data-tn value="${esc(O.n || '')}" placeholder="nazwa z encji">
      <div class="row" style="margin-top:8px"><button class="g s" data-tact="hide">${ic('delete-outline')}Usuń kafelek</button></div>`;
  }
  const hid = phone ? [] : Object.keys(E.blocks || {}).filter((x) => E.hide.indexOf(x) >= 0 && c._pEdNm(x));
  const lents = phone ? [] : Object.keys(h.states).filter((e) => /^(light|switch)\./.test(e)).sort((a, b) => String(h.states[a].attributes.friendly_name || a).localeCompare(String(h.states[b].attributes.friendly_name || b), 'pl'));
  box.innerHTML = `<h3 class="lbl">${k ? 'Kafelek · ' + esc(c._pEdNm(k)) : 'Kafelek'}</h3><div class="card">${body}</div>
    ${phone || !E.tiles ? '' : `<h3 class="lbl">Dodaj kafelek</h3><div class="card"><label class="f">Światło (włącznik)</label><div class="row"><select id="taddl" style="flex:1;min-width:0">${lents.map((e) => `<option value="${esc(e)}">${esc(String(h.states[e].attributes.friendly_name || e))}</option>`).join('')}</select><button class="s" id="taddb">${ic('plus')}Dodaj</button></div>
      ${hid.length ? `<label class="f">Ukryte kafelki</label><div class="row" style="flex-wrap:wrap;gap:6px">${hid.map((x) => `<button class="g s" data-tshow="${esc(x)}">${ic('plus')}${esc(c._pEdNm(x))}</button>`).join('')}</div>` : ''}</div>`}`;
  const set = (patch) => { c._pEdOptSet(k, patch); };
  $$('[data-tf]', box).forEach((x) => x.onchange = () => { const f = x.dataset.tf;
    if (f.startsWith('s:')) { const cur = (((c._ed.opt || {})[k] || {}).show || ['t', 'h', 'lux', 'occ', 'light', 'auto', 'art']).filter((v) => v !== f.slice(2)); if (x.checked) cur.push(f.slice(2)); set({show: cur.length === 7 ? undefined : cur}); }
    else set({[f]: x.checked ? undefined : false}); });
  $$('[data-te]', box).forEach((x) => x.onchange = () => { const cur = ((((c._ed.opt || {})[k] || {}).ext) || []).filter((v) => v !== x.dataset.te); if (x.checked) { if (cur.length >= 6) { x.checked = false; toast('Najwyżej 6 dodatkowych wartości'); return; } cur.push(x.dataset.te); } set({ext: cur}); });
  const tn = $('[data-tn]', box); if (tn) tn.onchange = () => set({n: tn.value.trim() || undefined});
  const tle = $('[data-tle]', box); if (tle) tle.onchange = () => set({e: tle.value || undefined});
  const tl = $('[data-tl]', box); if (tl) tl.onchange = () => c._pEdLimSet(k, +tl.value);
  const th = $('[data-tact="hide"]', box); if (th) th.onclick = () => { const b = document.createElement('button'); b.dataset.ed = 'hide'; b.dataset.k = k; c._pEdAct({target: b}); c._pEdSel(null); };
  const ab = $('#taddb', box); if (ab) ab.onclick = () => c._pEdAddLight($('#taddl').value);
  $$('[data-tshow]', box).forEach((x) => x.onclick = () => c._pEdShow(x.dataset.tshow));
}

/* ===== Aurora Studio: panel kafelkow (wlasciwosci wybranego kafelka, katalog, usuwanie) ===== */
const ST_CAT = [['banner', 'Baner', 'view-dashboard-outline', 'Podstawowe'], ['clock', 'Zegar', 'clock-outline', 'Podstawowe'], ['clockhouse', 'Zegar i żywy domek', 'home-clock-outline', 'Podstawowe'], ['weather', 'Pogoda', 'weather-partly-cloudy', 'Podstawowe'], ['house', 'Żywy domek', 'home-heart', 'Podstawowe'], ['alerts', 'Alarmy', 'alarm-light-outline', 'Podstawowe'], ['text', 'Tekst', 'text-box-outline', 'Podstawowe'],
  ['room', 'Pokój', 'sofa-outline', 'Dom'], ['lights', 'Światła', 'lightbulb-group-outline', 'Dom'], ['covers', 'Zasłony i bramy', 'curtains', 'Dom'], ['thermo', 'Termostat', 'thermostat', 'Dom'], ['vac', 'Odkurzacz', 'robot-vacuum', 'Dom'], ['air', 'Powietrze', 'leaf', 'Dom'], ['energy', 'Energia', 'lightning-bolt-circle', 'Dom'], ['people', 'Domownicy', 'account-group-outline', 'Dom'],
  ['entity', 'Encja', 'toggle-switch-outline', 'Sterowanie'], ['btn', 'Przycisk', 'gesture-tap-button', 'Sterowanie'], ['slider', 'Suwak', 'tune-vertical', 'Sterowanie'], ['alarm', 'Alarm', 'shield-home-outline', 'Sterowanie'], ['timers', 'Minutniki', 'timer-outline', 'Sterowanie'],
  ['media', 'Media', 'play-box-outline', 'Media'], ['camera', 'Kamera', 'cctv', 'Media'],
  ['notes', 'Powiadomienia', 'bell-outline', 'Informacje'], ['cal', 'Kalendarz', 'calendar-month-outline', 'Informacje'], ['todo', 'Lista zadań', 'format-list-checks', 'Informacje'], ['gauge', 'Wskaźnik', 'gauge', 'Informacje'], ['graph', 'Wykres', 'chart-line', 'Informacje'], ['school', 'Szkoła', 'school-outline', 'Informacje'], ['fuel', 'Paliwa', 'gas-station', 'Informacje'], ['guard', 'Aurora Guard', 'shield-lock-outline', 'Informacje']];
let MDIALL = null;   /* ikony Material Design Icons (Apache 2.0): [nazwa, sciezka, slowa kluczowe] - ladowane przy pierwszym wyborze */
async function mdiLoad() { if (MDIALL) return MDIALL; const r = await fetch('mdi-icons.json.gz'); const txt = await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).text(); MDIALL = JSON.parse(txt); return MDIALL; }
function icSvg(name) { const n = String(name || '').replace(/^mdi:/, ''), x = MDIALL && MDIALL.find((y) => y[0] === n); return x ? `<svg class="i" viewBox="0 0 24 24"><path d="${x[1]}"/></svg>` : ic(n); }
function iconPick(cur, cb) {   /* okno wyboru ikony z wyszukiwarka */
  let ov = $('#icpk'); if (ov) ov.remove(); ov = document.createElement('div'); ov.id = 'icpk';
  ov.innerHTML = `<div class="icpw"><div class="icph"><b>Wybierz ikonę</b><button class="g s" data-icx>Zamknij</button></div><input type="search" id="icq" placeholder="Szukaj (np. lampa, sofa, fan, light)…" autocomplete="off"><div class="icpg" id="icpg"><div class="sub">Wczytuję ikony…</div></div><div class="row" style="gap:6px;margin-top:8px"><button class="g s" data-icdef>Domyślna (z encji)</button><span class="sub" style="margin-left:auto">${cur ? 'Teraz: ' + esc(cur) : ''}</span></div></div>`;
  document.body.appendChild(ov); const close = () => ov.remove(); ov.onclick = (e) => { if (e.target === ov) close(); }; $('[data-icx]', ov).onclick = close; $('[data-icdef]', ov).onclick = () => { close(); cb(''); };
  const q = $('#icq', ov), g = $('#icpg', ov), PL = {lampa: 'lamp light bulb', swiatlo: 'light bulb lamp', 'światło': 'light bulb lamp', sofa: 'sofa couch', 'łóżko': 'bed', lozko: 'bed', telewizor: 'television tv', tv: 'television', 'wentylator': 'fan', 'zasłona': 'curtains blinds', 'brama': 'gate garage', 'drzwi': 'door', 'okno': 'window', 'kuchnia': 'kitchen stove fridge', 'łazienka': 'shower bath toilet', 'ogród': 'flower tree grass', 'dom': 'home house', 'gniazdko': 'power socket plug', 'muzyka': 'music speaker', 'głośnik': 'speaker', 'kamera': 'cctv camera', 'zamek': 'lock', 'temperatura': 'thermometer', 'grzanie': 'radiator heat fire', 'woda': 'water', 'prąd': 'lightning flash power'};
  const draw = () => { if (!MDIALL) return; const v = (q.value || '').trim().toLowerCase(), terms = (PL[v] || v).split(/\s+/).filter(Boolean), L = !terms.length ? MDIALL.slice(0, 240) : MDIALL.filter((x) => terms.some((w) => x[0].indexOf(w) >= 0 || x[2].indexOf(w) >= 0)).slice(0, 300);
    g.innerHTML = L.map((x) => `<button title="mdi:${esc(x[0])}" data-icn="${esc(x[0])}" class="${'mdi:' + x[0] === cur ? 'on' : ''}"><svg viewBox="0 0 24 24"><path d="${x[1]}"/></svg><small>${esc(x[0])}</small></button>`).join('') || '<div class="sub">Brak ikon dla tego wyszukiwania</div>'; };
  g.onclick = (e) => { const b = e.target.closest('[data-icn]'); if (b) { close(); cb('mdi:' + b.dataset.icn); } };
  q.oninput = () => { clearTimeout(q._t); q._t = setTimeout(draw, 150); }; mdiLoad().then(draw).catch(() => { g.innerHTML = '<div class="sub">Nie udało się wczytać ikon</div>'; }); setTimeout(() => q.focus(), 50);
}
function dragList(list, onDrop) {   /* przeciaganie wierszy (.drw) w liscie; onDrop(z, na) */
  if (!list) return; const rows = () => [...list.querySelectorAll(':scope > .drw')];
  rows().forEach((row) => row.onpointerdown = (ev) => {
    if (ev.target.closest('input, select, button:not(.drg)')) return; ev.preventDefault(); const R = rows(), from = R.indexOf(row), y0 = ev.clientY, h0 = row.getBoundingClientRect().height + 4; let to = from;
    row.setPointerCapture(ev.pointerId); row.classList.add('drag');
    row.onpointermove = (e) => { const dy = e.clientY - y0; row.style.transform = `translateY(${dy}px)`; to = Math.max(0, Math.min(R.length - 1, from + Math.round(dy / h0)));
      R.forEach((r, i) => { if (r === row) return; r.style.transform = from < to && i > from && i <= to ? `translateY(${-h0}px)` : from > to && i < from && i >= to ? `translateY(${h0}px)` : ''; });
      const lr = list.getBoundingClientRect(); if (e.clientY < lr.top + 24) list.scrollTop -= 8; else if (e.clientY > lr.bottom - 24) list.scrollTop += 8; };
    row.onpointerup = row.onpointercancel = () => { row.onpointermove = row.onpointerup = row.onpointercancel = null; R.forEach((r) => { r.style.transform = ''; }); row.classList.remove('drag'); if (to !== from) onDrop(from, to); };
  });
}
function stPanel() {
  const box = $('#tilebox'), c = pvCard(); if (!box) return; const E = c && c._stEd; const ph = $('#phlist'); if (ph) ph.innerHTML = '';
  if (!E) { box.innerHTML = ''; return; }
  { const subs = $$('#app > .sub'); if (subs[0]) subs[0].innerHTML = 'Edytujesz <b>kafelki Studio</b> w podglądzie na żywo: przeciągnij kafelek po siatce, narożnikiem zmienisz rozmiar, <b>kliknij kafelek</b>, by ustawić, co pokazuje. Tablet, komputer i telefon mają osobne położenie kafelków, ustawienia kafelka są wspólne. Zapis i cofanie – przyciski poniżej.'; if (subs[1]) subs[1].style.display = 'none'; }
  const h = c._hass, C = E.cfg, id = E.sel, T = id && C.tiles[id], p = (T && T.p) || {}, L = C[E.dev] || {pos: {}};
  const fn = (e) => String((h.states[e] && h.states[e].attributes.friendly_name) || e), byName = (a, b) => fn(a).localeCompare(fn(b), 'pl');
  const ents = (re, f) => Object.keys(h.states).filter((e) => re.test(e) && (!f || f(h.states[e]))).sort(byName);
  const cb = (k, lbl, on) => `<label class="c"><input type="checkbox" data-sp="${k}"${on ? ' checked' : ''}>${esc(lbl)}</label>`;
  const sel = (k, opts, v, empty) => `<select data-ss="${k}">${empty !== undefined ? `<option value="">${esc(empty)}</option>` : ''}${opts.map((o) => `<option value="${esc(o[0])}"${v === o[0] ? ' selected' : ''}>${esc(o[1])}</option>`).join('')}</select>`;
  let body = '';
  const nmBox = (L) => { L = (L || []).filter((e) => h.states[e]); if (!L.length) return ''; let cur = window.STNM && L.indexOf(window.STNM) >= 0 ? window.STNM : L[0]; window.STNM = cur;
    return `<label class="f" style="margin-top:12px">Własna nazwa i ikona encji na kafelku</label><div class="row" style="gap:6px;flex-wrap:nowrap"><select data-nmsel style="flex:1;min-width:0">${L.map((e) => `<option value="${esc(e)}"${e === cur ? ' selected' : ''}>${esc((p.nm || {})[e] ? (p.nm || {})[e] + ' ← ' + fn(e) : fn(e))}</option>`).join('')}</select></div><input type="text" data-snm="${esc(cur)}" value="${esc((p.nm || {})[cur] || '')}" placeholder="${esc(fn(cur))} (nazwa z HA)" style="margin-top:6px"><div class="row" style="gap:8px;margin-top:6px;align-items:center"><button class="g s" data-icpk="${esc(cur)}">${(p.ic && typeof p.ic === 'object' && p.ic[cur]) ? icSvg(p.ic[cur]) : ''}Wybierz ikonę</button><span class="sub">${esc((p.ic && typeof p.ic === 'object' && p.ic[cur]) || 'ikona domyślna')}</span></div>`; };
  const ordBox = (L) => { L = (L || []).filter((e) => h.states[e]); if (L.length < 2) return '';   /* kolejnosc encji na kafelku: strzalki; pierwsze przesuniecie zapisuje cala liste */
    return `<label class="f" style="margin-top:12px">Kolejność na kafelku</label><div class="stord" id="stordl">${L.map((e) => `<div class="stdk drw"><i class="grip">⠿</i><span>${esc((p.nm || {})[e] || fn(e))}</span></div>`).join('')}</div><div class="sub" style="margin-top:4px">Przeciągnij wiersz, aby zmienić kolejność.</div>`; };
  let ordL = null;
  let cpH = '';
  if (!(id && C.tiles[id])) { const others = [['tablet', 'Tablet'], ['desktop', 'Komputer'], ['phone', 'Telefon']].filter((d) => d[0] !== E.dev && C[d[0]] && C[d[0]].pos && Object.keys(C[d[0]].pos).length);
    if (others.length) cpH = `<h3 class="lbl">Kopiuj układ</h3><div class="card"><div class="sub" style="margin-bottom:8px">Zastępuje układ tego urządzenia (${({tablet: 'tablet', desktop: 'komputer', phone: 'telefon'})[E.dev]}) układem z innego. Tablet ↔ komputer – kafelki w tych samych miejscach; z telefonu i na telefon – kafelki po kolei. Można cofnąć.</div><div class="row" style="flex-wrap:wrap;gap:6px">${others.map((d) => `<button class="g s" data-cpl="${d[0]}">Z: ${d[1]}</button>`).join('')}</div></div>`; }
  let dockH = '';
  if (!T && E.vid) { dockH = `<h3 class="lbl">Widok Studio</h3><div class="card"><label class="f">Nazwa widoku (w pasku bocznym)</label><input type="text" id="svname" value="${esc(C.name || '')}" placeholder="np. Salon"><label class="f">Ikona</label><div class="row" style="gap:6px"><input type="text" id="svicon" value="${esc(C.icon || '')}" placeholder="mdi:view-dashboard-outline" style="flex:1"><button class="g s" id="svicpk">Wybierz</button></div><div class="row" style="margin-top:10px"><button class="d s" id="svdel">${window.SVDEL ? 'Na pewno usunąć?' : 'Usuń widok'}</button></div><div class="sub" style="margin-top:6px">Widok pojawi się w pasku bocznym po zapisaniu. Kafelki tego widoku są niezależne od ekranu głównego.</div></div>`;
    setTimeout(() => { const n1 = $('#svname', box), i1 = $('#svicon', box), d1 = $('#svdel', box); if (n1) n1.onchange = () => c._stEdView({name: n1.value.trim() || 'Widok'}); const ip = $('#svicpk', box); if (ip) ip.onclick = () => iconPick(C.icon || '', (v) => c._stEdView({icon: v || 'mdi:view-dashboard-outline'})); if (i1) i1.onchange = () => c._stEdView({icon: /^mdi:/.test(i1.value.trim()) ? i1.value.trim() : 'mdi:view-dashboard-outline'});
      if (d1) d1.onclick = () => { if (!window.SVDEL) { window.SVDEL = 1; d1.textContent = 'Na pewno usunąć?'; setTimeout(() => { window.SVDEL = 0; }, 3000); return; } window.SVDEL = 0; c._stEdViewDel(); setTimeout(() => { lyViews(); const s2 = $('#lyview'); if (s2) { s2.value = 'home'; } }, 800); }; }, 0); }
  else if (!T && c._pStoNavDef && !(c._pStoSv && c._pStoSv())) { const dk = E.dev === 'phone' ? 'ph' : 'tb', def = c._pStoNavDef(dk === 'ph'), D = (C.dock || {})[dk] || {}, hid = D.hide || [], ord0 = (D.order || []).filter((x) => def.indexOf(x) >= 0), ord = ord0.concat(def.filter((x) => ord0.indexOf(x) < 0)), keep = ['home', 'more', 'ustawienia'];
    dockH = `<h3 class="lbl">${dk === 'ph' ? 'Dock telefonu' : 'Pasek boczny (tablet i komputer)'}</h3><div class="card"><div class="sub" style="margin-bottom:6px">Przeciągnij wiersz, aby zmienić kolejność ikon. Odznacz, aby ukryć – widok będzie w „Więcej”. Dom, Więcej i Ustawienia zostają zawsze.</div><div class="stord" id="stdockl">${ord.map((id) => { const inf = c._pStoNavInfo(id); return `<div class="stdk drw"><i class="grip">⠿</i><input type="checkbox" data-dkv="${esc(id)}"${hid.indexOf(id) < 0 ? ' checked' : ''}${keep.indexOf(id) >= 0 ? ' disabled' : ''}>${ic(String(inf[1]).replace('mdi:', ''))}<span>${esc(inf[0])}</span></div>`; }).join('')}</div></div>`;
    setTimeout(() => { dragList($('#stdockl', box), (a, b) => { const o = ord.slice(), [x] = o.splice(a, 1); o.splice(b, 0, x); c._stEdDock(dk, o, hid); });
      $$('[data-dkv]', box).forEach((x) => x.onchange = () => { const h2 = hid.filter((y) => y !== x.dataset.dkv); if (!x.checked) h2.push(x.dataset.dkv); c._stEdDock(dk, ord, h2); }); }, 0); }
  if (!T) body = (c._pStoSv && c._pStoSv() ? `<label class="c"><input type="checkbox" id="stbg"${C.bg !== false ? ' checked' : ''}>Animacja pogody w tle wygaszacza</label>` : '') + '<div class="sub">Kliknij kafelek w podglądzie, by zmienić jego ustawienia, albo dodaj nowy poniżej. Kafelki przeciągasz, a rozmiar zmieniasz narożnikiem.</div>';
  else if (T.t === 'clock') {
    body = cb('hello', 'Powitanie', p.hello !== false) + cb('date', 'Data', p.date !== false) + cb('sec', 'Sekundy', !!p.sec) + cb('wx', 'Z pogodą', !!p.wx)
      + (p.wx ? `<label class="f">Encja pogody</label>${sel('we', ents(/^weather\./).map((e) => [e, fn(e)]), p.we || '', 'domyślna (z konfiguracji)')}` : '');
  } else if (T.t === 'weather') {
    const tS = ents(/^sensor\./, (o) => o.attributes.device_class === 'temperature'), hS = ents(/^sensor\./, (o) => o.attributes.device_class === 'humidity');
    body = `<label class="f">Encja pogody</label>${sel('we', ents(/^weather\./).map((e) => [e, fn(e)]), p.we || '', 'domyślna (z konfiguracji)')}
      <label class="f">Czujnik temperatury</label>${sel('te', tS.map((e) => [e, fn(e)]), p.te || '', 'z encji pogody / domyślny')}
      <label class="f">Czujnik wilgotności</label>${sel('he', hS.map((e) => [e, fn(e)]), p.he || '', 'z encji pogody / domyślny')}
      ${cb('desc', 'Opis pogody', p.desc !== false)}${cb('hum', 'Wilgotność', p.hum !== false)}${cb('fx', 'Animacja pogody w tle', p.fx !== false)}
      <label class="f">Prognoza (tylko domyślna encja pogody)</label>${sel('fc', [['h', 'godzinowa'], ['d', 'dzienna']], p.fc || '', 'bez prognozy')}
      <label class="f">Liczba pozycji prognozy</label>${sel('n', [2, 3, 4, 5, 6, 8].map((x) => [String(x), String(x)]), String(p.n || 4))}`;
  } else if (T.t === 'lights') {
    const all = ents(/^light\./).filter((e) => !/browser_mod/i.test(e)), on = Array.isArray(p.e) ? p.e : [];   /* tylko swiatla; przelaczniki (switch) - kafelek Przycisk */
    body = `<label class="f">Nazwa kafelka</label><input type="text" data-sn value="${esc(p.n || '')}" placeholder="Światła">${cb('off', 'Przycisk „Zgaś”', p.off !== false)}
      <label class="f">Wyświetlane światła (bez zaznaczenia = wszystkie z konfiguracji)</label><div class="sub" style="margin:-2px 0 6px">Przełączniki (switch) dodasz jako kafelek <b>Przycisk</b>.</div><div style="max-height:260px;overflow:auto">${all.map((e) => `<label class="c"><input type="checkbox" data-se="${esc(e)}"${on.indexOf(e) >= 0 ? ' checked' : ''}>${esc(fn(e))}<small>${esc(e)}</small></label>`).join('')}</div>${ordBox(ordL = on.length ? on : (c._pLP ? (c._pLP || []).map((x) => x[0]) : all))}${nmBox(on.length ? on : (c._pLP ? (c._pLP || []).map((x) => x[0]) : all))}`;
  } else if (T.t === 'banner') { body = `${cb('bh', 'Stan domu (domek)', p.bh !== false)}${cb('bc', 'Zegar z powitaniem i datą', p.bc !== false)}${cb('bw', 'Pogoda z prognozą', p.bw !== false)}${cb('bt', 'Przełącznik motywu', p.bt !== false)}`;
  } else if (T.t === 'room') {
    const R = c._roomsL(), S = Array.isArray(p.show) ? p.show : ['t', 'h', 'lux', 'occ', 'light', 'art'];
    const F = [['t', 'Temperatura'], ['h', 'Wilgotność'], ['lux', 'Jasność (lx)'], ['occ', 'Obecność'], ['light', 'Światła (przełączniki)'], ['clim', 'Klimat (termostat)'], ['media', 'Media (co gra, pauza)'], ['cover', 'Zasłony'], ['art', 'Grafika pokoju']];
    body = `<label class="f">Pokój</label>${sel('r', R.map((r) => [r.id, r.name]), p.r || '', '— wybierz —')}<label class="f">Nazwa na kafelku</label><input type="text" data-sn value="${esc(p.n || '')}" placeholder="nazwa pokoju">
      ${p.sty === 'c' || p.sty === 'm' ? '' : `<label class="f">Co widać na kafelku</label>${F.map((f) => `<label class="c"><input type="checkbox" data-sh="${f[0]}"${S.indexOf(f[0]) >= 0 ? ' checked' : ''}>${esc(f[1])}</label>`).join('')}`}<div class="sub" style="margin-top:6px">Dotknięcie kafelka otwiera widok pokoju. Wygląd kafelka (kafelkowy, klasyczny, nowoczesny) wybierasz w zakładce Styl.</div>`;
  } else if (T.t === 'alerts') body = `<label class="f">Tekst, gdy nie ma alarmów</label><input type="text" data-sn value="${esc(p.n || '')}" placeholder="Brak alarmów i ostrzeżeń"><div class="sub" style="margin-top:6px">Pokazuje ostrzeżenia i alarmy; gdy jest ich więcej, przewijają się w kółko.</div>`;
  else if (T.t === 'vac') body = `<label class="f">Odkurzacz</label>${sel('e', ents(/^vacuum\./).map((e) => [e, fn(e)]), p.e || '', 'pierwszy z konfiguracji')}<label class="f">Nazwa</label><input type="text" data-sn value="${esc(p.n || '')}" placeholder="z encji">`;
  else if (T.t === 'air') body = `<label class="f">Czujnik PM2.5</label>${sel('pm', ents(/^sensor\./, (o) => /pm25|pm2_5|pm2\.5/i.test(o.entity_id + ' ' + (o.attributes.device_class || '') + ' ' + (o.attributes.friendly_name || ''))).map((e) => [e, fn(e)]), p.pm || '', 'z konfiguracji')}<label class="f">Oczyszczacz</label>${sel('pu', ents(/^fan\./).map((e) => [e, fn(e)]), p.pu || '', 'z konfiguracji')}`;
  else if (T.t === 'guard') { const G = c._pStoGuards ? c._pStoGuards() : [], on = Array.isArray(p.kids) ? p.kids : []; body = G.length ? `<label class="f">Telefony (bez zaznaczenia = wszystkie)</label>${G.map((g) => `<label class="c"><input type="checkbox" data-sl="kids" data-v="${esc(g.id)}"${on.indexOf(g.id) >= 0 ? ' checked' : ''}>${esc(g.name)}</label>`).join('')}` : '<div class="sub">Brak telefonów Aurora Guard w konfiguracji.</div>'; }
  else if (T.t === 'cal') { const on = Array.isArray(p.cals) ? p.cals : []; body = `${cb('nd', 'Imieniny', p.nd !== false)}${cb('plain', 'Bez tła', !!p.plain)}<label class="f">Kalendarze (bez zaznaczenia = z konfiguracji)</label>${ents(/^calendar\./).map((e) => `<label class="c"><input type="checkbox" data-sl="cals" data-v="${esc(e)}"${on.indexOf(e) >= 0 ? ' checked' : ''}>${esc(fn(e))}</label>`).join('')}`; }
  else if (T.t === 'notes') { const on = Array.isArray(p.tabs) ? p.tabs : []; body = `${cb('ev', 'Na telefonie przełącznik Powiadomienia / Wydarzenia', p.ev !== false)}<label class="f">Zakładki (bez zaznaczenia = wszystkie)</label>${[['all', 'Wszystkie'], ['al', 'Alarmy'], ['in', 'Informacje'], ['sk', 'Szkoła'], ['fu', 'Paliwa']].map((x) => `<label class="c"><input type="checkbox" data-sl="tabs" data-v="${x[0]}"${on.indexOf(x[0]) >= 0 ? ' checked' : ''}>${x[1]}</label>`).join('')}<label class="f">Liczba pozycji</label>${p.mq ? '' : sel('n', [3, 4, 5, 6, 8, 10, 12].map((x) => [String(x), String(x)]), p.n ? String(p.n) : '', 'domyślnie')}${cb('mq', 'Przewijaj automatycznie, gdy się nie mieszczą (pokazuje wszystkie)', !!p.mq)}`; }
  else if (T.t === 'covers') { const on = Array.isArray(p.e) ? p.e : []; body = `<label class="f">Nazwa kafelka</label><input type="text" data-sn value="${esc(p.n || '')}" placeholder="Zasłony i bramy"><label class="f">Encje (bez zaznaczenia = z konfiguracji)</label>${ents(/^cover\./).map((e) => `<label class="c"><input type="checkbox" data-se="${esc(e)}"${on.indexOf(e) >= 0 ? ' checked' : ''}>${esc(fn(e))}</label>`).join('') || '<div class="sub">Brak encji cover</div>'}${ordBox(ordL = on.length ? on : ents(/^cover\./))}${nmBox(on.length ? on : ents(/^cover\./))}`; }
  else if (T.t === 'thermo') body = `<label class="f">Termostat</label>${sel('e', ents(/^climate\./).map((e) => [e, fn(e)]), p.e || '', 'pierwszy z konfiguracji')}<label class="f">Nazwa</label><input type="text" data-sn value="${esc(p.n || '')}" placeholder="z encji">`;
  else if (T.t === 'media') { const mp = ents(/^media_player\./).filter((e) => !/browser_mod/i.test(e)), on = Array.isArray(p.es) ? p.es : []; body = `${cb('auto', 'Pokazuj aktualnie grający odtwarzacz (kilka grających – przełączanie przeciągnięciem w lewo / prawo)', !!p.auto)}${p.auto ? cb('idlepick', 'Gdy nic nie gra: napis „Nic nie gra”, a po dotknięciu wybór urządzenia w okienku', p.idle === 'pick') : ''}${p.auto && p.idle === 'pick' ? '' : `<label class="f">${p.auto ? 'Gdy nic nie gra, pokazuj' : 'Odtwarzacz'}</label>${sel('e', mp.map((e) => [e, fn(e)]), p.e || '', p.auto ? '— pierwszy wstrzymany —' : '— wybierz —')}`}${p.auto ? `<label class="f">Odtwarzacze do śledzenia i wyboru (bez zaznaczenia = wszystkie)</label>${mp.map((e) => `<label class="c"><input type="checkbox" data-sl="es" data-v="${esc(e)}"${on.indexOf(e) >= 0 ? ' checked' : ''}>${esc(fn(e))}</label>`).join('')}` : ''}<label class="f">Nazwa</label><input type="text" data-sn value="${esc(p.n || '')}" placeholder="z encji">`; }
  else if (T.t === 'camera') body = `<label class="f">Kamera</label>${sel('e', ents(/^camera\./).map((e) => [e, fn(e)]), p.e || '', '— wybierz —')}<label class="f">Nazwa</label><input type="text" data-sn value="${esc(p.n || '')}" placeholder="z encji"><div class="sub" style="margin-top:6px">Obraz odświeża się co 20 s, dotknięcie otwiera podgląd Home Assistanta.</div>`;
  else if (T.t === 'entity') body = (p.mode === 'button' ? `<label class="f">Przełącznik / akcja</label>${sel('e', ents(/^(switch|input_boolean|script|scene|button|input_button|fan|lock)\./).filter((e) => !/browser_mod/i.test(e)).map((e) => [e, fn(e) + ' · ' + e.split('.')[0]]), p.e || '', '— wybierz —')}` : `<label class="f">Encja</label><input type="text" list="stelist" data-sx="e" value="${esc(p.e || '')}" placeholder="np. sensor.temperatura"><datalist id="stelist">${Object.keys(h.states).filter((e) => !/browser_mod/i.test(e)).sort().map((e) => `<option value="${esc(e)}">${esc(fn(e))}</option>`).join('')}</datalist>`) + `
      <label class="f">Nazwa</label><input type="text" data-sn value="${esc(p.n || '')}" placeholder="z encji"><label class="f">Ikona</label><div class="row" style="gap:6px"><input type="text" data-sx="ic" value="${esc(typeof p.ic === 'string' ? p.ic : '')}" placeholder="z encji" style="flex:1"><button class="g s" data-icpk1>Wybierz</button></div>
      <label class="f">Działanie</label>${sel('mode', [['value', 'wartość (dotknięcie = szczegóły)'], ['button', 'przycisk (włącz / wyłącz / uruchom)']], p.mode || '', 'automatycznie')}`;
  else if (T.t === 'gauge') body = `<label class="f">Czujnik</label><input type="text" list="stelist3" data-sx="e" value="${esc(p.e || '')}" placeholder="np. sensor.temperatura"><datalist id="stelist3">${ents(/^(sensor|input_number|number)\./).filter((e) => !isNaN(parseFloat(h.states[e].state))).map((e) => `<option value="${esc(e)}">${esc(fn(e))}</option>`).join('')}</datalist>
      <label class="f">Nazwa</label><input type="text" data-sn value="${esc(p.n || '')}" placeholder="z encji"><div class="row" style="gap:6px"><div style="flex:1"><label class="f">Minimum</label><input type="text" data-sx="min" value="${esc(p.min != null ? p.min : '')}" placeholder="0"></div><div style="flex:1"><label class="f">Maksimum</label><input type="text" data-sx="max" value="${esc(p.max != null ? p.max : '')}" placeholder="100"></div></div>
      <div class="row" style="gap:6px"><div style="flex:1"><label class="f">Ostrzeżenie od</label><input type="text" data-sx="w" value="${esc(p.w != null ? p.w : '')}" placeholder="—"></div><div style="flex:1"><label class="f">Alarm od</label><input type="text" data-sx="c" value="${esc(p.c != null ? p.c : '')}" placeholder="—"></div><div style="flex:1"><label class="f">Jednostka</label><input type="text" data-sx="u" value="${esc(p.u || '')}" placeholder="z encji"></div></div>`;
  else if (T.t === 'graph') body = `<label class="f">Czujnik (wykres z 24 h)</label><input type="text" list="stelist3" data-sx="e" value="${esc(p.e || '')}" placeholder="np. sensor.temperatura"><datalist id="stelist3">${ents(/^sensor\./).filter((e) => !isNaN(parseFloat(h.states[e].state))).map((e) => `<option value="${esc(e)}">${esc(fn(e))}</option>`).join('')}</datalist>
      <label class="f">Nazwa</label><input type="text" data-sn value="${esc(p.n || '')}" placeholder="z encji"><label class="f">Kolor linii</label><input type="color" data-sx="col" value="${esc(p.col || '#6ea8ff')}" style="width:100%;height:38px">`;
  else if (T.t === 'people') { const on = Array.isArray(p.e) ? p.e : [], PE = ents(/^person\./); body = `<label class="f">Nazwa kafelka</label><input type="text" data-sn value="${esc(p.n || '')}" placeholder="Domownicy"><label class="f">Osoby (bez zaznaczenia = wszystkie)</label>${PE.map((e) => `<label class="c"><input type="checkbox" data-se="${esc(e)}"${on.indexOf(e) >= 0 ? ' checked' : ''}>${esc(fn(e))}</label>`).join('') || '<div class="sub">Brak encji person</div>'}${ordBox(ordL = on.length ? on : PE)}${nmBox(on.length ? on : PE)}`; }
  else if (T.t === 'alarm') body = `<label class="f">Centrala alarmu</label>${sel('e', ents(/^alarm_control_panel\./).map((e) => [e, fn(e)]), p.e || '', 'pierwsza z HA')}<label class="f">Nazwa</label><input type="text" data-sn value="${esc(p.n || '')}" placeholder="z encji"><div class="sub" style="margin-top:6px">Gdy centrala wymaga kodu, na kafelku pojawi się klawiatura.</div>`;
  else if (T.t === 'slider') body = `<label class="f">Encja</label>${sel('e', ents(/^(light|cover|input_number|number|media_player|fan)\./).filter((e) => !/browser_mod/i.test(e)).map((e) => [e, fn(e) + ' · ' + e.split('.')[0]]), p.e || '', '— wybierz —')}<label class="f">Nazwa</label><input type="text" data-sn value="${esc(p.n || '')}" placeholder="z encji"><div class="sub" style="margin-top:6px">Światło – jasność, zasłona – położenie, odtwarzacz – głośność, wentylator – prędkość, liczba – wartość.</div>`;
  else if (T.t === 'todo') body = `<label class="f">Lista</label>${sel('e', ents(/^todo\./).map((e) => [e, fn(e)]), p.e || '', 'pierwsza z HA')}<label class="f">Nazwa</label><input type="text" data-sn value="${esc(p.n || '')}" placeholder="z encji"><label class="f">Ile pozycji pokazać</label>${sel('lim', [4, 6, 8, 10, 15, 20].map((x) => [String(x), String(x)]), p.lim ? String(p.lim) : '', '8')}<div class="sub" style="margin-top:6px">Dotknięcie pozycji oznacza ją jako zrobioną.</div>`;
  else if (T.t === 'timers') { const on = Array.isArray(p.e) ? p.e : [], TE = ents(/^timer\./); body = `<label class="f">Nazwa kafelka</label><input type="text" data-sn value="${esc(p.n || '')}" placeholder="Minutniki"><label class="f">Minutniki (bez zaznaczenia = wszystkie)</label>${TE.map((e) => `<label class="c"><input type="checkbox" data-se="${esc(e)}"${on.indexOf(e) >= 0 ? ' checked' : ''}>${esc(fn(e))}</label>`).join('') || '<div class="sub">Brak encji timer</div>'}${ordBox(ordL = on.length ? on : TE)}${nmBox(on.length ? on : TE)}`; }
  else if (T.t === 'text') body = `<label class="f">Treść</label><textarea data-sx="txt" rows="6" style="width:100%;box-sizing:border-box" placeholder="# Nagłówek&#10;Zwykły tekst, **pogrubienie**&#10;Temperatura: [[sensor.temperatura]]">${esc(p.txt || '')}</textarea><div class="sub" style="margin-top:6px"># nagłówek, ## podtytuł, **pogrubienie**, [[encja]] wstawia jej stan.</div>`;
  else body = '<div class="sub">Ten kafelek nie ma ustawień – możesz zmienić jego położenie i rozmiar.</div>';
  const others = Object.keys(C.tiles).filter((x) => !L.pos[x]);
  const dirty = c._stEdDirty ? c._stEdDirty() : true, DV = ({tablet: 'tablet', desktop: 'komputer', phone: 'telefon'})[E.dev] || E.dev;
  const TAB = T ? (window.STTAB || 'c') : 'c'; let tabH = '';
  if (T) {
    tabH = `<div class="sttab">${[['c', 'Treść'], ['s', 'Styl'], ['a', 'Akcje'], ['v', 'Widoczność']].map((x) => `<button class="${TAB === x[0] ? 'on' : ''}" data-stt="${x[0]}">${x[1]}${x[0] === 's' && T.s ? ' •' : x[0] === 'a' && T.a ? ' •' : x[0] === 'v' && T.v ? ' •' : ''}</button>`).join('')}</div>`;
    const DL = `<datalist id="stelist2">${Object.keys(h.states).filter((e) => !/browser_mod/i.test(e)).sort().map((e) => `<option value="${esc(e)}">${esc(fn(e))}</option>`).join('')}</datalist>`;
    if (TAB === 'c') {
      const tcur = T.t === 'entity' && p.mode === 'button' ? 'btn' : T.t, devs = [['tablet', 'Tablet'], ['desktop', 'Komputer'], ['phone', 'Telefon']].filter((d) => d[0] !== E.dev);
      body += `<div class="stx"><label class="f">Typ kafelka</label><select data-sttype>${ST_CAT.map((x) => `<option value="${x[0]}"${x[0] === tcur ? ' selected' : ''}>${esc(x[1])}</option>`).join('')}</select>
        <div class="row" style="flex-wrap:wrap;gap:6px;margin-top:10px"><button class="g s" data-stdup>Duplikuj</button>${devs.map((d) => `<button class="g s" data-stcp="${d[0]}"${C[d[0]] && C[d[0]].pos && C[d[0]].pos[id] ? ' disabled' : ''}>Kopiuj na: ${d[1]}</button>`).join('')}</div></div>`;
    } else if (TAB === 's') {
      const S0 = T.s || {}, bgm = S0.bg === 'none' ? 'none' : S0.bg ? 'col' : '';
      const RS = [['', 'Kafelkowy', 'wybór informacji (temperatura, światła, media…) w zakładce Treść'], ['c', 'Klasyczny', 'grafika pokoju, obecność, liczba świateł, temperatura po prawej'], ['m', 'Nowoczesny', 'ikona w kolorowym kwadracie, duża nazwa, temperatura i wilgotność']];
      body = (T.t === 'room' ? `<label class="f">Wygląd kafelka</label>${RS.map((x) => `<label class="c"><input type="radio" name="rsty" data-rsty="${x[0]}"${(p.sty || '') === x[0] ? ' checked' : ''}><span><b>${x[1]}</b><small style="display:block;opacity:.7">${x[2]}</small></span></label>`).join('')}<hr style="border:0;border-top:1px solid var(--bd,rgba(255,255,255,.1));margin:12px 0">` : '') + `<label class="f">Tło kafelka</label><select data-sbg><option value=""${bgm === '' ? ' selected' : ''}>domyślne</option><option value="none"${bgm === 'none' ? ' selected' : ''}>przezroczyste</option><option value="col"${bgm === 'col' ? ' selected' : ''}>własny kolor</option></select>${bgm === 'col' ? `<input type="color" data-sbgc value="${esc(/^#[0-9a-f]{6}$/i.test(S0.bg) ? S0.bg : '#1c2740')}" style="margin-top:6px;width:100%;height:38px">` : ''}
        <label class="c"><input type="checkbox" data-sflag="nb"${S0.nb ? ' checked' : ''}>Bez ramki</label><label class="c"><input type="checkbox" data-sflag="ns"${S0.ns ? ' checked' : ''}>Bez cienia</label>
        <label class="f">Zaokrąglenie rogów ${S0.r != null ? '· ' + S0.r + ' px' : '· domyślne'}</label><div class="row" style="gap:8px;align-items:center"><input type="range" min="0" max="40" step="2" data-srad value="${S0.r != null ? S0.r : 22}" style="flex:1"><button class="g s" data-srad0>domyślne</button></div>
        <label class="f">Rozmiar treści</label><div class="row" style="gap:8px;align-items:center"><button class="g s" data-sz="-10">−</button><b style="min-width:52px;text-align:center">${S0.z || 100}%</b><button class="g s" data-sz="10">+</button><button class="g s" data-sz="0">100%</button></div>
        <div class="row" style="margin-top:12px"><button class="g s" data-sreset>Przywróć domyślny wygląd</button></div>`;
    } else if (TAB === 'a') {
      const A0 = T.a || {}, VL = c._pStoViewList ? c._pStoViewList() : [];
      body = [['tap', 'Dotknięcie'], ['hold', 'Przytrzymanie']].map(([kd, lb]) => { const a = A0[kd] || {};
        return `<label class="f">${lb}</label><select data-ak="${kd}">${[['', 'domyślne dla kafelka'], ['none', 'nic'], ['toggle', 'przełącz / uruchom encję'], ['more', 'okno szczegółów encji'], ['view', 'otwórz widok'], ['svc', 'wywołaj usługę']].map((x) => `<option value="${x[0]}"${(a.k || '') === x[0] ? ' selected' : ''}>${x[1]}</option>`).join('')}</select>
          ${['toggle', 'more', 'svc'].includes(a.k) ? `<input type="text" list="stelist2" data-ae="${kd}" value="${esc(a.e || '')}" placeholder="encja (puste = encja kafelka)" style="margin-top:6px">` : ''}
          ${a.k === 'view' ? `<select data-av="${kd}" style="margin-top:6px"><option value="">— wybierz widok —</option>${VL.map((v) => `<option value="${esc(v[0])}"${a.view === v[0] ? ' selected' : ''}>${esc(v[1])}</option>`).join('')}</select>` : ''}
          ${a.k === 'svc' ? `<input type="text" data-as="${kd}" value="${esc(a.svc || '')}" placeholder="np. script.turn_on albo light.turn_on" style="margin-top:6px"><input type="text" data-ad="${kd}" value="${esc(a.data || '')}" placeholder='dane JSON (opcjonalnie), np. {"brightness_pct": 40}' style="margin-top:6px">` : ''}`; }).join('') + DL
        + '<div class="sub" style="margin-top:8px">„Domyślne” zostawia zachowanie kafelka (np. przełączniki świateł). Własne dotknięcie działa po dotknięciu tła kafelka; przyciski w środku działają jak dotąd.</div>';
    } else {
      const V0 = T.v || {}, PP = Object.keys(h.states).filter((e) => /^person\./.test(e) && h.states[e].attributes.user_id), uon = Array.isArray(V0.u) ? V0.u : [];
      body = `<div class="sub" style="margin-bottom:6px">Kafelek widać tylko, gdy warunek jest spełniony. W edytorze ukryty kafelek jest przygaszony.</div>
        <label class="f">Gdy encja</label><input type="text" list="stelist2" data-ve value="${esc(V0.e || '')}" placeholder="np. binary_sensor.ktos_w_domu (puste = zawsze)">${DL}
        ${V0.e ? `<div class="row" style="gap:6px;margin-top:6px"><select data-vop style="flex:none;width:90px">${[['eq', '='], ['ne', '≠'], ['gt', '>'], ['lt', '<']].map((x) => `<option value="${x[0]}"${(V0.op || 'eq') === x[0] ? ' selected' : ''}>${x[1]}</option>`).join('')}</select><input type="text" data-vval value="${esc(V0.val == null ? '' : V0.val)}" placeholder="wartość, np. on / home / 20" style="flex:1"></div><div class="sub">Teraz: ${esc((h.states[V0.e] || {}).state || 'brak encji')}</div>` : ''}
        <label class="f">Tylko dla użytkowników (bez zaznaczenia = wszyscy)</label>${PP.map((e) => `<label class="c"><input type="checkbox" data-vu="${esc(h.states[e].attributes.user_id)}"${uon.indexOf(h.states[e].attributes.user_id) >= 0 ? ' checked' : ''}>${esc(fn(e))}</label>`).join('') || '<div class="sub">Brak osób powiązanych z użytkownikami</div>'}`;
    }
  }
  const scA = (() => { let e = box.parentElement; while (e && e !== document.body && !(e.scrollHeight > e.clientHeight + 2 && /auto|scroll/.test(getComputedStyle(e).overflowY))) e = e.parentElement; return e && e !== document.body ? e : document.scrollingElement; })(), top0 = scA ? scA.scrollTop : 0, inner0 = $$('div[style*="overflow:auto"], .stord', box).map((x) => x.scrollTop), sel0 = box.dataset.sel || '';   /* zachowanie przewiniecia list przy zaznaczaniu */
  const tnm = (tt) => tt && tt.t === 'entity' && tt.p && tt.p.mode === 'button' ? 'Przycisk' : c._pStoTName(tt.t);
  box.innerHTML = `<div class="stact"><div class="sub" style="margin:0 0 6px">Edycja · ${esc(DV)}${dirty ? ' · <b style="color:#ffc861">niezapisane zmiany</b>' : ''}</div><div class="row" style="flex-wrap:wrap;gap:6px"><button class="g s" data-sact="undo"${E.hist && E.hist.length ? '' : ' disabled'}>${ic('undo')}Cofnij</button><button class="g s" data-sact="def">${ic('backup-restore')}Domyślny</button><button class="g s" data-sact="cancel">${ic('close')}Anuluj</button><button class="s" data-sact="save"${dirty ? '' : ' disabled'}>${ic('check')}Zapisz</button></div></div>
  <h3 class="lbl">${T ? 'Kafelek · ' + esc(tnm(T)) : 'Kafelki Studio'}</h3><div class="card">${tabH}${body}${T ? `<div class="row" style="margin-top:10px"><button class="g s" id="stdel">${ic('delete-outline')}Usuń z tego urządzenia</button></div>` : ''}</div>
    ${cpH}${dockH}<h3 class="lbl">Dodaj kafelek</h3><div class="card"><div class="stq">${ic('magnify')}<input type="search" id="stq" placeholder="Szukaj kafelka…" value="${esc(window.STQ || '')}"></div>${[...new Set(ST_CAT.map((x) => x[3]))].map((cg) => `<div class="stcg" data-cg="${esc(cg)}"><div class="stcgl">${esc(cg)}</div><div class="stcgg">${ST_CAT.filter((x) => x[3] === cg).map((x) => `<button class="stci" data-sadd="${x[0]}" data-q="${esc((x[1] + ' ' + x[0]).toLowerCase())}">${ic(x[2])}<span>${esc(x[1])}</span></button>`).join('')}</div></div>`).join('')}
    ${others.length ? `<label class="f">Kafelki z innych urządzeń (wstaw tutaj)</label><div class="row" style="flex-wrap:wrap;gap:6px">${others.map((x) => `<button class="g s" data-splace="${esc(x)}">${ic('plus')}${esc(c._pStoTName(C.tiles[x].t))}</button>`).join('')}</div>` : ''}</div>`;
  if (sel0 === String(id || '')) { $$('div[style*="overflow:auto"], .stord', box).forEach((x, i) => { if (inner0[i]) x.scrollTop = inner0[i]; }); if (scA) scA.scrollTop = top0; } box.dataset.sel = String(id || '');
  if (T) {
    $$('[data-stt]', box).forEach((b) => b.onclick = () => { window.STTAB = b.dataset.stt; stPanel(); });
    const tsel = $('[data-sttype]', box); if (tsel) tsel.onchange = () => c._stEdType(id, tsel.value);
    const dup = $('[data-stdup]', box); if (dup) dup.onclick = () => c._stEdDup(id);
    $$('[data-stcp]', box).forEach((b) => b.onclick = () => c._stEdCopyTo(id, b.dataset.stcp));
    const S0 = Object.assign({}, T.s || {}), setS = (pt) => { const n = Object.assign({}, S0, pt); Object.keys(n).forEach((k) => { if (n[k] === undefined || n[k] === null || n[k] === false || n[k] === '') delete n[k]; }); c._stEdSet(id, 's', n); };
    const bg = $('[data-sbg]', box); if (bg) bg.onchange = () => setS({bg: bg.value === 'col' ? '#1c2740' : bg.value || undefined});
    const bgc = $('[data-sbgc]', box); if (bgc) bgc.onchange = () => setS({bg: bgc.value});
    $$('[data-sflag]', box).forEach((x) => x.onchange = () => setS({[x.dataset.sflag]: x.checked || undefined}));
    const rad = $('[data-srad]', box); if (rad) rad.onchange = () => setS({r: +rad.value}); const rad0 = $('[data-srad0]', box); if (rad0) rad0.onclick = () => setS({r: undefined});
    $$('[data-sz]', box).forEach((b) => b.onclick = () => { const d = +b.dataset.sz, z = d ? Math.max(50, Math.min(200, (S0.z || 100) + d)) : 100; setS({z: z === 100 ? undefined : z}); });
    const srs = $('[data-sreset]', box); if (srs) srs.onclick = () => c._stEdSet(id, 's', undefined);
    const A0 = JSON.parse(JSON.stringify(T.a || {})), setA = (kd, pt) => { const a = Object.assign({}, A0[kd] || {}, pt); Object.keys(a).forEach((k) => { if (a[k] === undefined || a[k] === '') delete a[k]; }); if (a.k) A0[kd] = a; else delete A0[kd]; c._stEdSet(id, 'a', Object.keys(A0).length ? A0 : undefined); };
    $$('[data-ak]', box).forEach((x) => x.onchange = () => setA(x.dataset.ak, {k: x.value || undefined}));
    $$('[data-ae]', box).forEach((x) => x.onchange = () => setA(x.dataset.ae, {e: x.value.trim() || undefined}));
    $$('[data-av]', box).forEach((x) => x.onchange = () => setA(x.dataset.av, {view: x.value || undefined}));
    $$('[data-as]', box).forEach((x) => x.onchange = () => setA(x.dataset.as, {svc: x.value.trim() || undefined}));
    $$('[data-ad]', box).forEach((x) => x.onchange = () => { const v = x.value.trim(); if (v) { try { JSON.parse(v); } catch (e) { x.style.borderColor = '#ff5d73'; return; } } setA(x.dataset.ad, {data: v || undefined}); });
    const V0 = Object.assign({}, T.v || {}), setV = (pt) => { const v = Object.assign({}, V0, pt); Object.keys(v).forEach((k) => { if (v[k] === undefined || v[k] === '' || (Array.isArray(v[k]) && !v[k].length)) delete v[k]; }); c._stEdSet(id, 'v', Object.keys(v).length ? v : undefined); };
    const ve = $('[data-ve]', box); if (ve) ve.onchange = () => setV({e: ve.value.trim() || undefined, op: ve.value.trim() ? (V0.op || 'eq') : undefined, val: ve.value.trim() ? V0.val : undefined});
    const vop = $('[data-vop]', box); if (vop) vop.onchange = () => setV({op: vop.value});
    const vv = $('[data-vval]', box); if (vv) vv.onchange = () => setV({val: vv.value.trim()});
    $$('[data-vu]', box).forEach((x) => x.onchange = () => { const u = (Array.isArray(V0.u) ? V0.u : []).filter((y) => y !== x.dataset.vu); if (x.checked) u.push(x.dataset.vu); setV({u}); });
  }
  { const q = $('#stq', box), flt = () => { const v = (q.value || '').trim().toLowerCase(); window.STQ = v; $$('.stci', box).forEach((b) => { b.style.display = !v || b.dataset.q.indexOf(v) >= 0 ? '' : 'none'; }); $$('.stcg', box).forEach((g) => { g.style.display = [...g.querySelectorAll('.stci')].some((b) => b.style.display !== 'none') ? '' : 'none'; }); }; if (q) { q.oninput = flt; flt(); } }
  $$('[data-cpl]', box).forEach((b) => b.onclick = () => c._stEdCopyLayout(b.dataset.cpl));
  $$('[data-rsty]', box).forEach((x) => x.onchange = () => { if (x.checked) set({sty: x.dataset.rsty || undefined}); });
  $$('[data-sact]', box).forEach((b) => b.onclick = () => { if (!b.disabled) c._stEdAct(b.dataset.sact); });
  const set = (patch) => c._stEdProp(id, patch);
  $$('[data-sp]', box).forEach((x) => x.onchange = () => { if (x.dataset.sp === 'idlepick') { set({idle: x.checked ? 'pick' : undefined}); return; } const k = x.dataset.sp, dflOn = ['hello', 'date', 'desc', 'hum', 'fx', 'off', 'nd', 'bh', 'bc', 'bw', 'bt', 'ev'].indexOf(k) >= 0; set({[k]: dflOn ? (x.checked ? undefined : false) : (x.checked ? true : undefined)}); });
  $$('[data-ss]', box).forEach((x) => x.onchange = () => { const k = x.dataset.ss; set({[k]: x.value ? (k === 'n' ? +x.value : x.value) : undefined}); });
  const sn = $('[data-sn]', box); if (sn) sn.onchange = () => set({n: sn.value.trim() || undefined});
  $$('[data-sx]', box).forEach((x) => x.onchange = () => set({[x.dataset.sx]: x.value.trim() || undefined}));
  if (ordL) dragList($('#stordl', box), (a, b) => { const o = ordL.slice(), [x] = o.splice(a, 1); o.splice(b, 0, x); set({e: o}); });
  $$('[data-icpk]', box).forEach((b) => b.onclick = () => { const en = b.dataset.icpk, cur = p.ic && typeof p.ic === 'object' ? p.ic[en] : ''; iconPick(cur, (v) => { const icm = Object.assign({}, p.ic && typeof p.ic === 'object' ? p.ic : {}); if (v) icm[en] = v; else delete icm[en]; set({ic: Object.keys(icm).length ? icm : undefined}); }); });
  $$('[data-icpk1]', box).forEach((b) => b.onclick = () => iconPick(p.ic && typeof p.ic === 'string' ? p.ic : '', (v) => set({ic: v || undefined})));
  { const ns = $('[data-nmsel]', box); if (ns) ns.onchange = () => { window.STNM = ns.value; stPanel(); }; }
  $$('[data-snm]', box).forEach((x) => x.onchange = () => { const nm = Object.assign({}, p.nm || {}), v = x.value.trim(); if (v) nm[x.dataset.snm] = v; else delete nm[x.dataset.snm]; set({nm: Object.keys(nm).length ? nm : undefined}); });
  $$('[data-sl]', box).forEach((x) => x.onchange = () => { const k = x.dataset.sl, cur = (Array.isArray(p[k]) ? p[k] : []).filter((v) => v !== x.dataset.v); if (x.checked) cur.push(x.dataset.v); set({[k]: cur.length ? cur : undefined}); });
  $$('[data-se]', box).forEach((x) => x.onchange = () => { const cur = (Array.isArray(p.e) ? p.e : []).filter((v) => v !== x.dataset.se); if (x.checked) cur.push(x.dataset.se); set({e: cur.length ? cur : undefined}); });
  $$('[data-sh]', box).forEach((x) => x.onchange = () => { const cur = (Array.isArray(p.show) ? p.show : ['t', 'h', 'lux', 'occ', 'light', 'art']).filter((v) => v !== x.dataset.sh); if (x.checked) cur.push(x.dataset.sh); set({show: cur}); });
  const dl = $('#stdel', box); if (dl) dl.onclick = () => c._stEdDel(id);
  const bg = $('#stbg', box); if (bg) bg.onchange = () => c._stEdBg(bg.checked);
  $$('[data-sadd]', box).forEach((x) => x.onclick = () => x.dataset.sadd === 'btn' ? c._stEdAdd('entity', {mode: 'button'}) : c._stEdAdd(x.dataset.sadd, x.dataset.sadd === 'weather' ? {fc: 'h', n: 4} : {}));
  $$('[data-splace]', box).forEach((x) => x.onclick = () => c._stEdPlace(x.dataset.splace));
}
