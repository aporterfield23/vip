/* Timesheets, Account, Notifications */
const periodObj = () => PERIODS.find((p) => p.id === S.period);
const rangeLabel = () => (S.range ? fmtRange(S.range.from, S.range.to) : periodObj().label);
const periodEntries = () => { const r = S.range || periodObj(); return S.ts.filter((e) => e.status === 'Paid' && e.date >= r.from && e.date <= r.to); };
const entryCard = (e, pen) => `<button class="entry" data-act="openTs" data-arg="${e.id}"><div class="top"><div><div class="t-head">${esc(e.org)}</div><div class="t-sub sec">${esc(e.sub.split(' · ')[0])} · ${esc(e.place)}</div><div class="t-sub sec">${hrs(e.photo + e.drive)} · ${e.miles} mi</div></div>${pen ? I.pen : I.chev}</div><div class="chips">${statusChip(e.status)}${e.status === 'Paid' ? `<span class="t-foot sec">Paid ${fmtShort(e.paid)}</span>` : ''}</div></button>`;
const groupByDate = (es) => { const ds = [...new Set(es.map((e) => e.date))].sort().reverse(); return ds.map((d) => `<div class="day">${fmtDay(d)}${d === TODAY ? ' · Today' : ''}</div>` + es.filter((e) => e.date === d).map((e) => entryCard(e, e.status === 'Pending')).join('')).join(''); };

SCREENS.timesheets = () => {
  const s = S.tsSeg; let es, note, extra = '';
  if (s === 'Open') { es = S.ts.filter((e) => e.status === 'Pending'); note = 'You can change a timesheet until it is paid.'; }
  else if (s === 'Approved') { es = S.ts.filter((e) => e.status === 'Approved'); note = 'Approved timesheets are locked until they are paid.'; }
  else {
    es = periodEntries(); note = 'Approved and paid timesheets can’t be changed.';
    const single = !S.range && ['p1', 'p2', 'p3'].includes(S.period); const pr = periodObj();
    if (single) extra = card(`<button class="row" data-act="openStatement" data-arg="${pr.id}">${docTile}<span class="grow"><span class="ttl" style="display:block">Payment statement · ${fmtShort(pr.paid)}</span><span class="sub" style="display:block">${pr.label} · PDF</span></span>${ICON_PDF}</button>`) + '<div style="height:4px"></div>';
    if ((S.period === 'ytd' || S.period === 'lastyear') && !S.range) extra = card(row({ title: (S.period === 'ytd' ? 'Year to date' : 'Last year') + ' summary', sub: `${es.length} paid entries`, trail: I.chev, act: 'ytd', arg: S.period }));
  }
  const filters = s === 'Paid' ? `<div class="filters"><button class="btn bordered small" data-act="periodSheet">${esc(rangeLabel())} ⌄</button><button class="btn bordered small" data-act="payRates">Pay rates</button></div>` : `<div class="filters"><button class="btn bordered small" data-act="payRates">Pay rates</button></div>`;
  return `${toolbar({})}<div class="largetitle t-large">Timesheets</div>${seg('tsSeg', ['Open', 'Approved', 'Paid'], S.tsSeg, 'pinned')}<p class="t-sub sec" style="margin:6px 16px 10px">${note}</p>${filters}
  <div class="page" style="padding-top:8px">${extra}${es.length ? groupByDate(es) : '<div class="empty">No timesheets here yet</div>'}</div>`;
};
// Open timesheet entry: read-only values, one Edit button, one form (see decision 102).
const TS_FIELDS = [['tsDriveTo', 'Travel to assignment (hours)', (e) => travelSplit(e)[0]], ['tsDriveAfter', 'Travel after assignment (hours)', (e) => travelSplit(e)[1]], ['tsMiles', 'Travel distance (miles)', (e) => e.miles], ['tsTolls', 'Tolls ($)', (e) => e.tolls]];
const tsErrors = (e) => { const er = {}; for (const [k] of TS_FIELDS) if (!(parseFloat(F[k]) >= 0)) er[k] = 'Enter a number, 0 or more.';
  if (!(F.tsReason || '').trim()) er.tsReason = 'Enter a reason for the change.';
  if (!Object.keys(er).length && TS_FIELDS.every(([k, , f]) => parseFloat(F[k]) === +f(e))) er.none = 'Change at least one value to save.'; return er; };
