// ---------- v2: "Tempo" ouvido no audiolivro (Bia, 29/11) ----------
// A folha Atualizar nova (g0, protótipo v177) tirou o "Tempo" porque ele valia para todo livro e dependia de uma duração
// escondida no menu (Lombada e edição). Volta só para AUDIOLIVRO, no lugar de "Posição" (que é do Kindle):
// Página · % · Tempo · Capítulo. A duração é pedida uma vez, na própria folha, e fica no livro (e.audioMin, o mesmo campo de
// antes). A pessoa digita onde parou (h:mm, ou só os números: 930 = 9:30) e o progresso sai do tempo: página equivalente =
// minutos ÷ duração × páginas. Guardamos também o minuto digitado (e.audioPos) para mostrar o mesmo tempo da próxima vez.
// Audiolivro abre em Tempo; e-book continua com % e Posição; livro físico, Página.
const lvIsAud = (e) => !!(e && e.format === 'AUDIO');
const lvHM = (m) => { m = Math.max(0, Math.round(Number(m) || 0)); return Math.floor(m / 60) + ':' + String(m % 60).padStart(2, '0'); };
const lvParseHM = (raw) => { const s = String(raw || '').trim(); if (!s) return null; let h, m;
  if (/[:h]/i.test(s)) { const p = s.split(/\s*[:h]\s*/i); h = parseInt(p[0], 10) || 0; m = parseInt(p[1], 10) || 0; } else { const d = s.replace(/\D/g, ''); if (!d) return null; if (d.length <= 2) { h = 0; m = Number(d); } else { h = Number(d.slice(0, -2)); m = Number(d.slice(-2)); } }
  if (m > 59) return null; return h * 60 + m; };
// minutos ↔ página equivalente
const lvMinOf = (e, pg) => { const { total } = v4Info(e), A = Number(e.audioMin) || 0; if (!A || !total) return 0; const ap = Number(e.audioPos); if (ap >= 0 && Math.round(ap / A * total) === pg) return ap; return Math.round(pg / total * A); };
const lvPgOf = (e, min) => { const { total } = v4Info(e), A = Number(e.audioMin) || 0; if (!A || !total) return null; return Math.max(0, Math.min(total, Math.round(Math.min(min, A) / A * total))); };
const LV_ASK = 'margin:10px 0 4px;padding:12px;border-radius:14px;border:1px solid var(--line);background:color-mix(in srgb,var(--acc) 6%,transparent)';
// abre em Tempo no audiolivro
{ const _ui = v4UpdInit; v4UpdInit = function () { const r = _ui.apply(this, arguments); try { const st = v4State(), U = st.upd, e = lib().find((x) => x.id === (st.sheetE || st.e)) || v4Books()[0];
    if (U && lvIsAud(e) && (!e.updU || e.updU === 'tmp' || e.updU === 'pos')) U.u = 'tmp'; } catch {} return r; }; }
// desenho da folha
{ const _h = v4UpdHTML; v4UpdHTML = function (k, e, s) { let h = _h.apply(this, arguments); try {
    if (!lvIsAud(e) || typeof h !== 'string') return h; const U = v4State().upd; if (!U) return h; const { total } = v4Info(e), A = Number(e.audioMin) || 0;
    // seletor: Tempo no lugar de Posição
    h = h.replace(/<button class="[^"]*" data-a="updu" data-u="pos"[^>]*>Posição<\/button>/, `<button class="${U.u === 'tmp' ? 'on' : ''}" data-a="updu" data-u="tmp" aria-pressed="${U.u === 'tmp'}">Tempo</button>`);
    if (U.u !== 'tmp') return h;
    const tmpTxt = () => `≈ pág. ${U.pg}${total ? ' de ' + total + ' · ' + Math.round(U.pg / total * 100) + '%' : ''} <button class="lnk" data-a="lvtmped">duração ${lvHM(A)} · editar</button>`;
    if (!A || !total) {
      const ask = !A ? `<div class="lvtmp-ask" style="${LV_ASK}"><label for="lvtmptot" style="display:block"><b style="display:block">Quanto tempo tem o audiolivro?</b><small class="mut" style="display:block;margin-top:2px">Veja no app do audiolivro (ex.: 12:45). Fica guardado neste livro.</small></label>
        <div class="row" style="gap:8px;margin-top:8px"><input class="fld" id="lvtmptot" inputmode="numeric" placeholder="12:45" style="flex:1" aria-label="Duração do audiolivro"><button class="btn s" data-a="lvtmpok">Guardar</button></div></div>`
        : `<div class="lvtmp-ask" style="${LV_ASK}"><b style="display:block">Falta o total de páginas</b><small class="mut" style="display:block;margin-top:2px">O progresso em tempo precisa do total de páginas do livro. Informe em Página ou no menu do livro.</small></div>`;
      return h.replace(/<div class="pgin">[\s\S]*?<\/div>\s*<div class="upsub" id="v6sub">[\s\S]*?<\/div>/, ask).replace(/<div class="pgsl up">[\s\S]*?<\/span><button data-a="ust" data-n="1"[^>]*>\+<\/button><\/div>/, '');
    }
    h = h.replace(/<input id="v4pgv" inputmode="numeric" value="[^"]*" aria-label="[^"]*">/, `<input id="v4pgv" inputmode="numeric" value="${lvHM(lvMinOf(e, U.pg))}" aria-label="Tempo ouvido (horas:minutos)" placeholder="0:00">`)
      .replace(/<span id="v4pgvu">[^<]*<\/span>/, `<span id="v4pgvu">de ${lvHM(A)}</span>`)
      .replace(/<div class="upsub" id="v6sub">[\s\S]*?<\/div>/, `<div class="upsub" id="v6sub">${tmpTxt()}</div>`);
    return h; } catch (err) { console.warn('tempo audiolivro', err); return h; } }; }
