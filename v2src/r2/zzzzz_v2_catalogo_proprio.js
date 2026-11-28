// ---------- v2: banco de livros próprio (Bia, 28/11: "não podemos criar nosso próprio banco de livros?") ----------
// A API (migração 046) grava no catálogo tudo o que as buscas trazem e lembra as buscas por 14 dias. Aqui, no app:
//  - livro cadastrado à mão com ISBN vai para a fila do catálogo (POST /v1/catalog/submissions); depois da moderação
//    passa a aparecer na busca de todo mundo. Foto tirada no celular fica só no aparelho (só capa por link vai junto).
//  - Moderação ganha "Catálogo": a fila para aprovar ou recusar e o tamanho do banco (aviso a partir de 70% do plano).
{ const st = document.createElement('style'); st.textContent = `
.ctm-sum{border:1px solid var(--line);background:var(--panel);border-radius:14px;padding:.7rem .85rem;margin:0 0 .9rem;font-size:.84rem;color:var(--ink-2)}
.ctm-sum b{color:var(--ink)}.ctm-sum.alto{border-color:#c0392b}.ctm-sum.alto .pct{color:#c0392b}
.ctm-bar{height:6px;border-radius:99px;background:var(--line);margin:.5rem 0 .2rem;overflow:hidden}.ctm-bar i{display:block;height:100%;background:var(--acc)}.ctm-sum.alto .ctm-bar i{background:#c0392b}
.ctm-it{display:grid;grid-template-columns:64px 1fr;gap:.75rem;border:1px solid var(--line);background:var(--panel);border-radius:14px;padding:.75rem;margin:0 0 .7rem}
.ctm-it .cv{width:64px;height:96px;border-radius:3px 6px 6px 3px}
.ctm-it b{display:block;color:var(--ink);font-size:.95rem}.ctm-it small{display:block;color:var(--ink-2);font-size:.76rem;margin-top:.15rem}
.ctm-it p{font-size:.78rem;color:var(--ink-2);margin:.4rem 0 0;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.ctm-ac{grid-column:1/-1;display:flex;gap:.5rem;justify-content:flex-end}.ctm-ac button{min-height:40px;padding:0 1rem;border-radius:999px;border:1px solid var(--line);background:var(--bg);color:var(--ink);font:inherit;font-weight:800;font-size:.82rem}
.ctm-ac button.ok{background:var(--acc);border-color:var(--acc);color:var(--on-acc)}`; TR.append(st); }

