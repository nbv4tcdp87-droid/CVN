// To See the Stars Again: the engine. Story text lives in story.js. It grew out of the engine of Take Up and Read.
{
const $ = i => document.getElementById(i), esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const NAMES = {
  antonia: 'Antonia, your daughter', jacopo: 'Jacopo, your son', virgil: 'Virgil', beatrice: 'Beatrice', charon: 'Charon', homer: 'Homer', minos: 'Minos', francesca: 'Francesca', ciacco: 'Ciacco', argenti: 'Somebody in the mud', farinata: 'Farinata', cavalcante: 'Cavalcante', pier: 'The tree', brunetto: 'Ser Brunetto', nicholas: 'A pair of feet', malacoda: 'Badtail', ulysses: 'Ulysses', guido: 'Guido da Montefeltro', bocca: 'A head in the ice', ugolino: 'Count Ugolino', friar: 'Friar Alberigo',
  cato: 'The old man', casella: 'Casella', manfred: 'Manfred', belacqua: 'Belacqua', buonconte: 'Buonconte', pia: 'Pia', sordello: 'Sordello', oderisi: 'Oderisi', sapia: 'Sapia', marco: 'Marco', siren: 'The siren', adrian: 'Pope Adrian', statius: 'Statius', forese: 'Forese', arnaut: 'Arnaut Daniel', matelda: 'The lady',
  piccarda: 'Piccarda', aquinas: 'Thomas Aquinas', bonaventure: 'Bonaventure', cacciaguida: 'Cacciaguida', damian: 'Peter Damian', benedict: 'Benedict', peter: 'Saint Peter', james: 'Saint James', john: 'Saint John', adam: 'Adam', bernard: 'Saint Bernard', boccaccio: 'The man from Florence',
  plutus: 'Plutus', capaneus: 'Capaneus', bush: 'A bush', flatterer: 'Somebody in the filth', vanni: 'Vanni Fucci', ciampolo: 'A man from Navarre', bertran: 'Bertran de Born', adamo: 'Master Adam', sinon: 'Sinon', nimrod: 'Nimrod', nino: 'Judge Nino', currado: 'Currado', guidod: 'Guido del Duca', hugh: 'Hugh Capet', bonagiunta: 'Bonagiunta', guinizelli: 'Guido Guinizelli', justinian: 'Justinian', charles: 'Charles Martel', cunizza: 'Cunizza', folco: 'Folco',
  'dante-old': 'Dante at Ravenna', 'dante-pilgrim': 'Dante on the road',
};
const MOTES = { barque: 'mist', wind: 'dust', rain: 'rain', dis: 'ember', tombs: 'ember', sand: 'ember', flames: 'ember', fire: 'ember', firewall: 'ember', ice: 'snow', dore: 'snowfew', courtois: 'snowfew', storm: 'rain', beatrice: 'petal', procession: 'petal', ascent: 'gold', sun: 'gold', aquinas: 'gold', light: 'gold', vision: 'gold', sunburst: 'gold', rose: 'gold', rose2: 'gold', rosa: 'gold', saturn: 'gold', mercury: 'gold', venus: 'gold', simoniac: 'ember', smoke: 'mist', angelus: 'dust', river: 'gold', eagle: 'gold', ladder: 'gold', triumph: 'gold', wall: 'dust' };
// the texts are typed with straight quotation marks, and printed with proper ones
const curly = s => s.replace(/(^|[\s(\[=>|/«“])"/gm, '$1“').replace(/"/g, '”').replace(/(^|[\s(\[“])'(?=\S)/gm, '$1‘').replace(/'/g, '’'), dress = x => { if (typeof x === 'string') return curly(x); if (x && typeof x === 'object') for (const k in x) x[k] = dress(x[k]); return x; };
for (const k of ['STORY', 'NOTES', 'PICS', 'FACES', 'ASKS', 'PLACES', 'MAP', 'TUNES', 'FOOT', 'COMMENT', 'SRC', 'CREDITS', 'POLITICS', 'MYTHS']) window[k] = dress(window[k]); window.WORDS.forEach(w => { for (const i of [1, 3, 4]) if (w[i]) w[i] = curly(w[i]); });
const PICS = window.PICS, RATIO = window.RATIO, FACES = window.FACES, FIGS = window.FIGS, FOOT = window.FOOT, FEET = Object.keys(FOOT);
// ---------- compile the script ----------
const dlg = $('dlg'), ops = [], labels = {}, chapters = [], chOf = [], TRIALS = {};
{
  const L = window.STORY.split('\n');
  const tagsOf = t => { const o = {}; (t || '').split(/\s+/).filter(Boolean).forEach(x => { let m; if (/^[FSC]$/.test(x)) o[x] = 1; else if ((m = x.match(/^(\w+)\+1$/))) (o.inc = o.inc || []).push(m[1]); else if (x.startsWith('if:')) o.if = x.slice(3); else if (x.includes('=')) { const [k, v] = x.split('='); (o.set = o.set || {})[k] = v; } else o[x] = 1; }); return o; };
  const refOf = x => { const m = x.match(/\s*\{\{(.*)\}\}\s*$/); if (!m) return { x }; const q = m[1].match(/^(Inf|Pur|Par)(\d+)\.(\d+)(?:-(\d+))?$/); if (!q) return { x: x.slice(0, m.index), ref: m[1] }; const v = window.VERSE[m[1]]; return { x: x.slice(0, m.index), ref: { Inf: 'Inferno ', Pur: 'Purgatorio ', Par: 'Paradiso ' }[q[1]] + q[2] + '.' + q[3] + (q[4] ? ' to ' + q[4] : ''), la: v[0], en: v[1] }; };
  let trial = '', foot = '';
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
      else if (s.startsWith('@')) { m = s.match(/^@(\S+)\s*(.*)$/); if (m[1] === 'trial') trial = m[2] === 'off' ? '' : m[2]; put({ t: 'cmd', c: m[1], a: m[2] }); }
      else if (/^:\w+$/.test(s)) labels[s.slice(1)] = ops.length;
      else if (s.startsWith('?')) {
        const q = { t: 'choice', trial: s.startsWith('??') && trial, slip: s.startsWith('?!'), opts: [] }; let p = s.replace(/^\?[?!#]?\s*/, ''); if (s.startsWith('?#')) [q.sin, q.at, p] = p.split('|');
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
const PENS = ops.filter(o => o.pen).length, SINS = ops.filter(o => o.sin);

// ---------- storage ----------
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('stelle.' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('stelle.' + k, JSON.stringify(v)); return true; } catch { return false; } } };
const conf = Object.assign({ speed: 3, size: 2, music: 60, fx: 70, auto: 3, feet: 1, who: 1, myth: 1 }, store.get('conf', {}));
if (store.get('sig', '') !== SIG) { store.set('sig', SIG); store.set('chapters', {}); store.set('seen', []); }
const found = new Set(store.get('notes', [])), seen = new Set(store.get('seen', []));

// ---------- state ----------
const fresh = () => ({ pc: 0, v: { F: 0, S: 0, C: 0, recs: 0, same: 0, same_n: 0 }, reg: [], codex: [], asks: [], sins: {}, at: 'none', ps: -1, sl: null, bg: '', mus: '', amb: '', cast: ['', ''], idle: 0, outfit: 'old', name: 'Dante', ch: 'pro', trial: '', white: 0 });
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
// Whoever speaks comes into the frame at the side, Dante on the left and the others on the right, and stays while the talk goes on. The faces themselves never move.
// paintings that already show these people
const SELF = { petarlini: ['dante-old'], writing: ['dante-old'], evening: [], sending: ['beatrice'], hellgate: ['dante-pilgrim', 'virgil'], charon: ['dante-pilgrim', 'virgil', 'charon'], poets: ['dante-pilgrim', 'virgil', 'homer'], scheffer: ['dante-pilgrim', 'virgil', 'francesca'], reading: ['francesca'], barque: ['dante-pilgrim', 'virgil', 'argenti'], tombs: [], caiaphas: ['dante-pilgrim', 'virgil'], dore: ['ugolino'], ugolino: ['ugolino'], manfred: [], pia: [], envious: ['dante-pilgrim', 'virgil', 'sapia'], statius: ['dante-pilgrim', 'virgil'], matelda: ['matelda', 'dante-pilgrim'], beatrice: ['beatrice', 'dante-pilgrim'], procession: ['beatrice', 'dante-pilgrim'], ascent: ['beatrice', 'dante-pilgrim'], piccarda: ['dante-pilgrim', 'beatrice'], sorbi: ['piccarda'], peter: ['peter'], james: ['james'], john: ['john'], bernard: ['bernard'], aquinas: ['aquinas'], death: ['dante-old'], convent: ['antonia'], plutus: ['dante-pilgrim', 'virgil', 'plutus'], bertran: ['dante-pilgrim', 'virgil', 'bertran'], holiday: ['dante-pilgrim', 'beatrice'], deathdream: ['dante-pilgrim', 'beatrice'], gatti: ['dante-pilgrim'], justinian: ['justinian'] };
const figOf = id => { const f = id === 'you' ? 'dante-' + S.outfit : id; return SELF[S.bg]?.includes(f) ? '' : f; }, fig = k => 'fig/' + k + '.webp';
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
    if (!s) { s = o.who === 'you' ? 'l' : 'r'; if (s === 'r' && cast.r && k !== 'light' && (cast.l ? !cast.l.k.startsWith('dante-') && cast.l.at < cast.r.at : !augAhead())) s = 'l'; wait = bring(s, k); }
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

// ---------- people and politics ----------
const POL = window.POLITICS, MYTH = window.MYTHS, WHO = k => POL.who[k] || MYTH.who[k]; for (const [k, ch, m] of [...POL.marks, ...MYTH.marks]) { const o = ops.find((o, i) => chOf[i] === ch && (o.t === 'say' ? o.x : o.t === 'choice' ? o.p : '')?.includes(m)); if (o) (o.h = o.h || []).push([m, k]); }
// ---------- words ----------
const WORD = {}, alts = []; window.WORDS.forEach(w => { WORD[w[0]] = w; w[2].split('|').forEach(p => alts.push([p.replace(/'/g, '’'), w[0]])); }); alts.sort((a, b) => b[0].length - a[0].length);
let findWords = null; try { findWords = new RegExp('(?<![\\wÀ-ÿ])(?:' + alts.map(a => '(' + a[0] + ')').join('|') + ')(?![\\wÀ-ÿ])', 'g'); } catch { /* an old browser: no underlines */ }
function gloss(t, inButton, hs) { // marks the words that have a meaning to show, and the names that have a note
  const cut = (!inButton && hs || []).filter(([, k]) => MYTH.who[k] ? conf.myth : conf.who).map(([m, k]) => [t.indexOf(m), m, k]).filter(c => c[0] >= 0).sort((a, b) => a[0] - b[0]); if (!cut.length) return words(t, inButton);
  let h = '', at = 0; for (const [i, m, k] of cut) { if (i < at) continue; h += words(t.slice(at, i)) + `<dfn class="hi" role="button" tabindex="0" data-h="${k}">${esc(m)}</dfn>`; at = i + m.length; } return h + words(t.slice(at));
}
function words(t, inButton) { // marks the church words in a line of plain text
  if (!findWords) return esc(t); let h = '', at = 0; const done = {};
  for (const m of String(t).matchAll(findWords)) { const id = alts[m.findIndex((x, i) => i && x !== undefined) - 1][1]; if (done[id]) continue; done[id] = 1; h += esc(t.slice(at, m.index)) + `<dfn data-g="${id}"${inButton ? '' : ' tabindex="0"'}>${esc(m[0])}</dfn>`; at = m.index + m[0].length; }
  return h + esc(String(t).slice(at));
}
const tipEl = $('tip'); let tipFor = null, tipT = 0, touch = false;
const tile = o => '&#8288;' + (o.la ? `<button class="pt" data-r="${o.i}" aria-label="The Italian: ${esc(o.ref)}"></button>` : '<span class="pt"></span>'), foots = o => o.f && conf.feet ? `&#8288;<button class="fn" data-f="${o.f}" aria-label="Footnote ${FEET.indexOf(o.f) + 1}: ${esc(FOOT[o.f][1])}">${FEET.indexOf(o.f) + 1}</button>` : '';
const tipHTML = e => { if (e.dataset.r) { const o = ops[+e.dataset.r]; return `<b>${esc(o.ref)}</b><p class="la verse" lang="it">${esc(o.la)}</p><p class="pu verse">${esc(o.en)}</p><small>Longfellow, 1867</small>`; } if (e.dataset.h) return `<b>${esc(window.NOTES[e.dataset.h][0])}</b><i>${esc(WHO(e.dataset.h)[0])}</i><small>Click it to read the note, and where it comes from.</small>`; if (e.id === 'name') return `<b>${esc(NAMES[e.dataset.k] || S.name)}</b><p>Portrait: ${esc(FACES[e.dataset.k])}.</p>`; const w = WORD[e.dataset.g]; return `<b>${esc(w[1])}</b>${w[3] ? `<i>${esc(w[3])}</i>` : ''}<p>${esc(w[4])}</p>`; };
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
  const nm = $('name'), who = o.pen ? 'You write' : o.who ? nameOf(o.who) : '', k = o.who ? figOf(o.who) : '', changed = nm.textContent !== who, wait = cue(o); untip();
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

const leader = () => { const { F, S: H, C } = S.v; return C >= F && C >= H ? 'C' : H >= F ? 'S' : 'F'; };
const test = c => { let m; if (c[0] === '!') return !test(c.slice(1)); if ((m = c.match(/^top=([FSC])$/))) return leader() === m[1]; if ((m = c.match(/^(\w+)>=(\d+)$/))) return (+S.v[m[1]] || 0) >= +m[2]; const [k, v] = c.split('='); return v === undefined ? !!S.v[k] : String(S.v[k]) === v; };
const allowed = o => !o.g.if || test(o.g.if);
const apply = (o, p) => { // what a choice does to the state
  if (o.sin) { S.sins[o.sin] = o.opts.indexOf(p); return; }
  const g = p.g; for (const k of 'FSC') if (g[k]) S.v[k]++; Object.assign(S.v, g.set || {}); (g.inc || []).forEach(k => S.v[k] = (+S.v[k] || 0) + 1);
  if (o.trial) { S.reg.push(g.rec ? 'g' : 'o'); if (g.rec) S.v.recs++; }
  else if (o.opts.some(q => q.g.rec) && !o.opts.every(q => q.g.rec)) { S.v.same_n++; if (g.rec) S.v.same++; }
};
const place_ = a => { S.at = a; if (!/^(pur|gate2)/.test(a)) S.ps = -1; };
// plays through the story without showing it, doing what the poem says that he did, so that a reader can start anywhere
function simulate(at) {
  const was = S; S = fresh(); let pc = 0;
  for (let n = 0; pc !== at && n < 1e5; n++) {
    const o = ops[pc]; if (!o) break; let to = pc + 1;
    if (o.pen) { if (!S.codex.includes(pc)) S.codex.push(pc); } else if (o.t === 'jump') to = o.to; else if (o.t === 'if') to = test(o.c) ? to : o.no; else if (o.t === 'ch') S.ch = o.k;
    else if (o.t === 'choice') { if (o.slip) to = o.end; else { const l = o.opts.filter(allowed), p = l.find(p => p.g.rec || p.g.ok) || l[0]; if (o.sin) S.sins[o.sin] = -1; else apply(o, p); to = p.to; } }
    else if (o.c === 'goto') to = labels[o.a]; else if (o.c === 'dante') S.outfit = o.a; else if (o.c === 'at') place_(o.a); else if (o.c === 'p') S.ps = +o.a; else if (o.c === 'carry') { if (!S.asks.includes(o.a)) S.asks.push(o.a); } else if (o.c === 'trial') S.reg = [];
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
  if (o.t === 'say') { if (skip && !seen.has(at) && !skipAll) setSkip(false); mark(); S.pc = at + 1; if (o.pen && !S.codex.includes(at)) S.codex.push(at); show(o); log.push({ w: o.pen ? 'You write' : o.who ? nameOf(o.who) : '', x: o.x, v: o.voice, r: o.rec ? at : -1, f: o.f, h: o.h }); if (log.length > 400) log.shift(); return true; }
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
    case 'dante': S.outfit = a; break;
    case 'at': place_(a); register(); break;
    case 'p': S.ps = +a; register(1); break;
    case 'carry': if (!S.asks.includes(a)) { S.asks.push(a); if (!skip) asked(a); } break;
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
  realm(o.k); $('c-n').textContent = o.n; $('c-n').hidden = !o.n; $('c-t').textContent = o.title; $('c-p').textContent = o.p; $('live').textContent = `${o.title}. ${o.p}`;
  log.push({ ch: o.title + ', ' + o.p }); const c = $('card'); c.classList.add('on'); sfx('page', .9); preload(o); $('veil').style.opacity = 0; await new Promise(r => { cardGo = r; setTimeout(r, 4200); }); cardGo = null; if (g !== gen) return; c.classList.remove('on');
}
let cardGo = null; $('card').onclick = () => cardGo && cardGo();
async function preload(ch) { // the chapter's pictures and people, then its music, a few at a time
  const i = chapters.findIndex(c => c.k === ch.k), end = chapters[i + 1]?.at ?? ops.length, q = new Set(), m = new Set(), g = gen, fit = S.outfit;
  for (let j = chapters[i].at; j < end; j++) { const o = ops[j]; if (o.c === 'bg') q.add(art(o.a)); else if (o.c === 'dante') S.outfit = o.a; else if (o.c === 'mus' && o.a !== 'off') m.add(o.a); else if (o.who && FIGS[figOf(o.who)]) q.add(fig(figOf(o.who))); } S.outfit = fit;
  const l = [...q]; await Promise.all([0, 1, 2, 3].map(async () => { while (l.length && g === gen) await pre(l.shift()); }));
  if (ctx && conf.music) for (const n of m) { if (g !== gen) return; await fetch('music/' + n + '.mp3').then(r => r.blob()).catch(() => 0); }
}

function ask(o) {
  const box = $('choices'); waiting = o; box.innerHTML = ''; clearTimeout(autoT);
  if (o.solo) { hush(); clearStage(700); $('panel').classList.remove('empty'); $('panel').classList.add('solo'); const b = document.createElement('button'); b.textContent = o.opts[0].x.replace(/^"|"$/g, ''); $('live').textContent = b.textContent; b.onclick = e => { e.stopPropagation(); choose(o, o.opts[0]); }; $('text').append(b); return; }
  body.classList.add('asking'); if (cast.l?.k.startsWith('dante-') && o.who !== 'you') leave('l');
  if (o.slip) return slipping(o, box);
  if (o.trial) { show({ who: o.who, x: o.p, q: 1, h: o.h }); S.label = o.label; register(); }
  else show({ x: o.p, q: 1, h: o.h }, true);
  box.classList.toggle('guess', !!o.sin); if (o.sin) { const t = document.createElement('p'); t.textContent = 'Name the sin'; box.append(t); }
  o.opts.filter(allowed).forEach(p => { const b = document.createElement('button'); b.innerHTML = gloss(p.x, 1); b.onclick = e => { e.stopPropagation(); choose(o, p); }; box.append(b); });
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
  if (o.sin && p.g.ok) sfx('bell', .16); if (o.trial || o.sin) register(); if (o.solo) sfx('bell', .25); S.pc = p.to; next();
}
const EXAM = { exam: 'Faith', exam2: 'Hope', exam3: 'Love' };
// where you are: the pit, the mountain or the heavens, with the seven Ps
const REALM = {}; { let q = 'none'; for (const o of ops) { if (o.t === 'ch') REALM[o.k] = ['pro', 'epi'].includes(o.k) ? 'none' : (n => n < 12 ? 'inf' : n < 23 ? 'pur' : 'par')(chapters.findIndex(c => c.k === o.k)); } }
const realm = k => body.dataset.realm = REALM[k] || 'none';
function drawing(at) {
  const p = window.PLACES[at]; if (!p || p[0] === 'x') return ''; const [r, n] = [p[0], p[1]], on = (i, d) => `${d}" class="${i === n ? 'on' : i < n ? 'past' : ''}`; let h = '';
  if (r === 'inf') for (let i = 1; i < 10; i++) h += `<rect x="${3 + i * 3.4}" y="${i * 7 - 5}" width="${74 - i * 6.8}" height="${on(i, 5)}"/>`;
  else if (r === 'pur') for (let i = 0; i < 9; i++) h += `<rect x="${4 + i * 3.7}" y="${58 - i * 7}" width="${72 - i * 7.4}" height="${on(i, 5)}"/>`;
  else for (let i = 0; i < 10; i++) h += `<circle cx="40" cy="66" r="${6 + i * 6.2}" fill="none" stroke-width="${on(i, 3.4)}"/>`;
  return `<svg viewBox="0 0 80 66" aria-hidden="true">${h}</svg>`;
}
let psT = 0;
// until they have been guessed at, the map doesn't say who they are
const unsaid = k => playing && !(k in S.sins) && SINS.find(o => o.sin === k);
function register(wiped) {
  const r = $('reg'), p = window.PLACES[S.at], x = S.trial && EXAM[S.trial]; r.hidden = !p; if (!p) return;
  r.innerHTML = drawing(S.at) + `<span><b>${esc(p[2])}</b>${unsaid(S.at) ? 'Who are they?' : esc(p[3])}` + (S.ps >= 0 ? `<i class="ps" aria-label="${S.ps} of seven Ps left">${Array.from({ length: 7 }, (_, i) => `<em class="${i < S.ps ? '' : i === S.ps && wiped && S.ps < 7 ? 'going' : 'gone'}">P</em>`).join('')}</i>` : '') + (x ? `<i class="ex">${x}: ${Array.from({ length: TRIALS[S.trial] }, (_, i) => `<em class="${S.reg[i] || ''}" title="${S.reg[i] === 'g' ? 'What he said' : S.reg[i] ? 'Another answer' : 'To come'}"></em>`).join('')}</i>` : '') + '</span>';
}

let slipT = 0; const slipOf = (h, go, ms) => { const s = $('slip'); s.innerHTML = h; s.onclick = e => { e.stopPropagation(); go(); }; s.classList.add('on'); clearTimeout(slipT); slipT = setTimeout(() => s.classList.remove('on'), ms); };
function note(k) { const n = window.NOTES[k]; if (!n) return; const isNew = !found.has(k); found.add(k); store.set('notes', [...found]); if (skip || !isNew || Date.now() < askT) return; slipOf('In the notes<b>' + esc(n[0]) + '</b>', () => openNotes(k), 6500); }
let askT = 0; function asked(k) { askT = Date.now() + 5000; slipOf('To carry back<b>' + esc(window.ASKS[k][0]) + '</b>', openBook, 7500); }

// ---------- saves ----------
const blurb = () => { const o = ops[S.pc - 1] || ops[S.pc]; return (o && (o.x || o.p) || '').slice(0, 90); };
const pack = () => ({ s: JSON.parse(back.at(-1) || JSON.stringify(S)), cs, sig: SIG, t: Date.now(), b: blurb() });
let asT = 0; const autosave = () => { clearTimeout(asT); asT = setTimeout(() => playing && store.set('auto', pack()), 250); };
// chapters of the first, shorter version, and where they are now
const OLD = { one: 'c1', two: 'c2', three: 'c4', four: 'c5', five: 'c7', six: 'c9', seven: 'c11', eight: 'c12', nine: 'c13', ten: 'c15', eleven: 'c16', twelve: 'c20', thirteen: 'c21', fourteen: 'c23', fifteen: 'c25', sixteen: 'c26', seventeen: 'c27', eighteen: 'c29', nineteen: 'c31', twenty: 'c33' }, now = k => OLD[k] || k;
function restore(d) { // d: a packed save
  let s = d && d.s; if (!s) return; if (!SIGS.includes(d.sig)) { const c = chapters.find(c => c.k === now(s.ch)) || chapters[0]; s = simulate(c.at); d = { cs: s }; }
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
const CETITLE = u => POL.src.ce[2] + encodeURIComponent(u.replace(/ /g, '_')).replace(/%2C/g, ',');
function refs(k) {
  const l = WHO(k)?.[2]; if (!l?.length) return ''; const of = s => l.filter(r => r[0] === s), a = (u, x) => `<a href="${esc(u)}" target="_blank" rel="noopener">${x}</a>`, V = of('vil'), T = of('toy'), C = of('ce'), out = [];
  // the ancient books: the numbers open the lines, and "in English" opens a translation of the same place
  for (const s of Object.keys(MYTH.src)) if (of(s).length) { const [w, t, urn, en] = MYTH.src[s]; out.push(`${esc(w)}, <i>${esc(t)}</i> ` + of(s).map(([, n, card]) => { const [, b, z] = n.match(/^([\d.]+?)(?:-(\d+))?$/), p = b.split('.')[0]; return a(`https://scaife.perseus.org/reader/${urn}:${b}${z ? '-' + p + '.' + z : ''}/`, b + (z ? ' to ' + z : '')) + (card && en ? ` (${a(`https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:${en}:book=${p}:card=${card}`, 'in English')})` : ''); }).join(', ')); }
  if (V.length) out.push(`Villani, ${a(POL.src.vil[2], '<i>Chronicle</i>')} ${V.map(r => r[1]).join(', ')}`);
  if (T.length) out.push('Toynbee, <i>Dante Dictionary</i>, ' + T.map(r => a(`${POL.src.toy[2]}/page/${r[2]}/mode/1up`, `“${esc(r[1])}”`) + `, page ${r[2]}`).join('; '));
  if (C.length) out.push('<i>Catholic Encyclopedia</i>, ' + C.map(r => a(CETITLE(r[1]), `“${esc(r[1])}”`)).join('; '));
  for (const s of ['boc', 'bru', 'upi']) if (of(s).length) out.push(`${esc(POL.src[s][0])}, ${s === 'upi' ? a(POL.src.upi[2], esc(POL.src.upi[1])) : `<i>${esc(POL.src[s][1])}</i>`}`);
  return `<p class="from refs">${out.length > 1 ? 'Sources' : 'Source'}: ${out.map(x => x + '.').join(' ')}</p>`;
}
function openWho(k) {
  const n = window.NOTES[k], w = WHO(k), my = !!MYTH.who[k]; found.add(k); store.set('notes', [...found]);
  sheet(n[0], `<p class="ref">${esc(w[0])}</p><p>${gloss(n[2])}</p>${refs(k)}${w[3].length ? `<h3>See also</h3><ul class="feet folk">${w[3].map(folk).join('')}</ul>` : ''}<div class="acts"><button class="btn main" id="w-go">Back</button><button class="btn" id="w-all">${my ? 'The Greek myths' : 'People and politics'}</button><button class="btn" id="w-notes">All the notes</button></div>`);
  $('w-go').onclick = () => dlg.close(); $('w-all').onclick = () => my ? openMyths() : openPeople(); $('w-notes').onclick = () => openNotes();
}
const folk = k => `<li><button ${WHO(k) ? `data-h="${k}"` : `data-n="${k}"`}><b>${esc(window.NOTES[k][0])}</b><small>${esc(WHO(k)?.[0] || '')}</small></button></li>`;
function openPeople() {
  const ids = Object.keys(POL.who), parts = [['about', 'The two parties'], ['dates', 'What happened when'], ...POL.groups.map((g, i) => ['g' + i, g])];
  const b = sheet('People and politics', `<p>Dante takes it for granted that you know who all these people are. These are the notes on them, and each one says where it comes from. In the story the names are underlined, and you can click them.</p><nav class="acts jump" aria-label="Parts of this page">${parts.map(([k, t]) => `<button class="btn" data-j="${k}">${esc(t)}</button>`).join('')}</nav><h3 id="cr-about" tabindex="-1">The two parties</h3>`
    + POL.about.map(([h, x, r]) => { POL.who['~'] = ['', 0, r, []]; return `<h4>${esc(h)}</h4><p>${gloss(x)}</p>${refs('~')}`; }).join('') + `<h3 id="cr-dates" tabindex="-1">What happened when</h3><ol class="dates">${POL.dates.map(([y, x, k]) => `<li><b>${y}</b>${k ? `<button class="link" data-h="${k}">${esc(x)}</button>` : `<span>${esc(x)}</span>`}</li>`).join('')}</ol>`
    + POL.groups.map((g, i) => `<h3 id="cr-g${i}" tabindex="-1">${esc(g)}</h3><ul class="feet folk">${ids.filter(k => POL.who[k][1] === i).sort((a, b) => order(a) - order(b)).map(folk).join('')}</ul>`).join('')); delete POL.who['~'];
  const go = k => { const h = $('cr-' + k); h.scrollIntoView(); h.focus({ preventScroll: true }); }; b.querySelectorAll('[data-j]').forEach(e => e.onclick = () => go(e.dataset.j));
}
function openMyths() {
  const ids = Object.keys(MYTH.who), parts = [['about', 'How he knew them'], ['names', 'Greek names and Roman names'], ...MYTH.groups.map((g, i) => ['g' + i, g])];
  const b = sheet('The Greek myths', `<p>Dante takes it for granted that you know these stories. These are the notes on them, and each one says which old book tells it, and where. In the story the names are underlined, and you can click them.</p><nav class="acts jump" aria-label="Parts of this page">${parts.map(([k, t]) => `<button class="btn" data-j="${k}">${esc(t)}</button>`).join('')}</nav><h3 id="cr-about" tabindex="-1">How he knew them</h3>`
    + MYTH.about.map(([h, x, r]) => { MYTH.who['~'] = ['', 0, r, []]; return `<h4>${esc(h)}</h4><p>${gloss(x)}</p>${refs('~')}`; }).join('') + `<h3 id="cr-names" tabindex="-1">Greek names and Roman names</h3><p>He uses the Roman ones, because he had the stories from the Romans.</p><dl class="twin">${MYTH.names.map(([g, l]) => `<div><dt>${esc(g)}</dt><dd>${esc(l)}</dd></div>`).join('')}</dl>`
    + MYTH.groups.map((g, i) => `<h3 id="cr-g${i}" tabindex="-1">${esc(g)}</h3><ul class="feet folk">${ids.filter(k => MYTH.who[k][1] === i).sort((a, b) => order(a) - order(b)).map(folk).join('')}</ul>`).join('')); delete MYTH.who['~'];
  const go = k => { const h = $('cr-' + k); h.scrollIntoView(); h.focus({ preventScroll: true }); }; b.querySelectorAll('[data-j]').forEach(e => e.onclick = () => go(e.dataset.j));
}
const order = k => chapters.findIndex(c => c.k === window.NOTES[k][1]);
document.addEventListener('click', e => { const f = e.target.closest?.('[data-n]'); if (f) openNotes(f.dataset.n); });
function openNotes(k) {
  const by = {}; Object.entries(window.NOTES).forEach(([id, n]) => (by[n[1]] = by[n[1]] || []).push([id, n])); const total = Object.keys(window.NOTES).length;
  sheet('Notes', `<p>What is documented, what people argue about, and what this game made up. You have found ${found.size} of ${total}. <button class="link" id="r-who">See the people and politics</button> <button class="link" id="r-myth">See the Greek myths</button></p>${found.size < total ? '<div class="acts" style="margin:14px 0 0"><button class="btn" id="r-all">Show every note now</button></div>' : ''}` + chapters.filter(c => by[c.k]).map(c => { const f = by[c.k].filter(([id]) => found.has(id)); return `<h3>${esc((c.n ? c.n + '. ' : '') + c.t)}</h3>` + (f.length ? f.map(([id, n]) => `<details id="n-${id}" ${id === k ? 'open' : ''}><summary>${esc(n[0])}</summary><p>${gloss(n[2])}</p>${refs(id)}</details>`).join('') : '') + (f.length < by[c.k].length ? `<p>${by[c.k].length - f.length} still to find here.</p>` : ''); }).join(''));
  $('r-who').onclick = () => openPeople(); $('r-myth').onclick = openMyths; if ($('r-all')) $('r-all').onclick = () => { Object.keys(window.NOTES).forEach(i => found.add(i)); store.set('notes', [...found]); openNotes(); };
  if (k) $('n-' + k)?.scrollIntoView({ block: 'center' });
}
// the reader's own book, as far as it has got
const codex = () => chapters.map(c => { const l = S.codex.filter(i => chOf[i] === c.k).sort((a, b) => a - b); return l.length ? `<section><h3>${c.n ? `<span>${esc(c.n)}</span>` : ''}${esc(c.t)}</h3>${l.map(i => `<p>${esc(ops[i].x)}${ops[i].rec ? tile(ops[i]) : ''}</p>`).join('')}</section>` : ''; }).join('');
const asks = () => { const l = Object.keys(window.ASKS).filter(k => S.asks.includes(k)); return l.length ? `<div class="asks">${l.map(k => { const a = window.ASKS[k]; return `<p><b>${esc(a[0])}</b><span>${esc(a[1])}</span>${gloss(a[2])}</p>`; }).join('')}</div>` : '<p>Nobody has asked you for anything yet.</p>'; };
function openBook() {
  const n = S.codex.length, r = S.codex.filter(i => ops[i].rec).length;
  sheet('The book of memory', `<h3 style="margin-top:0">To carry back</h3>${asks()}<h3>What you wrote</h3>` + (n ? `<p>${plural(n, 'line')} so far. ${r === n ? 'The gold stars mark' : `The ${r} with gold stars are`} Dante's own, and the rest came out of your choices.</p><div class="codex">${codex()}</div>` : '<p>Nothing yet.</p>'));
}
function openLatin(at) {
  const by = {}; ops.forEach(o => { if (o.la) (by[chOf[o.i]] = by[chOf[o.i]] || []).push(o); }); const total = ops.filter(o => o.la).length, l = chapters.filter(c => by[c.k]);
  const b = sheet('The Italian', `<p>All ${total} of the passages quoted in the game: Dante's Italian, the game's English, and Longfellow's of 1867. The canto and line numbers are the same in every edition, so you can find the place in your own copy. If you cover the English, you can try each one yourself, and touch it to see.</p><div class="acts" style="margin:14px 0 0"><button class="btn main" id="l-hide" aria-pressed="false">Cover the English</button>${l.map(c => `<button class="btn" data-j="${c.k}">${esc(c.n || (c.k === 'pro' ? 'Prologue' : 'Epilogue'))}</button>`).join('')}</div><div class="latin">` + l.map(c => `<h3 id="l-${c.k}">${esc((c.n ? c.n + '. ' : '') + c.t)}</h3>` + by[c.k].map(o => `<article><p class="la verse" lang="it">${esc(o.la)}</p><div class="eng" tabindex="0"><p>${esc(o.x)}</p><p class="pu verse">${esc(o.en)}</p></div><small>${esc(o.ref)}</small></article>`).join('')).join('') + `</div><h3>Where it comes from</h3><p>The Italian is Giorgio Petrocchi's text, and the English in smaller letters is Henry Wadsworth Longfellow's translation, both checked against the copies on Project Gutenberg. The larger English is new, and was made for this game.</p>`);
  $('l-hide').onclick = e => { const on = b.querySelector('.latin').classList.toggle('cover'); b.querySelectorAll('.eng.seen').forEach(x => x.classList.remove('seen')); e.target.textContent = on ? 'Show the English' : 'Cover the English'; e.target.setAttribute('aria-pressed', on); };
  b.querySelectorAll('[data-j]').forEach(e => e.onclick = () => $('l-' + e.dataset.j).scrollIntoView({ block: 'start' })); const show = e => { const x = e.target.closest('.eng'); if (x && (e.type === 'click' || e.key === 'Enter')) x.classList.add('seen'); }; b.querySelector('.latin').onclick = show; b.querySelector('.latin').onkeydown = show;
  if (at) $('l-' + at)?.scrollIntoView({ block: 'start' });
}
function openMap() {
  const here = window.PLACES[S.at], deep = playing && !('inf6' in S.sins), who = (r, m) => { const k = r === 'inf' ? ['gate', 'limbo'][m[0]] || 'inf' + m[0] : r === 'pur' ? m[0] ? 'pur' + m[0] : 'foot' : '', u = unsaid(k); return u ? u.at : r === 'inf' && m[0] > 6 && deep ? window.PLACES[k][2] : m[1]; }, how = (r, m) => r === 'inf' && m[0] > 6 && (deep || m[0] === 7 && unsaid('inf7c')) ? '' : gloss(m[2]); sheet('The map', `<p>He goes down through the earth, comes out on the other side of it, climbs a mountain in the sea, and leaves from the top.</p><div class="map">` + [['inf', 'Inferno', 'A pit, with its point at the middle of the earth. The further down, the worse.'], ['pur', 'Purgatorio', 'A mountain. Read it from the bottom. The worst is lowest, and has to be dealt with first.'], ['par', 'Paradiso', 'The heavens, one outside another. Read it from the bottom.']].map(([r, t, d]) => `<section class="m-${r}"><h3>${t}</h3><p>${d}</p><ol>${(r === 'inf' ? window.MAP[r] : [...window.MAP[r]].reverse()).map(m => `<li${playing && here && here[0] === r && here[1] === m[0] ? ' class="here"' : ''}><b>${esc(who(r, m))}</b>${how(r, m)}<small>${esc(m[3])}</small></li>`).join('')}</ol></section>`).join('') + '</div>');
}
function openLog() { const b = sheet('History', '<div class="log">' + (log.length ? log.map(l => l.ch ? `<p class="ch">${esc(l.ch)}</p>` : l.c ? `<p class="ch">You chose: ${esc(l.c)}${l.y ? ` It came out as: ${esc(l.y)}` : ''}</p>` : `<p class="${l.v ? 'vx' : ''}">${l.w ? `<b>${esc(l.w)}</b>` : ''}${gloss(l.x, 0, l.h)}${l.r >= 0 ? tile(ops[l.r]) : ''}${foots(l)}</p>`).join('') : '<p>Nothing yet.</p>') + '</div>'); dlg.scrollTop = dlg.scrollHeight; }
const COVER = { pro: 'petarlini', c1: 'corot', c2: 'charon', c3: 'poets', c4: 'scheffer', c5: 'cerberus', c6: 'barque', c7: 'tombs', c8: 'centaurs', c9: 'caiaphas', c10: 'ulysses', c11: 'lucifer', c12: 'lafon', c13: 'manfred', c14: 'valley', c15: 'gate2', c16: 'envious', c17: 'smoke', c18: 'statius', c19: 'evening', c20: 'firewall', c21: 'beatrice', c22: 'procession', c23: 'piccarda', c24: 'justinian', c25: 'aquinas', c26: 'gatti', c27: 'trajan', c28: 'ladder', c29: 'peter', c30: 'wrath', c31: 'river', c32: 'rosa', c33: 'vision', epi: 'death' };
function openChapters() { const st = store.get('chapters', {}); const b = sheet('Chapters', `<p>Start anywhere. If you haven't played up to a chapter yet, the game assumes that you did, and said what the poem says he said.</p><div class="grid">` + chapters.map(c => `<button class="cell" data-k="${c.k}"><img alt="" loading="lazy" src="${thumb(COVER[c.k])}"><span><b>${esc((c.n ? c.n + '. ' : '') + c.t)}</b>${esc(c.p)}${st[c.k] ? '<br>Played' : ''}</span></button>`).join('') + '</div>'); b.querySelectorAll('[data-k]').forEach(e => e.onclick = () => startChapter(e.dataset.k)); }
function openSaves(can) {
  const sv = store.get('slots', []); const when = t => new Date(t).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
  const cell = (d, i) => `<div class="cell">${d ? `<img alt="" src="${thumb(PICS[d.s.bg] ? d.s.bg : COVER[now(d.s.ch)])}">` : ''}<span><b>${i < 0 ? 'Where you left off' : 'Slot ' + (i + 1)}</b>${d ? esc(chT(now(d.s.ch))) + '<br>' + esc(when(d.t)) + '<br><i>' + esc(d.b) + '…</i>' : 'Empty'}</span><div class="row">${i >= 0 && can ? `<button data-s="${i}">${d ? 'Save over this' : 'Save here'}</button>` : ''}${d ? `<button data-l="${i}">Load</button>` : ''}</div></div>`;
  const a = store.get('auto', null); const b = sheet(can ? 'Save or load' : 'Saved games', `<p>The game keeps your place by itself, in this browser. Slots are for keeping more than one.</p><div class="grid">${a ? cell(a, -1) : ''}${[0, 1, 2, 3, 4, 5].map(i => cell(sv[i], i)).join('')}</div>`);
  b.querySelectorAll('[data-s]').forEach(e => e.onclick = () => { sv[+e.dataset.s] = pack(); if (store.set('slots', Array.from({ length: 6 }, (_, i) => sv[i] || null))) openSaves(can); else e.textContent = 'This browser would not save it'; });
  b.querySelectorAll('[data-l]').forEach(e => e.onclick = () => { const i = +e.dataset.l; log = []; restore(i < 0 ? a : sv[i]); });
}
const seenAt = {}; { let k = ''; ops.forEach(o => { if (o.t === 'ch') k = o.k; else if (o.c === 'bg' && !(o.a in seenAt)) seenAt[o.a] = k; }); }
// quotations are marked >like this< in the texts, and a quotation that runs to the end isn't closed
const quoted = x => esc(x).replace(/&#62;((?:(?!&#60;).)+)(?:&#60;|$)/gs, '<q>$1</q>');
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
  const up = x => x[0].toUpperCase() + x.slice(1), work = k => { const p = PICS[k], [u, l, w] = C.pics[k]; return `<dd>${away(u, `<i>${esc(p.t)}</i>`)}${p.y ? ', ' + esc(p.y) : ''}. ${en(end(p.w || C.other[k]))}${l || w ? ` <small>${(w ? `Photograph by ${esc(w)}` : '') + (w && l ? ', ' : '') + (l ? away(C.lic[l], l) : '')}.</small>` : ''}</dd>`; };
  const parts = [
    ['poem', 'The poem', `<p>The English in the story is this game’s own, and so are the word-by-word translations in the footnotes. Anthony Esolen’s translation (New York: Modern Library, 2002 to 2004) is in copyright, so it isn’t quoted. It’s a good one to read alongside, because the cantos and the lines have the same numbers.</p>${list(C.poem)}`],
    ['quoted', 'Commentary', `<p>These are the writers who are quoted or summed up in the footnotes, and on the cards for the paintings.</p>${list(C.quoted)}`],
    ['church', 'Church documents', `<p>Popes, councils, and the Catechism.</p>${list(C.church)}`],
    ['history', 'Politics and history', `<p>The notes on people and politics come from these. Each note says which chapter or page.</p>${list(C.history)}`],
    ['myths', 'Greek myths', `<p>The notes on the myths come from these. Each note says which lines, and the numbers in it open them at the Perseus Project.</p>${list(C.myths)}`],
    ['named', 'Books in the notes', `<p>The notes sum up what is commonly said about the poem. Where they name a book, or lean on one, it’s here.</p>${list(C.named)}`],
    ['pics', 'Paintings', `<p>${C.order.length} pictures, by artist. The title goes to the page on Wikimedia Commons that the picture came from. All of the works are in the public domain, and so are the photographs, unless there’s a licence beside them. They have been trimmed, and made smaller. The ones that are marked SA are passed on under the same licence.</p><dl class="cites">${[...by].map(([a, l]) => `<div><dt>${esc(up(a))}</dt>${l.map(work).join('')}</div>`).join('')}</dl>`],
    ['faces', 'Portraits', `<p>Whose face each person is wearing. The portraits have been cut out of their backgrounds, and some of them have been turned to face the other way. Their licences are marked in the same way.</p><dl class="cites">${Object.entries(C.faces).map(([k, [a, t, y, w, u, l, b]]) => `<div><dt>${esc(NAMES[k] || up(k))}</dt><dd>${esc(up(a))}. ${away(u, `<i>${esc(t)}</i>`)}, ${esc(y)}. ${esc(end(w))}${l || b ? ` <small>${(b ? `Photograph by ${esc(b)}` : '') + (b && l ? ', ' : '') + (l ? away(C.lic[l], l) : '')}.</small>` : ''}</dd></div>`).join('')}</dl>`],
    ['music', 'Music', `<p>The pieces are shortened, and arranged for the instruments in this game. Where a tune came with an SA licence, the arrangement is passed on under the same one.</p>${list(C.music)}`],
    ['type', 'Lettering and ornament', `${list(C.type)}<p>The marble patterns are drawn for this game, after the green and white marble of the Baptistery in Florence, where Dante was baptised.</p>`]];
  const b = sheet('Credits', `<p>Every painting, book and piece of music in the game, and where each one came from.</p><nav class="acts jump" aria-label="Parts of the credits">${parts.map(([k, t]) => `<button class="btn" data-j="${k}">${t}</button>`).join('')}</nav>` + parts.map(([k, t, x]) => `<h3 id="cr-${k}" tabindex="-1">${t}</h3>${x}`).join(''));
  const go = k => { const h = $('cr-' + k); h.scrollIntoView(); h.focus({ preventScroll: true }); }; b.querySelectorAll('[data-j]').forEach(e => e.onclick = () => go(e.dataset.j)); if (to) go(to);
}
const gap = x => esc(x.replace(/_/g, ' '));
function openFoot(k) { // the Italian, with the English under every word, what it means, and what has been said about it
  const [ref, t, lines, mean, src] = FOOT[k], q = ref.match(/^(\w+?)(\d+)\.(\d+)-(\d+)$/), i = FEET.indexOf(k);
  const b = sheet(t, `<p class="ref">${{ Inf: 'Inferno', Pur: 'Purgatorio', Par: 'Paradiso' }[q[1]]} ${q[2]}, lines ${q[3]} to ${q[4]}</p><div class="inter" lang="it">${lines.map(l => `<p>${l.map(([a, e]) => `<span>${gap(a)}<i lang="en">${gap(e)}</i></span>`).join(' ')}</p>`).join('')}</div>
  <h3>What it means</h3><p>${gloss(mean)}</p><h3>Commentary</h3><div class="says">${says(src.map(([a, g, x]) => [g, a, x]))}</div>
  <div class="acts"><button class="btn main" id="f-go">Back</button>${i ? '<button class="btn" id="f-prev">The one before</button>' : ''}${i < FEET.length - 1 ? '<button class="btn" id="f-next">The next one</button>' : ''}<button class="btn" id="f-all">All the footnotes</button></div><p class="dim">You can turn the footnotes off in the menu.</p>`);
  $('f-go').onclick = () => dlg.close(); $('f-all').onclick = openFeet; if ($('f-prev')) $('f-prev').onclick = () => openFoot(FEET[i - 1]); if ($('f-next')) $('f-next').onclick = () => openFoot(FEET[i + 1]);
}
function openFeet() {
  const at = {}; ops.forEach(o => { if (o.f) at[o.f] = chOf[o.i]; });
  const b = sheet('Footnotes', `<p>${FEET.length} famous passages, in Dante's Italian, with the English under each word, and a commentary on each. Each one is marked with its number in the story.</p><ol class="feet">${FEET.map((k, i) => { const f = FOOT[k]; return `<li><button data-foot="${k}"><b>${i + 1}. ${esc(f[1])}</b><span lang="it">${gap(f[2][0].map(w => w[0]).join(' '))}</span><small>${esc(f[0].replace(/^Inf/, 'Inferno ').replace(/^Pur/, 'Purgatorio ').replace(/^Par/, 'Paradiso ').replace('-', ' to '))}</small></button></li>`; }).join('')}</ol>`);
}
function openPics() {
  const l = Object.keys(seenAt); const b = sheet('Pictures', `<p>${l.length} pictures. ${window.OFPOEM.filter(k => seenAt[k]).length} of them were painted for the poem, or for the people in it. The rest stand in for things that nobody painted, and say so.</p><div class="grid">` + l.map(k => `<button class="cell" data-p="${k}"><img alt="" loading="lazy" src="${thumb(k)}"><span><b>${esc(PICS[k].t)}</b>${esc(PICS[k].a)}, ${esc(PICS[k].y)}</span></button>`).join('') + `</div><h3>The people</h3><p>Some of them have been painted often enough, and have faces of their own: both of the Dantes, Virgil, Beatrice, Pia, Matelda, Aquinas, Bonaventure, Benedict, Bernard and Boccaccio. The rest are wearing other people’s. They are seventeenth-century faces mostly, by Rembrandt, Hals, Ribera and Zurbarán, who painted old men, soldiers and friars better than anybody.</p><div class="faces">` + Object.keys(FACES).map(k => `<div><img alt="" loading="lazy" src="${fig(k)}"><p><b>${esc(NAMES[k])}</b>${esc(FACES[k][0].toUpperCase() + FACES[k].slice(1))}</p></div>`).join('') + `</div><h3>Rights</h3><p>All of the paintings are old enough to be in the public domain. The credits say where the picture of each one came from, and who took the photograph. <button class="link" id="g-cred">See the credits</button></p><p>The marble patterns are drawn for this game, after the green and white marble of the Baptistery in Florence, where Dante was baptised.</p>`);
  $('g-cred').onclick = () => openCredits('pics'); b.querySelectorAll('[data-p]').forEach(e => e.onclick = () => openPic(e.dataset.p));
}
function openWords() { const l = window.WORDS.slice().sort((a, b) => a[1].replace(/^(The|To|His|A) /, '').localeCompare(b[1].replace(/^(The|To|His|A) /, ''))); sheet('Words', `<p>${l.length} words that may need explaining. They are underlined with dots wherever they appear: hold the pointer over one, or tap it, to see what it means.</p><dl class="words">` + l.map(w => `<div><dt>${esc(w[1])}</dt><dd>${w[3] ? `<i>${esc(w[3])}</i>` : ''}${esc(w[4])}</dd></div>`).join('') + '</dl>'); }
document.addEventListener('click', e => { const f = e.target.closest?.('[data-h]'); if (f) { e.stopPropagation(); e.preventDefault(); openWho(f.dataset.h); } }, true);
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('dfn[data-h]')) { e.stopPropagation(); e.preventDefault(); openWho(e.target.dataset.h); } }, true);
// puts the mark on the line that is showing, or takes it away
function refoot() { const o = ops[S.pc - 1], t = $('text'); t.querySelector('.fn')?.remove(); if (playing && !waiting && !typed && !pages.length && o?.f && conf.feet) t.insertAdjacentHTML('beforeend', foots(o)); }
function openMenu() {
  const R = (k, l, a, b, lab) => `<label class="set" for="s-${k}"><span>${l}</span><input type="range" id="s-${k}" min="${a}" max="${b}" step="${b > 10 ? 5 : 1}" value="${conf[k]}" aria-valuetext="${lab ? lab[conf[k]] : conf[k]}"></label>`;
  const b = sheet('Menu', `<div class="acts" style="margin-top:0"><button class="btn main" id="m-go">Back to the story</button><button class="btn" id="m-save">Save or load</button><button class="btn" id="m-ch">Chapters</button><button class="btn" id="m-map">The map</button><button class="btn" id="m-lat">The Italian</button><button class="btn" id="m-feet">Footnotes</button><button class="btn" id="m-who">People and politics</button><button class="btn" id="m-myth">The Greek myths</button><button class="btn" id="m-words">Words</button><button class="btn" id="m-pics">Pictures</button><button class="btn" id="m-mus">Music</button><button class="btn" id="m-how">How to play</button><button class="btn" id="m-cred">Credits</button><button class="btn" id="m-full">Full screen</button><button class="btn" id="m-title">Title page</button></div><h3>Settings</h3>` + R('music', 'Music', 0, 100) + R('fx', 'Wind, water and other sounds', 0, 100) + R('speed', 'Text speed', 1, 5) + R('auto', 'Auto speed', 1, 5) + R('size', 'Text size', 1, 4) + `<label class="set tick" for="s-feet"><span>Footnotes on the famous lines</span><input type="checkbox" id="s-feet" ${conf.feet ? 'checked' : ''}></label><label class="set tick" for="s-who"><span>Lines under people and politics</span><input type="checkbox" id="s-who" ${conf.who ? 'checked' : ''}></label><label class="set tick" for="s-myth"><span>Lines under the Greek myths</span><input type="checkbox" id="s-myth" ${conf.myth ? 'checked' : ''}></label>`);
  $('m-feet').onclick = openFeet; $('m-who').onclick = () => openPeople(); $('m-myth').onclick = openMyths; $('s-myth').onchange = e => { conf.myth = e.target.checked ? 1 : 0; store.set('conf', conf); if (playing && !typed && !waiting?.solo) redraw?.(); }; $('s-who').onchange = e => { conf.who = e.target.checked ? 1 : 0; store.set('conf', conf); if (playing && !typed && !waiting?.solo) redraw?.(); }; $('s-feet').onchange = e => { conf.feet = e.target.checked ? 1 : 0; store.set('conf', conf); refoot(); };
  $('m-go').onclick = () => dlg.close(); $('m-save').onclick = () => openSaves(true); $('m-ch').onclick = openChapters; $('m-how').onclick = openHow; $('m-cred').onclick = () => openCredits(); $('m-map').onclick = openMap; $('m-lat').onclick = () => openLatin(S.ch); $('m-words').onclick = openWords; $('m-pics').onclick = openPics; $('m-mus').onclick = openMusic; $('m-title').onclick = () => { dlg.close(); toTitle(); };
  $('m-full').onclick = async e => { try { document.fullscreenElement ? await document.exitFullscreen() : await document.documentElement.requestFullscreen(); dlg.close(); } catch { e.target.textContent = 'Full screen is not available here'; } };
  for (const k of ['music', 'fx', 'speed', 'auto', 'size']) $('s-' + k).oninput = e => { conf[k] = +e.target.value; store.set('conf', conf); vol(); size(); };
}
function openHow() {
  sheet('How to play', `<p>You are Dante. You are fifty-six, and in exile, and you're telling your daughter what happened to you when you were thirty-five. Click the page, or press Space, to read on. When there are choices, click one, or press its number.</p>
  <h3>What your choices do</h3><p>They don't change who is in Hell and who is in Heaven, and they don't change how it ends. They change what you say to the people you meet, and what you make of it afterwards. When the strip at the foot of the screen turns into a white page, you're writing, and what you write goes into your book.</p>
  <h3>What you carry</h3><p>A good many people ask you to do something for them when you get back. The book keeps a list. Open it at any time with the Book button.</p>
  <h3>Naming the sin</h3><p>At every level of Hell, and on every ledge of the mountain, you see what's being done to them before anybody tells you why. You get one guess, and Virgil puts you right. A wrong answer doesn't change anything in the story. Your score is on the last page.</p>
  <h3>Fede, Speranza, Carità</h3><p>Faith, hope and charity. Your choices lean one way or another, and the last scene depends on which you leaned on most. There are three.</p>
  <h3>The gold star</h3><p>A gold star <span class="pt"></span> after a line means that it is in the poem. Touch it, or press L, to see Dante's Italian, and Longfellow's English of 1867, with the canto and the line numbers. The numbers are the same in every edition, so you can keep your own translation open beside you. The English in the story is this game's own, and some lines are shortened. Lines without a star are invented, or tell what happens in other words. The notes explain a good deal of it.</p>
  <h3>The small numbers</h3><p>A number like <button class="fn" data-f="selva">1</button> means that the line is one of the famous ones. Click it, or press F, to see the Italian with the English under every word, and a short commentary. If you'd sooner not have them, turn them off in the menu. <button class="link" id="h-feet">See all the footnotes</button></p>
  <h3>The names</h3><p>Dante takes it for granted that you know who ran Pisa in 1288, and what Phaethon did with the chariot. Names and events with a solid line under them have a note. Click one, or press P, to see who it was, what happened, and where the note comes from. You can turn the lines off in the menu. <button class="link" id="h-who">See the people and politics</button> <button class="link" id="h-myth">See the Greek myths</button></p>
  <h3>The map</h3><p>The small drawing in the corner shows where you are. On the mountain it shows the seven Ps too. Click it, or press M, to see the whole plan. <button class="link" id="h-map">See the map</button></p>
  <h3>The buttons</h3><p>Back undoes a line or a choice. Auto turns the pages for you. Skip races through what you have already read. Escape opens the menu.</p>
  <h3>The words</h3><p>Words that may need explaining are underlined with dots, like ${gloss('Compline')}. Hold the pointer over one, or tap it.</p>
  <h3>The Italian</h3><p>Every passage that the game quotes is listed by chapter, with both the translations beside it. You can cover them up. <button class="link" id="h-lat">See the Italian</button></p>
  <h3>The paintings</h3><p>Click the picture frame in the top corner, or press H, to see the whole of the painting, who made it and when, where it hangs, and often a short commentary. Hold the pointer over a speaker's name to see whose portrait it is. <button class="link" id="h-pics">See the pictures</button></p>
  <h3>Music</h3><p>In Hell it is ancient. Some of the tunes are real ones, from Greece, Rome and Syria, and the rest are new, for the same instruments. In Purgatory it is medieval, with the chants that the souls sing in the poem. In Paradise it is by Palestrina and Bruckner, and it ends with Holst. <button class="link" id="h-mus">See the list of the music</button></p>
  <h3>Sources</h3><p>The <i>Comedy</i>, first of all. The Italian is the text that Giorgio Petrocchi edited. The English beside it is by Henry Wadsworth Longfellow. The scenes at Ravenna draw on Boccaccio's <i>Life of Dante</i>. The notes draw on the early commentators, and on what has been found in the archives since. The writers quoted in the footnotes, and on the cards for the paintings, are named there, with links. Everything else is in the credits, with full citations. <button class="link" id="h-cred">See the credits</button></p>`);
  $('h-cred').onclick = () => openCredits(); $('h-who').onclick = () => openPeople(); $('h-myth').onclick = openMyths;
  $('h-mus').onclick = openMusic; $('h-feet').onclick = openFeet; $('h-lat').onclick = () => openLatin(); $('h-pics').onclick = openPics; $('h-map').onclick = openMap;
}
const KIND = { new: 'New, for medieval instruments', manner: 'New, for ancient instruments', ancient: 'Ancient', med: 'Medieval', chant: 'Gregorian chant', pal: 'Palestrina', bru: 'Bruckner', holst: 'Gustav Holst' };
function openMusic() {
  const cur = S.mus, T = window.TUNES, n = k => T.filter(t => t[2] === k).length, card = t => `<p${playing && t[0] === cur ? ' class="now"' : ''}><b>${esc(t[1])}</b><span>${KIND[t[2]]}. ${playing && t[0] === cur ? 'Playing now' : esc(t[3])}.</span>${t[4] ? gloss(t[4]) : ''}</p>`;
  const cut = ['wood', 'dawn', 'ascent', 'marsh'].map(k => T.findIndex(t => t[0] === k)), part = (h, x, a, b) => `<h3>${h}</h3><p>${x}</p><div class="tunes">${T.slice(a, b).map(card).join('')}</div>`;
  sheet('Music', `<p>${T.length} pieces, in the order you meet them. The computer plays all of them, on recorded notes of voices without words, and of real instruments.</p>`
    + part('Ravenna', 'The room where he is telling the story.', 0, cut[0])
    + part('Hell', `Music from before Christianity, or from outside it. ${n('ancient')} of the pieces are real, and have come down to us on clay, stone or papyrus, or by ear. Hardly any Roman music was ever written down, and none from the Temple in Jerusalem, so the other ${n('manner')} are new. They are for the instruments that people had.`, cut[0], cut[1])
    + part('Purgatory', 'Medieval. There are recorders, fiddles, lutes and harps, and the chants that the souls sing in the poem.', cut[1], cut[2])
    + part('Paradise', `Giovanni Pierluigi da Palestrina (about 1525 to 1594) and Anton Bruckner (1824 to 1896), and one tune by Gustav Holst. Each piece was chosen for what it is about. The Masses have been cut to a section, and the symphonies to a few bars, arranged for this game.`, cut[2], cut[3])
    + part('Afterwards', 'Ravenna again.', cut[3])
    + `<h3>Where it comes from</h3><p>Every tune that wasn’t written for this game is in the credits, with the people who wrote it out. <button class="link" id="u-cred">See the credits</button></p>`);
  $('u-cred').onclick = () => openCredits('music');
}
// how many of the sins he knew when he saw them
function score() {
  const got = SINS.filter(o => S.sins[o.sin] >= 0), ok = o => o.opts.find(p => p.g.ok), yes = o => o.opts[S.sins[o.sin]] === ok(o), n = got.filter(yes).length; if (!got.length) return '';
  const say = n === got.length ? 'Every one. Virgil would have let you go in front.' : n >= got.length * .75 ? 'Virgil hardly had to help you.' : n >= got.length * .5 ? 'Virgil only had to tell you now and then.' : "Virgil had to tell you a good deal. He didn't mind. He's a born teacher.";
  return `<h3>The sins</h3><p class="score"><b>${n}</b> out of ${got.length}</p><p>That's how many of them you knew when you saw them. ${say}${got.length < SINS.length ? ` You skipped ${plural(SINS.length - got.length, 'place')}, and they aren't counted.` : ''}</p><ol class="cites sins">${got.map(o => `<li class="${yes(o) ? 'yes' : 'no'}"><b>${esc(ok(o).x)}</b><small>${esc(o.at)}${yes(o) ? '' : `. You said: ${esc(o.opts[S.sins[o.sin]].x)}`}</small></li>`).join('')}</ol>`;
}
function finish() {
  S.done = 1; back = []; const v = S.v, best = leader(); store.set('auto', null); store.set('seen', [...seen]); store.set('finished', 1);
  sheet('The end of the road', `<div class="virt"><div><b>${v.F}</b><i>${gloss('Fede')}</i>Faith</div><div><b>${v.S}</b><i>${gloss('Speranza')}</i>Hope</div><div><b>${v.C}</b><i>${gloss('Carità')}</i>Charity</div></div>
  <p>${{ F: 'Your last scene was the wall, because you leaned on faith most.', S: 'Your last scene was the lamp, because you leaned on hope most.', C: 'Your last scene was Sister Beatrice, because you leaned on charity most.' }[best]} There are two others.</p>
  ${v.same_n ? `<p>The poem says what he did or said at ${v.same_n} of the places where you had a choice. You did the same ${plural(v.same, 'time')}.${S.filled ? ' The chapters that you skipped were filled in from the poem.' : ''}</p>` : ''}
  ${score()}<h3>What you carried</h3>${asks()}<h3>What you wrote</h3><p>The lines with gold stars are his. The others are yours.</p><div class="codex">${codex()}</div>
  <div class="acts"><button class="btn main" id="f-again">Begin again</button><button class="btn" id="f-ch">Chapters</button><button class="btn" id="f-lat">The Italian</button><button class="btn" id="f-rec">Notes (${found.size} of ${Object.keys(window.NOTES).length})</button><button class="btn" id="f-t">Title page</button></div>`);
  $('f-again').onclick = begin; $('f-ch').onclick = openChapters; $('f-lat').onclick = () => openLatin(); $('f-rec').onclick = () => openNotes(); $('f-t').onclick = () => { dlg.close(); toTitle(); };
}
function toTitle() { gen++; pages = []; clearStage(0); playing = false; busy = false; waiting = null; typed = null; clearInterval(timer); clearTimeout(autoT); $('choices').hidden = true; $('card').classList.remove('on'); $('title').hidden = false; $('sharing').hidden = false; body.dataset.realm = 'none'; if (S.done) S = fresh(); music('stars'); ambient('off'); titleState(); }
function titleState() { const a = store.get('auto', null); $('t-cont').hidden = !a; $('t-cont').classList.toggle('main', !!a); $('t-new').classList.toggle('main', !a); $('t-cont').textContent = a ? `Continue: ${(n => n ? n + '. ' : '')(chapters.find(c => c.k === now(a.s.ch))?.n)}${chT(now(a.s.ch))}` : ''; }
function begin() { log = []; enter(fresh(), fresh()); }

// ---------- controls ----------
const size = () => document.documentElement.style.setProperty('--size', [0, .88, 1, 1.14, 1.28][conf.size]);
let skipAll = false; const setAuto = v => { auto = v; $('b-auto').setAttribute('aria-pressed', v); if (v && playing && !typed && !waiting) next(); }, setSkip = v => { skip = v; $('b-skip').setAttribute('aria-pressed', v); };
$('t-new').onclick = begin; $('t-cont').onclick = () => { log = []; restore(store.get('auto', null)); }; $('t-ch').onclick = () => { audio(); openChapters(); }; $('t-load').onclick = () => openSaves(false); $('t-about').onclick = openHow;
$('panel').onclick = e => { if (e.target.closest('#bar,#choices,#name[data-k],.pt,.fn')) return; audio(); setSkip(false); next(); };
$('pic').onclick = e => { if (e.target.closest('button')) return; audio(); setSkip(false); next(); };
$('b-back').onclick = rewind; $('b-auto').onclick = () => setAuto(!auto); $('b-skip').onclick = () => { setSkip(!skip); if (skip) { typed ? typed() : next(); } }; $('b-log').onclick = openLog; $('b-book').onclick = openBook; $('b-notes').onclick = () => openNotes(); $('b-menu').onclick = openMenu;
$('lab').onclick = e => { e.stopPropagation(); openPic(S.bg); }; $('t-pics').onclick = openPics; $('t-cred').onclick = () => openCredits(); $('t-lat').onclick = () => openLatin(); $('reg').onclick = e => { e.stopPropagation(); openMap(); };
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
window.GAME = { SINS, score, finish, openWho, openPeople, openMyths, refs, WHO, conf, openFoot, openPic, refoot, FEET, ops, chapters, labels, get S() { return S; }, next, choose, get waiting() { return waiting; }, enter, startChapter, set skipAll(v) { skipAll = v; setSkip(v); }, test, simulate, allowed, TRIALS, chOf, nameOf, cast, screens, get pages() { return pages; }, get mus() { return S.mus; }, lay: n => { top.lastElementChild.src = art(n); top.dataset.n = n; top.classList.add('on'); place(top, n); } };
const hot = window.claude?.hot; hot?.snapshot?.(() => playing ? { d: pack() } : {});
const boot = d => { if (d && d.d && !playing) restore(d.d); }; hot?.ready ? hot.ready(boot) : boot(hot?.data ?? {});
}
