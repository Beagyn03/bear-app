// ---------- v2: folga da Órbita sem prazo + texto sem culpa (Bia, 29/11) ----------
// Antes a folga só existia dentro do prazo de um livro (e.dueOff): quem não tinha prazo e não lia no fim de semana zerava a
// órbita. Agora a pessoa escolhe dias fixos de folga da semana (db.prefs.orbOff = [0..6], domingo = 0), que valem sempre,
// em Metas › Dia, no cartão da Órbita ("Dias de folga"). Folga não soma dia, só não quebra a sequência (igual à do prazo).
// Até 3 dias por semana, para a órbita continuar sendo de leitura.
// Quando a sequência quebra, o app acolhe: "Tudo bem pausar. Sua órbita recomeça hoje." (cartão da Órbita em Metas, página
// do calendário e um aviso único no Hoje); o cartão do Hoje diz "recomeça hoje" e, em dia de folga, "folga hoje".
const LV_DOW = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'], LV_DOWL = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
const lvOrbOff = () => { const a = (db.prefs || {}).orbOff; return Array.isArray(a) ? a.filter((n) => Number.isInteger(n) && n >= 0 && n <= 6) : []; };
const lvOrbOffTxt = () => { const a = lvOrbOff().slice().sort((x, y) => ((x + 6) % 7) - ((y + 6) % 7)); if (!a.length) return 'nenhum'; const n = a.map((i) => LV_DOW[i]); return n.length === 1 ? LV_DOWL[a[0]] : n.slice(0, -1).join(', ') + ' e ' + n[n.length - 1]; };
{ const _o = orbIsOff; orbIsOff = function (d) { try { if (_o.apply(this, arguments)) return true; const off = lvOrbOff(); if (!off.length) return false; return off.includes(new Date(d + 'T12:00:00').getDay()); } catch { return false; } }; }
// a contagem do perfil, dos lembretes e do cartão do topo (streakNow) passa a respeitar as mesmas folgas
{ const _sn = streakNow; streakNow = function () { try {
    const days = new Set(); for (const x of readingEvents()) if (x.pages > 0) days.add(x.date); for (const f of db.focus || []) if (f.date) days.add(f.date);
    let d = todayISO(); if (!days.has(d)) d = addDays(d, -1); let n = 0;
    for (let g = 0; g < 4000; g++) { if (days.has(d)) n++; else if (!orbIsOff(d)) break; d = addDays(d, -1); } return n; } catch { return _sn.apply(this, arguments); } }; }
