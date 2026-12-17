/* UI helpers: icons, small components, state and rendering. */
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const I = {
  map: '<svg class="mapic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4.5 3.5 6.5v13L9 17.5l6 2 5.5-2v-13L15 6.5zM9 4.5v13M15 6.5v13"/></svg>',
  calMinus: '<svg viewBox="0 0 24 24"><defs><mask id="cmk"><rect width="24" height="24" fill="#fff"/><circle cx="17.5" cy="17.5" r="6.2" fill="#000"/></mask></defs><g mask="url(#cmk)"><rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></g><circle cx="17.5" cy="17.5" r="4.6"/><path d="M15.2 17.5h4.6"/></svg>',
  stopBang: '<svg viewBox="0 0 24 24"><path d="M8.4 3h7.2L21 8.4v7.2L15.6 21H8.4L3 15.6V8.4z"/><path d="M12 7.5v5.5"/><circle cx="12" cy="16.3" r=".6" style="fill:currentColor"/></svg>',
  more: '<svg viewBox="0 0 24 24" style="fill:currentColor;stroke:none"><circle cx="5.5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="18.5" cy="12" r="1.8"/></svg>',
  back: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
  up: '<svg viewBox="0 0 24 24"><path d="M5 15l7-7 7 7"/></svg>',
  down: '<svg viewBox="0 0 24 24"><path d="M5 9l7 7 7-7"/></svg>',
  chev: '<svg class="chev" viewBox="0 0 8 13"><path d="M1.5 1.5l5 5-5 5"/></svg>',
  pen: '<svg class="pen" viewBox="0 0 24 24"><path d="M4 20l1-4L17 4l3 3L8 19z"/><path d="M14 7l3 3"/></svg>',
  check: '<svg class="check" viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6.5"/></svg>',
  ok: '<svg viewBox="0 0 22 22"><path d="M4.5 11.5l4.5 4.5 9-10"/></svg>',
  no: '<svg viewBox="0 0 22 22"><circle cx="11" cy="11" r="8"/></svg>',
  cal: '<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
  sun: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/></svg>',
  clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>',
  person: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="10" r="3"/><path d="M6.5 18c1.5-2.5 3.2-3.5 5.5-3.5s4 1 5.5 3.5"/></svg>',
  bell: '<svg viewBox="0 0 24 24"><path d="M6 17V11a6 6 0 0112 0v6l1.5 2h-15z"/><path d="M10 21h4"/></svg>',
  doc: '<svg viewBox="0 0 24 24" style="width:24px;height:24px;stroke:var(--color-text-primary);fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 13h6M9 17h4"/></svg>',
  eye: '<svg viewBox="0 0 24 24"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  eyeOff: '<svg viewBox="0 0 24 24"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path d="M4 4l16 16"/></svg>',
  phone: '<svg class="phic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>',
  mail: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3.5 7.5l8.5 6 8.5-6"/></svg>',
  tick: '<svg viewBox="0 0 40 40"><path d="M9 21l8 8 14-17"/></svg>',
};
const GLYPH = {
  Sports: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18"/><path d="M5.6 5.6c3.2 3.2 3.2 9.6 0 12.8M18.4 5.6c-3.2 3.2-3.2 9.6 0 12.8"/></svg>',
  School: '<svg viewBox="0 0 24 24"><path d="M12 4L2.5 9l9.5 5 9.5-5z"/><path d="M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5"/><path d="M21.5 9v6"/></svg>'
};
const glyph = (kind, tile) => !S.icons ? '' : `<span class="glyph ${tile ? 'tile' : ''}" aria-hidden="true">${GLYPH[kind] || GLYPH.School}</span>`;
const ICON_PDF = '<span style="border:1px solid var(--color-text-secondary);color:var(--color-text-secondary);border-radius:5px;font-size:11px;font-weight:600;padding:2px 6px">PDF</span>';
const docTile = '<span style="width:44px;height:44px;border-radius:22px;background:color-mix(in srgb,var(--color-text-primary) 8%,transparent);display:grid;place-items:center;flex:none">' + I.doc + '</span>';

