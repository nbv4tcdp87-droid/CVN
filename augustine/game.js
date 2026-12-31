// Take Up and Read: the engine. Story text lives in story.js.
{
const $ = i => document.getElementById(i), esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const NAMES = {
  'monica-young': 'Monica, your mother', monica: 'Monica', patricius: 'Patricius, your father', master: 'The schoolmaster', wrecker: 'One of the Wreckers', her: 'Her', friend: 'Your friend', faustus: 'Faustus', ambrose: 'Ambrose', beggar: 'A beggar', nebridius: 'Nebridius', alypius: 'Alypius',
  simplicianus: 'Simplicianus', ponticianus: 'Ponticianus', licentius: 'Licentius', adeodatus: 'Adeodatus', notary: 'The notary', valerius: 'Valerius, bishop of Hippo', captive: 'A captive', possidius: 'Possidius',
  'aug-boy': 'Augustine as a boy', 'aug-youth': 'Augustine at sixteen', 'aug-young': 'Augustine at Carthage', 'aug-man': 'Augustine in Italy', 'aug-bishop': 'Augustine the bishop', 'aug-old': 'Augustine in old age',
};
const MOTES = { champaigne: 'gold', light: 'gold', destruction: 'ember', basilica: 'dust', memory: 'dust', robert: 'dust', hidalgo: 'dust' };
const PICS = window.PICS, RATIO = window.RATIO, FACES = window.FACES, FIGS = window.FIGS, MUSIC = window.MUSIC;
// ---------- compile the script ----------
const dlg = $('dlg'), ops = [], labels = {}, chapters = [], chOf = [], TRIALS = {};
{
  const L = window.STORY.split('\n');
  const tagsOf = t => { const o = {}; (t || '').split(/\s+/).filter(Boolean).forEach(x => { let m; if (/^[MIV]$/.test(x)) o[x] = 1; else if ((m = x.match(/^(\w+)\+1$/))) (o.inc = o.inc || []).push(m[1]); else if (x.startsWith('if:')) o.if = x.slice(3); else if (x.includes('=')) { const [k, v] = x.split('='); (o.set = o.set || {})[k] = v; } else o[x] = 1; }); return o; };
  const refOf = x => { const m = x.match(/\s*\{\{(.*)\}\}\s*$/); if (!m) return { x }; const [ref, la, en] = m[1].split('|'); return { x: x.slice(0, m.index), ref, la, en }; };
  let trial = '';
  const put = o => { chOf[ops.length] = chapters.at(-1)?.k; return ops.push(o) - 1; };
  const run = lines => {
    const ifs = [];
    for (let i = 0; i < lines.length; i++) {
      const s = lines[i].trim(); if (!s) continue; let m;
      if (s.startsWith('@ch ')) { const [k, n, t, p] = s.slice(4).split('|'); chapters.push({ k, n, t, p, at: ops.length }); put({ t: 'ch', k, n, title: t, p }); }
      else if (s.startsWith('@if ')) ifs.push(put({ t: 'if', c: s.slice(4) }));
      else if (s === '@else') { const j = put({ t: 'jump' }); ops[ifs.pop()].no = ops.length; ifs.push(j); }
      else if (s === '@end') { const q = ops[ifs.pop()]; if (q.t === 'if') q.no = ops.length; else q.to = ops.length; }
      else if (s.startsWith('@')) { m = s.match(/^@(\S+)\s*(.*)$/); if (m[1] === 'trial') trial = m[2] === 'off' ? '' : m[2]; put({ t: 'cmd', c: m[1], a: m[2] }); }
      else if (/^:\w+$/.test(s)) labels[s.slice(1)] = ops.length;
      else if (s.startsWith('?')) {
        const q = { t: 'choice', trial: s.startsWith('??') && trial, slip: s.startsWith('?!'), opts: [] }; let p = s.replace(/^\?[?!]?\s*/, '');
        if (p === '{solo}') { q.solo = 1; p = ''; }
        if (q.trial) { TRIALS[trial] = (TRIALS[trial] || 0) + 1; const a = p.split('|').map(x => x.trim()); q.who = a[0] === '-' ? '' : a[0]; q.label = a[1]; p = a[2]; }
        q.p = p; const at = put(q), jumps = []; let body = null, o = null; const close = () => { if (o) { o.to = ops.length; run(body); const j = put({ t: 'jump' }); if (q.slip) ops[j].to = at; else jumps.push(j); } };
        for (i++; lines[i].trim() !== '.' || /^\s/.test(lines[i]); i++) { const l = lines[i].replace(/^  /, ''); if (lines[i].startsWith('+')) { close(); if (q.slip) { const [x, y] = lines[i].slice(1).split('=>').map(z => z.trim()); o = { x, y, g: {} }; } else { m = lines[i].match(/^\+\s*(.*?)\s*(?:\{([^{}]*)\})?\s*$/); o = { x: m[1], g: tagsOf(m[2]) }; } q.opts.push(o); body = []; } else body.push(l); }
        close(); q.end = ops.length; jumps.forEach(j => ops[j].to = q.end);
      }
      else if ((m = s.match(/^(~~?|=)(\*?)\s*(.*)$/))) put({ t: 'say', voice: m[1] === '=' ? 0 : m[1].length, pen: m[1] === '=', rec: !!m[2], ...refOf(m[3]) });
      else if ((m = s.match(/^([a-z][a-z-]*)(\*?): (.*)$/))) put({ t: 'say', who: m[1], rec: !!m[2], ...refOf(m[3]) });
      else put({ t: 'say', x: s });
    }
  };
  run(L); ops.forEach((o, i) => o.i = i);
}
const SIG = ops.length + ':' + window.STORY.length, SIGS = [SIG];
const PENS = ops.filter(o => o.pen).length;

// ---------- storage ----------
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('tur.' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('tur.' + k, JSON.stringify(v)); return true; } catch { return false; } } };
const conf = Object.assign({ speed: 3, size: 2, music: 60, fx: 70, auto: 3 }, store.get('conf', {}));
if (store.get('sig', '') !== SIG) { store.set('sig', SIG); store.set('chapters', {}); store.set('seen', []); }
const found = new Set(store.get('notes', [])), seen = new Set(store.get('seen', []));

// ---------- state ----------
const fresh = () => ({ pc: 0, v: { M: 0, I: 0, V: 0, claps: 0, recs: 0, same: 0, same_n: 0 }, reg: [], codex: [], sl: null, bg: '', mus: '', amb: '', cast: ['', ''], idle: 0, outfit: 'bishop', name: 'Augustine', ch: 'pro', trial: '', white: 0 });
let S = fresh(), cs = null, back = [], log = [], busy = false, playing = false, typed = null, waiting = null, auto = false, skip = false, timer = 0, gen = 0;
const copy = o => JSON.parse(JSON.stringify(o)), calm = matchMedia('(prefers-reduced-motion:reduce)');
const sleep = ms => new Promise(r => setTimeout(r, skip ? Math.min(ms, 30) : ms));

// ---------- sound ----------
let ctx, gM, gF, mus = null, amb = null, LEN = null; const bufs = {};
function audio() {
  if (!ctx) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ctx = new A(); gM = ctx.createGain(); gF = ctx.createGain(); gM.connect(ctx.destination); gF.connect(ctx.destination); vol(); if (S.mus) music(S.mus, 1); if (S.amb) ambient(S.amb, 1); }
  if (ctx.state === 'suspended') ctx.resume();
}
const vol = () => { if (!ctx) return; gM.gain.value = (conf.music / 100) ** 1.6 * .9; gF.gain.value = (conf.fx / 100) ** 1.6; };
const load = n => bufs[n] = bufs[n] || (LEN ? Promise.resolve() : fetch('music/lengths.json').then(r => r.json()).then(j => LEN = j).catch(() => LEN = {})).then(() => fetch('music/' + n + '.mp3')).then(r => r.arrayBuffer()).then(b => ctx.decodeAudioData(b)).catch(() => null);
function loop(n, out, peak, fade) {
  const h = { n, g: ctx.createGain(), dead: false }; h.g.gain.value = 0; h.g.connect(out);
  load(n).then(b => { if (!b || h.dead) return; h.s = ctx.createBufferSource(); h.s.buffer = b; h.s.loop = true; const l = LEN[n]; if (l) { h.s.loopStart = .4; h.s.loopEnd = Math.min(b.duration, .4 + l); } h.s.connect(h.g); h.s.start(0, l ? .5 : 0); h.g.gain.linearRampToValueAtTime(peak, ctx.currentTime + fade); });
  h.stop = f => { h.dead = true; const t = ctx.currentTime; h.g.gain.cancelScheduledValues(t); h.g.gain.setValueAtTime(h.g.gain.value, t); h.g.gain.linearRampToValueAtTime(0, t + f); if (h.s) h.s.stop(t + f + .1); };
  return h;
}
let musT = 0;
function music(n, force) { // each place has its own piece
  S.mus = n === 'off' ? '' : n; clearTimeout(musT); if (!ctx) return; if (skip && !force) { musT = setTimeout(() => music(S.mus || 'off', mus?.n !== S.mus), 300); return; }
  if (mus && mus.n === S.mus && !force) return; mus && mus.stop(2.2); mus = S.mus ? loop(S.mus, gM, window.GAINS[S.mus] || 1, 2) : null; for (const k in bufs) if (LEN && LEN[k] > 20 && k !== S.mus) delete bufs[k];
}
function ambient(n, force) { S.amb = n === 'off' ? '' : n; if (!ctx) return; if (amb && amb.n === S.amb && !force) return; amb && amb.stop(1.2); amb = S.amb ? loop(S.amb, gF, .55, 1.5) : null; }
function sfx(n, g = .8) { if (!ctx || skip) return; load(n).then(b => { if (!b) return; const s = ctx.createBufferSource(), q = ctx.createGain(); s.buffer = b; q.gain.value = g; s.connect(q); q.connect(gF); s.start(); }); }
document.addEventListener('visibilitychange', () => { if (ctx) document.hidden ? ctx.suspend() : ctx.resume(); });

