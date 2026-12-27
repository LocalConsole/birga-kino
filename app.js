const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const T = {
  title: ['Кино вдвоём', 'Birga kino'], h1: ['Одно кино на двоих', 'Ikki kishiga bitta kino'], lead: ['Вы в разных местах, а фильм идёт одновременно. Один нажал паузу, остановилось у обоих.', 'Siz boshqa-boshqa joydasiz, film esa bir vaqtda ketadi. Bittangiz pauza bossa, ikkalangizda to‘xtaydi.'],
  seat: ['места', 'joy'], make: ['Открыть зал', 'Zal ochish'], makeB: ['Позвать друга', 'Do‘stni chaqirish'], come: ['Вас позвали в кино', 'Sizni kinoga chaqirishdi'], comeB: ['Войти в зал', 'Zalga kirish'], name: ['Ваше имя', 'Ismingiz'],
  st1: ['Откройте зал и отправьте ссылку другу', 'Zal oching va havolani do‘stingizga yuboring'], st2: ['Вставьте ссылку YouTube или откройте одинаковый файл у обоих', 'YouTube havolasini qo‘ying yoki ikkalangiz bir xil faylni oching'], st3: ['Включите микрофон и смотрите вместе', 'Mikrofonni yoqing va birga ko‘ring'],
  pickH: ['Что смотрим?', 'Nima ko‘ramiz?'], ytP: ['Ссылка на YouTube или видео .mp4', 'YouTube yoki .mp4 video havolasi'], open: ['Открыть', 'Ochish'], file: ['Открыть файл с устройства', 'Qurilmadan fayl ochish'], fileN: ['Файл никуда не загружается. Такой же нужен и другу. Лучше всего MP4.', 'Fayl hech qayerga yuklanmaydi. Do‘stingizda ham shunday fayl bo‘lsin. MP4 eng yaxshisi.'],
  same: ['Друг открыл файл «{x}». Откройте такой же у себя', 'Do‘stingiz «{x}» faylini ochdi. O‘zingizda ham shuni oching'], back: ['Назад на 10 секунд', '10 soniya orqaga'], fwd: ['Вперёд на 10 секунд', '10 soniya oldinga'], other: ['Другой фильм', 'Boshqa film'], full: ['На весь экран', 'Butun ekran'],
  play: ['Пуск', 'Boshlash'], pause: ['Пауза', 'Pauza'], invite: ['Скопировать ссылку для друга', 'Do‘st uchun havolani nusxalash'], copied: ['Ссылка скопирована', 'Havola nusxalandi'], msgP: ['Сообщение', 'Xabar'], sendB: ['Отправить', 'Yuborish'],
  friend: ['Друг', 'Do‘st'], in: ['в зале', 'zalda'], away: ['ещё не пришёл', 'hali kelmadi'], conn: ['подключаемся', 'ulanmoqda'], lost: ['связь пропала', 'aloqa uzildi'], micOn: ['Микрофон включён', 'Mikrofon yoqilgan'], micOff: ['Включить микрофон', 'Mikrofonni yoqish'], talk: ['микрофон включён', 'mikrofoni yoqiq'],
  noMic: ['Нет доступа к микрофону. Разрешите его в настройках браузера.', 'Mikrofonga ruxsat yo‘q. Brauzer sozlamalarida ruxsat bering.'], head: ['В наушниках друг не услышит звук фильма дважды.', 'Quloqchinda do‘stingiz film ovozini ikki marta eshitmaydi.'],
  wPeer: ['Ждём друга: у него загружается', 'Do‘stni kutyapmiz: unda yuklanmoqda'], wLost: ['Друг отключился, фильм ждёт', 'Do‘st uzildi, film kutib turibdi'], wMe: ['У вас загружается, друг ждёт', 'Sizda yuklanmoqda, do‘stingiz kutyapti'], wGo: ['Не ждать', 'Kutmaslik'], tap: ['Браузер ждёт вашего нажатия', 'Brauzer bosishingizni kutyapti'], tapB: ['Смотреть', 'Ko‘rish'],
  sync: ['Идёт вместе', 'Birga ketmoqda'], solo: ['Друг ещё не вошёл. Отправьте ему ссылку.', 'Do‘stingiz hali kirmagan. Havolani yuboring.'], paused: ['Пауза у обоих', 'Ikkalangizda pauza'], came: ['{x} в зале', '{x} zalda'], left: ['{x}: связь пропала, ждём', '{x}: aloqa uzildi, kutyapmiz'], fullR: ['В этом зале уже двое', 'Bu zalda ikki kishi bor'], noNet: ['Не удаётся подключиться. Проверьте интернет.', 'Ulanib bo‘lmayapti. Internetni tekshiring.'],
  sound: ['Громкость', 'Ovoz balandligi'], vFilm: ['Фильм', 'Film'], vFr: ['Голос друга', 'Do‘st ovozi'],
  timer: ['Фильм на другом сайте', 'Film boshqa saytda'], tmN: ['Откройте фильм в другой вкладке. Нажмите «Пуск» здесь: на счёт «0» оба запускаете фильм. Пауза и перемотка видны и слышны обоим.', 'Filmni boshqa oynada oching. Bu yerda «Boshlash»ni bosing: «0» bo‘lganda ikkalangiz filmni yoqasiz. Pauza va o‘tkazish ikkalangizga ko‘rinadi va eshitiladi.'], tmGo: ['Включайте фильм', 'Filmni yoqing'], tmSt: ['Пауза. Остановите фильм', 'Pauza. Filmni to‘xtating'], tmAt: ['Поставьте фильм на это время', 'Filmni shu vaqtga qo‘ying'],
  haveH: ['У друга есть этот же файл?', 'Do‘stingizda ham shu fayl bormi?'], haveP: ['Если нет, покажем с вашего устройства. Пауза и перемотка будут работать у обоих, уйдёт до 2,5 ГБ в час.', 'Bo‘lmasa, sizning qurilmangizdan ko‘rsatamiz. Pauza va o‘tkazish ikkalangizda ishlaydi, soatiga 2,5 GB gacha ketadi.'], haveN: ['Нет, показать другу мой', 'Yo‘q, menikini ko‘rsatish'], haveY: ['Да, файл есть у обоих', 'Ha, ikkalamizda bor'],
  pageH: ['Это страница, а не само видео', 'Bu sahifa, videoning o‘zi emas'], pageP: ['Откройте её, поставьте фильм на начало, потом вернитесь и покажите ту вкладку другу.', 'Uni oching, filmni boshiga qo‘ying, keyin qaytib, o‘sha oynani do‘stingizga ko‘rsating.'], page1: ['1. Открыть страницу фильма', '1. Film sahifasini ochish'], page2: ['2. Показать её другу', '2. Uni do‘stimga ko‘rsatish'], no: ['Отмена', 'Bekor qilish'], askPs: ['Попросить паузу', 'Pauza so‘rash'], asked: ['{x} просит паузу', '{x} pauza so‘rayapti'], sent: ['Попросили остановить фильм', 'Filmni to‘xtatishni so‘radik'], live: ['Друг смотрит ваш фильм', 'Do‘stingiz filmingizni ko‘ryapti'], noCap: ['Этот браузер не умеет показывать файл другу. Откройте сайт в Chrome.', 'Bu brauzer faylni do‘stga ko‘rsata olmaydi. Saytni Chrome’da oching.'],
  share: ['Показать другу мой экран', 'Ekranimni do‘stimga ko‘rsatish'], shareN: ['Фильм играет у вас в другой вкладке, друг видит и слышит его. До 2,5 ГБ в час, на слабом интернете меньше.', 'Film sizda boshqa oynada ketadi, do‘stingiz uni ko‘radi va eshitadi. Soatiga 2,5 GB gacha, sekin internetda kamroq.'], sharePh: ['Показать экран можно только с компьютера. Смотреть можно и с телефона.', 'Ekranni faqat kompyuterdan ko‘rsatsa bo‘ladi. Telefondan ko‘rish mumkin.'],
  scrOn: ['Друг видит ваш экран', 'Do‘stingiz ekraningizni ko‘ryapti'], scrTip: ['Включите фильм в той вкладке, которую выбрали. Пауза там сработает у обоих. Эту вкладку не закрывайте.', 'Tanlagan oynangizda filmni yoqing. U yerdagi pauza ikkalangizda ishlaydi. Bu oynani yopmang.'], scrStop: ['Закончить показ', 'Ko‘rsatishni tugatish'], scrGo: ['{x} показывает вам фильм', '{x} sizga film ko‘rsatyapti'], scrEnd: ['Показ экрана закончен', 'Ekran ko‘rsatish tugadi'], scrWait: ['Сначала дождитесь друга в зале', 'Avval do‘stingiz zalga kirsin'], scrMute: ['Звук фильма не передаётся. Выбирайте «Вкладка Chrome» с фильмом и включите звук вкладки. Тогда и уведомлений не слышно.', 'Film ovozi o‘tmayapti. «Chrome varag‘i» bo‘limidan film varag‘ini tanlab, ovozini yoqing. Shunda bildirishnomalar ham eshitilmaydi.'], scrBad: ['Экран не проходит через эту сеть. Попробуйте другой интернет или звонок в Telegram.', 'Ekran bu tarmoqdan o‘tmayapti. Boshqa internet yoki Telegram qo‘ng‘irog‘ini sinab ko‘ring.'], snd: ['Включить звук', 'Ovozni yoqish'], sndT: ['Звук выключен браузером', 'Brauzer ovozni o‘chirib qo‘ydi'],
  noVo: ['Голос через эту сеть не проходит. Пауза и чат работают, а позвонить можно в Telegram.', 'Bu tarmoqdan ovoz o‘tmayapti. Pauza va chat ishlaydi, ovoz uchun Telegram’dan qo‘ng‘iroq qiling.'],
  badU: ['Нужна ссылка на YouTube или на сам видеофайл (https)', 'YouTube havolasi yoki video faylning o‘z havolasi kerak (https)'], badL: ['По этой ссылке открывается не само видео. Подойдёт ссылка на файл .mp4.', 'Bu havolada videoning o‘zi yo‘q. .mp4 faylga olib boradigan havola kerak.'], badF: ['Браузер не открывает этот файл. Попробуйте MP4.', 'Brauzer bu faylni ocholmadi. MP4 ni sinab ko‘ring.'], diffF: ['Длина файлов разная, фильм может не совпасть', 'Fayllar uzunligi har xil, film mos tushmasligi mumkin'], noE: ['Автор запретил показывать это видео на других сайтах', 'Muallif bu videoni boshqa saytlarda ko‘rsatishni taqiqlagan'], noV: ['Видео не найдено или закрыто', 'Video topilmadi yoki yopiq'],
};
const mem = { get(k) { try { return localStorage.getItem('bk-' + k); } catch { return null; } }, set(k, v) { try { localStorage.setItem('bk-' + k, v); } catch { /* xotira yopiq */ } } };
const rnd = (n) => Array.from(crypto.getRandomValues(new Uint8Array(n)), (b) => 'abcdefghjkmnpqrstuvwxyz23456789'[b % 31]).join('');
let lang = mem.get('lang') || (/^uz/.test(navigator.language) ? 'uz' : 'ru'), code = /^#([a-z0-9]{8,16})$/.exec(location.hash)?.[1] || '', invited = !!code;
const t = (k, x) => T[k][lang === 'uz' ? 1 : 0].replace('{x}', x);
const scr = { own: null, st: null, out: null, in: null, pc: null, k: 0, tap: false };
const fr = { name: '', mic: false, st: 'away' }, sync = new Sinx({ send: (m) => send(m), on: (e, d) => (e === 'src' ? onSrc(d) : draw()) });

