// ---------- Login no computador, versão final "Céu de leitura" (Bia, 28/11: "profissionais, temáticos, mais marketing... mais criteriosos") ----------
// A partir de 1100px a tela se divide: à esquerda um céu (noite nos temas escuros, carta celeste no Papel) com a marca,
// a manchete, um convite para criar conta e quatro benefícios reais; à direita, o formulário limpo com filete dourado.
// Abaixo de 1100px nada muda (só o texto do @ deixa de ter gênero). O login fica fora do app, por isso o estilo vai no <head>.
// Não recria nem renomeia campos ou botões do formulário: só acrescenta elementos ao redor e reestiliza.
{ const CSS = `
#auth-gate > aside:not(.lv-ceu){display:none!important}
#auth-gate > .lv-ceu,#auth-gate .lv-ceu-nota,#auth-gate .lv-ceu-sub,#auth-gate .lv-ceu-legal{display:none}
@media (min-width:1100px){
#auth-gate.gate{display:grid!important;grid-template-columns:minmax(0,1.18fr) minmax(480px,1fr);align-items:stretch!important;justify-content:stretch!important;padding:0!important;background:var(--panel)!important;overflow-x:hidden!important}
#auth-gate .lv-ceu{--sky-ink:var(--ink);--sky-ink2:var(--ink-2);--sky-acc:color-mix(in srgb,var(--acc) 78%,var(--ink));--star:color-mix(in srgb,var(--ink) 62%,transparent);--cline:color-mix(in srgb,var(--acc) 50%,transparent);--ring:color-mix(in srgb,var(--ink) 10%,transparent);--rule:color-mix(in srgb,var(--ink) 13%,transparent);
  position:relative;isolation:isolate;overflow:hidden;display:flex;flex-direction:column;gap:clamp(1.2rem,3vh,2rem);
  min-height:100vh;box-sizing:border-box;padding:clamp(1.8rem,4.6vh,3.2rem) clamp(2.5rem,5.2vw,6.5rem);color:var(--sky-ink);font-family:'Nunito',system-ui,sans-serif;
  background:radial-gradient(60% 55% at 88% 12%,color-mix(in srgb,var(--acc) 13%,transparent),transparent 70%),radial-gradient(55% 50% at 0% 100%,color-mix(in srgb,#8b7bd8 14%,transparent),transparent 72%),linear-gradient(170deg,var(--hero),color-mix(in srgb,var(--hero) 55%,var(--bg)));
  box-shadow:40px 0 90px -40px color-mix(in srgb,var(--acc) 16%,transparent)}
html[data-theme="dark"] #auth-gate .lv-ceu{--sky-acc:var(--acc);--star:color-mix(in srgb,var(--ink) 80%,#fff);--cline:color-mix(in srgb,var(--acc) 58%,transparent);--ring:color-mix(in srgb,var(--ink) 8%,transparent);--rule:color-mix(in srgb,var(--ink) 12%,transparent);
  background:radial-gradient(55% 45% at 86% 10%,color-mix(in srgb,#7d6bf0 20%,transparent),transparent 72%),radial-gradient(60% 55% at 0% 100%,color-mix(in srgb,var(--acc) 15%,transparent),transparent 70%),linear-gradient(170deg,color-mix(in srgb,var(--bg) 58%,#0c0a26),color-mix(in srgb,var(--bg) 82%,#0c0a26));
  box-shadow:50px 0 110px -40px color-mix(in srgb,#7d6bf0 22%,transparent)}
#auth-gate .lv-ceu::after{content:"";position:absolute;top:0;right:0;bottom:0;width:1px;background:linear-gradient(180deg,transparent,color-mix(in srgb,var(--acc) 55%,transparent) 30%,color-mix(in srgb,var(--acc) 55%,transparent) 70%,transparent);pointer-events:none}
#auth-gate .lv-ceu-ceu{position:absolute;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none;-webkit-mask:linear-gradient(90deg,rgba(0,0,0,.26) 0,rgba(0,0,0,.26) 55%,#000 80%);mask:linear-gradient(90deg,rgba(0,0,0,.26) 0,rgba(0,0,0,.26) 55%,#000 80%)}
#auth-gate .lv-ceu-ceu .s{fill:var(--star)}
#auth-gate .lv-ceu-ceu .r{fill:none;stroke:var(--ring);stroke-width:1}
#auth-gate .lv-ceu-ceu .r.d{stroke-dasharray:2 7}
#auth-gate .lv-ceu-ceu .pl{transform-box:view-box;transform-origin:1080px 140px;animation:lvCeuOrb 50s ease-in-out infinite alternate}
#auth-gate .lv-ceu-ceu .pl circle{fill:var(--acc)}
#auth-gate .lv-ceu-ceu .pl ellipse{fill:none;stroke:color-mix(in srgb,var(--acc) 70%,transparent);stroke-width:1.4}
#auth-gate .lv-ceu-ceu .pl .h{fill:color-mix(in srgb,var(--acc) 22%,transparent)}
@keyframes lvCeuOrb{from{transform:rotate(28deg)}to{transform:rotate(40deg)}}
#auth-gate .lv-ceu-const{position:absolute;z-index:-1;pointer-events:none;overflow:visible;top:clamp(1.6rem,6vh,4.5rem);right:clamp(1.5rem,4vw,5rem);width:clamp(170px,22%,330px)}
#auth-gate .lv-ceu-const path{fill:none;stroke:var(--cline);stroke-width:1.2;stroke-linejoin:round;stroke-linecap:round}
#auth-gate .lv-ceu-const path.f{stroke-dasharray:1 5;opacity:.6}
#auth-gate .lv-ceu-const circle{fill:var(--star)}
#auth-gate .lv-ceu-const circle.b{fill:var(--acc)}
#auth-gate .lv-ceu-const circle.h{fill:color-mix(in srgb,var(--acc) 22%,transparent)}
#auth-gate .lv-ceu-topo{display:flex;align-items:center}
#auth-gate .lv-ceu-logo{width:clamp(170px,15vw,250px);aspect-ratio:497/220;margin-left:-.3rem;background:var(--logo) left center/contain no-repeat}
#auth-gate .lv-ceu-meio{margin:auto 0;display:flex;flex-direction:column;align-items:flex-start;gap:clamp(1rem,2.6vh,1.6rem);max-width:min(660px,100%)}
#auth-gate .lv-ceu-selo{display:inline-flex;align-items:center;gap:.55rem;font-size:.74rem;font-weight:800;letter-spacing:.24em;text-transform:uppercase;color:var(--sky-ink2)}
#auth-gate .lv-ceu-selo svg{width:12px;height:12px;fill:var(--acc)}
#auth-gate .lv-ceu h1{margin:0;font-family:'Fraunces',Georgia,serif;font-weight:600;font-size:clamp(2.6rem,1rem + 3.15vw,4.7rem);line-height:1.04;letter-spacing:-.022em;color:var(--sky-ink);max-width:13ch;text-wrap:balance}
#auth-gate .lv-ceu h1 em{font-style:italic;font-weight:500;color:var(--sky-acc)}
#auth-gate .lv-ceu-lede{margin:0;font-size:clamp(1rem,.82rem + .4vw,1.2rem);line-height:1.55;color:var(--sky-ink2);max-width:42ch}
#auth-gate .lv-ceu-cta{display:inline-flex;align-items:center;gap:.6rem;min-height:46px;padding:.6rem 1.25rem .6rem 1.35rem;border-radius:999px;border:1.5px solid color-mix(in srgb,var(--acc) 60%,transparent);background:color-mix(in srgb,var(--acc) 8%,transparent);color:var(--sky-ink);font:inherit;font-size:1rem;font-weight:800;cursor:pointer;transition:background .15s,border-color .15s}
#auth-gate .lv-ceu-cta:hover{background:color-mix(in srgb,var(--acc) 18%,transparent);border-color:var(--acc)}
#auth-gate .lv-ceu-cta svg{width:18px;height:18px;fill:none;stroke:var(--sky-acc);stroke-width:2;stroke-linecap:round;stroke-linejoin:round;transition:transform .15s}
#auth-gate .lv-ceu-cta:hover svg{transform:translateX(3px)}
#auth-gate:has(.form > label:not(.hidden) input[name=name]) .lv-ceu-cta,#auth-gate:has(.form > button.hidden) .lv-ceu-cta{visibility:hidden}
#auth-gate .lv-ceu-lista{list-style:none;margin:clamp(.2rem,1vh,.6rem) 0 0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(1rem,2.6vh,1.6rem) clamp(1.4rem,2.8vw,2.6rem);width:100%}
#auth-gate .lv-ceu-lista li{padding-top:clamp(.75rem,1.8vh,1rem);border-top:1px solid var(--rule);display:grid;gap:.3rem;align-content:start}
#auth-gate .lv-ceu-lista .k{display:flex;align-items:center;gap:.5rem;font-size:.7rem;font-weight:800;letter-spacing:.18em;text-transform:uppercase;color:var(--sky-acc)}
#auth-gate .lv-ceu-lista .k svg{width:15px;height:15px;flex:none;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
#auth-gate .lv-ceu-lista b{font-family:'Fraunces',Georgia,serif;font-weight:600;font-size:clamp(1.08rem,.9rem + .3vw,1.3rem);line-height:1.2;color:var(--sky-ink)}
#auth-gate .lv-ceu-lista small{font-size:.92rem;line-height:1.45;color:var(--sky-ink2)}
#auth-gate .lv-ceu-pe{display:flex;align-items:center;gap:.65rem;margin-top:clamp(.1rem,.8vh,.4rem);font-size:.88rem;color:var(--sky-ink2)}
#auth-gate .lv-ceu-pe svg{width:16px;height:16px;flex:none;fill:none;stroke:var(--sky-acc);stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
#auth-gate .lv-ceu-pe b{color:var(--sky-ink);font-weight:800}
#auth-gate .lv-ceu .tw{animation:lvCeuTw 4.5s ease-in-out infinite}
#auth-gate .lv-ceu .tw:nth-child(3n){animation-delay:-1.6s}#auth-gate .lv-ceu .tw:nth-child(3n+1){animation-delay:-3.1s}
@keyframes lvCeuTw{0%,100%{opacity:1}50%{opacity:.3}}
@media (prefers-reduced-motion:reduce){#auth-gate .lv-ceu .tw,#auth-gate .lv-ceu-ceu .pl{animation:none}#auth-gate .lv-ceu-cta,#auth-gate .lv-ceu-cta svg{transition:none}}
@media (max-width:1279px){#auth-gate .lv-ceu-ceu .pl{display:none}}
@media (max-height:820px){#auth-gate .lv-ceu-lista small{display:none}#auth-gate .lv-ceu-lista{gap:.9rem 1.6rem}}
@media (max-width:1279px){#auth-gate .lv-ceu-lista small{display:none}}

#auth-gate > .box{position:relative;align-self:center;justify-self:center;box-sizing:border-box;width:min(410px,100% - 5rem)!important;max-width:410px!important;margin:3rem auto!important;padding:0!important;background:transparent!important;border:0!important;box-shadow:none!important}
#auth-gate .gate-brand{display:none!important}
#auth-gate .box > .form::before{content:"";display:block;width:56px;height:3px;border-radius:3px;background:linear-gradient(90deg,var(--acc),color-mix(in srgb,var(--acc) 0%,transparent));margin-bottom:.35rem}
#auth-gate .box h3{font-family:'Fraunces',Georgia,serif;font-weight:600;font-size:2.15rem;line-height:1.12;letter-spacing:-.014em;margin:0;color:var(--ink)}
#auth-gate .box .form > p.hint:not(.lv-msg):not(.lv-ceu-sub){display:none}
#auth-gate .box .form > p.lv-ceu-sub{display:block;margin:-.2rem 0 .9rem;font-size:1rem;line-height:1.5;color:var(--ink-2)}
#auth-gate .lv-ceu-sub span + span,#auth-gate .form:has(> label:not(.hidden) input[name=name]) .lv-ceu-sub span:first-child{display:none}
#auth-gate .form:has(> label:not(.hidden) input[name=name]) .lv-ceu-sub span + span{display:inline}
#auth-gate .form:has(> button.hidden) .lv-ceu-sub{display:none!important}
#auth-gate .box label{font-weight:700;font-size:.92rem}
#auth-gate .box input:not([type=checkbox]){min-height:3rem!important;border:1.5px solid color-mix(in srgb,var(--ink) 40%,var(--panel))!important;border-radius:12px;background:color-mix(in srgb,var(--bg) 55%,var(--panel))!important;color:var(--ink)}
html:not([data-theme="dark"]) #auth-gate .box input:not([type=checkbox]){border-color:color-mix(in srgb,var(--ink) 56%,var(--panel))!important}
#auth-gate .box input:not([type=checkbox]):hover{border-color:color-mix(in srgb,var(--ink) 55%,var(--panel))!important}
#auth-gate .box input:not([type=checkbox]):focus{border-color:var(--acc)!important;box-shadow:0 0 0 3px color-mix(in srgb,var(--acc) 22%,transparent)!important;outline:none!important}
#auth-gate .box :is(input[type=checkbox],button,a):focus-visible{outline:2px solid var(--acc)!important;outline-offset:2px}
#auth-gate .lv-ceu-cta:focus-visible{outline:2px solid var(--acc);outline-offset:3px}
#auth-gate .box .form > p.hint.lv-msg{margin:-.75rem 0 0;min-height:1.35em}
#auth-gate .box button.primary{min-height:3.1rem;font-size:1.04rem;font-weight:800}
#auth-gate .box .form > button:not(.primary):not(.lv-notme){min-height:2.9rem}
#auth-gate .box .form > button.lv-notme{width:auto!important;justify-self:start;min-height:0!important;margin:-.35rem 0 .1rem!important;padding:.25rem 0!important;background:none!important;border:0!important;box-shadow:none!important;color:color-mix(in srgb,var(--acc) 80%,var(--ink))!important;font-size:.9rem;font-weight:800}
#auth-gate .box:has(> .form > label:not(.hidden) input[name=name]){margin:2rem auto!important}
#auth-gate .box:has(> .form > label:not(.hidden) input[name=name]) .lv-ceu-nota,#auth-gate .box:has(> .form > button.hidden) .lv-ceu-nota{display:none}
#auth-gate .lv-ceu-nota{display:flex;align-items:flex-start;gap:.6rem;margin:1.5rem 0 0;padding:1.1rem 0 0;border-top:1px solid var(--line);font-size:.88rem;line-height:1.5;color:var(--ink-2)}
#auth-gate .lv-ceu-nota b{color:var(--ink);font-weight:800}
#auth-gate .lv-ceu-nota svg{width:16px;height:16px;flex:none;margin-top:.17rem;fill:none;stroke:var(--acc);stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
#auth-gate .lv-ceu-legal{display:flex;gap:.5rem;margin:1.1rem 0 0;font-size:.82rem;color:var(--ink-2)}
#auth-gate .lv-ceu-legal a{color:var(--ink-2);text-decoration:underline;text-underline-offset:3px;font-weight:700;border-radius:4px}
#auth-gate .lv-ceu-legal a:hover{color:var(--ink)}
}`;
  { let st = document.getElementById('lv-ceu-css'); if (!st) { st = document.createElement('style'); st.id = 'lv-ceu-css'; document.head.append(st); } st.textContent = CSS; }

  // céu: estrelas com semente fixa (o desenho é sempre o mesmo), anéis de carta celeste e um planeta que passeia devagar
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  let estrelas = ''; for (let i = 0; i < 150; i++) { const x = (rnd() * 1000).toFixed(1), y = (rnd() * 1000).toFixed(1), r = (rnd() < .86 ? .6 + rnd() * .9 : 1.6 + rnd() * .9).toFixed(2), o = (.25 + rnd() * .65).toFixed(2); estrelas += `<circle class="s${rnd() < .12 ? ' tw' : ''}" cx="${x}" cy="${y}" r="${r}" opacity="${o}"/>`; }
  const CEU = `<svg class="lv-ceu-ceu" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <circle class="r" cx="1080" cy="140" r="300"/><circle class="r d" cx="1080" cy="140" r="430"/><circle class="r" cx="1080" cy="140" r="600"/><circle class="r d" cx="1080" cy="140" r="790"/>${estrelas}
    <g class="pl"><circle class="h" cx="1080" cy="570" r="14"/><circle cx="1080" cy="570" r="6"/><ellipse cx="1080" cy="570" rx="12.5" ry="3.8" transform="rotate(-18 1080 570)"/></g></svg>`;
  // constelação do Livro Aberto: as estrelas desenham as duas páginas e a lombada; as do meio da lombada brilham
  const pts = (a) => a.map(([x, y, r = 2.2, b]) => (b ? `<circle class="h" cx="${x}" cy="${y}" r="${r * 2.6}"/>` : '') + `<circle class="${b ? 'b' : ''}" cx="${x}" cy="${y}" r="${r}"/>`).join('');
  const CONST = `<svg class="lv-ceu-const" viewBox="0 0 300 200" aria-hidden="true" focusable="false">
    <path d="M150 70 L88 44 L20 58 L22 170 L90 158 L150 186 Z M150 70 L212 44 L280 58 L278 170 L210 158 L150 186"/>
    <path class="f" d="M44 88 L118 80 M46 112 L120 106 M48 136 L104 132 M182 80 L256 88 M180 106 L254 112 M196 132 L252 136"/>
    ${pts([[150, 70, 3.2, 1], [88, 44, 2.4], [20, 58, 2.6], [22, 170, 2.2], [90, 158, 2], [150, 186, 3, 1], [212, 44, 2.4], [280, 58, 2.6], [278, 170, 2.2], [210, 158, 2], [118, 80, 1.5], [256, 88, 1.5]])}</svg>`;
  const ESTRELA = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 0C13 7 17 11 24 12C17 13 13 17 12 24C11 17 7 13 0 12C7 11 11 7 12 0Z"/></svg>';
  const IC = {
    estante: '<path d="M4 4v16M8 4v16M12 6l4 14M18 4v16M3 20h18"/>',
    orbita: '<ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(-20 12 12)"/><circle cx="12" cy="12" r="3.2"/>',
    spoiler: '<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z"/><circle cx="12" cy="12" r="2.8"/><path d="M4 20 20 4"/>',
    juntos: '<path d="M3 6.5C5.5 5.5 8.5 5.5 12 7c3.5-1.5 6.5-1.5 9-.5V18c-2.5-1-5.5-1-9 .5C8.5 17 5.5 17 3 18Z"/><path d="M12 7v11.5"/>',
  };
  const ITENS = [
    ['estante', 'Biblioteca', 'Sua estante inteira', 'Estantes, status e notas do seu jeito.'],
    ['orbita', 'Metas e Órbita', 'Seu ritmo, à vista', 'Meta do ano, prazos e dias seguidos.'],
    ['spoiler', 'Sem spoiler', 'Conversa sem susto', 'Avaliações só até onde você leu.'],
    ['juntos', 'Leitura conjunta', 'Ler em boa companhia', 'Leia com amizades e empreste livros.'],
  ];
  const SETA = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h13M13 6l6 6-6 6"/></svg>';

  const formDo = (g) => g.querySelector(':scope > .box > .form');
  const alternar = (g) => { const f = formDo(g); return f && [...f.querySelectorAll(':scope > button:not(.primary)')].find((b) => !b.classList.contains('lv-notme')); };
  const montar = () => {
    const g = document.getElementById('auth-gate'); if (!g) return;
    if (!g.querySelector(':scope > .lv-ceu')) {
      const a = document.createElement('aside'); a.className = 'lv-ceu'; a.setAttribute('aria-label', 'Sobre o Livroverso');
      a.innerHTML = CEU + CONST
        + '<div class="lv-ceu-topo"><div class="lv-ceu-logo" role="img" aria-label="Livroverso"></div></div>'
        + `<div class="lv-ceu-meio"><span class="lv-ceu-selo">${ESTRELA}Organizador de leituras</span>`
        + '<h1>Cada livro lido acende <em>uma estrela.</em></h1>'
        + '<p class="lv-ceu-lede">O Livroverso guarda a sua história de leitura: o que você já leu, o que está lendo agora e o que vem depois.</p>'
        + `<button type="button" class="lv-ceu-cta">Criar minha conta${SETA}</button>`
        + `<ul class="lv-ceu-lista">${ITENS.map(([k, e, t, s]) => `<li><span class="k"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${IC[k]}</svg>${e}</span><b>${t}</b><small>${s}</small></li>`).join('')}</ul>`
        + '<p class="lv-ceu-pe"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 3 4.5 6v5.5c0 4.5 3.2 8 7.5 9.5 4.3-1.5 7.5-5 7.5-9.5V6Z"/><path d="m8.8 12 2.2 2.2 4.4-4.4"/></svg><span><b>Uma conta só.</b> Os mesmos livros e anotações no celular e no computador.</span></p></div>';
      a.querySelector('.lv-ceu-cta').addEventListener('click', () => {
        const b = alternar(g); if (b && /criar/i.test(b.textContent)) b.click();
        setTimeout(() => { const n = g.querySelector('input[name=name]'); try { if (n) n.focus(); } catch {} }, 30);
      });
      g.prepend(a);
    }
    const box = g.querySelector(':scope > .box'), form = formDo(g);
    if (form) {
      const h3 = form.querySelector(':scope > h3'); if (h3 && !h3.hasAttribute('aria-level')) h3.setAttribute('aria-level', '2');
      if (h3 && !form.querySelector(':scope > .lv-ceu-sub')) {
        const s = document.createElement('p'); s.className = 'hint lv-ceu-sub';
        s.innerHTML = '<span>Que bom ter você de volta. Continue de onde parou.</span><span>Comece sua biblioteca em poucos passos.</span>';
        h3.after(s);
      }
    }
    if (box && !box.querySelector(':scope > .lv-ceu-nota')) {
      const n = document.createElement('p'); n.className = 'lv-ceu-nota';
      n.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 3v11M7.5 9.5 12 14l4.5-4.5M4 15v4.5h16V15"/></svg><span><b>Já usava outro app?</b> Depois de entrar, traga seu histórico do Goodreads ou do StoryGraph.</span>';
      box.append(n);
    }
    if (box && !box.querySelector(':scope > .lv-ceu-legal')) {
      const l = document.createElement('p'); l.className = 'lv-ceu-legal';
      l.innerHTML = '<a href="privacidade.html" target="_blank" rel="noopener">Privacidade</a>';
      box.append(l);
    } else if (box) { const l = box.querySelector(':scope > .lv-ceu-legal'); if (l !== box.lastElementChild) box.append(l); }
  };
  // texto do @ sem gênero, em qualquer tamanho de tela (login e folhas, como a de editar perfil); troca só o texto
  const VELHO = 'É como seus amigos te acham.', NOVO = 'É assim que as pessoas encontram você.';
  const neutro = (raiz) => { if (!raiz || !raiz.textContent || !raiz.textContent.includes('amigos te acham')) return;
    const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT); let t;
    while ((t = w.nextNode())) if (t.nodeValue.includes(VELHO)) t.nodeValue = t.nodeValue.replace(VELHO, NOVO); };
  let agendado = false;
  const tudo = () => { if (agendado) return; agendado = true; queueMicrotask(() => { agendado = false; try {
    montar(); const g = document.getElementById('auth-gate'); neutro(g); document.querySelectorAll('body > .sheet').forEach(neutro);
    if (g && g.__lvCeuObs !== true) { g.__lvCeuObs = true; new MutationObserver(tudo).observe(g, { childList: true, subtree: true }); }
  } catch (err) { console.warn(err); } }); };
  if (!window.__lvCeuObs) { window.__lvCeuObs = new MutationObserver(tudo); window.__lvCeuObs.observe(document.body, { childList: true }); }
  tudo();
}