// ---------- picture ----------
const pic = $('pic'), body = document.body, [lay0, lay1] = $('bg').children; let top = lay0, fadeT = 0; const own = n => PICS[n] ? n : 'rembrandt', art = n => 'pic/' + own(n) + '.webp', thumb = n => 'pic/t/' + own(n) + '.webp';
const ready = {}; const pre = src => ready[src] = ready[src] || new Promise(r => { const i = new Image(); i.onload = i.onerror = () => r(); i.src = src; });
// The picture fills the screen, and drifts along whatever doesn't fit. Where filling it would cut too much away, the picture melts into a blurred wash of itself.
function place(l, n) {
  const p = PICS[n], r = RATIO[n], W = pic.clientWidth, H = pic.clientHeight, V = H * (H > W ? .76 : .82), im = l.lastElementChild, wash = l.firstElementChild; let w = Math.max(W, H * r); const wide = r < 1.1 ? 1.35 : 2.4;
  if (w / r > H * 1.42 && !(p.fill && W > H)) w = H * (p.z || 1.2) * r; else if (w > W * wide && H > W) w = W * wide; let h = w / r; if (w >= W && h >= H && w < W * 1.05 && h < H * 1.05) { w *= 1.06; h *= 1.06; }
  const at = i => [w > W ? (W - w) * p.px[i] / 100 : (W - w) / 2, h > H ? Math.max(H - h, Math.min(0, (V - h) * p.py[i] / 100)) : 0], a = at(0), b = at(1), d = Math.hypot(a[0] - b[0], a[1] - b[1]), tr = q => `translate3d(${q[0].toFixed(1)}px,${q[1].toFixed(1)}px,0)`;
  im.className = (w < W - 1 ? 'soft-x' : '') + (h < H - 1 ? ' soft-y' : ''); if (im.className) wash.src = thumb(n); wash.hidden = !im.className; im.style.width = w + 'px'; im.style.height = h + 'px'; im.drift?.cancel(); im.drift = null;
  if (calm.matches) im.style.transform = tr([a[0] * .6 + b[0] * .4, a[1] * .6 + b[1] * .4]); else im.drift = im.animate([{ transform: tr(a) + ' scale(1)' }, { transform: tr(b) + (d < 8 ? ' scale(1.05)' : ' scale(1)') }], { duration: Math.max(26, d / 9) * 1000, direction: 'alternate', iterations: Infinity, easing: 'ease-in-out', fill: 'both' });
}
async function setBg(n, quick) {
  n = own(n); S.bg = n; const g = gen; if (top.dataset.n) clearStage();  if (quick && top.dataset.n !== n) top.classList.remove('on'); await Promise.race([pre(art(n)), sleep(6000)]); if (g !== gen) return;
  const old = top, nx = old === lay0 ? lay1 : lay0; clearTimeout(fadeT); if (+$('veil').style.opacity) { old.style.transition = 'none'; old.classList.remove('on'); void old.offsetWidth; old.style.transition = ''; } // out of the dark: the last picture isn't there any more
  nx.style.transition = 'none'; nx.classList.remove('on'); nx.lastElementChild.src = art(n); nx.dataset.n = n; place(nx, n); void nx.offsetWidth; nx.style.transition = ''; nx.style.zIndex = 2; old.style.zIndex = 1; nx.classList.add('on'); top = nx; $('veil').style.opacity = 0; fadeT = setTimeout(() => old.classList.remove('on'), 950);
  const p = PICS[n]; $('lab').innerHTML = `<span><b>${esc(p.a)}</b>, ${esc(p.y)}</span>`; $('lab').setAttribute('aria-label', 'About this picture: ' + p.t);
  motes(MOTES[n]); if (!quick) await sleep(500);
}
// the choices and the label sit on top of the text field, however tall it is
new ResizeObserver(measure).observe($('panel'));
function measure() { // --ph: height of the text field. --cl: how far the name and the buttons stick up above it
  const p = $('panel').getBoundingClientRect(), b = $('bar').getBoundingClientRect(); body.style.setProperty('--ph', $('panel').offsetHeight + 'px'); body.style.setProperty('--cl', Math.round(Math.max(p.top - b.top, parseFloat(getComputedStyle($('panel')).fontSize) * 1.2) + 8) + 'px'); lift();
}
// when there are choices in front of somebody's face, the face moves up above them, and if there isn't room it goes out until they've gone
function lift() {
  const box = $('choices'), up = !box.hidden && box.children.length ? [...box.children].map(e => e.getBoundingClientRect()) : [];
  for (const f of [cast.l, cast.r]) {
    if (!f || f.k === 'light') continue; f.style.setProperty('--up', '0px'); f.classList.remove('gone'); const a = f.offsetLeft + f.offsetWidth * .2, z = f.offsetLeft + f.offsetWidth * .8, hit = up.filter(r => r.left < z && r.right > a); if (!hit.length) continue;
    const n = k => parseFloat(getComputedStyle(f).getPropertyValue(k)), u = f.offsetHeight / n('--fh'), below = n('--fb') * u, chin = pic.clientHeight - n('--ph') - n('--cl'), head = f.offsetHeight - below, want = chin - Math.min(...hit.map(r => r.top)) + 8, room = Math.max(0, chin - head - 6);
    if (want <= 0) continue; if (want - room > head * .2) f.classList.add('gone'); else f.style.setProperty('--up', Math.round(Math.min(want, room)) + 'px');
  }
}
// ---------- stage ----------
// Whoever speaks comes into the frame at the side, Augustine on the left and the others on the right, and stays while the talk goes on. The faces themselves never move.
// paintings that already show these people
const SELF = { scheffer: ['aug-man', 'monica', 'aug-bishop'], assereto: ['aug-young', 'monica'], hidalgo: ['aug-man'], tolle: ['aug-man'], champaigne: ['aug-bishop'], ambrose: ['ambrose'], theodosius: ['ambrose'], maillart: ['aug-man', 'ambrose', 'adeodatus', 'alypius'], tristan: ['monica'], rubens: ['aug-old', 'aug-bishop'], coello: ['aug-old'], lateran: ['aug-old', 'aug-bishop'] };
const figOf = id => { const f = id === 'you' ? 'aug-' + S.outfit : id; return SELF[S.bg]?.includes(f) ? '' : f; }, fig = k => 'fig/' + k + '.webp';
const cast = { l: null, r: null }; let turns = 0;
const noteCast = () => S.cast = [cast.l?.k || '', cast.r?.k || ''];
function leave(s, ms = 400) {
  const f = cast[s]; if (!f) return; cast[s] = null; noteCast(); if (!ms || calm.matches || skip) return f.remove();
  f.classList.add('off'); const o = getComputedStyle(f).opacity; f.animate([{ opacity: o, transform: 'none' }, { opacity: 0, transform: `translateX(${s === 'l' ? -4 : 4}%)` }], { duration: ms, easing: 'ease-in', fill: 'forwards' }); setTimeout(() => f.remove(), ms + 40);
}
const clearStage = ms => { leave('l', ms); leave('r', ms); S.idle = 0; };
function bring(s, k, at_once) { // returns how long the words should wait for the speaker
  leave(s, at_once ? 0 : 280); const f = document.createElement('div'); f.className = 'fig ' + s; f.k = k; f.at = 0; let im = null;
  if (k === 'light') f.classList.add('light'); else { const [w, h, p, c] = FIGS[k], z = Math.min(74 / h, 21.5 / p); f.style.setProperty('--fb', (h * z * (1 - c)).toFixed(2)); f.style.setProperty('--fw', (w * z).toFixed(2)); f.style.setProperty('--fh', (h * z).toFixed(2)); im = new Image(); im.alt = ''; im.src = fig(k); f.append(im); }
  cast[s] = f; noteCast(); $('stage').append(f); if (at_once || skip || calm.matches) return 0;
  const go = [f.animate([{ transform: `translateX(${s === 'l' ? -20 : 20}%)` }, { transform: 'none' }], { duration: 760, easing: 'cubic-bezier(.16,.8,.24,1)', fill: 'backwards' }), f.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 440, easing: 'ease-out', fill: 'backwards' })];
  if (im && !im.complete) { go.forEach(a => a.pause()); Promise.race([pre(fig(k)), new Promise(r => setTimeout(r, 1600))]).then(() => go.forEach(a => a.play())); } return 380;
}
const setCast = c => ['l', 'r'].forEach((s, i) => { const k = c?.[i] || ''; if ((cast[s]?.k || '') === k) return; leave(s, 0); if (k) bring(s, k, 1); });
const augAhead = () => { for (let i = S.pc; i < ops.length; i++) { const o = ops[i]; if (o.who === 'you') return true; if (o.c === 'bg' || o.t === 'ch') return false; } return false; };
function cue(o) {
  const k = o.voice === 1 ? 'light' : o.who ? figOf(o.who) : ''; let s = '', wait = 0;
  if (k === 'light' || FIGS[k]) {
    S.idle = 0; s = cast.l?.k === k ? 'l' : cast.r?.k === k ? 'r' : '';
    if (!s) { s = o.who === 'you' ? 'l' : 'r'; if (s === 'r' && cast.r && k !== 'light' && (cast.l ? !cast.l.k.startsWith('aug-') && cast.l.at < cast.r.at : !augAhead())) s = 'l'; wait = bring(s, k); }
    cast[s].at = ++turns;
  } else if (!o.who && !o.q && !o.pen && ++S.idle > 2) clearStage(700); // a longer stretch of narration gets the painting to itself
  for (const q of 'lr') cast[q]?.classList.toggle('on', q === s); $('stage').classList.toggle('quiet', !s); return wait;
}
// drifting snow, sparks, gold
let mk = '', ps = [], raf = 0; const cv = $('motes'), cx = cv.getContext('2d');
function motes(kind = '') {
  mk = calm.matches ? '' : kind; cancelAnimationFrame(raf); const w = cv.width = cv.clientWidth, h = cv.height = cv.clientHeight; cx.clearRect(0, 0, w, h); if (!mk) return;
  const n = { snow: 70, snowfew: 14, ember: 46, gold: 34, rain: 90, dust: 22 }[mk], r = Math.random; ps = Array.from({ length: n }, () => ({ x: r() * w, y: r() * h, s: r(), p: r() * 7 })); let last = 0;
  const step = t => { raf = requestAnimationFrame(step); if (t - last < 32) return; last = t; cx.clearRect(0, 0, w, h);
    for (const p of ps) { const q = t / 1000 + p.p;
      if (mk[0] === 's') { p.y += .5 + p.s; p.x += Math.sin(q) * .5; cx.fillStyle = 'rgba(255,255,255,.85)'; cx.beginPath(); cx.arc(p.x, p.y, 1.2 + p.s * 2, 0, 7); cx.fill(); }
      else if (mk === 'rain') { p.y += 17 + p.s * 8; p.x -= 4; cx.strokeStyle = 'rgba(225,235,250,.42)'; cx.lineWidth = 1.4; cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(p.x + 5, p.y - 24); cx.stroke(); }
      else if (mk === 'ember') { p.y -= .7 + p.s * 1.3; p.x += Math.sin(q * 1.4) * .9; cx.fillStyle = `rgba(255,${150 + p.s * 80 | 0},70,${.35 + .5 * Math.abs(Math.sin(q * 3))})`; cx.beginPath(); cx.arc(p.x, p.y, 1 + p.s * 1.8, 0, 7); cx.fill(); }
      else { p.y -= .16 + p.s * .3; p.x += Math.sin(q * .6) * .3; cx.fillStyle = `rgba(${mk === 'gold' ? '255,214,110' : '235,238,250'},${(.12 + .6 * Math.abs(Math.sin(q * .8))) * (mk === 'gold' ? 1 : .5)})`; cx.beginPath(); cx.arc(p.x, p.y, 1 + p.s * 1.9, 0, 7); cx.fill(); }
      if (p.y > h + 26) { p.y = -10; p.x = r() * (w + 60); } if (p.y < -12) { p.y = h + 8; p.x = r() * w; } if (p.x < -20) p.x = w + 10; } };
  raf = requestAnimationFrame(step);
}
let rs = 0; addEventListener('resize', () => { clearTimeout(rs); rs = setTimeout(() => { if (!top.dataset.n) return; place(top, top.dataset.n); motes(MOTES[S.bg]); }, 80); });