const chip = (label, kind = '') => `<span class="chip ${kind}"><i></i>${esc(label)}</span>`;
const statusChip = (s) => chip(s, { Pending: 'orange', Approved: 'accent', Paid: 'green', Denied: 'red', Cancelled: 'red', New: 'accent', Complete: 'green' }[s] || '');
const btn = (label, o = {}) => `<button class="btn ${o.kind || 'primary'} ${o.small ? 'small' : ''}" ${o.act ? `data-act="${o.act}"` : ''} ${o.arg != null ? `data-arg="${esc(o.arg)}"` : ''} ${o.disabled ? 'disabled' : ''}>${o.icon ? `<i class="bi" aria-hidden="true">${I[o.icon]}</i>` : ''}${esc(label)}</button>`;
const row = (o) => {
  const tag = o.act ? 'button' : 'div';
  return `<${tag} class="row" ${o.act ? `data-act="${o.act}" data-arg="${esc(o.arg ?? '')}"` : ''}><div class="grow"><div class="ttl ${o.cls || ''}">${o.title}</div>${o.sub != null ? `<div class="sub">${o.sub}</div>` : ''}</div>${o.trail != null ? `<div class="trail">${o.trail}</div>` : ''}</${tag}>`;
};
const card = (...rows) => `<div class="card">${rows.join('')}</div>`;
const toggle = (on, act, arg, disabled, label) => `<button class="toggle" role="switch" aria-checked="${!!on}" ${label ? `aria-label="${esc(label)}"` : ''} data-act="${act}" data-arg="${esc(arg ?? '')}" ${disabled ? 'disabled' : ''}></button>`;
const seg = (act, opts, sel, cls = '', dot) => `<div class="seg ${cls}" role="tablist">${opts.map((o) => `<button role="tab" aria-selected="${o === sel}" data-act="${act}" data-arg="${esc(o)}">${esc(o)}${dot === o ? '<span class="dotbadge"></span>' : ''}</button>`).join('')}</div>`;
// Phone entry: (312) 555-0123 as you type. Up to 15 digits are kept so "too many" can be reported on save.
const phoneDigits = (v) => { let d = String(v || '').replace(/\D/g, ''); if (d.length === 11 && d[0] === '1') d = d.slice(1); return d.slice(0, 15); };
const fmtPhone = (v) => { const d = phoneDigits(v); if (!d) return ''; if (d.length <= 3) return `(${d}`; if (d.length <= 6) return `(${d.slice(0, 3)}) ${d.slice(3)}`; return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`; };
const phoneErr = (v) => (phoneDigits(v).length === 10 ? '' : 'Enter a 10-digit phone number.');
// Live feedback: a neutral hint while the number is incomplete, an error once it has too many digits. Empty shows nothing.
const phoneMsg = (v) => { const n = phoneDigits(v).length; return { err: n > 10 ? phoneErr(v) : '', hint: n > 0 && n < 10 ? phoneErr(v) : '' }; };
const field = (key, label, o = {}) => {
  const val = esc(F[key] ?? ''), ph = esc(o.ph || '');
  let ctl;
  if (o.area) ctl = `<textarea data-bind="${key}" placeholder="${ph}">${val}</textarea>`;
  else if (o.type === 'password') {
    const on = !!(S.showPw && S.showPw[key]);
    ctl = `<span class="pwwrap"><input data-bind="${key}" type="${on ? 'text' : 'password'}" value="${val}" placeholder="${ph}" ${o.attrs || ''} autocomplete="off"><button type="button" class="eye" data-act="togglePw" data-arg="${key}" aria-label="${on ? 'Hide' : 'Show'} password" aria-pressed="${on}">${on ? I.eyeOff : I.eye}</button></span>`;
  } else {
    // Email and number inputs don't expose a caret position, so the per-keystroke re-render would reset it to the start (text typed backwards).
    // Use a text input with the right keyboard hint instead.
    const kb = { email: 'inputmode="email" autocapitalize="none" autocorrect="off" spellcheck="false"', number: 'inputmode="decimal"' }[o.type] || '';
    ctl = `<input data-bind="${key}" type="${kb ? 'text' : (o.type || 'text')}" ${kb} value="${val}" placeholder="${ph}" ${o.attrs || ''} autocomplete="off">`;
  }
  return `<label class="field ${o.err ? 'error' : ''}"><span>${esc(label)}</span>${ctl}${o.err ? `<span class="err">${esc(o.err)}</span>` : o.hint ? `<span class="fhint">${esc(o.hint)}</span>` : ''}</label>`;
};
const toolbar = (o = {}) => `<div class="toolbar">${o.back ? `<button class="circle-btn" data-act="back" aria-label="Back">${I.back}</button>` : o.cancel ? `<button class="text-btn" data-act="${o.cancel}">Cancel</button>` : '<span class="spacer"></span>'}
  <div class="mid"><div class="t">${esc(o.title || '')}</div>${o.sub ? `<div class="s">${esc(o.sub)}</div>` : ''}</div>${o.trail || '<span class="spacer"></span>'}</div>`;
const pair = (upAct, downAct, upOff, downOff) => `<div class="pair"><button class="circle-btn" data-act="${upAct}" aria-label="Previous assignment" ${upOff ? 'disabled' : ''}>${I.up}</button><button class="circle-btn" data-act="${downAct}" aria-label="Next assignment" ${downOff ? 'disabled' : ''}>${I.down}</button></div>`;

// ---------- state ----------
const F = {}; // form values
const S = {
  mode: 'light', appearance: 'System default', mapApp: null, icons: true, authed: false, auth: ['welcome'], tab: 'Schedule',
  stacks: { Schedule: [{ n: 'schedule' }], 'Time Off': [{ n: 'timeoff' }], Timesheets: [{ n: 'timesheets' }], Account: [{ n: 'account' }] },
  schedSeg: 'Upcoming', tsSeg: 'Open', period: 'p1', range: null, detailSeg: 'Details',
  notif: { on: true, denied: false, types: { assignments: true, soon: true, photos: true, approved: true, timeoff: true } },
  profile: { name: 'Jordan Ellis', title: 'Event Photographer', phone: '(312) 555-0148', email: 'jordan.ellis@example.com', address: '2418 N Lincoln Ave, Chicago, IL 60614' },
  asg: JSON.parse(JSON.stringify(ASSIGNMENTS)), off: JSON.parse(JSON.stringify(TIMEOFF)), ts: JSON.parse(JSON.stringify(TS)),
  clock: 6 * 60 + 52, overlay: null, toast: null, upload: null, log: {}, qrFail: false,
};
const phone = () => document.getElementById('phone');
const cur = () => { const st = S.stacks[S.tab]; return st[st.length - 1]; };
const asgOf = (id) => S.asg.find((a) => a.id === id);
const tsOf = (id) => S.ts.find((e) => e.id === id);
const toOf = (id) => S.off.find((e) => e.id === id);
const tick = (min) => { S.clock += min; return S.clock; };

function statusbar() {
  return `<div class="statusbar"><span>9:41</span><span class="island"></span><span class="sig"><svg viewBox="0 0 19 12"><rect x="0" y="8" width="3" height="4" rx=".6"/><rect x="5" y="5.5" width="3" height="6.5" rx=".6"/><rect x="10" y="3" width="3" height="9" rx=".6"/><rect x="15" y="0" width="3" height="12" rx=".6"/></svg><svg viewBox="0 0 17 12"><path d="M8.5 2.4c2.3 0 4.4.9 6 2.4l1.2-1.3A10.5 10.5 0 008.5.6 10.5 10.5 0 001.3 3.5l1.2 1.3a8.7 8.7 0 016-2.4zm0 3.6c1.3 0 2.5.5 3.4 1.3l1.2-1.3A7 7 0 008.5 4.2a7 7 0 00-4.6 1.8l1.2 1.3c.9-.8 2.1-1.3 3.4-1.3zM8.5 9.4c.6 0 1.1.2 1.5.6L8.5 11.6 7 10c.4-.4.9-.6 1.5-.6z"/></svg><svg viewBox="0 0 27 13"><rect x=".5" y=".5" width="23" height="12" rx="3.5" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="20" height="9" rx="2.2"/><rect x="25" y="4.5" width="1.5" height="4" rx=".7" opacity=".5"/></svg></span></div>`;
}
const TABS = [['Schedule', I.cal], ['Time Off', I.sun], ['Timesheets', I.clock], ['Account', I.person]];
function tabbar() { return `<nav class="tabbar" aria-label="Tabs">${TABS.map(([t, ic]) => `<button data-act="tab" data-arg="${t}" ${S.tab === t ? 'aria-current="true"' : ''}>${ic}${t}</button>`).join('')}</nav>`; }

function render() {
  const p = phone(); if (!p) return;
  const active = document.activeElement; const bind = active && active.dataset && active.dataset.bind; const selStart = bind ? active.selectionStart : null;
  const prevScroll = p.querySelector('.screen') ? p.querySelector('.screen').scrollTop : 0; const prevKey = p.dataset.screenKey;
  let body = '', tabs = false, key;
  if (!S.authed) { const n = S.auth[S.auth.length - 1]; key = 'auth-' + n; body = SCREENS[n](); }
  else { const c = cur(); key = S.tab + '-' + c.n + '-' + (c.id || ''); body = SCREENS[c.n](c); tabs = c.n !== 'tsEdit'; } // the Edit timesheet form hides the tab bar so Save stays reachable (decision 114)
  p.dataset.screenKey = key;
  p.innerHTML = statusbar() + `<div class="screen ${tabs ? 'pad-tab' : ''}" id="screen">${body}</div>` + (tabs ? tabbar() + uploadBar() : '') + overlayHtml() + toastHtml() + '<div class="home-indicator"></div>';
  const sc = p.querySelector('.screen'); if (prevKey === key) sc.scrollTop = prevScroll;
  if (bind) { const el = p.querySelector(`[data-bind="${bind}"]`); if (el) { el.focus(); try { el.setSelectionRange(selStart, selStart); } catch (e) {} } }
  if (S.focusNext) { const el = p.querySelector(`[data-bind="${S.focusNext}"]`); if (el) { el.focus(); el.select && el.select(); } S.focusNext = null; }
  p.setAttribute('data-mode', S.mode);
  offlineNotice(sc);
  navTitle(); if (typeof sideNote === 'function') sideNote();
  const dd = document.getElementById('jump'); if (dd) dd.value = '';
}
// iOS large-title behaviour: once the large title scrolls under the toolbar, its text fades into the navigation bar and the bar gains a hairline.
function navTitle() {
  const sc = document.getElementById('screen'); if (!sc) return;
  const lt = sc.querySelector('.largetitle'), tb = sc.querySelector('.toolbar'); if (!lt || !tb) return;
  const t = tb.querySelector('.mid .t'); if (t && !t.textContent) t.textContent = lt.textContent.trim();
  const end = lt.offsetTop + lt.offsetHeight - tb.offsetHeight; // scroll position where the large title is fully under the bar
  const k = Math.max(0, Math.min(1, (sc.scrollTop - (end - 14)) / 14));
  tb.style.setProperty('--nav-k', k.toFixed(2)); tb.classList.toggle('collapsed', k >= 1); sc.classList.toggle('navcollapsed', k >= 1);
}
document.addEventListener('scroll', (e) => { if (e.target && e.target.id === 'screen') navTitle(); }, true);
function setMode() {
  const sys = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  S.mode = S.appearance === 'Dark' ? 'dark' : S.appearance === 'Light' ? 'light' : (S.demoMode || sys);
  document.querySelectorAll('.controls [data-mode]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.mode === S.mode));
}
function uploadBar() {
  if (!S.upload) return '';
  return `<button class="upbar" data-act="openAsg" data-arg="${S.upload.id}"><div class="t-sub" style="font-weight:600">${S.upload.failed ? 'Upload failed · tap to try again' : 'Uploading photos'}</div><div class="progress"><i style="width:${S.upload.pct}%"></i></div></button>`;
}
function toastHtml() { return S.toast ? `<button class="toast" data-act="toast"><span class="app">VIP</span><span style="flex:1"><div class="t-sub" style="font-weight:600">${esc(S.toast.title)}</div><div class="t-foot sec">${esc(S.toast.body)}</div></span><span class="t-foot sec">now</span></button>` : ''; }
function overlayHtml() { return S.overlay ? (S.overlay.under ? OVERLAYS[S.overlay.under.n](S.overlay.under) + OVERLAYS.discard() : OVERLAYS[S.overlay.n](S.overlay)) : ''; }
const open = (n, o = {}) => { S.overlay = { n, ...o }; render(); };
const closeOverlay = () => { S.overlay = null; render(); };
const push = (n, o = {}) => { S.stacks[S.tab].push({ n, ...o }); S.overlay = null; render(); document.getElementById('screen').scrollTop = 0; };
const goTab = (t) => { S.tab = t; S.overlay = null; render(); };
function sheet(title, body, o = {}) {
  return `<div class="scrim" data-act="${o.dismiss === false ? '' : 'close'}"></div><div class="sheet ${o.short ? 'short' : ''}" role="dialog" aria-label="${esc(title)}">
  <div class="sh-bar">${o.backAct ? `<button class="circle-btn" data-act="${o.backAct}" aria-label="Back">${I.back}</button><span style="width:16px"></span>` : o.noCancel ? '<span class="spacer" style="width:60px"></span>' : `<button class="text-btn" data-act="${o.cancelAct || 'close'}">${o.cancelLabel || 'Cancel'}</button>`}<div class="t">${esc(title)}</div>${o.trail || '<span style="width:60px"></span>'}</div>
  <div class="sh-body">${body}</div>${o.foot ? `<div class="sh-foot">${o.foot}</div>` : ''}</div>`;
}
function actionSheet(title, msg, items, keepLabel, cancelAct) {
  return `<div class="scrim" data-act="${cancelAct || 'close'}"></div><div class="asheet" role="dialog"><div class="grp">${title ? `<div class="h"><b>${esc(title)}</b>${esc(msg || '')}</div>` : ''}${items.map((i) => `<button class="${i.d ? 'd' : ''}" data-act="${i.act}" data-arg="${esc(i.arg ?? '')}">${esc(i.label)}${i.sub ? `<small>${esc(i.sub)}</small>` : ''}</button>`).join('')}</div><button class="cancel" data-act="${cancelAct || 'close'}">${keepLabel || 'Cancel'}</button></div>`;
}
function alertBox(title, msg, acts) {
  return `<div class="scrim"></div><div class="alert" role="alertdialog"><div class="b"><h4>${esc(title)}</h4><p>${esc(msg)}</p></div><div class="acts">${acts.map((a) => `<button class="${a.d ? 'd' : ''}" data-act="${a.act}" data-arg="${esc(a.arg ?? '')}">${esc(a.label)}</button>`).join('')}</div></div>`;
}
function flash(title, body, act) { S.toast = { title, body, act }; render(); clearTimeout(flash.t); flash.t = setTimeout(() => { S.toast = null; render(); }, 6000); }

// Offline notice (decision 122, PRD 8.16): information only, under the header (and under the pinned segmented control), scrolls with the content.
const WIFI_SLASH = '<svg viewBox="0 0 24 24" aria-hidden="true" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M2.5 9.2a14 14 0 0 1 4.6-2.8M21.5 9.2a14 14 0 0 0-9.5-3.7M5.6 12.7a9.5 9.5 0 0 1 3-1.9M18.4 12.7a9.5 9.5 0 0 0-3.3-2M8.9 16.2a5 5 0 0 1 6.2 0"/><circle cx="12" cy="19.2" r="1" fill="currentColor" stroke="none"/><path d="M4 4l16 16"/></svg>';
function lastSyncText() { const d = S.lastSync || new Date(); return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) + ' at ' + d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }); }
function offlineNotice(sc) {
  if (!S.offline || !S.authed || !sc) return;
  const html = `<div class="offline" role="status"><span class="offline-ic">${WIFI_SLASH}</span><div><div class="offline-t">The app is offline</div><div class="offline-m">Last synced on ${lastSyncText()}</div></div></div>`;
  const anchor = sc.querySelector('.pinned') || sc.querySelector('.largetitle') || sc.querySelector('.toolbar'); if (anchor) anchor.insertAdjacentHTML('afterend', html);
}
function setOffline(on) { S.offline = on; if (on) S.lastSync = new Date(); const b = document.getElementById('offline'); if (b) { b.setAttribute('aria-pressed', on); b.textContent = on ? 'Go online' : 'Go offline'; } render(); const l = document.getElementById('live'); if (l) l.textContent = on ? 'The app is offline' : 'Back online'; }
