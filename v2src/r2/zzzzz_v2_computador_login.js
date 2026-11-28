// ---------- Login no computador, final4 "Céu que acende" (Bia, 28/11: empréstimo, ecos, retrospectiva, debate; menos estático; cores e temas do app) ----------
// A partir de 1100px: à esquerda, o céu do tema com uma constelação de 10 estrelas. A cada ~3,4 s uma estrela acende,
// a linha até ela se desenha e dela floresce o cartão do diferencial (componente vivo, com a animação da própria função).
// Três cartões ficam visíveis em posições fixas; o mais antigo se recolhe. Tudo pintado só com as variáveis do tema.
// À direita, o formulário com os componentes do app (cartão, campos, botão principal --v2-pri, botão secundário).
// Abaixo de 1100px nada muda (só o texto do @ deixa de ter gênero). Não recria nem renomeia campos ou botões.
{ const CSS = `
#auth-gate > aside:not(.lv-cs){display:none!important}
#auth-gate > .lv-cs,#auth-gate .lv-cs-sub,#auth-gate .lv-cs-nota,#auth-gate .lv-cs-legal{display:none}
#auth-gate .lv-fx-sub,#auth-gate .lv-fx-legal,#auth-gate .box [class*="-legal"]:not(.lv-cs-legal),#auth-gate .lv-ceu-nota{display:none!important}
#auth-gate .box .form > p[class*="lv-"][class*="-sub"]:not(.lv-cs-sub){display:none!important}
@media (min-width:1100px){
#auth-gate.gate{display:grid!important;grid-template-columns:minmax(0,1.4fr) minmax(440px,1fr);align-items:stretch!important;justify-content:stretch!important;padding:0!important;background:var(--bg)!important;overflow:auto!important}
/* ---------- lado visual: céu do tema ---------- */
#auth-gate .lv-cs{--k:1;--noite:color-mix(in srgb,var(--hero) 70%,var(--bg));--brilho:color-mix(in srgb,var(--acc) 16%,transparent);
  --sh:0 1px 2px rgba(0,0,0,.18),0 22px 48px -18px rgba(0,0,0,.7);
  position:sticky;top:0;display:block;height:100vh;min-height:560px;overflow:hidden;isolation:isolate;box-sizing:border-box;
  font:500 13px/1.4 'Nunito',system-ui,sans-serif;color:var(--ink);border-right:1px solid var(--line);
  background:radial-gradient(70% 55% at 50% 38%,var(--brilho),transparent 72%),radial-gradient(90% 70% at 0% 0%,color-mix(in srgb,var(--hero) 80%,transparent),transparent 70%),linear-gradient(180deg,var(--hero),var(--bg) 85%)}
html:not([data-theme="dark"]) #auth-gate .lv-cs{--noite:var(--ink);--brilho:color-mix(in srgb,var(--acc) 10%,transparent);
  --sh:0 1px 2px rgba(60,35,10,.06),0 22px 44px -20px rgba(60,35,10,.32)}
#auth-gate .lv-cs-ceu{position:absolute;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none}
#auth-gate .lv-cs-ceu circle{fill:var(--ink)}
html:not([data-theme="dark"]) #auth-gate .lv-cs-ceu{opacity:.45}
#auth-gate .lv-cs-ceu .tw{animation:lvCsTw 5s ease-in-out infinite}
#auth-gate .lv-cs-ceu .tw:nth-child(3n){animation-delay:-1.7s}#auth-gate .lv-cs-ceu .tw:nth-child(3n+1){animation-delay:-3.3s}
@keyframes lvCsTw{0%,100%{opacity:1}50%{opacity:.2}}
#auth-gate .lv-cs-palco{position:absolute;top:0;bottom:0;left:50%;transform:translateX(-50%);width:min(100%,calc(600px * var(--k) + 260px))}
#auth-gate .lv-cs-cab{position:absolute;z-index:1;left:5.5%;top:5.5%;width:max-content}
#auth-gate .lv-cs-cab::before{content:"";position:absolute;inset:-14% -22% -18% -30%;z-index:-1;pointer-events:none;background:radial-gradient(closest-side,color-mix(in srgb,var(--bg) 62%,transparent),transparent)}
#auth-gate .lv-cs-logo{width:clamp(140px,11vw,200px);aspect-ratio:497/220;background:var(--logo) left center/contain no-repeat}
#auth-gate .lv-cs-eb{margin:clamp(18px,4.2vh,44px) 0 .7rem;font:900 11px/1 'Nunito',sans-serif;letter-spacing:.11em;text-transform:uppercase;color:var(--acc)}
#auth-gate .lv-cs h1{margin:0;font:700 clamp(36px,min(4vw,6.8vh),70px)/1.04 Georgia,'Times New Roman',serif;letter-spacing:-.015em;color:var(--ink);white-space:nowrap}
#auth-gate .lv-cs h1 em{font-style:italic;color:var(--acc)}
/* constelação */
#auth-gate .lv-cs-fios{position:absolute;inset:0;pointer-events:none}
#auth-gate .lv-cs-fios i{position:absolute;display:block;height:1.5px;margin-top:-.75px;transform-origin:0 50%;transform:rotate(var(--ang,0deg)) scaleX(var(--s,1))}
#auth-gate .lv-cs-fios .gu{background:repeating-linear-gradient(90deg,var(--ink) 0 2px,transparent 2px 8px);opacity:.13}
#auth-gate .lv-cs-fios .fio{--s:0;background:linear-gradient(90deg,color-mix(in srgb,var(--acc) 55%,transparent),var(--acc));opacity:.8;transition:transform 1.4s cubic-bezier(.4,0,.2,1),opacity .9s ease}
#auth-gate .lv-cs-fios .fio.on{--s:1}
#auth-gate .lv-cs.zera .lv-cs-fios .fio{opacity:0;transition:opacity .9s ease}
#auth-gate .lv-cs-st{position:absolute;width:22px;height:22px;margin:-11px 0 0 -11px;display:grid;place-items:center;pointer-events:none}
#auth-gate .lv-cs-st::before{content:"";width:5px;height:5px;border-radius:50%;background:var(--ink);opacity:.45;transition:all .8s cubic-bezier(.2,.8,.2,1)}
#auth-gate .lv-cs-st.on::before{width:13px;height:13px;border-radius:0;opacity:.85;background:var(--acc);clip-path:polygon(50% 0,61% 39%,100% 50%,61% 61%,50% 100%,39% 61%,0 50%,39% 39%)}
#auth-gate .lv-cs-st.cur::before{width:22px;height:22px;opacity:1;filter:drop-shadow(0 0 6px var(--acc))}
#auth-gate .lv-cs-st.cur::after{content:"";position:absolute;inset:-6px;border-radius:50%;border:1.5px solid var(--acc);animation:lvCsPulso 2.2s ease-out infinite}
@keyframes lvCsPulso{0%{transform:scale(.4);opacity:.8}100%{transform:scale(2.2);opacity:0}}
#auth-gate .lv-cs.zera .lv-cs-st.on:not(.cur)::before{width:5px;height:5px;border-radius:50%;opacity:.45;background:var(--ink)}
/* posições fixas dos cartões */
#auth-gate .lv-cs-slot{position:absolute;width:calc(300px * var(--k));height:0}
#auth-gate .lv-cs-slot{animation:lvCsBoia 9s ease-in-out infinite alternate}
#auth-gate .lv-cs-slot.b{animation-delay:-3s}#auth-gate .lv-cs-slot.c{animation-delay:-6s;animation-duration:10s}
@keyframes lvCsBoia{from{transform:translateY(-4px)}to{transform:translateY(5px)}}
#auth-gate .lv-cs-slot.a{left:5.5%;bottom:7%}
#auth-gate .lv-cs-slot.b{right:5.5%;top:6%}
#auth-gate .lv-cs-slot.c{right:5.5%;bottom:5.5%}
#auth-gate .lv-cs-c{position:absolute;left:0;top:0;display:none;zoom:var(--k);box-sizing:border-box;width:300px;margin:0;padding:14px 16px 15px;
  background:var(--panel);border:1px solid var(--line);border-radius:20px;box-shadow:var(--sh);text-align:left}
#auth-gate :is(.lv-cs-slot.a,.lv-cs-slot.c) .lv-cs-c{top:auto;bottom:0}
#auth-gate .lv-cs-guarda.mede{display:block!important;position:absolute;left:0;top:0;width:300px;visibility:hidden;pointer-events:none}
#auth-gate .lv-cs-guarda.mede .lv-cs-c{display:block;position:relative;zoom:1}
#auth-gate .lv-cs-c.vis{display:block}
#auth-gate .lv-cs-c.in{animation:lvCsFlor 1s cubic-bezier(.2,.85,.25,1) both}
#auth-gate .lv-cs-c.out{animation:lvCsSai .75s cubic-bezier(.5,0,.75,.4) both}
#auth-gate .lv-cs-c.vis.cur{box-shadow:0 0 0 1px color-mix(in srgb,var(--acc) 45%,transparent),0 0 42px -12px color-mix(in srgb,var(--acc) 55%,transparent),var(--sh)}
#auth-gate .lv-cs-c.ja *,#auth-gate .lv-cs-c.ja *::before,#auth-gate .lv-cs-c.ja *::after{animation-duration:1ms!important;animation-delay:0s!important;animation-iteration-count:1!important}
#auth-gate .lv-cs-c.in.tarde{animation-delay:.45s}
@keyframes lvCsFlor{0%{opacity:0;transform:translate(var(--fx,0),var(--fy,0)) scale(.08);filter:blur(4px)}55%{opacity:1;filter:blur(0)}100%{opacity:1;transform:none;filter:none}}
@keyframes lvCsSai{to{opacity:0;transform:translateY(-10px) scale(.94);filter:blur(3px)}}
#auth-gate .lv-cs-c .rot{display:flex;align-items:center;gap:6px;margin:0 0 9px;font-size:10.5px;font-weight:900;letter-spacing:.09em;text-transform:uppercase;color:var(--acc)}
#auth-gate .lv-cs-c .rot .tag{margin-left:auto;font-size:9.5px;font-weight:800;letter-spacing:.08em;color:var(--ink-2)}
#auth-gate .lv-cs-c.sky .rot .tag{color:#a99cc4}
#auth-gate .lv-cs-c .rot::before{content:"";width:9px;height:9px;flex:none;background:currentColor;clip-path:polygon(50% 0,61% 39%,100% 50%,61% 61%,50% 100%,39% 61%,0 50%,39% 39%)}
#auth-gate .lv-cs-c .g{font-family:Georgia,'Times New Roman',serif;font-weight:700;color:var(--ink)}
#auth-gate .lv-cs-c small{display:block;font-size:12px;font-weight:700;color:var(--ink-2)}
#auth-gate .lv-cs-c svg{display:block}
#auth-gate .lv-cs-c .lr{display:flex;align-items:center;gap:10px}
#auth-gate .lv-cs-c .lr > .gw{flex:1;min-width:0}
/* capa desenhada (céu + planeta), tingida pelo tema */
#auth-gate .lv-cs .lcv{position:relative;flex:none;display:block;width:34px;aspect-ratio:2/3;overflow:hidden;border-radius:2px 5px 5px 2px;
  background:radial-gradient(1px 1px at 20% 24%,#fff 50%,transparent),radial-gradient(1px 1px at 76% 16%,#fffc 50%,transparent),radial-gradient(1px 1px at 64% 70%,#fff9 50%,transparent),radial-gradient(1px 1px at 30% 82%,#fff8 50%,transparent),
  linear-gradient(165deg,color-mix(in srgb,var(--acc) var(--m,30%),var(--noite)) 0%,var(--noite) 85%);box-shadow:0 3px 8px rgba(0,0,0,.28)}
#auth-gate .lv-cs .lcv::before{content:"";position:absolute;left:30%;top:15%;width:44%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 35% 30%,color-mix(in srgb,var(--acc) 45%,#fff),var(--acc) 75%)}
#auth-gate .lv-cs .lcv.p::after{content:"";position:absolute;left:12%;top:27%;width:76%;height:13%;border-radius:50%;border:1.5px solid color-mix(in srgb,var(--acc) 55%,#fff);border-top-color:transparent;transform:rotate(-14deg)}
#auth-gate .lv-cs .lcv.m::before{background:none;box-shadow:inset -.32em -.08em 0 0 color-mix(in srgb,var(--acc) 35%,#fff)}
#auth-gate .lv-cs .lcv.e::before{background:var(--noite);box-shadow:0 0 0 1.5px color-mix(in srgb,var(--acc) 40%,#fff),0 0 8px 2px color-mix(in srgb,var(--acc) 60%,transparent)}
#auth-gate .lv-cs .lcv em{position:absolute;left:8%;right:8%;bottom:8%;font:700 7.5px/1.1 Georgia,serif;font-style:normal;color:#fff;text-align:center}
/* contador */
#auth-gate .lv-cs [data-to]{font-variant-numeric:tabular-nums}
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
#auth-gate .c-orb .dd.l .lcv{animation:lvCsDia .55s cubic-bezier(.2,.85,.25,1.2) both;animation-delay:calc(.9s + var(--i) * .16s)}
#auth-gate .c-orb .dd.hj .cw{outline:2px solid var(--acc);outline-offset:1px}
#auth-gate .c-orb .dd.hj b{color:var(--acc)}
#auth-gate .c-orb .dd.ff{opacity:.6}
@keyframes lvCsDia{from{opacity:0;transform:scale(.4)}to{opacity:1;transform:none}}
/* 2. Meta do dia */
#auth-gate .c-met .ring{position:relative;width:104px;height:104px;flex:none;display:grid;place-items:center;text-align:center}
#auth-gate .c-met .ring svg{position:absolute;inset:0;width:100%;height:100%;transform:rotate(-90deg)}
#auth-gate .c-met .ring circle{fill:none;stroke-width:9;stroke-linecap:round}
#auth-gate .c-met .ring .bg{stroke:color-mix(in srgb,var(--line) 80%,transparent)}
#auth-gate .c-met .ring .fg{stroke:var(--acc);stroke-dasharray:100 100;stroke-dashoffset:100;animation:lvCsAnel 2.2s cubic-bezier(.3,.7,.3,1) .7s both}
@keyframes lvCsAnel{to{stroke-dashoffset:31.25}}
#auth-gate .c-met .ring .g{font-size:24px;line-height:1}
#auth-gate .c-met .ring .g span{color:var(--ink-2);font-size:15px}
#auth-gate .c-met .ring small{font-size:10px;margin-top:2px}
#auth-gate .c-met .due{display:grid;gap:3px;border-radius:12px;padding:9px 10px;background:color-mix(in srgb,var(--acc) 14%,transparent);font-size:12.5px;font-weight:800;color:var(--ink)}
#auth-gate .c-met .due b{color:var(--acc);font-weight:900;white-space:nowrap}
#auth-gate .c-met .due small{font-size:11.5px}
#auth-gate .c-met .fr{margin:10px 0 0;font-size:12.5px;font-weight:700;color:var(--ink-2)}
#auth-gate .c-met .fr b{color:var(--acc)}
/* 3. Sem spoiler */
#auth-gate .lv-cs .av{width:32px;height:32px;flex:none;display:grid;place-items:center;border-radius:50%;font-size:12px;font-weight:900;color:#fff;background:var(--cor,#c98a70);border:2px solid var(--panel)}
#auth-gate .c-spo .nm{font-size:13.5px;font-weight:800}
#auth-gate .c-spo .nm small{display:inline;font-size:12px}
#auth-gate .c-spo .pl{display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:99px;font-size:11px;font-weight:800;background:color-mix(in srgb,#8b6fd6 18%,transparent);color:var(--tx-le,#b9a8f0)}
#auth-gate .c-spo .bd{position:relative;margin-top:7px;border-radius:12px;overflow:hidden;min-height:76px}
#auth-gate .c-spo .tx{padding:8px 10px;font-size:13px;font-weight:600;line-height:1.45;color:var(--ink);animation:lvCsDesfoca 1.1s ease 5.3s both}
@keyframes lvCsDesfoca{from{filter:blur(6px)}to{filter:none}}
#auth-gate .c-spo .veu{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;gap:5px;border-radius:12px;
  background:repeating-linear-gradient(135deg,color-mix(in srgb,var(--acc) 9%,transparent) 0 9px,transparent 9px 18px);animation:lvCsAbre .9s ease 5.2s both}
@keyframes lvCsAbre{to{opacity:0;transform:scale(1.04)}}
#auth-gate .c-spo .veu span{display:inline-flex;align-items:center;gap:5px;padding:5px 12px;border-radius:99px;background:var(--acc);color:var(--on-acc,#fff);font-size:12px;font-weight:900}
#auth-gate .c-spo .veu span svg{width:14px;height:14px}
#auth-gate .c-spo .veu u{font-size:11.5px;font-weight:800;color:var(--ink);text-underline-offset:2px;animation:lvCsToque .6s ease 4.5s both}
@keyframes lvCsToque{50%{transform:scale(.93);color:var(--acc)}100%{color:var(--acc)}}
#auth-gate .c-spo .ft{display:flex;gap:14px;margin-top:9px;font-size:12px;font-weight:800;color:var(--ink-2)}
#auth-gate .c-spo .ft span{display:inline-flex;align-items:center;gap:4px}
#auth-gate .c-spo .ft svg{width:14px;height:14px}
/* 4. Leitura conjunta */
#auth-gate .c-jun .tr{position:relative;height:52px;margin:2px 14px 6px}
#auth-gate .c-jun .tr::before{content:"";position:absolute;left:-6px;right:-6px;top:16px;height:5px;border-radius:99px;background:color-mix(in srgb,var(--line) 80%,transparent)}
#auth-gate .c-jun .dt{position:absolute;top:2px;left:0;transform:translateX(-50%);display:grid;justify-items:center;gap:3px;animation:lvCsAnda 1.8s cubic-bezier(.3,.7,.3,1) both;animation-delay:var(--dl,.6s)}
#auth-gate .c-jun .dt .av{width:30px;height:30px;font-size:11px;box-shadow:0 1px 3px rgba(0,0,0,.25)}
#auth-gate .c-jun .dt em{font-style:normal;font-size:10px;font-weight:800;color:var(--ink-2)}
#auth-gate .c-jun .dt.eu .av{background:var(--acc);color:var(--on-acc,#fff)}
@keyframes lvCsAnda{from{left:0}to{left:var(--x)}}
#auth-gate .c-jun .cm{border:1px solid var(--line);border-radius:14px;padding:9px 10px;background:color-mix(in srgb,var(--ink) 3%,var(--panel))}
#auth-gate .c-jun .cm .av{width:24px;height:24px;font-size:10px;border:0}
#auth-gate .c-jun .cm .nm{font-size:12.5px;font-weight:800}
#auth-gate .c-jun .cm .nm span{font-weight:600;color:var(--ink-2)}
#auth-gate .c-jun .lk{display:flex;gap:7px;align-items:flex-start;margin-top:7px;padding:8px 9px;border-radius:11px;border:1.5px dashed var(--line);font-size:11.5px;font-weight:700;line-height:1.35;color:var(--ink-2);
  background:linear-gradient(100deg,transparent 30%,color-mix(in srgb,var(--acc) 12%,transparent) 50%,transparent 70%) 0 0/250% 100% no-repeat;animation:lvCsBrilha 3s ease-in-out 2.4s infinite}
#auth-gate .c-jun .lk svg{width:14px;height:14px;flex:none;margin-top:1px;color:var(--acc)}
@keyframes lvCsBrilha{from{background-position:100% 0}to{background-position:-60% 0}}
/* 5. Ressaca */
#auth-gate .c-res .lcv{width:30px}
#auth-gate .c-res .g{font-size:15px}
#auth-gate .c-res .rbar{display:flex;height:14px;margin:10px 0 6px;border-radius:99px;overflow:hidden;background:var(--line)}
#auth-gate .c-res .rbar i{display:block;width:0;animation:lvCsEnche 1.8s cubic-bezier(.3,.7,.3,1) both}
#auth-gate .c-res .rbar .cu{--w:20%;background:linear-gradient(90deg,#2f8a52,#5cc184);animation-delay:.8s}
#auth-gate .c-res .rbar .da{--w:80%;background:linear-gradient(90deg,#b0558f,#7b3fb3);animation-delay:1.5s}
@keyframes lvCsEnche{to{width:var(--w)}}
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
#auth-gate .c-niv .dots i.on{animation:lvCsAcende .45s cubic-bezier(.2,.85,.25,1.4) both;animation-delay:calc(.8s + var(--r) * .38s + var(--d) * .14s)}
@keyframes lvCsAcende{0%{background:var(--line);transform:scale(1)}60%{transform:scale(1.45)}100%{background:var(--acc);transform:scale(1)}}
/* 7. Empréstimos */
#auth-gate .c-emp .ic{width:40px;height:40px;flex:none;display:grid;place-items:center;border-radius:13px;background:color-mix(in srgb,var(--acc) 14%,var(--panel));color:var(--acc)}
#auth-gate .c-emp .ic svg{width:22px;height:22px}
#auth-gate .c-emp .g{font-size:19px;line-height:1.1}
#auth-gate .lv-cs .tr2{display:grid}
#auth-gate .lv-cs .tr2 > *{grid-area:1/1}
#auth-gate .lv-cs .tr2 > :first-child{animation:lvCsSome .5s ease 4.4s both}
#auth-gate .lv-cs .tr2 > :last-child{animation:lvCsVem .5s ease 4.6s both}
@keyframes lvCsSome{to{opacity:0;transform:translateY(-6px)}}
@keyframes lvCsVem{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
#auth-gate .c-emp .ls{display:grid;gap:7px;margin-top:11px}
#auth-gate .c-emp .it{display:flex;align-items:center;gap:9px;padding:7px 8px;border-radius:14px;border:1.5px solid var(--line);background:color-mix(in srgb,var(--ink) 3%,var(--panel))}
#auth-gate .c-emp .it .lcv{width:24px}
#auth-gate .c-emp .it b{display:block;font-size:12.5px;font-weight:800}
#auth-gate .c-emp .it small{font-size:11px}
#auth-gate .c-emp .ch{flex:none;display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:99px;font-size:10.5px;font-weight:900;background:color-mix(in srgb,var(--acc) 13%,var(--panel));color:var(--acc)}
#auth-gate .c-emp .ch.vt{background:color-mix(in srgb,#2e8b57 18%,var(--panel));color:var(--tx-te,#5fb88a)}
#auth-gate .c-emp .ch svg{width:11px;height:11px}
#auth-gate .c-emp .ch.bt{background:var(--panel);border:1.5px solid var(--acc);padding:2px 9px;animation:lvCsAperta .7s ease 3.5s both}
@keyframes lvCsAperta{45%{transform:scale(.88);background:var(--acc);color:var(--on-acc,#fff)}100%{background:var(--acc);color:var(--on-acc,#fff)}}
#auth-gate .c-emp .it.volta{animation:lvCsVolta .9s ease 4.4s both}
@keyframes lvCsVolta{40%{border-color:color-mix(in srgb,#2e8b57 60%,var(--line));transform:scale(1.03)}100%{border-color:color-mix(in srgb,#2e8b57 45%,var(--line))}}
/* 8. Ecos (céu da sessão, igual em todos os temas, como no app) */
#auth-gate .lv-cs-c.sky{border-color:rgba(207,196,255,.18);color:#fff;
  background:radial-gradient(1px 1px at 12% 30%,#fff 50%,transparent),radial-gradient(1px 1px at 82% 22%,#fffa 50%,transparent),radial-gradient(1.2px 1.2px at 64% 58%,#fff9 50%,transparent),radial-gradient(1px 1px at 30% 78%,#fff8 50%,transparent),
  radial-gradient(120% 80% at 50% 0,#3b2a6b,#17112c 60%,#0d0a1a)}
#auth-gate .c-eco .rot{color:#cfc4ff}
#auth-gate .c-eco .tm{position:absolute;right:16px;top:11px;font:700 18px/1 Georgia,serif;color:#fff}
#auth-gate .c-eco .tm small{display:block;margin-top:2px;font:800 9.5px 'Nunito',sans-serif;color:#a99cc4;text-align:right}
#auth-gate .c-eco .pista{position:relative;height:40px;margin:20px 6px 0}
#auth-gate .c-eco .pista::before{content:"";position:absolute;left:0;right:0;top:19px;height:3px;border-radius:3px;background:rgba(255,255,255,.14)}
#auth-gate .c-eco .pista .feito{position:absolute;left:0;top:19px;height:3px;border-radius:3px;background:#e0ad3a;width:18%;animation:lvCsPista 2.4s cubic-bezier(.4,0,.3,1) .7s both}
@keyframes lvCsPista{to{width:52%}}
#auth-gate .c-eco .lua{position:absolute;top:13px;left:18%;width:15px;height:15px;margin-left:-7.5px;border-radius:50%;background:#e0ad3a;border:3px solid #1d1636;box-shadow:0 0 0 1.5px #e0ad3a,0 0 10px rgba(224,173,58,.7);animation:lvCsLua 2.4s cubic-bezier(.4,0,.3,1) .7s both}
@keyframes lvCsLua{to{left:52%}}
#auth-gate .c-eco .ec{position:absolute;top:15px;width:11px;height:11px;margin-left:-5.5px;border-radius:50%;background:var(--c);box-shadow:0 0 10px 2px color-mix(in srgb,var(--c) 70%,transparent);animation:lvCsTw 2.6s ease-in-out infinite}
#auth-gate .c-eco .ec.um{animation:lvCsTw 2.6s ease-in-out infinite,lvCsPega .6s ease 3.1s both}
@keyframes lvCsPega{to{transform:scale(1.6);opacity:0}}
#auth-gate .c-eco .pg{position:absolute;top:28px;font-size:9.5px;font-weight:800;color:#a99cc4;transform:translateX(-50%)}
#auth-gate .c-eco .ecob{display:flex;gap:9px;align-items:center;margin-top:10px;padding:9px 11px;border-radius:16px;background:rgba(40,30,72,.94);font-size:12px;line-height:1.35;box-shadow:0 0 24px rgba(207,196,255,.25);
  animation:lvCsSobe .9s cubic-bezier(.2,.85,.25,1) 3.2s both}
@keyframes lvCsSobe{from{opacity:0;transform:translateY(22px) scale(.9)}to{opacity:1;transform:none}}
#auth-gate .c-eco .ecob .av{width:28px;height:28px;border:0;background:#e0ad3a;color:#1d1636}
#auth-gate .c-eco .ecob b{font-weight:800}
#auth-gate .c-eco .cor{display:flex;align-items:center;gap:3px;flex:none;font-size:13px;font-weight:900;color:#f0708f}
#auth-gate .c-eco .cor svg{width:15px;height:15px;fill:#f0708f;animation:lvCsCoracao .7s ease 5s both}
@keyframes lvCsCoracao{40%{transform:scale(1.5)}100%{transform:none}}
#auth-gate .c-eco .ft{margin-top:9px;font-size:11.5px;font-weight:800;color:#a99cc4}
/* 9. Retrospectiva (stories com céu próprio) */
#auth-gate .c-ret{height:238px;overflow:hidden;padding-top:12px}
#auth-gate .c-ret .bars{display:flex;gap:4px;margin-bottom:9px}
#auth-gate .c-ret .bars i{position:relative;flex:1;height:3px;border-radius:3px;background:#ffffff40;overflow:hidden}
#auth-gate .c-ret .bars i::after{content:"";position:absolute;inset:0;background:#fff;transform-origin:0 50%;transform:scaleX(0);animation:lvCsBarra 9.6s linear infinite;animation-delay:calc(var(--i) * 2.4s)}
@keyframes lvCsBarra{0%{transform:scaleX(0)}25%{transform:scaleX(1)}25.01%,100%{transform:scaleX(1)}}
#auth-gate .c-ret .rot{color:#f2c66b}
#auth-gate .c-ret .sl{position:absolute;left:16px;right:16px;top:58px;bottom:14px;display:grid;align-content:center;opacity:0;animation:lvCsSlide 9.6s ease infinite;animation-delay:calc(var(--i) * 2.4s)}
@keyframes lvCsSlide{0%{opacity:0;transform:translateX(14px)}4%,22%{opacity:1;transform:none}26%,100%{opacity:0;transform:translateX(-14px)}}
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
#auth-gate .c-deb .op .rbar i{display:block;height:100%;width:0;border-radius:9px;background:linear-gradient(90deg,color-mix(in srgb,var(--acc) 62%,#ffd6a3),var(--acc));animation:lvCsEnche 1.7s cubic-bezier(.3,.7,.3,1) both;animation-delay:var(--dl)}
#auth-gate .c-deb .op.voto{animation:lvCsVoto .6s ease 3.3s both}
@keyframes lvCsVoto{to{border-color:var(--acc);background:color-mix(in srgb,var(--acc) 9%,var(--panel))}}
#auth-gate .c-deb .op .sv{grid-column:2/4;display:none}
#auth-gate .c-deb .eu{display:inline-flex;align-items:center;gap:4px;margin-left:6px;padding:1px 7px;border-radius:99px;background:var(--acc);color:var(--on-acc,#fff);font-size:9.5px;font-weight:900;vertical-align:1px;animation:lvCsVem .4s ease 3.5s both}

/* ---------- formulário com a cara do app ---------- */
#auth-gate > .box{position:relative;align-self:center;justify-self:center;box-sizing:border-box;width:min(420px,100% - 4rem)!important;max-width:420px!important;margin:2.5rem auto!important;
  padding:2rem 2rem 1.5rem!important;background:var(--panel)!important;border:1px solid var(--line)!important;border-radius:20px!important;
  box-shadow:0 1px 2px rgba(0,0,0,.18),0 24px 60px -30px rgba(0,0,0,.6)!important;font-family:'Nunito',system-ui,sans-serif}
html:not([data-theme="dark"]) #auth-gate > .box{box-shadow:0 1px 2px rgba(60,35,10,.05),0 8px 22px rgba(60,35,10,.06),0 30px 60px -30px rgba(60,35,10,.22)!important}
#auth-gate .gate-brand{display:none!important}
#auth-gate .box .form{display:grid;gap:.85rem}
#auth-gate .box .form > *{margin-top:0!important;margin-bottom:0!important}
#auth-gate .box h3{font:700 1.75rem/1.15 Georgia,'Times New Roman',serif!important;letter-spacing:-.01em;margin:0!important;color:var(--ink)}
#auth-gate .box .form > p.hint:not(.lv-msg):not(.lv-cs-sub){display:none!important}
#auth-gate .box .form > p.lv-cs-sub{display:block;margin:-.45rem 0 .35rem!important;font-size:.95rem;font-weight:600;line-height:1.5;color:var(--ink-2)}
#auth-gate .lv-cs-sub span + span,#auth-gate .form:has(> label:not(.hidden) input[name=name]) .lv-cs-sub span:first-child{display:none}
#auth-gate .form:has(> label:not(.hidden) input[name=name]) .lv-cs-sub span + span{display:inline}
#auth-gate .form:has(> button.hidden) .lv-cs-sub{display:none!important}
#auth-gate .box .form > label:not(.lv-rem){display:grid;gap:.35rem;font-size:.8rem;font-weight:800;color:var(--ink-2)}
#auth-gate .box .form > label.hidden{display:none!important}
#auth-gate .box input:not([type=checkbox]){box-sizing:border-box;width:100%;min-height:3rem!important;padding:.7rem .8rem;border:1.5px solid var(--line)!important;border-radius:14px!important;
  background:color-mix(in srgb,var(--ink) 5%,var(--panel))!important;color:var(--ink)!important;font:600 .98rem 'Nunito',system-ui,sans-serif!important;box-shadow:none!important;transition:border-color .15s,box-shadow .15s}
#auth-gate .box input[name=handle]{padding-left:1.7rem!important}
#auth-gate .box input:not([type=checkbox]):hover{border-color:color-mix(in srgb,var(--ink-2) 55%,var(--line))!important}
#auth-gate .box input:not([type=checkbox]):focus{border-color:var(--acc)!important;box-shadow:0 0 0 3px color-mix(in srgb,var(--acc) 22%,transparent)!important;outline:none!important}
#auth-gate .box .form small.hint{font-size:.76rem;font-weight:600!important;color:var(--ink-2)}
#auth-gate .box .lv-eye{background:transparent!important;border:0!important;box-shadow:none!important;color:var(--ink-2)!important;min-height:0!important}
#auth-gate .box .lv-eye:hover{background:color-mix(in srgb,var(--ink) 7%,transparent)!important;color:var(--ink)!important}
#auth-gate .box .form > label.lv-rem{display:flex;align-items:center;gap:.55rem;font-size:.88rem;font-weight:800;color:var(--ink)}
#auth-gate .box input[type=checkbox]{accent-color:var(--acc);border-color:color-mix(in srgb,var(--ink) 30%,var(--line))!important}
#auth-gate .box input[type=checkbox]:checked{background-color:var(--acc)!important;border-color:var(--acc)!important}
#auth-gate .box :is(input[type=checkbox],button,a):focus-visible{outline:2px solid var(--acc)!important;outline-offset:2px}
#auth-gate .box .form > p.hint.lv-msg{min-height:1.2em;margin:-.35rem 0 -.2rem!important;font-size:.85rem}
#auth-gate .box .form > p.hint.lv-msg:empty{min-height:0;margin:-.5rem 0 0!important}
#auth-gate .box .form > button.primary{min-height:3.1rem;border:0!important;border-radius:16px!important;background:linear-gradient(135deg,color-mix(in srgb,var(--acc) 62%,#ffd6a3),var(--acc))!important;
  color:var(--on-acc,#fff)!important;font:900 1rem 'Nunito',system-ui,sans-serif!important;box-shadow:0 8px 18px color-mix(in srgb,var(--acc) 32%,transparent)!important;cursor:pointer;transition:filter .15s,transform .15s}
#auth-gate .box .form > button.primary:hover{filter:brightness(1.05);transform:translateY(-1px)}
#auth-gate .box .form > button:not(.primary):not(.lv-notme):not(.lv-eye){min-height:3rem;border:1.5px solid var(--line)!important;border-radius:16px!important;background:var(--panel)!important;
  color:var(--ink)!important;font:800 .95rem 'Nunito',system-ui,sans-serif!important;box-shadow:none!important;cursor:pointer;transition:border-color .15s,background .15s}
#auth-gate .box .form > button:not(.primary):not(.lv-notme):not(.lv-eye):hover{border-color:color-mix(in srgb,var(--acc) 50%,var(--line))!important;background:color-mix(in srgb,var(--ink) 4%,var(--panel))!important}
#auth-gate .box .form > button.hidden{display:none!important}
#auth-gate .box .form > button.lv-notme{width:auto!important;justify-self:start;min-height:0!important;padding:.2rem 0!important;background:none!important;border:0!important;box-shadow:none!important;color:var(--acc)!important;font-size:.88rem;font-weight:800;text-decoration:underline;text-underline-offset:3px}
#auth-gate .box > .lv-cs-nota{display:flex;align-items:flex-start;gap:.6rem;margin:1.1rem 0 0;padding:.7rem .85rem;border-radius:14px;border:1px solid var(--line);background:color-mix(in srgb,var(--ink) 3%,var(--panel));font-size:.84rem;line-height:1.45;color:var(--ink-2)}
#auth-gate .box > .lv-cs-nota b{color:var(--ink);font-weight:900}
#auth-gate .box > .lv-cs-nota svg{width:18px;height:18px;flex:none;margin-top:.1rem;fill:none;stroke:var(--acc);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
#auth-gate .box:has(> .form > label:not(.hidden) input[name=name]) > .lv-cs-nota,#auth-gate .box:has(> .form > button.hidden) > .lv-cs-nota{display:none}
#auth-gate .box > .lv-cs-legal{display:block;margin:1.1rem 0 0;padding-top:.95rem;border-top:1px solid var(--line);text-align:center;font-size:.84rem}
#auth-gate .box > .lv-cs-legal a{color:var(--acc);text-decoration:underline;text-underline-offset:3px;font-weight:800;border-radius:4px}
#auth-gate .box > .lv-cs-legal a:hover{filter:brightness(1.12)}
#auth-gate .box:has(> .form > label:not(.hidden) input[name=name]){margin:1.5rem auto!important;padding-top:1.6rem!important}
}
@media (min-width:1100px) and (prefers-reduced-motion:reduce){
#auth-gate .lv-cs *,#auth-gate .lv-cs *::before,#auth-gate .lv-cs *::after{animation-duration:1ms!important;animation-delay:0s!important;animation-iteration-count:1!important;transition:none!important}
#auth-gate .lv-cs-st.cur::after{display:none}
#auth-gate .lv-cs-slot{animation:none!important}
#auth-gate .c-ret .sl{opacity:0!important}#auth-gate .c-ret .sl.s0{opacity:1!important;transform:none!important}
}`;

  // versões anteriores saem: estilo removido, observadores desligados, enfeites escondidos
  ['lv-fx-css', 'lv-ceu-css', 'lv-gal-css', 'lv-pc-css', 'lv-dst-css', 'lv-cst-css', 'lv-hf-css'].forEach((id) => document.getElementById(id)?.remove());
  ['__lvFxObs', '__lvCeuObs'].forEach((k) => { try { if (window[k] && window[k].disconnect) window[k].disconnect(); } catch {} });
  if (window.__lvHfInt) { clearInterval(window.__lvHfInt); window.__lvHfInt = null; }
  { let st = document.getElementById('lv-cs-css'); if (!st) { st = document.createElement('style'); st.id = 'lv-cs-css'; document.head.append(st); } st.textContent = CSS; }

  // céu de fundo
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  let estrelas = ''; for (let i = 0; i < 120; i++) { const x = (rnd() * 1000).toFixed(1), y = (rnd() * 1000).toFixed(1), r = (rnd() < .86 ? .5 + rnd() * .7 : 1.3 + rnd() * .7).toFixed(2), o = (.15 + rnd() * .5).toFixed(2); estrelas += `<circle class="${rnd() < .16 ? 'tw' : ''}" cx="${x}" cy="${y}" r="${r}" opacity="${o}"/>`; }
  const CEU = `<svg class="lv-cs-ceu" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${estrelas}</svg>`;

  // constelação: 10 estrelas (em % do painel), uma por diferencial
  const ST = [[51, 8], [45.5, 17], [53, 26], [46, 35], [54.5, 43], [47.5, 51], [53, 60], [45, 69], [52, 79], [47, 90]];
  const ORD = [0, 1, 9, 2, 3, 4, 6, 7, 5, 8]; // ordem dos cartões (Órbita, Meta, Debate, Spoiler, Conjunta, Ressaca, Empréstimos, Ecos, Níveis, Retrospectiva)
  // caminho que a constelação desenha: s0→s1→…→s9 (com ramos curtos)
  const SEG = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9]];
  const FIOS = '<div class="lv-cs-fios" aria-hidden="true">' + SEG.map(([a, b]) => `<i class="gu" data-a="${a}" data-b="${b}"></i>`).join('')
    + SEG.map(([a, b]) => `<i class="fio" data-a="${a}" data-b="${b}" data-to="${b}"></i>`).join('') + '</div>';
  const STARS = ST.map(([x, y], i) => `<i class="lv-cs-st" data-i="${i}" style="left:${x}%;top:${y}%"></i>`).join('');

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
      <div class="lr" style="align-items:flex-start;margin-top:9px">${cv('e', 30, 'Dom Casmurro').replace('class="lcv', 'style="width:52px" class="lcv')}<div class="gw"><span class="pl">${I.livro.replace('<svg', '<svg width="12" height="12"')}Lendo · 82%</span>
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
    ['eco', 'Ecos da sessão', `<span class="tm">24:56<small>de 25 min</small></span>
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
  const ABA = { orb: 'Hoje', met: 'Hoje', spo: 'Comunidade', jun: 'Ler junto', res: 'Avaliação', niv: 'Avaliação', emp: 'Jornada', eco: 'Sessão', ret: 'Jornada', deb: 'Comunidade' };
  const CARDS = C.map(([id, rot, html], i) => `<figure class="lv-cs-c c-${id}${id === 'eco' || id === 'ret' ? ' sky' : ''}" data-i="${i}" aria-hidden="true"><figcaption class="rot">${rot}<span class="tag">${ABA[id]}</span></figcaption>${html}</figure>`).join('');
  const SLOTS = ['a', 'b', 'c'];

  // ---------- ciclo: uma estrela acende a cada PASSO ms ----------
  const PASSO = 3400;
  const S = window.__lvCs || (window.__lvCs = { t: 0, n: 0, raf: [] });
  const reduz = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { return false; } };
  const largo = () => { try { return matchMedia('(min-width:1100px)').matches; } catch { return true; } };
  const contar = (card, imediato) => { card.querySelectorAll('[data-to]').forEach((el) => {
    const to = +el.dataset.to, from = +el.dataset.from, d = +el.dataset.d, t = +el.dataset.t, s = el.dataset.s || '';
    if (imediato) { el.textContent = to + s; return; }
    el.textContent = from + s; const t0 = performance.now() + d;
    const f = (now) => { if (!card.classList.contains('vis')) return; const p = Math.min(1, Math.max(0, (now - t0) / t)); const e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(from + (to - from) * e) + s; if (p < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f); }); };
  const alturas = (a) => { if (a.__alt) return a.__alt; const g = a.querySelector('.lv-cs-guarda'); if (!g) return [330, 300];
    g.classList.add('mede'); const hs = [...g.querySelectorAll('.lv-cs-c')].map((c) => c.offsetHeight).filter(Boolean).sort((x, y) => y - x); g.classList.remove('mede');
    if (hs.length === C.length) a.__alt = hs; return hs.length >= 2 ? hs : [330, 300]; };
  const escala = (a) => { const r0 = a.getBoundingClientRect(); if (!r0.width) return; const hs = alturas(a), h1 = hs[0] * 1.04, h2 = (hs[0] + hs[1]) * 1.04;
    const cab = a.querySelector('.lv-cs-cab'), cb = cab ? cab.getBoundingClientRect().bottom - r0.top : 300;
    const k = Math.max(.72, Math.min(1.3, r0.width / 760, (r0.height * .885 - 28) / h2, (r0.height * .93 - cb - 22) / h1)); a.style.setProperty('--k', k.toFixed(3));
    const p = a.querySelector('.lv-cs-palco'), r = p ? p.getBoundingClientRect() : r0;
    a.querySelectorAll('.lv-cs-fios i').forEach((l) => { const [x1, y1] = ST[+l.dataset.a], [x2, y2] = ST[+l.dataset.b];
      const X1 = x1 * r.width / 100, Y1 = y1 * r.height / 100, dx = (x2 - x1) * r.width / 100, dy = (y2 - y1) * r.height / 100;
      l.style.cssText = `left:${X1.toFixed(1)}px;top:${Y1.toFixed(1)}px;width:${Math.hypot(dx, dy).toFixed(1)}px;--ang:${(Math.atan2(dy, dx) * 180 / Math.PI).toFixed(2)}deg`; }); };
  const mostrar = (a, i, slot, imediato, pos) => {
    const card = a.querySelector(`.lv-cs-c[data-i="${i}"]`), sl = a.querySelector(`.lv-cs-slot.${slot}`); if (!card || !sl) return;
    // o que ocupava o lugar se recolhe
    let saiu = false;
    sl.querySelectorAll('.lv-cs-c.vis:not(.out)').forEach((v) => { if (v === card) return; saiu = true; v.classList.remove('in', 'cur'); v.classList.add('out');
      setTimeout(() => { v.classList.remove('out', 'vis'); if (v.parentNode === sl && !v.classList.contains('vis')) a.querySelector('.lv-cs-guarda').append(v); }, 760); });
    a.querySelectorAll('.lv-cs-c.cur').forEach((v) => v.classList.remove('cur'));
    card.classList.remove('in', 'out', 'vis'); sl.append(card); card.classList.add('vis');
    const k = parseFloat(a.style.getPropertyValue('--k')) || 1, st = a.querySelector(`.lv-cs-st[data-i="${pos}"]`);
    card.classList.toggle('ja', !!imediato); card.classList.toggle('tarde', saiu && !imediato);
    if (st && !imediato) { const rs = st.getBoundingClientRect(), rc = card.getBoundingClientRect();
      card.style.setProperty('--fx', ((rs.left + rs.width / 2 - (rc.left + rc.width / 2)) / k).toFixed(1) + 'px');
      card.style.setProperty('--fy', ((rs.top + rs.height / 2 - (rc.top + rc.height / 2)) / k).toFixed(1) + 'px'); }
    void card.offsetWidth; if (!imediato) card.classList.add('in'); card.classList.add('cur');
    contar(card, imediato);
  };
  const acender = (a, i) => {
    a.querySelectorAll('.lv-cs-st.cur').forEach((s) => s.classList.remove('cur'));
    const st = a.querySelector(`.lv-cs-st[data-i="${i}"]`); if (st) st.classList.add('on', 'cur');
    a.querySelectorAll(`.lv-cs-fios .fio[data-to="${i}"]`).forEach((l) => l.classList.add('on'));
  };
  const passo = (a, imediato) => {
    const n = S.n++, pos = n % ORD.length, i = ORD[pos], slot = SLOTS[n % 3];
    if (n % ORD.length === 0 && n > 0) { // volta ao começo: a constelação apaga devagar e recomeça
      a.classList.add('zera'); setTimeout(() => { a.querySelectorAll('.lv-cs-st.on').forEach((s) => s.classList.remove('on', 'cur')); a.querySelectorAll('.lv-cs-fios .fio').forEach((l) => l.classList.remove('on')); requestAnimationFrame(() => requestAnimationFrame(() => a.classList.remove('zera'))); }, 900);
      setTimeout(() => { acender(a, pos); mostrar(a, i, slot, false, pos); }, 950); return;
    }
    acender(a, pos); mostrar(a, i, slot, imediato, pos);
  };
  const parar = () => { clearTimeout(S.t); S.t = 0; };
  const rodar = () => { parar(); const a = document.querySelector('#auth-gate > .lv-cs');
    if (!a || !a.isConnected || a.__pausa || document.hidden || !largo() || reduz()) return;
    const tick = () => { if (!a.isConnected || a.__pausa || document.hidden || !largo()) { S.t = 0; return; } passo(a); S.t = setTimeout(tick, PASSO); };
    S.t = setTimeout(tick, PASSO); };
  const iniciar = (a) => {
    escala(a); S.n = 0;
    if (reduz()) { // sem movimento: constelação inteira acesa e três cartões parados no estado final
      a.querySelectorAll('.lv-cs-st').forEach((s) => s.classList.add('on')); a.querySelectorAll('.lv-cs-fios .fio').forEach((l) => l.classList.add('on'));
      [[0, 'a', 0], [1, 'b', 1], [9, 'c', 2]].forEach(([i, s, p]) => mostrar(a, i, s, true, p)); a.querySelectorAll('.lv-cs-c.cur').forEach((v) => v.classList.remove('cur')); return;
    }
    // primeira imagem já completa: três cartões prontos; o ciclo começa depois
    [0, 1, 2].forEach(() => passo(a, true)); a.querySelectorAll('.lv-cs-c.cur').forEach((v) => v.classList.remove('cur'));
    a.querySelectorAll('.lv-cs-st.cur').forEach((x) => x.classList.remove('cur')); rodar();
  };
  if (!S.ouvintes) { S.ouvintes = true;
    document.addEventListener('visibilitychange', () => { if (document.hidden) parar(); else rodar(); });
    try { matchMedia('(min-width:1100px)').addEventListener('change', (e) => { const a = document.querySelector('#auth-gate > .lv-cs'); if (e.matches && a) { if (a.querySelector('.lv-cs-c.vis')) { escala(a); rodar(); } else iniciar(a); } else parar(); }); } catch {}
    addEventListener('resize', () => { const a = document.querySelector('#auth-gate > .lv-cs'); if (a) escala(a); }, { passive: true });
  }

  const formDo = (g) => g.querySelector(':scope > .box > .form');
  const montar = () => {
    const g = document.getElementById('auth-gate');
    if (!g) { parar(); return; }
    g.querySelectorAll(':scope > .lv-fx, .lv-fx-sub, .lv-fx-legal').forEach((x) => x.remove());
    if (!g.querySelector(':scope > .lv-cs')) {
      const a = document.createElement('aside'); a.className = 'lv-cs'; a.setAttribute('aria-label', 'Livroverso');
      a.innerHTML = CEU + '<div class="lv-cs-palco">' + FIOS + STARS
        + SLOTS.map((s) => `<div class="lv-cs-slot ${s}" aria-hidden="true"></div>`).join('')
        + `<div class="lv-cs-guarda" hidden aria-hidden="true">${CARDS}</div>`
        + '<div class="lv-cs-cab"><div class="lv-cs-logo" role="img" aria-label="Livroverso"></div><p class="lv-cs-eb">Organizador de leituras</p><h1>Cada leitura<br>acende uma<br><em>estrela.</em></h1></div></div>';
      a.addEventListener('mouseenter', () => { a.__pausa = true; parar(); });
      a.addEventListener('mouseleave', () => { a.__pausa = false; rodar(); });
      g.prepend(a);
      requestAnimationFrame(() => { if (a.isConnected && largo()) iniciar(a); });
      try { document.fonts.ready.then(() => { if (a.isConnected && largo()) escala(a); }); } catch {}
    }
    const box = g.querySelector(':scope > .box'), form = formDo(g);
    if (form) {
      const h3 = form.querySelector(':scope > h3'); if (h3 && !h3.hasAttribute('aria-level')) h3.setAttribute('aria-level', '2');
      if (h3 && !form.querySelector(':scope > .lv-cs-sub')) {
        const s = document.createElement('p'); s.className = 'hint lv-cs-sub';
        s.innerHTML = '<span>Que bom ter você de volta.</span><span>Comece sua biblioteca em poucos passos.</span>';
        h3.after(s);
      }
    }
    if (box && !box.querySelector(':scope > .lv-cs-nota')) {
      const nt = document.createElement('p'); nt.className = 'lv-cs-nota';
      nt.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 3v11M7.5 9.5 12 14l4.5-4.5M4 15v4.5h16V15"/></svg><span><b>Já usava outro app?</b> Depois de entrar, traga seu histórico do Goodreads ou do StoryGraph.</span>';
      box.append(nt);
    }
    if (box && !box.querySelector(':scope > .lv-cs-legal')) {
      const l = document.createElement('p'); l.className = 'lv-cs-legal';
      l.innerHTML = '<a href="privacidade.html" target="_blank" rel="noopener">Privacidade</a>';
      box.append(l);
    }
    if (box) { // nota e Privacidade ficam depois do formulário, nessa ordem
      const nt = box.querySelector(':scope > .lv-cs-nota'), l = box.querySelector(':scope > .lv-cs-legal');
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
    if (g && g.__lvCsObs !== true) { g.__lvCsObs = true; new MutationObserver((ms) => { if (ms.some((m) => !(m.target.closest && m.target.closest('.lv-cs')))) tudo(); }).observe(g, { childList: true, subtree: true }); }
  } catch (err) { console.warn(err); } }); };
  if (!window.__lvCsObs) { window.__lvCsObs = new MutationObserver(tudo); window.__lvCsObs.observe(document.body, { childList: true }); }
  tudo();
}