// quebrou: já leu alguma vez, a sequência está em zero e hoje ainda não leu
const lvOrbBroke = (s) => !!(s && !s.cur && !s.today && s.days && s.days.size);
const LV_ORB_OK = 'Tudo bem pausar. Sua órbita recomeça hoje.';
// Metas › Dia: texto acolhedor e a linha "Dias de folga"
{ const _d = mtnDia; mtnDia = function () { let h = _d.apply(this, arguments); try {
    const i = h.indexOf('<div class="orbs">'); if (i < 0) return h; let s = null; try { s = orbStats(); } catch {}
    let tail = h.slice(i); const offHoje = (() => { try { return !s.today && orbIsOff(todayISO()); } catch { return false; } })();
    tail = tail.replace(/<p>[\s\S]*?<\/p>/, `<p>${s && s.today ? 'Leitura de hoje registrada.' : offHoje ? 'Hoje é folga: a órbita não quebra.' : lvOrbBroke(s) ? LV_ORB_OK : `Leia 1 página hoje para chegar a ${(s ? s.cur : 0) + 1} ${(s ? s.cur : 0) + 1 === 1 ? 'dia' : 'dias'}.`}${offHoje ? '' : ' Dias de folga não quebram a órbita.'}</p>`
      + `<button type="button" class="mrow lvfolga" data-mt="folga"><span class="t"><b>Dias de folga</b><small>${esc(lvOrbOffTxt())}</small></span>${v4ic('chev', 16)}</button>`);
    return h.slice(0, i) + tail; } catch (err) { console.warn('folga órbita', err); return h; } }; }
{ const st = document.createElement('style'); st.textContent = `.mtn .orbs .lvfolga{margin:8px 0 2px;min-height:48px;background:none}
.lvfg{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin:.8rem 0 .3rem}
.lvfg button{min-height:44px;border-radius:12px;border:1.5px solid var(--line,#ccc);background:none;color:var(--ink,#222);font:inherit;font-size:.82rem;font-weight:800;cursor:pointer;padding:0}
.lvfg button[aria-pressed=true]{background:var(--acc,#c46f2e);border-color:var(--acc,#c46f2e);color:var(--on-acc,#fff)}`; TR.append(st); document.head.append(st.cloneNode(true)); }
function lvOrbOffSheet() {
  let sel = lvOrbOff().slice(); const ORD = [1, 2, 3, 4, 5, 6, 0];
  const grid = () => ORD.map((i) => `<button type="button" data-dw="${i}" aria-pressed="${sel.includes(i)}" aria-label="${LV_DOWL[i]}">${LV_DOW[i]}</button>`).join('');
  lvDialog({ title: 'Dias de folga da órbita', label: 'Dias de folga da órbita',
    html: `<p>Nesses dias, ficar sem ler não quebra a sequência. Escolha até 3.</p><div class="lvfg" role="group" aria-label="Dias da semana">${grid()}</div>`,
    actions: [{ label: 'Salvar', cls: 'pri', fn: () => { db.prefs = db.prefs || {}; if (sel.length) db.prefs.orbOff = sel.slice().sort(); else delete db.prefs.orbOff; save(); toast(sel.length ? 'Folgas salvas' : 'Sem dias de folga'); try { S.listRedraw && S.listRedraw(); } catch {} try { renderHome(todayISO()); } catch {} } }, { label: 'Cancelar' }],
    onOpen: (box) => { box.querySelector('.lvfg').addEventListener('click', (ev) => { const b = ev.target.closest('[data-dw]'); if (!b) return; const i = Number(b.dataset.dw);
      if (sel.includes(i)) sel = sel.filter((x) => x !== i); else { if (sel.length >= 3) return toast('Escolha até 3 dias'); sel.push(i); }
      b.setAttribute('aria-pressed', String(sel.includes(i))); }); } });
}
TR.addEventListener('click', (ev) => { const b = ev.target.closest && ev.target.closest('.mtn [data-mt="folga"]'); if (!b) return; ev.stopPropagation(); lvOrbOffSheet(); }, true);
// cartão Órbita do Hoje: "folga hoje" e "recomeça hoje"
{ const _h = v3HeroHTML; v3HeroHTML = function () { const r = _h.apply(this, arguments); try {
    if (typeof r !== 'string' || !r.includes('data-h3="orb"')) return r; const s = orbStats(); if (s.today) return r;
    const sub = orbIsOff(todayISO()) ? 'folga hoje' : lvOrbBroke(s) ? 'recomeça hoje' : null; if (!sub) return r;
    return r.replace(/(data-h3="orb"[^>]*>[\s\S]*?<span>)(leia hoje|leia 1 página)(<\/span>)/, '$1' + sub + '$3'); } catch { return r; } }; }
// página do calendário da Órbita (Metas › Dia › Ver calendário): mesmo texto acolhedor e as folgas próprias
{ const fix = () => { try { const v = $('#shelflist'), tx = v && !v.hidden && v.querySelector('.orb-pg .orb-tx'); if (!tx) return; const s = orbStats();
    const sm = v.querySelector('.orb-big small'); if (sm && lvOrbBroke(s) && /fora de órbita/.test(sm.textContent)) sm.textContent = 'recomeça hoje';
    const t = 'Cada dia em que você atualiza a página de um livro conta. ' + (lvOrbBroke(s) ? LV_ORB_OK + ' ' : '') + (lvOrbOff().length ? 'Dias de folga (' + lvOrbOffTxt() + ') e as folgas de um prazo não quebram a órbita.' : 'As folgas de um prazo não quebram a órbita. Escolha dias de folga em Metas › Dia.');
    if (tx.textContent !== t) tx.textContent = t; } catch {} };
  const arm = () => { const v = $('#shelflist'); if (!v || v.__lvOrbFix) return !!v; v.__lvOrbFix = 1; new MutationObserver(fix).observe(v, { childList: true, subtree: true }); fix(); return true; };
  if (!arm()) setTimeout(arm, 1500); }
// Jornada: "Fora de órbita · leia hoje para contar" vira "Órbita em pausa · recomeça hoje" (e "folga hoje" no dia de folga)
{ const _j = jnHTML; jnHTML = function () { const r = _j.apply(this, arguments); try { if (typeof r !== 'string' || !r.includes('data-jn="orbita"')) return r; const s = orbStats(); if (s.today) return r;
    const off = orbIsOff(todayISO()), br = lvOrbBroke(s); if (!off && !br) return r;
    let x = r.replace(/(data-jn="orbita">[\s\S]*?)leia hoje para contar/, '$1' + (off ? 'folga hoje' : 'recomeça hoje')); if (br) x = x.replace('<b>Fora de órbita</b>', '<b>Órbita em pausa</b>'); return x; } catch { return r; } }; }
