// ---------- Continuar com Google (28/11) ----------
// Botão oficial do Google (Google Identity Services) no topo do formulário de entrar e de criar conta (#auth-gate), em
// celular e computador, com o divisor "ou com e-mail". O ID token vai para POST /v1/auth/google (bear-api, migração 047),
// que devolve o mesmo formato do /v1/auth/login + created. Daí segue o MESMO caminho de sucesso do login por senha
// (connectSheet › go › finish); conta nova segue o caminho do cadastro (começa do zero, @ automático, primeiro acesso e tour
// por window.bearAfterRegister). Só aparece nas origens autorizadas no Google (site e site de teste); em localhost e na
// bancada fica escondido, para não aparecer erro do Google. Não mexe nos campos nem nos botões do formulário.
{ const CLIENT_ID = '287729817483-4nmc97ij101r0jel7i5m4jtutsd73r3t.apps.googleusercontent.com';
  const ORIGINS = ['https://beagyn03.github.io', 'https://livroverso-teste.beagyn03.workers.dev'];
  const ON = ORIGINS.includes(location.origin);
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
  const remember = (acct, first) => {
    try {
      const ck = document.querySelector('#auth-gate #lv-remember'), keep = !ck || ck.checked;
      if (!keep) { localStorage.setItem('lv.rememberOff', '1'); localStorage.removeItem('lv.lastLogin'); return; }
      localStorage.removeItem('lv.rememberOff');
      localStorage.setItem('lv.lastLogin', JSON.stringify({ id: acct, name: first || '', handle: '', at: Date.now(), via: 'google' }));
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
      remember(acct, first);
      // finish(): fecha o login, avisa, sincroniza; conta nova segue o caminho do cadastro (@ automático, primeiro acesso, tour)
      const g = document.getElementById('auth-gate'); if (g) g.remove();
      toast(created ? 'Conta criada' : 'Conectado'); try { paintAvatar(); } catch {} pull();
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

  const mount = (gate) => {
    const form = gate.querySelector('form.form'); if (!form || form.querySelector('.lv-gg')) return;
    const anchor = form.querySelector(':scope > label'); if (!anchor) return; // sem campos (ex.: já conectado): nada a fazer
    const wrap = document.createElement('div'); wrap.className = 'lv-gg'; wrap.hidden = true;
    wrap.innerHTML = '<div class="lv-gg-btn"></div><p class="lv-gg-st" role="status" aria-live="polite"></p><div class="lv-gg-or" role="separator">ou com e-mail</div>';
    anchor.before(wrap);
    loadGsi().then(() => {
      if (!inited) { inited = true; google.accounts.id.initialize({ client_id: CLIENT_ID, callback: onCredential, auto_select: false, cancel_on_tap_outside: true, context: 'signin', ux_mode: 'popup', itp_support: true }); }
      if (!wrap.isConnected) return;
      wrap.hidden = false; requestAnimationFrame(() => render(wrap));
    }).catch(() => { wrap.remove(); }); // sem internet ou script bloqueado: fica só o e-mail
  };

  if (ON) {
    const scan = () => { const g = document.getElementById('auth-gate'); if (g) mount(g); };
    scan(); new MutationObserver(scan).observe(document.body, { childList: true });
    // tema trocado com o login aberto: o botão acompanha (claro ou escuro)
    new MutationObserver(() => { const w = document.querySelector('#auth-gate .lv-gg:not([hidden])'); const h = w && w.querySelector('.lv-gg-btn'); if (h && h.dataset.th !== (dark() ? 'd' : 'c')) render(w); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  }
}