// ---------- words ----------
const WORD = {}, alts = []; window.WORDS.forEach(w => { WORD[w[0]] = w; w[2].split('|').forEach(p => alts.push([p, w[0]])); }); alts.sort((a, b) => b[0].length - a[0].length);
let findWords = null; try { findWords = new RegExp('(?<![\\wÀ-ÿ])(?:' + alts.map(a => '(' + a[0] + ')').join('|') + ')(?![\\wÀ-ÿ])', 'g'); } catch { /* an old browser: no underlines */ }
function gloss(t, inButton) { // marks the church words in a line of plain text
  if (!findWords) return esc(t); let h = '', at = 0; const done = {};
  for (const m of String(t).matchAll(findWords)) { const id = alts[m.findIndex((x, i) => i && x !== undefined) - 1][1]; if (done[id]) continue; done[id] = 1; h += esc(t.slice(at, m.index)) + `<dfn data-g="${id}"${inButton ? '' : ' tabindex="0"'}>${esc(m[0])}</dfn>`; at = m.index + m[0].length; }
  return h + esc(String(t).slice(at));
}
const tipEl = $('tip'); let tipFor = null, tipT = 0, touch = false;
const tile = o => '&#8288;' + (o.la ? `<button class="pt" data-r="${o.i}" aria-label="The Latin: ${esc(o.ref)}"></button>` : '<span class="pt"></span>');
const tipHTML = e => { if (e.dataset.r) { const o = ops[+e.dataset.r]; return `<b>${esc(o.ref)}</b><p class="la" lang="la">${esc(o.la)}</p>${o.en ? `<p class="pu">${esc(o.en)} <span>Pusey, 1838</span></p>` : ''}`; } if (e.id === 'name') return `<b>${esc(NAMES[e.dataset.k] || S.name)}</b><p>Portrait: ${esc(FACES[e.dataset.k])}.</p>`; const w = WORD[e.dataset.g]; return `<b>${esc(w[1])}</b>${w[3] ? `<i>${esc(w[3])}</i>` : ''}<p>${esc(w[4])}</p>`; };
function tip(e) {
  clearTimeout(tipT); if (tipFor === e) return; tipFor = e; (dlg.open ? dlg : body).append(tipEl); tipEl.innerHTML = tipHTML(e); tipEl.classList.add('on'); e.setAttribute('aria-describedby', 'tip');
  const a = e.dataset.r && $('text').contains(e) ? { left: e.getBoundingClientRect().left, width: 12, top: $('text').getBoundingClientRect().top, bottom: innerHeight } : e.getClientRects()[0] || e.getBoundingClientRect(), w = tipEl.offsetWidth, h = tipEl.offsetHeight; tipEl.style.left = Math.max(10, Math.min(innerWidth - w - 10, a.left + a.width / 2 - w / 2)) + 'px'; tipEl.style.top = (a.top - h - 12 > 8 ? a.top - h - 12 : Math.min(innerHeight - h - 8, a.bottom + 12)) + 'px';
}
const untip = ms => { clearTimeout(tipT); tipT = setTimeout(() => { tipFor?.removeAttribute('aria-describedby'); tipFor = null; tipEl.classList.remove('on'); }, ms || 0); };
const termOf = t => t instanceof Element ? t.closest('[data-g],[data-r],#name[data-k]') : null;
document.addEventListener('pointerdown', e => { touch = e.pointerType !== 'mouse'; if (tipFor && !termOf(e.target) && !e.target.closest('#tip')) untip(); }, true);
document.addEventListener('pointerover', e => { if (e.pointerType !== 'mouse') return; const t = termOf(e.target); if (t) tip(t); else if (e.target.closest?.('#tip')) clearTimeout(tipT); });
document.addEventListener('pointerout', e => { if (e.pointerType === 'mouse' && (termOf(e.target) || e.target.closest?.('#tip'))) untip(160); });
document.addEventListener('focusin', e => { const t = termOf(e.target); if (t && t.matches(':focus-visible')) tip(t); }); document.addEventListener('focusout', e => { if (termOf(e.target)) untip(80); });
document.addEventListener('click', e => { const t = termOf(e.target); if (!t || t.closest('button:not(#name):not(.pt)')) return; if (touch || t.id === 'name' || t.dataset.r) { e.stopPropagation(); e.preventDefault(); if (tipFor === t && touch) untip(); else tip(t); } }, true);
document.addEventListener('scroll', () => tipFor && untip(), true);