// régua e botões − + no modo Tempo: o campo mostra h:mm e o resumo a página equivalente
{ const _sy = v4UpdSync; v4UpdSync = function (e) { const r = _sy.apply(this, arguments); try { const U = v4State().upd; if (!U || U.u !== 'tmp' || !lvIsAud(e) || !V4) return r;
    const i = V4.querySelector('#v4pgv'), t = V4.querySelector('#v4pgvu'), sub = V4.querySelector('#v6sub'), { total } = v4Info(e), A = Number(e.audioMin) || 0; if (!A || !total) return r;
    if (i && i.getRootNode().activeElement !== i) i.value = lvHM(lvMinOf(e, U.pg)); if (t) t.textContent = 'de ' + lvHM(A);
    if (sub) sub.innerHTML = `≈ pág. ${U.pg} de ${total} · ${Math.round(U.pg / total * 100)}% <button class="lnk" data-a="lvtmped">duração ${lvHM(A)} · editar</button>`; } catch {} return r; }; }
const lvTmpBook = () => { const st = v4State(); return lib().find((x) => x.id === (st.sheet ? (st.sheetE || st.e) : st.e)) || null; };
// digitar o tempo (antes do tratador da folha, que leria "9:30" como página 9)
document.addEventListener('input', (ev) => { const t = ev.composedPath && ev.composedPath()[0]; if (!t || t.id !== 'v4pgv') return; const st = v4State(), U = st.upd; if (!U || U.u !== 'tmp') return;
  const e = lvTmpBook(); if (!lvIsAud(e)) return; ev.stopImmediatePropagation(); ev.stopPropagation();
  const m = lvParseHM(t.value); if (m == null) return; const pg = lvPgOf(e, m); if (pg == null) return; U.pg = pg; U.tmpMin = Math.min(m, Number(e.audioMin) || m);
  const r = V4.querySelector('#v4upr'); if (r) r.value = pg; const sub = V4.querySelector('#v6sub'), { total } = v4Info(e); if (sub && total) sub.innerHTML = `≈ pág. ${pg} de ${total} · ${Math.round(pg / total * 100)}% <button class="lnk" data-a="lvtmped">duração ${lvHM(e.audioMin)} · editar</button>`; }, true);
// guardar a duração, editar, passos de 5 min; e lembrar o minuto digitado ao salvar
document.addEventListener('click', (ev) => { const t = ev.composedPath && ev.composedPath()[0], b = t && t.closest && t.closest('[data-a]'); if (!b || !V4 || !V4.contains(b)) return;
  const a = b.dataset.a, st = v4State(), U = st.upd; if (!U) return; const e = lvTmpBook(); if (!lvIsAud(e)) return;
  if (a === 'lvtmpok') { ev.stopImmediatePropagation(); const m = lvParseHM((V4.querySelector('#lvtmptot') || {}).value); if (!(m > 0)) return toast('Digite a duração, ex.: 12:45'); e.audioMin = m; save(); U.u = 'tmp'; return v4Draw(); }
  if (a === 'lvtmped') { ev.stopImmediatePropagation(); delete e.audioMin; delete e.audioPos; save(); return v4Draw(); }
  if (a === 'ust' && U.u === 'tmp') { ev.stopImmediatePropagation(); const A = Number(e.audioMin) || 0, { total } = v4Info(e); if (!A || !total) return;
    const m = Math.max(0, Math.min(A, lvMinOf(e, U.pg) + Number(b.dataset.n) * 5)); U.pg = lvPgOf(e, m); U.tmpMin = m; return v4UpdSync(e); }
  if (a === 'savepg') { if (U.u === 'tmp' && Number(e.audioMin) > 0) { const m = U.tmpMin != null ? U.tmpMin : lvMinOf(e, U.pg); if (lvPgOf(e, m) === U.pg) e.audioPos = m; else delete e.audioPos; } }
}, true);
// ao sair do campo, mostra no formato h:mm (530 → 5:30)
document.addEventListener('focusout', (ev) => { const t = ev.composedPath && ev.composedPath()[0]; if (!t || t.id !== 'v4pgv') return; const U = (v4State() || {}).upd; if (!U || U.u !== 'tmp') return;
  const e = lvTmpBook(); if (!lvIsAud(e) || !(Number(e.audioMin) > 0)) return; t.value = lvHM(U.tmpMin != null ? U.tmpMin : lvMinOf(e, U.pg)); }, true);
