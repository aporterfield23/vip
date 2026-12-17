/* Actions, events and start-up */
const authPush = (n) => { S.auth.push(n); render(); document.getElementById('screen').scrollTop = 0; };
const curAsgId = () => cur().id;
const stepTo = (dir) => {
  const q = seq(); const c = cur(); const kind = c.n === 'offDetail' ? 'off' : 'asg';
  let i = q.findIndex((x) => x.k === kind && x.id === c.id); if (i < 0) return;
  // from a multi-day Time Off, step past all of its days
  let j = i + dir; while (j >= 0 && j < q.length && kind === 'off' && q[j].k === 'off' && q[j].id === c.id) j += dir;
  const t = q[j]; if (!t) return; const st = S.stacks[S.tab]; st[st.length - 1] = t.k === 'asg' ? { n: 'assignment', id: t.id } : { n: 'offDetail', id: t.id }; S.detailSeg = 'Details'; render();
};
const finishUpload = (a) => { a.photos = 'done'; a.upFailed = false; S.upload = null; if (a.ts) a.step = 'done'; if (S.notif.on && S.notif.types.photos) flash('Photos uploaded', a.org + ' is ready.'); else render(); };
const ACT = {
  // sign in
  toInvite: () => authPush('invite'), toSignin: () => { S.signingIn = true; authPush('signin'); },
  authBack: () => { S.auth.pop(); if (S.auth.length === 1) S.signingIn = false; render(); },
  checkInvite: () => { if ((F.invite || '').trim().toUpperCase() === INVITE) { F.inviteErr = false; F.acName = F.acName ?? 'Jordan Ellis'; F.acEmail = F.acEmail ?? 'jordan.ellis@example.com'; F.acPhone = F.acPhone ?? '(312) 555-0148'; authPush('createAccount'); } else { F.inviteErr = true; render(); } },
  toPassword: () => { S.profile.name = F.acName; S.profile.email = F.acEmail; S.profile.phone = F.acPhone; authPush('password'); },
  toMfa: () => authPush('mfa'), toCode: () => { F.code = ''; authPush('code'); setTimeout(() => document.querySelector('[data-bind="c0"]')?.focus(), 50); },
  resend: () => flash('Code sent', 'A new code is on its way.'),
  signinNext: () => { S.profile.email = F.siEmail; authPush('mfa'); },
  verify: () => { if (S.signingIn) { S.authed = true; S.tab = 'Schedule'; render(); afterEnter(); } else authPush('notifprime'); },
  askNotif: () => open('iosPerm'), skipNotif: () => { S.notif.on = false; S.overlay = null; authPush('allset'); },
  permAllow: () => { S.notif.on = true; S.notif.denied = false; S.overlay = null; authPush('allset'); },
  permDeny: () => { S.notif.on = false; S.notif.denied = true; S.overlay = null; authPush('allset'); },
  enter: () => { S.authed = true; S.tab = 'Schedule'; S.overlay = null; render(); afterEnter(); },
  // shell
  back: () => { const st = S.stacks[S.tab]; if (st.length > 1) st.pop(); S.detailSeg = 'Details'; render(); },
  tab: (t) => { if (S.tab === t) { S.stacks[t].length = 1; } S.tab = t; S.overlay = null; render(); },
  close: () => closeOverlay(), toast: () => { const t = S.toast; S.toast = null; if (t && t.act !== 'none') { S.tab = 'Schedule'; S.stacks.Schedule = [{ n: 'schedule' }]; S.schedSeg = 'Upcoming'; } render(); },
  schedSeg: (v) => { S.schedSeg = v; render(); }, tsSeg: (v) => { S.tsSeg = v; render(); }, detailSeg: (v) => { S.detailSeg = v; render(); }, toPart: (v) => { F.toPart = v; render(); },
  prevAsg: () => stepTo(-1), nextAsg: () => stepTo(1),
  openAsg: (id) => { S.tab = 'Schedule'; S.detailSeg = 'Details'; S.stacks.Schedule = [{ n: 'schedule' }, { n: 'assignment', id }]; S.overlay = null; render(); },
  openOff: (id) => push('offDetail', { id }), openTs: (id) => push('tsEntry', { id }),
  // journey
  startTravel: () => { F.startAddr = S.profile.address; open('startTravel', { id: curAsgId() }); },
  doStartTravel: () => { const a = asgOf(curAsgId()); a.log = a.log || {}; a.log.travelStart = a.start - 55; a.log.startAddr = F.startAddr; a.step = 'traveling'; closeOverlay(); },
  arrived: () => { const a = asgOf(curAsgId()); const mins = 28 + (a.id.charCodeAt(1) % 9) * 2; a.log.tmp = { start: a.log.travelStart, end: a.log.travelStart + mins, mins, miles: Math.round(estMiles(a)) }; open('travelLog', { id: a.id }); },
  tsEditOpen: () => { const e = tsOf(cur().id); const sp = travelSplit(e); F.tsDriveTo = String(sp[0]); F.tsDriveAfter = String(sp[1]); F.tsMiles = String(e.miles); F.tsTolls = String(e.tolls); F.tsReason = ''; F.tsTried = false; push('tsEdit', { id: cur().id }); },
  tsSave: () => { const e = tsOf(cur().id); const er = tsErrors(e); F.tsTried = true; const first = ['tsDriveTo', 'tsDriveAfter', 'tsMiles', 'tsTolls', 'tsReason'].find((k) => er[k]);
    if (first) { S.focusNext = first; render(); return; }
    if (er.none) { render(); document.getElementById('screen').scrollTop = 0; return; }
    e.driveTo = parseFloat(F.tsDriveTo); e.driveAfter = parseFloat(F.tsDriveAfter); e.drive = Math.round((e.driveTo + e.driveAfter) * 100) / 100; e.miles = parseFloat(F.tsMiles); e.tolls = parseFloat(F.tsTolls); e.reason = F.tsReason.trim(); e.edited = true;
    const st = S.stacks[S.tab]; if (st.length > 1) st.pop(); render(); flash('Changes saved', 'Sent for approval again.', 'none'); },
  tlEdit: () => { const a = asgOf(curAsgId()); F.tlHrs = String(roundUp15(a.log.tmp.mins) / 60); F.tlMiles = String(a.log.tmp.miles); F.tlReason = ''; S.overlay.edit = true; render(); },
  tlEditCancel: () => { S.overlay.edit = false; render(); },
  tsxOpen: () => { const a = asgOf(S.overlay.id); const d = tsData(a); F.tsxAssign = String(d.assign); F.tsxTrav = String(d.trav); F.tsxAfter = F.tsAfter || ''; F.tsxMiles = String(d.miles); F.tsxTolls = String(d.tolls.reduce((x, y) => x + y, 0)); F.tsxReason = ''; F.tsxTried = false; S.overlay.edit = true; render(); },
  tsxCancel: () => { S.overlay.edit = false; render(); },
  tsxSave: () => { const er = tsSheetErrors(); F.tsxTried = true; const first = ['tsxAssign','tsxTrav','tsxAfter','tsxMiles','tsxTolls','tsxReason'].find((k) => er[k]); if (first) { S.focusNext = first; render(); return; } if (er.none) { render(); return; }
    const a = asgOf(S.overlay.id); a.log = a.log || {}; if (isEnded(a)) { a.log.assignHrs = parseFloat(F.tsxAssign); a.log.afterHrs = parseFloat(F.tsxAfter); F.tsAfter = String(a.log.afterHrs); } a.log.travelHrs = parseFloat(F.tsxTrav); a.log.miles = parseFloat(F.tsxMiles); const t = parseFloat(F.tsxTolls); a.log.tolls = t > 0 ? [t] : []; a.log.tsReason = F.tsxReason.trim(); a.log.flag = true; S.overlay.edit = false; render(); },
  tlSave: () => { const a = asgOf(curAsgId()); const t = a.log.tmp; t.mins = Math.round(parseFloat(F.tlHrs || '0') * 60); t.miles = Math.round(parseFloat(F.tlMiles || '0')); t.flag = true; t.reason = F.tlReason; S.overlay.edit = false; render(); },
  tlConfirm: () => { const a = asgOf(curAsgId()); const t = a.log.tmp; a.log.arrived = t.end; a.log.travelHrs = roundUp15(t.mins) / 60; a.log.miles = t.miles; if (t.flag) a.log.flag = true; a.step = 'arrived'; closeOverlay(); flash('Arrived at ' + clock(t.end), 'Tap Start Assignment when you’re ready.', 'none');
    // Demo only: stands in for the local notification sent at the scheduled start time if the assignment still hasn't been started.
    clearTimeout(S.remindT); const rid = a.id; S.remindT = setTimeout(() => { const b = asgOf(rid); if (b.step === 'arrived') flash('Ready to start?', b.org + ' is scheduled for ' + clock(b.start) + '. Open Details to start the assignment.', 'none'); }, 9000); },
  startAsg: () => { const a = asgOf(curAsgId()); if (a.log.arrived != null && a.log.arrived < a.start - 10) { open('earlyStart', { id: a.id }); return; } ACT.startNow(); },
  startNow: () => { const a = asgOf(curAsgId()); clearTimeout(S.remindT); S.overlay = null; a.log.startAsg = a.start + 2; a.step = 'active'; render(); },
  endAsg: () => { const a = asgOf(curAsgId()); a.log.endAsg = a.end + 4; a.step = 'ended'; if (S.notif.on && S.notif.types.photos) setTimeout(() => { if (asgOf(a.id).photos === 'none') flash('Upload your photos', 'Photos from ' + a.org + ' are ready to upload.', 'none'); }, 12000); render(); },
  upload: () => { const a = asgOf(curAsgId()); a.photos = 'uploading'; a.upFailed = false; S.upload = { id: a.id, pct: 0 }; render(); clearInterval(S.upT); S.upT = setInterval(() => { if (!S.upload) return clearInterval(S.upT); S.upload.pct = Math.min(100, S.upload.pct + 9); if (S.upload.pct >= 100) { clearInterval(S.upT); finishUpload(a); } else render(); }, 260); },
  tsSheet: (id) => { F.toll = ''; F.rcAmt = ''; F.rcType = 'Parking'; F.receipt = false; const la = asgOf(id || curAsgId()).log; F.tsAfter = la && la.afterHrs != null ? String(la.afterHrs) : ''; F.tsAfterTried = false; open('tsSheet', { id: id || curAsgId() }); },
  attachReceipt: () => { F.receipt = true; render(); },
  removeReceipt: () => { F.receipt = false; render(); },
  rcOpen: () => { F.rcAmt = ''; F.rcType = 'Parking'; F.receipt = false; S.overlay.addRc = true; render(); },
  rcBack: () => { S.overlay.addRc = false; F.receipt = false; render(); },
  rcType: (t) => { F.rcType = t; render(); },
  rcSave: () => { const a = asgOf(S.overlay.id); a.log = a.log || {}; (a.log.receipts = a.log.receipts || []).push({ type: F.rcType || 'Parking', amt: parseFloat(F.rcAmt) }); F.rcAmt = ''; F.receipt = false; S.overlay.addRc = false; render(); },
  addToll: () => { const a = asgOf(S.overlay.id); a.log = a.log || {}; (a.log.tolls = a.log.tolls || []).push(parseFloat(F.toll)); F.toll = ''; render(); },
  submitTs: (id) => { const a = asgOf(id); if (!(parseFloat(F.tsAfter) >= 0)) { F.tsAfterTried = true; S.focusNext = 'tsAfter'; render(); return; } a.log = a.log || {}; a.log.afterHrs = parseFloat(F.tsAfter); const d = tsData(a); a.ts = true; if (a.photos === 'done') a.step = 'done';
    S.ts.push({ id: 'n' + a.id, org: a.org, sub: `${a.type} · ${fmtShortDate(a)}`, place: a.city, date: a.date, photo: d.assign, miles: d.miles, drive: Math.round((d.trav + d.after) * 100) / 100, driveTo: d.trav, driveAfter: d.after, tolls: d.tolls.reduce((t, x) => t + x, 0), reason: d.reason, status: 'Pending' }); closeOverlay(); },
  qrSheet: () => open('qr', { id: curAsgId() }), noteSheet: () => { F.noteText = ''; open('note', { id: curAsgId() }); },
  addNote: (id) => { const a = asgOf(id); (a.notes = a.notes || [{ who: PEOPLE.leadName, when: fmtShort(rel(-1)), text: 'Park behind the building. Check in at the front office and ask for the gym door key.' }]).unshift({ who: S.profile.name + ' (you)', when: 'Today', text: F.noteText.trim() }); S.detailSeg = 'Notes'; closeOverlay(); },
  toggleMore: () => { S.moreOpen = !S.moreOpen; render(); },
  report: () => open('report'), cantAttend: () => open('cantAttend'), mapPick: () => { if (S.mapApp) ACT.openMap(S.mapApp); else open('mapPick'); },
  call: (n) => { S.overlay = null; render(); location.href = phoneLink(n); },
  openMap: (w) => { S.mapApp = w; const a = asgOf(curAsgId()); const q = encodeURIComponent(a.address); window.open(w === 'apple' ? `https://maps.apple.com/?q=${q}` : `https://www.google.com/maps/search/?api=1&query=${q}`, '_blank', 'noopener'); closeOverlay(); },
  equip: () => { F.eqDesc = ''; F.eqType = 'Camera'; F.photoCount = 0; F.photoMB = 0; open('equip'); },
  eqType: (t) => { F.eqType = t; render(); }, eqClear: () => { F.photoCount = 0; F.photoMB = 0; render(); },
  eqPhotos: () => document.getElementById('eqFile').click(),
  sendEquip: () => { closeOverlay(); flash('Report sent', 'Your coordinator has been notified.', 'none'); },
  askDiscard: () => { const o = S.overlay; const dirty = o.n === 'equip' ? ((F.eqDesc || '').trim() || F.photoCount) : o.n === 'note' ? (F.noteText || '').trim() : o.n === 'reqTO' ? !!F.toStart : false; if (dirty) { S.overlay = { n: 'discard', under: o }; render(); } else closeOverlay(); },
  keepEditing: () => { S.overlay = S.overlay.under; render(); }, doDiscard: () => closeOverlay(),
  // time off
  reqTO: () => { F.toStart = ''; F.toEnd = ''; F.toPart = 'All Day'; F.toActive = 'start'; F.toMonth = ''; open('reqTO'); },
  toActive: (k) => { F.toActive = k; F.toMonth = ''; render(); },
  toPick: (iso) => { if ((F.toActive || 'start') === 'start') { F.toStart = iso; if (!F.toEnd || F.toEnd < iso) F.toEnd = iso; F.toActive = 'end'; } else F.toEnd = iso; F.toMonth = ''; render(); },
  toMonth: (d) => { const sel = (F.toActive === 'end' ? (F.toEnd || F.toStart) : F.toStart) || addDays(TODAY, 1); const [y, m] = (F.toMonth || sel.slice(0, 7)).split('-').map(Number); const n = new Date(Date.UTC(y, m - 1 + Number(d), 1)); F.toMonth = n.getUTCFullYear() + '-' + String(n.getUTCMonth() + 1).padStart(2, '0'); render(); },
  submitTO: () => { const s = F.toStart, e = F.toEnd || s; const single = s === e; const part = single ? F.toPart || 'All Day' : 'All Day'; const hours = single ? (part === 'All Day' ? 8 : 4) : (diffDays(s, e) + 1) * 8; S.off.push({ id: 't' + (S.off.length + 1), start: s, end: e, part, hours, status: 'Pending', requested: fmtShort(TODAY) }); closeOverlay(); },
  withdrawTO: (id) => open('withdrawTO', { id }), cancelTO: (id) => open('cancelTO', { id }),
  doWithdrawTO: (id) => { const o = toOf(id); o.status = 'Cancelled'; o.decided = fmtShort(TODAY); S.overlay = null; render(); }, doCancelTO: (id) => { const o = toOf(id); o.status = 'Cancelled'; o.decided = fmtShort(TODAY); S.overlay = null; render(); },
  // timesheets
  periodSheet: () => { const ph = document.getElementById('phone'), b = document.querySelector('[data-act="periodSheet"]'); if (ph && b) { const pr = ph.getBoundingClientRect(), br = b.getBoundingClientRect(), k = pr.width / ph.offsetWidth || 1; S.menuAnchor = { top: Math.round((br.bottom - pr.top) / k + 6), left: Math.max(12, Math.round((br.left - pr.left) / k)) }; } open('periodSheet'); }, setPeriod: (id) => { S.period = id; S.range = null; closeOverlay(); },
  rangeSheet: () => { F.rgFrom = ''; F.rgTo = ''; open('rangeSheet'); }, applyRange: () => { S.range = { from: F.rgFrom, to: F.rgTo }; closeOverlay(); },
  payRates: () => open('payRates'), openStatement: (id) => push('statement', { id }), ytd: (id) => push('ytd', { id }),
  savePdf: () => flash('Payment statement', 'PDF saved to Files (demo).', 'none'),
 
  // account
  editField: (k) => { F.ef = S.profile[k]; push('editField', { k }); }, saveField: () => { const k = cur().k, v = (F.ef || '').trim(); if ((k === 'phone' || k === 'email') && v !== S.profile[k]) { S.pend = { k, v }; F.code = ''; push(k === 'phone' ? 'confirmCode' : 'confirmEmail'); return; } S.profile[k] = v; const st = S.stacks[S.tab]; if (st.length > 1) st.pop(); render(); },
  confirmPending: () => { const { k, v } = S.pend; S.profile[k] = v; S.pend = null; F.code = ''; S.stacks.Account = [{ n: 'account' }]; render(); flash(k === 'phone' ? 'Phone number updated' : 'Email updated', k === 'phone' ? 'Your number is confirmed.' : 'Your new address is confirmed.', 'none'); },
  resendPending: () => flash(S.pend.k === 'phone' ? 'Code sent' : 'Link sent', S.pend.k === 'phone' ? 'A new code is on its way.' : 'A new link is on its way.', 'none'),
  photoSheet: () => open('photoSheet'), photoDone: (m) => { S.overlay = null; flash(m, 'Your profile photo was updated.', 'none'); },
  toPw: () => { F.opw = F.npw = F.cpw = ''; push('pw'); }, updatePw: () => { const st = S.stacks[S.tab]; st[st.length - 1] = { n: 'pwDone' }; render(); }, pwDone: () => { S.stacks.Account = [{ n: 'account' }]; render(); },
  togglePw: (k) => { S.showPw = S.showPw || {}; S.showPw[k] = !S.showPw[k]; S.focusNext = k; render(); },
  toAppearance: () => push('appearance'), toMaps: () => push('maps'), setMap: (w) => { S.mapApp = w; render(); },
  toNotif: () => push('notif'), notifMaster: () => { S.notif.on = !S.notif.on; render(); }, notifType: (k) => { S.notif.types[k] = !S.notif.types[k]; render(); },
  openSettings: () => { S.notif.denied = false; S.notif.on = true; render(); flash('Notifications on', 'Turned on in iPhone Settings (demo).', 'none'); },
  toggleIcons: () => { S.icons = !S.icons; render(); },
  appear: (t) => { S.appearance = t; if (t === 'System default') S.demoMode = null; setMode(); render(); },
  signOut: () => open('signOutAlert'), doSignOut: () => resetApp({ signedOut: true }),
};
function afterEnter() { clearTimeout(S.bannerT); if (S.notif.on && S.notif.types.assignments) S.bannerT = setTimeout(() => { if (S.authed) flash('Schedule updated', 'Lincoln High School now starts at 7:30 AM.'); }, 3500); }
function resetApp(o = {}) {
  clearInterval(S.upT); clearTimeout(S.bannerT); clearTimeout(flash.t);
  const keep = { appearance: S.appearance, demoMode: S.demoMode, icons: S.icons, mapApp: S.mapApp };
  Object.keys(F).forEach((k) => delete F[k]);
  Object.assign(S, { authed: false, auth: ['welcome'], signingIn: false, tab: 'Schedule', stacks: { Schedule: [{ n: 'schedule' }], 'Time Off': [{ n: 'timeoff' }], Timesheets: [{ n: 'timesheets' }], Account: [{ n: 'account' }] },
    schedSeg: 'Upcoming', tsSeg: 'Open', period: 'p1', range: null, detailSeg: 'Details', notif: { on: true, denied: false, types: { assignments: true, soon: true, photos: true, approved: true, timeoff: true } },
    profile: { name: 'Jordan Ellis', title: 'Event Photographer', phone: '(312) 555-0148', email: 'jordan.ellis@example.com', address: '2418 N Lincoln Ave, Chicago, IL 60614' },
    asg: JSON.parse(JSON.stringify(ASSIGNMENTS)), off: JSON.parse(JSON.stringify(TIMEOFF)), ts: JSON.parse(JSON.stringify(TS)), overlay: null, toast: null, upload: null }, keep);
  if (o.signedOut) { S.signingIn = true; S.auth = ['welcome']; }
  setMode(); render();
}
function jump(v) {
  if (v === 'auth') return resetApp();
  if (!S.authed) { resetApp(); S.authed = true; S.signingIn = false; }
  S.overlay = null;
  const m = { schedule: () => { S.tab = 'Schedule'; S.stacks.Schedule = [{ n: 'schedule' }]; }, today: () => ACT.openAsg('a1'), lead: () => ACT.openAsg('a3'), past: () => { S.schedSeg = 'Past 5 days'; S.tab = 'Schedule'; S.stacks.Schedule = [{ n: 'schedule' }]; },
    timeoff: () => { S.tab = 'Time Off'; S.stacks['Time Off'] = [{ n: 'timeoff' }]; }, timesheets: () => { S.tab = 'Timesheets'; S.stacks.Timesheets = [{ n: 'timesheets' }]; }, account: () => { S.tab = 'Account'; S.stacks.Account = [{ n: 'account' }]; },
    notif: () => { S.tab = 'Account'; S.stacks.Account = [{ n: 'account' }, { n: 'notif' }]; } };
  (m[v] || m.schedule)(); render();
}

