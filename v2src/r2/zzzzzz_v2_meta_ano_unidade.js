// ---------- v2: meta do ano em livros, páginas ou horas (Bia, 29/11) ----------
// Metas › Ano › Editar meta ganha "Livros · Páginas · Horas". A meta em livros continua em db.yearGoals (nada muda para
// quem usa livros, nem para a sincronização e a retrospectiva). Páginas e horas ficam à parte:
//   db.yearGoalU = { 'AAAA': 'pag' | 'hor' }   (sem a chave = livros)
//   db.yearGoalAlt = { 'AAAA': { pag: n, hor: n } }
// Progresso de páginas: soma das páginas registradas no ano (pagesByDay, a mesma conta de Estatísticas › Tempo de leitura).
// Progresso de horas: minutos das sessões com cronômetro (db.focus) + tempo de audiolivro, que sai das páginas registradas no
// audiolivro convertidas pela duração (e.audioMin). Páginas que já vieram de uma sessão cronometrada do mesmo livro e dia não
// contam duas vezes. Aparece em Metas › Ano, no cartão Meta do Hoje e no anel da Jornada.
const lvYGU = (y) => { const u = ((db.yearGoalU || {})[y]) || 'liv'; return u === 'pag' || u === 'hor' ? u : 'liv'; };
const lvYGAlt = (y, u) => Number((((db.yearGoalAlt || {})[y]) || {})[u]) || 0;
function lvYearPages(y) { let n = 0; try { const by = pagesByDay(); for (const d in by) if (d.startsWith(y)) n += Number(by[d]) || 0; } catch {} return n; }
function lvYearMinutes(y) {
  let min = 0; const fp = new Map();
  for (const f of db.focus || []) { if (!String(f.date || '').startsWith(y)) continue; min += Number(f.minutes) || 0; if (f.libId && f.pages > 0) { const k = f.libId + '|' + String(f.date).slice(0, 10); fp.set(k, (fp.get(k) || 0) + Number(f.pages)); } }
  for (const e of lib()) { if (e.format !== 'AUDIO' || !(Number(e.audioMin) > 0) || e.link) continue; let total = 0; try { total = readingInfo(e).total; } catch {} if (!(total > 0)) continue;
    for (const l of e.readLog || []) { const d = String(l.date || '').slice(0, 10); if (!d.startsWith(y)) continue; const k = e.id + '|' + d, used = fp.get(k) || 0; let p = Number(l.pages) || 0;
      if (used > 0) { const c = Math.min(used, Math.max(0, p)); fp.set(k, used - c); p -= c; } if (p > 0) min += (p / total) * Number(e.audioMin); } }
  return Math.round(min);
}
// meta do ano na unidade escolhida: { y, u, target, done, left } (null = livros)
function lvYearAlt() { const y = todayISO().slice(0, 4), u = lvYGU(y); if (u === 'liv') return null; const target = lvYGAlt(y, u); if (!target) return null;
  const done = u === 'pag' ? lvYearPages(y) : Math.floor(lvYearMinutes(y) / 60); return { y, u, target, done, left: Math.max(0, target - done) }; }
