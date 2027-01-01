// Repair My House: the engine. Story text lives in story.js. It grew out of the engines of Take Up and Read, and To See the Stars Again.
{
const $ = i => document.getElementById(i), esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const NAMES = {
  leo: 'Brother Leo', doctor: 'Good John, the doctor', elias: 'Brother Elias', pica: 'Your mother', pietro: 'Your father', guido: 'Bishop Guido', bernard: 'Bernard', giles: 'Giles', innocent: 'Pope Innocent', cardinal: 'Cardinal John', masseo: 'Masseo', juniper: 'Juniper', clare: 'Clare', hugolin: 'Cardinal Hugolin', sultan: 'The Sultan', john: 'John of Greccio', jacoba: 'Lady Jacoba',
  'francis-young': 'Francis, the merchant’s son', 'francis-friar': 'Francis, when he was a friar', 'francis-sick': 'Francis, at the end',
};
const MOTES = { lamp: 'dust', legnano: 'dust', perugia: 'mist', vigil: 'dust', palace: 'gold', crucifix: 'gold', icon: 'gold', robbers: 'snowfew', stone: 'dust', repair: 'dust', popedream: 'gold', chariot: 'ember', palms: 'petal', night: 'gold', supper: 'ember', birds: 'dust', flock: 'dust', snow: 'snow', perdono: 'petal', maidens: 'gold', ship: 'mist', desert: 'dust', thirst: 'dust', fire: 'ember', embers: 'ember', tempted: 'mist', stars: 'gold', greccio: 'gold', laverna: 'mist', ecstasy: 'gold', stigmata: 'gold', vision: 'gold', sun: 'gold', wind: 'dust', velino: 'rain', earth: 'petal', angels: 'gold', transit: 'gold', glory: 'gold', title: 'dust', canticle: 'gold' };
// the texts are typed with straight quotation marks, and printed with proper ones
const curly = s => s.replace(/(^|[\s(\[=>|/«“])"/gm, '$1“').replace(/"/g, '”').replace(/(^|[\s(\[“])'(?=\S)/gm, '$1‘').replace(/'/g, '’'), dress = x => { if (typeof x === 'string') return curly(x); if (x && typeof x === 'object') for (const k in x) x[k] = dress(x[k]); return x; };
for (const k of ['STORY', 'NOTES', 'PICS', 'FACES', 'GIVES', 'PLACES', 'WHAT', 'TUNES', 'FOOT', 'COMMENT', 'SRC', 'CREDITS', 'PEOPLE', 'VERSE']) window[k] = dress(window[k]); window.WORDS.forEach(w => { for (const i of [1, 3, 4]) if (w[i]) w[i] = curly(w[i]); });
const PICS = window.PICS, RATIO = window.RATIO, FACES = window.FACES, FIGS = window.FIGS, FOOT = window.FOOT, FEET = Object.keys(FOOT);
// ---------- compile the script ----------
const dlg = $('dlg'), ops = [], labels = {}, chapters = [], chOf = [];
{
  const L = window.STORY.split('\n');
  const tagsOf = t => { const o = {}; (t || '').split(/\s+/).filter(Boolean).forEach(x => { let m; if (/^[PSC]$/.test(x)) o[x] = 1; else if ((m = x.match(/^(\w+)\+1$/))) (o.inc = o.inc || []).push(m[1]); else if (x.startsWith('if:')) o.if = x.slice(3); else if (x.includes('=')) { const [k, v] = x.split('='); (o.set = o.set || {})[k] = v; } else o[x] = 1; }); return o; };
  const refOf = x => { const m = x.match(/\s*\{\{(.*)\}\}\s*$/); if (!m) return { x }; const v = window.VERSE[m[1]] || [m[1]]; return { x: x.slice(0, m.index), key: m[1], ref: v[0], lang: v[1], la: v[2] || '', en: v[3] || '', by: v[4] || '' }; };
  let foot = '';
  const put = o => { chOf[ops.length] = chapters.at(-1)?.k; if (o.t === 'say' && foot) { o.f = foot; foot = ''; } return ops.push(o) - 1; };
  const run = lines => {
    const ifs = [];
    for (let i = 0; i < lines.length; i++) {
      const s = lines[i].trim(); if (!s) continue; let m;
      if (s.startsWith('@ch ')) { const [k, n, t, p] = s.slice(4).split('|'); chapters.push({ k, n, t, p, at: ops.length }); put({ t: 'ch', k, n, title: t, p }); }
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
      else if ((m = s.match(/^(~~?|=)(\*?)\s*(.*)$/))) put({ t: 'say', voice: m[1] === '=' ? 0 : m[1].length, pen: m[1] === '=', rec: !!m[2], ...refOf(m[3]) });
      else if ((m = s.match(/^([a-z][a-z-]*)(\*?): (.*)$/))) put({ t: 'say', who: m[1], rec: !!m[2], ...refOf(m[3]) });
      else put({ t: 'say', x: s });
    }
  };
  run(L); ops.forEach((o, i) => o.i = i);
}
const SIG = ops.length + ':' + window.STORY.length, SIGS = [SIG];
const PENS = ops.filter(o => o.pen).length, QUIZ = ops.filter(o => o.ask);

// ---------- storage ----------
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('fra.' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('fra.' + k, JSON.stringify(v)); return true; } catch { return false; } } };
const conf = Object.assign({ speed: 3, size: 2, music: 60, fx: 70, auto: 3, feet: 1, who: 1 }, store.get('conf', {}));
if (store.get('sig', '') !== SIG) { store.set('sig', SIG); store.set('chapters', {}); store.set('seen', []); }
const found = new Set(store.get('notes', [])), seen = new Set(store.get('seen', []));

// ---------- state ----------
const fresh = () => ({ pc: 0, v: { P: 0, S: 0, C: 0, same: 0, same_n: 0 }, codex: [], gives: [], lauda: [], quiz: {}, at: '', sl: null, bg: '', mus: '', amb: '', cast: ['', ''], idle: 0, outfit: 'sick', name: 'Francis', ch: 'pro', white: 0 });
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
const pic = $('pic'), body = document.body, [lay0, lay1] = $('bg').children; let top = lay0, fadeT = 0; const own = n => PICS[n] ? n : 'stars', art = n => 'pic/' + own(n) + '.webp', thumb = n => 'pic/t/' + own(n) + '.webp';
const ready = {}; const pre = src => ready[src] = ready[src] || new Promise(r => { const i = new Image(); i.onload = i.onerror = () => r(); i.src = src; });
// The picture fills the screen, and drifts along whatever doesn't fit. Where filling it would cut too much away, the picture melts into a blurred wash of itself.
function place(l, n) {
  const p = PICS[n], r = RATIO[n], W = pic.clientWidth, H = pic.clientHeight, V = H * (H > W ? .76 : .82), im = l.lastElementChild, wash = l.firstElementChild; let w = Math.max(W, H * r); const wide = r < 1.1 ? 1.35 : 2.4;
  if ((p.whole && W > H) || (w / r > H * 1.42 && !(p.fill && W > H))) w = Math.min(H * (p.z || 1.2) * r, Math.max(W, H * r)); else if (w > W * wide && H > W) w = W * wide; let h = w / r; if (w >= W && h >= H && w < W * 1.05 && h < H * 1.05) { w *= 1.06; h *= 1.06; }
  const at = i => [w > W ? (W - w) * p.px[i] / 100 : (W - w) / 2, h > H ? Math.max(H - h, Math.min(0, (V - h) * p.py[i] / 100)) : 0], a = at(0), b = at(1), d = Math.hypot(a[0] - b[0], a[1] - b[1]), tr = q => `translate3d(${q[0].toFixed(1)}px,${q[1].toFixed(1)}px,0)`;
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
// Whoever speaks comes into the frame at the side, Francis on the left and the others on the right, and stays while the talk goes on. The faces themselves never move.
// paintings that already show these people
const SELF = { deathbed: ['francis-sick'], title: ['francis-sick'], transit: ['francis-sick'], descent: ['francis-sick', 'leo'], angels: ['francis-sick'], dead: ['clare'], jacoba: ['jacoba'], baptism: ['pica'], birth: ['pica'], cape: ['francis-young'], cloak: ['francis-young'], feast: ['francis-young'], palace: ['francis-young'], crucifix: ['francis-young'], leper: ['francis-young'], repair: ['francis-young'], robbers: ['francis-young'], monastery: ['francis-young'], spoleto: ['francis-young'], vigil: ['francis-young'], father: ['francis-young', 'pietro'], prison: ['francis-young', 'pica', 'pietro'], bishop: ['guido', 'francis-young', 'pietro'],
  approval: ['innocent', 'francis-friar', 'cardinal'], popedream: ['innocent'], bernard: ['bernard'], company: ['francis-friar'], rome: ['francis-friar'], chariot: ['francis-friar'], birds: ['francis-friar'], flock: ['francis-friar'], fishes: ['francis-friar'], garden: ['francis-friar'], lamb: ['francis-friar'], gubbio: ['francis-friar'], market: ['francis-friar'], mats: ['francis-friar'], mules: ['francis-friar'], dominic: ['francis-friar'], perdono: ['francis-friar'], maidens: ['francis-friar'], night: ['francis-friar'], novice: ['francis-friar'], ecstasy: ['francis-friar'], grotto: ['francis-friar'], stigmata: ['francis-friar', 'leo'], tempted: ['francis-friar'], weary: ['francis-friar'], vision: ['francis-friar'], embers: ['francis-friar'], thirst: [], snow: ['francis-friar', 'leo'], stone: ['francis-friar', 'leo'], hugolin: ['hugolin', 'francis-friar'], sultan: ['sultan', 'francis-friar'], greccio: ['francis-friar'], cave: ['francis-friar'], icon: [], cross: ['francis-friar'],
  gift: ['clare', 'francis-friar'], palms: ['clare', 'guido'], hair: ['clare', 'francis-friar'], supper: ['clare', 'francis-friar'], hut: ['francis-sick'], canticle: ['francis-sick', 'clare'] };
const figOf = id => { const f = id === 'you' ? 'francis-' + S.outfit : id; return SELF[S.bg]?.includes(f) ? '' : f; }, fig = k => 'fig/' + k + '.webp';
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
    if (!s) { s = o.who === 'you' ? 'l' : 'r'; if (s === 'r' && cast.r && k !== 'light' && (cast.l ? !cast.l.k.startsWith('francis-') && cast.l.at < cast.r.at : !augAhead())) s = 'l'; wait = bring(s, k); }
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
const LANG = { la: 'Latin', um: 'Umbrian', it: 'Tuscan', fr: 'old French', '': '' }, LC = { la: 'la', um: 'it', it: 'it', fr: 'fr', '': 'en' }, byWhom = o => o.by ? (o.by === 'Douay' ? 'Douay-Rheims' : o.by) : 'Translated for this game';
const tile = o => '&#8288;' + (o.en ? `<button class="pt" data-r="${o.i}" aria-label="The old words: ${esc(o.ref)}"></button>` : '<span class="pt"></span>'), foots = o => o.f && conf.feet ? `&#8288;<button class="fn" data-f="${o.f}" aria-label="Footnote ${FEET.indexOf(o.f) + 1}: ${esc(FOOT[o.f][1])}">${FEET.indexOf(o.f) + 1}</button>` : '';
const tipHTML = e => { if (e.dataset.r) { const o = ops[+e.dataset.r]; return `<b>${esc(o.ref)}</b>${o.la ? `<p class="la verse" lang="${LC[o.lang]}">${esc(o.la)}</p>` : ''}<p class="pu verse">${esc(o.en)}</p><small>${esc(byWhom(o))}</small>`; } if (e.dataset.h) return `<b>${esc(window.NOTES[e.dataset.h][0])}</b><i>${esc(WHO(e.dataset.h)[0])}</i><small>Click it to read the note, and where it comes from.</small>`; if (e.id === 'name') return `<b>${esc(NAMES[e.dataset.k] || S.name)}</b><p>Portrait: ${esc(FACES[e.dataset.k])}.</p>`; const w = WORD[e.dataset.g]; return `<b>${esc(w[1])}</b>${w[3] ? `<i>${esc(w[3])}</i>` : ''}<p>${esc(w[4])}</p>`; };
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
  const nm = $('name'), who = o.pen ? 'Leo writes' : o.who ? nameOf(o.who) : '', k = o.who ? figOf(o.who) : '', changed = nm.textContent !== who, wait = cue(o); untip();
  nm.textContent = who; nm.hidden = !who; if (k && FACES[k]) nm.dataset.k = k; else delete nm.dataset.k; nm.tabIndex = nm.dataset.k ? 0 : -1; if (changed && who && !instant && !skip && !calm.matches) nm.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, delay: wait * .7, fill: 'backwards' });
  $('panel').classList.toggle('voice', o.voice === 1); $('panel').classList.toggle('whisper', o.voice === 2); $('panel').classList.toggle('pen', !!o.pen); if (o.pen && !instant) sfx('quill', .4); $('panel').classList.remove('solo', 'empty'); $('live').textContent = (who ? who + ': ' : '') + o.x; if (o.h) { o.h.forEach(([, k]) => found.add(k)); store.set('notes', [...found]); }
  pages = o.q ? [o.x] : screens(o.x); type(o, instant, wait);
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

const leader = () => { const { P, S: H, C } = S.v; return C >= P && C >= H ? 'C' : H >= P ? 'S' : 'P'; };
const test = c => { let m; if (c[0] === '!') return !test(c.slice(1)); if ((m = c.match(/^top=([PSC])$/))) return leader() === m[1]; if ((m = c.match(/^(\w+)>=(\d+)$/))) return (+S.v[m[1]] || 0) >= +m[2]; const [k, v] = c.split('='); return v === undefined ? !!S.v[k] : String(S.v[k]) === v; };
const allowed = o => !o.g.if || test(o.g.if);
const apply = (o, p) => { // what a choice does to the state
  if (o.ask) { S.quiz[o.ask] = o.opts.indexOf(p); return; }
  const g = p.g; for (const k of 'PSC') if (g[k]) S.v[k]++; Object.assign(S.v, g.set || {}); (g.inc || []).forEach(k => S.v[k] = (+S.v[k] || 0) + 1);
  if (o.opts.some(q => q.g.rec) && !o.opts.every(q => q.g.rec)) { S.v.same_n++; if (g.rec) S.v.same++; }
};
const give = a => S.gives.includes(a) ? 0 : S.gives.push(a), laud = a => S.lauda.includes(a) ? 0 : S.lauda.push(a);
// plays through the story without showing it, doing what the old books say that he did, so that a reader can start anywhere
function simulate(at) {
  const was = S; S = fresh(); let pc = 0;
  for (let n = 0; pc !== at && n < 1e5; n++) {
    const o = ops[pc]; if (!o) break; let to = pc + 1;
    if (o.pen) { if (!S.codex.includes(pc)) S.codex.push(pc); } else if (o.t === 'jump') to = o.to; else if (o.t === 'if') to = test(o.c) ? to : o.no; else if (o.t === 'ch') S.ch = o.k;
    else if (o.t === 'choice') { if (o.slip) to = o.end; else { const l = o.opts.filter(allowed), p = l.find(p => p.g.rec || p.g.ok) || l[0]; if (o.ask) S.quiz[o.ask] = -1; else apply(o, p); to = p.to; } }
    else if (o.c === 'goto') to = labels[o.a]; else if (o.c === 'francis') S.outfit = o.a; else if (o.c === 'at') S.at = o.a; else if (o.c === 'give') give(o.a); else if (o.c === 'lauda') laud(o.a);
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
  if (o.t === 'say') { if (skip && !seen.has(at) && !skipAll) setSkip(false); mark(); S.pc = at + 1; if (o.pen && !S.codex.includes(at)) S.codex.push(at); show(o); log.push({ w: o.pen ? 'Leo writes' : o.who ? nameOf(o.who) : '', x: o.x, v: o.voice, r: o.rec ? at : -1, f: o.f, h: o.h }); if (log.length > 400) log.shift(); return true; }
  if (o.t === 'choice') { if (o.slip && S.sl?.i === at && S.sl.n >= o.opts.length) { S.sl = null; S.pc = o.end; return false; } setSkip(false); mark(); ask(o); return true; }
  if (o.t === 'jump') { S.pc = o.to; return false; }
  if (o.t === 'if') { S.pc = test(o.c) ? at + 1 : o.no; return false; }
  S.pc = at + 1;
  if (o.t === 'ch') { await chapter(o, g); return false; }
  const a = o.a;
  switch (o.c) {
    case 'bg': await setBg(a); break;
    case 'mus': music(a); break;
    case 'amb': ambient(a); break;
    case 'sfx': sfx(a); break;
    case 'francis': S.outfit = a; break;
    case 'at': S.at = a; register(); break;
    case 'give': if (give(a) && !skip) gave(a); break;
    case 'lauda': if (laud(a) && !skip) sang(a); break;
    case 'hide': for (const s of 'lr') if (cast[s] && a.split(/\s+/).some(x => x === 'all' || figOf(x) === cast[s].k)) leave(s); break;
    case 'note': note(a); break;
    case 'goto': S.pc = labels[a]; break;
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
  S.ch = o.k; clearStage(); register(); cs = copy(S); const st = store.get('chapters', {}); st[o.k] = cs; store.set('chapters', st); setSkip(false);
  realm(o.k); $('c-n').textContent = o.n; $('c-n').hidden = !o.n; $('c-t').textContent = o.title; $('c-p').textContent = o.p; $('live').textContent = `${o.title}. ${o.p}`;
  log.push({ ch: o.title + ', ' + o.p }); const c = $('card'); c.classList.add('on'); sfx('page', .9); preload(o); $('veil').style.opacity = 0; await new Promise(r => { cardGo = r; setTimeout(r, 4200); }); cardGo = null; if (g !== gen) return; c.classList.remove('on');
}
let cardGo = null; $('card').onclick = () => cardGo && cardGo();
async function preload(ch) { // the chapter's pictures and people, then its music, a few at a time
  const i = chapters.findIndex(c => c.k === ch.k), end = chapters[i + 1]?.at ?? ops.length, q = new Set(), m = new Set(), g = gen, fit = S.outfit;
  for (let j = chapters[i].at; j < end; j++) { const o = ops[j]; if (o.c === 'bg') q.add(art(o.a)); else if (o.c === 'francis') S.outfit = o.a; else if (o.c === 'mus' && o.a !== 'off') m.add(o.a); else if (o.who && FIGS[figOf(o.who)]) q.add(fig(figOf(o.who))); } S.outfit = fit;
  const l = [...q]; await Promise.all([0, 1, 2, 3].map(async () => { while (l.length && g === gen) await pre(l.shift()); }));
  if (ctx && conf.music) for (const n of m) { if (g !== gen) return; await fetch('music/' + n + '.mp3').then(r => r.blob()).catch(() => 0); }
}

const mix = s => { let h = 9; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 387420489); return (h ^ h >>> 9) >>> 0; };
function ask(o) {
  const box = $('choices'); waiting = o; box.innerHTML = ''; clearTimeout(autoT);
  if (o.solo) { hush(); clearStage(700); $('panel').classList.remove('empty'); $('panel').classList.add('solo'); const b = document.createElement('button'); b.textContent = o.opts[0].x.replace(/^"|"$/g, ''); $('live').textContent = b.textContent; b.onclick = e => { e.stopPropagation(); choose(o, o.opts[0]); }; $('text').append(b); return; }
  body.classList.add('asking'); if (cast.l?.k.startsWith('francis-') && o.who !== 'you') leave('l');
  if (o.slip) return slipping(o, box);
  show({ x: o.p, q: 1, h: o.h }, true);
  box.classList.toggle('guess', !!o.ask); if (o.ask) { const t = document.createElement('p'); t.textContent = 'What happened next?'; box.append(t); }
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
// what he is wearing: silk, then undyed wool, and then every colour there is
const REALM = {}; chapters.forEach((c, i) => REALM[c.k] = c.n ? i < 7 ? 'cloth' : i < 14 ? 'road' : 'sun' : 'none');
const realm = k => body.dataset.realm = REALM[k] || 'none';
// where he is: the middle of Italy, or the Mediterranean
const coast = (m, cls) => `<path class="land" d="${m.land}"/><path class="riv" d="${m.river}"/>${m.lake ? `<circle class="lake" cx="${m.lake[0]}" cy="${m.lake[1]}" r="1.5"/>` : ''}`;
const pin = (x, y, s = 1) => `<g class="pin" transform="translate(${x} ${y}) scale(${s})"><circle r="6.4"/><circle r="2.7"/></g>`;
function drawing(at) { const p = window.PLACES[at]; if (!p) return ''; const m = window.MAPS[p[0]]; return `<svg viewBox="0 0 100 ${m.h}" aria-hidden="true">${coast(m)}${p[1] == null ? '' : pin(p[1], p[2], p[0] === 'm' ? .8 : 1.15)}</svg>`; }
function register() { const r = $('reg'), p = window.PLACES[S.at]; r.hidden = !p; if (p) { r.className = 'at-' + p[0]; r.innerHTML = drawing(S.at) + `<span><b>${esc(p[3])}</b>${esc(p[4])}</span>`; } }

let slipT = 0; const slipOf = (h, go, ms) => { const s = $('slip'); s.innerHTML = h; s.onclick = e => { e.stopPropagation(); go(); }; s.classList.add('on'); clearTimeout(slipT); slipT = setTimeout(() => s.classList.remove('on'), ms); };
function note(k) { const n = window.NOTES[k]; if (!n) return; const isNew = !found.has(k); found.add(k); store.set('notes', [...found]); if (skip || !isNew || Date.now() < askT) return; slipOf('In the notes<b>' + esc(n[0]) + '</b>', () => openNotes(k), 6500); }
let askT = 0; const over = (h, go) => { askT = Date.now() + 5000; slipOf(h, go, 7500); };
function gave(k) { const g = window.GIVES[k]; over('Given away<b>' + esc(g[0]) + '</b>', openBook); }
function sang(k) { over('Another verse<b>' + esc(window.LAUDA[k][0]) + '</b>', () => openBook('song')); }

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
  $('card').classList.remove('on'); $('veil').style.opacity = 0; $('white').style.opacity = whites[S.white]; $('slip').classList.remove('on'); realm(S.ch); hush(); setCast(S.cast); audio(); music(S.mus || 'off'); ambient(S.amb || 'off'); register(); const were = S.cast; if (S.bg) setBg(S.bg, 1); setCast(were); next();
}
function rewind() { if (back.length < 2) return; clearTimeout(autoT); setAuto(false); setSkip(false); back.pop(); const s = back.pop(), keep = back; log.pop(); gen++; busy = false; const old = S.bg; S = JSON.parse(s); typed = null; pages = []; waiting = null; clearInterval(timer); $('choices').hidden = true; body.classList.remove('asking'); $('white').style.opacity = whites[S.white]; $('veil').style.opacity = 0; register(); music(S.mus || 'off'); ambient(S.amb || 'off'); const were = S.cast; if (S.bg !== old) setBg(S.bg, 1); setCast(were); back = keep; next(); }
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
  const out = [...by].map(([s, n]) => { const [w, t, u] = PEOPLE.src[s]; return s === 'ce' ? '<i>Catholic Encyclopedia</i>, ' + n.map(x => link(CETITLE(x), `“${esc(x)}”`)).join(' and ') : (w ? esc(w) + ', ' : '') + link(u, `<i>${esc(t)}</i>`) + (n.length ? ' ' + n.map(esc).join(' and ') : ''); });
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
// what Leo wrote, as far as it has got
const codex = () => chapters.map(c => { const l = S.codex.filter(i => chOf[i] === c.k).sort((a, b) => a - b); return l.length ? `<section><h3>${c.n ? `<span>${esc(c.n)}</span>` : ''}${esc(c.t)}</h3>${l.map(i => `<p>${esc(ops[i].x)}${ops[i].rec ? tile(ops[i]) : ''}</p>`).join('')}</section>` : ''; }).join('');
// what he has given away, and the song as far as it has been sung
const gifts = () => { const l = Object.keys(window.GIVES).filter(k => S.gives.includes(k)); return l.length ? `<ol class="gifts">${l.map(k => `<li><b>${esc(window.GIVES[k][0])}</b><span>${esc(window.GIVES[k][1])}</span></li>`).join('')}</ol>` : '<p>Nothing yet. He’s still got all of it.</p>'; };
const song = () => { const l = Object.keys(window.LAUDA).filter(k => S.lauda.includes(k)); return l.length ? `<div class="song">${l.map(k => { const v = window.VERSE[window.LAUDA[k][1]]; return `<article><h4>${esc(window.LAUDA[k][0])}</h4><p class="la verse" lang="it">${esc(v[2])}</p><p class="pu verse">${esc(v[3])}</p></article>`; }).join('')}</div>` : ''; };
function openBook(at) {
  const n = S.codex.length, r = S.codex.filter(i => ops[i].rec).length, s = song();
  sheet('Leo’s book', `<h3 style="margin-top:0">What you’ve given away</h3>${gifts()}${s ? `<h3 id="bk-song">The Canticle of Brother Sun</h3><p>It’s often called the first poem in Italian by anybody whose name we know. He made it in the language that they spoke at Assisi. The English beside it is Paschal Robinson’s, from 1906, and in the story it’s this game’s own.</p>${s}` : ''}<h3>What Leo wrote down</h3>` + (n ? `<p>${plural(n, 'line')} so far. ${r === n ? 'The gold Ts mark' : `The ${r} with ${r === 1 ? 'a gold T is' : 'gold Ts are'}`} from the old books, and the rest came out of your choices.</p><div class="codex">${codex()}</div>` : '<p>Nothing yet.</p>'));
  if (at === 'song') $('bk-song')?.scrollIntoView();
}
const runs = l => l.reduce((a, o) => { const z = a.at(-1); if (z && z[0].key === o.key) z[1].includes(o.x) || z[1].push(o.x); else a.push([o, [o.x]]); return a; }, []);
function openOld(at) {
  const by = {}; ops.forEach(o => { if (o.en) (by[chOf[o.i]] = by[chOf[o.i]] || []).push(o); }); const all = ops.filter(o => o.en), l = chapters.filter(c => by[c.k]);
  const b = sheet('The old words', `<p>All ${all.length} of the lines in the story that come out of the old books. ${all.filter(o => o.la).length} of them have the words as they were first written, in Latin, or Umbrian, or Tuscan, or old French. The rest are from books that I could only get in English. If you cover the English, you can try each one yourself, and touch it to see.</p><div class="acts" style="margin:14px 0 0"><button class="btn main" id="l-hide" aria-pressed="false">Cover the English</button>${l.map(c => `<button class="btn" data-j="${c.k}">${esc(c.n || (c.k === 'pro' ? 'Prologue' : 'Epilogue'))}</button>`).join('')}</div><div class="latin">` + l.map(c => `<h3 id="l-${c.k}">${esc((c.n ? c.n + '. ' : '') + c.t)}</h3>` + runs(by[c.k]).map(([o, x]) => `<article${o.la ? '' : ' class="one"'}>${o.la ? `<p class="la verse" lang="${LC[o.lang]}">${esc(o.la)}</p>` : ''}<div class="eng" tabindex="0"><p>${x.map(esc).join('<br>')}</p><p class="pu verse">${esc(o.en)}</p></div><small>${esc(o.ref)}${o.la ? '. ' + { la: 'Latin', um: 'Umbrian', it: 'Tuscan', fr: 'Old French' }[o.lang] : ''}. ${esc(o.by ? 'English: ' + byWhom(o) : byWhom(o))}</small></article>`).join('')).join('') + `</div><h3>Where it comes from</h3><p>The larger English is what the story says, and it’s often shortened. The smaller English is a whole translation. Where there’s a name under it, it is an old one that is out of copyright, and the rest were made for this game. All the books are in the credits. <button class="link" id="l-cred">See the credits</button></p>`);
  $('l-cred').onclick = () => openCredits('old'); $('l-hide').onclick = e => { const on = b.querySelector('.latin').classList.toggle('cover'); b.querySelectorAll('.eng.seen').forEach(x => x.classList.remove('seen')); e.target.textContent = on ? 'Show the English' : 'Cover the English'; e.target.setAttribute('aria-pressed', on); };
  b.querySelectorAll('[data-j]').forEach(e => e.onclick = () => $('l-' + e.dataset.j).scrollIntoView({ block: 'start' })); const show = e => { const x = e.target.closest('.eng'); if (x && (e.type === 'click' || e.key === 'Enter')) x.classList.add('seen'); }; b.querySelector('.latin').onclick = show; b.querySelector('.latin').onkeydown = show;
  if (at) $('l-' + at)?.scrollIntoView({ block: 'start' });
}
function openMap() {
  const here = playing && window.PLACES[S.at], M = window.MAPS, num = k => chapters.find(c => c.k === k)?.n || '';
  const chart = (k, t) => `<figure class="chart m-${k}"><svg viewBox="0 0 100 ${M[k].h}" role="img" aria-label="${t}">${coast(M[k])}${M[k].hill || ''}${here ? (q => q && q[1] != null ? pin(q[1], q[2], k === 'm' ? .42 : .5) : '')(k === 'a' ? M.a.at[S.at] && ['a', ...M.a.at[S.at]] : here[0] === k ? here : null) : ''}${M[k].names.map(([n, x, y, s, d = 0]) => `<circle class="dot" cx="${x}" cy="${y}" r=".8"/><text x="${x + s * 1.9}" y="${y + 1.15 + d}"${s < 0 ? ' text-anchor="end"' : ''}>${esc(n)}</text>`).join('')}</svg><figcaption>${t}</figcaption></figure>`;
  sheet('The map', `<p>${here ? `You are ${here[1] == null ? 'on the road' : 'where the gold ring is'}. ` : ''}He walked nearly everywhere. When he couldn’t walk any more they gave him a donkey.</p><div class="charts">${chart('i', 'The middle of Italy')}<div>${chart('a', 'Assisi, and the plain below it')}${chart('m', 'The sea that he crossed')}</div></div><div class="where">${window.WHAT.map(([t, on, l]) => `<section${here && on.includes(S.at) ? ' class="here"' : ''}><h3>${esc(t)}</h3><ul>${l.map(([n, x, c]) => `<li><b>${esc(n)}</b>${esc(x)}<small>Chapter ${num(c)}</small></li>`).join('')}</ul></section>`).join('')}</div><p class="dim">The coasts and the rivers are as they are now. In his time the sea came further in, at Pisa and at Ravenna.</p>`);
}
function openLog() { const b = sheet('History', '<div class="log">' + (log.length ? log.map(l => l.ch ? `<p class="ch">${esc(l.ch)}</p>` : l.c ? `<p class="ch">You chose: ${esc(l.c)}${l.y ? ` It came out as: ${esc(l.y)}` : ''}</p>` : `<p class="${l.v ? 'vx' : ''}">${l.w ? `<b>${esc(l.w)}</b>` : ''}${gloss(l.x, 0, l.h)}${l.r >= 0 ? tile(ops[l.r]) : ''}${foots(l)}</p>`).join('') : '<p>Nothing yet.</p>') + '</div>'); dlg.scrollTop = dlg.scrollHeight; }
const COVER = { pro: 'deathbed', c1: 'cloak', c2: 'legnano', c3: 'palace', c4: 'leper', c5: 'crucifix', c6: 'bishop', c7: 'repair', c8: 'bernard', c9: 'popedream', c10: 'chariot', c11: 'hair', c12: 'birds', c13: 'snow', c14: 'sultan', c15: 'mats', c16: 'greccio', c17: 'stigmata', c18: 'canticle', c19: 'transit', epi: 'dead' };
function openChapters() { const st = store.get('chapters', {}); const b = sheet('Chapters', `<p>Start anywhere. If you haven't played up to a chapter yet, the game assumes that you did, and did what the old books say he did.</p><div class="grid">` + chapters.map(c => `<button class="cell" data-k="${c.k}"><img alt="" loading="lazy" src="${thumb(COVER[c.k])}"><span><b>${esc((c.n ? c.n + '. ' : '') + c.t)}</b>${esc(c.p)}${st[c.k] ? '<br>Played' : ''}</span></button>`).join('') + '</div>'); b.querySelectorAll('[data-k]').forEach(e => e.onclick = () => startChapter(e.dataset.k)); }
function openSaves(can) {
  const sv = store.get('slots', []); const when = t => new Date(t).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
  const cell = (d, i) => `<div class="cell">${d ? `<img alt="" src="${thumb(PICS[d.s.bg] ? d.s.bg : COVER[d.s.ch])}">` : ''}<span><b>${i < 0 ? 'Where you left off' : 'Slot ' + (i + 1)}</b>${d ? esc(chT(d.s.ch)) + '<br>' + esc(when(d.t)) + '<br><i>' + esc(d.b) + '…</i>' : 'Empty'}</span><div class="row">${i >= 0 && can ? `<button data-s="${i}">${d ? 'Save over this' : 'Save here'}</button>` : ''}${d ? `<button data-l="${i}">Load</button>` : ''}</div></div>`;
  const a = store.get('auto', null); const b = sheet(can ? 'Save or load' : 'Saved games', `<p>The game keeps your place by itself, in this browser. Slots are for keeping more than one.</p><div class="grid">${a ? cell(a, -1) : ''}${[0, 1, 2, 3, 4, 5].map(i => cell(sv[i], i)).join('')}</div>`);
  b.querySelectorAll('[data-s]').forEach(e => e.onclick = () => { sv[+e.dataset.s] = pack(); if (store.set('slots', Array.from({ length: 6 }, (_, i) => sv[i] || null))) openSaves(can); else e.textContent = 'This browser would not save it'; });
  b.querySelectorAll('[data-l]').forEach(e => e.onclick = () => { const i = +e.dataset.l; log = []; restore(i < 0 ? a : sv[i]); });
}
const seenAt = {}; { let k = ''; ops.forEach(o => { if (o.t === 'ch') k = o.k; else if (o.c === 'bg' && !(o.a in seenAt)) seenAt[o.a] = k; }); }
// quotations are marked >like this< in the texts, and a quotation that runs to the end isn't closed
const quoted = x => esc(x).replace(/&#62;((?:(?!&#60;).)+)(?:&#60;|$)/gs, (m, q) => '<q>' + q.replace(/“/g, '‘').replace(/”/g, '’') + '</q>');
const cite = (k, page) => { const [w, t, y, u] = window.SRC[k]; return `<small>${esc(w)}, <a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>${y ? ' (' + esc(y) + ')' : ''}${page ? ', ' + esc(page) : ''}</small>`; };
const says = (l, about) => l.map(([a, k, x, ...more]) => `<blockquote>${about ? `<i>${{ P: 'About this painting', A: 'About the painter', S: 'About the scene' }[a]}</i>` : ''}<b>${esc(window.SRC[k][0])}</b><p>${quoted(x)}</p>${cite(k, about ? '' : a)}${more.map(m => cite(m)).join('')}</blockquote>`).join('');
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
    ['old', 'The old books', `<p>Most of what we know about him was written down within eighty years of his death. The story, and the lines with a gold T, come from these.</p>${list(C.old)}`],
    ['sultan', 'Egypt', `<p>What was written about the Sultan, by people who were there, or who had talked to them.</p>${list(C.sultan)}`],
    ['quoted', 'Commentary', `<p>These are the writers who are quoted or summed up in the footnotes, and on the cards for the paintings.</p>${list(C.quoted)}`],
    ['notes', 'The notes', `<p>Each note says which of the old books it comes from. These are the other things that they use.</p>${list(C.notes)}`],
    ['pics', 'Paintings', `<p>${C.order.length} pictures, by artist. The title goes to the page on Wikimedia Commons that the picture came from. All of the works are in the public domain, and so are the photographs, unless there’s a licence beside them. They have been trimmed, and made smaller.</p><dl class="cites">${[...by].map(([a, l]) => `<div><dt>${esc(up(a))}</dt>${l.map(work).join('')}</div>`).join('')}</dl>`],
    ['faces', 'Portraits', `<p>Whose face each person is wearing. The portraits have been cut out of their backgrounds, and some of them have been turned to face the other way.</p><dl class="cites">${Object.entries(C.faces).map(([k, [a, t, y, w, u, l, b]]) => `<div><dt>${esc(NAMES[k] || up(k))}</dt><dd>${esc(up(a))}. ${away(u, `<i>${esc(t)}</i>`)}, ${esc(y)}. ${esc(end(w))}${l || b ? ` <small>${(b ? `Photograph by ${esc(b)}` : '') + (b && l ? ', ' : '') + (l ? away(C.lic[l], l) : '')}.</small>` : ''}</dd></div>`).join('')}</dl>`],
    ['music', 'Music', `<p>The pieces are shortened, and arranged for the instruments in this game. Where a tune came with an SA licence, the arrangement is passed on under the same one.</p>${list(C.music)}`],
    ['type', 'Lettering and ornament', `${list(C.type)}<p>The borders are drawn for this game. They’re what he is wearing: first silk, and then undyed wool and a cord with three knots in it. After that there is glass mosaic, with the sun, the moon, the wind, the water, the fire and the earth out of his song. The pink stone is from Mount Subasio, which Assisi is built of, and the discs of marble are like the floors that the Roman marble-workers made in his time.</p>`]];
  const b = sheet('Credits', `<p>Every painting, book and piece of music in the game, and where each one came from.</p><nav class="acts jump" aria-label="Parts of the credits">${parts.map(([k, t]) => `<button class="btn" data-j="${k}">${t}</button>`).join('')}</nav>` + parts.map(([k, t, x]) => `<h3 id="cr-${k}" tabindex="-1">${t}</h3>${x}`).join(''));
  const go = k => { const h = $('cr-' + k); h.scrollIntoView(); h.focus({ preventScroll: true }); }; b.querySelectorAll('[data-j]').forEach(e => e.onclick = () => go(e.dataset.j)); if (to) go(to);
}
const gap = x => esc(x.replace(/_/g, ' '));
function openFoot(k) { // the old words, with the English under every word, what it means, and what has been said about it
  const [ref, t, lines, mean, src, lang] = FOOT[k], i = FEET.indexOf(k), v = window.VERSE[ref];
  const b = sheet(t, `<p class="ref">${esc(v[0])}. ${{ la: 'Latin', um: 'Umbrian', it: 'Tuscan', fr: 'Old French' }[lang]}</p><div class="inter" lang="${LC[lang]}">${lines.map(l => `<p>${l.map(([a, e]) => `<span>${gap(a)}<i lang="en">${gap(e)}</i></span>`).join(' ')}</p>`).join('')}</div>
  <h3>What it means</h3><p>${gloss(mean)}</p>${src.length ? `<h3>Commentary</h3><div class="says">${says(src.map(([a, g, x]) => [g, a, x]))}</div>` : ''}
  <div class="acts"><button class="btn main" id="f-go">Back</button>${i ? '<button class="btn" id="f-prev">The one before</button>' : ''}${i < FEET.length - 1 ? '<button class="btn" id="f-next">The next one</button>' : ''}<button class="btn" id="f-all">All the footnotes</button></div><p class="dim">You can turn the footnotes off in the menu.</p>`);
  $('f-go').onclick = () => dlg.close(); $('f-all').onclick = openFeet; if ($('f-prev')) $('f-prev').onclick = () => openFoot(FEET[i - 1]); if ($('f-next')) $('f-next').onclick = () => openFoot(FEET[i + 1]);
}
function openFeet() {
  const at = {}; ops.forEach(o => { if (o.f) at[o.f] = chOf[o.i]; });
  const b = sheet('Footnotes', `<p>${FEET.length} famous lines, in the words that they were first written in, with the English under each word, and what they mean. Each one is marked with its number in the story.</p><ol class="feet">${FEET.map((k, i) => { const f = FOOT[k]; return `<li><button data-foot="${k}"><b>${i + 1}. ${esc(f[1])}</b><span lang="${LC[f[5]]}">${gap(f[2][0].map(w => w[0]).join(' '))}</span><small>${esc(window.VERSE[f[0]][0])}</small></button></li>`; }).join('')}</ol>`);
}
function openPics() {
  const l = Object.keys(seenAt); const b = sheet('Pictures', `<p>${l.length} pictures. ${window.OFHIM.filter(k => seenAt[k]).length} of them were painted about him. The rest stand in for things that nobody painted, and say so.</p><div class="grid">` + l.map(k => `<button class="cell" data-p="${k}"><img alt="" loading="lazy" src="${thumb(k)}"><span><b>${esc(PICS[k].t)}</b>${esc(PICS[k].a)}, ${esc(PICS[k].y)}</span></button>`).join('') + `</div><h3>The people</h3><p>Thomas of Celano, who had met him, says what Francis looked like. He was small, and dark, and thin, with a long cheerful face and black eyes, and he hadn’t got much of a beard. Ribera’s Saint Francis is near enough, and he wears that one while he’s a friar. Hardly any of the others ever had a portrait, so they’re wearing other people’s faces. Most of the friars really were friars, and the painters didn’t write down which.</p><div class="faces">` + Object.keys(FACES).map(k => `<div><img alt="" loading="lazy" src="${fig(k)}"><p><b>${esc(NAMES[k])}</b>${esc(FACES[k][0].toUpperCase() + FACES[k].slice(1))}</p></div>`).join('') + `</div><h3>Rights</h3><p>All of the paintings are old enough to be in the public domain. The credits say where the picture of each one came from, and who took the photograph. <button class="link" id="g-cred">See the credits</button></p>`);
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
  sheet('How to play', `<p>You are Francis of Assisi. You’re forty-four, and you can’t see, and you’re dying, and Brother Leo is writing it all down. Click the page, or press Space, to read on. When there are choices, click one, or press its number.</p>
  <h3>What your choices do</h3><p>They don’t change what happened. That was eight hundred years ago. They change what you say about it, and what Leo puts down, and who comes to meet you at the end. When the strip at the foot of the screen turns into a white page, he’s writing.</p>
  <h3>Poverty, Simplicity and Charity</h3><p>He wrote a greeting once to six ladies, as a knight would. These are three of them. Poverty gives things away. Simplicity is the sister of Queen Wisdom, and it’s the kind of wisdom that a clever person can miss. Charity does what people need. Your choices lean one way or another, and the last scene depends on which you leaned on most. There are three.</p>
  <h3>What you give away</h3><p>He starts with nearly everything, and the book keeps a list of how he gets rid of it. Open it at any time with the Book button. The border at the top of the page is what he’s wearing.</p>
  <h3>The song</h3><p>Towards the end he makes a song, and he doesn’t make it all at once. The verses go into the book as you come to them, in his own words.</p>
  <h3>What happened next?</h3><p>Now and then the story stops and asks you. These are all things that he really did, or that the old books say he did, and a good many of them are hard to believe. You get one guess. A wrong answer doesn’t change anything. Your score is on the last page.</p>
  <h3>The gold T</h3><p>A gold T <span class="pt"></span> after a line means that it’s in the old books. Touch it, or press L, to see where, and the words that it was written in if I could get them. It’s the Greek letter tau, and it’s how he used to sign his letters. Lines without one are invented, or tell what happens in other words. The notes say which is which.</p>
  <h3>The small numbers</h3><p>A number like <button class="fn" data-f="soror">1</button> means that the line is one of the famous ones. Click it, or press F, to see the old words with the English under every one, and what they mean. If you’d sooner not have them, turn them off in the menu. <button class="link" id="h-feet">See all the footnotes</button></p>
  <h3>The names</h3><p>People and places with a solid line under them have a note. Click one, or press P, to see who it was, and what became of them. <button class="link" id="h-who">See the people and places</button></p>
  <h3>The map</h3><p>The small map in the corner shows where you are. Click it, or press M, to see it properly. <button class="link" id="h-map">See the map</button></p>
  <h3>The buttons</h3><p>Back undoes a line or a choice. Auto turns the pages for you. Skip races through what you have already read. Escape opens the menu.</p>
  <h3>The words</h3><p>Words that may need explaining are underlined with dots, like ${gloss('breviary')}. Hold the pointer over one, or tap it.</p>
  <h3>The old words</h3><p>Every line that the game quotes is listed by chapter. You can cover up the English. <button class="link" id="h-lat">See the old words</button></p>
  <h3>The paintings</h3><p>Click the picture frame in the top corner, or press H, to see the whole of the painting, who made it and when, where it hangs, and a short commentary. Hold the pointer over a speaker’s name to see whose portrait it is. <button class="link" id="h-pics">See the pictures</button></p>
  <h3>Music</h3><p>Each place has its own. There are dances, and troubadour songs that he could have known, and chants, some of them written for his feast within a few years of his death. The rest is new, for the instruments that they had. The tune on the title page is the one that his song is sung to in English. <button class="link" id="h-mus">See the list of the music</button></p>
  <h3>Sources</h3><p>He left some writings of his own, and the people who had known him wrote down a good deal. The main books here are the two Lives by Thomas of Celano, the Three Companions, the stories that Leo and the others wrote down, and Saint Bonaventure. The <i>Little Flowers</i> is later, and the notes say when something is only in there. The writers quoted in the footnotes and on the cards for the paintings are named there, with links. Everything else is in the credits. <button class="link" id="h-cred">See the credits</button></p>`);
  $('h-cred').onclick = () => openCredits(); $('h-who').onclick = () => openPeople();
  $('h-mus').onclick = openMusic; $('h-feet').onclick = openFeet; $('h-lat').onclick = () => openOld(); $('h-pics').onclick = openPics; $('h-map').onclick = openMap;
}
const KIND = { new: 'New', med: 'Medieval', chant: 'Gregorian chant', later: 'A hymn tune' };
function openMusic() {
  const cur = S.mus, T = window.TUNES, n = k => T.filter(t => t[2] === k).length, card = t => `<p${playing && t[0] === cur ? ' class="now"' : ''}><b>${esc(t[1])}</b><span>${KIND[t[2]]}. ${playing && t[0] === cur ? 'Playing now' : esc(t[3])}.</span>${t[4] ? gloss(t[4]) : ''}</p>`;
  const at = k => T.findIndex(t => t[0] === k), cut = [0, at('stones'), at('sea'), T.length], part = (h, x, i) => `<h3>${h}</h3><p>${x}</p><div class="tunes">${T.slice(cut[i], cut[i + 1]).map(card).join('')}</div>`;
  sheet('Music', `<p>${T.length} pieces, in the order you meet them. ${n('chant')} are chants, ${n('med')} are medieval songs and dances, and ${n('new')} are new. The computer plays all of them, on recorded notes of voices without words, and of real instruments.</p>`
    + part('Silk', 'His room at the end, and the time when he was rich.', 0)
    + part('Undyed wool', 'Stones, and brothers, and the road.', 1)
    + part('Every colour', 'From Egypt to the great church.', 2)
    + `<h3>Where it comes from</h3><p>Every tune that wasn’t written for this game is in the credits, with the people who wrote it out. <button class="link" id="u-cred">See the credits</button></p>`);
  $('u-cred').onclick = () => openCredits('music');
}
// how many times he knew what happened next
function score() {
  const got = QUIZ.filter(o => S.quiz[o.ask] >= 0), ok = o => o.opts.find(p => p.g.ok), yes = o => o.opts[S.quiz[o.ask]] === ok(o), n = got.filter(yes).length; if (!got.length) return '';
  const say = n === got.length ? 'Every one. Leo thinks that you must have been there.' : n >= got.length * .75 ? 'You’d have made a good friar, or else a good biographer.' : n >= got.length * .5 ? 'He surprised you about as often as he surprised everybody else.' : 'He surprised you nearly every time. His father would have known just how you feel.';
  return `<h3>What happened next</h3><p class="score"><b>${n}</b> out of ${got.length}</p><p>That’s how many of them you got right. ${say}${got.length < QUIZ.length ? ` You skipped ${plural(QUIZ.length - got.length, 'question')}, and they aren’t counted.` : ''}</p><ol class="cites sins">${got.map(o => `<li class="${yes(o) ? 'yes' : 'no'}"><b>${esc(ok(o).x)}</b><small>${esc(o.at)}${yes(o) ? '' : `. You said: ${esc(o.opts[S.quiz[o.ask]].x)}`}</small></li>`).join('')}</ol>`;
}
function finish() {
  S.done = 1; back = []; const v = S.v, best = leader(); store.set('auto', null); store.set('seen', [...seen]); store.set('finished', 1);
  sheet('The end of the road', `<div class="virt"><div><b>${v.P}</b>Poverty</div><div><b>${v.S}</b>Simplicity</div><div><b>${v.C}</b>Charity</div></div>
  <p>${{ P: 'It was Lady Poverty who came to meet you, because you leaned on her most.', S: 'It was Simplicity who came to meet you, because you leaned on her most.', C: 'It was Lady Charity who came to meet you, because you leaned on her most.' }[best]} There are two others.</p>
  ${v.same_n ? `<p>The old books say what he did or said at ${v.same_n} of the places where you had a choice. You did the same ${plural(v.same, 'time')}.${S.filled ? ' The chapters that you skipped were filled in from the books.' : ''}</p>` : ''}
  ${score()}<h3>What you gave away</h3>${gifts()}<h3>The song</h3>${song() || '<p>You didn’t get as far as the song.</p>'}<h3>What Leo wrote down</h3><p>The lines with a gold T are from the old books. The others are yours.</p><div class="codex">${codex()}</div>
  <div class="acts"><button class="btn main" id="f-again">Begin again</button><button class="btn" id="f-ch">Chapters</button><button class="btn" id="f-lat">The old words</button><button class="btn" id="f-rec">Notes (${found.size} of ${Object.keys(window.NOTES).length})</button><button class="btn" id="f-t">Title page</button></div>`);
  $('f-again').onclick = begin; $('f-ch').onclick = openChapters; $('f-lat').onclick = () => openOld(); $('f-rec').onclick = () => openNotes(); $('f-t').onclick = () => { dlg.close(); toTitle(); };
}
function toTitle() { gen++; pages = []; clearStage(0); playing = false; busy = false; waiting = null; typed = null; clearInterval(timer); clearTimeout(autoT); $('choices').hidden = true; $('card').classList.remove('on'); $('title').hidden = false; $('sharing').hidden = false; body.dataset.realm = 'none'; if (S.done) S = fresh(); music('lasst'); ambient('off'); titleState(); }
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
  if (k === 'p' || k === 'P') { const f = $('text').querySelector('.hi'); return f && openWho(f.dataset.h); }
  if (k === 'f' || k === 'F') { const f = $('text').querySelector('.fn'); return f && openFoot(f.dataset.f); }
  if (k === 'l' || k === 'L') { const p = $('text').querySelector('.pt[data-r]'); return p && (tipFor === p ? untip() : tip(p)); }
  if (/^[1-9]$/.test(k) && waiting) return $('choices').querySelectorAll('button:not(:disabled)')[k - 1]?.click();
  if ((k === ' ' || k === 'Enter') && document.activeElement?.closest?.('#choices,#bar,#slip,#lab,#reg,#name,.pt,.fn,.hi')) return;
  if (k === ' ' || k === 'Enter' || k === 'ArrowRight') { e.preventDefault(); audio(); next(); } if (k === 'ArrowLeft') rewind();
  if ((k === 'ArrowDown' || k === 'ArrowUp') && waiting) { e.preventDefault(); const c = [...$('choices').querySelectorAll('button:not(:disabled)')], i = c.indexOf(document.activeElement); c[(i + (k === 'ArrowDown' ? 1 : c.length + (i < 0 ? 0 : -1))) % c.length]?.focus(); }
});
size(); titleState();
window.GAME = { QUIZ, mix, score, finish, openWho, openPeople, openBook, openMap, openMusic, openHow, openCredits, openNotes, openPics, openFeet, openOld, openMenu, openWords, openChapters, refs, WHO, conf, openFoot, openPic, refoot, FEET, ops, chapters, labels, get S() { return S; }, next, choose, get waiting() { return waiting; }, enter, startChapter, set skipAll(v) { skipAll = v; setSkip(v); }, test, simulate, allowed, chOf, nameOf, cast, screens, get pages() { return pages; }, get mus() { return S.mus; }, lay: n => { top.lastElementChild.src = art(n); top.dataset.n = n; top.classList.add('on'); place(top, n); } };
const hot = window.claude?.hot; hot?.snapshot?.(() => playing ? { d: pack() } : {});
const boot = d => { if (d && d.d && !playing) restore(d.d); }; hot?.ready ? hot.ready(boot) : boot(hot?.data ?? {});
}