document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-act]');
  if (S.moreOpen && !(t && t.dataset.act === 'toggleMore')) { S.moreOpen = false; if (!t || t.disabled || !t.dataset.act) { render(); return; } } // any other tap closes the menu
  if (!t || t.disabled) return; const act = t.dataset.act; if (!act) return;
  if (!t.closest('#phone') && !t.closest('.controls')) return; const fn = ACT[act]; if (fn) { e.preventDefault(); fn(t.dataset.arg); }
});
const NUMERIC_BINDS = ['rcAmt', 'tsxAssign', 'tlHrs', 'tlMiles', 'toll', 'tsxTrav', 'tsxAfter', 'tsAfter', 'tsxMiles', 'tsxTolls', 'tsDriveTo', 'tsDriveAfter', 'tsMiles', 'tsTolls']; // amounts: digits and one decimal point only
document.addEventListener('input', (e) => {
  const t = e.target; if (t.id === 'eqFile') return; const b = t.dataset && t.dataset.bind; if (!b) return;
  if (/^c\d$/.test(b)) { const i = +b[1]; const d = t.value.replace(/\D/g, '').slice(-1); const cur = (F.code || '').padEnd(6, ' ').split(''); cur[i] = d || ' '; F.code = cur.join('').replace(/ +$/, ''); S.focusNext = d && i < 5 ? 'c' + (i + 1) : b; render(); return; }
  if (NUMERIC_BINDS.includes(b)) { const v = t.value.replace(/[^\d.]/g, '').replace(/^(\d*\.\d*).*$/, (m, x) => x); const caret = t.selectionStart ?? v.length; const lost = t.value.length - v.length; t.value = v; try { t.setSelectionRange(Math.max(0, caret - lost), Math.max(0, caret - lost)); } catch (err) {} F[b] = v; render(); return; }
  if (b === 'acPhone' || (b === 'ef' && S.authed && cur().k === 'phone')) {
    const caret = t.selectionStart ?? t.value.length; const before = t.value.slice(0, caret).replace(/\D/g, '').length; const f = fmtPhone(t.value);
    let pos = f.length, seen = 0; if (before < phoneDigits(t.value).length) { pos = 0; for (let i = 0; i < f.length && seen < before; i++) { pos = i + 1; if (/\d/.test(f[i])) seen++; } }
    t.value = f; try { t.setSelectionRange(pos, pos); } catch (err) {} F[b] = f; render(); return;
  }
  F[b] = t.value; render();
});
document.addEventListener('change', (e) => { const t = e.target; if (t.id === 'eqFile') { F.photoCount = (F.photoCount || 0) + t.files.length; F.photoMB = (F.photoMB || 0) + [...t.files].reduce((s, f) => s + f.size, 0) / 1048576; render(); } });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && S.moreOpen) { S.moreOpen = false; render(); } });
document.addEventListener('keydown', (e) => { if (e.key === 'Backspace' && /^c\d$/.test(e.target.dataset?.bind || '') && !e.target.value) { const i = +e.target.dataset.bind[1]; if (i > 0) { S.focusNext = 'c' + (i - 1); render(); } } });

