// ---------- Continuar com Google (28/11) ----------
// Botão oficial do Google (Google Identity Services) no topo do formulário de entrar e de criar conta (#auth-gate), em
// celular e computador, com o divisor "ou com e-mail". O ID token vai para POST /v1/auth/google (bear-api, migração 047),
// que devolve o mesmo formato do /v1/auth/login + created. Daí segue o MESMO caminho de sucesso do login por senha
// (connectSheet › go › finish); conta nova segue o caminho do cadastro (começa do zero, @ automático, primeiro acesso e tour
// por window.bearAfterRegister). Só aparece nas origens autorizadas no Google (site e site de teste); em localhost e na
// bancada fica escondido, para não aparecer erro do Google. Não mexe nos campos nem nos botões do formulário.
{ const CLIENT_ID = '287729817483-4nmc97ij101r0jel7i5m4jtutsd73r3t.apps.googleusercontent.com';
  // no app principal (beagyn03.github.io) o botão volta quando a API do login com Google estiver no ar
  const ORIGINS = ['https://livroverso-teste.beagyn03.workers.dev'];
  const ON = ORIGINS.includes(location.origin);
  let ACC = null; // { email, hasPassword } da conta aberta (GET /v1/me/account); null = ainda não sabe (trata como com senha)
  const st = document.createElement('style'); st.textContent = `
#auth-gate .lv-gg{display:block;margin:.35rem 0 .2rem}
#auth-gate .lv-gg-btn{display:flex;justify-content:center;min-height:44px}
#auth-gate .lv-gg-btn iframe{color-scheme:normal}
#auth-gate .lv-gg-st{margin:.4rem 0 0;font-size:.85rem;font-weight:700;color:var(--ink-2);text-align:center;min-height:0}
#auth-gate .lv-gg-st:empty{display:none}
#auth-gate .lv-gg-st.lv-gg-bad{color:#c0392b;font-weight:800}
#auth-gate .lv-gg-or{display:flex;align-items:center;gap:.7rem;margin:.9rem 0 .7rem;font-size:.8rem;font-weight:700;color:var(--ink-2)}
#auth-gate .lv-gg-or::before,#auth-gate .lv-gg-or::after{content:"";flex:1;height:1px;background:var(--line)}
#auth-gate .form:has(> button.hidden) > .lv-gg{display:none!important}
#auth-gate .lv-gg-only{display:none;margin:.5rem 0 0;font-size:.85rem;font-weight:800;color:var(--ink);text-align:center}
#auth-gate .form.lv-gg-nopw:not(:has(> label:not(.hidden) input[name=name])) .lv-gg-only{display:block}
#auth-gate .form.lv-gg-nopw:not(:has(> label:not(.hidden) input[name=name])) .lv-gg-btn{border-radius:999px;box-shadow:0 0 0 3px var(--lg-amb,var(--acc,#B26A00));width:max-content;margin:0 auto}
@media (min-width:1100px){#auth-gate .box .form > .lv-gg{margin:0 0 4px!important}#auth-gate .box .form > .lv-gg .lv-gg-or{margin:18px 0 16px;font:500 12.5px/1 var(--lg-sans,inherit);color:var(--lg-ink2,var(--ink-2))}
  #auth-gate .box .form > .lv-gg .lv-gg-or::before,#auth-gate .box .form > .lv-gg .lv-gg-or::after{background:var(--lg-line,var(--line))}}
`; if (ON) document.head.append(st); // fora das origens autorizadas o bloco não faz nada

  let gsi = null; // carrega o script do Google uma vez, só quando o login aparece
  const loadGsi = () => gsi || (gsi = new Promise((ok, bad) => {
    if (window.google && google.accounts && google.accounts.id) return ok();
    const s = document.createElement('script'); s.src = 'https://accounts.google.com/gsi/client'; s.async = true; s.defer = true;
    s.onload = () => (window.google && google.accounts && google.accounts.id ? ok() : bad(new Error('gsi')));
    s.onerror = () => { gsi = null; bad(new Error('gsi')); };
    document.head.append(s);
  }));
  let inited = false, busy = false;
  const dark = () => document.documentElement.dataset.theme === 'dark';
  const setSt = (t, bad) => { const e = document.querySelector('#auth-gate .lv-gg-st'); if (e) { e.textContent = t || ''; e.classList.toggle('lv-gg-bad', !!bad); } };
  // o toast mora no app, por baixo do login: o erro aparece também na linha do botão
  const fail = (t) => { setSt(t, true); try { toast(t); } catch {} };

  // lembra o login como o w7 faz no envio do formulário (só e-mail e nome; nunca senha), respeitando a caixa "Lembrar"
  const remember = (acct, first, noPw) => {
    try {
      const ck = document.querySelector('#auth-gate #lv-remember'), keep = !ck || ck.checked;
      if (!keep) { localStorage.setItem('lv.rememberOff', '1'); localStorage.removeItem('lv.lastLogin'); return; }
      localStorage.removeItem('lv.rememberOff');
      localStorage.setItem('lv.lastLogin', JSON.stringify({ id: acct, name: first || '', handle: '', at: Date.now(), via: 'google', noPw: !!noPw }));
    } catch {}
  };

  async function onCredential(resp) {
    if (busy || !resp || !resp.credential) return;
    busy = true; setSt('Entrando… (a primeira vez pode levar até 1 minuto)');
    try {
      const api = String(apiCfg.api || DEFAULT_API).trim().replace(/\/+$/, '');
      let r, d = null;
      try {
        r = await fetch(api + '/v1/auth/google', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ credential: resp.credential }) });
        d = await r.json().catch(() => null);
      } catch { fail('Sem conexão com o servidor. Confira a internet e tente de novo.'); return; }
      if (r.status !== 200 || !d || !d.token) {
        fail(r.status === 409 ? 'Este e-mail já está ligado a outra conta Google.' : r.status === 429 ? 'Muitas tentativas. Espere 1 minuto.' : r.status === 401 ? 'Não foi possível entrar com o Google. Tente de novo.' : 'Não consegui entrar agora. Tente de novo em instantes.');
        return;
      }
      const created = d.created === true;
      const acct = String((d.user && d.user.email) || '').toLowerCase();
      const fullName = String((d.user && d.user.name) || '').trim().slice(0, 40);
      // daqui em diante: o mesmo caminho do login por senha (connectSheet › go)
      let owner = null; try { owner = localStorage.getItem('bear.owner'); } catch {}
      if (created) { try { Object.keys(localStorage).filter((k) => /^bear\./.test(k) && k !== API_CFG).forEach((k) => localStorage.removeItem(k)); sessionStorage.clear(); } catch {} resetLocal(); localOwnerKnown = true; } // conta nova: começa do zero
      if (!created && owner && owner.toLowerCase() !== acct) resetLocal(); // aparelho usado por outra conta
      try { localStorage.setItem('bear.owner', acct); } catch {}
      apiCfg = { api, email: acct, token: d.token }; saveCfg();
      socialStats = {}; try { localStorage.removeItem('bear.socialStats'); localStorage.removeItem('bear.socialStatsOwner'); localStorage.removeItem('bear.toca.local'); } catch {}
      const first = fullName.split(/\s+/)[0];
      if (!created && first && !(db.profile && db.profile.name)) { NAME = first; try { localStorage.setItem('bear.profile', JSON.stringify({ name: first })); } catch {} db.profile = { ...(db.profile || {}), name: first }; save(); }
      if (created && fullName) { NAME = fullName; try { localStorage.setItem('bear.profile', JSON.stringify({ name: fullName })); } catch {} db.profile = { ...(db.profile || {}), name: fullName }; save(); }
      syncMeta.version = syncMeta.version || 0; saveMeta();
      remember(acct, first, d.hasPassword === false);
      if (typeof d.hasPassword === 'boolean') ACC = { email: acct, hasPassword: d.hasPassword };
      // finish(): fecha o login, avisa, sincroniza; conta nova segue o caminho do cadastro (@ automático, primeiro acesso, tour)
      const g = document.getElementById('auth-gate'); if (g) g.remove();
      toast(created ? 'Conta criada' : 'Conectado'); try { paintAvatar(); } catch {} pull();
      // vínculo com conta que tinha senha: a API apagou a senha e derrubou os outros aparelhos (conta pré-sequestrada)
      if (d.linked) setTimeout(() => { try { toast('Sua conta foi ligada ao Google. Por segurança, crie uma nova senha em Ajustes se quiser entrar também com e-mail.'); } catch {} }, 1600);
      if (created) { try { if (typeof window.bearAfterRegister === 'function') window.bearAfterRegister(fullName || first, acct); } catch (err) { console.warn(err); } }
      else setTimeout(() => { try { window.bearEnsureHandle && window.bearEnsureHandle(); } catch {} }, 1500);
    } catch (err) { console.warn('login google', err); fail('Não consegui entrar agora. Tente de novo em instantes.'); }
    finally { busy = false; }
  }

  const render = (wrap) => {
    const host = wrap.querySelector('.lv-gg-btn'); if (!host || !window.google) return;
    const w = Math.round(Math.min(400, Math.max(220, (wrap.clientWidth || (wrap.closest('form') || wrap).clientWidth || 320))));
    host.textContent = ''; host.dataset.th = dark() ? 'd' : 'c';
    google.accounts.id.renderButton(host, { type: 'standard', theme: dark() ? 'filled_black' : 'outline', size: 'large', text: 'continue_with', shape: 'pill', logo_alignment: 'center', width: w, locale: 'pt-BR' });
  };

  // "Entrar como" de conta sem senha (lv.lastLogin.noPw): destaca o Google e tira o foco do campo de senha (o w7 foca nele)
  const lastNoPw = () => { try { const r = JSON.parse(localStorage.getItem('lv.lastLogin') || 'null'); return !!(r && r.id && r.noPw); } catch { return false; } };
  const nopwFocus = (form, wrap) => {
    form.classList.toggle('lv-gg-nopw', lastNoPw()); if (!lastNoPw()) return;
    const go = () => {
      const pw = form.querySelector('input[name=password]'), reg = !!form.querySelector(':scope > label:not(.hidden) input[name=name]');
      if (reg || !wrap.isConnected) return; const a = document.activeElement;
      if (a === pw || !a || a === document.body) { try { pw && pw.blur(); } catch {} try { const f = wrap.querySelector('iframe'); f && f.focus(); } catch {} }
    };
    setTimeout(go, 200); setTimeout(go, 800);
  };
  const mount = (gate) => {
    const form = gate.querySelector('form.form'); if (!form || form.querySelector('.lv-gg')) return;
    const anchor = form.querySelector(':scope > label'); if (!anchor) return; // sem campos (ex.: já conectado): nada a fazer
    const wrap = document.createElement('div'); wrap.className = 'lv-gg'; wrap.hidden = true;
    wrap.innerHTML = '<div class="lv-gg-btn"></div><p class="lv-gg-only">Esta conta entra pelo Google.</p><p class="lv-gg-st" role="status" aria-live="polite"></p><div class="lv-gg-or" role="separator">ou com e-mail</div>';
    anchor.before(wrap);
    loadGsi().then(() => {
      if (!inited) { inited = true; google.accounts.id.initialize({ client_id: CLIENT_ID, callback: onCredential, auto_select: false, cancel_on_tap_outside: true, context: 'signin', ux_mode: 'popup', itp_support: true }); }
      if (!wrap.isConnected) return;
      wrap.hidden = false; requestAnimationFrame(() => render(wrap));
      nopwFocus(form, wrap);
    }).catch(() => { wrap.remove(); }); // sem internet ou script bloqueado: fica só o e-mail
  };

  if (ON) {
    const scan = () => { const g = document.getElementById('auth-gate'); if (g) mount(g); };
    scan(); new MutationObserver(scan).observe(document.body, { childList: true });
    // tema trocado com o login aberto: o botão acompanha (claro ou escuro)
    new MutationObserver(() => { const w = document.querySelector('#auth-gate .lv-gg:not([hidden])'); const h = w && w.querySelector('.lv-gg-btn'); if (h && h.dataset.th !== (dark() ? 'd' : 'c')) render(w); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  }

  // ---------- Criar senha (conta só-Google) ----------
  // GET /v1/me/account diz se a conta tem senha. Sem senha, Ajustes › "Trocar senha" vira "Criar senha" (nova + confirmação,
  // sem a atual) e chama o mesmo PUT /v1/me/password. Vale em qualquer origem; API sem a rota = tudo como antes.
  const syncNoPw = () => { try { const r = JSON.parse(localStorage.getItem('lv.lastLogin') || 'null'); if (r && ACC && String(r.id).toLowerCase() === ACC.email && !!r.noPw !== !ACC.hasPassword) localStorage.setItem('lv.lastLogin', JSON.stringify({ ...r, noPw: !ACC.hasPassword })); } catch {} };
  const me = () => String((apiCfg && apiCfg.email) || '').toLowerCase();
  const loadAcc = async () => {
    try {
      if (!connected()) return null; if (ACC && ACC.email === me()) return ACC;
      const r = await fetch(apiCfg.api + '/v1/me/account', { headers: { Authorization: 'Bearer ' + apiCfg.token } }); // fetch direto: 401/404 aqui não abre o login
      if (r.status !== 200) return null; const d = await r.json().catch(() => null);
      if (!d || typeof d.hasPassword !== 'boolean') return null;
      ACC = { email: me(), hasPassword: d.hasPassword }; syncNoPw(); return ACC;
    } catch { return null; }
  };
  const noPw = () => !!(ACC && ACC.email === me() && ACC.hasPassword === false);
  const PW_TXT = ['Trocar senha', 'pede a senha atual · os outros aparelhos saem'], CR_TXT = ['Criar senha', 'para entrar também com e-mail ou @usuário'];
  const label = (b, t) => { if (!b) return; const x = b.querySelector('b'), sm = b.querySelector('small'); if (x) x.textContent = t[0]; if (sm) sm.textContent = t[1]; };
  { const _da = drawAjustes; drawAjustes = function (box) {
    const r = _da.apply(this, arguments);
    try { if (noPw()) label(box.querySelector('#aj-pw'), CR_TXT); else if (connected() && !ACC) loadAcc().then(() => { if (noPw() && box.isConnected) label(box.querySelector('#aj-pw'), CR_TXT); }); } catch {}
    return r; }; }
  function lvCreatePw() {
    lvDialog({ title: 'Criar senha', html: '<p>Sua conta entra pelo Google. Com uma senha, você também entra com e-mail ou @usuário.</p><label>Nova senha<input type="password" id="lvcp-new" autocomplete="new-password"></label><span class="lv-str" id="lvcp-str" hidden><i></i><span></span></span><span class="lv-ferr" id="lvcp-enew" hidden></span><label>Confirmar senha<input type="password" id="lvcp-conf" autocomplete="new-password"></label><span class="lv-ferr" id="lvcp-econf" hidden></span><p>Depois de criar, os outros aparelhos vão pedir para entrar de novo.</p>',
      actions: [{ label: 'Criar senha', cls: 'pri', keep: true, fn: (btn, close) => {
        const box = btn.closest('.lvdlg'), nw = box.querySelector('#lvcp-new'), cf = box.querySelector('#lvcp-conf'), en = box.querySelector('#lvcp-enew'), ec = box.querySelector('#lvcp-econf');
        en.hidden = ec.hidden = true; let bad = false;
        const w = lvWeak(nw.value); if (w) { en.hidden = false; en.textContent = w; bad = true; }
        if (!bad && cf.value !== nw.value) { ec.hidden = false; ec.textContent = 'As duas senhas não são iguais.'; bad = true; }
        if (bad) return false;
        btn.disabled = true; btn.textContent = 'Criando…';
        (async () => {
          let r = null; try { r = await sapi('PUT', '/v1/me/password', { password: nw.value }); } catch {}
          btn.disabled = false; btn.textContent = 'Criar senha';
          if (r && r.status === 200 && r.data && r.data.token) { apiCfg.token = r.data.token; saveCfg(); ACC = { email: me(), hasPassword: true }; syncNoPw(); close(); toast('Senha criada'); try { label(TR.querySelector('#aj-pw'), PW_TXT); } catch {} return; }
          if (r && r.status === 403) { ACC = { email: me(), hasPassword: true }; syncNoPw(); close(); try { label(TR.querySelector('#aj-pw'), PW_TXT); } catch {} toast('Esta conta já tem senha. Use Trocar senha.'); return; }
          if (r && r.status === 400) { en.hidden = false; en.textContent = ((r.data && r.data.issues && r.data.issues[0] && r.data.issues[0].message) || 'Escolha uma senha mais forte.'); return; }
          en.hidden = false; en.textContent = 'Não consegui criar agora. Tente de novo.';
        })();
        return false; } }, { label: 'Cancelar' }],
      onOpen: (box) => { try { lvStrength(box.querySelector('#lvcp-new'), box.querySelector('#lvcp-str')); } catch {} } });
  }
  // o #aj-pw tem o clique ligado direto ao lvChangePw (w3): em conta sem senha, este ouvinte de captura troca o destino
  // (uma vez só, mesmo que o bloco rode de novo)
  if (!TR.__lvCreatePw) { TR.__lvCreatePw = 1; TR.addEventListener('click', (ev) => { const b = ev.target.closest && ev.target.closest('#aj-pw'); if (!b || !noPw()) return; ev.stopImmediatePropagation(); ev.preventDefault(); lvCreatePw(); }, true); }
}
