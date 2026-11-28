// ---------- v2: login no computador (Bia, 28/11: "a tela de login também") ----------
// No computador o login era o cartão de celular sozinho no meio da tela preta. A partir de 1100px: a tela se divide em duas
// metades. À esquerda, a marca e o que o app faz; à direita, o formulário (sem repetir a marca em cima dele).
// No celular nada muda. A tela de login fica direto na página (fora do app), por isso o estilo vai no <head>.
{ const st = document.createElement('style'); st.textContent = `
.gate .lv-gate-side{display:none}
@media (min-width:1100px){
#auth-gate.gate{display:grid!important;grid-template-columns:minmax(0,1.1fr) minmax(460px,1fr);align-items:stretch!important;justify-content:stretch!important;padding:0!important}
#auth-gate .lv-gate-side{display:flex;flex-direction:column;justify-content:center;gap:1.6rem;padding:4rem clamp(2.5rem,6vw,6rem);
  background:radial-gradient(120% 90% at 0% 0%,color-mix(in srgb,var(--acc,#e0a45a) 22%,transparent),transparent 60%),radial-gradient(90% 70% at 100% 100%,color-mix(in srgb,#7a5cff 18%,transparent),transparent 65%),var(--panel,#1c1612);
  border-right:1px solid var(--line,#2e241c);color:var(--ink,#f3e9dc)}
#auth-gate .lv-gate-logo{width:min(340px,80%);height:110px;background:var(--logo) left center/contain no-repeat}
#auth-gate .lv-gate-side h2{margin:0;font-size:clamp(1.8rem,2.6vw,2.6rem);line-height:1.15;font-weight:800;max-width:15ch;color:var(--ink,#f3e9dc)}
#auth-gate .lv-gate-side ul{list-style:none;margin:0;padding:0;display:grid;gap:.9rem;max-width:30rem}
#auth-gate .lv-gate-side li{display:grid;grid-template-columns:28px 1fr;gap:.7rem;align-items:start;font-size:1.02rem;line-height:1.45;color:var(--ink-2,#cbb9a3)}
#auth-gate .lv-gate-side li b{display:block;color:var(--ink,#f3e9dc);font-weight:800}
#auth-gate .lv-gate-side li i{width:28px;height:28px;border-radius:9px;display:grid;place-items:center;font-style:normal;font-size:.95rem;background:color-mix(in srgb,var(--acc,#e0a45a) 18%,transparent);color:var(--acc,#e0a45a)}
#auth-gate > .box{align-self:center;justify-self:center;width:min(440px,100% - 4rem)!important;max-width:440px!important;margin:3rem auto!important}
#auth-gate .gate-brand{display:none!important}
}`; document.head.append(st);
  const ITENS = [['▤', 'Biblioteca do seu jeito', 'estantes, status, notas e o que falta ler'], ['◎', 'Metas e ritmo', 'meta do ano, prazos e o calendário do que você leu'],
    ['✦', 'Sem spoiler', 'avaliações e conversas só aparecem quando você chega lá'], ['⇆', 'Com as suas amizades', 'leitura conjunta, indicações e empréstimos']];
  const lado = () => { const g = document.getElementById('auth-gate'); if (!g || g.querySelector('.lv-gate-side')) return;
    const a = document.createElement('aside'); a.className = 'lv-gate-side'; a.setAttribute('aria-hidden', 'true');
    a.innerHTML = '<div class="lv-gate-logo"></div><h2>Suas leituras num lugar só</h2><ul>' + ITENS.map(([i, t, s]) => '<li><i>' + i + '</i><span><b>' + t + '</b>' + s + '</span></li>').join('') + '</ul>';
    g.prepend(a); };
  new MutationObserver(lado).observe(document.body, { childList: true }); lado();
}
