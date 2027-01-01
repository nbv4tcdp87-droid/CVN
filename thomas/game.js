// Nothing but You: the engine. Story text lives in story.js. It grew out of the engine of Repair My House.
{
const $ = i => document.getElementById(i), esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const NAMES = {
  reginald: 'Brother Reginald', theodora: 'Your mother', marotta: 'Marotta', rainald: 'Rainald', john: 'Brother John', monk: 'The old monk', countess: 'Your sister Theodora', albert: 'Master Albert', oldalbert: 'Albert, when he is old', saintamour: 'William of Saint-Amour', bonaventure: 'Bonaventure', urban: 'Pope Urban', louis: 'King Louis', siger: 'Siger', peckham: 'Brother Peckham', romanus: 'Romanus', oldlady: 'An old woman', dominic: 'Brother Dominic', abbot: 'The Abbot',
  boy: 'Thomas, when he was a boy', novice: 'Thomas, when he was a young friar', master: 'Thomas, when he was a master', last: 'Thomas, at the end',
};
const HIM = k => k === 'boy' || k === 'novice' || k === 'master' || k === 'last';
const MOTES = { marsh: 'mist', lilies: 'mist', shore: 'mist', mist: 'mist', fire: 'ember', candle: 'gold', kitchen: 'dust', winter: 'snow', pass: 'snow', sea: 'rain', storm: 'rain', stacks: 'dust', sheaves: 'gold', olives: 'dust', crypt: 'dust', cloister: 'dust', stair: 'dust', window: 'dust', library: 'dust', books: 'dust', aristotle: 'dust', bolsena: 'gold', host: 'gold', corpus: 'gold', disputa: 'gold', lastmass: 'gold', mass: 'dust', choir: 'dust', beloved: 'petal', morning: 'gold', comet: 'gold', temptation: 'gold', girdle: 'gold', hymn: 'gold', vision: 'gold', castle: 'petal', liri: 'petal', courtyard: 'petal' };
// the texts are typed with straight quotation marks, and printed with proper ones
const curly = s => s.replace(/(^|[\s(\[=>|/«“])"/gm, '$1“').replace(/"/g, '”').replace(/(^|[\s(\[“])'(?=\S)/gm, '$1‘').replace(/'/g, '’'), dress = x => { if (typeof x === 'string') return curly(x); if (x && typeof x === 'object') for (const k in x) x[k] = dress(x[k]); return x; };
for (const k of ['STORY', 'NOTES', 'PICS', 'FACES', 'GIVES', 'PLACES', 'WHAT', 'TUNES', 'WORKS', 'FOOT', 'DISP', 'COMMENT', 'SRC', 'CREDITS', 'PEOPLE', 'VERSE']) window[k] = dress(window[k]); window.WORDS.forEach(w => { for (const i of [1, 3, 4]) if (w[i]) w[i] = curly(w[i]); });
const PICS = window.PICS, RATIO = window.RATIO, FACES = window.FACES, FIGS = window.FIGS, FOOT = window.FOOT, FEET = Object.keys(FOOT);
// ---------- compile the script ----------
const dlg = $('dlg'), ops = [], labels = {}, chapters = [], chOf = [];
{
  const L = window.STORY.split('\n');
  const tagsOf = t => { const o = {}; (t || '').split(/\s+/).filter(Boolean).forEach(x => { let m; if (/^[WHB]$/.test(x)) o[x] = 1; else if ((m = x.match(/^(\w+)\+1$/))) (o.inc = o.inc || []).push(m[1]); else if (x.startsWith('if:')) o.if = x.slice(3); else if (x.includes('=')) { const [k, v] = x.split('='); (o.set = o.set || {})[k] = v; } else o[x] = 1; }); return o; };
  const refOf = x => { const m = x.match(/\s*\{\{(.*)\}\}\s*$/); if (!m) return { x }; const v = window.VERSE[m[1]] || [m[1]]; return { x: x.slice(0, m.index), key: m[1], ref: v[0], lang: v[1], la: v[2] || '', en: v[3] || '', by: v[4] || '' }; };
  let foot = '';
  const put = o => { chOf[ops.length] = chapters.at(-1)?.k; if (o.t === 'say' && foot) { o.f = foot; foot = ''; } return ops.push(o) - 1; };
  const run = lines => {
    const ifs = [];
    for (let i = 0; i < lines.length; i++) {
      const s = lines[i].trim(); if (!s) continue; let m;
      if (s.startsWith('@ch ')) { const [k, n, t, p] = s.slice(4).split('|'); chapters.push({ k, n, t, p, at: ops.length }); put({ t: 'ch', k, n, title: t, p }); }
      else if (s.startsWith('@part ')) { const c = chapters.at(-1); c.part = ops[c.at].part = s.slice(6).split('|'); }
      else if (s === '@art end') continue;
      else if (s.startsWith('@art ')) put({ t: 'say', pen: true, art: 1, voice: 0, x: s.slice(s.indexOf('|') + 1) }); // a question, argued the way that he did it
      else if (s.startsWith('@foot ')) foot = s.slice(6);
      else if (s.startsWith('@if ')) ifs.push(put({ t: 'if', c: s.slice(4) }));
      else if (s === '@else') { const j = put({ t: 'jump' }); ops[ifs.pop()].no = ops.length; ifs.push(j); }
      else if (s === '@end') { const q = ops[ifs.pop()]; if (q.t === 'if') q.no = ops.length; else q.to = ops.length; }
      else if (s.startsWith('@')) { m = s.match(/^@(\S+)\s*(.*)$/); put({ t: 'cmd', c: m[1], a: m[2] }); }
      else if (/^:\w+$/.test(s)) labels[s.slice(1)] = ops.length;
      else if (s.startsWith('?')) {
        const q = { t: 'choice', slip: s.startsWith('?!'), opts: [] }; let p = s.replace(/^\?[!#]?\s*/, ''); if (s.startsWith('?#')) [q.ask, q.at, p] = p.split('|');
        if (p === '{solo}') { q.solo = 1; p = ''; }
        q.p = p; const at = put(q), jumps = []; let body = null, o = null; const close = () => { if (o) { o.to = ops.length; run(body); const j = put({ t: 'jump' }); if (q.slip) ops[j].to = at; else jumps.push(j); } };
        for (i++; lines[i].trim() !== '.' || /^\s/.test(lines[i]); i++) { const l = lines[i].replace(/^  /, ''); if (lines[i].startsWith('+')) { close(); if (q.slip) { const [x, y] = lines[i].slice(1).split('=>').map(z => z.trim()); o = { x, y, g: {} }; } else { m = lines[i].match(/^\+\s*(.*?)\s*(?:\{([^{}]*)\})?\s*$/); o = { x: m[1], g: tagsOf(m[2]) }; } q.opts.push(o); body = []; } else body.push(l); }
        close(); q.end = ops.length; jumps.forEach(j => ops[j].to = q.end);
      }
      else if ((m = s.match(/^(~~?|=)(\*?)\s*(.*)$/))) { const i = m[1] === '=' ? m[3].indexOf(' ¦ ') : -1; put({ t: 'say', voice: m[1] === '=' ? 0 : m[1].length, pen: m[1] === '=', rec: !!m[2], ...(i > 0 ? { lab: m[3].slice(0, i) } : {}), ...refOf(i > 0 ? m[3].slice(i + 3) : m[3]) }); }
      else if ((m = s.match(/^([a-z][a-z-]*)(\*?): (.*)$/))) put({ t: 'say', who: m[1], rec: !!m[2], ...refOf(m[3]) });
      else put({ t: 'say', x: s });
    }
  };
  run(L); ops.forEach((o, i) => o.i = i);
}
const SIG = ops.length + ':' + window.STORY.length, SIGS = [SIG];
const PENS = ops.filter(o => o.pen).length, QUIZ = ops.filter(o => o.ask);

// ---------- storage ----------
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('tho.' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('tho.' + k, JSON.stringify(v)); return true; } catch { return false; } } };
const conf = Object.assign({ speed: 3, size: 2, music: 60, fx: 70, auto: 3, feet: 1, who: 1 }, store.get('conf', {}));
if (store.get('sig', '') !== SIG) { store.set('sig', SIG); store.set('chapters', {}); store.set('seen', []); }
const found = new Set(store.get('notes', [])), seen = new Set(store.get('seen', []));

// ---------- state ----------
const fresh = () => ({ pc: 0, v: { W: 0, H: 0, B: 0, same: 0, same_n: 0 }, codex: [], gives: [], works: [], shelf: '', disp: {}, quiz: {}, at: '', sl: null, bg: '', mus: '', amb: '', cast: ['', ''], idle: 0, outfit: 'last', name: 'Thomas', ch: 'pro', white: 0 });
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
const FRAME = '<svg viewBox="0 0 44 44" aria-hidden="true"><rect x="8" y="9" width="28" height="26"/><rect x="12.5" y="13.5" width="19" height="17"/><path d="M13 28l5.5-7 4 4.5 3-3 5.5 6"/><circle cx="26.5" cy="18" r="1.7"/></svg>';
let dOn = null; const FOCUS = { heretics: [.42, .25], ariusbook: [.42, .5], bull: [.36, .3], triumph: [.49, .22], comet: [.5, .45], sheaves: [.5, .5], apotheosis: [.5, .2], castillo: [.5, .2], prodigal: [.44, .34] }; // beside a disputation the picture is narrow, and this is what has to be in it
const pic = $('pic'), body = document.body, [lay0, lay1] = $('bg').children; let top = lay0, fadeT = 0; const own = n => PICS[n] ? n : 'vision', art = n => 'pic/' + own(n) + '.webp', thumb = n => 'pic/t/' + own(n) + '.webp';
const ready = {}; const pre = src => ready[src] = ready[src] || new Promise(r => { const i = new Image(); i.onload = i.onerror = () => r(); i.src = src; });
// The picture fills the screen, and drifts along whatever doesn't fit. Where filling it would cut too much away, the picture melts into a blurred wash of itself.
function place(l, n) {
  const p = PICS[n], r = RATIO[n], W = pic.clientWidth, H = pic.clientHeight, V = H * (H > W ? .76 : .82), im = l.lastElementChild, wash = l.firstElementChild; let w = Math.max(W, H * r); const wide = r < 1.1 ? 1.35 : 2.4;
  if ((p.whole && W > H) || (w / r > H * 1.42 && !(p.fill && W > H))) w = Math.min(H * (p.z || 1.2) * r, Math.max(W, H * r)); else if (w > W * wide && H > W) w = W * wide; let h = w / r; if (w >= W && h >= H && w < W * 1.05 && h < H * 1.05) { w *= 1.06; h *= 1.06; }
  const at = i => [w > W ? (W - w) * p.px[i] / 100 : (W - w) / 2, h > H ? Math.max(H - h, Math.min(0, (V - h) * p.py[i] / 100)) : 0], a = at(0), b = at(1), d = Math.hypot(a[0] - b[0], a[1] - b[1]), tr = q => `translate3d(${q[0].toFixed(1)}px,${q[1].toFixed(1)}px,0)`;
  if (dOn && FOCUS[n]) { const [x, y] = FOCUS[n], f = [Math.min(0, Math.max(W - w, W / 2 - x * w)), Math.min(0, Math.max(H - h, H * .36 - y * h))]; if (w < W) f[0] = (W - w) / 2; a.splice(0, 2, ...f); b.splice(0, 2, ...f); }
  im.className = (w < W - 1 ? 'soft-x' : '') + (h < H - 1 ? ' soft-y' : ''); if (im.className) wash.src = thumb(n); wash.hidden = !im.className; im.style.width = w + 'px'; im.style.height = h + 'px'; im.drift?.cancel(); im.drift = null;
  if (calm.matches) im.style.transform = tr([a[0] * .6 + b[0] * .4, a[1] * .6 + b[1] * .4]); else im.drift = im.animate([{ transform: tr(a) + ' scale(1)' }, { transform: tr(b) + (d < 8 ? ' scale(1.05)' : ' scale(1)') }], { duration: Math.max(26, d / 9) * 1000, direction: 'alternate', iterations: Infinity, easing: 'ease-in-out', fill: 'both' });
}
async function setBg(n, quick) {
  n = own(n); S.bg = n; const g = gen; if (top.dataset.n) clearStage();  if (quick && top.dataset.n !== n) top.classList.remove('on'); await Promise.race([pre(art(n)), sleep(6000)]); if (g !== gen) return;
  const old = top, nx = old === lay0 ? lay1 : lay0; clearTimeout(fadeT); if (+$('veil').style.opacity) { old.style.transition = 'none'; old.classList.remove('on'); void old.offsetWidth; old.style.transition = ''; } // out of the dark: the last picture isn't there any more
  nx.style.transition = 'none'; nx.classList.remove('on'); nx.lastElementChild.src = art(n); nx.dataset.n = n; place(nx, n); void nx.offsetWidth; nx.style.transition = ''; nx.style.zIndex = 2; old.style.zIndex = 1; nx.classList.add('on'); top = nx; $('veil').style.opacity = 0; fadeT = setTimeout(() => old.classList.remove('on'), 950);
  const p = PICS[n]; $('lab').innerHTML = `<span><b>${esc(p.a)}</b>${p.y ? ', ' + esc(p.y) : ''}</span>` + FRAME; $('lab').setAttribute('aria-label', 'About this painting: ' + p.t); $('lab').title = 'About this painting';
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
// Whoever speaks comes into the frame at the side, Thomas on the left and the others on the right, and stays while the talk goes on. The faces themselves never move.
// paintings that already show these people
const SELF = { storm: ['theodora'], vhermit: ['theodora'], vmother: ['theodora'], vhabit: ['boy'], vseized: ['novice', 'rainald'], vsister: ['novice', 'marotta'], vprison: ['novice', 'rainald'], vbrand: ['novice'], vgirdle: ['novice'], temptation: ['novice'], girdle: ['novice'], vrope: ['novice'], valbert: ['novice', 'albert'], maubert: ['albert'], vparis: ['master'], vexpelled: ['master', 'bonaventure'], vbona: ['master', 'bonaventure'], vrabbis: ['master'], vbishop: ['master'], vbologna: ['master'], vking: ['master', 'louis'], table: ['master', 'louis'], crown: ['louis'], vleg: ['master'], candle: ['master'], sea: ['master'], averroes: ['master'], fontaine: ['master'],
  desk: ['master', 'last'], writing: ['master', 'last'], hymn: ['master', 'last'], castillo: ['master', 'last'], sermon: ['master', 'last'], vcross: ['last', 'master'], vision: ['last'], lastmass: ['last'], vdeath: ['last'], host: ['last'], council: ['bonaventure'], jeremiah: ['oldalbert'], oldwoman: ['oldlady'] };
const figOf = id => { const f = id === 'you' ? S.outfit : id; return SELF[S.bg]?.includes(f) ? '' : f; }, fig = k => 'fig/' + k + '.webp';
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
    if (!s) { s = o.who === 'you' ? 'l' : 'r'; if (s === 'r' && cast.r && k !== 'light' && (cast.l ? !HIM(cast.l.k) && cast.l.at < cast.r.at : !augAhead())) s = 'l'; wait = bring(s, k); }
    cast[s].at = ++turns;
  } else if (!o.who && !o.q && !o.pen && ++S.idle > 2) clearStage(700); // a longer stretch of narration gets the painting to itself
  for (const q of 'lr') cast[q]?.classList.toggle('on', q === s); $('stage').classList.toggle('quiet', !s); return wait;
}
// drifting snow, sparks, gold
let mk = '', ps = [], raf = 0; const cv = $('motes'), cx = cv.getContext('2d');
function motes(kind = '') {
  mk = calm.matches ? '' : kind; cancelAnimationFrame(raf); const w = cv.width = cv.clientWidth, h = cv.height = cv.clientHeight; cx.clearRect(0, 0, w, h); if (!mk) return;
  const n = { snow: 70, snowfew: 14, ember: 46, gold: 34, rain: 90, dust: 22, mist: 16, petal: 30 }[mk], r = Math.random; ps = Array.from({ length: n }, () => ({ x: r() * w, y: r() * h, s: r(), p: r() * 7 })); let last = 0;
  const step = t => { raf = requestAnimationFrame(step); if (t - last < 32) return; last = t; cx.clearRect(0, 0, w, h);
    for (const p of ps) { const q = t / 1000 + p.p;
      if (mk[0] === 's') { p.y += .5 + p.s; p.x += Math.sin(q) * .5; cx.fillStyle = 'rgba(255,255,255,.85)'; cx.beginPath(); cx.arc(p.x, p.y, 1.2 + p.s * 2, 0, 7); cx.fill(); }
      else if (mk === 'rain') { p.y += 17 + p.s * 8; p.x -= 4; cx.strokeStyle = 'rgba(225,235,250,.42)'; cx.lineWidth = 1.4; cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(p.x + 5, p.y - 24); cx.stroke(); }
      else if (mk === 'petal') { p.y += .6 + p.s * .8; p.x += Math.sin(q * 1.1) * 1.1; cx.save(); cx.translate(p.x, p.y); cx.rotate(q); cx.fillStyle = p.s > .5 ? 'rgba(255,250,240,.85)' : 'rgba(244,196,200,.8)'; cx.beginPath(); cx.ellipse(0, 0, 3 + p.s * 4, 2 + p.s * 2, 0, 0, 7); cx.fill(); cx.restore(); }
      else if (mk === 'ember') { p.y -= .7 + p.s * 1.3; p.x += Math.sin(q * 1.4) * .9; cx.fillStyle = `rgba(255,${150 + p.s * 80 | 0},70,${.35 + .5 * Math.abs(Math.sin(q * 3))})`; cx.beginPath(); cx.arc(p.x, p.y, 1 + p.s * 1.8, 0, 7); cx.fill(); }
      else { p.y -= .16 + p.s * .3; p.x += Math.sin(q * .6) * .3; cx.fillStyle = `rgba(${mk === 'gold' ? '255,214,110' : '235,238,250'},${(.12 + .6 * Math.abs(Math.sin(q * .8))) * (mk === 'gold' ? 1 : .5)})`; cx.beginPath(); cx.arc(p.x, p.y, 1 + p.s * 1.9, 0, 7); cx.fill(); }
      if (p.y > h + 26) { p.y = -10; p.x = r() * (w + 60); } if (p.y < -12) { p.y = h + 8; p.x = r() * w; } if (p.x < -20) p.x = w + 10; } };
  raf = requestAnimationFrame(step);
}
let rs = 0; addEventListener('resize', () => { clearTimeout(rs); rs = setTimeout(() => { if (!top.dataset.n) return; place(top, top.dataset.n); motes(MOTES[S.bg]); }, 80); });

// ---------- people and places ----------
const PEOPLE = window.PEOPLE, WHO = k => PEOPLE.who[k]; for (const [k, ch, m] of PEOPLE.marks) { const o = ops.find((o, i) => chOf[i] === ch && (o.t === 'say' ? o.x : o.t === 'choice' ? o.p : '')?.includes(m)); if (o) (o.h = o.h || []).push([m, k]); }
// ---------- words ----------
const WORD = {}, alts = []; window.WORDS.forEach(w => { WORD[w[0]] = w; w[2].split('|').forEach(p => alts.push([p.replace(/'/g, '’'), w[0]])); }); alts.sort((a, b) => b[0].length - a[0].length);
let findWords = null; try { findWords = new RegExp('(?<![\\wÀ-ÿ])(?:' + alts.map(a => '(' + a[0] + ')').join('|') + ')(?![\\wÀ-ÿ])', 'g'); } catch { /* an old browser: no underlines */ }
function gloss(t, inButton, hs) { // marks the words that have a meaning to show, and the names that have a note
  const cut = (!inButton && hs || []).filter(() => conf.who).map(([m, k]) => [t.indexOf(m), m, k]).filter(c => c[0] >= 0).sort((a, b) => a[0] - b[0]); if (!cut.length) return words(t, inButton);
  let h = '', at = 0; for (const [i, m, k] of cut) { if (i < at) continue; h += words(t.slice(at, i)) + `<dfn class="hi" role="button" tabindex="0" data-h="${k}">${esc(m)}</dfn>`; at = i + m.length; } return h + words(t.slice(at));
}
function words(t, inButton) { // marks the church words in a line of plain text
  if (!findWords) return esc(t); let h = '', at = 0; const done = {};
  for (const m of String(t).matchAll(findWords)) { const id = alts[m.findIndex((x, i) => i && x !== undefined) - 1][1]; if (done[id]) continue; done[id] = 1; h += esc(t.slice(at, m.index)) + `<dfn data-g="${id}"${inButton ? '' : ' tabindex="0"'}>${esc(m[0])}</dfn>`; at = m.index + m[0].length; }
  return h + esc(String(t).slice(at));
}
const tipEl = $('tip'); let tipFor = null, tipT = 0, touch = false;
const LC = { la: 'la', '': 'en' }, byWhom = o => o.by ? (o.by === 'Douay' ? 'Douay-Rheims' : o.by) : 'Translated for this game';
const tile = o => '&#8288;' + (o.en ? `<button class="pt" data-r="${o.i}" aria-label="The old words: ${esc(o.ref)}"></button>` : '<span class="pt"></span>'), foots = o => o.f && conf.feet ? `&#8288;<button class="fn" data-f="${o.f}" aria-label="Footnote ${FEET.indexOf(o.f) + 1}: ${esc(FOOT[o.f][1])}">${FEET.indexOf(o.f) + 1}</button>` : '';
const tipHTML = e => { if (e.dataset.r) { const o = LINE(+e.dataset.r); return `<b>${esc(o.ref)}</b>${o.la ? `<p class="la verse" lang="${LC[o.lang]}">${esc(o.la)}</p>` : ''}<p class="pu verse">${esc(o.en)}</p><small>${esc(byWhom(o))}</small>`; } if (e.dataset.h) return `<b>${esc(window.NOTES[e.dataset.h][0])}</b><i>${esc(WHO(e.dataset.h)[0])}</i><small>Click it to read the note, and where it comes from.</small>`; if (e.id === 'name') return `<b>${esc(NAMES[e.dataset.k] || S.name)}</b><p>Portrait: ${esc(FACES[e.dataset.k])}.</p>`; const w = WORD[e.dataset.g]; return `<b>${esc(w[1])}</b>${w[3] ? `<i>${esc(w[3])}</i>` : ''}<p>${esc(w[4])}</p>`; };
function tip(e) {
  clearTimeout(tipT); if (tipFor === e) return; tipFor = e; (dlg.open ? dlg : body).append(tipEl); tipEl.innerHTML = tipHTML(e); tipEl.classList.add('on'); e.setAttribute('aria-describedby', 'tip');
  const a = e.dataset.r && $('text').contains(e) ? { left: e.getBoundingClientRect().left, width: 12, top: $('text').getBoundingClientRect().top, bottom: innerHeight } : e.getClientRects()[0] || e.getBoundingClientRect(), w = tipEl.offsetWidth, h = tipEl.offsetHeight; tipEl.style.left = Math.max(10, Math.min(innerWidth - w - 10, a.left + a.width / 2 - w / 2)) + 'px'; tipEl.style.top = (a.top - h - 12 > 8 ? a.top - h - 12 : Math.min(innerHeight - h - 8, a.bottom + 12)) + 'px';
}
const untip = ms => { clearTimeout(tipT); tipT = setTimeout(() => { tipFor?.removeAttribute('aria-describedby'); tipFor = null; tipEl.classList.remove('on'); }, ms || 0); };
const termOf = t => t instanceof Element ? t.closest('[data-g],[data-r],dfn[data-h],#name[data-k]') : null;
document.addEventListener('pointerdown', e => { touch = e.pointerType !== 'mouse'; if (tipFor && !termOf(e.target) && !e.target.closest('#tip')) untip(); }, true);
document.addEventListener('pointerover', e => { if (e.pointerType !== 'mouse') return; const t = termOf(e.target); if (t) tip(t); else if (e.target.closest?.('#tip')) clearTimeout(tipT); });
document.addEventListener('pointerout', e => { if (e.pointerType === 'mouse' && (termOf(e.target) || e.target.closest?.('#tip'))) untip(160); });
document.addEventListener('focusin', e => { const t = termOf(e.target); if (t && t.matches(':focus-visible')) tip(t); }); document.addEventListener('focusout', e => { if (termOf(e.target)) untip(80); });
document.addEventListener('click', e => { const t = termOf(e.target); if (!t || t.dataset.h || t.closest('button:not(#name):not(.pt)')) return; if (touch || t.id === 'name' || t.dataset.r) { e.stopPropagation(); e.preventDefault(); if (tipFor === t && touch) untip(); else tip(t); } }, true);
document.addEventListener('scroll', () => tipFor && untip(), true);
document.addEventListener('click', e => { const f = e.target.closest?.('.fn,[data-foot]'); if (f) { e.stopPropagation(); e.preventDefault(); openFoot(f.dataset.f || f.dataset.foot); } }, true);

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
  const nm = $('name'), who = o.art ? 'Question' : o.lab ? o.lab : o.pen ? 'Reginald writes' : o.who ? nameOf(o.who) : '', k = o.who ? figOf(o.who) : '', changed = nm.textContent !== who, wait = cue(o); untip();
  nm.textContent = who; nm.hidden = !who; if (k && FACES[k]) nm.dataset.k = k; else delete nm.dataset.k; nm.tabIndex = nm.dataset.k ? 0 : -1; if (changed && who && !instant && !skip && !calm.matches) nm.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, delay: wait * .7, fill: 'backwards' });
  $('panel').classList.toggle('voice', o.voice === 1); $('panel').classList.toggle('whisper', o.voice === 2); $('panel').classList.toggle('pen', !!o.pen); $('panel').classList.toggle('quaestio', !!o.art); nm.classList.toggle('rub', !!(o.lab || o.art)); if (o.pen && !instant) sfx('quill', .4); $('panel').classList.remove('solo', 'empty'); $('live').textContent = (who ? who + ': ' : '') + o.x; if (o.h) { o.h.forEach(([, k]) => found.add(k)); store.set('notes', [...found]); }
  pages = o.q ? [o.x] : o.art ? [o.x] : screens(o.x); type(o, instant, wait);
}
function type(o, instant, wait = 0) { // puts up the next screen of the line
  const el = $('text'), x = pages.shift(), p = { ...o, x }; $('next').classList.remove('on'); clearInterval(timer);
  const mark = o.q || pages.length ? '' : (o.rec ? tile(o) : '') + foots(o); const rate = [0, 14, 22, 36, 70, 0][conf.speed]; redraw = () => { el.innerHTML = gloss(x, 0, o.h) + (o.q || pages.length ? '' : (o.rec ? tile(o) : '') + foots(o)); }; const all = () => { clearInterval(timer); el.innerHTML = gloss(x, 0, o.h) + mark; typed = null; $('next').classList.toggle('on', !o.q); autoNext(p); }; more = () => type(o);
  if (instant || skip || !rate || calm.matches) return all();
  let n = 0; const chars = [...x]; typed = all; const t0 = performance.now() + wait; el.innerHTML = '<span></span><span class="un"></span>'; const [a, b] = el.children;
  const put = () => { a.textContent = chars.slice(0, n).join(''); b.textContent = chars.slice(n).join(''); }; put();
  timer = setInterval(() => { n = Math.max(0, Math.floor((performance.now() - t0) / 1000 * rate * 1.35)); if (n >= chars.length) all(); else put(); }, 33);
}
let more = null, redraw = null;
let autoT = 0; const autoNext = o => { clearTimeout(autoT); if (o.q) return; if (skip) autoT = setTimeout(next, 40); else if (auto) autoT = setTimeout(next, 900 + o.x.length * [0, 72, 58, 46, 36, 26][conf.auto]); };

const leader = () => { const { W, H, B } = S.v; return B >= W && B >= H ? 'B' : H >= W ? 'H' : 'W'; };
const test = c => { let m; if (c[0] === '!') return !test(c.slice(1)); if ((m = c.match(/^top=([WHB])$/))) return leader() === m[1]; if ((m = c.match(/^(\w+)>=(\d+)$/))) return (+S.v[m[1]] || 0) >= +m[2]; const [k, v] = c.split('='); return v === undefined ? !!S.v[k] : String(S.v[k]) === v; };
const allowed = o => !o.g.if || test(o.g.if);
const apply = (o, p) => { // what a choice does to the state
  if (o.ask) { S.quiz[o.ask] = o.opts.indexOf(p); return; }
  const g = p.g; for (const k of 'WHB') if (g[k]) S.v[k]++; Object.assign(S.v, g.set || {}); (g.inc || []).forEach(k => S.v[k] = (+S.v[k] || 0) + 1);
  if (o.opts.some(q => q.g.rec) && !o.opts.every(q => q.g.rec)) { S.v.same_n++; if (g.rec) S.v.same++; }
};
const give = a => S.gives.includes(a) ? 0 : S.gives.push(a), work = a => S.works.includes(a) ? 0 : S.works.push(a);
// plays through the story without showing it, doing what the old books say that he did, so that a reader can start anywhere
function simulate(at) {
  const was = S; S = fresh(); let pc = 0;
  for (let n = 0; pc !== at && n < 1e5; n++) {
    const o = ops[pc]; if (!o) break; let to = pc + 1;
    if (o.pen) { if (!S.codex.includes(pc)) S.codex.push(pc); } else if (o.t === 'jump') to = o.to; else if (o.t === 'if') to = test(o.c) ? to : o.no; else if (o.t === 'ch') S.ch = o.k;
    else if (o.t === 'choice') { if (o.slip) to = o.end; else { const l = o.opts.filter(allowed), p = l.find(p => p.g.rec || p.g.ok) || l[0]; if (o.ask) S.quiz[o.ask] = -1; else apply(o, p); to = p.to; } }
    else if (o.c === 'goto') to = labels[o.a]; else if (o.c === 'thomas') S.outfit = o.a; else if (o.c === 'at') S.at = o.a; else if (o.c === 'give') give(o.a); else if (o.c === 'work') work(o.a); else if (o.c === 'shelf') S.shelf = o.a; else if (o.c === 'disp') S.disp[o.a] = { done: 1, sim: 1 };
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
  if (o.t === 'say') { if (skip && !seen.has(at) && !skipAll) setSkip(false); mark(); S.pc = at + 1; if (o.pen && !S.codex.includes(at)) S.codex.push(at); show(o); log.push({ w: o.art ? 'Question' : o.lab ? o.lab : o.pen ? 'Reginald writes' : o.who ? nameOf(o.who) : '', x: o.x, v: o.voice, r: o.rec ? at : -1, f: o.f, h: o.h }); if (log.length > 400) log.shift(); return true; }
  if (o.t === 'choice') { if (o.slip && S.sl?.i === at && S.sl.n >= o.opts.length) { S.sl = null; S.pc = o.end; return false; } setSkip(false); mark(); ask(o); return true; }
  if (o.t === 'jump') { S.pc = o.to; return false; }
  if (o.t === 'if') { S.pc = test(o.c) ? at + 1 : o.no; return false; }
  if (o.c === 'disp') { if (S.disp[o.a]?.sim) delete S.disp[o.a]; mark(); S.pc = at; hush(); clearStage(); openDisp(o.a); return true; }
  S.pc = at + 1;
  if (o.t === 'ch') { await chapter(o, g); return false; }
  const a = o.a;
  switch (o.c) {
    case 'bg': await setBg(a); break;
    case 'mus': music(a); break;
    case 'amb': ambient(a); break;
    case 'sfx': sfx(a); break;
    case 'thomas': S.outfit = a; break;
    case 'at': S.at = a; register(); break;
    case 'give': if (give(a) && !skip) gave(a); break;
    case 'work': if (work(a) && !skip) wrote(a); break;
    case 'shelf': S.shelf = a; if (!skip) over(a === 'straw' ? 'The shelf<b>They all look like straw</b>' : 'The shelf<b>They’ve caught the light</b>', () => openBook('shelf')); break;
    case 'hide': for (const s of 'lr') if (cast[s] && a.split(/\s+/).some(x => x === 'all' || figOf(x) === cast[s].k)) leave(s); break;
    case 'note': note(a); break;
    case 'goto': S.pc = labels[a]; break;
    case 'pause': hush(); await sleep(+a); break;
    case 'fx': await effect(a); break;
    case 'fin': finish(); return true;
  }
  return false;
}
const hush = () => { untip(); pages = []; $('panel').classList.remove('voice', 'whisper', 'pen', 'solo', 'quaestio'); $('panel').classList.add('empty'); $('text').textContent = ''; $('name').textContent = ''; $('name').hidden = true; $('name').classList.remove('rub'); delete $('name').dataset.k; $('next').classList.remove('on'); };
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
  S.ch = o.k; clearStage(); register(); cs = copy(S); const st = store.get('chapters', {}); st[o.k] = cs; store.set('chapters', st); setSkip(false);
  realm(o.k); $('c-n').textContent = o.n; $('c-n').hidden = !o.n; $('c-part').hidden = !o.part; $('c-part').textContent = o.part ? `Part ${{ I: 'One', II: 'Two', III: 'Three' }[o.part[0]]}. ${o.part[1]}` : ''; $('c-t').textContent = o.title; $('c-p').textContent = o.p; $('live').textContent = `${o.title}. ${o.p}`;
  log.push({ ch: o.title + ', ' + o.p }); const c = $('card'); c.classList.add('on'); sfx('page', .9); preload(o); $('veil').style.opacity = 0; await new Promise(r => { cardGo = r; setTimeout(r, 4200); }); cardGo = null; if (g !== gen) return; c.classList.remove('on');
}
let cardGo = null; $('card').onclick = () => cardGo && cardGo();
async function preload(ch) { // the chapter's pictures and people, then its music, a few at a time
  const i = chapters.findIndex(c => c.k === ch.k), end = chapters[i + 1]?.at ?? ops.length, q = new Set(), m = new Set(), g = gen, fit = S.outfit;
  for (let j = chapters[i].at; j < end; j++) { const o = ops[j]; if (o.c === 'bg') q.add(art(o.a)); else if (o.c === 'disp') DISP[o.a].bouts.forEach(b => q.add(art(b.pic))); else if (o.c === 'thomas') S.outfit = o.a; else if (o.c === 'mus' && o.a !== 'off') m.add(o.a); else if (o.who && FIGS[figOf(o.who)]) q.add(fig(figOf(o.who))); } S.outfit = fit;
  const l = [...q]; await Promise.all([0, 1, 2, 3].map(async () => { while (l.length && g === gen) await pre(l.shift()); }));
  if (ctx && conf.music) for (const n of m) { if (g !== gen) return; await fetch('music/' + n + '.mp3').then(r => r.blob()).catch(() => 0); }
}

const mix = s => { let h = 9; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 387420489); return (h ^ h >>> 9) >>> 0; };
function ask(o) {
  const box = $('choices'); waiting = o; box.innerHTML = ''; clearTimeout(autoT);
  if (o.solo) { hush(); clearStage(700); $('panel').classList.remove('empty'); $('panel').classList.add('solo'); const b = document.createElement('button'); b.textContent = o.opts[0].x.replace(/^"|"$/g, ''); $('live').textContent = b.textContent; b.onclick = e => { e.stopPropagation(); choose(o, o.opts[0]); }; $('text').append(b); return; }
  body.classList.add('asking'); if (cast.l && HIM(cast.l.k) && o.who !== 'you') leave('l');
  if (o.slip) return slipping(o, box);
  show({ x: o.p, q: 1, h: o.h }, true);
  box.classList.toggle('guess', !!o.ask); if (o.ask) { const t = document.createElement('p'); t.textContent = 'What really happened?'; box.append(t); }
  const list = o.opts.filter(allowed); if (o.ask) list.sort((a, b) => mix(o.ask + a.x) - mix(o.ask + b.x)); // so that the right answer isn't always in the same place
  list.forEach(p => { const b = document.createElement('button'); b.innerHTML = gloss(p.x, 1); b.onclick = e => { e.stopPropagation(); choose(o, p); }; box.append(b); });
  box.classList.toggle('many', box.children.length > 5); box.classList.toggle('aside', !!cast.r && !cast.l); box.classList.toggle('aside-r', !!cast.l && !cast.r); box.classList.toggle('mid', !!cast.l && !!cast.r); requestAnimationFrame(lift); box.hidden = false; // the answers keep clear of the face of whoever is asking
}
// a choice that won't be made: the words change under your hand
function slipping(o, box) {
  if (S.sl?.i !== o.i) S.sl = { i: o.i, n: 0 }; const n = S.sl.n, p = o.opts[n]; show({ x: o.p, q: 1, h: o.h }, true);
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
  if (o.ask && p.g.ok) sfx('bell', .16); if (o.solo) sfx('bell', .25); S.pc = p.to; next();
}
// the colours of the page: black and white, then red, then red and blue, and then gold
const REALM = {}; chapters.forEach((c, i) => REALM[c.k] = c.n ? i < 7 ? 'one' : i < 13 ? 'two' : 'three' : 'none');
const realm = k => body.dataset.realm = REALM[k] || 'none';
// where he is: the south of Italy, or the middle of Europe
const coast = (m, cls) => `<path class="land" d="${m.land}"/><path class="riv" d="${m.river}"/>${m.lake ? `<circle class="lake" cx="${m.lake[0]}" cy="${m.lake[1]}" r="1.5"/>` : ''}`;
const pin = (x, y, s = 1) => `<g class="pin" transform="translate(${x} ${y}) scale(${s})"><circle r="6.4"/><circle r="2.7"/></g>`;
function drawing(at) { const p = window.PLACES[at]; if (!p) return ''; const m = window.MAPS[p[0]]; return `<svg viewBox="0 0 100 ${m.h}" aria-hidden="true">${coast(m)}${p[1] == null ? '' : pin(p[1], p[2], 1.05)}</svg>`; }
function register() { const r = $('reg'), p = window.PLACES[S.at]; r.hidden = !p; if (p) { r.className = 'at-' + p[0]; r.innerHTML = drawing(S.at) + `<span><b>${esc(p[3])}</b>${esc(p[4])}</span>`; } }

let slipT = 0; const slipOf = (h, go, ms) => { const s = $('slip'); s.innerHTML = h; s.onclick = e => { e.stopPropagation(); go(); }; s.classList.add('on'); clearTimeout(slipT); slipT = setTimeout(() => s.classList.remove('on'), ms); };
function note(k) { const n = window.NOTES[k]; if (!n) return; const isNew = !found.has(k); found.add(k); store.set('notes', [...found]); if (skip || !isNew || Date.now() < askT) return; slipOf('In the notes<b>' + esc(n[0]) + '</b>', () => openNotes(k), 6500); }
let askT = 0; const over = (h, go) => { askT = Date.now() + 5000; slipOf(h, go, 7500); };
function gave(k) { const g = window.GIVES[k]; over('Given up<b>' + esc(g[0]) + '</b>', openBook); }
function wrote(k) { over('On the shelf<b>' + esc(window.WORKS[k][0]) + '</b>', () => openBook('shelf')); }

// ---------- saves ----------
const blurb = () => { const o = ops[S.pc - 1] || ops[S.pc]; return (o && (o.x || o.p) || '').slice(0, 90); };
const pack = () => ({ s: JSON.parse(back.at(-1) || JSON.stringify(S)), cs, sig: SIG, t: Date.now(), b: blurb() });
let asT = 0; const autosave = () => { clearTimeout(asT); asT = setTimeout(() => playing && store.set('auto', pack()), 250); };
function restore(d) { // d: a packed save
  let s = d && d.s; if (!s) return; if (!SIGS.includes(d.sig)) { const c = chapters.find(c => c.k === s.ch) || chapters[0]; s = simulate(c.at); d = { cs: s }; }
  enter(s, d.cs);
}
async function enter(s, c) {
  gen++; shutDisp(); S = Object.assign(fresh(), copy(s)); cs = c || cs; back = []; busy = false; typed = null; waiting = null; playing = true; setSkip(false); clearInterval(timer); clearTimeout(autoT); $('choices').hidden = true; body.classList.remove('asking'); $('title').hidden = true; $('sharing').hidden = true; if ($('dlg').open) $('dlg').close();
  $('card').classList.remove('on'); $('veil').style.opacity = 0; $('white').style.opacity = whites[S.white]; $('slip').classList.remove('on'); realm(S.ch); hush(); setCast(S.cast); audio(); music(S.mus || 'off'); ambient(S.amb || 'off'); register(); const were = S.cast; if (S.bg) setBg(S.bg, 1); setCast(were); next();
}
function rewind() { if (back.length < 2 || dOn) return; clearTimeout(autoT); setAuto(false); setSkip(false); back.pop(); const s = back.pop(), keep = back; log.pop(); gen++; busy = false; const old = S.bg; S = JSON.parse(s); typed = null; pages = []; waiting = null; clearInterval(timer); $('choices').hidden = true; body.classList.remove('asking'); $('white').style.opacity = whites[S.white]; $('veil').style.opacity = 0; register(); music(S.mus || 'off'); ambient(S.amb || 'off'); const were = S.cast; if (S.bg !== old) setBg(S.bg, 1); setCast(were); back = keep; next(); }
function startChapter(k) { const c = chapters.find(c => c.k === k), st = store.get('chapters', {})[k], s = st ? Object.assign(fresh(), copy(st)) : simulate(c.at); s.pc = c.at; s.white = 0; log = []; enter(s, s); }

// ---------- overlays ----------
function sheet(h, html) { untip(); setAuto(false); setSkip(false); $('d-h').textContent = h; $('d-b').innerHTML = html; if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; return $('d-b'); }
$('d-x').onclick = () => dlg.close(); dlg.addEventListener('close', () => { if (S.done && playing) toTitle(); });
const chT = k => chapters.find(c => c.k === k)?.t || '';
const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
// where a note comes from
const link = (u, x) => u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${x}</a>` : x;
const CETITLE = u => PEOPLE.src.ce[2] + encodeURIComponent(u.replace(/ /g, '_')).replace(/%2C/g, ',');
function refs(k) {
  const l = window.NOTES[k][3] || [], by = new Map(); l.forEach(r => { const i = r.indexOf(':'), s = i < 0 ? r : r.slice(0, i); if (!by.has(s)) by.set(s, []); if (i > 0) by.get(s).push(r.slice(i + 1)); }); if (!by.size) return '';
  const out = [...by].map(([s, n]) => { const [w, t, u] = PEOPLE.src[s]; return s === 'ce' ? '<i>Catholic Encyclopedia</i>' + (n.length ? ', ' : '') + n.map(x => link(CETITLE(x), `“${esc(x)}”`)).join(' and ') : (w ? esc(w) + ', ' : '') + link(u, `<i>${esc(t)}</i>`) + (n.length ? ' ' + n.map(esc).join(' and ') : ''); });
  return `<p class="from refs">${out.length > 1 ? 'Sources' : 'Source'}: ${out.map(x => x + '.').join(' ')}</p>`;
}
function openWho(k) {
  const n = window.NOTES[k], w = WHO(k); found.add(k); store.set('notes', [...found]);
  sheet(n[0], `<p class="ref">${esc(w[0])}</p><p>${gloss(n[2])}</p>${refs(k)}${w[2].length ? `<h3>See also</h3><ul class="feet folk">${w[2].map(folk).join('')}</ul>` : ''}<div class="acts"><button class="btn main" id="w-go">Back</button><button class="btn" id="w-all">People and places</button><button class="btn" id="w-notes">All the notes</button></div>`);
  $('w-go').onclick = () => dlg.close(); $('w-all').onclick = () => openPeople(); $('w-notes').onclick = () => openNotes();
}
const folk = k => `<li><button ${WHO(k) ? `data-h="${k}"` : `data-n="${k}"`}><b>${esc(window.NOTES[k][0])}</b><small>${esc(WHO(k)?.[0] || '')}</small></button></li>`;
function openPeople() {
  const ids = Object.keys(PEOPLE.who), parts = [['dates', 'What happened when'], ...PEOPLE.groups.map((g, i) => ['g' + i, g])];
  const b = sheet('People and places', `<p>Who everybody was, and what became of them. Each note says where it comes from. In the story the names are underlined once, and you can click them.</p><nav class="acts jump" aria-label="Parts of this page">${parts.map(([k, t]) => `<button class="btn" data-j="${k}">${esc(t)}</button>`).join('')}</nav><h3 id="cr-dates" tabindex="-1">What happened when</h3><ol class="dates">${PEOPLE.dates.map(([y, x, k]) => `<li><b>${y}</b>${k ? `<button class="link" data-n="${k}">${esc(x)}</button>` : `<span>${esc(x)}</span>`}</li>`).join('')}</ol>`
    + PEOPLE.groups.map((g, i) => `<h3 id="cr-g${i}" tabindex="-1">${esc(g)}</h3><ul class="feet folk">${ids.filter(k => PEOPLE.who[k][1] === i).sort((a, b) => order(a) - order(b)).map(folk).join('')}</ul>`).join(''));
  const go = k => { const h = $('cr-' + k); h.scrollIntoView(); h.focus({ preventScroll: true }); }; b.querySelectorAll('[data-j]').forEach(e => e.onclick = () => go(e.dataset.j));
}
const order = k => chapters.findIndex(c => c.k === window.NOTES[k][1]);
document.addEventListener('click', e => { const f = e.target.closest?.('[data-n]'); if (f) openNotes(f.dataset.n); });
function openNotes(k) {
  const by = {}; Object.entries(window.NOTES).forEach(([id, n]) => (by[n[1]] = by[n[1]] || []).push([id, n])); const total = Object.keys(window.NOTES).length;
  sheet('Notes', `<p>What is documented, what people argue about, and what this game made up. You have found ${found.size} of ${total}. <button class="link" id="r-who">See the people and places</button></p>${found.size < total ? '<div class="acts" style="margin:14px 0 0"><button class="btn" id="r-all">Show every note now</button></div>' : ''}` + chapters.filter(c => by[c.k]).map(c => { const f = by[c.k].filter(([id]) => found.has(id)); return `<h3>${esc((c.n ? c.n + '. ' : '') + c.t)}</h3>` + (f.length ? f.map(([id, n]) => `<details id="n-${id}" ${id === k ? 'open' : ''}><summary>${esc(n[0])}</summary><p>${gloss(n[2])}</p>${refs(id)}</details>`).join('') : '') + (f.length < by[c.k].length ? `<p>${by[c.k].length - f.length} still to find here.</p>` : ''); }).join(''));
  $('r-who').onclick = () => openPeople(); if ($('r-all')) $('r-all').onclick = () => { Object.keys(window.NOTES).forEach(i => found.add(i)); store.set('notes', [...found]); openNotes(); };
  if (k) $('n-' + k)?.scrollIntoView({ block: 'center' });
}
// what Reginald wrote, as far as it has got
const line = o => o.art ? `<h4>${esc(o.x)}</h4>` : `<p${o.lab ? ' class="lab"' : ''}>${o.lab ? `<b>${esc(o.lab)}.</b> ` : ''}${esc(o.x)}${o.rec ? tile(o) : ''}</p>`;
const codex = () => chapters.map(c => { const l = S.codex.filter(i => chOf[i] === c.k).sort((a, b) => a - b); return l.length ? `<section><h3>${c.n ? `<span>${esc(c.n)}</span>` : ''}${esc(c.t)}</h3>${l.map(i => line(ops[i])).join('')}</section>` : ''; }).join('');
// what he gave up, and what he wrote
const gifts = () => { const l = Object.keys(window.GIVES).filter(k => S.gives.includes(k)); return l.length ? `<ol class="gifts">${l.map(k => `<li><b>${esc(window.GIVES[k][0])}</b><span>${esc(window.GIVES[k][1])}</span></li>`).join('')}</ol>` : '<p>Nothing yet. He’s still got hold of all of it.</p>'; };
const FAT = { sentences: 44, veritate: 34, gentiles: 36, catena: 46, summa1: 40, summa2: 62, summa3: 24, aristotlew: 54, ioannem: 32, job: 24, impugnantes: 20, isaiahw: 22, sermons: 20, supplement: 26 };
const shelf = () => { const l = Object.keys(window.WORKS).filter(k => S.works.includes(k)); return l.length ? `<div class="shelf ${S.shelf}" aria-hidden="true">${l.map((k, i) => `<i class="s${i % 4}" style="width:${FAT[k] || 13}px;height:${86 + mix(k) % 34}px"></i>`).join('')}</div><ol class="gifts">${l.map(k => `<li><b>${esc(window.WORKS[k][0])}</b><span>${esc(window.WORKS[k][1])}</span></li>`).join('')}</ol>` : ''; };
function openBook(at) {
  const n = S.codex.length, r = S.codex.filter(i => ops[i].rec).length, s = shelf();
  sheet('Reginald’s book', `<h3 style="margin-top:0">What you’ve given up</h3>${gifts()}${s ? `<h3 id="bk-shelf">What you’ve written</h3>${S.shelf === 'straw' ? '<p>It looks like straw.</p>' : ''}${s}` : ''}${disputes() ? `<h3>What you’ve argued</h3><ol class="gifts">${disputes()}</ol>` : ''}<h3>What Reginald wrote down</h3>` + (n ? `<p>${plural(n, 'line')} so far. ${r ? `The ${r} with ${r === 1 ? 'a gold mark is' : 'gold marks are'} from the old books, and the rest came out of your choices, or out of his own head.` : 'They came out of your choices, or out of his own head.'}</p><div class="codex">${codex()}</div>` : '<p>Nothing yet.</p>'));
  if (at === 'shelf') $('bk-shelf')?.scrollIntoView();
}
const runs = l => l.reduce((a, o) => { const z = a.at(-1); if (z && z[0].key === o.key) z[1].includes(o.x) || z[1].push(o.x); else a.push([o, [o.x]]); return a; }, []);
function openOld(at) {
  const by = {}; const all = ops.concat(extra).filter(o => o.en); all.forEach(o => { const k = o.ch || chOf[o.i]; (by[k] = by[k] || []).push(o); }); const l = chapters.filter(c => by[c.k]);
  const b = sheet('The old words', `<p>All ${all.length} of the lines in the story that come out of the old books. ${all.filter(o => o.la).length} of them have the Latin. The rest are from books that I could only get in English. If you cover the English, you can try each one yourself, and touch it to see.</p><div class="acts" style="margin:14px 0 0"><button class="btn main" id="l-hide" aria-pressed="false">Cover the English</button>${l.map(c => `<button class="btn" data-j="${c.k}">${esc(c.n || (c.k === 'pro' ? 'Prologue' : 'Epilogue'))}</button>`).join('')}</div><div class="latin">` + l.map(c => `<h3 id="l-${c.k}">${esc((c.n ? c.n + '. ' : '') + c.t)}</h3>` + runs(by[c.k]).map(([o, x]) => `<article${o.la ? '' : ' class="one"'}>${o.la ? `<p class="la verse" lang="${LC[o.lang]}">${esc(o.la)}</p>` : ''}<div class="eng" tabindex="0"><p>${x.map(esc).join('<br>')}</p><p class="pu verse">${esc(o.en)}</p></div><small>${esc(o.ref)}${o.la ? '. ' + 'Latin' : ''}. ${esc(o.by ? 'English: ' + byWhom(o) : byWhom(o))}</small></article>`).join('')).join('') + `</div><h3>Where it comes from</h3><p>The larger English is what the story says, and it’s often shortened. The smaller English is a whole translation. Where there’s a name under it, it is an old one that is out of copyright, and the rest were made for this game. All the books are in the credits. <button class="link" id="l-cred">See the credits</button></p>`);
  $('l-cred').onclick = () => openCredits('old'); $('l-hide').onclick = e => { const on = b.querySelector('.latin').classList.toggle('cover'); b.querySelectorAll('.eng.seen').forEach(x => x.classList.remove('seen')); e.target.textContent = on ? 'Show the English' : 'Cover the English'; e.target.setAttribute('aria-pressed', on); };
  b.querySelectorAll('[data-j]').forEach(e => e.onclick = () => $('l-' + e.dataset.j).scrollIntoView({ block: 'start' })); const show = e => { const x = e.target.closest('.eng'); if (x && (e.type === 'click' || e.key === 'Enter')) x.classList.add('seen'); }; b.querySelector('.latin').onclick = show; b.querySelector('.latin').onkeydown = show;
  if (at) $('l-' + at)?.scrollIntoView({ block: 'start' });
}
function openMap() {
  const here = playing && window.PLACES[S.at], M = window.MAPS, num = k => chapters.find(c => c.k === k)?.n || '';
  const chart = (k, t) => `<figure class="chart m-${k}"><svg viewBox="0 0 100 ${M[k].h}" role="img" aria-label="${t}">${coast(M[k])}${M[k].hill || ''}${here && here[0] === k ? pin(here[1], here[2], .5) : ''}${M[k].names.map(([n, x, y, s, d = 0]) => `<circle class="dot" cx="${x}" cy="${y}" r=".8"/><text x="${x + s * 1.9}" y="${y + 1.15 + d}"${s < 0 ? ' text-anchor="end"' : ''}>${esc(n)}</text>`).join('')}</svg><figcaption>${t}</figcaption></figure>`;
  sheet('The map', `<p>${here ? 'You are where the gold ring is. ' : ''}He walked nearly everywhere, because friars weren’t supposed to ride. He went over the Alps four times, twice each way.</p><div class="charts">${chart('k', 'The south of Italy')}${chart('e', 'Over the mountains')}</div><div class="where">${window.WHAT.map(([t, on, l]) => `<section${here && on.includes(S.at) ? ' class="here"' : ''}><h3>${esc(t)}</h3><ul>${l.map(([n, x, c]) => `<li><b>${esc(n)}</b>${esc(x)}<small>Chapter ${num(c)}</small></li>`).join('')}</ul></section>`).join('')}</div><p class="dim">The coasts and the rivers are as they are now. The marshes round Terracina were drained in the 1930s.</p>`);
}
function openLog() { const b = sheet('History', '<div class="log">' + (log.length ? log.map(l => l.ch ? `<p class="ch">${esc(l.ch)}</p>` : l.c ? `<p class="ch">You chose: ${esc(l.c)}${l.y ? ` It came out as: ${esc(l.y)}` : ''}</p>` : `<p class="${l.v ? 'vx' : ''}">${l.w ? `<b>${esc(l.w)}</b>` : ''}${gloss(l.x, 0, l.h)}${l.r >= 0 ? tile(LINE(l.r)) : ''}${foots(l)}</p>`).join('') : '<p>Nothing yet.</p>') + '</div>'); dlg.scrollTop = dlg.scrollHeight; }
const COVER = { pro: 'marsh', c1: 'storm', c2: 'cassino', c3: 'naples', c4: 'vseized', c5: 'temptation', c6: 'vrope', c7: 'bull', c8: 'lecture', c9: 'desk', c10: 'vbologna', c11: 'hymn', c12: 'rome', c13: 'table', c14: 'averroes', c15: 'morning', c16: 'oldwoman', c17: 'vision', c18: 'lastmass', c19: 'herring', c20: 'vdeath', epi: 'stacks' };
function openChapters() { const st = store.get('chapters', {}); const cell = c => `<button class="cell" data-k="${c.k}"><img alt="" loading="lazy" src="${thumb(COVER[c.k])}"><span><b>${esc((c.n ? c.n + '. ' : '') + c.t)}</b>${esc(c.p)}${st[c.k] ? '<br>Played' : ''}</span></button>`, parts = []; chapters.forEach(c => { if (c.part) parts.push([c.part, []]); else if (!parts.length || c.k === 'epi') parts.push([null, []]); parts.at(-1)[1].push(c); });
  const b = sheet('Chapters', `<p>Start anywhere. If you haven’t played up to a chapter yet, the game assumes that you did, and did what the old books say he did. The three parts are called after the three parts of an answer, in any of his books.</p>` + parts.map(([p, l]) => (p ? `<h3>Part ${{ I: 'One', II: 'Two', III: 'Three' }[p[0]]}. ${esc(p[1])}</h3>` : l[0].k === 'epi' ? '<h3>Afterwards</h3>' : '') + `<div class="grid">${l.map(cell).join('')}</div>`).join('')); b.querySelectorAll('[data-k]').forEach(e => e.onclick = () => startChapter(e.dataset.k)); }
function openSaves(can) {
  const sv = store.get('slots', []); const when = t => new Date(t).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
  const cell = (d, i) => `<div class="cell">${d ? `<img alt="" src="${thumb(PICS[d.s.bg] ? d.s.bg : COVER[d.s.ch])}">` : ''}<span><b>${i < 0 ? 'Where you left off' : 'Slot ' + (i + 1)}</b>${d ? esc(chT(d.s.ch)) + '<br>' + esc(when(d.t)) + '<br><i>' + esc(d.b) + '…</i>' : 'Empty'}</span><div class="row">${i >= 0 && can ? `<button data-s="${i}">${d ? 'Save over this' : 'Save here'}</button>` : ''}${d ? `<button data-l="${i}">Load</button>` : ''}</div></div>`;
  const a = store.get('auto', null); const b = sheet(can ? 'Save or load' : 'Saved games', `<p>The game keeps your place by itself, in this browser. Slots are for keeping more than one.</p><div class="grid">${a ? cell(a, -1) : ''}${[0, 1, 2, 3, 4, 5].map(i => cell(sv[i], i)).join('')}</div>`);
  b.querySelectorAll('[data-s]').forEach(e => e.onclick = () => { sv[+e.dataset.s] = pack(); if (store.set('slots', Array.from({ length: 6 }, (_, i) => sv[i] || null))) openSaves(can); else e.textContent = 'This browser would not save it'; });
  b.querySelectorAll('[data-l]').forEach(e => e.onclick = () => { const i = +e.dataset.l; log = []; restore(i < 0 ? a : sv[i]); });
}
const seenAt = {}; { let k = ''; ops.forEach(o => { if (o.t === 'ch') k = o.k; else if (o.c === 'bg' && !(o.a in seenAt)) seenAt[o.a] = k; else if (o.c === 'disp') window.DISP[o.a].bouts.forEach(b => { if (!(b.pic in seenAt)) seenAt[b.pic] = k; }); }); }
// quotations are marked >like this< in the texts, and a quotation that runs to the end isn't closed
const quoted = x => esc(x).replace(/&#62;((?:(?!&#60;).)+)(?:&#60;|$)/gs, (m, q) => '<q>' + q.replace(/“/g, '‘').replace(/”/g, '’') + '</q>');
const cite = (k, page) => { if (!k) return ''; const [w, t, y, u] = window.SRC[k]; return `<small>${esc(w)}, <a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>${y ? ' (' + esc(y) + ')' : ''}${page ? ', ' + esc(page) : ''}</small>`; };
const says = (l, about) => l.map(([a, k, x, ...more]) => `<blockquote>${about ? `<i>${{ P: 'About this painting', A: 'About the painter', S: 'About the scene' }[a]}</i>` : ''}${k ? `<b>${esc(window.SRC[k][0])}</b>` : ''}<p>${quoted(x)}</p>${cite(k, about ? '' : a)}${more.map(m => cite(m)).join('')}</blockquote>`).join('');
function openPic(n) {
  const p = PICS[n = own(n)], c = window.COMMENT[n]; sheet(p.t, `<figure class="plate"><img alt="${esc(p.t)}" src="${art(n)}" width="${Math.round(1000 * RATIO[n])}" height="1000"><figcaption><b>${esc(p.a)}</b><span>${esc(p.y)}</span>${p.w ? `<p>${esc(p.w)}.</p>` : ''}${p.n ? `<p>${esc(p.n)}</p>` : ''}<p class="from">${from(window.CREDITS.pics[n])}</p></figcaption></figure>${c ? `<h3>Commentary</h3><div class="says">${says(c, 1)}</div>` : ''}<div class="acts"><button class="btn main" id="p-go">Back</button><button class="btn" id="p-all">All the pictures</button></div>`);
  $('p-go').onclick = () => dlg.close(); $('p-all').onclick = openPics;
}
// where the picture file came from, and whom to name for it
const away = (u, x) => `<a href="${esc(u)}" target="_blank" rel="noopener">${x}</a>`;
const lics = (l, by) => (by ? `. Photograph by ${esc(by)}` : '') + (l ? `, ${away(window.CREDITS.lic[l], l)}` : '');
const from = ([u, l, by]) => `From ${away(u, 'Wikimedia Commons')}${lics(l, by)}.`;
// a citation: *this* is a title, and the link goes on [these words], or else on the first title
function entry(x, u) {
  let done = !u; const it = y => esc(y).replace(/\*([^*]+)\*/g, '<i>$1</i>');
  if (u && /\[/.test(x)) { const m = x.match(/^(.*?)\[([^\]]+)\](.*)$/s); return it(m[1]) + away(u, it(m[2])) + it(m[3]); }
  const m = done ? null : x.match(/^(.*?)(\*[^*]+\*|“[^”]+”)(.*)$/s); return m ? it(m[1]) + away(u, it(m[2])) + it(m[3]) : it(x);
}
function openCredits(to) {
  const C = window.CREDITS, list = l => `<ul class="cites">${l.map(([x, u]) => `<li>${entry(x, u)}</li>`).join('')}</ul>`, en = x => esc(x).replace(/\*([^*]+)\*/g, '<i>$1</i>'), end = x => /[.]$/.test(x) ? x : x + '.';
  const by = new Map(); C.order.forEach(k => { const a = PICS[k].a; by.has(a) || by.set(a, []); by.get(a).push(k); });
  const up = x => x[0].toUpperCase() + x.slice(1), work = k => { const p = PICS[k], [u, l, w] = C.pics[k]; return `<dd>${away(u, `<i>${esc(p.t)}</i>`)}${p.y ? ', ' + esc(p.y) : ''}. ${p.w ? en(end(p.w)) : ''}${l || w ? ` <small>${(w ? `Photograph by ${esc(w)}` : '') + (w && l ? ', ' : '') + (l ? away(C.lic[l], l) : '')}.</small>` : ''}</dd>`; };
  const parts = [
    ['old', 'The old books', `<p>Most of what we know about him was written down when they were trying to have him made a saint, about fifty years after he died. The story, and the lines with a gold mark, come from these.</p>${list(C.old)}`],
    ['quoted', 'Commentary', `<p>These are the writers who are quoted or summed up in the footnotes, and on the cards for the paintings.</p>${list(C.quoted)}`],
    ['notes', 'The notes', `<p>Each note says which of the old books it comes from. These are the other things that they use.</p>${list(C.notes)}`],
    ['pics', 'Paintings', `<p>${C.order.length} pictures, by artist. The title goes to the page on Wikimedia Commons that the picture came from. All of the works are in the public domain, and so are the photographs, unless there’s a licence beside them. They have been trimmed, and made smaller.</p><dl class="cites">${[...by].map(([a, l]) => `<div><dt>${esc(up(a))}</dt>${l.map(work).join('')}</div>`).join('')}</dl>`],
    ['faces', 'Portraits', `<p>Whose face each person is wearing. The portraits have been cut out of their backgrounds, and some of them have been turned to face the other way.</p><dl class="cites">${Object.entries(C.faces).map(([k, [a, t, y, w, u, l, b]]) => `<div><dt>${esc(NAMES[k] || up(k))}</dt><dd>${esc(up(a))}. ${away(u, `<i>${esc(t)}</i>`)}, ${esc(y)}. ${esc(end(w))}${l || b ? ` <small>${(b ? `Photograph by ${esc(b)}` : '') + (b && l ? ', ' : '') + (l ? away(C.lic[l], l) : '')}.</small>` : ''}</dd></div>`).join('')}</dl>`],
    ['music', 'Music', `<p>The pieces are shortened, and arranged for the instruments in this game. Where a tune came with an SA licence, the arrangement is passed on under the same one.</p>${list(C.music)}`],
    ['type', 'Lettering and ornament', `${list(C.type)}<p>The borders are drawn for this game. They’re like the ones in the books that were sold to students in Paris in his time. People drew them with a pen, in red and blue, and they were paid by the hundred. The first part is in red, and the second is in red and blue. The third has gold in it, and some straw. The black and white at the beginning and the end is what he’s wearing.</p>`]];
  const b = sheet('Credits', `<p>Every painting, book and piece of music in the game, and where each one came from.</p><nav class="acts jump" aria-label="Parts of the credits">${parts.map(([k, t]) => `<button class="btn" data-j="${k}">${t}</button>`).join('')}</nav>` + parts.map(([k, t, x]) => `<h3 id="cr-${k}" tabindex="-1">${t}</h3>${x}`).join(''));
  const go = k => { const h = $('cr-' + k); h.scrollIntoView(); h.focus({ preventScroll: true }); }; b.querySelectorAll('[data-j]').forEach(e => e.onclick = () => go(e.dataset.j)); if (to) go(to);
}
const gap = x => esc(x.replace(/_/g, ' '));
function openFoot(k) { // the Latin, with the English under every word, what it means, and what has been said about it
  const [ref, t, lines, mean, src, lang] = FOOT[k], i = FEET.indexOf(k), v = window.VERSE[ref];
  const b = sheet(t, `<p class="ref">${esc(v[0])}. Latin</p><div class="inter" lang="${LC[lang]}">${lines.map(l => `<p>${l.map(([a, e]) => `<span>${gap(a)}<i lang="en">${gap(e)}</i></span>`).join(' ')}</p>`).join('')}</div>
  <h3>What it means</h3><p>${gloss(mean)}</p>${src.length ? `<h3>Commentary</h3><div class="says">${says(src.map(([a, g, x]) => [g, a, x]))}</div>` : ''}
  <div class="acts"><button class="btn main" id="f-go">Back</button>${i ? '<button class="btn" id="f-prev">The one before</button>' : ''}${i < FEET.length - 1 ? '<button class="btn" id="f-next">The next one</button>' : ''}<button class="btn" id="f-all">All the footnotes</button></div><p class="dim">You can turn the footnotes off in the menu.</p>`);
  $('f-go').onclick = () => dlg.close(); $('f-all').onclick = openFeet; if ($('f-prev')) $('f-prev').onclick = () => openFoot(FEET[i - 1]); if ($('f-next')) $('f-next').onclick = () => openFoot(FEET[i + 1]);
}
function openFeet() {
  const at = {}; ops.forEach(o => { if (o.f) at[o.f] = chOf[o.i]; });
  const b = sheet('Footnotes', `<p>${FEET.length} famous lines, in Latin, with the English under each word, and what they mean. Each one is marked with its number in the story.</p><ol class="feet">${FEET.map((k, i) => { const f = FOOT[k]; return `<li><button data-foot="${k}"><b>${i + 1}. ${esc(f[1])}</b><span lang="${LC[f[5]]}">${gap(f[2][0].map(w => w[0]).join(' '))}</span><small>${esc(window.VERSE[f[0]][0])}</small></button></li>`; }).join('')}</ol>`);
}
function openPics() {
  const l = Object.keys(seenAt); const b = sheet('Pictures', `<p>${l.length} pictures. ${window.OFHIM.filter(k => seenAt[k]).length} of them were painted about him. The rest stand in for things that nobody painted, and say so.</p><div class="grid">` + l.map(k => `<button class="cell" data-p="${k}"><img alt="" loading="lazy" src="${thumb(k)}"><span><b>${esc(PICS[k].t)}</b>${esc(PICS[k].a)}, ${esc(PICS[k].y)}</span></button>`).join('') + `</div><h3>The people</h3><p>Nobody drew Thomas while he was alive. William of Tocco had seen him, and he says that he was very big, and stood up straight, and was going bald, and that his skin was the colour of wheat. So he’s wearing four other people’s faces, one after another. None of the others has a portrait either, apart from the Emperor on his coins. Most of the friars really were friars.</p><div class="faces">` + Object.keys(FACES).map(k => `<div><img alt="" loading="lazy" src="${fig(k)}"><p><b>${esc(NAMES[k])}</b>${esc(FACES[k][0].toUpperCase() + FACES[k].slice(1))}</p></div>`).join('') + `</div><h3>Rights</h3><p>All of the paintings are old enough to be in the public domain. The credits say where the picture of each one came from, and who took the photograph. <button class="link" id="g-cred">See the credits</button></p>`);
  $('g-cred').onclick = () => openCredits('pics'); b.querySelectorAll('[data-p]').forEach(e => e.onclick = () => openPic(e.dataset.p));
}
function openWords() { const l = window.WORDS.slice().sort((a, b) => a[1].replace(/^(The|To|His|A) /, '').localeCompare(b[1].replace(/^(The|To|His|A) /, ''))); sheet('Words', `<p>${l.length} words that may need explaining. They are underlined with dots wherever they appear: hold the pointer over one, or tap it, to see what it means.</p><dl class="words">` + l.map(w => `<div><dt>${esc(w[1])}</dt><dd>${w[3] ? `<i>${esc(w[3])}</i>` : ''}${esc(w[4])}</dd></div>`).join('') + '</dl>'); }
document.addEventListener('click', e => { const f = e.target.closest?.('[data-h]'); if (f) { e.stopPropagation(); e.preventDefault(); openWho(f.dataset.h); } }, true);
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('dfn[data-h]')) { e.stopPropagation(); e.preventDefault(); openWho(e.target.dataset.h); } }, true);
// puts the mark on the line that is showing, or takes it away
function refoot() { const o = ops[S.pc - 1], t = $('text'); t.querySelector('.fn')?.remove(); if (playing && !waiting && !typed && !pages.length && o?.f && conf.feet) t.insertAdjacentHTML('beforeend', foots(o)); }
function openMenu() {
  const R = (k, l, a, b, lab) => `<label class="set" for="s-${k}"><span>${l}</span><input type="range" id="s-${k}" min="${a}" max="${b}" step="${b > 10 ? 5 : 1}" value="${conf[k]}" aria-valuetext="${lab ? lab[conf[k]] : conf[k]}"></label>`;
  const b = sheet('Menu', `<div class="acts" style="margin-top:0"><button class="btn main" id="m-go">Back to the story</button><button class="btn" id="m-save">Save or load</button><button class="btn" id="m-ch">Chapters</button><button class="btn" id="m-map">The map</button><button class="btn" id="m-lat">The old words</button><button class="btn" id="m-feet">Footnotes</button><button class="btn" id="m-who">People and places</button><button class="btn" id="m-words">Words</button><button class="btn" id="m-pics">Pictures</button><button class="btn" id="m-mus">Music</button><button class="btn" id="m-how">How to play</button><button class="btn" id="m-cred">Credits</button><button class="btn" id="m-full">Full screen</button><button class="btn" id="m-title">Title page</button></div><h3>Settings</h3>` + R('music', 'Music', 0, 100) + R('fx', 'Wind, water and other sounds', 0, 100) + R('speed', 'Text speed', 1, 5) + R('auto', 'Auto speed', 1, 5) + R('size', 'Text size', 1, 4) + `<label class="set tick" for="s-feet"><span>Footnotes on the famous lines</span><input type="checkbox" id="s-feet" ${conf.feet ? 'checked' : ''}></label><label class="set tick" for="s-who"><span>Lines under people and places</span><input type="checkbox" id="s-who" ${conf.who ? 'checked' : ''}></label>`);
  $('m-feet').onclick = openFeet; $('m-who').onclick = () => openPeople(); $('s-who').onchange = e => { conf.who = e.target.checked ? 1 : 0; store.set('conf', conf); if (playing && !typed && !waiting?.solo) redraw?.(); }; $('s-feet').onchange = e => { conf.feet = e.target.checked ? 1 : 0; store.set('conf', conf); refoot(); };
  $('m-go').onclick = () => dlg.close(); $('m-save').onclick = () => openSaves(true); $('m-ch').onclick = openChapters; $('m-how').onclick = openHow; $('m-cred').onclick = () => openCredits(); $('m-map').onclick = openMap; $('m-lat').onclick = () => openOld(S.ch); $('m-words').onclick = openWords; $('m-pics').onclick = openPics; $('m-mus').onclick = openMusic; $('m-title').onclick = () => { dlg.close(); toTitle(); };
  $('m-full').onclick = async e => { try { document.fullscreenElement ? await document.exitFullscreen() : await document.documentElement.requestFullscreen(); dlg.close(); } catch { e.target.textContent = 'Full screen is not available here'; } };
  for (const k of ['music', 'fx', 'speed', 'auto', 'size']) $('s-' + k).oninput = e => { conf[k] = +e.target.value; store.set('conf', conf); vol(); size(); };
}
function openHow() {
  sheet('How to play', `<p>You are Thomas Aquinas. You’re forty-nine, and you’re ill, and you’ve stopped writing in the middle of a book. Brother Reginald wants to know why. Click the page, or press Space, to read on. When there are choices, click one, or press its number.</p>
  <h3>What your choices do</h3><p>They don’t change what happened. That was seven hundred and fifty years ago. They change what you say about it, and what Reginald puts down, and the last thing that you see. When the strip at the foot of the screen turns into a white page, he’s writing.</p>
  <h3>Wholeness, harmony and brightness</h3><p>Thomas says that a thing needs these three to be beautiful. It has to be all there. Its parts have to go together. And it has to shine. Your choices lean one way or another, and the end depends on which you leaned on most. There are three endings.</p>
  <h3>The questions</h3><p>Nearly everything that he wrote is in the same shape. There’s a question. Then there’s “It seems that not”, and he puts down everything that can be said against him. Then there’s “On the contrary”, and then “I answer that”. He goes back at the end and answers the objections, one at a time. Seven times in the story you have to do it too. The questions are about your own life, and the answer’s up to you.</p>
  <h3>The disputations</h3><p>Three times you have to do it in front of everybody. Somebody stands up for a heresy, or for some other mistake, and you’ve got to answer him as Thomas does in the Summa. First you need someone on your side, then the answer, and then you take what he said and answer that. If you pick something that Thomas didn’t say, it’s crossed out, and you can see what’s wrong with it, and try again. Click the gold mark for his Latin. Afterwards the whole argument’s in Reginald’s book.</p>
  <h3>What really happened?</h3><p>Now and then the story stops and asks you. These are all things that he really did or said, or that the old books say he did. You get one guess. A wrong answer doesn’t change anything. Your score is on the last page.</p>
  <h3>The shelf</h3><p>Whenever you finish a book it goes on the shelf, and you can see them all with the Book button. Keep an eye on them.</p>
  <h3>The gold mark</h3><p>A gold mark <span class="pt"></span> after a line means that it’s in the old books. Touch it, or press L, to see where, and the Latin. It’s how they used to mark a new paragraph. Lines without one are invented, or tell what happens in other words. The notes say which is which.</p>
  <h3>The small numbers</h3><p>A number like <button class="fn" data-f="palee">1</button> means that the line is one of the famous ones. Click it, or press F, to see the Latin with the English under every word, and what it means. If you’d sooner not have them, turn them off in the menu. <button class="link" id="h-feet">See all the footnotes</button></p>
  <h3>The names</h3><p>People and places with a solid line under them have a note. Click one, or press P, to see who it was, and what became of them. <button class="link" id="h-who">See the people and places</button></p>
  <h3>The map</h3><p>The small map in the corner shows where you are. Click it, or press M, to see it properly. <button class="link" id="h-map">See the map</button></p>
  <h3>The buttons</h3><p>Back undoes a line or a choice. Auto turns the pages for you. Skip races through what you have already read. Escape opens the menu.</p>
  <h3>The words</h3><p>Words that may need explaining are underlined with dots, like ${gloss('breviary')}. Hold the pointer over one, or tap it.</p>
  <h3>The old words</h3><p>Every line that the game quotes is listed by chapter. You can cover up the English. <button class="link" id="h-lat">See the old words</button></p>
  <h3>The pictures</h3><p>Click the picture frame in the top corner, or press H, to see the whole of the picture, who made it and when, where it hangs, and a short commentary. Hold the pointer over a speaker’s name to see whose portrait it is. <button class="link" id="h-pics">See the pictures</button></p>
  <h3>Music</h3><p>Each place has its own. The chants are the ones that he sang, and some of them are ones that he wrote the words for. There are songs from the streets of Paris, and dances. The rest is new, for the instruments that they had. <button class="link" id="h-mus">See the list of the music</button></p>
  <h3>Sources</h3><p>In 1319 the Pope’s men sat down in Naples and asked forty-two people what they remembered. The evidence is still there. Three of the friars wrote his Life at about the same time, and one of them, William of Tocco, had known him. Nearly all of it comes from Reginald, in the end. He told everybody, as soon as he was allowed to. The writers quoted in the footnotes and on the cards for the pictures are named there, with links. Everything else is in the credits. <button class="link" id="h-cred">See the credits</button></p>`);
  $('h-cred').onclick = () => openCredits(); $('h-who').onclick = () => openPeople();
  $('h-mus').onclick = openMusic; $('h-feet').onclick = openFeet; $('h-lat').onclick = () => openOld(); $('h-pics').onclick = openPics; $('h-map').onclick = openMap;
}
const KIND = { new: 'New', med: 'Medieval', chant: 'Gregorian chant', later: 'Later' };
function openMusic() {
  const cur = S.mus, T = window.TUNES, n = k => T.filter(t => t[2] === k).length, card = t => `<p${playing && t[0] === cur ? ' class="now"' : ''}><b>${esc(t[1])}</b><span>${KIND[t[2]]}. ${playing && t[0] === cur ? 'Playing now' : esc(t[3])}.</span>${t[4] ? gloss(t[4]) : ''}</p>`;
  const first = { adoro: 'pro' }; { let k = 'pro'; ops.forEach(o => { if (o.t === 'ch') k = o.k; else if (o.c === 'mus' && !(o.a in first)) first[o.a] = k; }); }
  const in_ = r => T.filter(t => (REALM[first[t[0]] || 'pro']) === r), part = (h, x, r) => in_(r).length ? `<h3>${h}</h3><p>${x}</p><div class="tunes">${in_(r).map(card).join('')}</div>` : '';
  sheet('Music', `<p>${T.length} pieces. ${n('chant')} are chants, ${n('med')} are medieval songs and dances, and ${n('new')} are new. The computer plays all of them, on recorded notes of voices without words, and of real instruments.</p>`
    + part('Black and white', 'The title page, and Fossanova, and the years afterwards.', 'none')
    + part('Part One. It seems that not', 'The castle, and the monks, and the tower.', 'one')
    + part('Part Two. On the contrary', 'From Cologne to Rome.', 'two')
    + part('Part Three. I answer that', 'Paris again, and Naples, and the road.', 'three')
    + `<h3>Where it comes from</h3><p>Every tune that wasn’t written for this game is in the credits, with the people who wrote it out. <button class="link" id="u-cred">See the credits</button></p>`);
  $('u-cred').onclick = () => openCredits('music');
}
// ---------- the disputations ----------
// A question is argued out on a page of its own, in the order that he used: the objections, the other side, his own answer, and then the objections again, one at a time.
// window.DISP: { where, start, bouts: [{ q, ref, pic, by, notes, items }] }. Items: ['o', label, who, words, key], ['.', words, sound] or ['a', label, prompt, where, [[words, page, what happens, key], [words, what happens], ...]], with his own answer first.
const extra = [], DISP = window.DISP, LINE = i => i < 1e5 ? ops[i] : extra[i - 1e5];
for (const d in DISP) DISP[d].bouts.forEach((b, n) => b.items.forEach(it => {
  const key = it[0] === 'o' ? it[4] : it[0] === 'a' ? it[4][0][3] : ''; if (!key) return; const v = window.VERSE[key]; it.o = { i: 1e5 + extra.length, x: it[0] === 'o' ? it[3] : it[4][0][1], key, ref: v[0], lang: v[1], la: v[2], en: v[3], by: v[4] || '', ch: chOf[ops.findIndex(o => o.c === 'disp' && o.a === d)], rec: 1 }; extra.push(it.o);
}));
const asks = b => b.items.filter(x => x[0] === 'a').length, disp = $('disp');
const dState = d => S.disp[d] = S.disp[d] || { b: 0, i: 0, miss: {} };
const tally = d => { const s = S.disp[d]; if (!s || s.sim) return null; let all = 0, ok = 0; DISP[d].bouts.forEach((b, n) => b.items.forEach((it, i) => { if (it[0] !== 'a' || n > s.b || (n === s.b && i >= s.i && !s.done)) return; all++; if (!s.miss[n + '.' + i]) ok++; })); return all ? [ok, all] : null; };
const PART = { I: 1, 'I-II': 2, 'II-II': 3, III: 4 }, sumLink = r => { const m = r.match(/^([IV-]+), question (\d+), article (\d+)$/); return m ? link(`https://www.newadvent.org/summa/${PART[m[1]]}${m[2].padStart(3, '0')}.htm#article${m[3]}`, esc('Summa ' + r)) : esc('Summa ' + r); };
const answers = (b, i) => { const it = b.items[i], os = b.items.map((x, j) => j).filter(j => b.items[j][0] === 'o'), n = { 'To the first': 0, 'To the second': 1, 'To the third': 2 }[it[1]]; return n !== undefined ? os[n] : it[1] === 'To him' ? os.filter(j => j < i).at(-1) : -1; }; // which objection this one answers
const pinned = (h, t) => t ? h.replace(/(^|\s)([^\s<>]+)$/, '$1<span class="nb">$2__T</span>').replace('__T', t) + (/(^|\s)[^\s<>]+$/.test(h) ? '' : t) : h; // the gold mark stays on the same line as the last word
// one part of the page
const part_ = (b, i, done) => { const it = b.items[i];
  if (it[0] === '.') return `<p class="aside">${gloss(it[1])}</p>`;
  if (it[0] === 'o') return `<p class="ob${done ? ' met' : ''}"><b>${esc(it[1])}</b><small>${esc(it[2])}</small>${pinned(gloss(it[3]), tile(it.o))}</p>`;
  return `<p class="an"><b>${esc(it[1])}</b>${pinned(gloss(it[4][0][1]), tile(it.o))}</p>`; };
const article = b => b.items.map((it, i) => it[0] === '.' ? '' : part_(b, i)).join('');
function openDisp(d) {
  dOn = d; body.classList.add('disputing'); disp.hidden = false; setAuto(false); setSkip(false); untip(); const s = dState(d); waiting = { disp: d };
  if (!$('bench').children.length) $('bench').innerHTML = [7, 6].map((n, r) => `<div class="row${r}">${Array.from({ length: n }, (_, i) => `<i style="--d:${(mix(r + '' + i) % 100) / 100}s">${HEAD(r, i)}</i>`).join('')}</div>`).join('');
  dPage(s, true);
}
const HEAD = (r, i) => { const k = mix('h' + r + i), cut = k % 5; return `<svg viewBox="0 0 100 190" aria-hidden="true"${k % 2 ? ' class="f"' : ''}><path class="q" d="M88 68C85 52 88 34 97 18c1 17-2 34-7 50z"/><path d="M-14 190C-12 96 14 70 34 60h32c20 10 46 36 48 130z"/><path d="M33 26C33 13 40 6 50 6s17 7 17 20c0 15-6 26-17 26S33 41 33 26z"/>${cut < 3 ? '<ellipse class="t" cx="50" cy="13.5" rx="8.5" ry="4.2"/>' : cut === 3 ? '<path class="h" d="M30 32C28 13 38 2 50 2s22 11 20 30c-1 15-8 24-20 24S31 47 30 32z"/>' : ''}<path class="h" d="M21 68C26 48 37 41 50 41s24 7 29 27c-8 8-18 11-29 11s-21-3-29-11z"/></svg>`; };
function shutDisp() { if (!dOn && disp.hidden) return; dOn = null; disp.hidden = true; disp.innerHTML = ''; body.classList.remove('disputing'); if (top.dataset.n) place(top, top.dataset.n); }
const dSave = () => { if (back.length) back[back.length - 1] = JSON.stringify(S); autosave(); };
function mood(d) { const t = tally(d), l = [...$('bench').querySelectorAll('i')].sort((a, b) => mix(a.style.cssText) - mix(b.style.cssText)), k = t ? Math.round(l.length * (.25 + .75 * t[0] / t[1])) : 4; l.forEach((e, i) => e.className = i < k ? 'w' : ''); }
async function dPage(s, first) {
  const d = dOn, D = DISP[d]; if (s.b >= D.bouts.length) s.done = 1;
  if (s.done) return dEnd(d);
  const b = D.bouts[s.b], g = gen; mood(d);
  disp.innerHTML = `<div class="leaf"><header><p><span class="ww">${esc(D.where)}. </span>${['The first', 'The second', 'The third'][s.b]} of ${['one', 'two', 'three'][D.bouts.length - 1]}</p><span><button class="link" id="q-skip">Skip this one</button><button class="link" id="q-menu">Menu</button></span></header>${s.b === 0 ? `<p class="aside">${esc(D.start)}</p>` : ''}<h2>${esc(b.q)}</h2><p class="wh">${sumLink(b.ref)}</p><p class="aside">${gloss(b.by)}</p><div id="q-page"></div><div id="q-ask"></div></div>`;
  $('q-menu').onclick = openMenu; $('q-skip').onclick = () => { for (let i = s.i; i < b.items.length; i++) if (b.items[i][0] === 'a') s.miss[s.b + '.' + i] = 9; s.i = b.items.length; dSave(); $('q-page').innerHTML = b.items.map((_, i) => part_(b, i, 1)).join(''); dTurn(b, s); };
  const met = new Set(); for (let i = 0; i < s.i; i++) if (b.items[i][0] === 'a') met.add(answers(b, i));
  $('q-page').innerHTML = b.items.slice(0, s.i).map((_, i) => part_(b, i, met.has(i))).join(''); disp.scrollTop = 0; $('live').textContent = b.q;
  setBg(b.pic); if (!first) sfx('page', .7); dNext(b, s, s.i === 0);
}
const dView = () => { const q = $('q-ask'), r = q.getBoundingClientRect(), h = disp.clientHeight, over = r.bottom - disp.getBoundingClientRect().bottom + 22; if (over > 0) disp.scrollBy({ top: Math.min(over, r.top - disp.getBoundingClientRect().top - 90 + Math.max(0, r.height - h + 120)), behavior: calm.matches ? 'auto' : 'smooth' }); };
const dGo = (x, f) => { const q = $('q-ask'); q.innerHTML = `<button class="btn main go" id="q-go">${x}</button>`; $('q-go').onclick = f; dView(); };
const dAdd = (b, i, why) => { const p = $('q-page'); p.insertAdjacentHTML('beforeend', part_(b, i) + (why ? `<p class="aside new">${gloss(why)}</p>` : '')); const a = [...p.children].slice(why ? -2 : -1); if (!calm.matches) a.forEach((e, n) => e.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: n * 260, fill: 'backwards' })); $('live').textContent = a.map(e => e.textContent).join(' '); };
function dNext(b, s, fresh_) {
  const it = b.items[s.i]; if (!it) return dTurn(b, s);
  if (fresh_ && it[0] !== 'a') return dGo('Hear him', () => dStep(b, s)); if (it[0] === 'a') return dAsk(b, s); dStep(b, s);
}
function dStep(b, s) { // what somebody else says, or does
  audio(); const it = b.items[s.i]; dAdd(b, s.i); if (it[2] && it[0] === '.') sfx(it[2], .7); s.i++; dSave(); const n = b.items[s.i];
  if (!n) return dTurn(b, s); dGo(n[0] === 'a' ? 'Answer him' : 'Go on', () => n[0] === 'a' ? dAsk(b, s) : dStep(b, s));
}
function dAsk(b, s) {
  audio(); const i = s.i, it = b.items[i], id = s.b + '.' + i, q = $('q-ask'), list = it[4].map((o, n) => [o, n]).sort((x, y) => mix(id + x[0][0]) - mix(id + y[0][0]));
  $('q-page').querySelectorAll('.new').forEach(e => e.classList.remove('new'));
  q.innerHTML = `<p class="pr"><b>${esc(it[1])}</b>${gloss(it[2])}</p>` + list.map(([o, n]) => `<button class="op" data-o="${n}"><span>${esc(o[0])}</span></button>`).join(''); $('live').textContent = it[2];
  q.querySelectorAll('.op').forEach(e => e.onclick = () => { const n = +e.dataset.o, o = it[4][n]; audio(); untip();
    if (n) { if (e.disabled) return; e.disabled = true; s.miss[id] = (s.miss[id] || 0) + 1; e.insertAdjacentHTML('afterend', `<p class="aside no">${gloss(o[1])}</p>`); $('live').textContent = o[1]; sfx('squeak', .3); mood(dOn); [...$('bench').querySelectorAll('i:not(.w)')].slice(0, 4).forEach(x => x.classList.add('t')); log.push({ c: o[0] }); dSave(); return dView(); }
    log.push({ w: it[1], x: o[1], v: 0, r: it.o.i }); q.innerHTML = ''; const a = answers(b, i); dAdd(b, i, o[2]); if (a >= 0) $('q-page').querySelectorAll('.ob')[b.items.slice(0, a).filter(x => x[0] === 'o').length]?.classList.add('met');
    s.i++; sfx(b.items[s.i] ? 'quills' : 'quill', .5); mood(dOn); dSave(); const nx = b.items[s.i]; if (!nx) return dTurn(b, s); dGo(nx[0] === 'o' ? 'Hear the next one' : 'Go on', () => nx[0] === 'a' ? dAsk(b, s) : dStep(b, s)); });
  dView();
}
function dTurn(b, s) { // the end of a question
  (b.notes || []).forEach(k => found.add(k)); store.set('notes', [...found]);
  $('q-skip')?.remove(); $('q-ask').innerHTML = `<p class="stand">Nobody’s got anything else to say.</p>${(b.notes || []).map(k => `<button class="link" data-n="${k}">In the notes: ${esc(window.NOTES[k][0])}</button>`).join('')}<button class="btn main go" id="q-go">${s.b + 1 < DISP[dOn].bouts.length ? 'The next question' : 'That’s all of them'}</button>`; sfx('bell', .16);
  $('q-go').onclick = () => { s.b++; s.i = 0; if (s.b >= DISP[dOn].bouts.length) s.done = 1; dSave(); dPage(s); }; dView();
}
const verdict = (a, n) => a === n ? 'You said what he said, every time. Reginald hasn’t had to cross anything out.' : a >= n * .7 ? 'Reginald has had to cross a few things out. It reads very well.' : 'There’s a good deal crossed out. But that’s what it’s for. It’s why you do it out loud.';
function dEnd(d) {
  const D = DISP[d], t = tally(d) || [0, 0]; mood(d);
  disp.innerHTML = `<div class="leaf fin"><header><p>${esc(D.where)}</p><span><button class="link" id="q-menu">Menu</button></span></header><h2>That’s settled</h2><p class="score"><b>${t[0]}</b> out of ${t[1]}</p><p>That’s how often you said what he says in the Summa, at the first go. ${verdict(...t)}</p><ol class="qs">${D.bouts.map(b => `<li>${esc(b.q)}<small>${sumLink(b.ref)}</small></li>`).join('')}</ol><div id="q-ask"><button class="btn" id="q-read">Read it through</button><button class="btn main go" id="q-go">Back to the story</button></div></div>`;
  disp.scrollTop = 0; $('q-menu').onclick = openMenu; $('q-read').onclick = () => openDispute(d); $('q-go').onclick = () => { S.pc = S.pc + 1; waiting = null; dSave(); shutDisp(); next(); }; $('live').textContent = `That’s settled. ${t[0]} out of ${t[1]}.`;
}
// the whole of it, to read
function openDispute(d) { const D = DISP[d]; sheet('What you argued', `<p>${esc(D.where)}. Each answer is his own, out of the Summa, put into plainer words. Touch the gold mark for the Latin.</p>${D.bouts.map(b => `<h3>${esc(b.q)}</h3><p class="from">${sumLink(b.ref)}</p><div class="arts">${article(b)}</div>`).join('')}`); }
const disputes = () => Object.keys(DISP).filter(d => S.disp[d]?.done).map(d => { const t = tally(d); return `<li><button class="link" data-disp="${d}"><b>${esc(DISP[d].where)}</b></button><span>${DISP[d].bouts.map(b => esc(b.q)).join('. ')}.${t ? ` ${t[0]} out of ${t[1]} at the first go.` : ''}</span></li>`; }).join('');
document.addEventListener('click', e => { const f = e.target.closest?.('[data-disp]'); if (f) openDispute(f.dataset.disp); });

// how many times he knew what happened next
function score() {
  const got = QUIZ.filter(o => S.quiz[o.ask] >= 0), ok = o => o.opts.find(p => p.g.ok), yes = o => o.opts[S.quiz[o.ask]] === ok(o), n = got.filter(yes).length; if (!got.length) return '';
  const say = n === got.length ? 'Every one. Reginald thinks that you must have been there.' : n >= got.length * .75 ? 'You’d have made a good friar, or else a good witness.' : n >= got.length * .5 ? 'He surprised you about as often as he surprised everybody else.' : 'He surprised you nearly every time. His mother would have known just how you feel.';
  return `<h3>What really happened</h3><p class="score"><b>${n}</b> out of ${got.length}</p><p>That’s how many of them you got right. ${say}${got.length < QUIZ.length ? ` You skipped ${plural(QUIZ.length - got.length, 'question')}, and they aren’t counted.` : ''}</p><ol class="cites sins">${got.map(o => `<li class="${yes(o) ? 'yes' : 'no'}"><b>${esc(ok(o).x)}</b><small>${esc(o.at)}${yes(o) ? '' : `. You said: ${esc(o.opts[S.quiz[o.ask]].x)}`}</small></li>`).join('')}</ol>`;
}
function finish() {
  S.done = 1; back = []; const v = S.v, best = leader(); store.set('auto', null); store.set('seen', [...seen]); store.set('finished', 1);
  sheet('The end', `<div class="virt"><div><b>${v.W}</b>Wholeness</div><div><b>${v.H}</b>Harmony</div><div><b>${v.B}</b>Brightness</div></div>
  <p>${{ W: 'You leaned on wholeness most, so you saw that it was all there.', H: 'You leaned on harmony most, so you saw how it all went together.', B: 'You leaned on brightness most, so you saw it get light.' }[best]} There are two other endings.</p>
  ${v.same_n ? `<p>The old books say what he did or said at ${v.same_n} of the places where you had a choice. You did the same ${plural(v.same, 'time')}.${S.filled ? ' The chapters that you skipped were filled in from the books.' : ''}</p>` : ''}
  ${score()}${disputes() ? `<h3>What you argued</h3><ol class="gifts">${disputes()}</ol>` : ''}<h3>What you gave up</h3>${gifts()}<h3>What you wrote</h3>${shelf() || '<p>You didn’t write anything.</p>'}<h3>What Reginald wrote down</h3><p>The lines with a gold mark are from the old books. The others are yours, or his.</p><div class="codex">${codex()}</div>
  <div class="acts"><button class="btn main" id="f-again">Begin again</button><button class="btn" id="f-ch">Chapters</button><button class="btn" id="f-lat">The old words</button><button class="btn" id="f-rec">Notes (${found.size} of ${Object.keys(window.NOTES).length})</button><button class="btn" id="f-t">Title page</button></div>`);
  $('f-again').onclick = begin; $('f-ch').onclick = openChapters; $('f-lat').onclick = () => openOld(); $('f-rec').onclick = () => openNotes(); $('f-t').onclick = () => { dlg.close(); toTitle(); };
}
function toTitle() { gen++; shutDisp(); pages = []; clearStage(0); playing = false; busy = false; waiting = null; typed = null; clearInterval(timer); clearTimeout(autoT); $('choices').hidden = true; $('card').classList.remove('on'); $('title').hidden = false; $('sharing').hidden = false; body.dataset.realm = 'none'; if (S.done) S = fresh(); music('adoro'); ambient('off'); titleState(); }
function titleState() { const a = store.get('auto', null); $('t-cont').hidden = !a; $('t-cont').classList.toggle('main', !!a); $('t-new').classList.toggle('main', !a); $('t-cont').textContent = a ? `Continue: ${(n => n ? n + '. ' : '')(chapters.find(c => c.k === a.s.ch)?.n)}${chT(a.s.ch)}` : ''; }
function begin() { log = []; enter(fresh(), fresh()); }

// ---------- controls ----------
const size = () => document.documentElement.style.setProperty('--size', [0, .88, 1, 1.14, 1.28][conf.size]);
let skipAll = false; const setAuto = v => { auto = v; $('b-auto').setAttribute('aria-pressed', v); if (v && playing && !typed && !waiting) next(); }, setSkip = v => { skip = v; $('b-skip').setAttribute('aria-pressed', v); };
$('t-new').onclick = begin; $('t-cont').onclick = () => { log = []; restore(store.get('auto', null)); }; $('t-ch').onclick = () => { audio(); openChapters(); }; $('t-load').onclick = () => openSaves(false); $('t-about').onclick = openHow;
$('panel').onclick = e => { if (e.target.closest('#bar,#choices,#name[data-k],.pt,.fn')) return; audio(); setSkip(false); next(); };
$('pic').onclick = e => { if (e.target.closest('button')) return; audio(); setSkip(false); next(); };
$('b-back').onclick = rewind; $('b-auto').onclick = () => setAuto(!auto); $('b-skip').onclick = () => { setSkip(!skip); if (skip) { typed ? typed() : next(); } }; $('b-log').onclick = openLog; $('b-book').onclick = openBook; $('b-notes').onclick = () => openNotes(); $('b-menu').onclick = openMenu;
$('lab').onclick = e => { e.stopPropagation(); openPic(S.bg); }; $('t-pics').onclick = openPics; $('t-cred').onclick = () => openCredits(); $('t-lat').onclick = () => openOld(); $('reg').onclick = e => { e.stopPropagation(); openMap(); };
addEventListener('keydown', e => {
  if (dlg.open || !playing || e.ctrlKey || e.metaKey || e.altKey) return; const k = e.key;
  if (cardGo && (k === ' ' || k === 'Enter')) { e.preventDefault(); return cardGo(); }
  if (k === 'Escape') { e.preventDefault(); return openMenu(); } if (k === 'h' || k === 'H') return S.bg && openPic(S.bg);
  if (k === 'm' || k === 'M') return openMap();
  if (dOn) { if (/^[1-9]$/.test(k)) disp.querySelectorAll('.op')[k - 1]?.click(); else if ((k === ' ' || k === 'Enter') && !document.activeElement?.closest?.('#disp button,#pic button')) { e.preventDefault(); $('q-go')?.click(); } return; }
  if (k === 'p' || k === 'P') { const f = $('text').querySelector('.hi'); return f && openWho(f.dataset.h); }
  if (k === 'f' || k === 'F') { const f = $('text').querySelector('.fn'); return f && openFoot(f.dataset.f); }
  if (k === 'l' || k === 'L') { const p = $('text').querySelector('.pt[data-r]'); return p && (tipFor === p ? untip() : tip(p)); }
  if (/^[1-9]$/.test(k) && waiting) return $('choices').querySelectorAll('button:not(:disabled)')[k - 1]?.click();
  if ((k === ' ' || k === 'Enter') && document.activeElement?.closest?.('#choices,#bar,#slip,#lab,#reg,#name,.pt,.fn,.hi')) return;
  if (k === ' ' || k === 'Enter' || k === 'ArrowRight') { e.preventDefault(); audio(); next(); } if (k === 'ArrowLeft') rewind();
  if ((k === 'ArrowDown' || k === 'ArrowUp') && waiting) { e.preventDefault(); const c = [...$('choices').querySelectorAll('button:not(:disabled)')], i = c.indexOf(document.activeElement); c[(i + (k === 'ArrowDown' ? 1 : c.length + (i < 0 ? 0 : -1))) % c.length]?.focus(); }
});
size(); titleState();
window.GAME = { simulate, enter, DISP, openDispute, openDisp, tally, get dOn() { return dOn; }, QUIZ, mix, score, finish, openWho, openPeople, openBook, openMap, openMusic, openHow, openCredits, openNotes, openPics, openFeet, openOld, openMenu, openWords, openChapters, refs, WHO, conf, openFoot, openPic, refoot, FEET, ops, chapters, labels, get S() { return S; }, next, choose, get waiting() { return waiting; }, enter, startChapter, set skipAll(v) { skipAll = v; setSkip(v); }, test, simulate, allowed, chOf, nameOf, cast, screens, get pages() { return pages; }, get mus() { return S.mus; }, lay: n => { top.lastElementChild.src = art(n); top.dataset.n = n; top.classList.add('on'); place(top, n); } };
const hot = window.claude?.hot; hot?.snapshot?.(() => playing ? { d: pack() } : {});
const boot = d => { if (d && d.d && !playing) restore(d.d); }; hot?.ready ? hot.ready(boot) : boot(hot?.data ?? {});
}