// ---------- text ----------
const nameOf = w => w === 'you' ? S.name : NAMES[w] || w;
// a long speech is given in screens of a few lines, so that the text field never grows
const probe = document.createElement('p'); probe.id = 'probe'; probe.setAttribute('aria-hidden', 'true'); $('panel').append(probe);
function screens(x) {
  const max = parseFloat(getComputedStyle($('text')).minHeight) + 3, fits = t => { probe.textContent = t + ' •'; return probe.offsetHeight <= max; }; if (!(max > 20) || fits(x)) return [x];
  const u = x.match(/.+?(?:[.!?…]+["'”’)]*(?=\s|$)|$)\s*/gs).flatMap(t => fits(t) ? [t] : t.split(/(?<=[,;:]\s)/)), out = []; let cur = '';
  for (const t of u) { if (cur && !fits(cur + t)) { out.push(cur.trim()); cur = ''; } cur += t; } if (cur.trim()) out.push(cur.trim());
  if (out.length === 2) { let best = 1e9, pick = 0; for (let i = 1; i < u.length; i++) { const p = u.slice(0, i).join('').trim(), q = u.slice(i).join('').trim(), d = Math.abs(p.length - q.length) + (/[.!?…]["'”’)]*$/.test(p) ? 0 : 60); if (d < best && fits(p) && fits(q)) best = d, pick = [p, q]; } if (pick) return pick; }
  return out;
}
let pages = [];
function show(o, instant) {
  const nm = $('name'), who = o.pen ? 'You write' : o.who ? nameOf(o.who) : '', k = o.who ? figOf(o.who) : '', changed = nm.textContent !== who, wait = cue(o); untip();
  nm.textContent = who; nm.hidden = !who; if (k && FACES[k]) nm.dataset.k = k; else delete nm.dataset.k; nm.tabIndex = nm.dataset.k ? 0 : -1; if (changed && who && !instant && !skip && !calm.matches) nm.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, delay: wait * .7, fill: 'backwards' });
  $('panel').classList.toggle('voice', o.voice === 1); $('panel').classList.toggle('whisper', o.voice === 2); $('panel').classList.toggle('pen', !!o.pen); if (o.pen && !instant) sfx('quill', .4); $('panel').classList.remove('solo', 'empty'); $('live').textContent = (who ? who + ': ' : '') + o.x;
  pages = o.q ? [o.x] : screens(o.x); type(o, instant, wait);
}
function type(o, instant, wait = 0) { // puts up the next screen of the line
  const el = $('text'), x = pages.shift(), p = { ...o, x }; $('next').classList.remove('on'); clearInterval(timer);
  const mark = o.rec && !o.q && !pages.length ? tile(o) : ''; const rate = [0, 14, 22, 36, 70, 0][conf.speed]; const all = () => { clearInterval(timer); el.innerHTML = gloss(x) + mark; typed = null; $('next').classList.toggle('on', !o.q); autoNext(p); }; more = () => type(o);
  if (instant || skip || !rate || calm.matches) return all();
  let n = 0; const chars = [...x]; typed = all; const t0 = performance.now() + wait; el.innerHTML = '<span></span><span class="un"></span>'; const [a, b] = el.children;
  const put = () => { a.textContent = chars.slice(0, n).join(''); b.textContent = chars.slice(n).join(''); }; put();
  timer = setInterval(() => { n = Math.max(0, Math.floor((performance.now() - t0) / 1000 * rate * 1.35)); if (n >= chars.length) all(); else put(); }, 33);
}
let more = null;
let autoT = 0; const autoNext = o => { clearTimeout(autoT); if (o.q) return; if (skip) autoT = setTimeout(next, 40); else if (auto) autoT = setTimeout(next, 900 + o.x.length * [0, 72, 58, 46, 36, 26][conf.auto]); };

const leader = () => { const { M, I, V } = S.v; return M >= I && M >= V ? 'M' : V >= I ? 'V' : 'I'; };
const test = c => { let m; if (c[0] === '!') return !test(c.slice(1)); if ((m = c.match(/^top=([MIV])$/))) return leader() === m[1]; if ((m = c.match(/^(\w+)>=(\d+)$/))) return (+S.v[m[1]] || 0) >= +m[2]; const [k, v] = c.split('='); return v === undefined ? !!S.v[k] : String(S.v[k]) === v; };
const allowed = o => !o.g.if || test(o.g.if);
const apply = (o, p) => { // what a choice does to the state
  const g = p.g; for (const k of 'MIV') if (g[k]) S.v[k]++; Object.assign(S.v, g.set || {}); (g.inc || []).forEach(k => S.v[k] = (+S.v[k] || 0) + 1);
  if (o.trial === 'speech') { S.reg.push(g.clap ? 'g' : g.hush ? 't' : 'o'); if (g.clap) S.v.claps++; } else if (o.trial) { S.reg.push(g.rec ? 'g' : 'o'); if (g.rec) S.v.recs++; }
  else if (o.opts.some(q => q.g.rec) && !o.opts.every(q => q.g.rec)) { S.v.same_n++; if (g.rec) S.v.same++; }
};
// plays through the story without showing it, doing what Augustine says he did, so that a reader can start anywhere
function simulate(at) {
  const was = S; S = fresh(); let pc = 0;
  for (let n = 0; pc !== at && n < 1e5; n++) {
    const o = ops[pc]; if (!o) break; let to = pc + 1;
    if (o.pen) { if (!S.codex.includes(pc)) S.codex.push(pc); } else if (o.t === 'jump') to = o.to; else if (o.t === 'if') to = test(o.c) ? to : o.no; else if (o.t === 'ch') S.ch = o.k;
    else if (o.t === 'choice') { if (o.slip) to = o.end; else { const l = o.opts.filter(allowed), p = l.find(p => p.g.rec) || l[0]; apply(o, p); to = p.to; } }
    else if (o.c === 'goto') to = labels[o.a]; else if (o.c === 'aug') S.outfit = o.a; else if (o.c === 'trial') S.reg = [];
    pc = to;
  }
  const s = S; S = was; s.pc = at; s.filled = at > 0; return s;
}

// ---------- running ----------
async function next() {
  if (!playing || busy) return; clearTimeout(autoT);
  if (typed) return typed(); if (pages.length) return more(); if (waiting) return waiting.solo ? choose(waiting, waiting.opts[0]) : undefined;
  busy = true; const g = gen; try { while (g === gen && !(await step(g))); } finally { if (g === gen) busy = false; }
}
const mark = () => { back.push(JSON.stringify(S)); if (back.length > 160) back.shift(); $('b-back').disabled = back.length < 2; if (!seen.has(S.pc)) { seen.add(S.pc); if (seen.size % 12 === 0) store.set('seen', [...seen]); } autosave(); };
async function step(g) { // runs one instruction; true when the reader has something to read
  const at = S.pc, o = ops[at]; if (!o) return true;
  if (o.t === 'say') { if (skip && !seen.has(at) && !skipAll) setSkip(false); mark(); S.pc = at + 1; if (o.pen && !S.codex.includes(at)) S.codex.push(at); show(o); log.push({ w: o.pen ? 'You write' : o.who ? nameOf(o.who) : '', x: o.x, v: o.voice, r: o.rec ? at : -1 }); if (log.length > 400) log.shift(); return true; }
  if (o.t === 'choice') { if (o.slip && S.sl?.i === at && S.sl.n >= o.opts.length) { S.sl = null; S.pc = o.end; return false; } setSkip(false); mark(); ask(o); return true; }
  if (o.t === 'jump') { S.pc = o.to; return false; }
  if (o.t === 'if') { S.pc = test(o.c) ? at + 1 : o.no; return false; }
  S.pc = at + 1;
  if (o.t === 'ch') { await chapter(o, g); return false; }
  const a = o.a;
  switch (o.c) {
    case 'bg': { let q = at + 1; while (ops[q]?.t === 'cmd' && !/^(mus|bg)$/.test(ops[q].c)) q++; if (ops[q]?.c !== 'mus' && MUSIC[a]) music(MUSIC[a]); await setBg(a); break; }
    case 'mus': music(a); break;
    case 'amb': ambient(a); break;
    case 'sfx': sfx(a); break;
    case 'aug': S.outfit = a; break;
    case 'hide': for (const s of 'lr') if (cast[s] && a.split(/\s+/).some(x => x === 'all' || figOf(x) === cast[s].k)) leave(s); break;
    case 'note': note(a); break;
    case 'goto': S.pc = labels[a]; break;
    case 'trial': S.trial = a === 'off' ? '' : a; S.reg = []; S.label = ''; register(); break;
    case 'pause': hush(); await sleep(+a); break;
    case 'fx': await effect(a); break;
    case 'fin': finish(); return true;
  }
  return false;
}
const hush = () => { untip(); pages = []; $('panel').classList.remove('voice', 'whisper', 'pen', 'solo'); $('panel').classList.add('empty'); $('text').textContent = ''; $('name').textContent = ''; $('name').hidden = true; delete $('name').dataset.k; $('next').classList.remove('on'); };
async function effect(a) {
  const v = $('veil'), w = $('white');
  if (a === 'black') { v.style.opacity = 1; hush(); clearStage(700); await sleep(800); }
  else if (a === 'flash') { w.style.transition = 'opacity .12s'; w.style.opacity = 1; await sleep(240); w.style.transition = ''; setTimeout(() => w.style.opacity = whites[S.white], 60); }
  else if (a === 'shake') { if (!calm.matches) { $('pic').classList.add('shake'); setTimeout(() => $('pic').classList.remove('shake'), 480); } }
  else if (a.startsWith('white')) { S.white = +a.slice(5); w.style.opacity = whites[S.white]; hush(); clearStage(700); await sleep(1500); }
  else if (a === 'clear') { S.white = 0; await sleep(400); setTimeout(() => w.style.opacity = 0, 700); }
}
const whites = [0, .45, .8, 1];
async function chapter(o, g) {
  S.ch = o.k; clearStage(); S.trial = ''; register(); cs = copy(S); const st = store.get('chapters', {}); st[o.k] = cs; store.set('chapters', st); setSkip(false);
  $('c-n').textContent = o.n; $('c-n').hidden = !o.n; $('c-t').textContent = o.title; $('c-p').textContent = o.p; $('live').textContent = `${o.title}. ${o.p}`;
  log.push({ ch: o.title + ', ' + o.p }); const c = $('card'); c.classList.add('on'); sfx('page', .9); preload(o); $('veil').style.opacity = 0; await new Promise(r => { cardGo = r; setTimeout(r, 4200); }); cardGo = null; if (g !== gen) return; c.classList.remove('on');
}
let cardGo = null; $('card').onclick = () => cardGo && cardGo();
async function preload(ch) { // the chapter's pictures and people, then its music, a few at a time
  const i = chapters.findIndex(c => c.k === ch.k), end = chapters[i + 1]?.at ?? ops.length, q = new Set(), m = new Set(), g = gen, fit = S.outfit;
  for (let j = chapters[i].at; j < end; j++) { const o = ops[j]; if (o.c === 'bg') { q.add(art(o.a)); if (MUSIC[o.a]) m.add(MUSIC[o.a]); } else if (o.c === 'aug') S.outfit = o.a; else if (o.c === 'mus' && o.a !== 'off') m.add(o.a); else if (o.who && FIGS[figOf(o.who)]) q.add(fig(figOf(o.who))); } S.outfit = fit;
  const l = [...q]; await Promise.all([0, 1, 2, 3].map(async () => { while (l.length && g === gen) await pre(l.shift()); }));
  if (ctx && conf.music) for (const n of m) { if (g !== gen) return; await fetch('music/' + n + '.mp3').then(r => r.blob()).catch(() => 0); }
}

function ask(o) {
  const box = $('choices'); waiting = o; box.innerHTML = ''; clearTimeout(autoT);
  if (o.solo) { hush(); clearStage(700); $('panel').classList.remove('empty'); $('panel').classList.add('solo'); const b = document.createElement('button'); b.textContent = o.opts[0].x.replace(/^"|"$/g, ''); $('live').textContent = b.textContent; b.onclick = e => { e.stopPropagation(); choose(o, o.opts[0]); }; $('text').append(b); return; }
  body.classList.add('asking'); if (cast.l?.k.startsWith('aug-') && o.who !== 'you') leave('l');
  if (o.slip) return slipping(o, box);
  if (o.trial) { show({ who: o.who, x: o.p, q: 1 }); S.label = o.label; register(); }
  else show({ x: o.p, q: 1 }, true);
  o.opts.filter(allowed).forEach(p => { const b = document.createElement('button'); b.innerHTML = gloss(p.x, 1); b.onclick = e => { e.stopPropagation(); choose(o, p); }; box.append(b); });
  box.classList.toggle('many', box.children.length > 5); box.classList.toggle('aside', !!cast.r && !cast.l); box.classList.toggle('aside-r', !!cast.l && !cast.r); box.classList.toggle('mid', !!cast.l && !!cast.r); requestAnimationFrame(lift); box.hidden = false; // the answers keep clear of the face of whoever is asking
}
// a choice that won't be made: the words change under your hand
function slipping(o, box) {
  if (S.sl?.i !== o.i) S.sl = { i: o.i, n: 0 }; const n = S.sl.n, p = o.opts[n]; show({ x: o.p, q: 1 }, true);
  o.opts.slice(0, n).forEach(q => { const b = document.createElement('button'); b.disabled = true; b.className = 'spent'; b.textContent = q.y; box.append(b); });
  const b = document.createElement('button'); b.textContent = p.x; box.append(b); box.classList.remove('aside', 'aside-r', 'mid', 'many'); box.hidden = false; requestAnimationFrame(lift);
  b.onclick = async e => {
    e.stopPropagation(); if (b.disabled) return; audio(); b.disabled = true; b.className = 'slips'; const g = gen, a = [...p.x], z = [...p.y], len = Math.max(a.length, z.length); $('live').textContent = p.y;
    if (!calm.matches) for (let k = 0; k <= len; k++) { b.textContent = z.slice(0, k).join('') + a.slice(k).join(''); await new Promise(r => setTimeout(r, k ? Math.max(22, 420 / len) : 160)); if (g !== gen) return; }
    b.textContent = p.y; await new Promise(r => setTimeout(r, 750)); if (g !== gen) return;
    log.push({ c: p.x, y: p.y }); S.sl.n = n + 1; done(o); clearInterval(timer); typed = null; pages = []; S.pc = p.to; next();
  };
}
const done = o => { waiting = null; untip(); body.classList.remove('asking'); $('choices').hidden = true; $('choices').innerHTML = ''; lift(); };
function choose(o, p) {
  if (o.slip) return $('choices').querySelector('button:not(:disabled)')?.click();
  audio(); done(o); clearInterval(timer); typed = null; pages = []; apply(o, p); if (p.x) log.push({ c: p.x });
  if (o.trial) register(); if (o.solo) sfx('bell', .25); S.pc = p.to; next();
}
const LEGEND = { speech: ['The speech', { g: 'Applause', t: 'Silence', o: 'A cough' }], table: ['Three days of talk', { g: 'What they said', o: 'Another answer' }] };
function register() { const r = $('reg'); r.hidden = !S.trial; if (!S.trial) return; const [h, t] = LEGEND[S.trial]; r.innerHTML = h + (S.label ? ': ' + esc(S.label[0].toLowerCase() + S.label.slice(1)) : '') + '<div>' + Array.from({ length: TRIALS[S.trial] }, (_, i) => `<i class="${S.reg[i] || ''}" title="${t[S.reg[i]] || 'To come'}"></i>`).join('') + '</div>'; }

let slipT = 0; function note(k) { const n = window.NOTES[k]; if (!n) return; const isNew = !found.has(k); found.add(k); store.set('notes', [...found]); if (skip || !isNew) return; const s = $('slip'); s.innerHTML = 'In the notes<b>' + esc(n[0]) + '</b>'; s.onclick = e => { e.stopPropagation(); openNotes(k); }; s.classList.add('on'); clearTimeout(slipT); slipT = setTimeout(() => s.classList.remove('on'), 6500); }

// ---------- saves ----------
const blurb = () => { const o = ops[S.pc - 1] || ops[S.pc]; return (o && (o.x || o.p) || '').slice(0, 90); };
const pack = () => ({ s: JSON.parse(back.at(-1) || JSON.stringify(S)), cs, sig: SIG, t: Date.now(), b: blurb() });
let asT = 0; const autosave = () => { clearTimeout(asT); asT = setTimeout(() => playing && store.set('auto', pack()), 250); };
function restore(d) { // d: a packed save
  let s = d && d.s; if (!s) return; if (!SIGS.includes(d.sig)) { const c = chapters.find(c => c.k === s.ch) || chapters[0]; s = simulate(c.at); d = { cs: s }; }
  enter(s, d.cs);
}
async function enter(s, c) {
  gen++; S = Object.assign(fresh(), copy(s)); cs = c || cs; back = []; busy = false; typed = null; waiting = null; playing = true; setSkip(false); clearInterval(timer); clearTimeout(autoT); $('choices').hidden = true; body.classList.remove('asking'); $('title').hidden = true; $('sharing').hidden = true; if ($('dlg').open) $('dlg').close();
  $('card').classList.remove('on'); $('veil').style.opacity = 0; $('white').style.opacity = whites[S.white]; $('slip').classList.remove('on'); hush(); setCast(S.cast); audio(); music(S.mus || 'off'); ambient(S.amb || 'off'); register(); const were = S.cast; if (S.bg) setBg(S.bg, 1); setCast(were); next();
}
function rewind() { if (back.length < 2) return; clearTimeout(autoT); setAuto(false); setSkip(false); back.pop(); const s = back.pop(), keep = back; log.pop(); gen++; busy = false; const old = S.bg; S = JSON.parse(s); typed = null; pages = []; waiting = null; clearInterval(timer); $('choices').hidden = true; body.classList.remove('asking'); $('white').style.opacity = whites[S.white]; $('veil').style.opacity = 0; register(); music(S.mus || 'off'); ambient(S.amb || 'off'); const were = S.cast; if (S.bg !== old) setBg(S.bg, 1); setCast(were); back = keep; next(); }
function startChapter(k) { const c = chapters.find(c => c.k === k), st = store.get('chapters', {})[k], s = st ? Object.assign(fresh(), copy(st)) : simulate(c.at); s.pc = c.at; s.white = 0; log = []; enter(s, s); }

// ---------- overlays ----------
function sheet(h, html) { untip(); setAuto(false); setSkip(false); $('d-h').textContent = h; $('d-b').innerHTML = html; if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; return $('d-b'); }
$('d-x').onclick = () => dlg.close(); dlg.addEventListener('close', () => { if (S.done && playing) toTitle(); });
const chT = k => chapters.find(c => c.k === k)?.t || '';
const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
function openNotes(k) {
  const by = {}; Object.entries(window.NOTES).forEach(([id, n]) => (by[n[1]] = by[n[1]] || []).push([id, n])); const total = Object.keys(window.NOTES).length;
  sheet('Notes', `<p>What is documented, what people argue about, and what this game made up. You have found ${found.size} of ${total}.</p>${found.size < total ? '<div class="acts" style="margin:14px 0 0"><button class="btn" id="r-all">Show every note now</button></div>' : ''}` + chapters.filter(c => by[c.k]).map(c => { const f = by[c.k].filter(([id]) => found.has(id)); return `<h3>${esc((c.n ? c.n + '. ' : '') + c.t)}</h3>` + (f.length ? f.map(([id, n]) => `<details id="n-${id}" ${id === k ? 'open' : ''}><summary>${esc(n[0])}</summary><p>${gloss(n[2])}</p></details>`).join('') : '') + (f.length < by[c.k].length ? `<p>${by[c.k].length - f.length} still to find here.</p>` : ''); }).join(''));
  if ($('r-all')) $('r-all').onclick = () => { Object.keys(window.NOTES).forEach(i => found.add(i)); store.set('notes', [...found]); openNotes(); };
  if (k) $('n-' + k)?.scrollIntoView({ block: 'center' });
}
// the reader's own Confessions, as far as it has got
const codex = () => chapters.map(c => { const l = S.codex.filter(i => chOf[i] === c.k).sort((a, b) => a - b); return l.length ? `<section><h3>${c.n ? `<span>${esc(c.n)}</span>` : ''}${esc(c.t)}</h3>${l.map(i => `<p>${esc(ops[i].x)}${ops[i].rec ? tile(ops[i]) : ''}</p>`).join('')}</section>` : ''; }).join('');
function openBook() {
  const n = S.codex.length, r = S.codex.filter(i => ops[i].rec).length;
  sheet('Your Confessions', n ? `<p>This is what the notary has written down so far: ${plural(n, 'line')}. The ${r === n ? 'gold squares mark' : `${r} with gold squares are`} Augustine's own, and the rest came out of your choices.</p><div class="codex">${codex()}</div>` : '<p>Nothing has been written down yet.</p>');
}
function openLatin(at) {
  const by = {}; ops.forEach(o => { if (o.la) (by[chOf[o.i]] = by[chOf[o.i]] || []).push(o); }); const total = ops.filter(o => o.la).length, l = chapters.filter(c => by[c.k]);
  const b = sheet('The Latin', `<p>All ${total} of the passages quoted in the game: Augustine's Latin, the game's English, and E. B. Pusey's from 1838. If you cover the English, you can try each one yourself, and touch it to see.</p><div class="acts" style="margin:14px 0 0"><button class="btn main" id="l-hide" aria-pressed="false">Cover the English</button>${l.map(c => `<button class="btn" data-j="${c.k}">${esc(c.n || 'Prologue')}</button>`).join('')}</div><div class="latin">` + l.map(c => `<h3 id="l-${c.k}">${esc((c.n ? c.n + '. ' : '') + c.t)}</h3>` + by[c.k].map(o => `<article><p class="la" lang="la">${esc(o.la)}</p><div class="eng" tabindex="0"><p>${esc(o.x)}</p>${o.en ? `<p class="pu">${esc(o.en)} <span>Pusey</span></p>` : ''}</div><small>${esc(o.ref)}</small></article>`).join('')).join('') + `</div><h3>Where it comes from</h3><p>The Latin of the Confessions is James J. O'Donnell's text, by way of The Latin Library, which puts no capital at the start of a sentence unless there is a name. Pusey's translation is the one on Project Gutenberg. The reference gives the book, the chapter and the section.</p>`);
  $('l-hide').onclick = e => { const on = b.querySelector('.latin').classList.toggle('cover'); b.querySelectorAll('.eng.seen').forEach(x => x.classList.remove('seen')); e.target.textContent = on ? 'Show the English' : 'Cover the English'; e.target.setAttribute('aria-pressed', on); };
  b.querySelectorAll('[data-j]').forEach(e => e.onclick = () => $('l-' + e.dataset.j).scrollIntoView({ block: 'start' })); const show = e => { const x = e.target.closest('.eng'); if (x && (e.type === 'click' || e.key === 'Enter')) x.classList.add('seen'); }; b.querySelector('.latin').onclick = show; b.querySelector('.latin').onkeydown = show;
  if (at) $('l-' + at)?.scrollIntoView({ block: 'start' });
}
function openLog() { const b = sheet('History', '<div class="log">' + (log.length ? log.map(l => l.ch ? `<p class="ch">${esc(l.ch)}</p>` : l.c ? `<p class="ch">You chose: ${esc(l.c)}${l.y ? ` It came out as: ${esc(l.y)}` : ''}</p>` : `<p class="${l.v ? 'vx' : ''}">${l.w ? `<b>${esc(l.w)}</b>` : ''}${gloss(l.x)}${l.r >= 0 ? tile(ops[l.r]) : ''}</p>`).join('') : '<p>Nothing yet.</p>') + '</div>'); dlg.scrollTop = dlg.scrollHeight; }
const COVER = { pro: 'rembrandt', one: 'thagaste', two: 'pears', three: 'carthage', four: 'isle', five: 'moonlight', six: 'ambrose', seven: 'ariadne', eight: 'tolle', nine: 'como', ten: 'scheffer', eleven: 'courtyard', twelve: 'memory', thirteen: 'rubens' };
function openChapters() { const st = store.get('chapters', {}); const b = sheet('Chapters', `<p>Start anywhere. If you haven't played up to a chapter yet, the game assumes that you did and wrote what he did.</p><div class="grid">` + chapters.map(c => `<button class="cell" data-k="${c.k}"><img alt="" loading="lazy" src="${thumb(COVER[c.k])}"><span><b>${esc((c.n ? c.n + '. ' : '') + c.t)}</b>${esc(c.p)}${st[c.k] ? '<br>Played' : ''}</span></button>`).join('') + '</div>'); b.querySelectorAll('[data-k]').forEach(e => e.onclick = () => startChapter(e.dataset.k)); }
function openSaves(can) {
  const sv = store.get('slots', []); const when = t => new Date(t).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
  const cell = (d, i) => `<div class="cell">${d ? `<img alt="" src="${thumb(PICS[d.s.bg] ? d.s.bg : COVER[d.s.ch])}">` : ''}<span><b>${i < 0 ? 'Where you left off' : 'Slot ' + (i + 1)}</b>${d ? esc(chT(d.s.ch)) + '<br>' + esc(when(d.t)) + '<br><i>' + esc(d.b) + '…</i>' : 'Empty'}</span><div class="row">${i >= 0 && can ? `<button data-s="${i}">${d ? 'Save over this' : 'Save here'}</button>` : ''}${d ? `<button data-l="${i}">Load</button>` : ''}</div></div>`;
  const a = store.get('auto', null); const b = sheet(can ? 'Save or load' : 'Saved games', `<p>The game keeps your place by itself, in this browser. Slots are for keeping more than one.</p><div class="grid">${a ? cell(a, -1) : ''}${[0, 1, 2, 3, 4, 5].map(i => cell(sv[i], i)).join('')}</div>`);
  b.querySelectorAll('[data-s]').forEach(e => e.onclick = () => { sv[+e.dataset.s] = pack(); if (store.set('slots', Array.from({ length: 6 }, (_, i) => sv[i] || null))) openSaves(can); else e.textContent = 'This browser would not save it'; });
  b.querySelectorAll('[data-l]').forEach(e => e.onclick = () => { const i = +e.dataset.l; log = []; restore(i < 0 ? a : sv[i]); });
}
const seenAt = {}; { let k = ''; ops.forEach(o => { if (o.t === 'ch') k = o.k; else if (o.c === 'bg' && !(o.a in seenAt)) seenAt[o.a] = k; }); }
function openPic(n) {
  const p = PICS[n = own(n)]; sheet(p.t, `<figure class="plate"><img alt="${esc(p.t)}" src="${art(n)}" width="${Math.round(1000 * RATIO[n])}" height="1000"><figcaption><b>${esc(p.a)}</b><span>${esc(p.y)}</span>${p.w ? `<p>${esc(p.w)}.</p>` : ''}${p.n ? `<p>${esc(p.n)}</p>` : ''}<div class="acts"><button class="btn" id="p-all">All the pictures</button></div></figcaption></figure>`);
  $('p-all').onclick = openPics;
}
function openPics() {
  const l = Object.keys(seenAt); const b = sheet('Pictures', `<p>${l.length} pictures. All but two were painted in the seventeenth century or later. The two are the oldest portrait of Augustine that there is, and a photograph of his town. About a dozen show him, or somebody in his story. The rest stand in for things that nobody painted.</p><div class="grid">` + l.map(k => `<button class="cell" data-p="${k}"><img alt="" loading="lazy" src="${thumb(k)}"><span><b>${esc(PICS[k].t)}</b>${esc(PICS[k].a)}, ${esc(PICS[k].y)}</span></button>`).join('') + `</div><h3>The people</h3><p>Nobody painted Augustine from life. But people in Roman Egypt had themselves painted, in hot wax on wood, and the portraits were buried with them, and the sand kept them. They are the only painted faces that we have of ordinary people from the Roman world. Most are two hundred years older than he was, and from the other end of Africa. So these are real Romans, but they aren't these Romans, with one exception. Ambrose is really Ambrose.</p><div class="faces">` + Object.keys(FACES).map(k => `<div><img alt="" loading="lazy" src="${fig(k)}"><p><b>${esc(NAMES[k])}</b>${esc(FACES[k][0].toUpperCase() + FACES[k].slice(1))}</p></div>`).join('') + `</div><h3>Rights</h3><p>The paintings are old enough to be in the public domain. The photographs of them come from Wikimedia Commons, and the African watercolours from Project Gutenberg's copy of <i>Algeria and Tunis</i>. Three photographs are used under Creative Commons licences: the ruins of Hippo by Carole Raddato (CC BY-SA 2.0), the old man in Berlin by Anagoria (CC BY 3.0) and the mosaic of Ambrose by Sailko (CC BY 3.0). The two portraits have been cut out of their backgrounds, and the colours of some have been evened. The border round the chapter titles is a real Roman floor, of about AD 175 to 200, from Villelaure in France. Its middle, which showed a boxing match out of the <i>Aeneid</i>, has been taken out to make room. The photograph is from Alexis Belis, <i>Roman Mosaics in the J. Paul Getty Museum</i> (CC BY 4.0).</p>`);
  b.querySelectorAll('[data-p]').forEach(e => e.onclick = () => openPic(e.dataset.p));
}
function openWords() { const l = window.WORDS.slice().sort((a, b) => a[1].replace(/^(The|To|His|A) /, '').localeCompare(b[1].replace(/^(The|To|His|A) /, ''))); sheet('Words', `<p>${l.length} words from the Church and from Rome. They are underlined with dots wherever they appear: hold the pointer over one, or tap it, to see what it means.</p><dl class="words">` + l.map(w => `<div><dt>${esc(w[1])}</dt><dd>${w[3] ? `<i>${esc(w[3])}</i>` : ''}${esc(w[4])}</dd></div>`).join('') + '</dl>'); }
function openMenu() {
  const R = (k, l, a, b, lab) => `<label class="set" for="s-${k}"><span>${l}</span><input type="range" id="s-${k}" min="${a}" max="${b}" step="${b > 10 ? 5 : 1}" value="${conf[k]}" aria-valuetext="${lab ? lab[conf[k]] : conf[k]}"></label>`;
  const b = sheet('Menu', `<div class="acts" style="margin-top:0"><button class="btn main" id="m-go">Back to the story</button><button class="btn" id="m-save">Save or load</button><button class="btn" id="m-ch">Chapters</button><button class="btn" id="m-lat">The Latin</button><button class="btn" id="m-words">Words</button><button class="btn" id="m-pics">Pictures</button><button class="btn" id="m-mus">Music</button><button class="btn" id="m-how">How to play</button><button class="btn" id="m-full">Full screen</button><button class="btn" id="m-title">Title page</button></div><h3>Settings</h3>` + R('music', 'Music', 0, 100) + R('fx', 'Sea, crowds and other sounds', 0, 100) + R('speed', 'Text speed', 1, 5) + R('auto', 'Auto speed', 1, 5) + R('size', 'Text size', 1, 4));
  $('m-go').onclick = () => dlg.close(); $('m-save').onclick = () => openSaves(true); $('m-ch').onclick = openChapters; $('m-how').onclick = openHow; $('m-lat').onclick = () => openLatin(S.ch); $('m-words').onclick = openWords; $('m-pics').onclick = openPics; $('m-mus').onclick = openMusic; $('m-title').onclick = () => { dlg.close(); toTitle(); };
  $('m-full').onclick = async e => { try { document.fullscreenElement ? await document.exitFullscreen() : await document.documentElement.requestFullscreen(); dlg.close(); } catch { e.target.textContent = 'Full screen is not available here'; } };
  for (const k of ['music', 'fx', 'speed', 'auto', 'size']) $('s-' + k).oninput = e => { conf[k] = +e.target.value; store.set('conf', conf); vol(); size(); };
}
function openHow() {
  sheet('How to play', `<p>You are Augustine. You are a bishop of about forty-three, ill in bed, and you're telling your life to a notary who writes it down. Click the page, or press Space, to read on. When there are choices, click one, or press its number.</p>
  <h3>What your choices do</h3><p>They don't change what you did. That has happened. They change how you confess it. Whenever the strip at the foot of the screen turns into a white page, you're writing, and what you write goes into your own book. You can open it at any time, and it's all there at the end.</p>
  <h3>Memoria, Intellegentia, Voluntas</h3><p>Augustine says that the mind is three things and one thing: memory, understanding and will. Your choices lean one way or another, and the last scene depends on which you leaned on most. There are three.</p>
  <h3>The gold square</h3><p>A gold square <span class="pt"></span> after a line means that Augustine really says it, or that somebody of the time does. Touch it, or press L, to see the Latin, where it comes from, and E. B. Pusey's English of 1838. The English in the story is this game's own, and some lines are shortened. Lines without a square are invented, or retell what he says in other words. The notes explain which.</p>
  <h3>The buttons</h3><p>Back undoes a line or a choice. Auto turns the pages for you. Skip races through what you have already read. Escape opens the menu.</p>
  <h3>The words</h3><p>Words from the Church and from Rome are underlined with dots, like ${gloss('rhetoric')}. Hold the pointer over one to see where it comes from and what it means. On a phone, tap it. All of them are listed under Words in the menu.</p>
  <h3>The Latin</h3><p>Every passage that the game quotes is listed by chapter, with the two translations beside it. You can cover them up. <button class="link" id="h-lat">See the Latin</button></p>
  <h3>The pictures</h3><p>Click the label on a picture, or press H, to see the whole of it and read who made it. Hold the pointer over a speaker's name to see whose portrait it is. <button class="link" id="h-pics">See the pictures</button></p>
  <h3>Music</h3><p>Every place has its own: hymns by Ambrose and other chant, one song from a Greek gravestone, and pieces written for this game. <button class="link" id="h-mus">See the list of the music</button></p>
  <h3>Sources</h3><p>The <i>Confessions</i>, first of all, in Latin and in Pusey's translation. Then Possidius's <i>Life of Augustine</i>, the dialogues from Cassiciacum, <i>On the Teacher</i>, <i>The City of God</i>, and some of the letters and sermons.</p>`);
  $('h-mus').onclick = openMusic; $('h-lat').onclick = () => openLatin(); $('h-pics').onclick = openPics;
}
function openMusic() {
  const now = S.mus; sheet('Music', `<p>${window.TUNES.length} pieces, in the order you meet them. The computer plays all of them, on recorded notes of harp, lyre-like plucked strings, flute, reeds, low strings, and voices without words. Ambrose was one of the first people in the West to write hymns for a whole church to sing, and Augustine heard them new. The tunes here are from later chant books. What they sounded like in Milan, nobody knows.</p><div class="tunes">` + window.TUNES.map(t => `<p${playing && t[0] === now ? ' class="now"' : ''}><b>${esc(t[1])}</b><span>${esc(t[2] === 'chant' ? 'Gregorian chant' : t[2])}. ${playing && t[0] === now ? 'Playing now' : esc(t[3])}.</span>${t[4] ? gloss(t[4]) : ''}</p>`).join('') + `</div><h3>Where it comes from</h3><p>The chant comes from the GregoBase corpus (CC0). The instruments are from Frank Wen's FluidR3 sound set.</p>`);
}
function finish() {
  S.done = 1; back = []; const v = S.v, best = leader(); store.set('auto', null); store.set('seen', [...seen]); store.set('finished', 1);
  sheet('Your Confessions', `<div class="virt"><div><b>${v.M}</b><i>${gloss('Memoria')}</i>Memory</div><div><b>${v.I}</b><i>${gloss('Intellegentia')}</i>Understanding</div><div><b>${v.V}</b><i>${gloss('Voluntas')}</i>Will</div></div>
  <p>${{ M: 'Your last scene was at Ostia, because you leaned on memory most.', I: 'Your last scene was on the beach, because you leaned on understanding most.', V: 'Your last scene was at the harbour, because you leaned on the will most.' }[best]} There are two others.</p>
  ${v.same_n ? `<p>He says in the Confessions, or somebody who knew him says, what he did or thought at ${v.same_n} of the places where you had a choice. You said the same ${plural(v.same, 'time')}.${S.filled ? ' The chapters that you skipped were filled in from his own book.' : ''}</p>` : ''}
  <p>The book is below. The lines with gold squares are his, and he wrote them. The others are yours.</p><div class="codex">${codex()}</div>
  <div class="acts"><button class="btn main" id="f-again">Begin again</button><button class="btn" id="f-ch">Chapters</button><button class="btn" id="f-lat">The Latin</button><button class="btn" id="f-rec">Notes (${found.size} of ${Object.keys(window.NOTES).length})</button><button class="btn" id="f-t">Title page</button></div>`);
  $('f-again').onclick = begin; $('f-ch').onclick = openChapters; $('f-lat').onclick = () => openLatin(); $('f-rec').onclick = () => openNotes(); $('f-t').onclick = () => { dlg.close(); toTitle(); };
}
function toTitle() { gen++; pages = []; clearStage(0); playing = false; busy = false; waiting = null; typed = null; clearInterval(timer); clearTimeout(autoT); $('choices').hidden = true; $('card').classList.remove('on'); $('title').hidden = false; $('sharing').hidden = false; if (S.done) S = fresh(); music('magne'); ambient('off'); titleState(); }
function titleState() { const a = store.get('auto', null); $('t-cont').hidden = !a; $('t-cont').classList.toggle('main', !!a); $('t-new').classList.toggle('main', !a); $('t-cont').textContent = a ? `Continue: ${(n => n ? n + '. ' : '')(chapters.find(c => c.k === a.s.ch)?.n)}${chT(a.s.ch)}` : ''; }
function begin() { log = []; enter(fresh(), fresh()); }

// ---------- controls ----------
const size = () => document.documentElement.style.setProperty('--size', [0, .88, 1, 1.14, 1.28][conf.size]);
let skipAll = false; const setAuto = v => { auto = v; $('b-auto').setAttribute('aria-pressed', v); if (v && playing && !typed && !waiting) next(); }, setSkip = v => { skip = v; $('b-skip').setAttribute('aria-pressed', v); };
$('t-new').onclick = begin; $('t-cont').onclick = () => { log = []; restore(store.get('auto', null)); }; $('t-ch').onclick = () => { audio(); openChapters(); }; $('t-load').onclick = () => openSaves(false); $('t-about').onclick = openHow;
$('panel').onclick = e => { if (e.target.closest('#bar,#choices,#name[data-k],.pt')) return; audio(); setSkip(false); next(); };
$('pic').onclick = e => { if (e.target.closest('button')) return; audio(); setSkip(false); next(); };
$('b-back').onclick = rewind; $('b-auto').onclick = () => setAuto(!auto); $('b-skip').onclick = () => { setSkip(!skip); if (skip) { typed ? typed() : next(); } }; $('b-log').onclick = openLog; $('b-book').onclick = openBook; $('b-notes').onclick = () => openNotes(); $('b-menu').onclick = openMenu;
$('lab').onclick = e => { e.stopPropagation(); openPic(S.bg); }; $('t-pics').onclick = openPics; $('t-lat').onclick = () => openLatin();
addEventListener('keydown', e => {
  if (dlg.open || !playing || e.ctrlKey || e.metaKey || e.altKey) return; const k = e.key;
  if (cardGo && (k === ' ' || k === 'Enter')) { e.preventDefault(); return cardGo(); }
  if (k === 'Escape') { e.preventDefault(); return openMenu(); } if (k === 'h' || k === 'H') return S.bg && openPic(S.bg);
  if (k === 'l' || k === 'L') { const p = $('text').querySelector('.pt[data-r]'); return p && (tipFor === p ? untip() : tip(p)); }
  if (/^[1-9]$/.test(k) && waiting) return $('choices').querySelectorAll('button:not(:disabled)')[k - 1]?.click();
  if ((k === ' ' || k === 'Enter') && document.activeElement?.closest?.('#choices,#bar,#slip,#lab,#name,.pt')) return;
  if (k === ' ' || k === 'Enter' || k === 'ArrowRight') { e.preventDefault(); audio(); next(); } if (k === 'ArrowLeft') rewind();
  if ((k === 'ArrowDown' || k === 'ArrowUp') && waiting) { e.preventDefault(); const c = [...$('choices').querySelectorAll('button:not(:disabled)')], i = c.indexOf(document.activeElement); c[(i + (k === 'ArrowDown' ? 1 : c.length + (i < 0 ? 0 : -1))) % c.length]?.focus(); }
});
size(); titleState();
window.GAME = { ops, chapters, labels, get S() { return S; }, next, choose, get waiting() { return waiting; }, enter, startChapter, set skipAll(v) { skipAll = v; setSkip(v); }, test, simulate, allowed, TRIALS, chOf, nameOf, cast, screens, get pages() { return pages; }, get mus() { return S.mus; }, lay: n => { top.lastElementChild.src = art(n); top.dataset.n = n; top.classList.add('on'); place(top, n); } };
const hot = window.claude?.hot; hot?.snapshot?.(() => playing ? { d: pack() } : {});
const boot = d => { if (d && d.d && !playing) restore(d.d); }; hot?.ready ? hot.ready(boot) : boot(hot?.data ?? {});
}
