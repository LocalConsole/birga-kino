// Ikki pleyerni birga yurgizadi. Tarmoq va ekranni bilmaydi: player va send tashqaridan beriladi (sinov: node sinx.test.mjs).
// player: act() -> 'play'|'pause'|'buf'|'none', time(), dur(), play(), pause(), seek(t), rate(r), step
class Sinx {
  constructor({ send, now = () => performance.now(), on = () => {} }) { Object.assign(this, { send, now, on, host: false, linked: false, lat: 0, p: null, S: { rev: 0, src: null, playing: false, pos: 0 }, peerWait: false, mine: false, pend: 0, last: 0, lt: 0, bufAt: 0, blocked: false, diff: null, fix: 0 }); }
  get want() { return this.S.playing && !this.peerWait; }
  here() { return this.p ? this.p.time() : this.S.pos; }
  state(force) { return { t: 'state', rev: this.S.rev, src: this.S.src, playing: this.S.playing, pos: this.here(), force: !!force }; }
  setSrc(src) { this.p = null; this.S = { rev: this.S.rev + 1, src, playing: false, pos: 0 }; this.peerWait = this.linked && src.type === 'file'; this.mine = false; this.send(this.state()); this.on('src', src); }
  clear() { this.p = null; this.S = { rev: this.S.rev, src: null, playing: false, pos: 0 }; this.mine = this.peerWait = this.blocked = false; this.pend = 0; }
  ready(p) { this.p = p; this.blocked = false; this.bufAt = 0; this.drive(this.S.pos); this.wait(false); this.send({ t: 'ask' }); this.on('change'); }
  drive(target) {
    const p = this.p; if (!p) return; const w = this.want; this.target = target;
    if (target != null && Math.abs(p.time() - target) > (w ? 0.5 : 0.12)) p.seek(target);
    if (w) p.play(); else p.pause(); this.unrate(); this.pend = this.now() + 2500; this.last = p.time(); this.lt = this.now();
  }
  user(playing, pos) { if (playing && this.S.playing) this.peerWait = false; /* ikkinchi bosish: kutmasdan davom */ this.S.rev++; this.S.playing = playing; this.S.pos = pos; this.drive(null); this.send({ ...this.state(), pos }); this.on('change'); }
  toggle() { this.blocked = false; this.user(this.S.playing ? this.peerWait : true, this.here()); }
  jump(d) { if (!this.p) return; const t = Math.max(0, Math.min(this.p.time() + d, (this.p.dur() || 1e9) - 0.5)); this.S.rev++; this.S.pos = t; this.drive(t); this.send({ ...this.state(), pos: t }); }
  wait(v) { if (v !== this.mine) { this.mine = v; this.send({ t: 'wait', v, pos: this.here() }); this.on('change'); } }
  link(up) { this.linked = up; if (up) { this.peerWait = false; this.send(this.state()); this.send({ t: 'wait', v: this.mine }); } else if (this.S.playing) { this.peerWait = true; this.S.pos = this.here(); this.drive(null); } else this.peerWait = false; this.on('change'); }
  unrate() { if (this.fix && this.p) this.p.rate(1); this.fix = 0; }

  get(m) {
    const S = this.S, ok = (x) => typeof x === 'number' && isFinite(x) && x >= 0;
    if (m.t === 'ask') { if (this.p) this.send(this.state(true)); }
    else if (m.t === 'wait') { this.peerWait = !!m.v; if (S.src) this.drive(!m.v && S.playing && ok(m.pos) ? m.pos : null); this.on('change'); }
    else if (m.t === 'state') {
      if (!ok(m.rev) || !ok(m.pos) || !(m.rev > S.rev || (m.rev === S.rev && (m.force || !this.host)))) return;
      const fresh = m.src && JSON.stringify(m.src) !== JSON.stringify(S.src); if (m.src && !Sinx.src(m.src)) return;
      this.S = { rev: m.rev, src: m.src || S.src, playing: !!m.playing, pos: m.pos }; if (fresh) { this.p = null; this.mine = false; this.on('src', this.S.src); this.wait(true); }
      this.drive(m.pos + (this.want ? this.lat : 0)); this.on('change');
    } else if (m.t === 'tick' && !this.host && ok(m.pos) && m.rev === S.rev && m.run && this.p && !this.pend && this.want && this.p.act() === 'play') this.align(m.pos + this.lat);
  }
  // Kichik farq tezlik bilan tekislanadi: qayta yuklash bo'lmaydi
  align(target) {
    const d = this.p.time() - target, a = Math.abs(d); this.diff = d; this.on('diff'); if (this.fix > this.now()) return; this.unrate();
    if (a > 3) this.drive(target); else if (a > (this.p.step > 0.1 ? 0.25 : 0.08)) { this.p.rate(d > 0 ? 1 - this.p.step : 1 + this.p.step); this.fix = this.now() + Math.min(4000, a / this.p.step * 1000); }
  }
  tick() { if (this.host && this.linked && this.p) this.send({ t: 'tick', rev: this.S.rev, pos: this.p.time(), run: this.p.act() === 'play' }); }

