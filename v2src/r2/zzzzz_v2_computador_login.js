// ---------- Login no computador, final5 "Correnteza na galáxia" (28/11: volta à galáxia da rodada 3, cartões em movimento, nada de marrom) ----------
// A partir de 1100px a tela inteira é espaço, com a mesma paleta em todos os temas (céu roxo e dourado, como os Ecos e a Retrospectiva no app).
// À esquerda, a galáxia de capas desfocadas da rodada 3, logo no alto e "Seu universo / de livros." embaixo, em duas linhas, sempre livres.
// Em volta, duas ou três colunas de cartões vivos dos 10 diferenciais correm sem parar (uma sobe, a vizinha desce), em passadas:
// andam devagar o tempo todo e, a cada ~3 s, cada coluna dá uma passada que traz o cartão seguinte. As colunas que passam sobre o logo ou a manchete
// terminam antes deles. Em cada coluna, o cartão mais perto do meio acende e segue a própria animação. Mouse em cima ou aba escondida pausam; sem movimento no sistema, ficam parados.
// À direita, o formulário num cartão de vidro escuro sobre o mesmo céu. Abaixo de 1100px nada muda (só o texto do @ deixa de ter gênero).
// Não recria nem renomeia campos ou botões: só acrescenta elementos ao redor e reestiliza.
{ let CSS = `
#auth-gate > aside:not(.lv-rc){display:none!important}
#auth-gate > .lv-rc,#auth-gate .lv-rc-sub,#auth-gate .lv-rc-nota,#auth-gate .lv-rc-legal{display:none}
#auth-gate .lv-fx-sub,#auth-gate .lv-fx-legal,#auth-gate .lv-cs-sub,#auth-gate .lv-cs-nota,#auth-gate .lv-cs-legal,#auth-gate .box [class*="-legal"]:not(.lv-rc-legal),#auth-gate .lv-ceu-nota{display:none!important}
#auth-gate .box .form > p[class*="lv-"][class*="-sub"]:not(.lv-rc-sub){display:none!important}
@media (min-width:1100px){
/* paleta fixa de espaço (igual em todos os temas) */
#auth-gate.gate{--bg:#0c0a1c;--panel:#1b1534;--hero:#17112c;--line:#3a3160;--ink:#f6efe2;--ink-2:#b9aed3;--acc:#f2b84b;--on-acc:#1d140b;--noite:#241a4a;--glow:#8a6cff;--fundo:#0c0a1c;
  color-scheme:dark;color:var(--ink);
  display:grid!important;grid-template-columns:minmax(0,1fr) clamp(470px,33vw,620px);align-items:stretch!important;justify-content:stretch!important;padding:0!important;overflow:auto!important;
  background:var(--rc-estrelas) center/cover no-repeat,
    radial-gradient(34% 46% at 79% 46%,rgba(138,108,255,.22),transparent 72%),
    radial-gradient(26% 30% at 90% 88%,rgba(242,184,75,.08),transparent 70%),
    radial-gradient(60% 60% at 100% 0%,#2a1f55 0%,transparent 70%),
    linear-gradient(180deg,#130f29,#0c0a1c 70%,#0a0817)!important}
/* ---------- lado visual ---------- */
#auth-gate .lv-rc{--pad:clamp(30px,5cqw,64px);--lw:clamp(170px,21cqw,270px);--fs:clamp(46px,7.6cqw,96px);
  container-type:size;position:sticky;top:0;isolation:isolate;overflow:hidden;display:block;height:100vh;min-height:560px;box-sizing:border-box;
  font:500 13px/1.4 'Nunito',system-ui,sans-serif;color:var(--ink);text-align:left;
  -webkit-mask-image:linear-gradient(90deg,#000 94%,transparent);mask-image:linear-gradient(90deg,#000 94%,transparent)}
/* fundo: galáxia de capas, escura e desfocada (rodada 3) */
#auth-gate .lv-rc-palco{position:absolute;inset:0;z-index:-2;pointer-events:none;overflow:hidden;filter:blur(2.2px) saturate(.9) brightness(.55)}
#auth-gate .lv-rc-mural{position:absolute;left:-4%;top:50%;display:flex;gap:var(--gap);transform-origin:50% 50%;--w:clamp(92px,6.6vw,128px);--gap:calc(var(--w)*.17);
  transform:translateY(-50%) perspective(1500px) rotateX(24deg) rotateY(-10deg) rotateZ(-17deg) scale(1.08)}
#auth-gate .lv-rc-mcol{display:flex;flex-direction:column;gap:var(--gap);width:var(--w);flex:none;will-change:transform;animation:lvRcSobe var(--t,110s) linear infinite}
#auth-gate .lv-rc-mcol:nth-child(even){animation-name:lvRcDesce}
#auth-gate .lv-rc-mcol:nth-child(3n){--t:130s}#auth-gate .lv-rc-mcol:nth-child(3n+1){--t:95s}
@keyframes lvRcSobe{from{transform:translateY(0)}to{transform:translateY(-50%)}}
@keyframes lvRcDesce{from{transform:translateY(-50%)}to{transform:translateY(0)}}
#auth-gate .lv-rc-mcol:nth-child(1){margin-top:calc(var(--w)*-.9)}#auth-gate .lv-rc-mcol:nth-child(3){margin-top:calc(var(--w)*-.5)}#auth-gate .lv-rc-mcol:nth-child(5){margin-top:calc(var(--w)*-1.2)}
#auth-gate .lv-rc-palco .cv{position:relative;flex:none;width:var(--w);aspect-ratio:2/3;border-radius:calc(var(--w)*.05);overflow:hidden;
  background:radial-gradient(1px 1px at 18% 22%,#fff 50%,transparent),radial-gradient(1px 1px at 72% 14%,#fffc 50%,transparent),radial-gradient(1.4px 1.4px at 84% 58%,#fff 50%,transparent),radial-gradient(1px 1px at 30% 70%,#fffa 50%,transparent),radial-gradient(1px 1px at 58% 36%,#fff9 50%,transparent),linear-gradient(165deg,var(--a),var(--b) 62%,var(--c));
  box-shadow:0 calc(var(--w)*.12) calc(var(--w)*.22) calc(var(--w)*-.04) rgba(0,0,0,.5),inset 0 0 0 1px rgba(255,255,255,.07)}
#auth-gate .lv-rc-palco .cv b{position:absolute;left:11%;bottom:11%;width:var(--tw,58%);height:4.2%;border-radius:2px;background:rgba(255,246,230,.62)}
#auth-gate .lv-rc-palco .cv b::after{content:"";position:absolute;left:0;top:190%;width:58%;height:70%;border-radius:2px;background:rgba(255,246,230,.3)}
#auth-gate .lv-rc-palco .cv.ac{box-shadow:0 0 0 1.5px #f6cf7f,0 0 calc(var(--w)*.28) rgba(242,184,75,.55)}
#auth-gate .lv-rc-palco .cv i{position:absolute;display:block}
#auth-gate .lv-rc-palco .cv .pl{left:var(--x,26%);top:var(--y,16%);width:var(--s,48%);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 34% 30%,var(--p1),var(--p2) 70%,color-mix(in srgb,var(--p2) 60%,#000))}
#auth-gate .lv-rc-palco .cv .pl::after{content:"";position:absolute;left:-36%;top:34%;width:172%;height:32%;border-radius:50%;border:calc(var(--w)*.016) solid color-mix(in srgb,var(--p1) 70%,#c9a074);transform:rotate(-14deg);border-top-color:transparent}
#auth-gate .lv-rc-palco .cv .pl.sem::after{display:none}
#auth-gate .lv-rc-palco .cv .ec{left:28%;top:17%;width:44%;aspect-ratio:1;border-radius:50%;background:#07060c;box-shadow:0 0 0 calc(var(--w)*.012) #ffe9c4,0 0 calc(var(--w)*.09) calc(var(--w)*.02) #ffbf80}
#auth-gate .lv-rc-palco .cv .mo{left:32%;top:18%;width:38%;aspect-ratio:1;border-radius:50%;box-shadow:inset calc(var(--w)*-.075) calc(var(--w)*-.03) 0 0 #efe6d6}
#auth-gate .lv-rc-palco .cv .co{left:16%;top:56%;width:70%;height:2.2%;border-radius:9px;transform-origin:100% 50%;transform:rotate(-48deg);background:linear-gradient(90deg,transparent,rgba(255,255,255,.75))}
#auth-gate .lv-rc-palco .cv .or{left:50%;top:40%;width:var(--s,120%);aspect-ratio:1;border-radius:50%;transform:translate(-50%,-50%) scaleY(.42);border:1px solid rgba(255,255,255,.32)}
#auth-gate .lv-rc-palco .cv .sol{left:41%;top:35%;width:18%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,#ffe7a8,#f2a94b)}
#auth-gate .lv-rc-palco .cv .nb{inset:0;background:radial-gradient(60% 40% at 60% 40%,color-mix(in srgb,var(--p1) 55%,transparent),transparent 70%)}
/* véu: escurece o fundo, abre logo e manchete, brilho violeta no meio */
#auth-gate .lv-rc-veu{position:absolute;inset:0;z-index:-1;pointer-events:none;
  background:radial-gradient(46% 40% at 56% 50%,rgba(138,108,255,.2),transparent 72%),
    radial-gradient(70% 30% at 0% 100%,var(--fundo) 30%,rgba(12,10,28,.7) 60%,transparent 100%),
    radial-gradient(40% 24% at 4% 2%,var(--fundo) 30%,transparent 100%),
    linear-gradient(180deg,rgba(12,10,28,.55),rgba(12,10,28,.3) 40%,rgba(12,10,28,.72))}
#auth-gate .lv-rc-ceu{position:absolute;inset:0;z-index:-1;width:100%;height:100%;pointer-events:none}
#auth-gate .lv-rc-ceu circle{fill:#f6efe2}
#auth-gate .lv-rc-ceu .tw{animation:lvRcTw 4.5s ease-in-out infinite}
#auth-gate .lv-rc-ceu .tw:nth-child(3n){animation-delay:-1.6s}#auth-gate .lv-rc-ceu .tw:nth-child(3n+1){animation-delay:-3.1s}
@keyframes lvRcTw{0%,100%{opacity:1}50%{opacity:.25}}
/* logo e manchete: fixos, fora da correnteza */
#auth-gate .lv-rc-logo{position:absolute;z-index:3;left:var(--pad);top:calc(var(--pad)*.7);width:var(--lw);aspect-ratio:497/220;background:url("img/logo_escuro.webp") left center/contain no-repeat;filter:drop-shadow(0 4px 24px rgba(12,10,28,.9))}
#auth-gate .lv-rc h1{position:absolute;z-index:3;left:var(--pad);bottom:calc(var(--pad)*.85);margin:0;font-family:'Fraunces',Georgia,serif;font-weight:600;font-size:var(--fs);line-height:.98;letter-spacing:-.03em;color:var(--ink);white-space:nowrap;text-shadow:0 2px 30px var(--fundo),0 0 60px var(--fundo)}
#auth-gate .lv-rc h1 em{font-style:italic;font-weight:500;color:var(--acc)}
/* correnteza */
#auth-gate .lv-rc-rio{position:absolute;z-index:2;inset:0;pointer-events:none}
#auth-gate .lv-rc-col{position:absolute;overflow:hidden;width:calc(300px * var(--k,1));--fd:60px;
  -webkit-mask-image:linear-gradient(180deg,transparent,transparent calc(var(--fd)*.22),rgba(0,0,0,.55) calc(var(--fd)*.62),#000 var(--fd),#000 calc(100% - var(--fd)),rgba(0,0,0,.55) calc(100% - var(--fd)*.62),transparent calc(100% - var(--fd)*.22),transparent);mask-image:linear-gradient(180deg,transparent,transparent calc(var(--fd)*.22),rgba(0,0,0,.55) calc(var(--fd)*.62),#000 var(--fd),#000 calc(100% - var(--fd)),rgba(0,0,0,.55) calc(100% - var(--fd)*.62),transparent calc(100% - var(--fd)*.22),transparent)}
#auth-gate .lv-rc-rio.rm .lv-rc-col{-webkit-mask-image:none;mask-image:none}
#auth-gate .lv-rc-trk{position:absolute;left:0;top:0;width:100%;will-change:transform;transform:translate3d(0,0,0);backface-visibility:hidden}
#auth-gate .lv-rc-trk::before{content:"";position:absolute;left:calc(12px * var(--k,1));top:0;bottom:0;width:0;border-left:1.5px dashed rgba(242,184,75,.5)}
#auth-gate .lv-rc-cp{position:relative}
#auth-gate .lv-rc-it{position:relative;zoom:var(--k,1);width:300px;padding:0 0 34px}
#auth-gate .lv-rc-lb{position:relative;display:flex;align-items:center;gap:.42em;margin:0 0 11px;white-space:nowrap;
  font:italic 500 23px/1.1 'Fraunces',Georgia,serif;letter-spacing:-.005em;color:#e9e1f6;text-shadow:0 1px 14px var(--fundo),0 0 4px var(--fundo);transition:color .8s ease}
#auth-gate .lv-rc-lb::before{content:"";width:17px;height:17px;flex:none;margin-left:3.5px;background:var(--acc);clip-path:polygon(50% 0,61% 39%,100% 50%,61% 61%,50% 100%,39% 61%,0 50%,39% 39%);filter:drop-shadow(0 0 4px var(--acc));transition:transform .8s cubic-bezier(.2,.8,.2,1)}
#auth-gate .lv-rc-it.on .lv-rc-lb{color:#ffe3a6}
#auth-gate .lv-rc-sem .lv-rc-c,#auth-gate .lv-rc-sem .lv-rc-lb,#auth-gate .lv-rc-sem .lv-rc-lb::before{transition:none!important}
#auth-gate .lv-rc-it.on .lv-rc-lb::before{transform:scale(1.4)}
/* cartões vivos (componentes do app na paleta do espaço) */
#auth-gate .lv-rc-c{position:relative;display:block;box-sizing:border-box;width:300px;margin:0;padding:14px 16px 15px;
  background:linear-gradient(180deg,#1e1739,#171230);border:1px solid rgba(242,184,75,.26);border-radius:20px;
  box-shadow:0 0 0 1px rgba(0,0,0,.2),0 24px 50px -22px rgba(0,0,0,.85),0 0 60px -26px rgba(138,108,255,.55);text-align:left;
  opacity:.86;transition:opacity .9s ease,border-color .9s ease,box-shadow .9s ease}
#auth-gate .lv-rc-it.on .lv-rc-c{opacity:1;border-color:rgba(242,184,75,.72);box-shadow:0 0 0 1px rgba(242,184,75,.25),0 0 46px -10px rgba(242,184,75,.45),0 28px 60px -22px rgba(0,0,0,.9)}
#auth-gate .lv-rc-c .g{font-family:Georgia,'Times New Roman',serif;font-weight:700;color:var(--ink)}
#auth-gate .lv-rc-c small{display:block;font-size:12px;font-weight:700;color:var(--ink-2)}
#auth-gate .lv-rc-c svg{display:block}
#auth-gate .lv-rc-c .lr{display:flex;align-items:center;gap:10px}
#auth-gate .lv-rc-c .lr > .gw{flex:1;min-width:0}
#auth-gate .lv-rc-c.sky{border-color:rgba(207,196,255,.3);color:#fff;
  background:radial-gradient(1px 1px at 12% 30%,#fff 50%,transparent),radial-gradient(1px 1px at 82% 22%,#fffa 50%,transparent),radial-gradient(1.2px 1.2px at 64% 58%,#fff9 50%,transparent),radial-gradient(1px 1px at 30% 78%,#fff8 50%,transparent),
  radial-gradient(120% 80% at 50% 0,#3b2a6b,#17112c 60%,#0d0a1a)}
#auth-gate .lv-rc-it.on .lv-rc-c.sky{border-color:rgba(207,196,255,.7)}
#auth-gate .c-eco .hd{display:flex;align-items:baseline;justify-content:space-between;gap:8px}
#auth-gate .c-eco .hd .g{font-size:15px;color:#fff}
#auth-gate .c-eco .tm{position:static!important}
/* capa desenhada (céu + planeta), tingida pelo tema */
#auth-gate .lv-rc .lcv{position:relative;flex:none;display:block;width:34px;aspect-ratio:2/3;overflow:hidden;border-radius:2px 5px 5px 2px;
  background:radial-gradient(1px 1px at 20% 24%,#fff 50%,transparent),radial-gradient(1px 1px at 76% 16%,#fffc 50%,transparent),radial-gradient(1px 1px at 64% 70%,#fff9 50%,transparent),radial-gradient(1px 1px at 30% 82%,#fff8 50%,transparent),
  linear-gradient(165deg,color-mix(in srgb,var(--acc) var(--m,30%),var(--noite)) 0%,var(--noite) 85%);box-shadow:0 3px 8px rgba(0,0,0,.28)}
#auth-gate .lv-rc .lcv::before{content:"";position:absolute;left:30%;top:15%;width:44%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 35% 30%,color-mix(in srgb,var(--acc) 45%,#fff),var(--acc) 75%)}
#auth-gate .lv-rc .lcv.p::after{content:"";position:absolute;left:12%;top:27%;width:76%;height:13%;border-radius:50%;border:1.5px solid color-mix(in srgb,var(--acc) 55%,#fff);border-top-color:transparent;transform:rotate(-14deg)}
#auth-gate .lv-rc .lcv.m::before{background:none;box-shadow:inset -.32em -.08em 0 0 color-mix(in srgb,var(--acc) 35%,#fff)}
#auth-gate .lv-rc .lcv.e::before{background:var(--noite);box-shadow:0 0 0 1.5px color-mix(in srgb,var(--acc) 40%,#fff),0 0 8px 2px color-mix(in srgb,var(--acc) 60%,transparent)}
#auth-gate .lv-rc .lcv em{position:absolute;left:8%;right:8%;bottom:8%;font:700 7.5px/1.1 Georgia,serif;font-style:normal;color:#fff;text-align:center}
/* contador */
#auth-gate .lv-rc [data-to]{font-variant-numeric:tabular-nums}
/* 1. Órbita */
#auth-gate .c-orb .ic{width:44px;height:44px;flex:none;display:grid;place-items:center;border-radius:14px;border:1px solid var(--line);background:color-mix(in srgb,var(--ink) 5%,var(--panel));color:var(--acc)}
#auth-gate .c-orb .ic svg{width:30px;height:30px}
#auth-gate .c-orb .g{font-size:22px;line-height:1.05}
#auth-gate .c-orb .wk,#auth-gate .c-orb .ocal{display:grid;grid-template-columns:repeat(7,1fr);gap:4px}
#auth-gate .c-orb .wk{margin:11px 0 4px;font-size:9px;font-weight:900;letter-spacing:.06em;color:var(--ink-2);text-align:center}
#auth-gate .c-orb .dd{display:grid;gap:6px;justify-items:center}
#auth-gate .c-orb .dd .cw{position:relative;display:block;width:100%;aspect-ratio:3/4;border-radius:6px;border:1.5px dashed color-mix(in srgb,var(--line) 90%,var(--ink-2));box-sizing:border-box}
#auth-gate .c-orb .dd .lcv{position:absolute;inset:-1.5px;width:auto;aspect-ratio:auto;border-radius:6px;box-shadow:none}
#auth-gate .c-orb .dd b{font-size:9px;line-height:1;font-weight:900;color:var(--ink-2);font-variant-numeric:tabular-nums}
#auth-gate .c-orb .dd.l .cw{border-color:transparent}
#auth-gate .c-orb .dd.l .lcv{animation:lvRcDia .55s cubic-bezier(.2,.85,.25,1.2) both;animation-delay:calc(.9s + var(--i) * .16s)}
#auth-gate .c-orb .dd.hj .cw{outline:2px solid var(--acc);outline-offset:1px}
#auth-gate .c-orb .dd.hj b{color:var(--acc)}
#auth-gate .c-orb .dd.ff{opacity:.6}
@keyframes lvRcDia{from{opacity:0;transform:scale(.4)}to{opacity:1;transform:none}}
/* 2. Meta do dia */
#auth-gate .c-met .ring{position:relative;width:104px;height:104px;flex:none;display:grid;place-items:center;text-align:center}
#auth-gate .c-met .ring svg{position:absolute;inset:0;width:100%;height:100%;transform:rotate(-90deg)}
#auth-gate .c-met .ring circle{fill:none;stroke-width:9;stroke-linecap:round}
#auth-gate .c-met .ring .bg{stroke:color-mix(in srgb,var(--line) 80%,transparent)}
#auth-gate .c-met .ring .fg{stroke:var(--acc);stroke-dasharray:100 100;stroke-dashoffset:100;animation:lvRcAnel 2.2s cubic-bezier(.3,.7,.3,1) .7s both}
@keyframes lvRcAnel{to{stroke-dashoffset:31.25}}
#auth-gate .c-met .ring .g{font-size:24px;line-height:1}
#auth-gate .c-met .ring .g span{color:var(--ink-2);font-size:15px}
#auth-gate .c-met .ring small{font-size:10px;margin-top:2px}
#auth-gate .c-met .due{display:grid;gap:3px;border-radius:12px;padding:9px 10px;background:color-mix(in srgb,var(--acc) 14%,transparent);font-size:12.5px;font-weight:800;color:var(--ink)}
#auth-gate .c-met .due b{color:var(--acc);font-weight:900;white-space:nowrap}
#auth-gate .c-met .due small{font-size:11.5px}
#auth-gate .c-met .fr{margin:10px 0 0;font-size:12.5px;font-weight:700;color:var(--ink-2)}
#auth-gate .c-met .fr b{color:var(--acc)}
/* 3. Sem spoiler */
#auth-gate .lv-rc .av{width:32px;height:32px;flex:none;display:grid;place-items:center;border-radius:50%;font-size:12px;font-weight:900;color:#fff;background:var(--cor,#c98a70);border:2px solid var(--panel)}
#auth-gate .c-spo .nm{font-size:13.5px;font-weight:800}
#auth-gate .c-spo .nm small{display:inline;font-size:12px}
#auth-gate .c-spo .pl{display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:99px;font-size:11px;font-weight:800;background:color-mix(in srgb,#8b6fd6 18%,transparent);color:var(--tx-le,#b9a8f0)}
#auth-gate .c-spo .bd{position:relative;margin-top:7px;border-radius:12px;overflow:hidden;min-height:76px}
#auth-gate .c-spo .tx{padding:8px 10px;font-size:13px;font-weight:600;line-height:1.45;color:var(--ink);animation:lvRcDesfoca 1.1s ease 5.3s both}
@keyframes lvRcDesfoca{from{filter:blur(6px)}to{filter:none}}
#auth-gate .c-spo .veu{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;gap:5px;border-radius:12px;
  background:repeating-linear-gradient(135deg,color-mix(in srgb,var(--acc) 9%,transparent) 0 9px,transparent 9px 18px);animation:lvRcAbre .9s ease 5.2s both}
@keyframes lvRcAbre{to{opacity:0;transform:scale(1.04)}}
#auth-gate .c-spo .veu span{display:inline-flex;align-items:center;gap:5px;padding:5px 12px;border-radius:99px;background:var(--acc);color:var(--on-acc,#fff);font-size:12px;font-weight:900}
#auth-gate .c-spo .veu span svg{width:14px;height:14px}
#auth-gate .c-spo .veu u{font-size:11.5px;font-weight:800;color:var(--ink);text-underline-offset:2px;animation:lvRcToque .6s ease 4.5s both}
@keyframes lvRcToque{50%{transform:scale(.93);color:var(--acc)}100%{color:var(--acc)}}
#auth-gate .c-spo .ft{display:flex;gap:14px;margin-top:9px;font-size:12px;font-weight:800;color:var(--ink-2)}
#auth-gate .c-spo .ft span{display:inline-flex;align-items:center;gap:4px}
#auth-gate .c-spo .ft svg{width:14px;height:14px}
/* 4. Leitura conjunta */
#auth-gate .c-jun .tr{position:relative;height:52px;margin:2px 14px 6px}
#auth-gate .c-jun .tr::before{content:"";position:absolute;left:-6px;right:-6px;top:16px;height:5px;border-radius:99px;background:color-mix(in srgb,var(--line) 80%,transparent)}
#auth-gate .c-jun .dt{position:absolute;top:2px;left:0;transform:translateX(-50%);display:grid;justify-items:center;gap:3px;animation:lvRcAnda 1.8s cubic-bezier(.3,.7,.3,1) both;animation-delay:var(--dl,.6s)}
#auth-gate .c-jun .dt .av{width:30px;height:30px;font-size:11px;box-shadow:0 1px 3px rgba(0,0,0,.25)}
#auth-gate .c-jun .dt em{font-style:normal;font-size:10px;font-weight:800;color:var(--ink-2)}
#auth-gate .c-jun .dt.eu .av{background:var(--acc);color:var(--on-acc,#fff)}
@keyframes lvRcAnda{from{left:0}to{left:var(--x)}}
#auth-gate .c-jun .cm{border:1px solid var(--line);border-radius:14px;padding:9px 10px;background:color-mix(in srgb,var(--ink) 3%,var(--panel))}
#auth-gate .c-jun .cm .av{width:24px;height:24px;font-size:10px;border:0}
#auth-gate .c-jun .cm .nm{font-size:12.5px;font-weight:800}
#auth-gate .c-jun .cm .nm span{font-weight:600;color:var(--ink-2)}
#auth-gate .c-jun .lk{display:flex;gap:7px;align-items:flex-start;margin-top:7px;padding:8px 9px;border-radius:11px;border:1.5px dashed var(--line);font-size:11.5px;font-weight:700;line-height:1.35;color:var(--ink-2);
  background:linear-gradient(100deg,transparent 30%,color-mix(in srgb,var(--acc) 12%,transparent) 50%,transparent 70%) 0 0/250% 100% no-repeat;animation:lvRcBrilha 3s ease-in-out 2.4s infinite}
#auth-gate .c-jun .lk svg{width:14px;height:14px;flex:none;margin-top:1px;color:var(--acc)}
@keyframes lvRcBrilha{from{background-position:100% 0}to{background-position:-60% 0}}
/* 5. Ressaca */
#auth-gate .c-res .lcv{width:30px}
#auth-gate .c-res .g{font-size:15px}
#auth-gate .c-res .rbar{display:flex;height:14px;margin:10px 0 6px;border-radius:99px;overflow:hidden;background:var(--line)}
#auth-gate .c-res .rbar i{display:block;width:0;animation:lvRcEnche 1.8s cubic-bezier(.3,.7,.3,1) both}
#auth-gate .c-res .rbar .cu{--w:20%;background:linear-gradient(90deg,#2f8a52,#5cc184);animation-delay:.8s}
#auth-gate .c-res .rbar .da{--w:80%;background:linear-gradient(90deg,#b0558f,#7b3fb3);animation-delay:1.5s}
@keyframes lvRcEnche{to{width:var(--w)}}
#auth-gate .c-res .lg{display:flex;justify-content:space-between;font-size:12px;font-weight:900}
#auth-gate .c-res .lg .cu{color:var(--tx-te,#5fb88a)}
#auth-gate .c-res .lg .da{color:color-mix(in srgb,#9a4fc2 82%,var(--ink))}
#auth-gate .c-res .mais{margin-top:7px;font-size:12px;font-weight:900;color:var(--acc)}
/* 6. Níveis */
#auth-gate .c-niv .lcv{width:30px}
#auth-gate .c-niv .g{font-size:15px}
#auth-gate .c-niv .ls{display:grid;gap:6px;margin-top:10px}
#auth-gate .c-niv .nr{display:grid;grid-template-columns:1fr auto;align-items:center;font-size:12.5px;font-weight:800}
#auth-gate .c-niv .dots{display:flex;gap:5px}
#auth-gate .c-niv .dots i{width:10px;height:10px;border-radius:50%;background:var(--line)}
#auth-gate .c-niv .dots i.on{animation:lvRcAcende .45s cubic-bezier(.2,.85,.25,1.4) both;animation-delay:calc(.8s + var(--r) * .38s + var(--d) * .14s)}
@keyframes lvRcAcende{0%{background:var(--line);transform:scale(1)}60%{transform:scale(1.45)}100%{background:var(--acc);transform:scale(1)}}
/* 7. Empréstimos */
#auth-gate .c-emp .ic{width:40px;height:40px;flex:none;display:grid;place-items:center;border-radius:13px;background:color-mix(in srgb,var(--acc) 14%,var(--panel));color:var(--acc)}
#auth-gate .c-emp .ic svg{width:22px;height:22px}
#auth-gate .c-emp .g{font-size:19px;line-height:1.1}
#auth-gate .lv-rc .tr2{display:grid}
#auth-gate .lv-rc .tr2 > *{grid-area:1/1}
#auth-gate .lv-rc .tr2 > :first-child{animation:lvRcSome .5s ease 4.4s both}
#auth-gate .lv-rc .tr2 > :last-child{animation:lvRcVem .5s ease 4.6s both}
@keyframes lvRcSome{to{opacity:0;transform:translateY(-6px)}}
@keyframes lvRcVem{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
#auth-gate .c-emp .ls{display:grid;gap:7px;margin-top:11px}
#auth-gate .c-emp .it{display:flex;align-items:center;gap:9px;padding:7px 8px;border-radius:14px;border:1.5px solid var(--line);background:color-mix(in srgb,var(--ink) 3%,var(--panel))}
#auth-gate .c-emp .it .lcv{width:24px}
#auth-gate .c-emp .it b{display:block;font-size:12.5px;font-weight:800}
#auth-gate .c-emp .it small{font-size:11px}
#auth-gate .c-emp .ch{flex:none;display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:99px;font-size:10.5px;font-weight:900;background:color-mix(in srgb,var(--acc) 13%,var(--panel));color:var(--acc)}
#auth-gate .c-emp .ch.vt{background:color-mix(in srgb,#2e8b57 18%,var(--panel));color:var(--tx-te,#5fb88a)}
#auth-gate .c-emp .ch svg{width:11px;height:11px}
#auth-gate .c-emp .ch.bt{background:var(--panel);border:1.5px solid var(--acc);padding:2px 9px;animation:lvRcAperta .7s ease 3.5s both}
@keyframes lvRcAperta{45%{transform:scale(.88);background:var(--acc);color:var(--on-acc,#fff)}100%{background:var(--acc);color:var(--on-acc,#fff)}}
#auth-gate .c-emp .it.volta{animation:lvRcVolta .9s ease 4.4s both}
@keyframes lvRcVolta{40%{border-color:color-mix(in srgb,#2e8b57 60%,var(--line));transform:scale(1.03)}100%{border-color:color-mix(in srgb,#2e8b57 45%,var(--line))}}
@keyframes lvRcTw{0%,100%{opacity:1}50%{opacity:.25}}
/* 8. Ecos (céu da sessão, igual em todos os temas, como no app) */
#auth-gate .lv-rc-c.sky{border-color:rgba(207,196,255,.18);color:#fff;
  background:radial-gradient(1px 1px at 12% 30%,#fff 50%,transparent),radial-gradient(1px 1px at 82% 22%,#fffa 50%,transparent),radial-gradient(1.2px 1.2px at 64% 58%,#fff9 50%,transparent),radial-gradient(1px 1px at 30% 78%,#fff8 50%,transparent),
  radial-gradient(120% 80% at 50% 0,#3b2a6b,#17112c 60%,#0d0a1a)}
#auth-gate .c-eco .rot{color:#cfc4ff}
#auth-gate .c-eco .tm{position:absolute;right:16px;top:11px;font:700 18px/1 Georgia,serif;color:#fff}
#auth-gate .c-eco .tm small{display:block;margin-top:2px;font:800 9.5px 'Nunito',sans-serif;color:#a99cc4;text-align:right}
#auth-gate .c-eco .pista{position:relative;height:40px;margin:20px 6px 0}
#auth-gate .c-eco .pista::before{content:"";position:absolute;left:0;right:0;top:19px;height:3px;border-radius:3px;background:rgba(255,255,255,.14)}
#auth-gate .c-eco .pista .feito{position:absolute;left:0;top:19px;height:3px;border-radius:3px;background:#e0ad3a;width:18%;animation:lvRcPista 2.4s cubic-bezier(.4,0,.3,1) .7s both}
@keyframes lvRcPista{to{width:52%}}
#auth-gate .c-eco .lua{position:absolute;top:13px;left:18%;width:15px;height:15px;margin-left:-7.5px;border-radius:50%;background:#e0ad3a;border:3px solid #1d1636;box-shadow:0 0 0 1.5px #e0ad3a,0 0 10px rgba(224,173,58,.7);animation:lvRcLua 2.4s cubic-bezier(.4,0,.3,1) .7s both}
@keyframes lvRcLua{to{left:52%}}
#auth-gate .c-eco .ec{position:absolute;top:15px;width:11px;height:11px;margin-left:-5.5px;border-radius:50%;background:var(--c);box-shadow:0 0 10px 2px color-mix(in srgb,var(--c) 70%,transparent);animation:lvRcTw 2.6s ease-in-out infinite}
#auth-gate .c-eco .ec.um{animation:lvRcTw 2.6s ease-in-out infinite,lvRcPega .6s ease 3.1s both}
@keyframes lvRcPega{to{transform:scale(1.6);opacity:0}}
#auth-gate .c-eco .pg{position:absolute;top:28px;font-size:9.5px;font-weight:800;color:#a99cc4;transform:translateX(-50%)}
#auth-gate .c-eco .ecob{display:flex;gap:9px;align-items:center;margin-top:10px;padding:9px 11px;border-radius:16px;background:rgba(40,30,72,.94);font-size:12px;line-height:1.35;box-shadow:0 0 24px rgba(207,196,255,.25);
  animation:lvRcSobe .9s cubic-bezier(.2,.85,.25,1) 3.2s both}
@keyframes lvRcSobe{from{opacity:0;transform:translateY(22px) scale(.9)}to{opacity:1;transform:none}}
#auth-gate .c-eco .ecob .av{width:28px;height:28px;border:0;background:#e0ad3a;color:#1d1636}
#auth-gate .c-eco .ecob b{font-weight:800}
#auth-gate .c-eco .cor{display:flex;align-items:center;gap:3px;flex:none;font-size:13px;font-weight:900;color:#f0708f}
#auth-gate .c-eco .cor svg{width:15px;height:15px;fill:#f0708f;animation:lvRcCoracao .7s ease 5s both}
@keyframes lvRcCoracao{40%{transform:scale(1.5)}100%{transform:none}}
#auth-gate .c-eco .ft{margin-top:9px;font-size:11.5px;font-weight:800;color:#a99cc4}
/* 9. Retrospectiva (stories com céu próprio) */
#auth-gate .c-ret{height:226px;overflow:hidden;padding-top:14px}
#auth-gate .c-ret .bars{display:flex;gap:4px;margin-bottom:9px}
#auth-gate .c-ret .bars i{position:relative;flex:1;height:3px;border-radius:3px;background:#ffffff40;overflow:hidden}
#auth-gate .c-ret .bars i::after{content:"";position:absolute;inset:0;background:#fff;transform-origin:0 50%;transform:scaleX(0);animation:lvRcBarra 9.6s linear infinite;animation-delay:calc(var(--i) * 2.4s)}
@keyframes lvRcBarra{0%{transform:scaleX(0)}25%{transform:scaleX(1)}25.01%,100%{transform:scaleX(1)}}
#auth-gate .c-ret .rot{color:#f2c66b}
#auth-gate .c-ret .sl{position:absolute;left:16px;right:16px;top:30px;bottom:14px;display:grid;align-content:center;opacity:0;animation:lvRcSlide 9.6s ease infinite;animation-delay:calc(var(--i) * 2.4s)}
@keyframes lvRcSlide{0%{opacity:0;transform:translateX(14px)}4%,22%{opacity:1;transform:none}26%,100%{opacity:0;transform:translateX(-14px)}}
#auth-gate .c-ret .ano{font:700 66px/1 'Fraunces',Georgia,serif;color:#f2c66b;text-shadow:0 0 28px rgba(242,198,107,.45)}
#auth-gate .c-ret .sup{font-size:9.5px;font-weight:900;letter-spacing:.22em;color:#f2c66b;margin-bottom:6px}
#auth-gate .c-ret .nums{display:grid;grid-template-columns:repeat(3,auto);justify-content:space-between;gap:6px;margin-top:4px}
#auth-gate .c-ret .nums span{display:grid;gap:5px}
#auth-gate .c-ret .nums b{font:700 34px/1 'Fraunces',Georgia,serif;color:#f2c66b;text-shadow:0 0 22px rgba(242,198,107,.35)}
#auth-gate .c-ret .nums small{display:block;font:900 10px/1 'Nunito',sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#fff}
#auth-gate .c-ret .nl{margin-top:16px;font:700 15px/1.3 'Cinzel',Georgia,serif;color:#fff}
#auth-gate .c-ret .cz{font:700 25px/1.12 'Cinzel',Georgia,serif;color:#fff}
#auth-gate .c-ret .fan{display:flex;justify-content:center;padding-top:6px}
#auth-gate .c-ret .fan .lcv{width:54px;margin:0 -7px;border:1px solid rgba(242,198,107,.4);box-shadow:0 6px 14px rgba(0,0,0,.45)}
#auth-gate .c-ret .fan .lcv:nth-child(1){transform:rotate(-12deg) translateY(8px)}#auth-gate .c-ret .fan .lcv:nth-child(2){transform:rotate(-4deg)}
#auth-gate .c-ret .fan .lcv:nth-child(3){transform:rotate(4deg)}#auth-gate .c-ret .fan .lcv:nth-child(4){transform:rotate(12deg) translateY(8px)}
#auth-gate .c-ret .sh{margin-top:12px;text-align:center;font-size:12px;font-weight:800;color:#fff}
/* 10. Debate semanal */
#auth-gate .c-deb .q{margin:0;font:700 17px/1.25 Georgia,'Times New Roman',serif;color:var(--ink)}
#auth-gate .c-deb .mt{margin:4px 0 8px}
#auth-gate .c-deb .par{display:flex;align-items:center;justify-content:space-between;margin-top:9px;padding:6px 7px 6px 13px;border-radius:99px;border:1.5px solid var(--line);background:color-mix(in srgb,var(--ink) 5%,var(--panel));font-size:12px;font-weight:700;color:var(--ink-2)}
#auth-gate .c-deb .par i{display:grid;place-items:center;width:22px;height:22px;border-radius:50%;background:var(--acc);color:var(--on-acc,#fff)}
#auth-gate .c-deb .par svg{width:12px;height:12px}
#auth-gate .c-deb .op{display:grid;grid-template-columns:24px 1fr auto;gap:4px 9px;align-items:center;padding:6px 7px;border-radius:13px;border:1.5px solid transparent}
#auth-gate .c-deb .op + .op{margin-top:3px}
#auth-gate .c-deb .op .lcv{width:24px;grid-row:span 2}
#auth-gate .c-deb .op b{font-size:12.5px;font-weight:800}
#auth-gate .c-deb .op .pc{font-size:12px;font-weight:900;color:var(--ink-2)}
#auth-gate .c-deb .op .rbar{grid-column:2/4;height:6px;border-radius:9px;background:color-mix(in srgb,var(--ink) 8%,var(--panel));overflow:hidden}
#auth-gate .c-deb .op .rbar i{display:block;height:100%;width:0;border-radius:9px;background:linear-gradient(90deg,color-mix(in srgb,var(--acc) 62%,#ffd6a3),var(--acc));animation:lvRcEnche 1.7s cubic-bezier(.3,.7,.3,1) both;animation-delay:var(--dl)}
#auth-gate .c-deb .op.voto{animation:lvRcVoto .6s ease 3.3s both}
@keyframes lvRcVoto{to{border-color:var(--acc);background:color-mix(in srgb,var(--acc) 9%,var(--panel))}}
#auth-gate .c-deb .op .sv{grid-column:2/4;display:none}
#auth-gate .c-deb .eu{display:inline-flex;align-items:center;gap:4px;margin-left:6px;padding:1px 7px;border-radius:99px;background:var(--acc);color:var(--on-acc,#fff);font-size:9.5px;font-weight:900;vertical-align:1px;animation:lvRcVem .4s ease 3.5s both}
@media (prefers-reduced-motion:reduce){#auth-gate .lv-rc-mcol,#auth-gate .lv-rc-ceu .tw{animation:none!important}#auth-gate .lv-rc-c{opacity:1}}

/* ---------- formulário: cartão de vidro sobre o céu ---------- */
#auth-gate > .box{position:relative;z-index:1;align-self:center;justify-self:center;box-sizing:border-box;width:min(420px,100% - 4rem)!important;max-width:420px!important;margin:2.5rem auto!important;
  padding:2rem 2rem 1.5rem!important;border-radius:20px!important;border:1px solid rgba(225,215,255,.16)!important;
  background:linear-gradient(160deg,rgba(44,34,86,.62),rgba(20,15,42,.72))!important;-webkit-backdrop-filter:blur(18px) saturate(1.25);backdrop-filter:blur(18px) saturate(1.25);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 30px 80px -30px rgba(0,0,0,.85),0 0 90px -40px rgba(138,108,255,.6)!important;
  font-family:'Nunito',system-ui,sans-serif;color:var(--ink)}
#auth-gate .gate-brand{display:none!important}
#auth-gate .box .form{display:grid;gap:.85rem}
#auth-gate .box .form > *{margin-top:0!important;margin-bottom:0!important}
#auth-gate .box h3{font:600 2rem/1.12 'Fraunces',Georgia,serif!important;letter-spacing:-.015em;margin:0!important;color:var(--ink)!important}
#auth-gate .box .form > p.hint:not(.lv-msg):not(.lv-rc-sub){display:none!important}
#auth-gate .box .form > p.lv-rc-sub{display:block;margin:-.45rem 0 .35rem!important;font-size:.98rem;font-weight:600;line-height:1.5;color:var(--ink-2)!important}
#auth-gate .lv-rc-sub span + span,#auth-gate .form:has(> label:not(.hidden) input[name=name]) .lv-rc-sub span:first-child{display:none}
#auth-gate .form:has(> label:not(.hidden) input[name=name]) .lv-rc-sub span + span{display:inline}
#auth-gate .form:has(> button.hidden) .lv-rc-sub{display:none!important}
#auth-gate .box .form > label:not(.lv-rem){display:grid;gap:.35rem;font-size:.8rem;font-weight:800;color:var(--ink-2)!important}
#auth-gate .box .form > label.hidden{display:none!important}
#auth-gate .box input:not([type=checkbox]){box-sizing:border-box;width:100%;min-height:3rem!important;padding:.7rem .8rem;border:1.5px solid rgba(207,196,255,.24)!important;border-radius:14px!important;
  background:rgba(12,9,28,.5)!important;color:var(--ink)!important;caret-color:var(--acc);font:600 .98rem 'Nunito',system-ui,sans-serif!important;box-shadow:none!important;transition:border-color .15s,box-shadow .15s}
#auth-gate .box input::placeholder{color:rgba(185,174,211,.48)!important}
#auth-gate .box input[name=handle]{padding-left:1.7rem!important}
#auth-gate .box input:not([type=checkbox]):hover{border-color:rgba(207,196,255,.42)!important}
#auth-gate .box input:not([type=checkbox]):focus{border-color:var(--acc)!important;box-shadow:0 0 0 3px rgba(242,184,75,.22)!important;outline:none!important}
#auth-gate .box input:-webkit-autofill{-webkit-text-fill-color:var(--ink);-webkit-box-shadow:0 0 0 40px #1a1433 inset!important}
#auth-gate .box .form small.hint,#auth-gate .box .form small{font-size:.76rem;font-weight:600!important;color:var(--ink-2)!important}
#auth-gate .box .form label > span,#auth-gate .box .form label b{color:inherit}
#auth-gate .box .lv-eye{background:transparent!important;border:0!important;box-shadow:none!important;color:var(--ink-2)!important;min-height:0!important}
#auth-gate .box .lv-eye:hover{background:rgba(255,255,255,.07)!important;color:var(--ink)!important}
#auth-gate .box .form > label.lv-rem{display:flex;align-items:center;gap:.55rem;font-size:.88rem;font-weight:800;color:var(--ink)!important}
#auth-gate .box input[type=checkbox]{-webkit-appearance:none!important;appearance:none!important;box-sizing:border-box;width:22px!important;height:22px!important;margin:0!important;flex:none;border-radius:7px!important;border:1.5px solid rgba(207,196,255,.42)!important;background:rgba(12,9,28,.5)!important;cursor:pointer;transition:background-color .15s,border-color .15s}
#auth-gate .box input[type=checkbox]:checked{border-color:var(--acc)!important;background:var(--acc) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%231d140b' stroke-width='3.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m5 12.5 4.5 4.5L19 7.5'/%3E%3C/svg%3E") center/15px no-repeat!important}
#auth-gate .box :is(input[type=checkbox],button,a):focus-visible{outline:2px solid var(--acc)!important;outline-offset:2px}
#auth-gate .box .form > p.hint.lv-msg{min-height:1.2em;margin:-.35rem 0 -.2rem!important;font-size:.85rem}
#auth-gate .box .form > p.hint.lv-msg:empty{min-height:0;margin:-.5rem 0 0!important}
#auth-gate .box .form > button.primary{min-height:3.1rem;border:0!important;border-radius:16px!important;background:linear-gradient(135deg,#f7cf78,#f2b84b 48%,#e9a35c)!important;
  color:#1d140b!important;font:900 1rem 'Nunito',system-ui,sans-serif!important;box-shadow:0 10px 26px -6px rgba(242,184,75,.45)!important;cursor:pointer;transition:filter .15s,transform .15s}
#auth-gate .box .form > button.primary:hover{filter:brightness(1.06);transform:translateY(-1px)}
#auth-gate .box .form > button:not(.primary):not(.lv-notme):not(.lv-eye){min-height:3rem;border:1.5px solid rgba(207,196,255,.3)!important;border-radius:16px!important;background:rgba(255,255,255,.04)!important;
  color:var(--ink)!important;font:800 .95rem 'Nunito',system-ui,sans-serif!important;box-shadow:none!important;cursor:pointer;transition:border-color .15s,background .15s}
#auth-gate .box .form > button:not(.primary):not(.lv-notme):not(.lv-eye):hover{border-color:rgba(242,184,75,.6)!important;background:rgba(255,255,255,.07)!important}
#auth-gate .box .form > button.hidden{display:none!important}
#auth-gate .box .form > button.lv-notme{width:auto!important;justify-self:start;min-height:0!important;padding:.2rem 0!important;background:none!important;border:0!important;box-shadow:none!important;color:var(--acc)!important;font-size:.88rem;font-weight:800;text-decoration:underline;text-underline-offset:3px}
#auth-gate .box > .lv-rc-nota{display:flex;align-items:flex-start;gap:.6rem;margin:1.1rem 0 0;padding:.7rem .85rem;border-radius:14px;border:1px solid rgba(207,196,255,.16);background:rgba(255,255,255,.04);font-size:.84rem;line-height:1.45;color:var(--ink-2)}
#auth-gate .box > .lv-rc-nota b{color:var(--ink);font-weight:900}
#auth-gate .box > .lv-rc-nota svg{width:18px;height:18px;flex:none;margin-top:.1rem;fill:none;stroke:var(--acc);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
#auth-gate .box:has(> .form > label:not(.hidden) input[name=name]) > .lv-rc-nota,#auth-gate .box:has(> .form > button.hidden) > .lv-rc-nota{display:none}
#auth-gate .box > .lv-rc-legal{display:block;margin:1.1rem 0 0;padding-top:.95rem;border-top:1px solid rgba(207,196,255,.14);text-align:center;font-size:.84rem}
#auth-gate .box > .lv-rc-legal a{color:var(--acc);text-decoration:underline;text-underline-offset:3px;font-weight:800;border-radius:4px}
#auth-gate .box > .lv-rc-legal a:hover{filter:brightness(1.12)}
#auth-gate .box:has(> .form > label:not(.hidden) input[name=name]){margin:1.5rem auto!important;padding-top:1.6rem!important}
}`;

  // versões anteriores saem: estilo removido, observadores e relógios desligados, enfeites escondidos
  ['lv-cs-css', 'lv-fx-css', 'lv-ceu-css', 'lv-gal-css', 'lv-pc-css', 'lv-dst-css', 'lv-cst-css', 'lv-hf-css'].forEach((id) => document.getElementById(id)?.remove());
  ['__lvFxObs', '__lvCeuObs', '__lvCsObs'].forEach((k) => { try { if (window[k] && window[k].disconnect) window[k].disconnect(); window[k] = null; } catch {} });
  if (window.__lvHfInt) { clearInterval(window.__lvHfInt); window.__lvHfInt = null; }
  try { if (window.__lvCs) clearTimeout(window.__lvCs.t); } catch {}

  // estrelas: uma camada fixa para a tela inteira (imagem embutida) e outra que cintila no lado visual
  let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  { let pts = ''; for (let i = 0; i < 160; i++) { const x = (rnd() * 1600).toFixed(0), y = (rnd() * 1000).toFixed(0), r = (rnd() < .88 ? .5 + rnd() * .6 : 1.1 + rnd() * .6).toFixed(2), o = (.12 + rnd() * .45).toFixed(2); pts += `<circle cx='${x}' cy='${y}' r='${r}' fill='%23f6efe2' fill-opacity='${o}'/>`; }
    CSS = CSS.replace('var(--rc-estrelas)', `url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1600 1000' preserveAspectRatio='xMidYMid slice'>${pts}</svg>")`); }
  { let st = document.getElementById('lv-rc-css'); if (!st) { st = document.createElement('style'); st.id = 'lv-rc-css'; document.head.append(st); } st.textContent = CSS; }
  let estrelas = ''; for (let i = 0; i < 70; i++) { const x = (rnd() * 1000).toFixed(1), y = (rnd() * 1000).toFixed(1), r = (rnd() < .8 ? .6 + rnd() * .7 : 1.4 + rnd() * .8).toFixed(2), o = (.25 + rnd() * .6).toFixed(2); estrelas += `<circle class="${rnd() < .3 ? 'tw' : ''}" cx="${x}" cy="${y}" r="${r}" opacity="${o}"/>`; }
  const CEU = `<svg class="lv-rc-ceu" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${estrelas}</svg>`;

  // galáxia de capas desenhadas ao fundo (rodada 3)
  const CEUS = [['#2b3a86', '#22185a', '#2a1036'], ['#4a2a86', '#2a1550', '#1c0c2a'], ['#1d2c6b', '#14183f', '#2b1440'], ['#5a2a6a', '#3a1a46', '#1a0c22'],
    ['#163e57', '#10243f', '#1a1236'], ['#3a3a7a', '#2a2a5a', '#1a1630'], ['#3a1f5e', '#5a2048', '#1a0c22'], ['#25476b', '#3b2a6b', '#160f2c']];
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
  let nc = 0; const ORDM = [0, 1, 2, 4, 3, 0, 5, 1, 2, 0, 4, 5];
  const capa = () => { const i = nc++; const [a, b, c] = CEUS[(i * 3) % CEUS.length];
    return `<div class="cv${i % 7 === 3 ? ' ac' : ''}" style="--a:${a};--b:${b};--c:${c};--tw:${44 + rnd() * 30 | 0}%">${motivo(ORDM[i % ORDM.length])}<b></b></div>`; };
  const MURAL = '<div class="lv-rc-palco" aria-hidden="true"><div class="lv-rc-mural">' + Array.from({ length: 12 }, () => {
    const seq = Array.from({ length: 7 }, capa).join(''); return `<div class="lv-rc-mcol">${seq}${seq}</div>`; }).join('') + '</div></div>';

  // ícones (traço do app)
  const I = {
    planeta: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="16" cy="16" r="7" fill="currentColor" fill-opacity=".25"/><ellipse cx="16" cy="16" rx="14" ry="5" transform="rotate(-20 16 16)"/></svg>',
    olho: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>',
    cad: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    cor: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg>',
    corCheio: '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg>',
    resp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4Z"/></svg>',
    troca: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h14l-3.5-3.5M20 16H6l3.5 3.5"/></svg>',
    ok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    envia: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h13M13 6l6 6-6 6"/></svg>',
    livro: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6c3-1.2 6-1.2 9 .6 3-1.8 6-1.8 9-.6v12c-3-1.2-6-1.2-9 .6-3-1.8-6-1.8-9-.6Z"/><path d="M12 6.6v12"/></svg>',
  };
  const cv = (t, m, tit) => `<span class="lcv ${t}" style="--m:${m}%">${tit ? `<em>${tit}</em>` : ''}</span>`;
  const n = (to, d, from = 0, t = 1300, suf = '') => `<span data-to="${to}" data-from="${from}" data-d="${d}" data-t="${t}" data-s="${suf}">${to}${suf}</span>`;

  // 1. Órbita: dias 15 a 28 acendem um a um; hoje (28) com contorno; 29 ainda vazio
  const DIAS = Array.from({ length: 14 }, (_, i) => { const d = 16 + i; const lido = d <= 28;
    return `<span class="dd${lido ? ' l' : ' ff'}${d === 28 ? ' hj' : ''}" style="--i:${i}"><span class="cw">${lido ? cv(i % 3 === 1 ? 'e' : 'p', 22 + (i % 4) * 7) : ''}</span><b>${d}</b></span>`; }).join('');
  const C = [
    ['orb', 'Órbita', `<div class="lr"><span class="ic">${I.planeta}</span><div class="gw"><span class="g">${n(25, 3200, 24, 400, ' dias')}</span><small>em órbita · sem parar desde 04/11</small></div></div>
      <div class="wk"><span>SEG</span><span>TER</span><span>QUA</span><span>QUI</span><span>SEX</span><span>SÁB</span><span>DOM</span></div><div class="ocal">${DIAS}</div>`],
    ['met', 'Meta do dia', `<div class="lr"><span class="ring"><svg viewBox="0 0 100 100"><circle class="bg" cx="50" cy="50" r="42"/><circle class="fg" cx="50" cy="50" r="42" pathLength="100"/></svg>
      <span><span class="g">${n(11, 700, 0, 2200)}<span>/16</span></span><small>páginas hoje</small></span></span>
      <div class="gw"><div class="due"><span>Hoje, leia até a <b>pág. 173</b></span><small>faltam 5 pág. · prazo sex</small></div>
      <p class="fr"><span class="g" style="font-size:14px">Dom Casmurro</span><br>no ritmo para terminar até sexta</p></div></div>`],
    ['spo', 'Sem spoiler', `<div class="lr"><span class="av" style="--cor:#c98a70">R</span><div class="gw nm">Rui <small>@rui · 1 h</small></div></div>
      <div class="lr" style="align-items:flex-start;margin-top:9px">${cv('e', 30, 'Dom Casmurro').replace('style="--m:30%"', 'style="--m:30%;width:52px"')}<div class="gw"><span class="pl">${I.livro.replace('<svg', '<svg width="12" height="12"')}Lendo · 82%</span>
      <div class="bd"><div class="tx">O último capítulo muda tudo o que eu pensava do narrador. Precisei fechar o livro.</div><div class="veu"><span>${I.olho}Cuidado, spoiler</span><u>Eu quero ver mesmo assim</u></div></div></div></div>
      <div class="ft"><span>${I.cor}12</span><span>${I.resp}Responder · 4</span></div>`],
    ['jun', 'Leitura conjunta', `<div class="tr"><span class="dt" style="--x:40%;--dl:.6s"><span class="av" style="--cor:#b39a5a">L</span><em>Lia</em></span>
      <span class="dt eu" style="--x:62%;--dl:.8s"><span class="av">V</span><em>Você</em></span><span class="dt" style="--x:86%;--dl:1s"><span class="av" style="--cor:#c98a70">R</span><em>Rui</em></span></div>
      <div class="cm"><div class="lr"><span class="av" style="--cor:#c98a70">R</span><div class="gw nm">Rui <span>· pág. 212</span></div><small>2 h</small></div>
      <div class="lk">${I.cad}<span>Escrito na pág. 212, depois de onde você está · toque para ver</span></div></div>`],
    ['res', 'Ressaca literária', `<div class="lr">${cv('m', 34)}<div class="gw"><span class="g">A Hora da Estrela</span><small>${n(46, 800, 0, 2200)} votos</small></div></div>
      <div class="rbar"><i class="cu"></i><i class="da"></i></div><div class="lg"><span class="cu">Cura ressaca · ${n(9, 800, 0, 1800)}</span><span class="da">Dá ressaca · ${n(37, 1500, 0, 1800)}</span></div>
      <div class="mais">Mais livros que dão ressaca ›</div>`],
    ['niv', 'Níveis do enredo', `<div class="lr">${cv('e', 26)}<div class="gw"><span class="g">Dom Casmurro</span><small>quem avaliou · 41 votos</small></div></div>
      <div class="ls">${[['Drama', 4], ['Tensão', 3], ['Me fez chorar', 5], ['Mistério', 4], ['Romance', 2]].map(([t, v], r) =>
        `<div class="nr"><span>${t}</span><span class="dots">${[0, 1, 2, 3, 4].map((d) => `<i${d < v ? ` class="on" style="--r:${r};--d:${d}"` : ''}></i>`).join('')}</span></div>`).join('')}</div>`],
    ['emp', 'Empréstimos', `<div class="lr"><span class="ic">${I.troca}</span><div class="gw"><span class="g tr2"><span>3 emprestados</span><span>2 emprestados</span></span>
      <small class="tr2"><span>um volta em 01/12</span><span>um volta em 15/12</span></small></div></div>
      <div class="ls"><div class="it volta">${cv('p', 34)}<div class="gw"><b>O Cortiço</b><small class="tr2"><span>com Rui · volta 01/12</span><span>devolvido hoje</span></small></div>
        <span class="tr2"><span class="ch bt">Devolveram</span><span class="ch vt">${I.ok}Voltou</span></span></div>
      <div class="it">${cv('m', 24)}<div class="gw"><b>Dom Casmurro</b><small>com Lia · volta 15/12</small></div><span class="ch">Emprestado</span></div>
      <div class="it">${cv('e', 40)}<div class="gw"><b>Iracema</b><small>com Nina · volta 20/12</small></div><span class="ch">Emprestado</span></div></div>`],
    ['eco', 'Ecos da sessão', `<div class="hd"><span class="g">Dom Casmurro</span><span class="tm">24:56<small>de 25 min</small></span></div>
      <div class="pista"><i class="feito"></i><i class="ec um" style="left:52%;--c:#e0ad3a"></i><i class="ec" style="left:72%;--c:#cfc4ff"></i><i class="ec" style="left:88%;--c:#cfc4ff"></i>
      <span class="lua"></span><span class="pg" style="left:18%">pág. 148</span><span class="pg" style="left:88%">173</span></div>
      <div class="ecob"><span class="av">L</span><span class="gw"><b>Lia, pág. 150</b><br>“Essa frase da avó me pegou de jeito.”</span><span class="cor">${I.corCheio}${n(8, 5000, 7, 300)}</span></div>
      <div class="ft">4 ecos à sua frente, 1 de amizade</div>`],
    ['ret', 'Retrospectiva', `<div class="bars">${[0, 1, 2, 3].map((i) => `<i style="--i:${i}"></i>`).join('')}</div>
      <div class="sl s0" style="--i:0"><div class="sup">RETROSPECTIVA LIVROVERSO</div><div class="ano">2026</div></div>
      <div class="sl" style="--i:1"><div class="sup">SEU ANO EM NÚMEROS</div><div class="nums"><span><b>14</b><small>livros</small></span><span><b>11</b><small>meses</small></span><span><b>4.212</b><small>páginas</small></span></div><div class="nl">Um livro a cada 24 dias.</div></div>
      <div class="sl" style="--i:2"><div class="cz">Alex, esse foi<br>o seu ano</div></div>
      <div class="sl" style="--i:3"><div class="fan">${cv('p', 40, 'Iracema')}${cv('m', 28, 'O Cortiço')}${cv('e', 48, 'Dom Casmurro')}${cv('p', 22, 'A Hora da Estrela')}</div><div class="sh">Compartilhar</div></div>`],
    ['deb', 'Debate semanal', `<p class="q">Qual livro te fez chorar em lugar público?</p><small class="mt">termina amanhã · 24 respostas</small>
      ${[['A Hora da Estrela', 46, 'p', 30, '.7s', ' voto'], ['Dom Casmurro', 31, 'm', 22, '.95s', ''], ['O Cortiço', 23, 'e', 40, '1.2s', '']].map(([t, p, k, m, dl, v]) =>
        `<div class="op${v}">${cv(k, m)}<b>${t}${v ? '<span class="eu">Seu voto</span>' : ''}</b><span class="pc">${n(p, parseFloat(dl) * 1000, 0, 1700, '%')}</span><span class="rbar"><i style="--w:${p}%;--dl:${dl}"></i></span></div>`).join('')}
      <div class="par"><span>Participar do debate…</span><i>${I.envia}</i></div>`],
  ];
  const HTML = Object.fromEntries(C.map(([id, , html]) => [id, html]));
  const ROT = { orb: 'Sua órbita', met: 'Meta diária', spo: 'Sem spoiler', jun: 'Leitura conjunta', res: 'Ressaca literária', niv: 'Níveis do enredo', emp: 'Empréstimos', eco: 'Ecos da sessão', ret: 'Retrospectiva', deb: 'Debate semanal' };
  // os 10 diferenciais repartidos nas colunas (a vizinha anda no sentido contrário); a 1a coluna fica entre o logo e a manchete, então leva os cartões baixos
  const COLS = { 3: [['met', 'res', 'niv', 'emp'], ['orb', 'jun', 'spo'], ['deb', 'eco', 'ret']], 2: [['met', 'res', 'spo', 'niv', 'emp'], ['orb', 'deb', 'eco', 'jun', 'ret']] };
  // instante (s) da animação de cada cartão em que ele espera, fora do meio: já com conteúdo, nunca vazio (a Retrospectiva espera nos números do ano)
  const T0 = { orb: 1.9, met: 1.75, spo: 2.2, jun: 1.5, res: 2.1, niv: 2.0, emp: 2.2, eco: 2.0, ret: 3.45, deb: 1.55 };
  const item = (id) => `<div class="lv-rc-it" data-id="${id}"><p class="lv-rc-lb">${ROT[id]}</p><figure class="lv-rc-c c-${id}${id === 'eco' || id === 'ret' ? ' sky' : ''}">${HTML[id]}</figure></div>`;

  // ---------- movimento ----------
  const S = window.__lvRc || (window.__lvRc = { raf: 0 });
  const reduz = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { return false; } };
  const largo = () => { try { return matchMedia('(min-width:1100px)').matches; } catch { return true; } };
  const anims = (card) => { try { return card.getAnimations({ subtree: true }); } catch { return []; } };
  const valor = (el, ms) => { const to = +el.dataset.to, from = +el.dataset.from, d = +el.dataset.d, t = +el.dataset.t || 1;
    const p = Math.min(1, Math.max(0, (ms - d) / t)); return Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3))) + (el.dataset.s || ''); };
  // espera: animação parada no instante T0 do cartão (conteúdo parcial, nunca vazio); números no valor desse instante
  const espera = (it) => { const card = it.querySelector('.lv-rc-c'), ms = (T0[it.dataset.id] || 1.9) * 1000; it.__t0 = 0; it.__pronto = true;
    anims(card).forEach((a) => { try { a.pause(); a.currentTime = ms; } catch {} });
    card.querySelectorAll('[data-to]').forEach((el) => { el.textContent = valor(el, ms); }); };
  // completo (sem movimento no sistema): tudo no estado final, a Retrospectiva nos números
  const completo = (it) => { const card = it.querySelector('.lv-rc-c');
    anims(card).forEach((a) => { try { const n = a.effect && a.effect.getComputedTiming ? a.effect.getComputedTiming().iterations : 1;
      if (n === Infinity) { a.pause(); a.currentTime = (T0[it.dataset.id] || 1.9) * 1000; } else a.finish(); } catch {} });
    card.querySelectorAll('[data-to]').forEach((el) => { el.textContent = el.dataset.to + (el.dataset.s || ''); }); };
  // acende: segue dali para a frente (não volta ao zero); os números contam a partir do valor em que estavam
  const acende = (it) => { const card = it.querySelector('.lv-rc-c'); it.classList.add('on'); it.__pronto = false;
    anims(card).forEach((a) => { try { a.play(); } catch {} });
    const els = [...card.querySelectorAll('[data-to]')]; if (!els.length) return;
    const base = performance.now() - (T0[it.dataset.id] || 1.9) * 1000; it.__t0 = base;
    const f = (now) => { if (it.__t0 !== base) return; let fim = true; els.forEach((el) => { el.textContent = valor(el, now - base); if (now - base < +el.dataset.d + +el.dataset.t) fim = false; }); if (!fim) requestAnimationFrame(f); };
    requestAnimationFrame(f); };

  // passada: anda devagar sempre (V0) e, a cada PER s, avança PASSO px em DUR s com saída e chegada suaves; colunas defasadas
  const V0 = 28, PASSO = 150, PER = 2.7, DUR = 1.6;
  const pos = (t, c, k) => { const u = t / PER + c / 3, n = Math.floor(u), f = Math.min(1, (u - n) * PER / DUR);
    return k * (V0 * t + PASSO * (n + (1 - Math.cos(Math.PI * f)) / 2)); };

  const medir = (a) => {
    const rio = a.querySelector('.lv-rc-rio'); if (!rio) return;
    const aw = a.clientWidth, ah = a.clientHeight; if (!aw || !ah) return;
    const pad = parseFloat(getComputedStyle(a).getPropertyValue('--pad')) || 48, rw = aw - pad * 2;
    const g3 = Math.round(Math.max(24, Math.min(56, rw * .045))), n = (rw - g3 * 2) / 900 >= .84 ? 3 : 2;
    const gap = n === 3 ? g3 : Math.round(Math.max(24, Math.min(48, rw * .05)));
    const rm = reduz(); rio.classList.toggle('rm', rm);
    if (S.n !== n || !rio.querySelector('.lv-rc-col')) { // monta as colunas (quatro cópias de cada uma, para o laço não ter emenda)
      S.n = n; rio.innerHTML = COLS[n].map((ids, c) => { const cp = ids.map(item).join('');
        return `<div class="lv-rc-col" data-c="${c}"><div class="lv-rc-trk"><div class="lv-rc-cp">${cp}</div><div class="lv-rc-cp" aria-hidden="true">${cp}</div><div class="lv-rc-cp" aria-hidden="true">${cp}</div><div class="lv-rc-cp" aria-hidden="true">${cp}</div></div></div>`; }).join('');
      S.base = null; S.t = S.t || 0; }
    const k = Math.max(.8, Math.min(1.18, (rw - gap * (n - 1)) / (n * 300)));
    a.style.setProperty('--k', k.toFixed(3));
    const ra = a.getBoundingClientRect(), lg = a.querySelector('.lv-rc-logo').getBoundingClientRect(), h1 = a.querySelector('h1').getBoundingClientRect();
    const cw = 300 * k, x0 = pad + Math.max(0, (rw - (n * cw + (n - 1) * gap)) / 2);
    S.k = k; S.cols = [...rio.querySelectorAll('.lv-rc-col')].map((col, c) => {
      const L = x0 + c * (cw + gap), R = L + cw, cruza = (r) => L < r.right - ra.left + 12 && R > r.left - ra.left - 12;
      const top = cruza(lg) ? Math.round(lg.bottom - ra.top + 14) : 0, bot = cruza(h1) ? Math.round(h1.top - ra.top - 16) : ah, wh = Math.max(120, bot - top);
      Object.assign(col.style, { left: L + 'px', top: top + 'px', height: wh + 'px' });
      col.style.setProperty('--fd', Math.round(Math.max(48, Math.min(110, wh * .14))) + 'px');
      const trk = col.querySelector('.lv-rc-trk'); trk.style.transform = 'none'; const cp = trk.querySelector('.lv-rc-cp'), r0 = trk.getBoundingClientRect();
      const its = [...trk.querySelectorAll('.lv-rc-it')].map((el) => { const r = el.getBoundingClientRect(); return { el, top: r.top - r0.top, h: r.height, c: r.top - r0.top + 34 * k + (r.height - 34 * k) / 2 }; });
      return { col, trk, wh, y0: top ? 0 : Math.round(pad * .55), H: cp.getBoundingClientRect().height, dir: c % 2 ? -1 : 1, its }; });
    if (!S.base || S.base.length !== S.cols.length) { // começa com um cartão de cada coluna no meio da janela
      S.base = S.cols.map((col, c) => { const alvo = col.its[c === 1 ? 1 : 0].c, p = pos(S.t, c, S.k);
        return col.dir > 0 ? alvo - col.wh / 2 - p : col.wh / 2 - alvo - p; });
      S.cols.forEach((col) => col.its.forEach((x) => { x.el.classList.remove('on'); x.el.style.visibility = ''; if (rm) completo(x.el); else espera(x.el); })); }
    desenha();
  };
  const desenha = () => {
    if (!S.cols) return; const rm = reduz();
    S.cols.forEach((col, c) => {
      const H = col.H; if (!H) return;
      let y;
      if (rm) y = col.y0; // parado: começa um pouco abaixo da borda e mostra só cartões inteiros
      else { const o = (((S.base[c] + pos(S.t, c, S.k)) % H) + H) % H; y = col.dir > 0 ? -H - o : -2 * H + o; } // fica entre -2H e -H: há sempre uma cópia inteira acima e outra abaixo
      col.trk.style.transform = `translate3d(0,${y.toFixed(2)}px,0)`;
      if (rm) { col.its.forEach((x) => { const cabe = y + x.top + x.h - 30 <= col.wh; x.el.style.visibility = cabe ? '' : 'hidden'; if (cabe && !x.el.classList.contains('on')) { x.el.classList.add('on'); completo(x.el); } }); return; }
      // acende o cartão mais perto do meio da janela; o que sai continua a animação; quem some da vista volta a esperar
      const meio = col.wh / 2; let melhor = null, dm = 1e9;
      col.its.forEach((x) => { const d = Math.abs(y + x.c - meio); if (d < dm) { dm = d; melhor = x; } });
      col.its.forEach((x) => { const p = y + x.top, fora = p + x.h < -20 || p > col.wh + 20;
        if (x === melhor) { if (!x.el.classList.contains('on')) acende(x.el); }
        else { if (x.el.classList.contains('on')) x.el.classList.remove('on'); if (fora && !x.el.__pronto) espera(x.el); } });
    });
  };
  const parar = () => { if (S.raf) cancelAnimationFrame(S.raf); S.raf = 0; };
  const rodar = () => { parar(); const a = document.querySelector('#auth-gate > .lv-rc');
    if (!a || !a.isConnected || a.__pausa || document.hidden || !largo() || reduz()) return;
    let t0 = 0; const f = (t) => { if (!a.isConnected || a.__pausa || document.hidden || !largo()) { S.raf = 0; return; }
      const dt = t0 ? Math.min(.1, (t - t0) / 1000) : 0; t0 = t; S.t = (S.t || 0) + dt; desenha(); S.raf = requestAnimationFrame(f); };
    S.raf = requestAnimationFrame(f); };
  if (!S.ouvintes) { S.ouvintes = true;
    let rt = 0; const ajusta = () => { clearTimeout(rt); rt = setTimeout(() => { const a = document.querySelector('#auth-gate > .lv-rc'); if (a && largo()) { medir(a); rodar(); } else parar(); }, 120); };
    addEventListener('resize', ajusta, { passive: true });
    document.addEventListener('visibilitychange', () => { if (document.hidden) parar(); else rodar(); });
    try { matchMedia('(min-width:1100px)').addEventListener('change', ajusta); matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', ajusta); } catch {}
  }

  const formDo = (g) => g.querySelector(':scope > .box > .form');
  const montar = () => {
    const g = document.getElementById('auth-gate');
    if (!g) { parar(); return; }
    g.querySelectorAll(':scope > .lv-fx, :scope > .lv-cs, .lv-fx-sub, .lv-fx-legal, .lv-cs-sub, .lv-cs-nota, .lv-cs-legal').forEach((x) => x.remove());
    if (!g.querySelector(':scope > .lv-rc')) {
      const a = document.createElement('aside'); a.className = 'lv-rc'; a.setAttribute('aria-label', 'Livroverso');
      a.innerHTML = MURAL + '<div class="lv-rc-veu" aria-hidden="true"></div>' + CEU
        + '<div class="lv-rc-logo" role="img" aria-label="Livroverso"></div>'
        + '<div class="lv-rc-rio" aria-hidden="true"></div>'
        + '<h1>Seu <em>universo</em><br>de livros.</h1>';
      a.addEventListener('mouseenter', () => { a.__pausa = true; parar(); });
      a.addEventListener('mouseleave', () => { a.__pausa = false; rodar(); });
      g.prepend(a);
      requestAnimationFrame(() => { if (a.isConnected && largo()) { medir(a); rodar(); } });
      try { document.fonts.ready.then(() => { if (a.isConnected && largo()) { medir(a); rodar(); } }); } catch {}
    }
    const box = g.querySelector(':scope > .box'), form = formDo(g);
    if (form) {
      const h3 = form.querySelector(':scope > h3'); if (h3 && !h3.hasAttribute('aria-level')) h3.setAttribute('aria-level', '2');
      if (h3 && !form.querySelector(':scope > .lv-rc-sub')) {
        const s = document.createElement('p'); s.className = 'hint lv-rc-sub';
        s.innerHTML = '<span>Que bom ter você de volta.</span><span>Comece sua biblioteca em poucos passos.</span>';
        h3.after(s);
      }
    }
    if (box && !box.querySelector(':scope > .lv-rc-nota')) {
      const nt = document.createElement('p'); nt.className = 'lv-rc-nota';
      nt.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 3v11M7.5 9.5 12 14l4.5-4.5M4 15v4.5h16V15"/></svg><span><b>Já usava outro app?</b> Depois de entrar, traga seu histórico do Goodreads ou do StoryGraph.</span>';
      box.append(nt);
    }
    if (box && !box.querySelector(':scope > .lv-rc-legal')) {
      const l = document.createElement('p'); l.className = 'lv-rc-legal';
      l.innerHTML = '<a href="privacidade.html" target="_blank" rel="noopener">Privacidade</a>';
      box.append(l);
    }
    if (box) { // nota e Privacidade ficam depois do formulário, nessa ordem
      const nt = box.querySelector(':scope > .lv-rc-nota'), l = box.querySelector(':scope > .lv-rc-legal');
      if (nt && l && (nt.nextElementSibling !== l || l !== box.lastElementChild)) { box.append(nt); box.append(l); } }
  };
  // texto do @ sem gênero, em qualquer tamanho de tela (login e folhas, como a de editar perfil); troca só o texto
  const VELHO = 'É como seus amigos te acham.', NOVO = 'É assim que as pessoas encontram você.';
  const neutro = (raiz) => { if (!raiz || !raiz.textContent || !raiz.textContent.includes('amigos te acham')) return;
    const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT); let t;
    while ((t = w.nextNode())) if (t.nodeValue.includes(VELHO)) t.nodeValue = t.nodeValue.replace(VELHO, NOVO); };
  let agendado = false;
  const tudo = () => { if (agendado) return; agendado = true; queueMicrotask(() => { agendado = false; try {
    montar(); const g = document.getElementById('auth-gate'); neutro(g); document.querySelectorAll('body > .sheet').forEach(neutro);
    if (g && g.__lvRcObs !== true) { g.__lvRcObs = true; new MutationObserver((ms) => { if (ms.some((m) => !(m.target.closest && m.target.closest('.lv-rc')))) tudo(); }).observe(g, { childList: true, subtree: true }); }
  } catch (err) { console.warn(err); } }); };
  if (!window.__lvRcObs) { window.__lvRcObs = new MutationObserver(tudo); window.__lvRcObs.observe(document.body, { childList: true }); }
  tudo();
}
