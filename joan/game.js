// Go, Daughter of God: the engine. Story text lives in story.js.
{
const $ = i => document.getElementById(i), esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const NAMES = {
  'isabelle-old': 'Isabelle Romée', isabelle: 'Isabelle, your mother', jacques: 'Jacques, your father', hauviette: 'Hauviette', perrin: 'Perrin', laxart: 'Durand Laxart', baudricourt: 'Robert de Baudricourt', metz: 'Jean de Metz',
  charles: 'Charles', 'charles-crown': 'King Charles VII', tremoille: 'La Trémoille', alencon: 'The Duke of Alençon', seguin: 'Brother Seguin', 'seguin-old': 'Brother Seguin', louis: 'Louis de Coutes', pasquerel: 'Brother Pasquerel', lahire: 'La Hire', dunois: 'Dunois', regnault: 'The Archbishop of Reims',
  english: 'An English soldier', ladylux: 'The Demoiselle of Luxembourg', cauchon: 'Bishop Cauchon', beaupere: 'Master Beaupère', estivet: 'Jean d\'Estivet', manchon: 'Guillaume Manchon', massieu: 'Jean Massieu', isambart: 'Brother Isambart', 'isambart-cross': 'Brother Isambart', ladvenu: 'Brother Ladvenu', loiseleur: 'The shoemaker', warwick: 'The Earl of Warwick', guard: 'A guard', erard: 'Master Érard', brehal: 'Jean Bréhal',
  'perrin-old': 'Perrin', 'hauviette-old': 'Hauviette', isabellette: 'Isabellette', 'metz-old': 'Jean de Metz', 'dunois-old': 'Dunois', 'pasquerel-old': 'Brother Pasquerel', 'louis-old': 'Louis de Coutes', 'alencon-old': 'The Duke of Alençon', 'manchon-old': 'Guillaume Manchon', 'isambart-old': 'Brother Isambart',
};
const GREY = new Set(['cell', 'court', 'saintouen', 'rouen', 'clock', 'stake', 'communion', 'cross']);
const MOTES = { snow: 'snow', fire: 'ember' };
const PICS = window.PICS, RATIO = window.RATIO, FACES = window.FACES, FIGS = window.FIGS, MUSIC = window.MUSIC;
// what Joan did where the record tells us: used when somebody starts from a later chapter
const DEFAULTS = { F: 0, M: 0, V: 0, tree: 'lady', perrin: 'wool', bed: 'gave', told: 'none', hauviette: 'silent', metz: 'now', mass: 'yes', seguin: 'wit', poitiers: 'orleans', banner: 'banner', lahire: 'staff', dunois: 'cross', wound: 'refuse', retreat: 'wait', glasdale: 'weep', sunday: 'mass', alencon: 'tease', patay: 'held', boon: 'tax', father: 'afraid', rosary: 'self', melun: 'hour', taken: 'word', lux: 'leave', loiseleur: 'ask', erard: 'king', relapse: 'men', voices: 'yes', forgive: 'king' };

// ---------- compile the script ----------
const dlg = $('dlg'), ops = [], labels = {}, chapters = [];
{
  const L = window.STORY.split('\n');
  const tagsOf = t => { const o = {}; (t || '').split(/\s+/).filter(Boolean).forEach(x => { if (/^[FMV]$/.test(x)) o[x] = (o[x] || 0) + 1; else if (x.includes('=')) { const [k, v] = x.split('='); (o.set = o.set || {})[k] = v; } else if (x.startsWith('if:')) o.if = x.slice(3); else o[x] = 1; }); return o; };
  const run = lines => {
    const ifs = [];
    for (let i = 0; i < lines.length; i++) {
      const s = lines[i].trim(); if (!s) continue; let m;
      if (s.startsWith('@ch ')) { const [k, n, t, p] = s.slice(4).split('|'); chapters.push({ k, n, t, p, at: ops.length }); ops.push({ t: 'ch', k, n, title: t, p }); }
      else if (s.startsWith('@if ')) { ifs.push(ops.push({ t: 'if', c: s.slice(4) }) - 1); }
      else if (s === '@else') { const j = ops.push({ t: 'jump' }) - 1; ops[ifs.pop()].no = ops.length; ifs.push(j); }
      else if (s === '@end') { const q = ops[ifs.pop()]; if (q.t === 'if') q.no = ops.length; else q.to = ops.length; }
      else if (s.startsWith('@')) { m = s.match(/^@(\S+)\s*(.*)$/); ops.push({ t: 'cmd', c: m[1], a: m[2] }); }
      else if (/^:\w+$/.test(s)) labels[s.slice(1)] = ops.length;
      else if (s.startsWith('?')) {
        const q = { t: 'choice', trial: s.startsWith('??'), opts: [] }; let p = s.replace(/^\?+\s*/, '');
        if (p === '{solo}') { q.solo = 1; p = ''; }
        if (q.trial) { const a = p.split('|').map(x => x.trim()); q.who = a[0]; q.date = a[1]; p = a[2]; }
        q.p = p; ops.push(q); const jumps = []; let body = null, o = null; const close = () => { if (o) { o.to = ops.length; run(body); jumps.push(ops.push({ t: 'jump' }) - 1); } };
        for (i++; lines[i].trim() !== '.' || /^\s/.test(lines[i]); i++) { const l = lines[i]; if (l.startsWith('+')) { close(); m = l.match(/^\+\s*(.*?)\s*(?:\{(.*)\})?\s*$/); o = { x: m[1], g: tagsOf(m[2]) }; q.opts.push(o); body = []; } else body.push(l); }
        close(); q.end = ops.length; jumps.forEach(j => ops[j].to = q.end);
      }
      else if (s.startsWith('~')) { ops.push({ t: 'say', voice: 1, rec: s[1] === '*', x: s.replace(/^~\*?\s*/, '') }); }
      else if ((m = s.match(/^([a-z][a-z-]*)(\*?)(?: \(([a-z]+)\))?: (.*)$/))) ops.push({ t: 'say', who: m[1], rec: !!m[2], mood: m[3], x: m[4] });
      else ops.push({ t: 'say', x: s });
    }
  };
  run(L);
}
const SIG = ops.length + ':' + window.STORY.length, SIGS = [SIG, ops.length + ':84128', ops.length + ':84117', ops.length + ':84102']; // earlier versions of the script: the same lines in the same places
const TRIAL_N = ops.filter(o => o.t === 'choice' && o.trial).length;

// ---------- storage ----------
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('gdg.' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('gdg.' + k, JSON.stringify(v)); return true; } catch { return false; } } };
const conf = Object.assign({ speed: 3, size: 2, music: 60, fx: 70, auto: 3 }, store.get('conf', {}));
const found = new Set(store.get('notes', [])), seen = new Set(store.get('seen', []));