const fitPhone = () => { const p = phone(); if (!p) return; const z = document.body.classList.contains('full') || innerWidth <= 440 ? 1 : Math.max(0.6, Math.min(1, (innerHeight - 88) / 872)); p.style.zoom = z; };
function setFull(on) {
  document.body.classList.toggle('full', on); const b = document.getElementById('full');
  b.textContent = on ? '✕ Exit full screen' : '⤢ View full screen'; b.setAttribute('aria-pressed', on); fitPhone();
  try { if (on && document.documentElement.requestFullscreen && !document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {}); else if (!on && document.fullscreenElement) document.exitFullscreen(); } catch (e) {}
}
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && document.body.classList.contains('full')) setFull(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.classList.contains('full')) setFull(false); });
addEventListener('resize', fitPhone);
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('full').onclick = () => setFull(!document.body.classList.contains('full'));
  document.getElementById('light').onclick = () => { S.appearance = 'System default'; S.demoMode = 'light'; setMode(); render(); };
  document.getElementById('dark').onclick = () => { S.appearance = 'System default'; S.demoMode = 'dark'; setMode(); render(); };
  document.getElementById('restart').onclick = () => resetApp();
  document.getElementById('offline').onclick = () => setOffline(!S.offline);
  document.getElementById('jump').onchange = (e) => { if (e.target.value) jump(e.target.value); };
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { setMode(); render(); });
  if (location.hash === '#dark') S.demoMode = 'dark';
  setMode(); render(); fitPhone();
  if (location.hash.startsWith('#go=')) jump(location.hash.slice(4));
});