SCREENS.tsEdit = (c) => { const e = tsOf(c.id); const er = F.tsTried ? tsErrors(e) : {};
  return `${toolbar({ back: true, title: 'Edit timesheet', sub: esc(e.org) })}<div class="page" style="padding-top:12px">
  <p class="t-body sec" style="margin:0 0 ${er.none ? 8 : 18}px">Correct any value that’s wrong. Photography time can’t be changed after you submit. Payroll sees the original values, your changes and the reason.</p>${er.none ? `<p class="err" style="color:var(--color-destructive);font-size:13px;margin:0 0 14px" role="alert">${er.none}</p>` : ''}
  ${TS_FIELDS.map(([k, l]) => field(k, l, { type: 'number', err: er[k] || '' })).join('')}${field('tsReason', 'Reason for the change (required)', { area: true, ph: 'For example: the drive took longer because of a detour', err: er.tsReason || '' })}</div>
  <div class="footer" style="position:sticky;bottom:0;background:var(--color-background-secondary)">${btn('Save changes', { act: 'tsSave' })}</div>`; };
SCREENS.tsEntry = (c) => {
  const e = tsOf(c.id); const edit = e.status === 'Pending';
  const [toH, afterH] = travelSplit(e); const rows = [['Photography time', hrs(e.photo)], ['Travel to assignment', hrs(toH)], ['Travel after assignment', hrs(afterH)], ['Travel distance', e.miles + ' mi'], ['Tolls', money(+e.tolls)]];
  const titles = { Pending: 'Open entry', Approved: 'Approved entry', Paid: 'Paid entry' };
  const sub = { Pending: 'Pending approval', Approved: 'Approved ' + (e.approved || ''), Paid: 'Paid ' + fmtShort(e.paid || TODAY) }[e.status];
  const stmt = e.status === 'Paid' ? (() => { const p = PERIODS.find((p) => p.paid === e.paid && e.date >= p.from && e.date <= p.to); return p ? '<div style="height:12px"></div>' + card(`<button class="row" data-act="openStatement" data-arg="${p.id}">${docTile}<span class="grow"><span class="ttl" style="display:block">In payment statement · ${fmtShort(p.paid)}</span><span class="sub" style="display:block">${p.label} · PDF</span></span>${ICON_PDF}</button>`) : ''; })() : '';
  return `${toolbar({ back: true, title: titles[e.status], sub, trail: edit ? '<button class="text-btn" data-act="tsEditOpen">Edit</button>' : '' })}<div class="page" style="padding-top:12px">
  ${card(row({ title: esc(e.org), sub: esc(e.sub) }), ...rows.map(([l, val]) => row({ title: val, sub: l })), ...(e.reason ? [row({ title: esc(e.reason), sub: 'Reason for the change' })] : []))}
  <p class="note">${edit ? 'Tap Edit to correct a value. Changes are sent for approval again.' : e.status === 'Approved' ? 'Approved entries are locked. Contact your scheduler to request a change.' : 'Paid entries can’t be changed.'}</p>${stmt}</div>`;
};

SCREENS.statement = (c) => {
  const p = PERIODS.find((x) => x.id === c.id); const es = S.ts.filter((e) => e.status === 'Paid' && e.date >= p.from && e.date <= p.to);
  const sum = (f) => es.reduce((t, e) => t + f(e), 0);
  const lines = [['Photography time', sum((e) => earn(e).photo)], ['Driving time', sum((e) => earn(e).drive)], ['Mileage', sum((e) => earn(e).miles)], ['Tolls', sum((e) => e.tolls)]];
  return `${toolbar({ back: true, title: 'Payment statement', sub: p.label })}<div class="pdf" role="document"><h3>VIP</h3><div>Payment statement · paid ${fmtShort(p.paid)}</div><div>${esc(S.profile.name)} · ${p.label}</div>
  <table>${es.map((e) => `<tr><td>${fmtShort(e.date)} · ${esc(e.org)}</td><td>${money(total(e))}</td></tr>`).join('')}</table>
  <table><tr><td colspan="2" style="font-weight:700;border-bottom:1px solid #999">Summary</td></tr>${lines.map(([k, v]) => `<tr><td>${k}</td><td>${money(v)}</td></tr>`).join('')}<tr class="tot"><td>Total</td><td>${money(lines.reduce((t, l) => t + l[1], 0))}</td></tr></table>
  <p style="color:#666;margin:12px 0 0">Placeholder rates. Amounts are for demonstration only.</p></div><div class="page">${btn('Share or save PDF', { act: 'savePdf' })}</div>`;
};
SCREENS.ytd = (c) => {
  const pe = PERIODS.find((p) => p.id === (c && c.id)) || PERIODS[4]; const ly = pe.id === 'lastyear';
  const es = S.ts.filter((e) => e.status === 'Paid' && e.date >= pe.from && e.date <= pe.to); const sum = (f) => es.reduce((t, e) => t + f(e), 0);
  return `${toolbar({ back: true, title: pe.label, sub: fmtRange(pe.from, ly ? pe.to : TODAY) })}<div class="page" style="padding-top:12px">${card(row({ title: String(es.length), sub: 'Paid entries' }), row({ title: hrs(sum((e) => e.photo)), sub: 'Photography time' }), row({ title: hrs(sum((e) => e.drive)), sub: 'Travel time' }), row({ title: sum((e) => e.miles) + ' mi', sub: 'Travel distance' }), row({ title: money(sum((e) => e.tolls)), sub: 'Tolls' }), row({ title: money(sum(total)), sub: 'Total paid' }))}<p class="note">Totals include paid entries only. Rates are placeholders.</p></div>`;
};