// 1) cadastro à mão → fila do catálogo
{ const isbnOk = (s) => { const d = String(s || '').replace(/[^0-9Xx]/g, ''); return d.length === 10 || d.length === 13 ? d : null; };
  const envia = async (e) => { try {
    const isbn = isbnOk(e.isbn); if (!isbn || !connected()) return;
    const m = e.meta || {}, cov = [e.coverUrl, e.cover].find((u) => /^https:\/\//.test(String(u || ''))) || null;
    const body = { isbn, title: String(e.title).slice(0, 300), authors: String(e.author || '').split(',').map((a) => a.trim()).filter(Boolean).slice(0, 5) };
    if (!body.authors.length) return; // sem autor não entra no catálogo (a moderação não teria como conferir)
    if (m.pub) body.publisher = String(m.pub).slice(0, 200); if (/^\d{4}$/.test(String(m.date || ''))) body.year = String(m.date);
    if (Number(e.totalPages) > 0) body.pages = Math.min(20000, Math.round(Number(e.totalPages))); if (m.desc) body.synopsis = String(m.desc).slice(0, 5000);
    if (cov) body.cover = cov.slice(0, 500); if (m.lang) body.language = String(m.lang).slice(0, 10);
    const r = await sapi('POST', '/v1/catalog/submissions', body);
    if (r && r.status < 300) { e.catEnviado = 1; save(); }
    if (r && r.status === 201) toast('Livro enviado para o catálogo do Livroverso: aparece na busca depois da revisão');
  } catch {} };
  const _mb = manualBookSheet;
  manualBookSheet = function (onPick) { return _mb.call(this, (it) => { const r = onPick(it);
    // o livro entra na biblioteca depois de escolher onde guardar e o cadastro completa os dados: espera e envia uma vez
    try { const t = it && it.title; if (t && it.isbn) { let n = 0; const olha = () => { const e = lib().find((x) => x.title === t && x.meta && x.meta.src === 'Cadastro manual' && !x.catEnviado);
      if (!e) return ++n < 120 && setTimeout(olha, 1000); envia(e); }; setTimeout(olha, 1500); } } catch {}
    return r; }); };
}

// 2) Moderação › Catálogo
async function openCatMod() {
  const v = $('#shelflist'); let L = null, ST = null;
  const mb = (n) => (n / 1048576).toLocaleString('pt-BR', { maximumFractionDigits: 0 }) + ' MB';
  const draw = () => {
    const alto = ST && ST.usedPct >= 70, K = (ST && ST.byKind) || {};
    v.querySelector('.sl-body').innerHTML = '<div class="sl-top"><button type="button" class="sl-back">‹ Voltar</button><b>Catálogo</b><span></span></div>'
      + (ST ? '<div class="ctm-sum' + (alto ? ' alto' : '') + '"><b>' + ST.total.toLocaleString('pt-BR') + '</b> livros no banco'
        + ' · ' + (K.br || 0).toLocaleString('pt-BR') + ' edições brasileiras · ' + (K.estrangeira || 0).toLocaleString('pt-BR') + ' estrangeiras · ' + ((K.ebook || 0) + (K.portugal || 0)).toLocaleString('pt-BR') + ' e-book e Portugal'
        + (K.manual ? ' · ' + K.manual + ' de leitores' : '') + '<div class="ctm-bar"><i style="width:' + Math.min(100, ST.usedPct) + '%"></i></div>'
        + '<span class="pct">' + String(ST.usedPct).replace('.', ',') + '% do espaço do plano</span> (' + mb(ST.dbBytes) + ' de ' + mb(ST.planBytes) + ')' + (alto ? ' · passou de 70%: hora de rever o plano' : '')
        + ' · ' + ST.queries.toLocaleString('pt-BR') + ' buscas lembradas</div>' : '')
      + (L === null ? '<p class="rd-empty">Carregando…</p>' : !L.length ? '<p class="rd-empty">Nenhum livro de leitor para revisar.</p>'
        : '<div class="v3-sh"><b>Cadastrados por leitores · ' + L.length + '</b></div>' + L.map((b, i) => '<div class="ctm-it">' + cvh(b.title, b.cover, 'cv')
          + '<div><b>' + esc(b.title) + (b.subtitle ? ': ' + esc(b.subtitle) : '') + '</b><small>' + esc((b.authors || []).join(', ')) + '</small>'
          + '<small>ISBN ' + esc(b.isbn) + [b.publisher, b.year, b.pages ? b.pages + ' páginas' : '', b.language].filter(Boolean).map((x) => ' · ' + esc(String(x))).join('') + '</small>'
          + '<small>por ' + (b.by ? '@' + esc(b.by) : 'conta apagada') + ' · ' + new Date(b.at).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }) + '</small>'
          + (b.synopsis ? '<p>' + esc(b.synopsis) + '</p>' : '') + '</div>'
          + '<div class="ctm-ac"><button type="button" data-c="' + i + '" data-a="reject">Recusar</button><button type="button" class="ok" data-c="' + i + '" data-a="approve">Aprovar</button></div></div>').join(''));
    v.querySelector('.sl-back').addEventListener('click', () => { v.hidden = true; });
    $$('.ctm-ac [data-a]', v).forEach((bt) => bt.addEventListener('click', async () => { const b = L[+bt.dataset.c]; if (!b) return; bt.disabled = true;
      const r = await sapi('POST', '/v1/admin/catalog/' + bt.dataset.a, { isbn: b.isbn }).catch(() => null);
      if (r && r.status < 300) { L.splice(+bt.dataset.c, 1); if (ST && bt.dataset.a === 'approve') { ST.total++; ST.byKind = { ...ST.byKind, manual: (ST.byKind.manual || 0) + 1 }; } draw(); toast(bt.dataset.a === 'approve' ? 'Aprovado: já aparece na busca' : 'Recusado'); }
      else { bt.disabled = false; toast('Não consegui agora'); } }));
    try { paintCv(v); } catch {}
  };
  S.listRedraw = draw; S.navView = { t: 'catmod', a: [] }; try { closeEd(); } catch {} v.classList.remove('feedview', 'tabroot', 'mine-page', 'v2des'); draw(); v.hidden = false; v.scrollTop = 0; try { syncTopTitle(); } catch {}
  try { const r = await sapi('GET', '/v1/admin/catalog'); const d = r && r.status === 200 && r.data ? r.data : {}; L = d.pending || []; ST = d.stats || null; } catch { L = []; }
  draw();
}
// linha "Catálogo" no cartão de Moderação dos Ajustes (só aparece para quem modera: o cartão só existe para quem modera)
{ const _da = drawAjustes; drawAjustes = function (box) { const r = _da.apply(this, arguments);
  try { const mod = box && box.querySelector('#aj-mod'); if (mod && !box.querySelector('#aj-modcat')) { const c = mod.cloneNode(true); c.id = 'aj-modcat';
    const b = c.querySelector('b'), sm = c.querySelector('small'); if (b) b.textContent = 'Catálogo'; else c.firstChild && (c.firstChild.textContent = 'Catálogo'); if (sm) sm.textContent = 'livros de leitores e espaço do banco';
    mod.after(c); c.addEventListener('click', (ev) => { ev.preventDefault(); ev.stopPropagation(); openCatMod(); }, true); } } catch (err) { console.warn('catálogo moderação', err); }
  return r; }; }