// ---------- state ----------
const fresh = () => ({ pc: 0, v: { F: 0, M: 0, V: 0, recs: 0, traps: 0, pass: 0, same: 0, same_n: 0 }, reg: [], wit: [], bg: '', mus: '', amb: '', cast: ['', ''], idle: 0, outfit: 'red', name: 'Jeannette', ch: 'pro', trial: false, white: 0 });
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
const pic = $('pic'), body = document.body, [lay0, lay1] = $('bg').children; let top = lay0, fadeT = 0; const own = n => PICS[n] ? n : 'notredame', art = n => 'pic/' + own(n) + '.webp', thumb = n => 'pic/t/' + own(n) + '.webp';
const ready = {}; const pre = src => ready[src] = ready[src] || new Promise(r => { const i = new Image(); i.onload = i.onerror = () => r(); i.src = src; });
// The picture fills the screen, and drifts along whatever doesn't fit. Where filling it would cut too much away, the picture melts into a blurred wash of itself.
function place(l, n) {
  const p = PICS[n], r = RATIO[n], W = pic.clientWidth, H = pic.clientHeight, V = H * (H > W ? .76 : .82), im = l.lastElementChild, wash = l.firstElementChild; let w = Math.max(W, H * r); const wide = r < 1.1 ? 1.35 : 2.4;
  if (w / r > H * 1.42 && !(p.fill && W > H)) w = H * 1.2 * r; else if (w > W * wide && H > W) w = W * wide; let h = w / r; if (w >= W && h >= H && w < W * 1.05 && h < H * 1.05) { w *= 1.06; h *= 1.06; }
  const at = i => [w > W ? (W - w) * p.px[i] / 100 : (W - w) / 2, h > H ? Math.max(H - h, Math.min(0, (V - h) * p.py[i] / 100)) : 0], a = at(0), b = at(1), d = Math.hypot(a[0] - b[0], a[1] - b[1]), tr = q => `translate3d(${q[0].toFixed(1)}px,${q[1].toFixed(1)}px,0)`;
  im.className = (w < W - 1 ? 'soft-x' : '') + (h < H - 1 ? ' soft-y' : ''); if (im.className) wash.src = thumb(n); wash.hidden = !im.className; im.style.width = w + 'px'; im.style.height = h + 'px'; im.drift?.cancel(); im.drift = null;
  if (calm.matches) im.style.transform = tr([a[0] * .6 + b[0] * .4, a[1] * .6 + b[1] * .4]); else im.drift = im.animate([{ transform: tr(a) + ' scale(1)' }, { transform: tr(b) + (d < 8 ? ' scale(1.05)' : ' scale(1)') }], { duration: Math.max(26, d / 9) * 1000, direction: 'alternate', iterations: Infinity, easing: 'ease-in-out', fill: 'both' });
}
async function setBg(n, quick) {
  n = own(n); S.bg = n; const g = gen; if (top.dataset.n) clearStage();  if (quick && top.dataset.n !== n) top.classList.remove('on'); await Promise.race([pre(art(n)), sleep(6000)]); if (g !== gen) return;
  const old = top, nx = old === lay0 ? lay1 : lay0; clearTimeout(fadeT); if (+$('veil').style.opacity) { old.style.transition = 'none'; old.classList.remove('on'); void old.offsetWidth; old.style.transition = ''; } // out of the dark: the last picture isn't there any more
  nx.style.transition = 'none'; nx.classList.remove('on'); nx.lastElementChild.src = art(n); nx.dataset.n = n; place(nx, n); void nx.offsetWidth; nx.style.transition = ''; nx.style.zIndex = 2; old.style.zIndex = 1; nx.classList.add('on'); top = nx; $('veil').style.opacity = 0; fadeT = setTimeout(() => old.classList.remove('on'), 950);
  const p = PICS[n]; $('lab').innerHTML = `<span>${p.own ? '<b>Made for this game</b>' : `<b>${esc(p.a)}</b>, ${esc(p.y)}`}</span>`; $('lab').setAttribute('aria-label', 'About this picture: ' + p.t);
  $('panel').classList.toggle('paper', GREY.has(n)); motes(MOTES[n]); if (!quick) await sleep(500);
}
// the choices and the label sit on top of the text field, however tall it is
new ResizeObserver(() => body.style.setProperty('--ph', $('panel').offsetHeight + 'px')).observe($('panel'));
// ---------- stage ----------
// Whoever speaks comes into the frame at the side, Joan on the left and the others on the right, and stays while the talk goes on. The faces themselves never move.
const SELF = { bastien: 'joan-red', prayer: 'joan-arm', crowning: 'joan-arm', mini: 'joan-red' }; // paintings that already show this Joan
const SAME = { 'isambart-cross': 'isambart', 'charles-crown': 'charles', 'joan-gold': 'joan-arm', 'joan-white': 'joan-red', 'joan-cross': '' };
const figOf = id => { const k = id === 'you' ? 'joan-' + S.outfit : id, f = SAME[k] ?? k; return SELF[S.bg] === f ? '' : f; }, fig = k => 'fig/' + k + '.webp';
const FACEAT = { 'joan-red': .3 }; // where the face is in a very wide figure, so that a narrow screen doesn't cut it off
const cast = { l: null, r: null }; let turns = 0;
const noteCast = () => S.cast = [cast.l?.k || '', cast.r?.k || ''];
function leave(s, ms = 400) {
  const f = cast[s]; if (!f) return; cast[s] = null; noteCast(); if (!ms || calm.matches || skip) return f.remove();
  f.classList.add('off'); const o = getComputedStyle(f).opacity; f.animate([{ opacity: o, transform: 'none' }, { opacity: 0, transform: `translateX(${s === 'l' ? -4 : 4}%)` }], { duration: ms, easing: 'ease-in', fill: 'forwards' }); setTimeout(() => f.remove(), ms + 40);
}
const clearStage = ms => { leave('l', ms); leave('r', ms); S.idle = 0; };
function bring(s, k, at_once) { // returns how long the words should wait for the speaker
  leave(s, at_once ? 0 : 280); const f = document.createElement('div'); f.className = 'fig ' + s; f.k = k; f.at = 0; let im = null;
  if (k === 'light') f.classList.add('light'); else { const [w, h, p, cl, cr] = FIGS[k], z = Math.min(74 / h, 21.5 / p); if (s === 'l' ? cl : cr) f.classList.add('edge'); f.style.setProperty('--fw', (w * z).toFixed(2)); if (FACEAT[k]) f.style.setProperty('--fc', (w * z * FACEAT[k]).toFixed(2)); f.style.setProperty('--fh', (h * z).toFixed(2)); im = new Image(); im.alt = ''; im.src = fig(k); f.append(im); }
  cast[s] = f; noteCast(); $('stage').append(f); if (at_once || skip || calm.matches) return 0;
  const go = [f.animate([{ transform: `translateX(${s === 'l' ? -20 : 20}%)` }, { transform: 'none' }], { duration: 760, easing: 'cubic-bezier(.16,.8,.24,1)', fill: 'backwards' }), f.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 440, easing: 'ease-out', fill: 'backwards' })];
  if (im && !im.complete) { go.forEach(a => a.pause()); Promise.race([pre(fig(k)), new Promise(r => setTimeout(r, 1600))]).then(() => go.forEach(a => a.play())); } return 380;
}
const setCast = c => ['l', 'r'].forEach((s, i) => { const k = c?.[i] || ''; if ((cast[s]?.k || '') === k) return; leave(s, 0); if (k) bring(s, k, 1); });
const joanAhead = () => { for (let i = S.pc; i < ops.length; i++) { const o = ops[i]; if (o.who === 'you') return true; if (o.c === 'bg' || o.t === 'ch') return false; } return false; };
function cue(o) {
  const k = o.voice ? 'light' : o.who ? figOf(o.who) : ''; let s = '', wait = 0;
  if (k === 'light' || FIGS[k]) {
    S.idle = 0; s = cast.l?.k === k ? 'l' : cast.r?.k === k ? 'r' : '';
    if (!s) { s = o.who === 'you' ? 'l' : 'r'; if (s === 'r' && cast.r && k !== 'light' && (cast.l ? !cast.l.k.startsWith('joan') && cast.l.at < cast.r.at : !joanAhead())) s = 'l'; wait = bring(s, k); }
    cast[s].at = ++turns;
  } else if (!o.who && !o.q && ++S.idle > 2) clearStage(700); // a longer stretch of narration gets the painting to itself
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
const tipHTML = e => { if (e.id === 'name') return `<b>${esc(NAMES[e.dataset.k] || S.name)}</b><p>Portrait: ${esc(FACES[e.dataset.k])}.</p>`; const w = WORD[e.dataset.g]; return `<b>${esc(w[1])}</b>${w[3] ? `<i>${esc(w[3])}</i>` : ''}<p>${esc(w[4])}</p>`; };
function tip(e) {
  clearTimeout(tipT); if (tipFor === e) return; tipFor = e; (dlg.open ? dlg : body).append(tipEl); tipEl.innerHTML = tipHTML(e); tipEl.classList.add('on'); e.setAttribute('aria-describedby', 'tip');
  const a = e.getClientRects()[0] || e.getBoundingClientRect(), w = tipEl.offsetWidth, h = tipEl.offsetHeight; tipEl.style.left = Math.max(10, Math.min(innerWidth - w - 10, a.left + a.width / 2 - w / 2)) + 'px'; tipEl.style.top = (a.top - h - 12 > 8 ? a.top - h - 12 : Math.min(innerHeight - h - 8, a.bottom + 12)) + 'px';
}
const untip = ms => { clearTimeout(tipT); tipT = setTimeout(() => { tipFor?.removeAttribute('aria-describedby'); tipFor = null; tipEl.classList.remove('on'); }, ms || 0); };
const termOf = t => t instanceof Element ? t.closest('[data-g],#name[data-k]') : null;
document.addEventListener('pointerdown', e => { touch = e.pointerType !== 'mouse'; if (tipFor && !termOf(e.target) && !e.target.closest('#tip')) untip(); }, true);
document.addEventListener('pointerover', e => { if (e.pointerType !== 'mouse') return; const t = termOf(e.target); if (t) tip(t); else if (e.target.closest?.('#tip')) clearTimeout(tipT); });
document.addEventListener('pointerout', e => { if (e.pointerType === 'mouse' && (termOf(e.target) || e.target.closest?.('#tip'))) untip(160); });
document.addEventListener('focusin', e => { const t = termOf(e.target); if (t && t.matches(':focus-visible')) tip(t); }); document.addEventListener('focusout', e => { if (termOf(e.target)) untip(80); });
document.addEventListener('click', e => { const t = termOf(e.target); if (!t || t.closest('button:not(#name)')) return; if (touch || t.id === 'name') { e.stopPropagation(); e.preventDefault(); if (tipFor === t && touch) untip(); else tip(t); } }, true);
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
  const nm = $('name'), who = o.who ? nameOf(o.who) : '', k = o.who ? figOf(o.who) : '', changed = nm.textContent !== who, wait = cue(o); untip();
  nm.textContent = who; nm.hidden = !who; if (k && FACES[k]) nm.dataset.k = k; else delete nm.dataset.k; nm.tabIndex = nm.dataset.k ? 0 : -1; if (changed && who && !instant && !skip && !calm.matches) nm.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, delay: wait * .7, fill: 'backwards' });
  $('panel').classList.toggle('voice', !!o.voice); $('panel').classList.remove('solo', 'empty'); $('live').textContent = (who ? who + ': ' : '') + o.x;
  pages = o.q ? [o.x] : screens(o.x); type(o, instant, wait);
}
function type(o, instant, wait = 0) { // puts up the next screen of the line
  const el = $('text'), x = pages.shift(), p = { ...o, x }; $('next').classList.remove('on'); clearInterval(timer);
  const mark = o.rec && !pages.length ? '<span class="pt" title="From the records"></span>' : ''; const rate = [0, 14, 22, 36, 70, 0][conf.speed]; const all = () => { clearInterval(timer); el.innerHTML = gloss(x) + mark; typed = null; $('next').classList.toggle('on', !o.q); autoNext(p); }; more = () => type(o);
  if (instant || skip || !rate || calm.matches) return all();
  let n = 0; const chars = [...x]; typed = all; const t0 = performance.now() + wait; el.innerHTML = '<span></span><span class="un"></span>'; const [a, b] = el.children;
  const put = () => { a.textContent = chars.slice(0, n).join(''); b.textContent = chars.slice(n).join(''); }; put();
  timer = setInterval(() => { n = Math.max(0, Math.floor((performance.now() - t0) / 1000 * rate * 1.35)); if (n >= chars.length) all(); else put(); }, 33);
}
let more = null;
let autoT = 0; const autoNext = o => { clearTimeout(autoT); if (o.q) return; if (skip) autoT = setTimeout(next, 40); else if (auto) autoT = setTimeout(next, 900 + o.x.length * [0, 72, 58, 46, 36, 26][conf.auto]); };