/* Account */
const initials = () => S.profile.name.split(' ').map((w) => w[0]).join('').slice(0, 2);
SCREENS.account = () => {
  const p = S.profile; const pr = [['name', p.name, 'Name'], ['title', p.title, 'Job title'], ['phone', p.phone, 'Phone number'], ['email', p.email, 'Email'], ['address', p.address, 'Address']];
  const nsub = S.notif.denied ? 'Off in iPhone Settings' : S.notif.on ? 'Alerts and reminders' : 'Off';
  return `${toolbar({})}<div class="largetitle t-large">Account</div><div class="page" style="padding-top:0">
  ${card(`<div class="row" style="align-items:center"><span style="width:72px;height:72px;border-radius:36px;background:color-mix(in srgb,var(--color-text-primary) 8%,transparent);display:grid;place-items:center;font:700 24px var(--font-family-display);flex:none">${initials()}</span><span class="grow"><span class="t-sub sec" style="display:block;font-weight:600;margin-bottom:8px">Shown to your schedulers and team</span><button class="btn bordered small" data-act="photoSheet">Update photo</button></span></div>`)}
  <div class="sectionhead">Profile</div>${card(...pr.map(([k, v, l]) => row({ title: esc(v), sub: l, trail: I.pen, act: 'editField', arg: k })), row({ title: '••••••••••', sub: 'Password', trail: I.pen, act: 'toPw' }))}
  <div class="sectionhead">App settings</div>${card(
    row({ title: 'Notifications', sub: nsub, trail: I.chev, act: 'toNotif' }),
    row({ title: 'Appearance', sub: S.appearance, trail: I.chev, act: 'toAppearance' }),
    row({ title: 'Maps', sub: S.mapApp === 'apple' ? 'Apple Maps' : S.mapApp === 'google' ? 'Google Maps' : 'Not chosen yet', trail: I.chev, act: 'toMaps' }),
    row({ title: 'Show assignment icons', sub: 'School and sports icons', trail: toggle(S.icons, 'toggleIcons', '', false, 'Show assignment icons') }))}
  <div style="height:16px"></div>${card(`<button class="row" data-act="signOut"><span class="ttl danger">Sign out</span></button>`)}</div>`;
};
SCREENS.appearance = () => `${toolbar({ back: true, title: 'Appearance' })}<div class="page" style="padding-top:12px">${card(...[['System default', 'Match your iPhone setting'], ['Light', 'Always use light'], ['Dark', 'Always use dark']].map(([t, s]) => row({ title: t, sub: s, trail: S.appearance === t ? I.check : '', act: 'appear', arg: t })))}<p class="note">The choice applies to the whole app right away.</p></div>`;
SCREENS.maps = () => `${toolbar({ back: true, title: 'Maps' })}<div class="page" style="padding-top:12px">${card(...[['apple', 'Apple Maps'], ['google', 'Google Maps']].map(([k, t]) => row({ title: t, sub: k === 'apple' ? 'Open addresses in Apple Maps' : 'Open addresses in Google Maps', trail: S.mapApp === k ? I.check : '', act: 'setMap', arg: k })))}<p class="note">${S.mapApp ? 'Addresses open in this app. If it isn’t installed, the App Store opens.' : 'You haven’t chosen yet. The first time you tap an address, you pick an app and the app remembers it.'}</p></div>`;
const PROFILE_EDIT = {
  name: ['Name', 'Name', 'Shown to your schedulers and team.', 'text'],
  title: ['Job title', 'Job title', 'Shown to your schedulers and team.', 'text'],
  phone: ['Phone number', 'Mobile phone', 'We’ll text a code to confirm a new number.', 'tel'],
  email: ['Email', 'Email', 'We’ll email a link to confirm a new address.', 'email'],
  address: ['Address', 'Home address', 'Used as your starting point for travel and mileage.', 'text'],
};
SCREENS.editField = (c) => { const [title, label, intro, type] = PROFILE_EDIT[c.k];
  return `${toolbar({ back: true, title })}<div class="page" style="padding-top:12px"><p class="t-body sec" style="margin:0 0 18px">${intro}</p>${field('ef', label, { type, attrs: type === 'tel' ? 'inputmode="tel"' : '', ...(c.k === 'phone' ? phoneMsg(F.ef) : {}) })}</div>
  <div class="footer" style="position:sticky;bottom:96px">${btn('Save', { act: 'saveField', disabled: !(F.ef || '').trim() || (c.k === 'phone' && !!phoneErr(F.ef)) })}</div>`; };
