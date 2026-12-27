// Ikki kishini ulaydi. Tanishish: to'rtta ochiq MQTT server (biri ishlasa yetadi), hammasi zal kodi bilan shifrlangan (AES-GCM).
// Keyin to'g'ridan-to'g'ri WebRTC: xabarlar va ovoz. WebRTC chiqmasa, pauza va chat shu serverlar orqali ketaveradi, faqat ovoz bo'lmaydi.
const SERVERS = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://test.mosquitto.org:8081/mqtt', 'wss://broker-cn.emqx.io:8084/mqtt'];
const enc = new TextEncoder(), dec = new TextDecoder();
const ICE = [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }];
class Mqtt {
  constructor(url, topic, on) { Object.assign(this, { url, topic, on, ok: false, dead: false, wait: 1000 }); this.open(); }
  open() {
    const w = this.w = new WebSocket(this.url, 'mqtt'); w.binaryType = 'arraybuffer'; this.buf = new Uint8Array(0); const z = setTimeout(() => w.close(), 25000);
    w.onopen = () => this.pkt(0x10, [...this.str('MQTT'), 4, 2, 0, 40, ...this.str('bk' + Math.random().toString(36).slice(2, 14))]);
    w.onmessage = (e) => { const d = new Uint8Array(e.data), b = new Uint8Array(this.buf.length + d.length); b.set(this.buf); b.set(d, this.buf.length); this.buf = b; this.read(() => clearTimeout(z)); };
    w.onclose = () => { clearTimeout(z); clearInterval(this.ka); this.ok = false; if (!this.dead) { setTimeout(() => !this.dead && this.open(), this.wait); this.wait = Math.min(this.wait * 1.6, 8000); } };
  }
  str(s) { const b = enc.encode(s); return [b.length >> 8, b.length & 255, ...b]; }
  pkt(type, body) { let n = body.length; const h = [type]; do { h.push((n & 127) | (n > 127 ? 128 : 0)); n >>= 7; } while (n); const p = new Uint8Array(h.length + body.length); p.set(h); p.set(body, h.length); if (this.w.readyState === 1) this.w.send(p); }
  read(up) {
    for (;;) {
      const b = this.buf; let n = 0, k = 1, m = 0; if (b.length < 2) return; for (;;) { if (k >= b.length) return; n |= (b[k] & 127) << m; m += 7; if (!(b[k++] & 128)) break; } if (n > 2e5) return this.w.close(); if (b.length < k + n) return;
      const type = b[0] >> 4, x = b.subarray(k, k + n); this.buf = b.slice(k + n);
      if (type === 2) { if (x[1]) return this.w.close(); this.pkt(0x82, [0, 1, ...this.str(this.topic), 0]); this.ka = setInterval(() => this.pkt(0xc0, []), 25000); } else if (type === 9) { up(); this.ok = true; this.wait = 1000; this.on(null); } else if (type === 3) this.on(x.slice(2 + (x[0] << 8 | x[1])));
    }
  }
  pub(d) { if (this.ok) { const t = this.str(this.topic), p = new Uint8Array(t.length + d.length); p.set(t); p.set(d, t.length); this.pkt(0x30, p); } }
  end() { this.dead = true; this.w.close(); }
}
class Aloqa {
  // h: { hi() -> {name, mic}, up(m), down(), msg(m), voice(stream), full(), rtc(holat) }
  constructor(code, uid, h) { Object.assign(this, { code, uid, h, boot: Math.random().toString(36).slice(2), n: Date.now() * 1000, last: {}, mate: null, seen: 0, dc: null, pc: null, track: null, fails: 0 }); this.init(); }
  async init() {
    const sha = (s) => crypto.subtle.digest('SHA-256', enc.encode(s)); this.key = await crypto.subtle.importKey('raw', await sha('birga-kino:' + this.code), 'AES-GCM', false, ['encrypt', 'decrypt']);
    const topic = 'birgakino/' + [...new Uint8Array(await sha('zal:' + this.code))].slice(0, 12).map((x) => x.toString(16).padStart(2, '0')).join(''); if (this.dead) return;
    this.m = SERVERS.map((u) => new Mqtt(u, topic, (d) => (d ? this.raw(d) : this.hello()))); this.iv = setInterval(() => this.beat(), 2000);
  }
  get host() { return !!this.mate && this.uid < this.mate.id; }
  get net() { return !!this.m?.some((x) => x.ok); }
  async cast(o) { o.f = this.uid; o.n = ++this.n; const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, this.key, enc.encode(JSON.stringify(o)))), d = new Uint8Array(12 + c.length); d.set(iv); d.set(c, 12); this.m.forEach((x) => x.pub(d)); }
  hello(to) { this.cast({ t: 'hi', to, boot: this.boot, ...this.h.hi() }); }
  send(o) { if (!this.mate) return; if (this.dc?.readyState === 'open') this.dc.send(JSON.stringify(o)); else this.cast({ ...o, to: this.uid && this.mate.id }); }
  async raw(d) { let o; try { o = JSON.parse(dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: d.slice(0, 12) }, this.key, d.slice(12)))); } catch { return; } if (o.f === this.uid || typeof o.f !== 'string' || (o.to && o.to !== this.uid) || !(o.n > (this.last[o.f] || 0))) return; this.last[o.f] = o.n; this.got(o, o.f); }
  got(o, from) {
    const M = this.mate;
    if (o.t === 'full') { if (!M) { this.h.full(); this.end(); } return; }
    if (o.t === 'hi') {
      if (M && M.id !== from && performance.now() - this.seen < 9000) return this.cast({ t: 'full', to: from });
      this.seen = performance.now(); if (M && M.id === from && M.boot === o.boot) return; this.mate = { id: from, boot: o.boot }; this.fails = 0; this.hello(from); this.h.up(o); if (this.host) this.call(); else this.drop(); return;
    }
    if (!M || M.id !== from) return; this.seen = performance.now(); if (o.t === 'rtc') this.sig(o); else if (o.t === 'bye') this.lost(); else this.h.msg(o);
  }
  beat() { if (!this.mate) { if (this.net) this.hello(); return; } if (performance.now() - this.seen > 11000) return this.lost(); this.send({ t: 'ping', c: performance.now() }); if (this.host && this.dc?.readyState !== 'open' && performance.now() - this.callAt > 16000 && this.fails < 6) this.call(); }
  lost() { if (!this.mate) return; this.mate = null; this.drop(); this.h.down(); }
  drop() { this.pc?.close(); this.pc = this.dc = null; }

  make() {
    this.drop(); const pc = this.pc = new RTCPeerConnection({ iceServers: ICE });
    pc.ontrack = (e) => this.h.voice(new MediaStream([e.track])); pc.onconnectionstatechange = () => { if (pc !== this.pc) return; const s = pc.connectionState; if (s === 'connected') this.fails = 0; if (s === 'failed') { this.dc = null; this.callAt = 0; } this.h.rtc(s); };
    pc.ondatachannel = (e) => this.chan(e.channel); return pc;
  }
  chan(c) { c.onmessage = (e) => { if (c === this.dc && this.mate) { let o; try { o = JSON.parse(e.data); } catch { return; } this.got(o, this.mate.id); } }; c.onopen = () => { this.h.rtc('open'); }; c.onclose = () => { if (c === this.dc) this.dc = null; }; this.dc = c; }
  gather(pc) { return new Promise((r) => { if (pc.iceGatheringState === 'complete') return r(); const z = setTimeout(r, 2500); pc.addEventListener('icegatheringstatechange', () => { if (pc.iceGatheringState === 'complete') { clearTimeout(z); r(); } }); }); }
  // Ovoz tejamkor: 28 kbit/s, jim turganda deyarli hech narsa ketmaydi
  thin(s) { return s.replace(/useinbandfec=1/g, 'useinbandfec=1;usedtx=1;maxaveragebitrate=28000'); }
  async call() { this.callAt = performance.now(); if (++this.fails === 3) this.h.rtc('novoice'); const pc = this.make(); this.chan(pc.createDataChannel('k')); const tr = pc.addTransceiver('audio', { direction: 'sendrecv' }); if (this.track) tr.sender.replaceTrack(this.track); await pc.setLocalDescription(await pc.createOffer()); await this.gather(pc); if (pc === this.pc) this.cast({ t: 'rtc', to: this.mate?.id, k: this.callAt, s: pc.localDescription.toJSON() }); }
  async sig(o) {
    try {
      if (o.s?.type === 'offer' && !this.host) { const pc = this.make(); await pc.setRemoteDescription({ type: 'offer', sdp: this.thin(o.s.sdp) }); const tr = pc.getTransceivers()[0]; tr.direction = 'sendrecv'; if (this.track) tr.sender.replaceTrack(this.track); await pc.setLocalDescription(await pc.createAnswer()); await this.gather(pc); if (pc === this.pc) this.cast({ t: 'rtc', to: this.mate?.id, k: o.k, s: pc.localDescription.toJSON() }); }
      else if (o.s?.type === 'answer' && this.host && o.k === this.callAt && this.pc?.signalingState === 'have-local-offer') await this.pc.setRemoteDescription({ type: 'answer', sdp: this.thin(o.s.sdp) });
    } catch (e) { console.warn('rtc', e.message); }
  }
  mic(track) { this.track = track; const tr = this.pc?.getTransceivers()[0]; if (tr) tr.sender.replaceTrack(track); }
  bye() { if (this.mate) this.send({ t: 'bye' }); }
  end() { this.dead = true; clearInterval(this.iv); this.m?.forEach((x) => x.end()); this.drop(); }
}
