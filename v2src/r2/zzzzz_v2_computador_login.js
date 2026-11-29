// ---------- Login no computador, desenho D "Vitrine com celular" (aprovado em 28/11) ----------
// A partir de 1100px: marca no alto à esquerda ("O universo de quem lê."), a janela do computador com a Biblioteca ao fundo,
// um celular com telas reais do app e, ao lado, o verbo enorme de cada etapa com a linha de benefício. No alto, as barras dos
// 3 atos (LEIA 1-2, JUNTO 3-5, SEU 6). As 6 etapas giram sozinhas a cada ~4 s (troca suave, só transform e opacity); clicar numa
// barra ou num ato leva para ela; mouse em cima ou aba escondida pausam; sem movimento no sistema, fica parado na etapa 2 (ecos).
// Embaixo: chips e o QR de verdade para instalar no celular. À direita, o formulário num cartão claro (papel) ou escuro (noite).
// Paleta fixa da marca (ameixa, âmbar e creme): temas claros usam PAPEL, temas escuros (data-theme="dark") usam NOITE.
// As telas são carregadas só no computador e só quando o login aparece; a primeira entra logo, as outras depois.
// Não recria nem renomeia campos ou botões: só acrescenta elementos ao redor, reestiliza e troca textos visíveis no computador.
// Abaixo de 1100px nada muda (só o texto do @ deixa de ter gênero, em qualquer tela).
{ const CSS = `
#auth-gate > aside:not(.lv-lg){display:none!important}
#auth-gate > .lv-lg,#auth-gate .lv-lg-sub,#auth-gate .lv-lg-nota,#auth-gate .lv-lg-termos{display:none}
#auth-gate .lv-rc,#auth-gate .lv-rc-sub,#auth-gate .lv-rc-nota,#auth-gate .lv-rc-legal,#auth-gate .lv-fx-sub,#auth-gate .lv-fx-legal,#auth-gate .lv-cs-sub,#auth-gate .lv-cs-nota,#auth-gate .lv-cs-legal,#auth-gate .box [class*="-legal"],#auth-gate .lv-ceu-nota{display:none!important}
#auth-gate .box .form > p[class*="lv-"][class*="-sub"]:not(.lv-lg-sub){display:none!important}
@media (min-width:1100px){
/* paleta PAPEL (temas claros) */
#auth-gate.gate{--lg-bg:#FBF6EC;--lg-bg2:#F8F0E0;--lg-ink:#3A0B42;--lg-ink2:rgba(58,11,66,.64);--lg-ink3:rgba(58,11,66,.40);
  --lg-amb:#B26A00;--lg-amb2:#F09800;--lg-card:#FFFCF6;--lg-line:rgba(58,11,66,.12);--lg-field:#FFFFFF;--lg-fieldline:rgba(58,11,66,.18);
  --lg-btn:#3A0B42;--lg-btnink:#FBF6EC;--lg-track:rgba(58,11,66,.13);--lg-done:rgba(58,11,66,.55);
  --lg-glow:radial-gradient(60% 55% at 38% 52%,rgba(240,152,0,.13),rgba(240,152,0,0) 70%);
  --lg-win:0 30px 70px -28px rgba(58,11,66,.30);--lg-cardsh:0 30px 80px -40px rgba(58,11,66,.25);--lg-ctash:0 14px 28px -14px rgba(58,11,66,.6);
  --lg-phsh:0 60px 90px -40px rgba(30,8,36,.55),0 30px 50px -30px rgba(30,8,36,.45),0 0 0 1px rgba(0,0,0,.35);--lg-winop:.9;
  --lg-sans:Inter,'Segoe UI',system-ui,-apple-system,Roboto,sans-serif;--lg-serif:Fraunces,Georgia,'Times New Roman',serif;
  /* variáveis do app usadas por peças do formulário (Entrar como, Lembrar, força da senha) */
  --bg:var(--lg-bg);--panel:var(--lg-card);--line:var(--lg-fieldline);--ink:var(--lg-ink);--ink-2:var(--lg-ink2);--acc:var(--lg-amb);--on-acc:#fff;
  color-scheme:light;color:var(--lg-ink);display:block!important;padding:0!important;overflow:hidden!important;
  background:var(--lg-glow),linear-gradient(180deg,var(--lg-bg) 0%,var(--lg-bg2) 100%)!important;font-family:var(--lg-sans);-webkit-font-smoothing:antialiased}
/* paleta NOITE (temas escuros) */
html[data-theme="dark"] #auth-gate.gate{--lg-bg:#18151C;--lg-bg2:#1E1A23;--lg-ink:#F8F0E0;--lg-ink2:rgba(248,240,224,.66);--lg-ink3:rgba(248,240,224,.38);
  --lg-amb:#F5A000;--lg-amb2:#F5A000;--lg-card:#211D27;--lg-line:rgba(248,240,224,.10);--lg-field:#18151C;--lg-fieldline:rgba(248,240,224,.16);
  --lg-btn:#F8F0E0;--lg-btnink:#18151C;--lg-track:rgba(248,240,224,.14);--lg-done:rgba(248,240,224,.62);
  --lg-glow:radial-gradient(55% 50% at 38% 52%,rgba(245,160,0,.10),rgba(245,160,0,0) 70%);
  --lg-win:0 30px 70px -28px rgba(0,0,0,.8);--lg-cardsh:0 30px 80px -40px rgba(0,0,0,.8);--lg-ctash:0 14px 28px -14px rgba(0,0,0,.8);
  --lg-phsh:0 60px 100px -40px rgba(0,0,0,.95),0 0 0 1px rgba(255,255,255,.07),0 0 80px -20px rgba(245,160,0,.10);--lg-winop:.78;
  --on-acc:#18151C;color-scheme:dark}
#auth-gate .gate-brand{display:none!important}
/* ---------- lado visual ---------- */
#auth-gate > .lv-lg{display:block;position:absolute;left:0;top:0;height:100%;width:calc(var(--sr,60%) + var(--cm,36px) - 4px);overflow:hidden;text-align:left;color:var(--lg-ink);font-family:var(--lg-sans)}
#auth-gate .lv-lg *{box-sizing:border-box}
#auth-gate .lv-lg-brand{position:absolute;left:var(--gx);top:46px;display:flex;flex-direction:column;gap:10px;z-index:3}
#auth-gate .lv-lg-brand img{height:46px;width:auto;display:block}
#auth-gate .lv-lg-brand p{margin:0;font-family:var(--lg-serif);font-style:italic;font-weight:400;font-size:21px;line-height:1.2;letter-spacing:-.005em;color:var(--lg-ink2)}
/* atos */
#auth-gate .lv-lg-acts{position:absolute;left:var(--ax);width:var(--aw);top:44px;display:flex;gap:22px;z-index:3}
#auth-gate .lv-lg-act{display:flex;flex-direction:column;gap:2px;min-width:0}
#auth-gate .lv-lg .an{all:unset;box-sizing:border-box;align-self:flex-start;padding:8px 6px 6px 0;font:700 11.5px/1 var(--lg-sans)!important;letter-spacing:.22em;color:var(--lg-ink3);cursor:pointer;transition:color .2s;white-space:nowrap}
#auth-gate .lv-lg-act.on .an{color:var(--lg-ink)}
#auth-gate .lv-lg .an .pt{display:none;width:5px;height:5px;border-radius:50%;background:var(--lg-amb2);margin-left:8px;vertical-align:2px}
#auth-gate .lv-lg-act.on .an .pt{display:inline-block}
#auth-gate .lv-lg .an:focus-visible,#auth-gate .lv-lg .bt:focus-visible{outline:2px solid var(--lg-amb);outline-offset:2px;border-radius:4px}
#auth-gate .lv-lg-bars{display:flex;gap:4px}
#auth-gate .lv-lg .bt{all:unset;box-sizing:border-box;flex:1;display:block;padding:7px 0;cursor:pointer;min-height:0!important}
#auth-gate .lv-lg .bt i{display:block;height:4px;border-radius:4px;background:var(--lg-track);position:relative;overflow:hidden;transition:background-color .3s}
#auth-gate .lv-lg .bt:hover i{background:var(--lg-done)}
#auth-gate .lv-lg .bt.d i{background:var(--lg-done)}
#auth-gate .lv-lg .bt i::after{content:'';position:absolute;inset:0;background:var(--lg-amb2);border-radius:4px;transform-origin:0 50%;transform:scaleX(0)}
#auth-gate .lv-lg .bt.c i{background:var(--lg-track)}
#auth-gate .lv-lg .bt.c i::after{transform:scaleX(var(--p,0))}
/* janela do computador ao fundo */
#auth-gate .lv-lg-win{position:absolute;left:var(--wx);top:var(--wy);width:var(--ww);border-radius:12px;overflow:hidden;background:var(--lg-card);
  box-shadow:var(--lg-win),0 0 0 1px var(--lg-line);opacity:var(--lg-winop);z-index:1}
#auth-gate .lv-lg-win .bar{height:30px;display:flex;align-items:center;gap:6px;padding:0 12px;background:color-mix(in srgb,var(--lg-bg2) 70%,var(--lg-card));border-bottom:1px solid var(--lg-line)}
#auth-gate .lv-lg-win .bar u{width:9px;height:9px;border-radius:50%;background:var(--lg-ink3);opacity:.55;text-decoration:none;flex:none}
#auth-gate .lv-lg-win .bar span{margin:0 auto;transform:translateX(-18px);height:18px;border-radius:6px;padding:0 14px;display:flex;align-items:center;gap:6px;font:500 10.5px/1 var(--lg-sans);color:var(--lg-ink2);background:var(--lg-card);border:1px solid var(--lg-line);white-space:nowrap}
#auth-gate .lv-lg-win img{display:block;width:100%;height:auto;aspect-ratio:1100/688;background:var(--lg-bg2)}
#auth-gate .lv-lg.sem-win .lv-lg-win{display:none}
/* celular */
#auth-gate .lv-lg-phone{position:absolute;left:var(--px);top:var(--py);width:var(--pw);height:var(--ph);border-radius:calc(var(--pw) * .165);z-index:2;
  background:linear-gradient(145deg,#4a4650 0%,#1d1b21 22%,#121115 60%,#3b3840 100%);padding:3px;box-shadow:var(--lg-phsh)}
#auth-gate .lv-lg-phone .rim{width:100%;height:100%;border-radius:calc(var(--pw) * .157);background:#050506;padding:var(--bz);position:relative}
#auth-gate .lv-lg-phone .scr{width:100%;height:100%;border-radius:calc(var(--pw) * .128);overflow:hidden;position:relative;background:#000;isolation:isolate}
#auth-gate .lv-lg-phone .scr img{position:absolute;left:0;bottom:0;width:var(--sw);height:var(--ih);display:block;object-fit:cover;opacity:0;transform:translate3d(0,14px,0);transition:opacity .7s ease,transform .8s cubic-bezier(.2,.8,.2,1);will-change:opacity,transform}
#auth-gate .lv-lg-phone .scr img.on{opacity:1;transform:none;transition-delay:.32s}
#auth-gate .lv-lg-phone .scr img.out{opacity:0;transform:translate3d(0,-14px,0);transition:opacity .3s ease,transform .4s ease}
#auth-gate .lv-lg-phone .sb{position:absolute;left:0;right:0;top:0;height:var(--sbh);display:flex;justify-content:space-between;align-items:center;padding:0 9% 0 11%;font:600 calc(var(--pw) * .042)/1 var(--lg-sans);letter-spacing:-.01em;background:var(--sbg,#F7F0E4);color:var(--sink,#16121a);transition:background-color .7s ease,color .7s ease;z-index:2}
#auth-gate .lv-lg-phone .sb svg{height:calc(var(--pw) * .033);width:auto;display:block}
#auth-gate .lv-lg-phone .sb .r{display:flex;gap:calc(var(--pw) * .014);align-items:center}
#auth-gate .lv-lg-phone .isl{position:absolute;top:calc(var(--pw) * .032);left:50%;transform:translateX(-50%);width:31%;height:calc(var(--pw) * .088);border-radius:99px;background:#000;z-index:3}
#auth-gate .lv-lg-phone .gl{position:absolute;inset:0;border-radius:inherit;background:linear-gradient(120deg,rgba(255,255,255,.07) 0%,rgba(255,255,255,0) 35%);pointer-events:none;z-index:4}
#auth-gate .lv-lg-phone .sbt{position:absolute;width:3px;background:linear-gradient(90deg,#2a282e,#56525b);border-radius:2px}
/* verbo */
#auth-gate .lv-lg-verb{position:absolute;left:var(--vx);width:var(--vw);top:0;bottom:0;z-index:2}
#auth-gate .lv-lg-verb .vb{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;gap:22px;opacity:0;transform:translate3d(0,16px,0);transition:opacity .6s ease,transform .8s cubic-bezier(.2,.8,.2,1);pointer-events:none}
#auth-gate .lv-lg-verb .vb.on{opacity:1;transform:none;transition-delay:.34s}
#auth-gate .lv-lg-verb .vb.out{opacity:0;transform:translate3d(0,-16px,0);transition:opacity .3s ease,transform .4s ease;transition-delay:0s}
#auth-gate .lv-lg-verb .n{font:600 12px/1 var(--lg-sans);letter-spacing:.22em;color:var(--lg-amb);white-space:pre}
#auth-gate .lv-lg-verb .h{margin:0;font-family:var(--lg-serif);font-weight:500;font-size:var(--vf,70px);letter-spacing:-.022em;line-height:.96;color:var(--lg-ink);font-variation-settings:"opsz" 144;white-space:nowrap}
#auth-gate .lv-lg-verb .h em{font-style:normal;color:var(--lg-amb2)}
#auth-gate .lv-lg-verb .p{margin:0;font:400 19px/1.45 var(--lg-sans);color:var(--lg-ink2);max-width:var(--bw,360px)}
/* rodapé: chips e QR */
#auth-gate .lv-lg-foot{position:absolute;left:var(--fx);bottom:var(--fb);width:var(--fw);display:flex;flex-direction:column;gap:18px;z-index:2}
#auth-gate .lv-lg-chips{display:flex;flex-wrap:wrap;align-items:center;row-gap:6px;white-space:nowrap}
#auth-gate .lv-lg-chips span{font:500 12.5px/1 var(--lg-sans);color:var(--lg-ink2)}
#auth-gate .lv-lg-chips span+span::before{content:'';display:inline-block;width:4px;height:4px;border-radius:50%;background:var(--lg-amb2);margin:0 10px;vertical-align:2px}
#auth-gate .lv-lg.estreito .lv-lg-chips span{font-size:11.5px}
#auth-gate .lv-lg.estreito .lv-lg-chips span+span::before{margin:0 7px}
#auth-gate .lv-lg-qr{display:flex;gap:14px;align-items:center}
#auth-gate .lv-lg-qr .code{width:68px;height:68px;padding:6px;border-radius:12px;background:#FFFDF8;box-shadow:0 0 0 1px var(--lg-line);flex:none}
#auth-gate .lv-lg-qr .code svg{display:block;width:100%;height:100%}
#auth-gate .lv-lg-qr b{display:block;font:600 14px/1.3 var(--lg-sans);color:var(--lg-ink)}
#auth-gate .lv-lg-qr small{display:block;font:400 12.5px/1.4 var(--lg-sans);color:var(--lg-ink2);margin-top:3px}
/* ---------- formulário ---------- */
#auth-gate > .box{position:absolute!important;right:var(--cm,36px);top:var(--cm,36px);bottom:var(--cm,36px);width:var(--cw,404px)!important;max-width:none!important;margin:0!important;
  box-sizing:border-box;display:flex;flex-direction:column;justify-content:safe center;overflow:auto;overscroll-behavior:contain;
  padding:28px var(--cp,46px)!important;border-radius:28px!important;border:0!important;background:var(--lg-card)!important;
  box-shadow:0 0 0 1px var(--lg-line),var(--lg-cardsh)!important;color:var(--lg-ink);font-family:var(--lg-sans);text-align:left;z-index:4}
#auth-gate .box .form{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:0 12px!important;align-content:start}
#auth-gate .box .form > *{grid-column:1/-1}
/* criar conta: nome e @ lado a lado; a dica do @ ocupa a largura toda embaixo dos dois */
#auth-gate .box .form > label:has(> input[name=name]){grid-column:1;align-self:start}
#auth-gate .box .form > label:has(input[name=handle]){grid-column:2;position:relative;margin-bottom:54px!important}
#auth-gate .box .form > label:has(input[name=handle]) small.hint{position:absolute;right:0;top:100%;width:calc(200% + 12px);margin-top:6px!important}
#auth-gate .box .form > *{margin-top:0;margin-bottom:0}
#auth-gate .box h3{margin:0!important;font-family:var(--lg-serif)!important;font-weight:500!important;font-size:38px!important;letter-spacing:-.012em;line-height:1.05!important;font-variation-settings:"opsz" 144;color:var(--lg-ink)!important}
#auth-gate .box .form > p.hint:not(.lv-msg):not(.lv-lg-sub){display:none!important}
#auth-gate .box .form > p.lv-lg-sub{display:block;margin:10px 0 28px!important;font:400 15px/1.45 var(--lg-sans)!important;color:var(--lg-ink2)!important}
#auth-gate .lv-lg-sub .cr,#auth-gate .form:has(> label:not(.hidden) input[name=name]) .lv-lg-sub .en{display:none}
#auth-gate .form:has(> label:not(.hidden) input[name=name]) .lv-lg-sub .cr{display:inline}
#auth-gate .form:has(> button.hidden) .lv-lg-sub{display:none!important}
/* gancho para o "Continuar com Google" (ainda não existe login com Google): o botão e a linha "ou com e-mail" entram aqui, antes dos campos */
#auth-gate .box .form > label:not(.lv-rem){display:block;margin:0 0 16px!important;font:600 12.5px/1 var(--lg-sans)!important;color:var(--lg-ink2)!important}
#auth-gate .box .form > label.hidden,#auth-gate .box .form > label[hidden]{display:none!important}
#auth-gate .box .form > label > input,#auth-gate .box .form > label > span{margin-top:8px!important}
#auth-gate .box .form > label > span{display:block}
#auth-gate .box input:not([type=checkbox]){box-sizing:border-box;display:block;width:100%;height:50px;min-height:50px!important;padding:0 16px!important;border:1px solid var(--lg-fieldline)!important;border-radius:14px!important;
  background:var(--lg-field)!important;color:var(--lg-ink)!important;caret-color:var(--lg-amb);font:400 15px/1.2 var(--lg-sans)!important;box-shadow:none!important;transition:border-color .15s,box-shadow .15s}
#auth-gate .box input::placeholder{color:var(--lg-ink3)!important;opacity:1}
#auth-gate .box input[name=handle]{padding-left:1.8rem!important}
#auth-gate .box input[name=password]{padding-right:88px!important}
#auth-gate .box input:not([type=checkbox]):hover{border-color:color-mix(in srgb,var(--lg-ink) 32%,transparent)!important}
#auth-gate .box input:not([type=checkbox]):focus{border-color:var(--lg-amb)!important;box-shadow:0 0 0 3px color-mix(in srgb,var(--lg-amb2) 22%,transparent)!important;outline:none!important}
#auth-gate .box input:-webkit-autofill{-webkit-text-fill-color:var(--lg-ink);-webkit-box-shadow:0 0 0 40px var(--lg-field) inset!important}
#auth-gate .box .form label small.hint{margin-top:6px!important;font:500 12px/1.4 var(--lg-sans)!important;color:var(--lg-ink2)!important}
#auth-gate .box .lv-eye{width:auto!important;height:36px!important;right:8px!important;padding:0 8px!important;background:transparent!important;border:0!important;box-shadow:none!important;color:var(--lg-amb)!important;min-height:0!important;border-radius:8px!important}
#auth-gate .box .lv-eye svg{display:none}
#auth-gate .box .lv-eye::after{content:'Mostrar';font:600 13px/1 var(--lg-sans)}
#auth-gate .box .lv-eye[aria-pressed="true"]::after{content:'Ocultar'}
#auth-gate .box .lv-eye:hover{background:color-mix(in srgb,var(--lg-amb2) 10%,transparent)!important}
#auth-gate .box .form > .lv-str{margin:-8px 0 14px!important;font:600 12px/1.2 var(--lg-sans)!important}
#auth-gate .box .form > .lv-str[hidden]{display:none!important}
#auth-gate .box .form > label.lv-rem{display:flex!important;align-items:center;gap:10px;margin:-2px 0 14px!important;min-height:0;font:500 13.5px/1.2 var(--lg-sans)!important;color:var(--lg-ink2)!important;cursor:pointer}
#auth-gate .box input[type=checkbox]{-webkit-appearance:none!important;appearance:none!important;box-sizing:border-box;width:18px!important;height:18px!important;margin:0!important;flex:none;border-radius:5px!important;border:1.5px solid var(--lg-fieldline)!important;background:var(--lg-field)!important;cursor:pointer;transition:background-color .15s,border-color .15s}
#auth-gate .box input[type=checkbox]:checked{border-color:var(--lg-btn)!important;background:var(--lg-btn) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23FBF6EC' stroke-width='3.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m5 12.5 4.5 4.5L19 7.5'/%3E%3C/svg%3E") center/12px no-repeat!important}
html[data-theme="dark"] #auth-gate .box input[type=checkbox]:checked{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2318151C' stroke-width='3.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m5 12.5 4.5 4.5L19 7.5'/%3E%3C/svg%3E")!important}
#auth-gate .box :is(input[type=checkbox],button,a):focus-visible{outline:2px solid var(--lg-amb)!important;outline-offset:2px}
#auth-gate .box .form > p.hint.lv-msg{margin:0 0 10px!important;font:500 13.5px/1.4 var(--lg-sans)!important;color:var(--lg-ink)!important}
#auth-gate .box .form > p.hint.lv-msg:empty{display:none}
#auth-gate .box .lv-gmsg{margin:0 0 18px!important;padding:10px 14px;border-radius:12px;background:color-mix(in srgb,var(--lg-amb2) 12%,var(--lg-card));color:var(--lg-ink);font:600 13.5px/1.4 var(--lg-sans)}
#auth-gate .box .form > button{display:flex;width:100%;align-items:center;justify-content:center;cursor:pointer;box-sizing:border-box}
#auth-gate .box .form > button:not(.primary):not(.lv-notme):not(.lv-eye){display:block;text-align:center}
#auth-gate .box .form > button.primary{margin-top:6px!important;height:54px;min-height:54px!important;border:0!important;border-radius:14px!important;background:var(--lg-btn)!important;color:var(--lg-btnink)!important;
  font:600 16px/1 var(--lg-sans)!important;letter-spacing:.005em;box-shadow:var(--lg-ctash)!important;transition:filter .15s,transform .15s}
#auth-gate .box .form > button.primary:hover{filter:brightness(1.12);transform:translateY(-1px)}
html[data-theme="dark"] #auth-gate .box .form > button.primary:hover{filter:brightness(.94)}
#auth-gate .box .form > button:not(.primary):not(.lv-notme):not(.lv-eye){margin-top:22px!important;height:auto;min-height:0!important;padding:4px 0!important;border:0!important;background:none!important;box-shadow:none!important;
  font:500 14px/1.2 var(--lg-sans)!important;color:var(--lg-ink2)!important}
#auth-gate .box .form > button:not(.primary):not(.lv-notme):not(.lv-eye) b{font-weight:600;color:var(--lg-amb)}
#auth-gate .box .form > button:not(.primary):not(.lv-notme):not(.lv-eye):hover b{text-decoration:underline;text-underline-offset:3px}
#auth-gate .box .form > button.hidden{display:none!important}
#auth-gate .box .form > .lv-who{margin:0 0 6px!important;border-color:var(--lg-fieldline);background:color-mix(in srgb,var(--lg-amb2) 7%,var(--lg-card));border-radius:14px}
#auth-gate .box .form > .lv-who{cursor:pointer;transition:border-color .15s,background-color .15s}
#auth-gate .box .form > .lv-who:hover,#auth-gate .box .form > .lv-who:focus-visible{border-color:var(--lg-amb)!important;outline:none}
#auth-gate .box .form > .lv-who .av{background:var(--lg-btn);color:var(--lg-btnink)}
#auth-gate .box .form > button.lv-notme{width:auto!important;display:inline-flex;margin:0 0 14px!important;min-height:0!important;padding:4px 0!important;background:none!important;border:0!important;box-shadow:none!important;color:var(--lg-amb)!important;font:600 13px/1.2 var(--lg-sans)!important;text-decoration:underline;text-underline-offset:3px}
#auth-gate .box .form > .lv-lg-termos{display:block;margin:14px 0 0!important;text-align:center;font:400 12px/1.5 var(--lg-sans);color:var(--lg-ink2)}
#auth-gate .lv-lg-termos a{color:var(--lg-ink2);text-decoration:underline;text-underline-offset:2px}
#auth-gate .lv-lg-termos a:hover{color:var(--lg-ink)}
#auth-gate .lv-lg-termos .cr,#auth-gate .form:has(> label:not(.hidden) input[name=name]) .lv-lg-termos .en{display:none}
#auth-gate .form:has(> label:not(.hidden) input[name=name]) .lv-lg-termos .cr{display:inline}
#auth-gate .box > .lv-lg-nota{display:flex;gap:12px;align-items:center;margin:30px 0 0;padding:16px 18px;border-radius:16px;background:color-mix(in srgb,var(--lg-amb2) 8%,transparent);border:1px dashed color-mix(in srgb,var(--lg-amb) 40%,transparent)}
#auth-gate .box > .lv-lg-nota svg{flex:none;width:34px;height:34px}
#auth-gate .box > .lv-lg-nota b{display:block;font:600 13.5px/1.3 var(--lg-sans);color:var(--lg-ink)}
#auth-gate .box > .lv-lg-nota small{display:block;font:500 13px/1.3 var(--lg-sans);color:var(--lg-amb);margin-top:3px}
#auth-gate .box:has(> .form > button.hidden) > .lv-lg-nota{display:none}
/* telas baixas: o cartão aperta os espaços antes de rolar */
@media (max-height:860px){
  #auth-gate .box h3{font-size:34px!important}
  #auth-gate .box .form > p.lv-lg-sub{margin:8px 0 20px!important}
  #auth-gate .box .form > label:not(.lv-rem){margin-bottom:12px!important}
  #auth-gate .box .form > label:has(input[name=handle]){margin-bottom:50px!important}
  #auth-gate .box input:not([type=checkbox]){height:46px;min-height:46px!important}
  #auth-gate .box .form > button.primary{height:50px;min-height:50px!important}
  #auth-gate .box .form > button:not(.primary):not(.lv-notme):not(.lv-eye){margin-top:14px!important}
  #auth-gate .box > .lv-lg-nota{margin-top:18px;padding:12px 16px}
}
@media (max-height:760px){
  #auth-gate > .box{padding-top:20px!important;padding-bottom:20px!important}
  #auth-gate .box h3{font-size:31px!important}
  #auth-gate .box .form > p.lv-lg-sub{margin:6px 0 14px!important}
  #auth-gate .box input:not([type=checkbox]){height:44px;min-height:44px!important}
  #auth-gate .box .form > label > input,#auth-gate .box .form > label > span{margin-top:6px!important}
  #auth-gate .box .form > label:not(.lv-rem){margin-bottom:10px!important}
  #auth-gate .box .form > label:has(input[name=handle]){margin-bottom:46px!important}
  #auth-gate .box .form > label.lv-rem{margin-bottom:10px!important}
  #auth-gate .box .form > button.primary{height:48px;min-height:48px!important}
  #auth-gate .box .form > .lv-lg-termos{margin-top:10px!important}
  #auth-gate .box .form > button:not(.primary):not(.lv-notme):not(.lv-eye){margin-top:10px!important}
  #auth-gate .box > .lv-lg-nota{margin-top:14px;padding:10px 14px}
}
@media (prefers-reduced-motion:reduce){
  #auth-gate .lv-lg-phone .scr img,#auth-gate .lv-lg-verb .vb,#auth-gate .lv-lg-phone .sb,#auth-gate .lv-lg .bt i{transition:none!important}
}
}`;

  // versões anteriores saem: estilo removido, observadores e relógios desligados
  ['lv-cs-css', 'lv-fx-css', 'lv-ceu-css', 'lv-gal-css', 'lv-pc-css', 'lv-dst-css', 'lv-cst-css', 'lv-hf-css', 'lv-rc-css'].forEach((id) => document.getElementById(id)?.remove());
  ['__lvFxObs', '__lvCeuObs', '__lvCsObs', '__lvRcObs'].forEach((k) => { try { if (window[k] && window[k].disconnect) window[k].disconnect(); window[k] = null; } catch {} });
  if (window.__lvHfInt) { clearInterval(window.__lvHfInt); window.__lvHfInt = null; }
  try { if (window.__lvCs) clearTimeout(window.__lvCs.t); } catch {}
  try { if (window.__lvRc && window.__lvRc.raf) cancelAnimationFrame(window.__lvRc.raf); } catch {}
  { let st = document.getElementById('lv-lg-css'); if (!st) { st = document.createElement('style'); st.id = 'lv-lg-css'; document.head.append(st); } st.textContent = CSS; }

  // ---------- conteúdo ----------
  // as 6 etapas (textos do desenho D); tela = img/login_tela_<nn>_<claro|escuro>.webp; cor da barra de status = topo da tela
  const P = [
    ['Programe<br>o prazo', 'O app diz quantas páginas por dia, e recalcula se você adiantar.', ['rgb(245,239,228)', 1], ['rgb(15,13,11)', 0]],
    ['Acompanhe<br>os ecos', 'Frases e reações dos amigos naquela página.', ['rgb(57,41,104)', 0], ['rgb(57,41,104)', 0]],
    ['Leia com<br>amigos', 'Cada um no seu ritmo, todos no mesmo livro.', ['rgb(245,239,228)', 1], ['rgb(15,13,11)', 0]],
    ['Avalie sem<br>spoiler', 'O que vem depois da sua página fica escondido até você chegar lá.', ['rgb(245,239,228)', 1], ['rgb(15,13,11)', 0]],
    ['Compartilhe<br>nos stories', 'Inspire seus amigos a ler também.', ['rgb(25,19,62)', 0], ['rgb(25,19,62)', 0]],
    ['Amou? Peça<br>de presente', 'Sua lista de desejos, e amigos que te presenteiam em segredo.', ['rgb(245,239,228)', 1], ['rgb(15,13,11)', 0]],
  ];
  const ATOS = [['LEIA', 0, 1], ['JUNTO', 2, 4], ['SEU', 5, 5]];
  const DUR = 4200, PARADA = 1; // ~4 s por etapa; sem movimento no sistema, fica na etapa 2 (ecos)
  const escuro = () => document.documentElement.dataset.theme === 'dark';
  const tema = () => (escuro() ? 'escuro' : 'claro');
  const tela = (i, t) => `img/login_tela_${String(i + 1).padStart(2, '0')}_${t}.webp`;
  // QR de verdade para https://beagyn03.github.io/bear-app/ (correção H; o selo âmbar cobre só o miolo 7x7)
  const QR = `<svg viewBox="-.5 -.5 38 38" role="img" aria-label="QR para instalar o Livroverso no celular" shape-rendering="crispEdges"><path fill="#2A0A30" d="M0 0h7v1h-7zM8 0h1v1h-1zM11 0h4v1h-4zM17 0h1v1h-1zM19 0h2v1h-2zM22 0h2v1h-2zM25 0h2v1h-2zM30 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM9 1h2v1h-2zM12 1h2v1h-2zM16 1h1v1h-1zM19 1h1v1h-1zM21 1h1v1h-1zM23 1h1v1h-1zM26 1h1v1h-1zM28 1h1v1h-1zM30 1h1v1h-1zM36 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM8 2h2v1h-2zM11 2h1v1h-1zM14 2h3v1h-3zM18 2h1v1h-1zM20 2h2v1h-2zM23 2h1v1h-1zM26 2h1v1h-1zM28 2h1v1h-1zM30 2h1v1h-1zM32 2h3v1h-3zM36 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM10 3h2v1h-2zM13 3h2v1h-2zM16 3h1v1h-1zM18 3h1v1h-1zM21 3h1v1h-1zM24 3h2v1h-2zM28 3h1v1h-1zM30 3h1v1h-1zM32 3h3v1h-3zM36 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM8 4h2v1h-2zM12 4h1v1h-1zM17 4h2v1h-2zM21 4h1v1h-1zM23 4h1v1h-1zM25 4h1v1h-1zM30 4h1v1h-1zM32 4h3v1h-3zM36 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM9 5h1v1h-1zM11 5h1v1h-1zM14 5h1v1h-1zM16 5h1v1h-1zM18 5h3v1h-3zM23 5h4v1h-4zM28 5h1v1h-1zM30 5h1v1h-1zM36 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h1v1h-1zM24 6h1v1h-1zM26 6h1v1h-1zM28 6h1v1h-1zM30 6h7v1h-7zM8 7h1v1h-1zM11 7h2v1h-2zM14 7h1v1h-1zM16 7h1v1h-1zM21 7h2v1h-2zM24 7h2v1h-2zM27 7h2v1h-2zM5 8h2v1h-2zM11 8h3v1h-3zM15 8h8v1h-8zM24 8h1v1h-1zM26 8h1v1h-1zM28 8h1v1h-1zM30 8h1v1h-1zM32 8h1v1h-1zM34 8h1v1h-1zM36 8h1v1h-1zM1 9h1v1h-1zM3 9h2v1h-2zM8 9h3v1h-3zM13 9h2v1h-2zM19 9h1v1h-1zM21 9h1v1h-1zM23 9h1v1h-1zM25 9h2v1h-2zM28 9h1v1h-1zM30 9h2v1h-2zM34 9h1v1h-1zM2 10h1v1h-1zM6 10h3v1h-3zM10 10h1v1h-1zM14 10h5v1h-5zM20 10h3v1h-3zM25 10h4v1h-4zM30 10h1v1h-1zM32 10h2v1h-2zM35 10h2v1h-2zM2 11h2v1h-2zM5 11h1v1h-1zM8 11h2v1h-2zM13 11h1v1h-1zM15 11h2v1h-2zM18 11h2v1h-2zM26 11h1v1h-1zM30 11h4v1h-4zM35 11h2v1h-2zM2 12h1v1h-1zM6 12h1v1h-1zM10 12h2v1h-2zM15 12h1v1h-1zM17 12h1v1h-1zM19 12h1v1h-1zM23 12h2v1h-2zM27 12h2v1h-2zM30 12h2v1h-2zM36 12h1v1h-1zM0 13h3v1h-3zM4 13h2v1h-2zM9 13h3v1h-3zM13 13h1v1h-1zM17 13h2v1h-2zM20 13h1v1h-1zM22 13h1v1h-1zM24 13h2v1h-2zM27 13h3v1h-3zM31 13h1v1h-1zM34 13h1v1h-1zM0 14h1v1h-1zM3 14h2v1h-2zM6 14h1v1h-1zM9 14h1v1h-1zM14 14h2v1h-2zM18 14h1v1h-1zM20 14h1v1h-1zM22 14h1v1h-1zM27 14h1v1h-1zM30 14h2v1h-2zM33 14h1v1h-1zM35 14h2v1h-2zM0 15h1v1h-1zM2 15h1v1h-1zM4 15h2v1h-2zM7 15h1v1h-1zM9 15h3v1h-3zM23 15h2v1h-2zM27 15h2v1h-2zM30 15h1v1h-1zM33 15h4v1h-4zM2 16h1v1h-1zM6 16h5v1h-5zM12 16h1v1h-1zM14 16h1v1h-1zM24 16h4v1h-4zM30 16h3v1h-3zM34 16h1v1h-1zM36 16h1v1h-1zM0 17h1v1h-1zM3 17h3v1h-3zM7 17h1v1h-1zM11 17h1v1h-1zM23 17h2v1h-2zM26 17h4v1h-4zM33 17h1v1h-1zM0 18h3v1h-3zM6 18h4v1h-4zM11 18h2v1h-2zM14 18h1v1h-1zM22 18h1v1h-1zM25 18h4v1h-4zM31 18h1v1h-1zM36 18h1v1h-1zM5 19h1v1h-1zM8 19h2v1h-2zM13 19h2v1h-2zM22 19h1v1h-1zM26 19h4v1h-4zM31 19h3v1h-3zM36 19h1v1h-1zM2 20h2v1h-2zM5 20h2v1h-2zM10 20h1v1h-1zM12 20h2v1h-2zM25 20h2v1h-2zM30 20h3v1h-3zM34 20h3v1h-3zM4 21h2v1h-2zM8 21h6v1h-6zM22 21h2v1h-2zM27 21h2v1h-2zM31 21h2v1h-2zM34 21h2v1h-2zM0 22h2v1h-2zM3 22h4v1h-4zM8 22h1v1h-1zM10 22h1v1h-1zM14 22h1v1h-1zM16 22h2v1h-2zM20 22h3v1h-3zM24 22h1v1h-1zM27 22h1v1h-1zM30 22h1v1h-1zM33 22h4v1h-4zM0 23h3v1h-3zM4 23h1v1h-1zM7 23h3v1h-3zM13 23h1v1h-1zM17 23h1v1h-1zM20 23h1v1h-1zM23 23h1v1h-1zM26 23h2v1h-2zM29 23h3v1h-3zM35 23h2v1h-2zM2 24h1v1h-1zM6 24h2v1h-2zM10 24h1v1h-1zM13 24h1v1h-1zM16 24h3v1h-3zM23 24h1v1h-1zM25 24h2v1h-2zM28 24h6v1h-6zM35 24h2v1h-2zM0 25h2v1h-2zM5 25h1v1h-1zM8 25h5v1h-5zM14 25h3v1h-3zM18 25h3v1h-3zM24 25h1v1h-1zM26 25h1v1h-1zM28 25h3v1h-3zM35 25h1v1h-1zM0 26h1v1h-1zM2 26h1v1h-1zM6 26h2v1h-2zM9 26h1v1h-1zM12 26h1v1h-1zM15 26h1v1h-1zM18 26h2v1h-2zM25 26h1v1h-1zM30 26h4v1h-4zM35 26h2v1h-2zM0 27h1v1h-1zM3 27h2v1h-2zM7 27h1v1h-1zM9 27h1v1h-1zM13 27h1v1h-1zM15 27h1v1h-1zM18 27h2v1h-2zM22 27h1v1h-1zM24 27h1v1h-1zM26 27h2v1h-2zM29 27h1v1h-1zM31 27h1v1h-1zM34 27h1v1h-1zM36 27h1v1h-1zM0 28h1v1h-1zM2 28h1v1h-1zM6 28h2v1h-2zM11 28h3v1h-3zM15 28h1v1h-1zM17 28h1v1h-1zM22 28h1v1h-1zM24 28h3v1h-3zM28 28h7v1h-7zM8 29h1v1h-1zM10 29h3v1h-3zM14 29h1v1h-1zM19 29h1v1h-1zM21 29h3v1h-3zM28 29h1v1h-1zM32 29h2v1h-2zM0 30h7v1h-7zM12 30h4v1h-4zM17 30h1v1h-1zM19 30h5v1h-5zM25 30h1v1h-1zM28 30h1v1h-1zM30 30h1v1h-1zM32 30h3v1h-3zM36 30h1v1h-1zM0 31h1v1h-1zM6 31h1v1h-1zM8 31h4v1h-4zM14 31h3v1h-3zM19 31h2v1h-2zM22 31h1v1h-1zM27 31h2v1h-2zM32 31h2v1h-2zM35 31h2v1h-2zM0 32h1v1h-1zM2 32h3v1h-3zM6 32h1v1h-1zM9 32h3v1h-3zM14 32h1v1h-1zM16 32h2v1h-2zM20 32h1v1h-1zM23 32h10v1h-10zM34 32h3v1h-3zM0 33h1v1h-1zM2 33h3v1h-3zM6 33h1v1h-1zM10 33h3v1h-3zM15 33h1v1h-1zM17 33h3v1h-3zM22 33h1v1h-1zM26 33h2v1h-2zM30 33h1v1h-1zM0 34h1v1h-1zM2 34h3v1h-3zM6 34h1v1h-1zM10 34h1v1h-1zM12 34h1v1h-1zM15 34h11v1h-11zM28 34h2v1h-2zM31 34h1v1h-1zM36 34h1v1h-1zM0 35h1v1h-1zM6 35h1v1h-1zM11 35h1v1h-1zM13 35h1v1h-1zM17 35h4v1h-4zM22 35h2v1h-2zM28 35h1v1h-1zM30 35h1v1h-1zM32 35h2v1h-2zM36 35h1v1h-1zM0 36h7v1h-7zM10 36h1v1h-1zM12 36h3v1h-3zM16 36h2v1h-2zM22 36h1v1h-1zM24 36h1v1h-1zM26 36h3v1h-3zM33 36h1v1h-1zM36 36h1v1h-1z"/><rect x="15.6" y="15.6" width="5.8" height="5.8" rx="1.3" fill="#F09800" shape-rendering="geometricPrecision"/><path d="M17.3 20.1l1.2-3.2 1.2 3.2" fill="none" stroke="#FFFDF8" stroke-width=".6" stroke-linecap="round" stroke-linejoin="round" shape-rendering="geometricPrecision"/></svg>`;
  const SB = `<span>9:41</span><span class="r"><svg viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1" fill="currentColor"/><rect x="5" y="5.5" width="3" height="6.5" rx="1" fill="currentColor"/><rect x="10" y="3" width="3" height="9" rx="1" fill="currentColor"/><rect x="15" y="0" width="3" height="12" rx="1" fill="currentColor"/></svg>
    <svg viewBox="0 0 16 12"><path d="M8 11.5l2.3-2.6a3.3 3.3 0 0 0-4.6 0z M8 2.2a9.6 9.6 0 0 1 6.9 2.9l-1.5 1.6A7.5 7.5 0 0 0 8 4.4 7.5 7.5 0 0 0 2.6 6.7L1.1 5.1A9.6 9.6 0 0 1 8 2.2zm0 3.6a5.9 5.9 0 0 1 4.3 1.8l-1.5 1.6A3.8 3.8 0 0 0 8 8a3.8 3.8 0 0 0-2.8 1.2L3.7 7.6A5.9 5.9 0 0 1 8 5.8z" fill="currentColor"/></svg>
    <svg viewBox="0 0 27 12"><rect x=".5" y=".5" width="23" height="11" rx="3.2" fill="none" stroke="currentColor" opacity=".45"/><rect x="2" y="2" width="17" height="8" rx="2" fill="currentColor"/><path d="M25 4v4a2 2 0 0 0 0-4z" fill="currentColor" opacity=".5"/></svg></span>`;
  const ROT = (i) => `Etapa ${i + 1} de ${P.length}: ${P[i][0].replace('<br>', ' ')}`;
  const ACTS = ATOS.map(([n, a, z]) => `<div class="lv-lg-act" data-a="${a}" data-z="${z}" style="flex:${z - a + 1}"><button type="button" class="an" data-go="${a}">${n}<span class="pt" aria-hidden="true"></span></button><div class="lv-lg-bars">`
    + Array.from({ length: z - a + 1 }, (_, k) => `<button type="button" class="bt" data-go="${a + k}" aria-label="${ROT(a + k)}"><i></i></button>`).join('') + '</div></div>').join('');
  const VB = '<div class="vb"><span class="n"></span><p class="h"></p><p class="p"></p></div>';
  const ASIDE = '<div class="lv-lg-brand"><img class="lv-lg-logo" alt="Livroverso" width="483" height="220"><p>O universo de quem lê.</p></div>'
    + `<nav class="lv-lg-acts" aria-label="Etapas do Livroverso">${ACTS}</nav>`
    + '<div class="lv-lg-win" aria-hidden="true"><div class="bar"><u></u><u></u><u></u><span><svg width="9" height="10" viewBox="0 0 9 10"><rect x="1" y="4.5" width="7" height="5" rx="1.2" fill="currentColor" opacity=".6"/><path d="M2.6 4.6V3.2a1.9 1.9 0 0 1 3.8 0v1.4" fill="none" stroke="currentColor" stroke-width="1.1" opacity=".6"/></svg>livroverso.app/biblioteca</span></div><img class="desk" alt="" width="1100" height="688"></div>'
    + `<div class="lv-lg-phone" aria-hidden="true"><div class="rim"><div class="scr"><div class="sb">${SB}</div><div class="isl"></div><img alt="" class="on"><img alt=""><div class="gl"></div></div></div>`
    + '<i class="sbt" style="left:-2px;top:17%;height:5%"></i><i class="sbt" style="left:-2px;top:25%;height:8.5%"></i><i class="sbt" style="left:-2px;top:35%;height:8.5%"></i><i class="sbt" style="right:-2px;top:28%;height:12%"></i></div>'
    + `<div class="lv-lg-verb" aria-live="off">${VB}${VB}</div>`
    + `<div class="lv-lg-foot"><div class="lv-lg-chips"><span>Goodreads em 1 minuto</span><span>Edições brasileiras</span><span>Comece grátis</span></div>`
    + `<div class="lv-lg-qr"><div class="code">${QR}</div><div><b>Leve a estante no bolso.</b><small>Aponte a câmera e instale direto do navegador.</small></div></div></div>`;

  // ---------- estado e movimento ----------
  const S = window.__lvLg || (window.__lvLg = { i: PARADA, t: 0, raf: 0 });
  const reduz = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { return false; } };
  const largo = () => { try { return matchMedia('(min-width:1100px)').matches; } catch { return true; } };
  const aside = () => document.querySelector('#auth-gate > .lv-lg');
  // fontes: Fraunces já é usada pelo app (títulos e retrospectiva); aqui só o peso 500 com tamanho ótico, pedido uma vez e só no computador
  const fontes = () => { if (document.getElementById('lv-lg-fonts')) return; const l = document.createElement('link'); l.id = 'lv-lg-fonts'; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;1,9..144,400&display=swap'; document.head.append(l);
    try { document.fonts.load('500 80px Fraunces').then(() => { const a = aside(); if (a) medir(a); }).catch(() => {}); } catch {} };
  // imagens: a etapa atual e a janela entram logo; as outras telas do tema são pré-carregadas depois
  const pre = {};
  const preCarrega = () => { const t = tema(); if (pre[t]) return; pre[t] = true;
    const vai = () => P.forEach((_, i) => { const im = new Image(); im.decoding = 'async'; im.src = tela(i, t); });
    if ('requestIdleCallback' in window) requestIdleCallback(vai, { timeout: 2500 }); else setTimeout(vai, 1200); };
  const pinta = (a) => { // tema: logo, janela e tela atual
    const t = tema(); if (a.__tema === t) return; a.__tema = t;
    a.querySelector('.lv-lg-logo').src = t === 'escuro' ? 'img/logo_escuro.webp' : 'img/logo_claro.webp';
    const d = a.querySelector('.lv-lg-win img'); if (!a.classList.contains('sem-win')) d.src = `img/login_desk_${t}.webp`; else d.removeAttribute('src');
    const on = a.querySelector('.scr img.on'); on.onload = () => { on.onload = null; preCarrega(); }; on.src = tela(S.i, t);
    statusBar(a, S.i); };
  const statusBar = (a, i) => { const [bg, inkEsc] = P[i][escuro() ? 3 : 2]; const sb = a.querySelector('.sb'); sb.style.setProperty('--sbg', bg); sb.style.setProperty('--sink', inkEsc ? '#16121a' : '#ffffff'); };
  const textoVb = (vb, i) => { vb.querySelector('.n').textContent = `${String(i + 1).padStart(2, '0')} / ${String(P.length).padStart(2, '0')}`;
    vb.querySelector('.h').innerHTML = P[i][0] + '<em>.</em>'; vb.querySelector('.p').textContent = P[i][1]; };
  const barras = (a) => { a.querySelectorAll('.bt').forEach((b) => { const k = +b.dataset.go; b.classList.toggle('d', k < S.i); b.classList.toggle('c', k === S.i);
      if (k === S.i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
    a.querySelectorAll('.lv-lg-act').forEach((x) => x.classList.toggle('on', S.i >= +x.dataset.a && S.i <= +x.dataset.z));
    progresso(a); };
  const progresso = (a) => { const c = a.querySelector('.bt.c'); if (c) c.style.setProperty('--p', reduz() ? '.62' : Math.min(1, S.t / DUR).toFixed(4)); };
  // troca suave: a camada que entra começa um pouco abaixo e transparente; a que sai sobe e some
  const entra = (el) => { el.classList.remove('out', 'on'); el.style.transition = 'none'; void el.offsetWidth; el.style.transition = ''; el.classList.add('on'); };
  const ir = (a, n, suave = true) => {
    n = ((n % P.length) + P.length) % P.length; const t = tema();
    const vbs = [...a.querySelectorAll('.vb')], vOn = vbs.find((v) => v.classList.contains('on')) || vbs[0], vOff = vbs.find((v) => v !== vOn);
    const ims = [...a.querySelectorAll('.scr img')], iOn = ims.find((x) => x.classList.contains('on')) || ims[0], iOff = ims.find((x) => x !== iOn);
    S.i = n; S.t = 0; barras(a);
    if (!suave || reduz()) { textoVb(vOn, n); vOn.classList.add('on'); vOff.classList.remove('on', 'out'); iOn.src = tela(n, t); statusBar(a, n); return; }
    textoVb(vOff, n); vOn.classList.remove('on'); vOn.classList.add('out'); entra(vOff);
    const troca = () => { if (S.i !== n) return; iOn.classList.remove('on'); iOn.classList.add('out'); entra(iOff); statusBar(a, n); };
    iOff.src = tela(n, t); if (iOff.decode) iOff.decode().then(troca, troca); else troca();
  };
  const parar = () => { if (S.raf) cancelAnimationFrame(S.raf); S.raf = 0; };
  const rodar = () => { parar(); const a = aside();
    if (!a || !a.isConnected || a.__pausa || document.hidden || !largo() || reduz()) return;
    let t0 = 0; const f = (now) => { if (!a.isConnected || a.__pausa || document.hidden || !largo()) { S.raf = 0; return; }
      S.t += t0 ? Math.min(100, now - t0) : 0; t0 = now;
      if (S.t >= DUR) ir(a, S.i + 1); else progresso(a);
      S.raf = requestAnimationFrame(f); };
    S.raf = requestAnimationFrame(f); };

  // ---------- medidas (do desenho D: 1920 largo, 1440 médio; abaixo de 1300 some a janela e o celular diminui) ----------
  const medir = (a) => {
    const g = a.parentElement; if (!g || !largo()) return;
    const W = g.clientWidth, H = g.clientHeight; if (!W || !H) return;
    const wide = W >= 1880, est = W < 1300, R = g.style, set = (k, v) => R.setProperty(k, Math.round(v) + 'px');
    const cw = wide ? 452 : est ? 380 : 404, cm = H < 780 ? 20 : wide ? 52 : est ? 28 : 36, cp = wide ? 56 : est ? 38 : 46; set('--cw', cw); set('--cm', cm); set('--cp', cp);
    const gx = wide ? 72 : est ? 40 : 52; set('--gx', gx);
    const sr = W - cw - cm * 2; set('--sr', sr);
    const gap = wide ? 64 : 46;
    const fone = (ph) => { const bz = Math.round(ph * .0145), sh = ph - 2 * bz - 6, sw = Math.round(sh * 390 / 844); return { ph, bz, sh, sw, pw: sw + 2 * bz + 6 }; };
    let F = fone(Math.max(420, Math.min(H - (est ? 190 : 150), wide ? 742 : 700)));
    const px = Math.round(wide ? sr * .372 : est ? gx - 6 : sr * .265);
    const maxPw = sr - px - gap - (est ? 250 : 300); // o verbo precisa de espaço ao lado
    while (F.pw > maxPw && F.ph > 420) F = fone(F.ph - 10);
    const py = Math.round(H - F.ph - 34);
    set('--ph', F.ph); set('--pw', F.pw); set('--bz', F.bz); set('--sw', F.sw); set('--px', px); set('--py', py);
    const sbh = Math.round(F.sw * 44 / 390); set('--sbh', sbh); set('--ih', F.sh - sbh);
    a.classList.toggle('sem-win', est); a.classList.toggle('estreito', !wide);
    const ww = wide ? 640 : 500; set('--ww', ww); set('--wx', wide ? gx : 28); set('--wy', H * (wide ? .235 : .25));
    const vx = px + F.pw + gap, vw = sr - vx - (wide ? 24 : 6); set('--vx', vx); set('--vw', vw);
    const ax = wide ? px : Math.max(px, gx + (est ? 250 : 300)); set('--ax', ax); set('--aw', sr - ax - (wide ? 24 : 6));
    if (wide) { set('--fx', gx); set('--fb', 46); set('--fw', px - gx - 30); } else { set('--fx', vx); set('--fb', 40); set('--fw', sr - vx + cm - 8); }
    set('--bw', Math.min(380, vw));
    // verbo: o maior tamanho em que as 6 frases cabem na coluna (fica igual em todas, sem pular)
    const sp = document.createElement('span'); sp.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;font-family:Fraunces,Georgia,serif;font-weight:500;letter-spacing:-.022em;font-variation-settings:"opsz" 144';
    a.append(sp); let f = wide ? 92 : est ? 60 : 70;
    const cabe = () => { sp.style.fontSize = f + 'px'; return P.every(([v]) => v.split('<br>').every((l) => { sp.textContent = l + '.'; return sp.offsetWidth <= vw; })); };
    while (!cabe() && f > 36) f -= 2; sp.remove(); set('--vf', f);
    pinta(a);
    // a janela do computador nunca encosta no rodapé (selos e QR): sobe e, se preciso, diminui
    const win = a.querySelector('.lv-lg-win'), ft = a.querySelector('.lv-lg-foot');
    if (!est && win && ft) { const top0 = 150, gr = g.getBoundingClientRect(), lim = ft.getBoundingClientRect().top - gr.top - 28, wr = win.getBoundingClientRect(), h = wr.height;
      if (h && wr.top - gr.top + h > lim) { if (lim - h >= top0) set('--wy', lim - h); else { set('--wy', top0); set('--ww', ww * Math.max(.5, (lim - top0) / h)); } } }
  };

  // ---------- formulário: textos do desenho no computador (o celular segue com os textos de sempre) ----------
  const lembrado = () => { try { const r = JSON.parse(localStorage.getItem('lv.lastLogin') || 'null'); return !!(r && r.id); } catch { return false; } };
  const textos = (form) => {
    const nm = form.querySelector('input[name=name]'), h3 = form.querySelector(':scope > h3'), sub = form.querySelector(':scope > button.primary');
    const btns = [...form.querySelectorAll(':scope > button:not(.primary):not(.lv-notme)')], sw = btns[0];
    if (!nm || !h3 || !sub || !sw || sw.classList.contains('hidden')) return; // "Escolha outro @": fica como está
    const cria = !nm.closest('label').classList.contains('hidden'), d = largo();
    const want = d ? [cria ? 'Comece sua estante' : 'Entrar na sua conta', cria ? 'Criar minha estante' : 'Entrar', cria ? 'Já tenho conta · <b>Entrar</b>' : 'Não tenho conta · <b>Criar minha estante</b>']
      : [cria ? 'Criar conta' : 'Entrar na sua conta', cria ? 'Criar conta' : 'Entrar', cria ? 'Já tenho conta: entrar' : 'Não tenho conta: criar uma'];
    if (h3.textContent !== want[0]) h3.textContent = want[0];
    if (sub.textContent !== want[1]) sub.textContent = want[1];
    if (sw.innerHTML !== want[2]) { if (d) sw.innerHTML = want[2]; else sw.textContent = want[2]; }
    const em = form.querySelector('input[name=email]'), pw = form.querySelector('input[name=password]');
    const lbl = pw && pw.closest('label'), tn = lbl && lbl.firstChild && lbl.firstChild.nodeType === 3 ? lbl.firstChild : null;
    if (d) { if (em && em.placeholder !== 'voce@email.com') em.placeholder = 'voce@email.com'; if (pw && pw.placeholder !== 'Mínimo de 8 caracteres') pw.placeholder = 'Mínimo de 8 caracteres'; if (tn && tn.nodeValue !== 'Senha') tn.nodeValue = 'Senha'; }
    else { if (em && em.hasAttribute('placeholder')) em.removeAttribute('placeholder'); if (pw && pw.hasAttribute('placeholder')) pw.removeAttribute('placeholder'); if (tn && tn.nodeValue === 'Senha') tn.nodeValue = 'Senha (8 ou mais caracteres)'; }
  };

  const montar = () => {
    const g = document.getElementById('auth-gate');
    if (!g) { parar(); return; }
    g.querySelectorAll(':scope > .lv-fx, :scope > .lv-cs, :scope > .lv-rc, .lv-fx-sub, .lv-fx-legal, .lv-cs-sub, .lv-cs-nota, .lv-cs-legal, .lv-rc-sub, .lv-rc-nota, .lv-rc-legal').forEach((x) => x.remove());
    const box = g.querySelector(':scope > .box'), form = g.querySelector(':scope > .box > .form');
    if (!form || form.tagName !== 'FORM') return; // só a tela de entrar (não a de sincronização)
    let a = g.querySelector(':scope > .lv-lg');
    if (!a) {
      a = document.createElement('aside'); a.className = 'lv-lg'; a.setAttribute('aria-label', 'Conheça o Livroverso'); a.innerHTML = ASIDE;
      a.addEventListener('click', (ev) => { const b = ev.target.closest && ev.target.closest('[data-go]'); if (!b) return; ir(a, +b.dataset.go); });
      const pausa = (v) => { a.__pausa = v; if (v) parar(); else rodar(); };
      a.addEventListener('mouseenter', () => pausa(true)); a.addEventListener('mouseleave', () => pausa(false));
      a.addEventListener('focusin', () => pausa(true)); a.addEventListener('focusout', (ev) => { if (!a.contains(ev.relatedTarget) && !a.matches(':hover')) pausa(false); });
      g.prepend(a);
      S.i = reduz() ? PARADA : (S.i ?? PARADA); S.t = 0;
      const vb = a.querySelector('.vb'); textoVb(vb, S.i); vb.classList.add('on'); barras(a);
    }
    if (largo()) { if (!a.__ok) { a.__ok = true; fontes(); requestAnimationFrame(() => { if (a.isConnected) { medir(a); rodar(); } }); } }
    // quem chega sem conta lembrada abre em "criar conta" (só no computador; decidido uma vez por tela de entrar)
    if (!form.dataset.lvlgModo) { form.dataset.lvlgModo = '1';
      const nm = form.querySelector('input[name=name]'), sw = [...form.querySelectorAll(':scope > button:not(.primary):not(.lv-notme)')][0];
      if (largo() && !lembrado() && nm && nm.closest('label').classList.contains('hidden') && sw) sw.click(); }
    const h3 = form.querySelector(':scope > h3'); if (h3 && !h3.hasAttribute('aria-level')) h3.setAttribute('aria-level', '2');
    if (h3 && !form.querySelector(':scope > .lv-lg-sub')) {
      const s = document.createElement('p'); s.className = 'hint lv-lg-sub';
      s.innerHTML = '<span class="en">Que bom ter você de volta.</span><span class="cr">Grátis, em menos de um minuto.</span>';
      h3.after(s);
    }
    const prim = form.querySelector(':scope > button.primary');
    if (prim) { let t = form.querySelector(':scope > .lv-lg-termos');
      if (!t) { t = document.createElement('p'); t.className = 'lv-lg-termos';
        t.innerHTML = '<span class="cr">Ao criar sua conta, você aceita a <a href="privacidade.html" target="_blank" rel="noopener">Política de Privacidade</a>.</span><span class="en"><a href="privacidade.html" target="_blank" rel="noopener">Privacidade</a></span>'; }
      if (prim.nextElementSibling !== t) prim.after(t); }
    if (box && !box.querySelector(':scope > .lv-lg-nota')) {
      const nt = document.createElement('p'); nt.className = 'lv-lg-nota';
      nt.innerHTML = '<svg viewBox="0 0 34 34" aria-hidden="true" focusable="false"><rect width="34" height="34" rx="10" fill="var(--lg-amb2)" opacity=".16"/><path d="M17 9v11m0 0l-4.5-4.5M17 20l4.5-4.5M10 24h14" fill="none" stroke="var(--lg-amb)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span><b>Já usa Goodreads ou StoryGraph?</b><small>Traga seu histórico depois de entrar.</small></span>';
      box.append(nt);
    }
    textos(form);
  };
  if (!S.ouvintes) { S.ouvintes = true;
    let rt = 0; const ajusta = () => { clearTimeout(rt); rt = setTimeout(() => { const a = aside(); if (!a) return; const f = a.parentElement.querySelector(':scope > .box > .form');
      if (largo()) { if (!a.__ok) { a.__ok = true; fontes(); } medir(a); if (reduz()) { parar(); ir(a, PARADA, false); } else rodar(); } else parar();
      if (f && f.tagName === 'FORM') textos(f); }, 120); };
    addEventListener('resize', ajusta, { passive: true });
    document.addEventListener('visibilitychange', () => { if (document.hidden) parar(); else rodar(); });
    try { matchMedia('(min-width:1100px)').addEventListener('change', ajusta); matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', ajusta); matchMedia('(prefers-color-scheme: dark)').addEventListener('change', ajusta); } catch {}
    try { new MutationObserver(() => { const a = aside(); if (a && largo()) pinta(a); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] }); } catch {}
  }
  // texto do @ sem gênero, em qualquer tamanho de tela (login e folhas, como a de editar perfil); troca só o texto
  const VELHO = 'É como seus amigos te acham.', NOVO = 'É assim que as pessoas encontram você.';
  const neutro = (raiz) => { if (!raiz || !raiz.textContent || !raiz.textContent.includes('amigos te acham')) return;
    const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT); let t;
    while ((t = w.nextNode())) if (t.nodeValue.includes(VELHO)) t.nodeValue = t.nodeValue.replace(VELHO, NOVO); };
  let agendado = false;
  const tudo = () => { if (agendado) return; agendado = true; queueMicrotask(() => { agendado = false; try {
    montar(); const g = document.getElementById('auth-gate'); neutro(g); document.querySelectorAll('body > .sheet').forEach(neutro);
    if (g && g.__lvLgObs !== true) { g.__lvLgObs = true; new MutationObserver((ms) => { if (ms.some((m) => !(m.target.closest && m.target.closest('.lv-lg')))) tudo(); }).observe(g, { childList: true, subtree: true }); }
  } catch (err) { console.warn(err); } }); };
  if (!window.__lvLgObs) { window.__lvLgObs = new MutationObserver(tudo); window.__lvLgObs.observe(document.body, { childList: true }); }
  tudo();
}