SCREENS.confirmCode = () => { const d = (F.code || '').padEnd(6, ' ').split('');
  return `${toolbar({ back: true, title: 'Confirm number' })}<div class="page" style="padding-top:12px"><p class="t-body sec" style="margin:0 0 8px">We sent a 6-digit code to ${esc(S.pend ? S.pend.v : '')}.</p>
  <div class="codeboxes">${d.map((c, i) => `<input data-bind="c${i}" inputmode="numeric" maxlength="1" value="${c.trim()}" aria-label="Digit ${i + 1}">`).join('')}</div>
  <button class="btn plain small" data-act="resendPending" style="padding:0">Resend code</button><p class="note">Demo: any 6 digits work. Your number changes only after you confirm.</p></div>
  <div class="footer" style="position:sticky;bottom:96px">${btn('Verify', { act: 'confirmPending', disabled: (F.code || '').length < 6 })}</div>`; };
SCREENS.confirmEmail = () => `${toolbar({ back: true, title: 'Confirm email' })}<div class="page" style="padding-top:12px"><div class="hero" style="padding-top:24px"><div class="iconTile">${I.mail}</div><h1 class="t-title1">Check your email</h1><p class="t-body sec" style="margin:8px 0 12px">We sent a link to ${esc(S.pend ? S.pend.v : '')}. Open it on this phone to confirm your new address.</p><p class="t-sub sec" style="margin:0">Your email changes only after you confirm.</p></div></div>
  <div class="footer"><div class="stack">${btn('Open the link (demo)', { act: 'confirmPending' })}${btn('Resend link', { kind: 'plain', act: 'resendPending' })}</div></div>`;
SCREENS.pw = () => { const ok = pwChecks(F.npw || '').every((c) => c[0]) && F.npw === F.cpw && F.opw; return `${toolbar({ back: true, title: 'Change password' })}<div class="page" style="padding-top:12px"><p class="t-body sec" style="margin:0 0 18px">Choose a new password you don’t use anywhere else.</p>${field('opw', 'Current password', { type: 'password' })}${field('npw', 'New password', { type: 'password' })}${field('cpw', 'Confirm new password', { type: 'password', err: F.cpw && F.cpw !== F.npw ? 'Passwords don’t match.' : '' })}${pwList(F.npw || '')}</div>
  <div class="footer" style="padding-bottom:120px">${btn('Update password', { act: 'updatePw', disabled: !ok })}</div>`; };
SCREENS.pwDone = () => `<div class="hero" style="padding-top:48px"><div class="iconTile">${I.tick}</div><h1 class="t-title1">Password updated</h1><p class="t-body sec" style="margin:8px 0 24px">You’ve been signed out on your other devices. Use your new password next time you sign in.</p>${btn('Done', { act: 'pwDone' })}</div>`;
SCREENS.notif = () => {
  const n = S.notif; const dis = !n.on || n.denied;
  const types = [['assignments', 'New or changed assignments', 'Schedule changes and new assignments'], ['soon', 'Assignment starting soon', 'Before you need to travel'], ['photos', 'Photo upload reminders', 'After you log End Assignment'], ['approved', 'Timesheet approved', 'When time and mileage are approved'], ['timeoff', 'Time off decisions', 'Approved or denied requests']];
  return `${toolbar({ back: true, title: 'Notifications' })}<div class="page" style="padding-top:12px">
  ${n.denied ? `<div class="card" style="padding:16px;margin-bottom:16px"><div class="t-head">Notifications are off for VIP</div><p class="t-sub sec" style="margin:4px 0 12px">You won’t get schedule changes or reminders. Turn notifications on in iPhone Settings.</p><button class="btn bordered small" data-act="openSettings">Open Settings</button></div>` : ''}
  ${card(row({ title: 'Allow notifications', trail: toggle(n.on && !n.denied, 'notifMaster', '', n.denied, 'Allow notifications') }))}
  <div class="sectionhead">What to notify me about</div><div class="${dis ? 'dim' : ''}">${card(...types.map(([k, t, s]) => row({ title: t, sub: s, trail: toggle(n.types[k], 'notifType', k, dis, t) })))}</div>
  <p class="note">${n.denied ? 'Turn notifications on in iPhone Settings to choose what you’re notified about.' : 'Notifications are sent only for your own assignments and requests. You can change this any time.'}</p></div>`;
};