function draw() {
  const p = sync.p, S = sync.S, on = S.playing && !sync.peerWait;
  const own = scr.own, sc = !!(scr.in || (scr.out && !own)), run = own ? !own.el.paused : scr.in ? !!scr.st?.p : S.playing;
  $('#play').disabled = $('#b10').disabled = $('#f10').disabled = !p; $('#other').hidden = !S.src && !scr.own; $('#inv').hidden = fr.st === 'in'; $('#room').classList.toggle('film', !!scr.out || !!scr.in || (!!p && !picking)); $('#room').classList.toggle('see', !!scr.out && !own); $('#room').classList.toggle('live', !!scr.in); if (scr.in && !scr.st) for (const i of ['#b10', '#f10']) $(i).disabled = true; $('#full').hidden = !document.fullscreenEnabled;
  $('#ppI').setAttribute('d', S.playing ? 'M7 5h4v14H7zM13 5h4v14h-4z' : 'M8 5v14l11-7z'); $('#ppT').textContent = t(S.playing ? 'pause' : 'play'); $('#play').setAttribute('aria-label', t(S.playing ? 'pause' : 'play'));
  $('#frN').textContent = fr.name || t('friend'); $('#frS').textContent = fr.st === 'in' ? t(fr.mic ? 'talk' : 'in') : t(fr.st); $('#fr').classList.toggle('on', fr.st === 'in'); $('#me').classList.add('on'); $('#meN').textContent = $('#nm').value; $('#meS').textContent = t(mic.on ? 'talk' : 'in');
  $('#mic').textContent = t(mic.on ? 'micOn' : 'micOff'); $('#mic').setAttribute('aria-pressed', mic.on);
  $('#scr').hidden = !sc; $('#scrMe').hidden = !!scr.in; $('#scrV').hidden = !scr.in; if (own || scr.in) { for (const i of ['#play', '#b10', '#f10']) $(i).disabled = false; $('#ppI').setAttribute('d', run ? 'M7 5h4v14H7zM13 5h4v14h-4z' : 'M8 5v14l11-7z'); const w = scr.in && !scr.st ? t('askPs') : t(run ? 'pause' : 'play'); if (scr.in && !scr.st) $('#ppI').setAttribute('d', 'M7 5h4v14H7zM13 5h4v14h-4z'); $('#ppT').textContent = w; $('#play').setAttribute('aria-label', w); }
  const h = scr.in ? (scr.tap ? 'sndT' : '') : sc || !p ? '' : sync.blocked ? 'tap' : S.playing && sync.peerWait ? (sync.linked ? 'wPeer' : 'wLost') : ''; $('#hold').hidden = !h; if (h) { $('#holdT').textContent = t(h); $('#holdB').textContent = t(h === 'tap' ? 'tapB' : h === 'sndT' ? 'snd' : 'wGo'); }
  $('#stat').textContent = scr.st ? hms(scr.st.x) + ' / ' + hms(scr.st.d) : scr.in ? t('scrGo', fr.name || t('friend')) : own ? t(fr.st === 'in' ? 'live' : 'solo') : scr.out ? t('scrOn') : !S.src || !p ? (sync.linked ? '' : t('solo')) : sync.mine && S.playing ? t('wMe') : !sync.linked ? t(fr.st === 'lost' ? 'wLost' : 'solo') : on ? t('sync') : S.playing ? '' : t('paused');
  $('#pick').hidden = sc || !!own || (!!p && !picking); $('#pickH').textContent = S.src?.type === 'file' && !p ? t('same', S.src.name) : t('pickH');
}
function words() { document.documentElement.lang = lang; document.title = t('title'); $$('[data-t]').forEach((e) => { e.textContent = t(e.dataset.t); }); $$('[data-tp]').forEach((e) => { e.placeholder = t(e.dataset.tp); e.setAttribute('aria-label', t(e.dataset.tp)); }); $$('[data-ta]').forEach((e) => e.setAttribute('aria-label', t(e.dataset.ta))); $$('[data-l]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.l === lang)); $('#tt').textContent = t(invited ? 'come' : 'make'); $('#goB').textContent = t(invited ? 'comeB' : 'makeB'); draw(); }
function note(text, cls = 'sys') { const p = document.createElement('p'); p.className = cls; p.textContent = text; const l = $('#log'); l.append(p); while (l.children.length > 300) l.firstChild.remove(); l.scrollTop = l.scrollHeight; if (cls !== 'my' && document.fullscreenElement) { const q = document.createElement('p'); q.textContent = text; $('#pops').append(q); setTimeout(() => q.remove(), 6000); } }

/* Pleyerlar */
let picking = false, gen = 0;
function videoPlayer(file) {
  return new Promise((ok, no) => { const v = document.createElement('video'); v.controls = true; v.playsInline = true; v.preload = 'auto'; v.src = typeof file === 'string' ? file : URL.createObjectURL(file); let bad = false;
    v.onloadedmetadata = () => (v.videoWidth ? ok({ el: v, step: 0.06, act: () => (bad ? 'none' : v.ended ? 'pause' : v.seeking || (!v.paused && v.readyState < 3) ? 'buf' : v.paused ? 'pause' : 'play'), time: () => v.currentTime, dur: () => v.duration, vol: (x) => { v.volume = x; }, play: () => { v.play().then(() => { bad = false; }, (e) => { if (e.name === 'NotAllowedError') bad = true; }); }, pause: () => v.pause(), seek: (x) => { v.currentTime = x; }, rate: (r) => { v.playbackRate = r; }, end() { v.pause(); URL.revokeObjectURL(v.src); v.remove(); } }) : no()); v.onerror = no; });
}
let ytApi; const loadYt = () => (ytApi ||= new Promise((ok, no) => { window.onYouTubeIframeAPIReady = ok; const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.onerror = () => { ytApi = null; no(); }; document.head.append(s); }));
async function ytPlayer(id) {
  await loadYt(); return new Promise((ok, no) => { const d = document.createElement('div'); $('#pl').replaceChildren(d); let cue = 0;
    const p = new YT.Player(d, { videoId: id, host: 'https://www.youtube-nocookie.com', playerVars: { playsinline: 1, rel: 0, fs: document.fullscreenEnabled ? 0 : 1, origin: location.origin }, events: {
      onReady: () => { const st = () => p.getPlayerState(), idle = () => [-1, 5].includes(st()); ok({ el: null, step: 0.25, act: () => ({ 0: 'pause', 1: 'play', 2: 'pause', 3: 'buf' })[st()] || 'none', time: () => (st() === 5 ? cue : p.getCurrentTime() || 0), dur: () => p.getDuration(), vol: (x) => p.setVolume(x * 100), play: () => p.playVideo(), pause: () => { if (!idle()) p.pauseVideo(); }, seek: (x) => { if (idle() && !sync.want) { cue = x; p.cueVideoById({ videoId: id, startSeconds: x }); } else p.seekTo(x, true); }, rate: (r) => p.setPlaybackRate(r), end: () => p.destroy() }); },
      onError: (e) => { note(t([101, 150, 153].includes(e.data) ? 'noE' : 'noV')); picking = true; draw(); no(); } } }); });
}
// Film boshqa saytda: pleyer o'rnida umumiy soat, har o'zgarishda signal
function beep(f, ms = 160) { try { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f; g.gain.value = 0.22; o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + ms / 1000); } catch { /* ovozsiz */ } }
const hms = (x) => { x = Math.floor(x); return [Math.floor(x / 3600), Math.floor(x / 60) % 60, x % 60].map((n) => String(n).padStart(2, '0')).join(':'); };
function timerPlayer() {
  const el = document.createElement('div'); el.className = 'clock'; el.innerHTML = '<p></p><b></b><small></small>'; const [say, big, small] = el.children; let x = 0, at = 0, on = false, word = 'tmAt', left = 0;
  const time = () => (on ? x + Math.max(0, performance.now() - at) / 1000 : x), iv = setInterval(() => { const l = on ? Math.ceil((at - performance.now()) / 1000) : 0; if (l !== left) { if (l > 0) beep(520); else if (on) beep(1040, 420); left = l; } big.textContent = l > 0 ? l : hms(time()); say.textContent = l > 0 ? '' : t(word); small.textContent = t('tmN'); }, 100);
  return { el, step: 0.06, act: () => (on ? 'play' : 'pause'), time, dur: () => 36000, vol() {}, rate() {}, play() { if (!on) { on = true; word = 'tmGo'; at = performance.now() + 3000; left = 0; } }, pause() { if (on) { x = time(); on = false; word = 'tmSt'; beep(300, 420); } }, seek(v) { x = v; word = 'tmAt'; if (on) at = performance.now() + 3000; }, end() { clearInterval(iv); } };
}
let cur = null;
async function mount(make) { const my = ++gen; cur?.end(); cur = null; $('#pl').replaceChildren(); try { const p = await make(); if (my !== gen) return p.end(); cur = p; p.vol(vol.f / 100); if (p.el) $('#pl').replaceChildren(p.el); picking = false; sync.ready(p); return p; } catch { if (my === gen) draw(); return null; } }
function onSrc(s) { picking = false; if (s.type === 'yt') mount(() => ytPlayer(s.id)); else if (s.type === 'url') mount(() => videoPlayer(s.url).catch(() => { note(t('badL')); picking = true; throw 0; }).catch((x) => { if (s.url === tried) page(s.url); throw x; })); else if (s.type === 'timer') mount(async () => timerPlayer()); else { gen++; cur?.end(); cur = null; $('#pl').replaceChildren(); } draw(); }
$('#ytF').onsubmit = (e) => { e.preventDefault(); const id = Sinx.yt($('#yt').value); const url = id ? '' : Sinx.link($('#yt').value); if (!id && !url) return note(t('badU')); $('#yt').value = ''; tried = url; if (scr.own) endLive(); sync.setSrc(id ? { type: 'yt', id } : { type: 'url', url }); };
$('#file').onchange = async (e) => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return; let p; try { p = await videoPlayer(f); } catch { return note(t('badF')); }
  const s = sync.S.src, join = s?.type === 'file' && !sync.p && !picking; if (!join) { ask('haveH', 'haveP', [['haveN', () => goLive(p)], ['haveY', () => { sync.setSrc({ type: 'file', name: f.name.slice(0, 200), dur: p.dur() }); mount(async () => p); }], ['no', () => p.end()]]); return; } if (Math.abs(s.dur - p.dur()) > 2) note(t('diffF')); mount(async () => p);
};
$('#timer').onclick = () => sync.setSrc({ type: 'timer', k: rnd(6) });
$('#other').onclick = () => { if (scr.own) return stopShare(); picking = !picking; if (picking && sync.S.playing) sync.user(false, sync.here()); draw(); };
$('#play').onclick = () => { if (scr.in) { if (scr.st) ctl(scr.st.p ? 'pause' : 'play'); else { send({ t: 'scr', ctl: 'ask' }); note(t('sent')); } return; } if (scr.own) return ctl(scr.own.el.paused ? 'play' : 'pause'); picking = false; if (sync.S.playing) sync.user(false, sync.here()); else sync.toggle(); draw(); }; for (const [i, d] of [['#b10', -10], ['#f10', 10]]) $(i).onclick = () => (scr.in || scr.own ? ctl('jump', d) : sync.jump(d));
$('#holdB').onclick = () => { if (scr.in) { $('#scrV').muted = false; $('#scrV').play().catch(() => {}); scr.tap = false; } else if (sync.blocked) { sync.blocked = false; sync.drive(null); } else sync.user(true, sync.here()); draw(); };
$('#full').onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); else $('#screen').requestFullscreen(); };
document.addEventListener('keydown', (e) => { if (e.code === 'Space' && (sync.p || scr.own || scr.in) && !$('#room').hidden && !e.target.closest('input,button,video')) { e.preventDefault(); $('#play').click(); } });