const test = c => { let m; if (c === 'top=F' || c === 'top=M' || c === 'top=V') { const { F, M, V } = S.v, t = M >= F && M >= V ? 'M' : V >= F ? 'V' : 'F'; return c.endsWith(t); } if ((m = c.match(/^(\w+)>=(\d+)$/))) return (+S.v[m[1]] || 0) >= +m[2]; const [k, v] = c.split('='); return String(S.v[k]) === v; };
const allowed = o => !o.g.if || (o.g.if[0] === '!' ? !S.v[o.g.if.slice(1)] : !!S.v[o.g.if]);

// ---------- running ----------
async function next() {
  if (!playing || busy) return; clearTimeout(autoT);
  if (typed) return typed(); if (pages.length) return more(); if (waiting) return waiting.solo ? choose(waiting, waiting.opts[0]) : undefined;
  busy = true; const g = gen; try { while (g === gen && !(await step(g))); } finally { if (g === gen) busy = false; }
}
const mark = () => { back.push(JSON.stringify(S)); if (back.length > 160) back.shift(); $('b-back').disabled = back.length < 2; if (!seen.has(S.pc)) { seen.add(S.pc); if (seen.size % 12 === 0) store.set('seen', [...seen]); } autosave(); };
async function step(g) { // runs one instruction; true when the reader has something to read
  const at = S.pc, o = ops[at]; if (!o) return true;
  if (o.t === 'say') { if (skip && !seen.has(at) && !skipAll) setSkip(false); mark(); S.pc = at + 1; say(o); log.push({ w: o.who ? nameOf(o.who) : '', x: o.x, v: o.voice, r: o.rec }); if (log.length > 400) log.shift(); return true; }
  if (o.t === 'choice') { setSkip(false); mark(); ask(o); return true; }
  if (o.t === 'jump') { S.pc = o.to; return false; }
  if (o.t === 'if') { S.pc = test(o.c) ? at + 1 : o.no; return false; }
  S.pc = at + 1;
  if (o.t === 'ch') { await chapter(o, g); return false; }
  const a = o.a;
  switch (o.c) {
    case 'bg': music(MUSIC[a] || 'off'); await setBg(a); break;
    case 'mus': if (a !== 'place') music(a); break;
    case 'amb': ambient(a); break;
    case 'sfx': sfx(a); break;
    case 'joan': S.outfit = a; break;
    case 'name': S.name = a; break;
    case 'show': break;
    case 'hide': S.sworn = false; for (const s of 'lr') if (cast[s] && a.split(/\s+/).some(x => x === 'all' || figOf(x) === cast[s].k)) leave(s); break;
    case 'note': note(a); break;
    case 'goto': S.pc = labels[a]; break;
    case 'trial': S.trial = a === 'on'; register(); break;
    case 'pause': hush(); await sleep(+a); break;
    case 'wit': { const [id, name] = a.split('|'); S.wit = S.wit.filter(w => w.id !== id); S.wit.push({ id, name, x: '' }); S.sworn = true; break; }
    case 'fx': await effect(a); break;
    case 'fin': finish(); return true;
  }
  return false;
}
const hush = () => { untip(); pages = []; $('panel').classList.remove('voice', 'solo'); $('panel').classList.add('empty'); $('text').textContent = ''; $('name').textContent = ''; $('name').hidden = true; delete $('name').dataset.k; $('next').classList.remove('on'); };
function say(o) { if (o.who) { const w = S.wit.at(-1); if (w && S.sworn) w.x += (w.x ? ' ' : '') + o.x; } show(o); }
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
  S.ch = o.k; clearStage(); S.trial = false; register(); cs = copy(S); const st = store.get('chapters', {}); st[o.k] = cs; store.set('chapters', st); setSkip(false);
  $('c-n').textContent = o.n || o.title[0]; $('c-n').style.fontSize = o.n.length > 2 ? (o.n.length > 3 ? 'clamp(44px,10.5vmin,112px)' : 'clamp(58px,14.5vmin,156px)') : ''; $('c-t').textContent = o.title; $('c-p').textContent = o.p; $('live').textContent = `${o.title}. ${o.p}`;
  log.push({ ch: o.title + ', ' + o.p }); const c = $('card'); c.classList.add('on'); sfx('page', .9); preload(o); $('veil').style.opacity = 0; await new Promise(r => { cardGo = r; setTimeout(r, 4200); }); cardGo = null; if (g !== gen) return; c.classList.remove('on');
}
let cardGo = null; $('card').onclick = () => cardGo && cardGo();
async function preload(ch) { // the chapter's pictures and people, then its music, a few at a time
  const i = chapters.findIndex(c => c.k === ch.k), end = chapters[i + 1]?.at ?? ops.length, q = new Set(), m = new Set(), g = gen, fit = S.outfit;
  for (let j = chapters[i].at; j < end; j++) { const o = ops[j]; if (o.c === 'bg') { q.add(art(o.a)); if (MUSIC[o.a]) m.add(MUSIC[o.a]); } else if (o.c === 'joan') S.outfit = o.a; else if (o.who && FIGS[figOf(o.who)]) q.add(fig(figOf(o.who))); } S.outfit = fit;
  const l = [...q]; await Promise.all([0, 1, 2, 3].map(async () => { while (l.length && g === gen) await pre(l.shift()); }));
  if (ctx && conf.music) for (const n of m) { if (g !== gen) return; await fetch('music/' + n + '.mp3').then(r => r.blob()).catch(() => 0); }
}

