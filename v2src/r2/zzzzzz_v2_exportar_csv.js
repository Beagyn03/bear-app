// ---------- v2: Baixar meus dados em dois formatos (Bia, 29/11) ----------
// Ajustes › Conta › "Baixar meus dados" passa a perguntar o formato:
//  · Planilha (CSV) no formato do export do Goodreads (mesmas colunas, UTF-8 com BOM para o Excel abrir com acento certo);
//    serve para abrir em planilha e para levar a outro app. Reimportar no próprio app (Importar histórico) traz tudo de volta.
//  · Cópia completa (JSON), como já existia (o botão #export de sempre).
// Situações sem estante padrão no Goodreads saem como estantes exclusivas próprias ("paused", "did-not-finish"),
// que o importador do app (e o do Goodreads) reconhece. Na volta, "Owned Copies" vira "Meu exemplar › Tenho" e
// "Read Count" maior que 1 vira o contador de releituras, só nos livros que ainda não tinham essas informações.
const LV_GR_COLS = ['Book Id', 'Title', 'Author', 'Author l-f', 'Additional Authors', 'ISBN', 'ISBN13', 'My Rating', 'Average Rating', 'Publisher', 'Binding', 'Number of Pages', 'Year Published', 'Original Publication Year', 'Date Read', 'Date Added', 'Bookshelves', 'Bookshelves with positions', 'Exclusive Shelf', 'My Review', 'Spoiler', 'Private Notes', 'Read Count', 'Owned Copies'];
function lvIsbn10(i13) { const s = String(i13 || ''); if (!/^978\d{10}$/.test(s)) return ''; const b = s.slice(3, 12); let t = 0; for (let k = 0; k < 9; k++) t += (10 - k) * Number(b[k]); const c = (11 - (t % 11)) % 11; return b + (c === 10 ? 'X' : String(c)); }
function lvGoodreadsCSV() {
  const q = (v) => { const s = String(v == null ? '' : v); return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
  const d = (x) => { const m = String(x || '').match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? `${m[1]}/${m[2]}/${m[3]}` : ''; };
  const shelvesOf = new Map(); (db.shelves || []).forEach((s) => (s.bookIds || []).forEach((id) => { if (!shelvesOf.has(id)) shelvesOf.set(id, []); shelvesOf.get(id).push(String(s.name || '').replace(/[,;]+/g, ' ').replace(/\s+/g, ' ').trim()); }));
  const EXC = { LIDO: 'read', LENDO: 'currently-reading', QUERO: 'to-read', HIBERNANDO: 'paused', ABANDONEI: 'did-not-finish' };
  const rows = [LV_GR_COLS.map(q).join(',')];
  for (const e of lib()) {
    const rv = reviewOfLib(e) || {}, au = String(e.author || '').split(/\s*[,;&]\s*|\s+e\s+/).filter(Boolean), a0 = au[0] || '';
    const parts = a0.split(' ').filter(Boolean), lf = parts.length > 1 ? parts[parts.length - 1] + ', ' + parts.slice(0, -1).join(' ') : a0;
    const isbn = String(e.isbn || '').replace(/[^\dX]/gi, ''), i13 = isbn.length === 13 ? isbn : '', i10 = isbn.length === 10 ? isbn : lvIsbn10(i13);
    const fmt = e.format === 'AUDIO' ? 'Audible Audio' : e.format === 'EBOOK' ? (/kindle/i.test(e.device || '') ? 'Kindle Edition' : /kobo/i.test(e.device || '') ? 'Kobo eBook' : 'ebook') : '';
    const yr = String((e.meta && e.meta.date) || e.year || '').slice(0, 4);
    const reads = (e.reads || []).length, rc = e.status === 'LIDO' || e.status === 'LENDO' ? reads + 1 : reads;
    const x = e.ex || {}, owned = x.own === 'tenho' || x.loan ? 1 : 0;
    const txt = String(rv.texto || '').replace(/\r?\n/g, '<br/>');
    rows.push([
      '', e.title || '', a0, lf, au.slice(1).join(', '), i10 ? `="${i10}"` : '=""', i13 ? `="${i13}"` : '=""',
      rv.paws ? String(rv.paws) : '0', '', e.publisher || (e.meta && e.meta.pub) || '', fmt, e.totalPages || '', /^\d{4}$/.test(yr) ? yr : '', '',
      e.status === 'LIDO' ? d(e.finishedAt) : '', d(e.addedAt), (shelvesOf.get(e.id) || []).join(', '), '', EXC[e.status] || 'to-read',
      txt, rv.spoiler && txt ? 'true' : '', e.note || '', rc, owned,
    ].map(q).join(','));
  }
  return '﻿' + rows.join('\r\n') + '\r\n';
}
async function lvSaveFile(filename, data, type) {
  if (typeof downloadsApi !== 'undefined' && downloadsApi) { try { await downloadsApi.save({ filename, data }); } catch { toast('Exportação cancelada'); } return; }
  const blob = new Blob([data], { type }), a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = filename; document.body.append(a); a.click(); a.remove();
  setTimeout(() => { try { URL.revokeObjectURL(a.href); } catch {} }, 4000);
}
function lvExportSheet() {
  const n = lib().length;
  lvDialog({ title: 'Baixar meus dados', label: 'Escolha o formato',
    html: `<p><b>Planilha (CSV)</b>: ${n === 1 ? 'o livro' : 'os ' + n + ' livros'} da biblioteca, no formato do Goodreads. Abre no Excel e entra em outros apps de leitura.</p><p><b>Cópia completa (JSON)</b>: tudo do app, para guardar ou trazer de volta aqui.</p>`,
    actions: [
      { label: 'Planilha (CSV)', cls: 'pri', id: 'lvexp-csv', fn: () => { lvSaveFile(`livroverso-biblioteca-${todayISO()}.csv`, lvGoodreadsCSV(), 'text/csv;charset=utf-8'); toast('Planilha baixada'); } },
      { label: 'Cópia completa (JSON)', id: 'lvexp-json', fn: () => { const b = document.getElementById('export'); if (b) b.click(); } },
      { label: 'Cancelar' }] });
}
document.addEventListener('click', (ev) => { const t = ev.composedPath && ev.composedPath()[0], b = t && t.closest && t.closest('#aj-exp, #pf-exp'); if (!b) return; ev.preventDefault(); ev.stopImmediatePropagation(); lvExportSheet(); }, true);
// Ajustes › Conta: o subtítulo diz que há os dois formatos
{ const _da = drawAjustes; drawAjustes = function (box) { const r = _da.apply(this, arguments); try { const sm = box && box.querySelector('#aj-exp small'); if (sm) sm.textContent = 'planilha (CSV) ou cópia completa (JSON)'; } catch {} return r; }; }
// Na volta (Importar histórico): Owned Copies e Read Count completam o que faltar
{ const _pc = parseCSV; parseCSV = function () { const r = _pc.apply(this, arguments); try { S.lvCsvRows = r; } catch {} return r; };
  const _ai = window.lvAfterImport;
  window.lvAfterImport = function (n) {
    try { const R = S.lvCsvRows; S.lvCsvRows = null;
      if (R && R.length > 1) { const H = R[0].map((h) => normT(h)), cT = H.indexOf('title'), cO = H.indexOf('owned copies'), cC = H.indexOf('read count'), cI = H.indexOf('isbn13') >= 0 ? H.indexOf('isbn13') : H.indexOf('isbn');
        if (cT >= 0 && (cO >= 0 || cC >= 0)) { const tk = (x) => normT(String(x || '').split(/[:(]/)[0]); let ch = false;
          for (const r of R.slice(1, 3001)) { const isbn = cI >= 0 ? String(r[cI] || '').replace(/\D/g, '') : '', t = tk(r[cT]); if (!t) continue;
            const e = lib().find((x) => (isbn && x.isbn === isbn) || tk(x.title) === t); if (!e) continue;
            const own = cO >= 0 ? Number(String(r[cO] || '').replace(/\D/g, '')) || 0 : 0; if (own > 0 && !(e.ex && e.ex.own)) { e.ex = { ...(e.ex || {}), own: 'tenho' }; ch = true; }
            const rc = cC >= 0 ? Number(String(r[cC] || '').replace(/\D/g, '')) || 0 : 0; if (rc > 1 && !e.rereading && (e.status === 'LIDO' || e.status === 'LENDO')) { e.rereading = rc - 1; ch = true; } }
          if (ch) { try { save(); } catch {} } } } } catch (err) { console.warn('importar exemplar', err); }
    return _ai ? _ai.apply(this, arguments) : undefined; }; }