/* Aloqa */
let net = null, rtts = [];
const send = (m) => net?.send(m), sid = (() => { try { const x = sessionStorage.getItem('bk-sid') || rnd(16); sessionStorage.setItem('bk-sid', x); return x; } catch { return rnd(16); } })();
function start() {
  fr.st = 'conn'; let told = false;
  net = new Aloqa(code, sid, {
    hi: () => ({ name: $('#nm').value, mic: mic.on }),
    up(m) { rtts = []; fr.name = String(m.name || '').slice(0, 24); fr.mic = !!m.mic; fr.st = 'in'; sync.host = net.host; note(t('came', fr.name || t('friend'))); sync.link(true); if (scr.out) offer(); draw(); },
    down() { fr.st = 'lost'; fr.mic = false; $('#voice').srcObject = null; note(t('left', fr.name || t('friend'))); sync.link(false); if (scr.in) unsee(); draw(); },
    voice(s) { $('#voice').srcObject = s; $('#voice').play().catch(() => {}); if (fixed && ac) { gain?.disconnect(); gain = ac.createGain(); ac.createMediaStreamSource(s).connect(gain).connect(ac.destination); $('#voice').muted = true; } setVol(); meter(s, '#fr'); },
    full() { fr.st = 'away'; note(t('fullR')); draw(); },
    rtc(s) { if (s === 'open') rtts = []; if (s === 'novoice' && !told) { told = true; note(t('noVo')); } },
    msg(m) {
      if (m.t === 'ping') send({ t: 'pong', c: m.c }); else if (m.t === 'pong') { rtts = [...rtts, performance.now() - m.c].filter((x) => x >= 0).slice(-6); if (rtts.length) sync.lat = Math.min(...rtts) / 2000; }
      else if (m.t === 'scr') scrMsg(m); else if (m.t === 'mic') { fr.mic = !!m.on; draw(); } else if (m.t === 'say') note(String(m.x).slice(0, 500), 'fr'); else if (m.t === 'em') { if (EM.includes(m.x)) fly(m.x); } else sync.get(m);
    },
  });
  setTimeout(() => { if (!net.net) note(t('noNet')); if (fr.st === 'conn') { fr.st = 'away'; draw(); } }, 30000);
}
setInterval(() => sync.tick(), 2000);
setInterval(() => sync.poll(), 200);

