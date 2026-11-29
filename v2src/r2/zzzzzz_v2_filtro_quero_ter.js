// ---------- v2: filtro "Quero ter" na Biblioteca (Bia, 29/11) ----------
// Filtrar › Meu exemplar ganha "Quero ter" ao lado de "Tenho" (a lista morava só no perfil). "Peguei emprestado" já estava.
// O esnFilter já sabia filtrar 'quero'; quem apagava era a v5LivrosHTML (P.own === 'quero' → ''), de quando a lista era só do perfil.
// Aqui a escolha é guardada antes e devolvida depois, e o chip ativo "Quero ter ×" aparece como os outros.
{ const _ef = esnFilter;
  esnFilter = function (list, P, q) { try { if (P && S.lvOwnQ && P === ESN()) P = { ...P, own: 'quero' }; } catch {} return _ef.call(this, list, P, q); };
  const chip = '<button class="chip on" data-a="v5clr" data-k="own">Quero ter ×</button>';
  const _lh = v5LivrosHTML;
  v5LivrosHTML = function () {
    const P = ESN(), q = P.own === 'quero'; if (!q) return _lh.apply(this, arguments);
    let h; S.lvOwnQ = 1; try { h = _lh.apply(this, arguments); } finally { S.lvOwnQ = 0; P.own = 'quero'; }
    const ACT = '<div class="chips" style="margin-top:6px">';
    if (h.includes(ACT)) return h.replace(ACT, ACT + chip);
    const at = ['<div class="tip">', '<div class="v6sbar">', '<div class="grid">'].map((s) => h.indexOf(s)).filter((i) => i >= 0).sort((a, b) => a - b)[0];
    return at == null ? h : h.slice(0, at) + ACT + chip + '</div>' + h.slice(at);
  };
  const _sh = v4SheetHTML;
  v4SheetHTML = function (k) {
    const h = _sh.apply(this, arguments); if (k !== 'v6filt' || typeof h !== 'string') return h;
    const W = (v4State().v6W) || {}, ref = 'data-v="tenho">Tenho</button>';
    return h.includes(ref) && !h.includes('data-v="quero"') ? h.replace(ref, ref + `<button class="chip${W.own === 'quero' ? ' on' : ''}" data-a="v6fchip" data-g="own" data-v="quero">Quero ter</button>`) : h;
  };
}
