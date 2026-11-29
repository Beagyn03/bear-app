// ---------- v2: situação "Relendo" (Bia, 29/11) ----------
// "Ler de novo" já guardava a leitura anterior (e.reads) e contava e.rereading; o livro só voltava a "Lendo".
// Agora quem está em releitura aparece como "Relendo · 2ª leitura": selo na página do livro, no cartão do Hoje, no menu do
// livro, no "Lendo" do seu perfil e na Biblioteca (selo na capa + chip de filtro "Relendo").
// Por dentro nada muda: e.status continua 'LENDO' (sincronização, metas e estatísticas iguais). "Relendo" é só leitura de
// e.status === 'LENDO' && e.rereading > 0, e o filtro P.st = 'RELENDO' vira "Lendo com releitura" no esnFilter.
// De quebra: "Desistir" diz "vai para Abandonados (DNF)", discreto, para quem conhece o termo.
const lvRel = (e) => !!(e && e.status === 'LENDO' && Number(e.rereading) > 0);
const lvRelTxt = (e) => 'Relendo · ' + ((Number(e.rereading) || 0) + 1) + 'ª leitura';
{ const st = document.createElement('style'); st.textContent = `.v3hero .lvrel{display:inline-flex;align-self:flex-start;align-items:center;gap:.3rem;margin:0 0 .35rem;padding:.18rem .6rem;border-radius:999px;background:color-mix(in srgb,#7a5cd6 22%,transparent);color:var(--ink);font-size:.74rem;font-weight:800;letter-spacing:.01em}
.v3lag .lvrel-i{font-style:normal;color:var(--acc)}
.bp-chips.lvrelw{margin-top:.35rem}.bp-chips.lvrelw .bp-chip{background:color-mix(in srgb,#7a5cd6 24%,var(--panel));color:var(--ink)}`; TR.append(st); }
// filtro: Relendo = Lendo com releitura
{ const _ef = esnFilter; esnFilter = function (list, P, q) { if (P && P.st === 'RELENDO') return _ef.call(this, list, { ...P, st: 'LENDO' }, q).filter(lvRel); return _ef.apply(this, arguments); }; }
// Biblioteca: chip "Relendo" depois de "Lendo" e selo na capa
{ const BADGE = '<span class="lvrelb" style="position:absolute;left:6px;top:18px;z-index:2;padding:2px 8px;border-radius:999px;background:#7a5cd6;color:#fff;font-size:11px;font-weight:800;line-height:1.5;box-shadow:0 1px 4px rgba(0,0,0,.35)">Relendo</span>';
  const _lh = v5LivrosHTML; v5LivrosHTML = function () { let h = _lh.apply(this, arguments); try {
    const P = ESN(), R = lib().filter(lvRel);
    if (R.length || P.st === 'RELENDO') { const chip = `<button class="chip ${P.st === 'RELENDO' ? 'on' : ''}" data-a="v5st" data-k="RELENDO">Relendo <small>${R.length}</small></button>`;
      const m = h.match(/<button class="chip [^"]*" data-a="v5st" data-k="LENDO">[\s\S]*?<\/button>/); h = m ? h.replace(m[0], m[0] + chip) : h.replace(/(<button class="chip [^"]*" data-a="v5st" data-k="ALL">[\s\S]*?<\/button>)/, '$1' + chip); }
    for (const e of R) { const key = `data-id="${esc(e.id)}"`; let i = h.indexOf('class="bk" data-a="v5book" ' + key); if (i < 0) i = h.indexOf(key); if (i < 0) continue; const j = h.indexOf('</button>', i); if (j < 0) continue;
      let seg = h.slice(i, j); seg = seg.replace('<span style="position:relative;display:block">', '<span style="position:relative;display:block">' + BADGE).replace(/<small>(\d+)% lido<\/small>/, '<small>relendo · $1%</small>'); h = h.slice(0, i) + seg + h.slice(j); }
  } catch (err) { console.warn('relendo biblioteca', err); } return h; }; }
// Hoje: selo acima da porcentagem
{ const _h = v3HeroHTML; v3HeroHTML = function () { const r = _h.apply(this, arguments); try { if (typeof r !== 'string') return r; const R = reading(); if (!R || !lvRel(R.e)) return r;
    return r.replace('<div class="inf">', `<div class="inf"><span class="lvrel">${esc(lvRelTxt(R.e))}</span>`); } catch { return r; } }; }
// menu do livro e folha "Parar de ler"
{ const _s = v4SheetHTML; v4SheetHTML = function (k) { let h = _s.apply(this, arguments); try { if (typeof h !== 'string') return h;
    const st = v4State(), c = st.v5 || {}, e = lib().find((x) => x.id === st.sheetE) || c.e || null;
    if (k === 'v5bm' && lvRel(e)) h = h.replace(' · lendo', ' · relendo (' + ((Number(e.rereading) || 0) + 1) + 'ª leitura)');
    h = h.split('vai para Abandonados').join('vai para Abandonados (DNF)'); } catch {} return h; }; }
// seu perfil: "Lendo Título relendo · 30%"
{ const _hd = v3Head; v3Head = function (v, d, x) { let h = _hd.apply(this, arguments); try { if (!d || !d.self || typeof h !== 'string') return h;
    for (const e of lib().filter(lvRel)) h = h.split(esc(e.title) + ' <i>').join(esc(e.title) + ' <i><i class="lvrel-i">relendo</i> · '); } catch {} return h; }; }
// página do livro: selo logo abaixo das informações da edição
{ let tm = 0; const paint = () => { tm = 0; try { const v = $('#shelflist'); if (!v || v.hidden) return; const nv = S.navView || {}, e = nv.t === 'book' ? lib().find((x) => x.id === (nv.a || [])[0]) : null;
    const has = v.querySelector('.lvrelw'), want = lvRel(e) ? lvRelTxt(e) : '';
    if (!want) { if (has) has.remove(); return; } const ch = v.querySelector('.bp-chips:not(.lvrelw)'); if (!ch) return;
    if (has && has.previousElementSibling === ch && has.textContent === want) return; if (has) has.remove();
    const w = document.createElement('div'); w.className = 'bp-chips lvrelw'; w.innerHTML = `<span class="bp-chip">${esc(want)}</span>`; ch.after(w); } catch {} };
  const arm = () => { const v = $('#shelflist'); if (!v) return false; new MutationObserver(() => { if (!tm) tm = setTimeout(paint, 60); }).observe(v, { childList: true, subtree: true }); return true; };
  if (!arm()) setTimeout(arm, 1500); }
