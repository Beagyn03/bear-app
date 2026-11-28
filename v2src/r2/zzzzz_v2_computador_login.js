// ---------- Login no computador, versão final "Galáxia com destaques" (Bia, 28/11: "colocar imagens dos nossos diferenciais... estamos entregando muito do app") ----------
// A partir de 1100px: ao fundo, a galáxia de capas desenhadas (escura e desfocada, vira cenário).
// Na frente, cinco recortes pequenos dos diferenciais, como cartões flutuantes ligados por uma constelação:
// Sua órbita (protagonista), Sem spoiler, Leitura conjunta, Meta diária e Ressaca literária. Logo e manchete curta.
// Os recortes mostram só o pedaço que explica o diferencial (nunca a tela inteira do app).
// À direita, o formulário enxuto com filete dourado. Abaixo de 1100px nada muda (só o texto do @ deixa de ter gênero).
// Não recria nem renomeia campos ou botões: só acrescenta elementos ao redor e reestiliza.
{ const CSS = `
#auth-gate > aside:not(.lv-fx){display:none!important}
#auth-gate > .lv-fx,#auth-gate .lv-fx-sub,#auth-gate .lv-fx-legal{display:none}
#auth-gate .box [class*="-legal"]:not(.lv-fx-legal),#auth-gate .lv-ceu-nota{display:none!important}
#auth-gate .box .form > p[class*="lv-"][class*="-sub"]:not(.lv-fx-sub){display:none!important}
@media (min-width:1100px){
#auth-gate.gate{display:grid!important;grid-template-columns:minmax(0,1.4fr) minmax(460px,1fr);align-items:stretch!important;justify-content:stretch!important;padding:0!important;background:radial-gradient(90% 70% at 100% 0%,color-mix(in srgb,var(--acc) 5%,transparent),transparent 75%),var(--panel)!important;overflow:hidden!important}
#auth-gate .lv-fx{--w:clamp(92px,6.6vw,128px);--gap:calc(var(--w)*.17);--fundo:color-mix(in srgb,var(--bg) 45%,#0a0920);--glow:#8a6cff;
  --o:#0e0c0b;--p:#1a1613;--pb:rgba(255,255,255,.09);
  container-type:size;position:relative;isolation:isolate;overflow:hidden;display:block;height:100vh;min-height:100vh;box-sizing:border-box;
  font-family:'Nunito',system-ui,sans-serif;color:var(--ink);background:var(--fundo)}
html:not([data-theme="dark"]) #auth-gate .lv-fx{--fundo:var(--hero);--glow:#d98a3a;--o:#f5f0e4;--p:#fff9f2;--pb:rgba(70,45,15,.13)}
/* fundo: galáxia de capas, escura e desfocada */
#auth-gate .lv-fx-palco{position:absolute;inset:0;z-index:-2;pointer-events:none;overflow:hidden;filter:blur(2.2px) saturate(.9) brightness(.6)}
html:not([data-theme="dark"]) #auth-gate .lv-fx-palco{filter:blur(1.8px) saturate(1.05) brightness(1.08) contrast(.92);opacity:.62}
#auth-gate .lv-fx-mural{position:absolute;left:-4%;top:50%;display:flex;gap:var(--gap);transform-origin:50% 50%;
  transform:translateY(-50%) perspective(1500px) rotateX(24deg) rotateY(-10deg) rotateZ(-17deg) scale(1.08)}
#auth-gate .lv-fx-col{display:flex;flex-direction:column;gap:var(--gap);width:var(--w);flex:none;will-change:transform;animation:lvFxSobe var(--t,110s) linear infinite}
#auth-gate .lv-fx-col:nth-child(even){animation-name:lvFxDesce}
#auth-gate .lv-fx-col:nth-child(3n){--t:130s}#auth-gate .lv-fx-col:nth-child(3n+1){--t:95s}
@keyframes lvFxSobe{from{transform:translateY(0)}to{transform:translateY(-50%)}}
@keyframes lvFxDesce{from{transform:translateY(-50%)}to{transform:translateY(0)}}
#auth-gate .lv-fx-col:nth-child(1){margin-top:calc(var(--w)*-.9)}#auth-gate .lv-fx-col:nth-child(3){margin-top:calc(var(--w)*-.5)}#auth-gate .lv-fx-col:nth-child(5){margin-top:calc(var(--w)*-1.2)}
#auth-gate .lv-fx .cv{position:relative;flex:none;width:var(--w);aspect-ratio:2/3;border-radius:calc(var(--w)*.05);overflow:hidden;
  background:radial-gradient(1px 1px at 18% 22%,#fff 50%,transparent),radial-gradient(1px 1px at 72% 14%,#fffc 50%,transparent),radial-gradient(1.4px 1.4px at 84% 58%,#fff 50%,transparent),radial-gradient(1px 1px at 30% 70%,#fffa 50%,transparent),radial-gradient(1px 1px at 58% 36%,#fff9 50%,transparent),linear-gradient(165deg,var(--a),var(--b) 62%,var(--c));
  box-shadow:0 calc(var(--w)*.12) calc(var(--w)*.22) calc(var(--w)*-.04) rgba(0,0,0,.5),inset 0 0 0 1px rgba(255,255,255,.07)}
html:not([data-theme="dark"]) #auth-gate .lv-fx .cv{box-shadow:0 calc(var(--w)*.1) calc(var(--w)*.2) calc(var(--w)*-.05) rgba(70,40,10,.35),inset 0 0 0 1px rgba(255,255,255,.12)}
#auth-gate .lv-fx .cv b{position:absolute;left:11%;bottom:11%;width:var(--tw,58%);height:4.2%;border-radius:2px;background:rgba(255,246,230,.62)}
#auth-gate .lv-fx .cv b::after{content:"";position:absolute;left:0;top:190%;width:58%;height:70%;border-radius:2px;background:rgba(255,246,230,.3)}
#auth-gate .lv-fx .cv.ac{box-shadow:0 0 0 1.5px color-mix(in srgb,var(--acc) 85%,#fff),0 0 calc(var(--w)*.28) color-mix(in srgb,var(--acc) 55%,transparent)}
#auth-gate .lv-fx .cv i{position:absolute;display:block}
#auth-gate .lv-fx .cv .pl{left:var(--x,26%);top:var(--y,16%);width:var(--s,48%);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 34% 30%,var(--p1),var(--p2) 70%,color-mix(in srgb,var(--p2) 60%,#000))}
#auth-gate .lv-fx .cv .pl::after{content:"";position:absolute;left:-36%;top:34%;width:172%;height:32%;border-radius:50%;border:calc(var(--w)*.016) solid color-mix(in srgb,var(--p1) 70%,#c9a074);transform:rotate(-14deg);border-top-color:transparent}
#auth-gate .lv-fx .cv .pl.sem::after{display:none}
#auth-gate .lv-fx .cv .ec{left:28%;top:17%;width:44%;aspect-ratio:1;border-radius:50%;background:#07060c;box-shadow:0 0 0 calc(var(--w)*.012) #ffe9c4,0 0 calc(var(--w)*.09) calc(var(--w)*.02) #ffbf80}
#auth-gate .lv-fx .cv .mo{left:32%;top:18%;width:38%;aspect-ratio:1;border-radius:50%;box-shadow:inset calc(var(--w)*-.075) calc(var(--w)*-.03) 0 0 #efe6d6}
#auth-gate .lv-fx .cv .co{left:16%;top:56%;width:70%;height:2.2%;border-radius:9px;transform-origin:100% 50%;transform:rotate(-48deg);background:linear-gradient(90deg,transparent,rgba(255,255,255,.75))}
#auth-gate .lv-fx .cv .or{left:50%;top:40%;width:var(--s,120%);aspect-ratio:1;border-radius:50%;transform:translate(-50%,-50%) scaleY(.42);border:1px solid rgba(255,255,255,.32)}
#auth-gate .lv-fx .cv .sol{left:41%;top:35%;width:18%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,#ffe7a8,#f2a94b)}
#auth-gate .lv-fx .cv .nb{inset:0;background:radial-gradient(60% 40% at 60% 40%,color-mix(in srgb,var(--p1) 55%,transparent),transparent 70%)}
/* véu: escurece o fundo e abre a área da logo e da manchete; brilho violeta atrás dos cartões */
#auth-gate .lv-fx-veu{position:absolute;inset:0;z-index:-1;pointer-events:none;
  background:radial-gradient(40% 44% at 64% 46%,color-mix(in srgb,var(--glow) 24%,transparent),transparent 72%),
    radial-gradient(62% 40% at 0% 100%,var(--fundo) 30%,color-mix(in srgb,var(--fundo) 70%,transparent) 60%,transparent 100%),
    radial-gradient(40% 30% at 4% 4%,var(--fundo) 35%,transparent 100%),
    linear-gradient(180deg,color-mix(in srgb,var(--fundo) 55%,transparent),color-mix(in srgb,var(--fundo) 30%,transparent) 40%,color-mix(in srgb,var(--fundo) 70%,transparent))}
html:not([data-theme="dark"]) #auth-gate .lv-fx-veu{background:radial-gradient(40% 44% at 64% 46%,color-mix(in srgb,var(--glow) 16%,transparent),transparent 72%),
    radial-gradient(62% 42% at 0% 100%,var(--fundo) 34%,color-mix(in srgb,var(--fundo) 75%,transparent) 62%,transparent 100%),
    radial-gradient(42% 32% at 4% 4%,var(--fundo) 38%,transparent 100%),
    linear-gradient(180deg,color-mix(in srgb,var(--fundo) 45%,transparent),color-mix(in srgb,var(--fundo) 18%,transparent) 45%,color-mix(in srgb,var(--fundo) 60%,transparent))}
#auth-gate .lv-fx-ceu{position:absolute;inset:0;z-index:-1;width:100%;height:100%;pointer-events:none}
#auth-gate .lv-fx-ceu circle{fill:var(--ink)}
html:not([data-theme="dark"]) #auth-gate .lv-fx-ceu{opacity:.4}
#auth-gate .lv-fx-ceu .tw{animation:lvFxTw 4.5s ease-in-out infinite}
#auth-gate .lv-fx-ceu .tw:nth-child(3n){animation-delay:-1.6s}#auth-gate .lv-fx-ceu .tw:nth-child(3n+1){animation-delay:-3.1s}
@keyframes lvFxTw{0%,100%{opacity:1}50%{opacity:.25}}
#auth-gate .lv-fx::after{content:"";position:absolute;top:0;right:0;bottom:0;width:1px;background:linear-gradient(180deg,transparent,color-mix(in srgb,var(--acc) 50%,transparent) 30%,color-mix(in srgb,var(--acc) 50%,transparent) 70%,transparent);pointer-events:none}
/* palco: composição desenhada numa tela de 1200x960 e escalada por igual para caber no painel */
#auth-gate .lv-fx-st{position:absolute;left:50%;top:50%;width:min(100cqw,calc(100cqh * 1.25));aspect-ratio:1200/960;transform:translate(-50%,-50%);container-type:inline-size;--u:calc(100cqw / 1200)}
#auth-gate .lv-fx-logo{position:absolute;left:calc(var(--u)*70);top:calc(var(--u)*52);width:calc(var(--u)*270);aspect-ratio:497/220;background:var(--logo) left center/contain no-repeat;filter:drop-shadow(0 4px 24px color-mix(in srgb,var(--fundo) 90%,transparent))}
#auth-gate .lv-fx h1{position:absolute;left:calc(var(--u)*70);bottom:calc(var(--u)*58);margin:0;font-family:'Fraunces',Georgia,serif;font-weight:600;font-size:calc(var(--u)*96);line-height:.98;letter-spacing:-.03em;color:var(--ink);white-space:nowrap;text-shadow:0 2px 30px var(--fundo),0 0 60px var(--fundo)}
#auth-gate .lv-fx h1 em{font-style:italic;font-weight:500;color:var(--acc)}
/* anel de órbita e constelação atrás dos cartões */
#auth-gate .lv-fx-anel{position:absolute;left:calc(var(--u)*330);top:calc(var(--u)*250);width:calc(var(--u)*900);height:calc(var(--u)*330);border-radius:50%;border:1px solid color-mix(in srgb,var(--acc) 34%,transparent);transform:rotate(-16deg);pointer-events:none}
#auth-gate .lv-fx-anel::after{content:"";position:absolute;left:9%;top:79%;width:calc(var(--u)*14);aspect-ratio:1;border-radius:50%;background:var(--acc);box-shadow:0 0 14px 3px color-mix(in srgb,var(--acc) 70%,transparent)}
#auth-gate .lv-fx-fios{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}
#auth-gate .lv-fx-fios path{fill:none;stroke:var(--acc);stroke-width:1.1;stroke-opacity:.5;stroke-dasharray:2 5;stroke-linecap:round;vector-effect:non-scaling-stroke}
/* cartões dos diferenciais: recortes do app, retos ou quase retos para o texto ficar nítido */
#auth-gate .lv-fx-c{position:absolute;margin:0;transform:rotate(var(--r,0deg)) translateZ(0);backface-visibility:hidden;animation:lvFxFlut var(--ft,9s) ease-in-out infinite;animation-delay:var(--fd,0s)}
@keyframes lvFxFlut{0%,100%{transform:translateY(0) rotate(var(--r,0deg)) translateZ(0)}50%{transform:translateY(calc(var(--fa,1) * var(--u) * -7)) rotate(var(--r,0deg)) translateZ(0)}}
#auth-gate .lv-fx-c::after{content:"";position:absolute;left:10%;right:10%;bottom:calc(var(--u)*-34);height:calc(var(--u)*48);z-index:-1;border-radius:50%;background:radial-gradient(closest-side,color-mix(in srgb,var(--glow) 55%,transparent),transparent);filter:blur(calc(var(--u)*8));opacity:.75;pointer-events:none}
#auth-gate .lv-fx-c.pro::after{background:radial-gradient(closest-side,color-mix(in srgb,var(--acc) 60%,transparent),transparent)}
#auth-gate .lv-fx-c .im{display:block;overflow:hidden;background:var(--o);border-radius:calc(var(--u)*20);
  box-shadow:0 0 0 1px rgba(255,255,255,.13),0 0 70px -18px color-mix(in srgb,var(--glow) 60%,transparent),0 30px 60px -18px rgba(0,0,0,.75),0 10px 24px -8px rgba(0,0,0,.5)}
#auth-gate .lv-fx-c .im.pn{background:var(--p);padding:calc(var(--u)*9) calc(var(--u)*8)}
html:not([data-theme="dark"]) #auth-gate .lv-fx-c .im{box-shadow:0 0 0 1px var(--pb),0 30px 60px -20px rgba(70,40,10,.42),0 8px 20px -8px rgba(70,40,10,.25)}
#auth-gate .lv-fx-c.pro .im{box-shadow:0 0 0 1.5px color-mix(in srgb,var(--acc) 65%,transparent),0 0 90px -10px color-mix(in srgb,var(--acc) 42%,transparent),0 40px 80px -20px rgba(0,0,0,.8)}
html:not([data-theme="dark"]) #auth-gate .lv-fx-c.pro .im{box-shadow:0 0 0 1.5px color-mix(in srgb,var(--acc) 70%,transparent),0 0 70px -14px color-mix(in srgb,var(--acc) 45%,transparent),0 34px 70px -22px rgba(70,40,10,.5)}
#auth-gate .lv-fx-c .pi{display:block;background:var(--p);border:1px solid var(--pb);border-radius:calc(var(--u)*14);padding:calc(var(--u)*8) calc(var(--u)*7)}
#auth-gate .lv-fx-c .sg{display:block;overflow:hidden}
#auth-gate .lv-fx-c .sg img{display:block;max-width:none;height:auto;user-select:none;-webkit-user-drag:none}
html[data-theme="dark"] #auth-gate .lv-fx-c .sg img.cl,html:not([data-theme="dark"]) #auth-gate .lv-fx-c .sg img.es{display:none}
/* rótulos editoriais com estrela de 4 pontas (os fios da constelação partem delas) */
#auth-gate .lv-fx-lb{position:absolute;display:flex;align-items:center;gap:.42em;white-space:nowrap;margin:0;z-index:6;
  font:italic 500 max(15px,calc(var(--u)*28))/1 'Fraunces',Georgia,serif;letter-spacing:-.005em;color:var(--ink);
  text-shadow:0 1px 14px var(--fundo),0 0 26px var(--fundo),0 0 4px var(--fundo)}
#auth-gate .lv-fx-lb::before{content:"";width:.78em;height:.78em;flex:none;margin-left:-.39em;background:var(--acc);clip-path:polygon(50% 0,61% 39%,100% 50%,61% 61%,50% 100%,39% 61%,0 50%,39% 39%);filter:drop-shadow(0 0 6px var(--acc))}
#auth-gate .lv-fx-lb.pro{font-size:max(16.5px,calc(var(--u)*32));color:color-mix(in srgb,var(--acc) 30%,var(--ink))}
/* posições na tela de 1200x960 (left/top do rótulo = centro da estrela) */
#auth-gate .lv-fx-c.orb{--r:1.6deg;--ft:10s;width:calc(var(--u)*360);left:calc(var(--u)*800);top:calc(var(--u)*100);z-index:2}
#auth-gate .lv-fx-c.met{--r:-3deg;--ft:11s;--fd:-2s;--fa:.8;width:calc(var(--u)*196);left:calc(var(--u)*486);top:calc(var(--u)*92);z-index:1}
#auth-gate .lv-fx-c.spo{--r:-1deg;--ft:8s;--fd:-3s;--fa:1.2;width:calc(var(--u)*404);left:calc(var(--u)*70);top:calc(var(--u)*278);z-index:3}
#auth-gate .lv-fx-c.jun{--r:.8deg;--ft:9.5s;--fd:-6s;width:calc(var(--u)*452);left:calc(var(--u)*530);top:calc(var(--u)*510);z-index:4}
#auth-gate .lv-fx-c.res{--r:-1.4deg;--ft:9s;--fd:-5s;width:calc(var(--u)*370);left:calc(var(--u)*790);top:calc(var(--u)*800);z-index:5}
#auth-gate .lv-fx-lb.orb{left:calc(var(--u)*818);top:calc(var(--u)*62)}
#auth-gate .lv-fx-lb.met{left:calc(var(--u)*500);top:calc(var(--u)*58)}
#auth-gate .lv-fx-lb.spo{left:calc(var(--u)*88);top:calc(var(--u)*244)}
#auth-gate .lv-fx-lb.jun{left:calc(var(--u)*546);top:calc(var(--u)*478)}
#auth-gate .lv-fx-lb.res{left:calc(var(--u)*806);top:calc(var(--u)*768)}
#auth-gate .lv-fx-lb{transform:translateY(-50%)}
@media (prefers-reduced-motion:reduce){#auth-gate .lv-fx-col,#auth-gate .lv-fx-ceu .tw,#auth-gate .lv-fx-c{animation:none!important}}

#auth-gate > .box{position:relative;align-self:center;justify-self:center;box-sizing:border-box;width:min(400px,100% - 5rem)!important;max-width:400px!important;margin:3rem auto!important;padding:0!important;background:transparent!important;border:0!important;box-shadow:none!important}
#auth-gate .gate-brand{display:none!important}
#auth-gate .box > .form::before{content:"";display:block;width:56px;height:3px;border-radius:3px;background:linear-gradient(90deg,var(--acc),color-mix(in srgb,var(--acc) 0%,transparent));margin-bottom:.35rem}
#auth-gate .box h3{font-family:'Fraunces',Georgia,serif;font-weight:600;font-size:2.15rem;line-height:1.12;letter-spacing:-.014em;margin:0;color:var(--ink)}
#auth-gate .box .form > p.hint:not(.lv-msg):not(.lv-fx-sub){display:none!important}
#auth-gate .box .form > p.lv-fx-sub{display:block;margin:-.2rem 0 .9rem;font-size:1rem;line-height:1.5;color:var(--ink-2)}
#auth-gate .lv-fx-sub span + span,#auth-gate .form:has(> label:not(.hidden) input[name=name]) .lv-fx-sub span:first-child{display:none}
#auth-gate .form:has(> label:not(.hidden) input[name=name]) .lv-fx-sub span + span{display:inline}
#auth-gate .form:has(> button.hidden) .lv-fx-sub{display:none!important}
#auth-gate .box label{font-weight:700;font-size:.92rem}
#auth-gate .box input:not([type=checkbox]){min-height:3rem!important;border:1.5px solid color-mix(in srgb,var(--ink) 40%,var(--panel))!important;border-radius:12px;background:color-mix(in srgb,var(--bg) 55%,var(--panel))!important;color:var(--ink)}
html:not([data-theme="dark"]) #auth-gate .box input:not([type=checkbox]){border-color:color-mix(in srgb,var(--ink) 56%,var(--panel))!important}
#auth-gate .box input:not([type=checkbox]):hover{border-color:color-mix(in srgb,var(--ink) 55%,var(--panel))!important}
#auth-gate .box input:not([type=checkbox]):focus{border-color:var(--acc)!important;box-shadow:0 0 0 3px color-mix(in srgb,var(--acc) 22%,transparent)!important;outline:none!important}
#auth-gate .box :is(input[type=checkbox],button,a):focus-visible{outline:2px solid var(--acc)!important;outline-offset:2px}
#auth-gate .box .form > p.hint.lv-msg{margin:-.75rem 0 0;min-height:1.35em}
#auth-gate .box button.primary{min-height:3.1rem;font-size:1.04rem;font-weight:800}
#auth-gate .box .form > button:not(.primary):not(.lv-notme){min-height:2.9rem}
#auth-gate .box .form > button.lv-notme{width:auto!important;justify-self:start;min-height:0!important;margin:-.35rem 0 .1rem!important;padding:.25rem 0!important;background:none!important;border:0!important;box-shadow:none!important;color:color-mix(in srgb,var(--acc) 80%,var(--ink))!important;font-size:.9rem;font-weight:800}
#auth-gate .box:has(> .form > label:not(.hidden) input[name=name]){margin:2rem auto!important}
#auth-gate .lv-fx-legal{display:block;margin:1.4rem 0 0;font-size:.82rem;color:var(--ink-2)}
#auth-gate .lv-fx-legal a{color:var(--ink-2);text-decoration:underline;text-underline-offset:3px;font-weight:700;border-radius:4px}
#auth-gate .lv-fx-legal a:hover{color:var(--ink)}
}`;
  // versões anteriores saem: o estilo delas é removido, o carrossel da r3c para e os enfeites ficam escondidos
  ['lv-ceu-css', 'lv-gal-css', 'lv-pc-css', 'lv-dst-css', 'lv-cst-css', 'lv-hf-css'].forEach((id) => document.getElementById(id)?.remove());
  if (window.__lvHfInt) { clearInterval(window.__lvHfInt); window.__lvHfInt = null; }
  { let st = document.getElementById('lv-fx-css'); if (!st) { st = document.createElement('style'); st.id = 'lv-fx-css'; document.head.append(st); } st.textContent = CSS; }

  let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  let estrelas = ''; for (let i = 0; i < 110; i++) { const x = (rnd() * 1000).toFixed(1), y = (rnd() * 1000).toFixed(1), r = (rnd() < .85 ? .5 + rnd() * .8 : 1.4 + rnd() * .8).toFixed(2), o = (.2 + rnd() * .6).toFixed(2); estrelas += `<circle class="${rnd() < .14 ? 'tw' : ''}" cx="${x}" cy="${y}" r="${r}" opacity="${o}"/>`; }
  const CEU = `<svg class="lv-fx-ceu" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${estrelas}</svg>`;

  // galáxia de capas desenhadas (sem fotos do app)
  const CEUS = [['#2b3a86', '#22185a', '#2a1036'], ['#4a2a86', '#2a1550', '#1c0c2a'], ['#1d2c6b', '#14183f', '#2b1440'], ['#7a2e2a', '#4a1a26', '#22101c'],
    ['#163e57', '#10243f', '#1a1236'], ['#6b5a2e', '#3a2a3a', '#1a1630'], ['#3a1f5e', '#5a2048', '#1a0c22'], ['#25476b', '#3b2a6b', '#160f2c']];
  const PLAN = [['#f1e98a', '#a6a640'], ['#f3b98a', '#b0603c'], ['#bfe0ff', '#4a74c0'], ['#f6d6a0', '#c48a4a'], ['#d9b8ff', '#7b52c4']];
  const motivo = (k) => {
    const [p1, p2] = PLAN[Math.floor(rnd() * PLAN.length)];
    if (k === 0) return `<i class="pl" style="--p1:${p1};--p2:${p2};--x:${18 + rnd() * 18 | 0}%;--y:${12 + rnd() * 10 | 0}%;--s:${44 + rnd() * 16 | 0}%"></i>`;
    if (k === 1) return '<i class="ec"></i>';
    if (k === 2) return '<i class="mo"></i>';
    if (k === 3) return '<i class="co"></i>';
    if (k === 4) return '<i class="or" style="--s:120%"></i><i class="or" style="--s:84%"></i><i class="or" style="--s:50%"></i><i class="sol"></i>';
    return `<i class="nb" style="--p1:${p1}"></i><i class="pl sem" style="--p1:${p1};--p2:${p2};--x:56%;--y:20%;--s:22%"></i>`;
  };
  let nc = 0; const ORD = [0, 1, 2, 4, 3, 0, 5, 1, 2, 0, 4, 5];
  const capa = () => { const i = nc++; const [a, b, c] = CEUS[(i * 3) % CEUS.length];
    return `<div class="cv${i % 7 === 3 ? ' ac' : ''}" style="--a:${a};--b:${b};--c:${c};--tw:${44 + rnd() * 30 | 0}%">${motivo(ORD[i % ORD.length])}<b></b></div>`; };
  const MURAL = '<div class="lv-fx-palco" aria-hidden="true"><div class="lv-fx-mural">' + Array.from({ length: 12 }, () => {
    const seq = Array.from({ length: 7 }, capa).join(''); return `<div class="lv-fx-col">${seq}${seq}</div>`; }).join('') + '</div></div>';

  // recorte de um pedaço da imagem (coordenadas na imagem de 720px de largura); versão Papel no tema claro, escura no escuro
  const pct = (n) => (+n.toFixed(4)) + '%';
  const sg = (nome, x, y, w, h) => {
    const st = `width:${pct(72000 / w)};margin:${pct(-y * 100 / w)} 0 0 ${pct(-x * 100 / w)}`;
    return `<span class="sg" style="aspect-ratio:${w}/${h}"><img class="es" alt="" draggable="false" decoding="async" src="img/login_dif_${nome}_escuro.webp" style="${st}"><img class="cl" alt="" draggable="false" decoding="async" src="img/login_dif_${nome}_claro.webp" style="${st}"></span>`;
  };
  const fig = (cls, inner) => `<figure class="lv-fx-c ${cls}" aria-hidden="true">${inner}</figure>`;
  const lb = (cls, txt) => `<p class="lv-fx-lb ${cls}" aria-hidden="true">${txt}</p>`;
  const CARDS = '<div class="lv-fx-anel" aria-hidden="true"></div>'
    // constelação: fios entre as estrelas dos rótulos (passam atrás dos cartões)
    + '<svg class="lv-fx-fios" viewBox="0 0 1200 960" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M500 58 L818 62 L546 478 L806 768 M88 244 L250 430 L546 478"/></svg>'
    // Sua órbita: cabeçalho "25 dias em órbita" + dias da semana + semanas 2 a 5 (sem a navegação do mês, a semana vazia, o dia 30 e a legenda)
    + fig('orb pro', `<span class="im">${sg('orbita', 0, 0, 720, 156)}<span class="pi" style="margin:0 calc(var(--u)*11) calc(var(--u)*11)">${sg('orbita', 44, 316, 632, 34)}${sg('orbita', 44, 466, 632, 478)}</span></span>`)
    // Meta diária: só o anel 11/16
    + fig('met', `<span class="im">${sg('meta', 178, 22, 364, 360)}</span>`)
    // Sem spoiler: o post do Rui, sem a moldura externa
    + fig('spo', `<span class="im pn">${sg('spoiler', 30, 28, 660, 470)}</span>`)
    // Leitura conjunta: quem está em que página + comentário do Rui travado por página
    + fig('jun', `<span class="im" style="padding:calc(var(--u)*4) calc(var(--u)*10) calc(var(--u)*10)">${sg('junto', 30, 22, 660, 112)}<span class="pi" style="margin-top:calc(var(--u)*6)">${sg('junto', 30, 584, 660, 186)}</span></span>`)
    // Ressaca literária: termômetro sem o título (o rótulo já diz)
    + fig('res', `<span class="im pn">${sg('ressaca', 30, 80, 660, 104)}</span>`)
    + lb('orb pro', 'Sua órbita') + lb('met', 'Meta diária') + lb('spo', 'Sem spoiler') + lb('jun', 'Leitura conjunta') + lb('res', 'Ressaca literária');

  const formDo = (g) => g.querySelector(':scope > .box > .form');
  const montar = () => {
    const g = document.getElementById('auth-gate'); if (!g) return;
    if (!g.querySelector(':scope > .lv-fx')) {
      const a = document.createElement('aside'); a.className = 'lv-fx'; a.setAttribute('aria-label', 'Livroverso');
      a.innerHTML = MURAL + '<div class="lv-fx-veu" aria-hidden="true"></div>' + CEU
        + '<div class="lv-fx-st"><div class="lv-fx-logo" role="img" aria-label="Livroverso"></div>'
        + CARDS + '<h1>Seu <em>universo</em><br>de livros.</h1></div>';
      g.prepend(a);
    }
    const box = g.querySelector(':scope > .box'), form = formDo(g);
    if (form) {
      const h3 = form.querySelector(':scope > h3'); if (h3 && !h3.hasAttribute('aria-level')) h3.setAttribute('aria-level', '2');
      if (h3 && !form.querySelector(':scope > .lv-fx-sub')) {
        const s = document.createElement('p'); s.className = 'hint lv-fx-sub';
        s.innerHTML = '<span>Que bom ter você de volta.</span><span>Sua biblioteca começa aqui.</span>';
        h3.after(s);
      }
    }
    if (box && !box.querySelector(':scope > .lv-fx-legal')) {
      const l = document.createElement('p'); l.className = 'lv-fx-legal';
      l.innerHTML = '<a href="privacidade.html" target="_blank" rel="noopener">Privacidade</a>';
      box.append(l);
    } else if (box) { // fica depois do formulário; só move se algo do app entrou depois dele (enfeites de outras versões não contam)
      const l = box.querySelector(':scope > .lv-fx-legal'); let n = l.nextElementSibling, mover = false;
      while (n) { if (!/(^|\s)lv-/.test(n.className || '')) { mover = true; break; } n = n.nextElementSibling; }
      if (mover) box.append(l); }
  };
  // texto do @ sem gênero, em qualquer tamanho de tela (login e folhas, como a de editar perfil); troca só o texto
  const VELHO = 'É como seus amigos te acham.', NOVO = 'É assim que as pessoas encontram você.';
  const neutro = (raiz) => { if (!raiz || !raiz.textContent || !raiz.textContent.includes('amigos te acham')) return;
    const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT); let t;
    while ((t = w.nextNode())) if (t.nodeValue.includes(VELHO)) t.nodeValue = t.nodeValue.replace(VELHO, NOVO); };
  let agendado = false;
  const tudo = () => { if (agendado) return; agendado = true; queueMicrotask(() => { agendado = false; try {
    montar(); const g = document.getElementById('auth-gate'); neutro(g); document.querySelectorAll('body > .sheet').forEach(neutro);
    if (g && g.__lvFxObs !== true) { g.__lvFxObs = true; new MutationObserver(tudo).observe(g, { childList: true, subtree: true }); }
  } catch (err) { console.warn(err); } }); };
  if (!window.__lvFxObs) { window.__lvFxObs = new MutationObserver(tudo); window.__lvFxObs.observe(document.body, { childList: true }); }
  tudo();
}