function ask(o) {
  const box = $('choices'); waiting = o; box.innerHTML = ''; clearTimeout(autoT);
  if (o.solo) { hush(); clearStage(700); $('panel').classList.remove('empty'); $('panel').classList.add('solo'); const b = document.createElement('button'); b.textContent = o.opts[0].x.replace(/"/g, ''); $('live').textContent = b.textContent; b.onclick = e => { e.stopPropagation(); choose(o, o.opts[0]); }; $('text').append(b); return; }
  body.classList.add('asking'); if (cast.l?.k.startsWith('joan')) leave('l');
  if (o.trial) { show({ who: o.who, x: o.p, q: 1, rec: 1 }); S.date = o.date; register(); }
  else show({ x: o.p, q: 1 }, true);
  o.opts.filter(allowed).forEach(p => { const b = document.createElement('button'); b.innerHTML = gloss(p.x, 1); b.onclick = e => { e.stopPropagation(); choose(o, p); }; box.append(b); });
  if (o.trial && S.v.pass < 3) { const b = document.createElement('button'); b.className = 'pass'; b.textContent = `"Pass on." (${3 - S.v.pass} left)`; b.onclick = e => { e.stopPropagation(); S.v.pass++; S.reg.push('p'); register(); done(o); log.push({ w: S.name, x: 'Pass on.' }); S.pc = o.end; typed = null; show({ who: 'you', rec: 1, x: 'Pass on.' }); }; box.append(b); }
  box.classList.toggle('aside', !!cast.r && !cast.l); box.hidden = false; // the answers keep clear of the face of whoever is asking
}
const done = o => { waiting = null; untip(); body.classList.remove('asking'); $('choices').hidden = true; $('choices').innerHTML = ''; };
function choose(o, p) {
  audio(); const g = p.g; done(o); clearInterval(timer); typed = null; pages = [];
  for (const k of 'FMV') if (g[k]) S.v[k] += g[k];
  Object.assign(S.v, g.set || {}); if (p.x) log.push({ c: p.x });
  if (o.trial) { S.reg.push(g.rec ? 'g' : g.trap ? 't' : 'o'); if (g.rec) S.v.recs++; if (g.trap) S.v.traps++; register(); sfx('quill', .5); }
  else if (o.opts.some(q => q.g.rec)) { S.v.same_n++; if (g.rec) S.v.same++; }
  if (o.solo) sfx('bell', .25); S.pc = p.to; next();
}
function register() { const r = $('reg'); r.hidden = !S.trial; if (!S.trial) return; const t = { g: 'What she said', t: 'A trap', o: 'Another answer', p: 'Passed on' }; r.innerHTML = 'The register' + (S.date ? ', ' + S.date + ' 1431' : '') + '<div>' + Array.from({ length: TRIAL_N }, (_, i) => `<i class="${S.reg[i] || ''}" title="${t[S.reg[i]] || 'To come'}"></i>`).join('') + '</div>'; }

let slipT = 0; function note(k) { const n = window.NOTES[k]; if (!n) return; const isNew = !found.has(k); found.add(k); store.set('notes', [...found]); if (skip || !isNew) return; const s = $('slip'); s.innerHTML = 'In the Record<b>' + esc(n[0]) + '</b>'; s.onclick = e => { e.stopPropagation(); openRecord(k); }; s.classList.add('on'); clearTimeout(slipT); slipT = setTimeout(() => s.classList.remove('on'), 6500); }

// ---------- saves ----------
const blurb = () => { const o = ops[S.pc - 1] || ops[S.pc]; return (o && (o.x || o.p) || '').slice(0, 90); };
const pack = () => ({ s: JSON.parse(back.at(-1) || JSON.stringify(S)), cs, sig: SIG, t: Date.now(), b: blurb() });
let asT = 0; const autosave = () => { clearTimeout(asT); asT = setTimeout(() => playing && store.set('auto', pack()), 250); };
function restore(d) { // d: a packed save
  let s = d && d.s; if (!s) return; if (!SIGS.includes(d.sig)) { const c = chapters.find(c => c.k === s.ch) || chapters[0]; s = Object.assign(fresh(), d.cs || {}); s.pc = c.at; }
  enter(s, d.cs);
}
async function enter(s, c) {
  gen++; S = Object.assign(fresh(), copy(s)); cs = c || cs; back = []; busy = false; typed = null; waiting = null; playing = true; setSkip(false); clearInterval(timer); clearTimeout(autoT); $('choices').hidden = true; body.classList.remove('asking'); $('title').hidden = true; $('sharing').hidden = true; if ($('dlg').open) $('dlg').close();
  $('card').classList.remove('on'); $('veil').style.opacity = 0; $('white').style.opacity = whites[S.white]; $('slip').classList.remove('on'); hush(); setCast(S.cast); audio(); music(S.mus || 'off'); ambient(S.amb || 'off'); register(); const were = S.cast; if (S.bg) setBg(S.bg, 1); setCast(were); next();
}
function rewind() { if (back.length < 2) return; clearTimeout(autoT); setAuto(false); setSkip(false); back.pop(); const s = back.pop(), keep = back; log.pop(); gen++; busy = false; const old = S.bg; S = JSON.parse(s); typed = null; pages = []; waiting = null; clearInterval(timer); $('choices').hidden = true; body.classList.remove('asking'); $('white').style.opacity = whites[S.white]; $('veil').style.opacity = 0; register(); music(S.mus || 'off'); ambient(S.amb || 'off'); const were = S.cast; if (S.bg !== old) setBg(S.bg, 1); setCast(were); back = keep; next(); }
function startChapter(k) { const c = chapters.find(c => c.k === k), st = store.get('chapters', {})[k]; const s = Object.assign(fresh(), st || {}); if (!st) { // chapters nobody has played are filled in with what the record says
    Object.assign(s.v, DEFAULTS);
    for (const o of ops.slice(0, c.at)) { if (o.t !== 'choice' || o.solo) continue; const p = o.opts.find(p => p.g.rec) || o.opts.find(p => p.g.set && Object.entries(p.g.set).every(([k, v]) => DEFAULTS[k] === v)); if (!p) continue; s.filled = true; for (const k of 'FMV') s.v[k] += p.g[k] || 0; if (o.trial) { s.v.recs++; s.reg.push('g'); } }
  } s.pc = c.at; s.white = 0; log = []; enter(s, s); }

// ---------- overlays ----------
function sheet(h, html) { untip(); setAuto(false); setSkip(false); $('d-h').textContent = h; $('d-b').innerHTML = html; if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; return $('d-b'); }
$('d-x').onclick = () => dlg.close(); dlg.addEventListener('close', () => { if (S.done && playing) toTitle(); });
const chT = k => chapters.find(c => c.k === k)?.t || '';
function openRecord(k) {
  const by = {}; Object.entries(window.NOTES).forEach(([id, n]) => (by[n[1]] = by[n[1]] || []).push([id, n])); const total = Object.keys(window.NOTES).length;
  sheet('The Record', `<p>What the sources say, what historians argue about, and what this game made up. You have found ${found.size} of ${total} notes. A gold point <span class="pt"></span> after a line means that the words survive in the records, in this game's own translation.</p>${found.size < total ? '<div class="acts" style="margin:14px 0 0"><button class="btn" id="r-all">Show every note now</button></div>' : ''}` + chapters.filter(c => by[c.k]).map(c => { const f = by[c.k].filter(([id]) => found.has(id)); return `<h3>${esc(c.n + '. ' + c.t)}</h3>` + (f.length ? f.map(([id, n]) => `<details id="n-${id}" ${id === k ? 'open' : ''}><summary>${esc(n[0])}</summary><p>${gloss(n[2])}</p></details>`).join('') : '') + (f.length < by[c.k].length ? `<p>${by[c.k].length - f.length} still to find here.</p>` : ''); }).join(''));
  if ($('r-all')) $('r-all').onclick = () => { Object.keys(window.NOTES).forEach(i => found.add(i)); store.set('notes', [...found]); openRecord(); };
  if (k) $('n-' + k)?.scrollIntoView({ block: 'center' });
}
function openLog() { const b = sheet('History', '<div class="log">' + (log.length ? log.map(l => l.ch ? `<p class="ch">${esc(l.ch)}</p>` : l.c ? `<p class="ch">You chose: ${esc(l.c)}</p>` : `<p class="${l.v ? 'vx' : ''}">${l.w ? `<b>${esc(l.w)}</b>` : ''}${gloss(l.x)}${l.r ? '<span class="pt"></span>' : ''}</p>`).join('') : '<p>Nothing yet.</p>') + '</div>'); dlg.scrollTop = dlg.scrollHeight; }
const COVER = { pro: 'notredame', one: 'domremy', two: 'leaving', three: 'chinon', four: 'march', five: 'street', six: 'crowning', seven: 'capture', eight: 'sea', nine: 'court', ten: 'saintouen', eleven: 'stake', twelve: 'lit' };
function openChapters() { const st = store.get('chapters', {}); const b = sheet('Chapters', `<p>Start anywhere. If you haven't played up to a chapter yet, it assumes you did what the record says she did.</p><div class="grid">` + chapters.map(c => `<button class="cell" data-k="${c.k}"><img alt="" loading="lazy" src="${thumb(COVER[c.k])}"><span><b>${esc((c.n ? c.n + '. ' : '') + c.t)}</b>${esc(c.p)}${st[c.k] ? '<br>Played' : ''}</span></button>`).join('') + '</div>'); b.querySelectorAll('[data-k]').forEach(e => e.onclick = () => startChapter(e.dataset.k)); }
function openSaves(can) {
  const sv = store.get('slots', []); const when = t => new Date(t).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
  const cell = (d, i) => `<div class="cell">${d ? `<img alt="" src="${thumb(PICS[d.s.bg] ? d.s.bg : COVER[d.s.ch])}">` : ''}<span><b>${i < 0 ? 'Where you left off' : 'Slot ' + (i + 1)}</b>${d ? esc(chT(d.s.ch)) + '<br>' + esc(when(d.t)) + '<br><i>' + esc(d.b) + '…</i>' : 'Empty'}</span><div class="row">${i >= 0 && can ? `<button data-s="${i}">${d ? 'Save over this' : 'Save here'}</button>` : ''}${d ? `<button data-l="${i}">Load</button>` : ''}</div></div>`;
  const a = store.get('auto', null); const b = sheet(can ? 'Save or load' : 'Saved games', `<p>The game keeps your place by itself, in this browser. Slots are for keeping more than one.</p><div class="grid">${a ? cell(a, -1) : ''}${[0, 1, 2, 3, 4, 5].map(i => cell(sv[i], i)).join('')}</div>`);
  b.querySelectorAll('[data-s]').forEach(e => e.onclick = () => { sv[+e.dataset.s] = pack(); if (store.set('slots', Array.from({ length: 6 }, (_, i) => sv[i] || null))) openSaves(can); else e.textContent = 'This browser would not save it'; });
  b.querySelectorAll('[data-l]').forEach(e => e.onclick = () => { const i = +e.dataset.l; log = []; restore(i < 0 ? a : sv[i]); });
}
const seenAt = {}; { let k = ''; ops.forEach(o => { if (o.t === 'ch') k = o.k; else if (o.c === 'bg' && !(o.a in seenAt)) seenAt[o.a] = k; }); }
function openPic(n, from) {
  const p = PICS[n = own(n)]; const b = sheet(p.t, `<figure class="plate"><img alt="${esc(p.t)}" src="${art(n)}" width="${Math.round(1000 * RATIO[n])}" height="1000"><figcaption>${p.own ? '<b>Made for this game</b>' : `<b>${esc(p.a)}</b><span>${esc(p.y)}</span>${p.w ? `<p>${esc(p.w)}.</p>` : ''}`}<p>${esc(p.n)}</p><div class="acts"><button class="btn" id="p-all">All the pictures</button></div></figcaption></figure>`);
  $('p-all').onclick = openPics;
}
function openPics() {
  const l = Object.keys(seenAt), n = l.filter(k => !PICS[k].own).length; const b = sheet('Pictures', `<p>${n} paintings, prints and photographs, made between the fifteenth century and 1918, and ${l.length - n} landscapes made on a computer for this game, where no old picture would do. Each one says whether it shows Joan's own story or stands in for something nobody painted.</p><div class="grid">` + l.map(k => `<button class="cell" data-p="${k}"><img alt="" loading="lazy" src="${thumb(k)}"><span><b>${esc(PICS[k].t)}</b>${PICS[k].own ? 'Made for this game' : esc(PICS[k].a) + ', ' + esc(PICS[k].y)}</span></button>`).join('') + `</div><h3>The people</h3><p>Each figure has been cut out of its picture, and picked to look about as old as the person was at the time, so the people who come back as witnesses twenty-five years later have two. A few are turned the other way round, so that they look towards whoever is speaking, and Saint Peter Martyr has been given back an unwounded head to play Brother Isambart. Only Dunois as an old man is really himself. There is a famous portrait of Charles VII, but he was over forty when it was painted and he is twenty-six in this story, so his nephew Henry VI stands in for him. Everybody else is wearing a face borrowed from portraits and altarpieces, most of them from the fifteenth and sixteenth centuries, and Joan is played by some of the artists' ideas of her.</p><div class="faces">` + Object.keys(FACES).map(k => `<div><img alt="" loading="lazy" src="${fig(k)}"><p><b>${esc(NAMES[k] || 'Joan')}</b>${esc(FACES[k])}</p></div>`).join('') + `</div><h3>Rights</h3><p>All of the old pictures are in the public domain in the United States, where every work published before 1931 now is. The seven by Frank Schoonover, who died in 1972, may still be protected in other countries. The scans come from Project Gutenberg, Standard Ebooks and Wikimedia Commons. Four of the pictures and six of the people could only be found in black and white. They have been coloured for this game, and the real colours may be different.</p>`);
  b.querySelectorAll('[data-p]').forEach(e => e.onclick = () => openPic(e.dataset.p));
}
function openWords() { const l = window.WORDS.slice().sort((a, b) => a[1].replace(/^(The|To) /, '').localeCompare(b[1].replace(/^(The|To) /, ''))); sheet('Words', `<p>${l.length} words from the Church's life and law that turn up in the story. They are underlined with dots wherever they appear: hold the pointer over one, or tap it, to see what it means.</p><dl class="words">` + l.map(w => `<div><dt>${esc(w[1])}</dt><dd>${w[3] ? `<i>${esc(w[3])}</i>` : ''}${esc(w[4])}</dd></div>`).join('') + '</dl>'); }
function openMenu() {
  const R = (k, l, a, b, lab) => `<label class="set" for="s-${k}"><span>${l}</span><input type="range" id="s-${k}" min="${a}" max="${b}" step="${b > 10 ? 5 : 1}" value="${conf[k]}" aria-valuetext="${lab ? lab[conf[k]] : conf[k]}"></label>`;
  const b = sheet('Menu', `<div class="acts" style="margin-top:0"><button class="btn main" id="m-go">Back to the story</button><button class="btn" id="m-save">Save or load</button><button class="btn" id="m-ch">Chapters</button><button class="btn" id="m-words">Words</button><button class="btn" id="m-pics">Pictures</button><button class="btn" id="m-mus">Music</button><button class="btn" id="m-how">How to play</button><button class="btn" id="m-full">Full screen</button><button class="btn" id="m-title">Title page</button></div><h3>Settings</h3>` + R('music', 'Music', 0, 100) + R('fx', 'Bells, crowds and other sounds', 0, 100) + R('speed', 'Text speed', 1, 5) + R('auto', 'Auto speed', 1, 5) + R('size', 'Text size', 1, 4));
  $('m-go').onclick = () => dlg.close(); $('m-save').onclick = () => openSaves(true); $('m-ch').onclick = openChapters; $('m-how').onclick = openHow; $('m-words').onclick = openWords; $('m-pics').onclick = openPics; $('m-mus').onclick = openMusic; $('m-title').onclick = () => { dlg.close(); toTitle(); };
  $('m-full').onclick = async e => { try { document.fullscreenElement ? await document.exitFullscreen() : await document.documentElement.requestFullscreen(); dlg.close(); } catch { e.target.textContent = 'Full screen is not available here'; } };
  for (const k of ['music', 'fx', 'speed', 'auto', 'size']) $('s-' + k).oninput = e => { conf[k] = +e.target.value; store.set('conf', conf); vol(); size(); };
}
function openHow() {
  sheet('How to play', `<p>You are Joan. Click the page, or press Space, to read on. When strips of vellum appear over the picture, choose one, or press its number.</p>
  <h3>What your choices do</h3><p>They don't change what happened. She will be crowned with her king at Reims, captured at Compiègne, and burned at Rouen. They change who is there to speak for her afterwards, what those people say, and how the last chapter ends.</p>
  <h3>The trial</h3><p>In chapter nine the judges ask you questions that were really asked. One answer is close to what she said. Some of the others are what the question was built to make her say. Three times, you can use her own trick and tell them to pass on.</p>
  <h3>The gold point</h3><p>A gold point <span class="pt"></span> after a line means that the words survive: in the record of her trial, in the testimony of people who knew her, or in letters and chronicles. The translations are this game's own, and some lines are shortened. Lines without one are invented. The Record explains which scenes are documented and which are argued about.</p>
  <h3>The buttons</h3><p>Back undoes a line or a choice. Auto turns the pages for you. Skip races through what you have already read. Escape opens the menu.</p>
  <h3>The words</h3><p>Church words are underlined with dots, like ${gloss('Compline')}. Hold the pointer over one to see where it comes from and what it means. On a phone, tap it. All of them are listed under Words in the menu.</p>
  <h3>The pictures</h3><p>Nearly all of them are real: old paintings, book illustrations, and manuscript pages from Joan's own century. Click the label on a picture, or press H, to see the whole of it and read who made it. Hold the pointer over a speaker's name to see whose portrait it is.</p>
  <h3>Music</h3><p>Every place in the story has its own piece: songs by Guillaume Dufay and Gilles Binchois, who were alive when Joan was, chant that she and her judges would have known, and a few pieces written for this game. <button class="link" id="h-mus">See the list of the music</button></p>
  <h3>Sources</h3><p>The trial record of 1431 and the testimony of 1450 to 1456, chiefly through T. Douglas Murray's <i>Jeanne d'Arc, Maid of Orleans</i> (1902), with chant from the GregoBase corpus.</p>`);
  $('h-mus').onclick = openMusic;
}
function openMusic() {
  const now = S.mus; sheet('Music', `<p>${window.TUNES.length} pieces, in the order you meet them. The computer plays all of them, on recorded notes of harp, plucked strings, recorder, low strings, reeds, and voices without words. Dufay was born about 1397 and Binchois about 1400, so they were some twelve or fifteen years older than Joan. Binchois sang for most of his life in the chapel of the Duke of Burgundy, whose captain sold her.</p><div class="tunes">` + window.TUNES.map(t => `<p${playing && t[0] === now ? ' class="now"' : ''}><b>${esc(t[1])}</b><span>${esc(t[2] === 'chant' ? 'Gregorian chant' : t[2])}. ${playing && t[0] === now ? 'Playing now' : esc(t[3])}.</span>${t[4] ? gloss(t[4]) : ''}</p>`).join('') + `</div><h3>Where it comes from</h3><p>The scores of Dufay and Binchois are the Josquin Research Project's digital editions, used under a Creative Commons licence that does not allow commercial use (CC BY-NC 4.0) and arranged here for new instruments. The chant comes from GregoBase, and the instruments from Frank Wen's FluidR3 sound set.</p>`);
}
function finish() {
  S.done = 1; back = []; const v = S.v, best = test('top=F') ? 'Fortitudo' : test('top=M') ? 'Misericordia' : 'Veritas'; store.set('auto', null); store.set('seen', [...seen]); if (!store.get('finished', 0)) store.set('finished', 1);
  sheet('What they remembered', `<div class="virt"><div><b>${v.F}</b><i>${gloss('Fortitudo')}</i>Courage</div><div><b>${v.M}</b><i>${gloss('Misericordia')}</i>Mercy</div><div><b>${v.V}</b><i>${gloss('Veritas')}</i>Truth</div></div>
  <p>${{ Fortitudo: 'Your last scene was Orléans, because courage was what you showed them most.', Misericordia: 'Your last scene was Domrémy, because mercy was what you showed them most.', Veritas: 'Your last scene was the notary\'s, because the truth was what you gave them most.' }[best]} There are two others.</p>
  <p>At Rouen, ${v.recs} of your ${TRIAL_N} answers were the ones she gave${v.traps ? `, and ${v.traps} ${v.traps > 1 ? 'were' : 'was'} what the judges were hoping for` : ', and you walked into none of the traps'}.${v.same_n ? ` Elsewhere, you did what the record says she did ${v.same} times out of ${v.same_n}.` : ''}${S.filled ? ' Chapters you skipped were filled in from the record.' : ''}</p>
  <h3>The witnesses</h3><div class="wits">${S.wit.map(w => `<p><b>${esc(w.name)}</b>${esc(w.x)}</p>`).join('')}</div>
  <div class="acts"><button class="btn main" id="f-again">Begin again</button><button class="btn" id="f-ch">Chapters</button><button class="btn" id="f-rec">The Record (${found.size} of ${Object.keys(window.NOTES).length})</button><button class="btn" id="f-t">Title page</button></div>`);
  $('f-again').onclick = begin; $('f-ch').onclick = openChapters; $('f-rec').onclick = () => openRecord(); $('f-t').onclick = () => { dlg.close(); toTitle(); };
}
function toTitle() { gen++; pages = []; clearStage(0); playing = false; busy = false; waiting = null; typed = null; clearInterval(timer); clearTimeout(autoT); $('choices').hidden = true; $('card').classList.remove('on'); $('title').hidden = false; $('sharing').hidden = false; if (S.done) S = fresh(); music('ave'); ambient('off'); titleState(); }
function titleState() { const a = store.get('auto', null); $('t-cont').hidden = !a; $('t-cont').classList.toggle('main', !!a); $('t-new').classList.toggle('main', !a); $('t-cont').textContent = a ? `Continue: ${chT(a.s.ch)}` : ''; }
function begin() { log = []; enter(fresh(), fresh()); }

// ---------- controls ----------
const size = () => document.documentElement.style.setProperty('--size', [0, .88, 1, 1.14, 1.28][conf.size]);
let skipAll = false; const setAuto = v => { auto = v; $('b-auto').setAttribute('aria-pressed', v); if (v && playing && !typed && !waiting) next(); }, setSkip = v => { skip = v; $('b-skip').setAttribute('aria-pressed', v); };
$('t-new').onclick = begin; $('t-cont').onclick = () => { log = []; restore(store.get('auto', null)); }; $('t-ch').onclick = () => { audio(); openChapters(); }; $('t-load').onclick = () => openSaves(false); $('t-about').onclick = openHow;
$('panel').onclick = e => { if (e.target.closest('#bar,#choices,#name[data-k]')) return; audio(); setSkip(false); next(); };
$('pic').onclick = e => { if (e.target.closest('button')) return; audio(); setSkip(false); next(); };
$('b-back').onclick = rewind; $('b-auto').onclick = () => setAuto(!auto); $('b-skip').onclick = () => { setSkip(!skip); if (skip) { typed ? typed() : next(); } }; $('b-log').onclick = openLog; $('b-rec').onclick = () => openRecord(); $('b-menu').onclick = openMenu;
$('lab').onclick = e => { e.stopPropagation(); openPic(S.bg); }; $('t-pics').onclick = openPics;
addEventListener('keydown', e => {
  if (dlg.open || !playing || e.ctrlKey || e.metaKey || e.altKey) return; const k = e.key;
  if (cardGo && (k === ' ' || k === 'Enter')) { e.preventDefault(); return cardGo(); }
  if (k === 'Escape') { e.preventDefault(); return openMenu(); } if (k === 'h' || k === 'H') return S.bg && openPic(S.bg);
  if (/^[1-9]$/.test(k) && waiting) return $('choices').children[k - 1]?.click();
  if ((k === ' ' || k === 'Enter') && document.activeElement?.closest?.('#choices,#bar,#slip,#lab,#name')) return;
  if (k === ' ' || k === 'Enter' || k === 'ArrowRight') { e.preventDefault(); audio(); next(); } if (k === 'ArrowLeft') rewind();
  if ((k === 'ArrowDown' || k === 'ArrowUp') && waiting) { e.preventDefault(); const c = [...$('choices').children], i = c.indexOf(document.activeElement); c[(i + (k === 'ArrowDown' ? 1 : c.length + (i < 0 ? 0 : -1))) % c.length]?.focus(); }
});
size(); titleState();
window.GAME = { ops, chapters, labels, get S() { return S; }, next, choose, get waiting() { return waiting; }, enter, startChapter, set skipAll(v) { skipAll = v; setSkip(v); }, test, TRIAL_N, nameOf, cast, screens, get pages() { return pages; }, get mus() { return S.mus; }, lay: n => { top.lastElementChild.src = art(n); top.dataset.n = n; top.classList.add('on'); place(top, n); } };
const hot = window.claude?.hot; hot?.snapshot?.(() => playing ? { d: pack() } : {});
const boot = d => { if (d && d.d && !playing) restore(d.d); }; hot?.ready ? hot.ready(boot) : boot(hot?.data ?? {});
}