  poll() {
    const p = this.p, n = this.now(); if (!this.S.src) return; if (!p) return this.wait(true);
    const a = p.act(), t = p.time(), el = (n - this.lt) / 1000, w = this.want, stuck = a === 'buf' || (a === 'none' && w); let late = false;
    if (this.fix && n > this.fix) this.unrate(); this.lt = n;
    if (stuck) { if (!this.bufAt) this.bufAt = this.kick = n; if (a === 'none' && n - this.kick > 5000) { this.kick = n; p.play(); } // YouTube ba'zan jim qoladi
      if (!this.pend && Math.abs(t - this.last) > 1.5 && (a === 'buf' || t > 1)) { this.last = t; this.S.rev++; this.S.pos = t; this.send({ ...this.state(), pos: t }); } // yuklanmagan joyga o'tkazildi
      if (n - this.bufAt > 700) this.wait(true); if (a === 'none' && n - this.bufAt > 15000 && !this.blocked) { this.blocked = true; this.on('change'); } if (this.pend) { this.pend = n + 1500; this.last = t; } return; }
    this.bufAt = 0; this.wait(false);
    if (this.pend) { this.last = t; if ((a === 'play') === w && (this.target == null || Math.abs(t - this.target) < 2.5)) { this.pend = 0; if (this.blocked) { this.blocked = false; this.on('change'); } return; } if (n < this.pend) return; this.pend = 0; late = true; }
    const d = t - this.last - (a === 'play' ? el : 0); this.last = t;
    if ((a === 'play') !== w) {
      if (a === 'play') this.user(true, t); // odam o'zi bosdi
      else if (late) { this.blocked = true; this.on('change'); } // brauzer o'zi boshlashga ruxsat bermadi
      else if (!p.dur() || t < p.dur() - 1) this.user(false, t); else { this.S.playing = false; this.on('change'); }
    } else if (Math.abs(d) > (a === 'play' ? 1.5 : 0.4)) { this.S.rev++; this.S.pos = t; this.send({ ...this.state(), pos: t }); }
  }
  static src(s) { return !!s && (s.type === 'timer' || (s.type === 'url' && !!Sinx.link(s.url)) || (s.type === 'yt' && /^[\w-]{11}$/.test(s.id)) || (s.type === 'file' && typeof s.name === 'string' && s.name.length < 300 && typeof s.dur === 'number')); }
  static link(u) { try { const x = new URL(String(u).trim()); return x.protocol === 'https:' && x.href.length < 2000 ? x.href : ''; } catch { return ''; } }
  static yt(u) { u = String(u).trim(); if (/^[\w-]{11}$/.test(u)) return u; try { const x = new URL(/^https?:/.test(u) ? u : 'https://' + u), h = x.hostname.replace(/^(www|m|music)\./, ''); const id = h === 'youtu.be' ? x.pathname.slice(1, 12) : /^youtube(-nocookie)?\.com$/.test(h) ? x.searchParams.get('v') || (/^\/(?:shorts|live|embed)\/([\w-]{11})/.exec(x.pathname) || [])[1] : ''; return /^[\w-]{11}$/.test(id || '') ? id : ''; } catch { return ''; } }
}
if (typeof module !== 'undefined') module.exports = Sinx;