const lvNum = (n) => Number(n || 0).toLocaleString('pt-BR');
const lvUnitTxt = (u, n) => u === 'pag' ? (n === 1 ? 'página' : 'páginas') : (n === 1 ? 'hora' : 'horas');
{ const st = document.createElement('style'); st.textContent = `.mtn .mnote{text-align:center;margin:0 12px 4px;font-size:12.5px;color:var(--ink-2)}`; TR.append(st); }
// Metas › Ano
{ const _a = mtnAno; mtnAno = function () {
    const y = todayISO().slice(0, 4), ed = S.mtnEd === 'ano', u = ed ? (S.mtnYU || lvYGU(y)) : lvYGU(y);
    const chips = ed ? `<div class="mchips" role="group" aria-label="Contar em">${[['liv', 'Livros'], ['pag', 'Páginas'], ['hor', 'Horas']].map(([k, l]) => `<button type="button" class="${u === k ? 'on' : ''}" data-mt="yunit" data-k="${k}" aria-pressed="${u === k}">${l}</button>`).join('')}</div>` : '';
    const orig = _a.apply(this, arguments);
    if (u === 'liv') return ed ? orig.replace('<div class="medit">', chips + '<div class="medit">') : orig;
    const tgt = lvYGAlt(y, u), done = u === 'pag' ? lvYearPages(y) : Math.floor(lvYearMinutes(y) / 60), left = Math.max(0, tgt - done);
    const end = new Date(Number(y), 11, 31, 12), today = new Date(todayISO() + 'T12:00:00'), dLeft = Math.max(1, Math.round((end - today) / 86400000) + 1);
    const ritmo = u === 'pag' ? `cerca de ${lvNum(Math.ceil(left / dLeft))} por dia` : `cerca de ${lvNum(Math.ceil(left * 60 / dLeft))} min por dia`;
    const nLidos = lib().filter((e) => e.status === 'LIDO' && String(e.finishedAt || '').startsWith(y)).length;
    let h = mtnRing(done, tgt, `${lvUnitTxt(u, done)} em ${y}`)
      + `<p class="mfr">${!tgt ? `Quantas ${u === 'pag' ? 'páginas' : 'horas'} você quer ler em ${y}?` : left > 0 ? `${left === 1 ? 'Falta' : 'Faltam'} <span>${lvNum(left)} ${lvUnitTxt(u, left)}</span> · ${ritmo}` : 'Meta do ano batida!'}${nLidos ? ` · ${nLidos} ${nLidos === 1 ? 'livro lido' : 'livros lidos'}` : ''}</p>`
      + `<p class="mnote">${u === 'pag' ? 'Soma das páginas que você registrou no ano.' : 'Sessões com cronômetro e tempo ouvido de audiolivro.'}</p>`
      + chips + mtnEdit('ano', tgt, u === 'pag' ? 'pág./ano' : 'h/ano');
    // capas dos lidos, Meu ano em livros e Detalhes continuam como estão
    const i = orig.search(/<div class="mcv"|<button type="button" class="mrow"/); if (i >= 0) h += orig.slice(i);
    return h; }; }
// toques: unidade, editar, passo e salvar (antes do tratador da tela, para não gravar páginas como livros)
document.addEventListener('click', (ev) => {
  const t = ev.composedPath && ev.composedPath()[0], b = t && t.closest && t.closest('.mtn [data-mt]'); if (!b) return;
  const a = b.dataset.mt, k = b.dataset.k, y = todayISO().slice(0, 4), stop = () => { ev.stopImmediatePropagation(); ev.stopPropagation(); };
  const def = (u) => u === 'pag' ? (lvYGAlt(y, 'pag') || 6000) : u === 'hor' ? (lvYGAlt(y, 'hor') || 100) : (() => { try { return yearInfo().target || 24; } catch { return 24; } })();
  if (a === 'yunit') { stop(); S.mtnYU = k; S.mtnVal = def(k); return mtnDraw(false); }
  if (a === 'edit' && k === 'ano') { stop(); S.mtnEd = 'ano'; S.mtnYU = lvYGU(y); S.mtnVal = def(S.mtnYU); return mtnDraw(false); }
  if (S.mtnEd !== 'ano') return;
  const u = S.mtnYU || lvYGU(y);
  if (a === 'step' && u !== 'liv') { stop(); const st = u === 'pag' ? 100 : 5, max = u === 'pag' ? 100000 : 3000; S.mtnVal = Math.max(st, Math.min(max, (Number(S.mtnVal) || st) + Number(b.dataset.v) * st)); return mtnDraw(false); }
  if (a === 'save') {
    db.yearGoalU = { ...(db.yearGoalU || {}) };
    if (u === 'liv') { delete db.yearGoalU[y]; S.mtnYU = null; return; } // a tela grava a meta em livros como sempre
    stop(); db.yearGoalU[y] = u; db.yearGoalAlt = { ...(db.yearGoalAlt || {}) }; db.yearGoalAlt[y] = { ...(db.yearGoalAlt[y] || {}), [u]: Number(S.mtnVal) || 0 };
    S.mtnEd = null; S.mtnYU = null; save(); try { renderHome(todayISO()); } catch {} toast('Meta salva'); return mtnDraw(false); }
  if (a === 'tab') S.mtnYU = null;
}, true);
// cartão Meta do Hoje
{ const _h = v3HeroHTML; v3HeroHTML = function () { const r = _h.apply(this, arguments); try {
    if (typeof r !== 'string' || !r.includes('data-h3="meta"')) return r; const A = lvYearAlt(); if (!A) return r;
    const sub = A.done >= A.target ? 'meta batida' : `de ${lvNum(A.target)} ${A.u === 'pag' ? 'pág.' : 'h'}`;
    return r.replace(/(<button type="button" data-h3="meta"[^>]*>)<small>Meta (\d{4})<\/small><b>[\s\S]*?<\/b><span>[\s\S]*?<\/span>/, (m, open, yy) => `${open.replace(/ class="loading" aria-busy="true"/, '')}<small>Meta ${yy}</small><b>${lvNum(A.done)}${A.u === 'hor' ? ' h' : ''}</b><span>${sub}</span>`); } catch { return r; } }; }