/* Ovoz */
const mic = { on: false, s: null }; let ac;
$('#mic').onclick = async () => {
  if (!mic.s) { try { mic.s = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 } }); } catch { return note(t('noMic')); } mic.on = true; net?.mic(mic.s.getAudioTracks()[0]); meter(mic.s, '#me'); note(t('head')); } else mic.on = !mic.on;
  mic.s.getTracks().forEach((x) => { x.enabled = mic.on; }); send({ t: 'mic', on: mic.on }); draw();
};
/* Film va do'st ovozi alohida. iPhone'da saytlarga ovozni o'zgartirish yopiq: do'st ovozi WebAudio orqali, film esa telefon tugmasi bilan */
const vol = { f: +(mem.get('vf') ?? 100), v: +(mem.get('vv') ?? 100) }, fixed = (() => { const a = document.createElement('audio'); a.volume = 0.5; return a.volume !== 0.5; })(); let gain = null;
function setVol() { cur?.vol(vol.f / 100); $('#scrV').volume = vol.f / 100; if (gain) gain.gain.value = vol.v / 100; else $('#voice').volume = vol.v / 100; for (const [i, k] of [['#volF', 'f'], ['#volV', 'v']]) { $(i).value = vol[k]; $(i).style.setProperty('--v', vol[k] + '%'); } }
for (const [i, k, n] of [['#volF', 'f', 'vf'], ['#volV', 'v', 'vv']]) $(i).oninput = (e) => { vol[k] = +e.target.value; mem.set(n, vol[k]); setVol(); };
$('#vF').hidden = fixed; $('#mixB').onclick = () => { const o = $('#mix').classList.toggle('open'); $('#mixB').setAttribute('aria-expanded', o); };
const meters = {}; function meter(s, el) { try { ac ||= new AudioContext(); ac.resume(); const a = ac.createAnalyser(); a.fftSize = 512; ac.createMediaStreamSource(s).connect(a); clearInterval(meters[el]); const b = new Uint8Array(256); meters[el] = setInterval(() => { a.getByteFrequencyData(b); $(el).classList.toggle('talk', b.reduce((x, y) => x + y, 0) / 256 > 14); }, 150); } catch { /* ko'rsatkichsiz ham ishlaydi */ } }

