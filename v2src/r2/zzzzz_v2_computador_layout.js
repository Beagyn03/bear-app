// ---------- v2: layout de computador (Bia, 28/11: "no navegador não precisa ter mais cara de página de navegador?") ----------
// Até aqui o app no computador era uma faixa de celular de 560px no meio da tela, com a barra de abas embaixo. A partir de
// 1100px de janela:
//  - as abas viram um menu fixo na lateral esquerda (ícone e nome lado a lado); o topo ocupa a largura toda;
//  - a Biblioteca usa a largura toda (até 1080px), com quantas capas couberem por linha;
//  - Hoje, Jornada, Comunidade e Você ficam numa coluna central de 780px, como num site de leitura;
//  - páginas internas (livro, autor, metas...) abrem ao lado do menu, com o conteúdo em até 900px;
//  - dica da Biblioteca e avisos rápidos ficam embaixo, sem depender da barra de abas.
// No celular (e em janela estreita) nada muda.
{ const st = document.createElement('style'); st.textContent = `@media (min-width:1100px){
:host{--side:248px;--cw:1080px}
.gtop{max-width:none!important;left:0!important;right:0!important;margin:0!important;padding-left:28px!important;padding-right:28px!important}
.gtop .g-menu{display:none!important}
#tabbar{max-width:none!important;width:var(--side)!important;left:0!important;right:auto!important;top:55px!important;bottom:0!important;height:auto!important;margin:0!important;transform:none!important;
  display:flex!important;flex-direction:column!important;justify-content:flex-start!important;align-items:stretch!important;gap:4px!important;padding:18px 14px!important;
  border-top:0!important;border-right:1px solid var(--line)!important;border-radius:0!important;box-shadow:none!important;background:var(--bg)!important}
#tabbar button{display:flex!important;flex-direction:row!important;justify-content:flex-start!important;align-items:center!important;gap:14px!important;height:48px!important;min-height:48px!important;flex:none!important;
  padding:0 16px!important;border-radius:12px!important;width:100%!important;text-align:left!important;position:relative}
#tabbar button small{font-size:15px!important;margin:0!important;line-height:1!important}
#tabbar button svg,#tabbar button img{width:22px!important;height:22px!important;margin:0!important;flex:none}
#tabbar button.on{background:color-mix(in srgb,var(--acc) 14%,transparent)!important}
#tabbar button:not(.on):hover{background:color-mix(in srgb,var(--ink) 6%,transparent)!important}
.wrap{max-width:none!important;margin-left:var(--side)!important;margin-right:0!important}
#lista{max-width:var(--cw)!important;width:100%!important;margin-left:auto!important;margin-right:auto!important;padding-left:36px!important;padding-right:36px!important;padding-bottom:3rem!important}
:host(:not([data-lvtab=estante])) #lista{max-width:780px!important}
#shelflist,#editor{max-width:none!important;left:var(--side)!important;right:0!important;top:55px!important;bottom:0!important;margin:0!important}
#shelflist .sl-body{max-width:900px!important;margin-left:auto!important;margin-right:auto!important;padding-left:36px!important;padding-right:36px!important}
.v8tipb{bottom:24px!important;left:calc(var(--side) + 24px)!important;right:24px!important}
.toast{bottom:24px!important;left:calc(50% + var(--side) / 2)!important}
}`; TR.append(st);
  // a aba atual fica marcada no host (as regras acima precisam saber se é a Biblioteca)
  const marca = () => { try { const h = TR.host; if (h && h.dataset.lvtab !== S.tab) h.dataset.lvtab = S.tab || ''; } catch {} };
  // Biblioteca e outras telas montam dentro de um componente próprio (.v5host/.v4host): a grade de capas ganha regra lá dentro
  const V5 = '@media (min-width:1100px){.grid{grid-template-columns:repeat(auto-fill,minmax(150px,1fr))!important;gap:1.4rem 1.1rem!important}}';
  const injeta = () => { TR.querySelectorAll('.v5host,.v4host').forEach((h) => { const r = h.shadowRoot; if (r && !r.querySelector('style.lv-desk')) { const s = document.createElement('style'); s.className = 'lv-desk'; s.textContent = V5; r.append(s); } }); };
  let tm = 0; new MutationObserver(() => { if (!tm) tm = requestAnimationFrame(() => { tm = 0; marca(); injeta(); }); }).observe(TR, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  marca(); injeta();
}