// anel da Jornada
{ const _j = jnHTML; jnHTML = function () { const r = _j.apply(this, arguments); try {
    const A = lvYearAlt(); if (!A || typeof r !== 'string') return r; const C = 2 * Math.PI * 44, pct = Math.min(1, A.done / A.target), un = A.u === 'pag' ? 'pág.' : 'h';
    const ring = `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" class="tr"/><circle cx="50" cy="50" r="44" class="fl" stroke-dasharray="${(C * pct).toFixed(1)} ${C.toFixed(1)}"/></svg>`;
    const big = A.u === 'pag' && A.done >= 10000 ? (Math.round(A.done / 100) / 10).toLocaleString('pt-BR') + ' mil' : lvNum(A.done);
    return r.replace(/<button type="button" class="jnring" data-jn="metas"[^>]*>[\s\S]*?<\/button>/, `<button type="button" class="jnring" data-jn="metas" aria-label="Meta ${A.y}: ${lvNum(A.done)} de ${lvNum(A.target)} ${lvUnitTxt(A.u, A.target)}">${ring}<span><b>${big}</b><small>de ${lvNum(A.target)} ${un}</small><em>Meta ${A.y}</em></span></button>`); } catch { return r; } }; }
// Jornada › atalho Metas ("meta do ano 17/25") e cartão do topo do Hoje ("Faltam 8 livros para a meta") na unidade escolhida
{ const _j = jnHTML; jnHTML = function () { let r = _j.apply(this, arguments); try { const A = lvYearAlt(); if (!A || typeof r !== 'string') return r; let Y = null; try { Y = yearInfo(); } catch {}
    const un = A.u === 'pag' ? ' pág.' : ' h', nv = lvNum(A.done) + '/' + lvNum(A.target) + un;
    if (Y && Y.target) { r = r.split('meta do ano ' + Y.done + '/' + Y.target).join('meta do ano ' + nv); r = r.split('>' + Y.done + ' de ' + Y.target + '<').join('>' + lvNum(A.done) + ' de ' + lvNum(A.target) + un + '<'); } } catch {} return r; }; }
{ const fix = (it) => { try { if (!Array.isArray(it) || it[0] !== 'meta') return it; const A = lvYearAlt(); if (!A) return it; const x = it.slice();
      if (A.done >= A.target) { x[3] = `Meta de ${A.y} batida`; x[4] = `${lvNum(A.done)} ${lvUnitTxt(A.u, A.done)} no ano`; return x; }
      const end = new Date(Number(A.y), 11, 31, 12), dl = Math.max(1, Math.round((end - new Date(todayISO() + 'T12:00:00')) / 864e5) + 1);
      x[3] = `Faltam ${lvNum(A.left)} ${lvUnitTxt(A.u, A.left)} para a meta de ${A.y}`; x[4] = A.u === 'pag' ? `cerca de ${lvNum(Math.ceil(A.left / dl))} por dia até dezembro` : `cerca de ${lvNum(Math.ceil(A.left * 60 / dl))} min por dia até dezembro`; return x; } catch { return it; } };
  const _m = v8DiaMsg; v8DiaMsg = function () { return fix(_m.apply(this, arguments)); };
  const _l = v8DiaList; v8DiaList = function () { const r = _l.apply(this, arguments); return Array.isArray(r) ? r.map(fix) : r; }; }