/* Ekranni ko'rsatish: alohida WebRTC, oddiy zaldagi ulanish orqali kelishiladi */
const thinV = (s) => s.replace(/useinbandfec=1/g, 'useinbandfec=1;stereo=1;sprop-stereo=1;maxaveragebitrate=128000');
// Birinchi soniyadan tiniq bo'lsin: Chrome odatda 300 kbit/s dan boshlab asta ko'taradi
const fast = (s) => { const v = /m=video [^\r\n]*? (\d+)/.exec(s)?.[1]; return v ? s.replace(new RegExp('(a=fmtp:' + v + ' [^\\r\\n]*)'), '$1;x-google-start-bitrate=3500') : s; };
function scrPc() { scr.pc?.close(); const pc = scr.pc = new RTCPeerConnection({ iceServers: ICE }); pc.onconnectionstatechange = () => { if (pc === scr.pc && pc.connectionState === 'failed') { if (scr.out && ++scr.bad < 3) offer(); else note(t('scrBad')); } if (pc.connectionState === 'connected') scr.bad = 0; }; return pc; }
async function offer() {
  const pc = scrPc(), k = scr.k = Date.now(); for (const tr of scr.out.getTracks()) { const s = pc.addTrack(tr, scr.out); if (tr.kind === 'video') { const q = s.getParameters(); q.degradationPreference = 'balanced'; q.encodings[0].maxBitrate = 6000000; const hh = scr.own?.el.videoHeight || 0; if (hh > 1080) q.encodings[0].scaleResolutionDownBy = hh / 1080; q.encodings[0].maxFramerate = 60; s.setParameters(q).catch(() => {}); } }
  const vt = pc.getTransceivers().find((x) => x.sender.track?.kind === 'video'), cs = RTCRtpSender.getCapabilities?.('video')?.codecs; if (vt?.setCodecPreferences && cs) { const h = (c) => /h264/i.test(c.mimeType); vt.setCodecPreferences([...cs.filter(h), ...cs.filter((c) => !h(c))]); } // H.264: kompyuter ham, telefon ham apparatda ishlaydi
  await pc.setLocalDescription(await pc.createOffer()); await net.gather(pc); if (pc === scr.pc) send({ t: 'scr', k, s: pc.localDescription.toJSON() }); // holat (vaqt, pauza) alohida ketadi
}
function unsee() { scr.pc?.close(); scr.pc = scr.in = scr.st = null; scr.tap = false; $('#scrV').srcObject = null; draw(); }
function stopShare() { if (!scr.out) return; if (scr.own) { scr.own = null; cur?.end(); cur = null; $('#pl').replaceChildren(); } scr.out.getTracks().forEach((x) => x.stop()); scr.out = null; scr.pc?.close(); scr.pc = null; send({ t: 'scr', end: 1 }); note(t('scrEnd')); draw(); }
async function scrMsg(m) {
  try {
    if (m.ctl) { if (m.ctl === 'ask') { if (scr.out && !scr.own) { const x = t('asked', fr.name || t('friend')); note(x); document.title = '⏸ ' + x; setTimeout(() => { document.title = t('title'); }, 9000); } } else if (scr.own) ctl(m.ctl, m.v); }
    else if (m.st) { const { p, x, d } = m.st; if (scr.in && isFinite(x) && isFinite(d)) { scr.st = { p: !!p, x: +x, d: +d }; draw(); } }
    else if (m.end) { if (scr.in) { unsee(); note(t('scrEnd')); } }
    else if (m.s?.type === 'offer' && !scr.out) {
      const pc = scrPc(); sync.clear(); gen++; cur?.end(); cur = null; $('#pl').replaceChildren(); $('#ask').hidden = true; picking = false; if (!scr.in) note(t('scrGo', fr.name || t('friend'))); scr.in = new MediaStream(); draw();
      pc.ontrack = (e) => { scr.in?.addTrack(e.track); const v = $('#scrV'); v.srcObject = scr.in; v.volume = vol.f / 100; v.muted = false; v.play().catch((x) => { if (x.name === 'NotAllowedError') { v.muted = true; v.play().catch(() => {}); scr.tap = true; draw(); } }); };
      await pc.setRemoteDescription({ type: 'offer', sdp: thinV(m.s.sdp) }); await pc.setLocalDescription(await pc.createAnswer()); await net.gather(pc); if (pc === scr.pc) send({ t: 'scr', k: m.k, s: pc.localDescription.toJSON() });
    } else if (m.s?.type === 'answer' && scr.out && m.k === scr.k && scr.pc.signalingState === 'have-local-offer') await scr.pc.setRemoteDescription({ type: 'answer', sdp: fast(thinV(m.s.sdp)) });
  } catch (e) { console.warn('ekran', e.message); }
}
// Film faqat bir kishida: sahifadagi videoni jonli uzatamiz, ikkalasi boshqaradi
const endLive = () => { if (scr.own) stopShare(); };
function ctl(a, v) {
  if (scr.in) { send({ t: 'scr', ctl: a, v }); return; } const e = scr.own?.el; if (!e) return;
  if (a === 'play') e.play().catch(() => {}); else if (a === 'pause') e.pause(); else if (a === 'jump' && Math.abs(v) <= 600) e.currentTime = Math.max(0, Math.min(e.duration - 1, e.currentTime + v));
}
async function goLive(p) {
  const e = p.el, cap = e.captureStream || e.mozCaptureStream; if (!cap) { p.end(); return note(t('noCap')); }
  if (scr.out) stopShare(); gen++; cur?.end(); cur = p; sync.clear(); picking = false; $('#pl').replaceChildren(e); p.vol(vol.f / 100); if (e.readyState < 2) await new Promise((r) => { e.onloadeddata = r; });
  const s = cap.call(e); if (cur !== p) return; scr.own = p; scr.out = s; scr.bad = 0; const tell = () => { if (scr.own === p) { send({ t: 'scr', st: { p: !e.paused, x: e.currentTime, d: e.duration } }); draw(); } };
  for (const x of ['play', 'pause', 'seeked']) e.addEventListener(x, tell); const iv = setInterval(() => (scr.own === p ? tell() : clearInterval(iv)), 1000);
  s.onaddtrack = () => { clearTimeout(scr.re); scr.re = setTimeout(() => scr.own === p && fr.st === 'in' && offer(), 200); }; if (fr.st === 'in' && s.getTracks().length) offer(); draw();
}
let tried = '';
function ask(h, p, list) { $('#askH').textContent = t(h); $('#askP').textContent = t(p); $('#askB').replaceChildren(...list.map(([k, fn, stay], i) => { const b = document.createElement('button'); b.className = i ? 'go alt' : 'go'; b.textContent = t(k); b.onclick = () => { if (!stay) $('#ask').hidden = true; fn(); }; return b; })); $('#ask').hidden = false; }
function page(url) { if (canShare) ask('pageH', 'pageP', [['page1', () => window.open(url, '_blank', 'noopener'), true], ['page2', () => $('#share').click()], ['no', () => {}]]); }
const canShare = !!navigator.mediaDevices?.getDisplayMedia && !matchMedia('(pointer:coarse) and (hover:none)').matches; $('#share').hidden = !canShare; if (!canShare) $('#shareN').dataset.t = 'sharePh';
$('#share').onclick = async () => {
  if (fr.st !== 'in') return note(t('scrWait')); let s; try { s = await navigator.mediaDevices.getDisplayMedia({ video: { width: { ideal: 1920, max: 1920 }, height: { ideal: 1080, max: 1080 }, frameRate: { ideal: 60, max: 60 } }, audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false }, selfBrowserSurface: 'exclude', systemAudio: 'exclude', windowAudio: 'exclude' }); } catch { return; }
  if (scr.out) stopShare(); sync.clear(); gen++; cur?.end(); cur = null; $('#pl').replaceChildren(); picking = false; scr.out = s; scr.bad = 0; const v = s.getVideoTracks()[0]; v.contentHint = 'motion'; v.onended = stopShare; if (!s.getAudioTracks().length) note(t('scrMute')); offer(); draw();
};
$('#scrX').onclick = stopShare;

/* Chat */
const EM = ['😂', '😱', '😭', '❤️', '🔥', '👏'];
function fly(x) { const s = document.createElement('span'); s.textContent = x; s.style.left = 10 + Math.random() * 78 + '%'; $('#fly').append(s); setTimeout(() => s.remove(), 2600); }
EM.forEach((x) => { const b = document.createElement('button'); b.textContent = x; b.onclick = () => { fly(x); send({ t: 'em', x }); }; $('#em').append(b); });
$('#say').onsubmit = (e) => { e.preventDefault(); const x = $('#msg').value.trim(); if (!x) return; $('#msg').value = ''; note(x, 'my'); send({ t: 'say', x }); };
$('#inv').onclick = async () => { const url = location.href; try { if (navigator.share && matchMedia('(pointer:coarse)').matches) await navigator.share({ url }); else { await navigator.clipboard.writeText(url); note(t('copied')); } } catch (e) { if (e.name !== 'AbortError') note(url); } };
$$('[data-l]').forEach((b) => { b.onclick = () => { lang = b.dataset.l; mem.set('lang', lang); words(); }; });
$('#nm').value = mem.get('name') || '';
$('#join').onsubmit = (e) => { e.preventDefault(); const n = $('#nm').value.trim(); if (!n) return; $('#nm').value = n; mem.set('name', n); if (!code) { code = rnd(10); history.replaceState(null, '', '#' + code); } $('#code').textContent = ''; $('#home').hidden = true; $('#room').hidden = false; navigator.wakeLock?.request('screen').catch(() => {}); try { ac = new AudioContext(); } catch { /* yo'q */ } setVol(); start(); draw(); };
document.addEventListener('visibilitychange', () => { if (!document.hidden && !$('#room').hidden) navigator.wakeLock?.request('screen').catch(() => {}); });
addEventListener('pagehide', () => net?.bye());
addEventListener('hashchange', () => location.reload());
words();
// Hub: faqat tasodifiy qurilma raqami, shaxsiy ma'lumotsiz
if (/github\.io$/.test(location.hostname)) { const d = mem.get('d') || rnd(20); mem.set('d', d); fetch('https://multilevel-speaking-dr7o.onrender.com/hub/ping', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ p: 'birga-kino', d }) }).catch(() => {}); }
