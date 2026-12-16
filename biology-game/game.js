'use strict';
{
const V3 = THREE.Vector3, PI = Math.PI, UP = new V3(0, 1, 0);
const $ = s => document.querySelector(s);
const rand = (a, b) => a + Math.random() * (b - a);
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const ease = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
const wait = ms => new Promise(r => setTimeout(r, ms));
const nz = (x, z) => Math.sin(x * .11 + 1.3) * Math.cos(z * .13) + .5 * Math.sin(x * .23 + z * .19) + .25 * Math.cos(x * .41 - z * .37);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ================= DATA ================= */
const WORLDS = [
 { name: 'Жасыл жайлау', topic: 'Өсімдіктер әлемі', color: '#5fbf3f', orn: 'Гүл',
   intro: ['Жасыл жайлауға қош келдің, батыр! Мұндағы әр жапырақ — күн нұрын қорекке айналдыратын кішкентай зертхана.', 'Өсімдіктер туралы үш сұрағыма жауап бер. Екеуін дұрыс тапсаң, «Гүл» оюы сенікі!'],
   qs: [
    { q: 'Фотосинтез өсімдік жасушасының қай органоидында жүреді?', a: ['Хлоропласт', 'Митохондрия', 'Рибосома'], e: 'Хлоропластта хлорофилл күн энергиясын сіңіреді.' },
    { q: 'Фотосинтез кезінде өсімдік ауаға қандай газ бөліп шығарады?', a: ['Оттек', 'Көмірқышқыл газы', 'Азот'], e: 'Өсімдік CO₂ сіңіріп, оттек бөледі.' },
    { q: 'Өсімдік суды топырақтан негізінен қай мүшесі арқылы сіңіреді?', a: ['Тамыр', 'Жапырақ', 'Гүл'], e: 'Тамыр түктері су мен минералды заттарды сіңіреді.' },
    { q: 'Жапыраққа жасыл түс беретін пигмент қалай аталады?', a: ['Хлорофилл', 'Гемоглобин', 'Меланин'], e: 'Хлорофилл — фотосинтездің басты пигменті.' },
    { q: 'Жеміс гүлдің қай бөлігінен түзіледі?', a: ['Аналықтың түйінінен', 'Күлте жапырақшасынан', 'Тостағаншадан'], e: 'Ұрықтанғаннан кейін аналықтың түйіні жемiске айналады.' },
   ] },
 { name: 'Алатау', topic: 'Жануарлар әлемі', color: '#3aa0d8', orn: 'Қошқармүйіз',
   intro: ['Алатаудың етегіне жеттік. Мұнда қар барысы да, бүркіт те, бұғы да мекендейді.', 'Жануарлар әлемін қаншалықты білесің? Тексеріп көрейік!'],
   qs: [
    { q: 'Қар барысы (ілбіс) жануарлардың қай класына жатады?', a: ['Сүтқоректілер', 'Бауырымен жорғалаушылар', 'Құстар'], e: 'Ілбіс төлін сүтпен асырайды — ол сүтқоректі.' },
    { q: 'Бақа қай класқа жатады?', a: ['Қосмекенділер', 'Балықтар', 'Сүтқоректілер'], e: 'Бақа суда да, құрлықта да тіршілік етеді.' },
    { q: 'Жәндіктердің неше аяғы болады?', a: ['6', '8', '4'], e: 'Жәндіктерде 3 жұп аяқ бар. 8 аяқ — өрмекшітәрізділерде.' },
    { q: 'Қай жануарлар тобы жылы қанды?', a: ['Құстар мен сүтқоректілер', 'Балықтар мен қосмекенділер', 'Жорғалаушылар мен балықтар'], e: 'Құстар мен сүтқоректілер дене температурасын тұрақты ұстайды.' },
    { q: 'Бүркіт қоректену түрі бойынша қандай жануар?', a: ['Жыртқыш', 'Өсімдікқоректі', 'Сүзгіш қоректі'], e: 'Бүркіт ұсақ жануарлармен қоректенетін жыртқыш құс.' },
   ] },
 { name: 'Шарын шатқалы', topic: 'Жасуша құпиясы', color: '#e0773a', orn: 'Күн',
   intro: ['Шарын шатқалының тастары миллиондаған жыл бойы қалыптасқан. Ал тірі ағзалардың бәрі кішкентай «кірпіштен» — жасушадан құралған.', 'Аспандағы алып жасушаны көріп тұрсың ба? Оның құпиясын аш!'],
   qs: [
    { q: 'Жасушаның «энергетикалық станциясы» деп қай органоидты атайды?', a: ['Митохондрия', 'Ядро', 'Вакуоль'], e: 'Митохондрияда АТФ түрінде энергия түзіледі.' },
    { q: 'Тұқым қуалайтын ақпарат (ДНҚ) негізінен қайда сақталады?', a: ['Ядрода', 'Жасуша қабырғасында', 'Вакуольде'], e: 'Ядро — жасушаның басқару орталығы.' },
    { q: 'Ақуыз синтезі қай органоидта жүреді?', a: ['Рибосомада', 'Лизосомада', 'Вакуольде'], e: 'Рибосомалар аминқышқылдарынан ақуыз құрастырады.' },
    { q: 'Өсімдік жасушасында бар, жануар жасушасында жоқ құрылым қайсы?', a: ['Целлюлоза қабырғасы', 'Ядро', 'Жасуша мембранасы'], e: 'Өсімдік жасушасын берік целлюлоза қабырғасы қорғайды.' },
    { q: 'Тірі ағзаның ең кіші құрылымдық бірлігі не?', a: ['Жасуша', 'Ұлпа', 'Мүше'], e: 'Барлық тіршілік жасушадан басталады.' },
   ] },
 { name: 'Көлсай', topic: 'Су әлемі және экожүйе', color: '#2bb3c9', orn: 'Толқын',
   intro: ['Көлсайдың мөлдір суы — тұтас бір экожүйе. Балдырлар, балықтар, бактериялар — бәрі бір-бірімен байланысты.', 'Қайықты байлап қойдым. Енді су әлемі туралы сұрақтарға кезек!'],
   qs: [
    { q: 'Балықтар суда немен тыныс алады?', a: ['Желбезекпен', 'Өкпемен', 'Жүзбе қанатымен'], e: 'Желбезек судағы еріген оттекті сіңіреді.' },
    { q: 'Қоректік тізбек әрқашан неден басталады?', a: ['Продуценттерден', 'Жыртқыштардан', 'Ыдыратушылардан'], e: 'Продуценттер (өсімдіктер, балдырлар) күн энергиясынан органикалық зат түзеді.' },
    { q: 'Өлі органикалық заттарды ыдырататын ағзалар қалай аталады?', a: ['Редуценттер', 'Продуценттер', 'Консументтер'], e: 'Бактериялар мен саңырауқұлақтар — табиғаттың «тазалаушылары».' },
    { q: 'Суда қалқып жүретін ұсақ ағзалар жиынтығы қалай аталады?', a: ['Планктон', 'Бентос', 'Нектон'], e: 'Планктонды су ағысы тасиды, ол көптеген балықтың қорегі.' },
    { q: 'Көлдегі балдырлар суды қандай газбен байытады?', a: ['Оттекпен', 'Метанмен', 'Азотпен'], e: 'Балдырлар да фотосинтез жасап, оттек бөледі.' },
   ] },
 { name: 'Ежелгі Түркістан', topic: 'Адам денесі', color: '#d9a03c', orn: 'Жұлдыз',
   intro: ['Ежелгі Түркістанға қош келдің! Ғасырлар бойы мұнда ғұламалар адам денесінің сырын зерттеген.', 'Аспанда соғып тұрған жүректі көрдің бе? Жүрек, өкпе, сүйектер туралы не білесің?'],
   qs: [
    { q: 'Адам жүрегі неше камерадан тұрады?', a: ['4', '2', '3'], e: 'Екі жүрекше және екі қарынша.' },
    { q: 'Қанды оттекпен байытатын мүше қайсы?', a: ['Өкпе', 'Бауыр', 'Бүйрек'], e: 'Өкпе көпіршіктерінде газ алмасу жүреді.' },
    { q: 'Ересек адам қаңқасында шамамен неше сүйек бар?', a: ['206', '106', '306'], e: 'Ересек адамда 206 сүйек, нәрестеде одан көп.' },
    { q: 'Оттекті тасымалдайтын қан жасушалары қайсы?', a: ['Эритроциттер', 'Лейкоциттер', 'Тромбоциттер'], e: 'Эритроциттегі гемоглобин оттекті байланыстырады.' },
    { q: 'Қанды сүзіп, несеп түзетін мүше қайсы?', a: ['Бүйрек', 'Асқазан', 'Жүрек'], e: 'Бүйрек қанды зиянды заттардан тазартады.' },
   ] },
 { name: 'Қарлы шың', topic: 'Генетика', color: '#7fb8ff', orn: 'Құсқанат',
   intro: ['Қарлы шыңның басында тіршіліктің ең үлкен құпиясы — ДНҚ сақтаулы.', 'Генетика сұрақтарына жауап беріп, «Құсқанат» оюын ал!'],
   qs: [
    { q: 'ДНҚ молекуласы қандай пішінде болады?', a: ['Қос спираль', 'Бір тізбекті сақина', 'Тегіс жазық'], e: 'Бұл құрылымды 1953 жылы Уотсон мен Крик сипаттаған.' },
    { q: 'Адамның дене жасушасында неше хромосома бар?', a: ['46', '23', '48'], e: '23 жұп = 46 хромосома. Жыныс жасушаларында — 23.' },
    { q: 'Тұқым қуалау заңдылықтарын ашқан ғалым кім?', a: ['Грегор Мендель', 'Луи Пастер', 'Исаак Ньютон'], e: 'Мендель бұршақпен тәжірибе жасап, генетиканың негізін қалады.' },
    { q: 'ДНҚ-да аденинге (А) қай нуклеотид комплементар?', a: ['Тимин (Т)', 'Гуанин (Г)', 'Цитозин (Ц)'], e: 'Жұптар: А — Т, Г — Ц.' },
    { q: 'Ер адамның жыныс хромосомалары қандай?', a: ['XY', 'XX', 'YY'], e: 'Әйелде — XX, ер адамда — XY.' },
   ] },
 { name: 'Аспан қаласы', topic: 'Соңғы сынақ: эволюция және экология', color: '#9b7bff', orn: 'Өмір ағашы', final: true,
   intro: ['Аспан қаласына жеттің, батыр! Ою-өрнек дөңгелегінде сен жинаған алты ою жарқырап тұр.', 'Соңғы сынақта бес сұрақ бар. Үшеуін дұрыс тапсаң — «Өмір ағашы» оюы орнына қонып, қақпа ашылады!'],
   qs: [
    { q: 'Табиғи сұрыпталу теориясының авторы кім?', a: ['Чарльз Дарвин', 'Грегор Мендель', 'Луи Пастер'], e: 'Дарвин «Түрлердің шығуы» еңбегін 1859 жылы жариялады.' },
    { q: 'Бір аумақта мекендейтін бір түр дараларының жиынтығы қалай аталады?', a: ['Популяция', 'Биосфера', 'Экожүйе'], e: 'Популяция — эволюцияның қарапайым бірлігі.' },
    { q: 'Жер бетіндегі тіршілік таралған қабық қалай аталады?', a: ['Биосфера', 'Литосфера', 'Стратосфера'], e: 'Биосфераны В. И. Вернадский терең зерттеген.' },
    { q: 'Қазақстанның Қызыл кітабына енген жануар қайсы?', a: ['Қар барысы', 'Үй торғайы', 'Сұр егеуқұйрық'], e: 'Ілбіс — сирек, қорғауға алынған түр.' },
    { q: 'Ағзаның қоршаған орта жағдайына бейімделуі қалай аталады?', a: ['Адаптация', 'Мутация', 'Регенерация'], e: 'Мысалы, түйенің шөлге бейімделуі.' },
    { q: 'Түрлердің ғылыми атауын екі сөзбен беру жүйесін кім енгізді?', a: ['Карл Линней', 'Чарльз Дарвин', 'Роберт Гук'], e: 'Линнейдің бинарлық номенклатурасы әлі қолданылады.' },
   ] },
];

/* ================= SAVE ================= */
let stars = [0, 0, 0, 0, 0, 0, 0];
try { const s = JSON.parse(localStorage.getItem('bio7') || 'null'); if (s && Array.isArray(s.stars)) stars = s.stars.slice(0, 7).map(n => +n || 0); } catch (e) {}
const persist = () => { try { localStorage.setItem('bio7', JSON.stringify({ stars })); } catch (e) {} };
const done = i => stars[i] > 0;
const open = i => i === 0 || done(i - 1);
const nDone = () => stars.filter(s => s > 0).length;

/* ================= SOUND ================= */
const Snd = {
 ctx: null, on: true, mus: null,
 init() { if (this.ctx) return; try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} },
 tone(f, d = .2, type = 'sine', v = .12, w = 0) {
  if (!this.ctx || !this.on) return; const c = this.ctx, t = c.currentTime + w;
  const o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.value = f;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + d);
  o.connect(g).connect(c.destination); o.start(t); o.stop(t + d + .05);
 },
 click() { this.tone(660, .08, 'triangle', .08); },
 good() { [523, 659, 784, 1047].forEach((f, i) => this.tone(f, .35, 'triangle', .12, i * .09)); },
 bad() { this.tone(220, .3, 'sawtooth', .06); this.tone(170, .4, 'sawtooth', .06, .12); },
 win() { [392, 523, 659, 784, 659, 784, 1047].forEach((f, i) => this.tone(f, .5, 'triangle', .11, i * .13)); },
 whoosh() {
  if (!this.ctx || !this.on) return; const c = this.ctx, n = c.sampleRate * 2, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime; s.buffer = b; f.type = 'bandpass'; f.Q.value = 1.2;
  f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(1600, t + 1); f.frequency.exponentialRampToValueAtTime(400, t + 2);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.18, t + .6); g.gain.linearRampToValueAtTime(0, t + 2);
  s.connect(f).connect(g).connect(c.destination); s.start();
 },
 music() {
  if (this.mus) return; const notes = [294, 330, 392, 440, 494, 587, 659]; let k = 0;
  const pat = [0, 2, 3, 2, 4, 3, 2, 1, 0, 2, 4, 5, 4, 3, 2, 0];
  this.mus = setInterval(() => { const n = notes[pat[k++ % pat.length]]; this.tone(n, .45, 'triangle', .035); if (k % 4 === 1) this.tone(n / 2, .8, 'sine', .03); }, 330);
 },
};

/* ================= RENDERER ================= */
const canvas = $('#c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
const camera = new THREE.PerspectiveCamera(50, 1, .1, 1500);
let mode = 'start';
let scene = new THREE.Scene(), tickers = [], pickables = [], labels = [], camIdle = null, camT = null;
const look = new V3();
const cast = { elder: null, hero: null, talking: false };

function resize() { const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; if (mode === 'hub') { if (w > 760) camera.setViewOffset(w, h, -160, 0, w, h); else camera.setViewOffset(w, h, 0, h * .2, w, h); } else if (mode === 'world') camera.setViewOffset(w, h, 0, h * (w > 760 ? .13 : .2), w, h); else camera.clearViewOffset(); camera.updateProjectionMatrix(); }
addEventListener('resize', resize); resize();

const mcache = {};
function M(c, o) {
 if (o) return new THREE.MeshStandardMaterial(Object.assign({ color: c, flatShading: true, roughness: .85 }, o));
 return mcache[c] || (mcache[c] = Object.assign(new THREE.MeshStandardMaterial({ color: c, flatShading: true, roughness: .85 }), { userData: { keep: 1 } }));
}
function add(parent, geo, mat, x = 0, y = 0, z = 0) {
 const m = new THREE.Mesh(geo, typeof mat === 'string' ? M(mat) : mat); m.position.set(x, y, z);
 m.castShadow = true; m.receiveShadow = true; parent.add(m); return m;
}
function dispose(s) {
 s.traverse(o => {
  if (o.geometry) o.geometry.dispose();
  const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : [];
  ms.forEach(m => { if (m.userData.keep) return; if (m.map && !m.map.userData.keep) m.map.dispose(); m.dispose(); });
 });
 if (s.background && s.background.dispose) s.background.dispose();
}
function gradTex(top, bot, mid) {
 const c = document.createElement('canvas'); c.width = 4; c.height = 512; const x = c.getContext('2d');
 const g = x.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, top); if (mid) g.addColorStop(.55, mid); g.addColorStop(1, bot);
 x.fillStyle = g; x.fillRect(0, 0, 4, 512); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function newScene(o = {}) {
 dispose(scene);
 scene = new THREE.Scene(); tickers = []; pickables = []; labels.forEach(l => l.el.remove()); labels = []; camIdle = null; camT = null;
 cast.elder = cast.hero = null;
 scene.background = gradTex(o.top || '#6ab8ef', o.bot || '#fff0cf', o.mid);
 if (o.fog) scene.fog = new THREE.Fog(o.fog, o.fogNear || 70, o.fogFar || 260);
 const h = o.hemi || ['#d7ecff', '#6b8f4e', 1.15]; scene.add(new THREE.HemisphereLight(h[0], h[1], h[2]));
 const d = new THREE.DirectionalLight(o.sun || '#fff1d6', o.sunI || 2.3); d.position.set(...(o.sunPos || [25, 40, 20])); d.castShadow = true;
 d.shadow.mapSize.set(2048, 2048); const sc = d.shadow.camera; sc.left = sc.bottom = -32; sc.right = sc.top = 32; sc.near = 1; sc.far = 160; d.shadow.bias = -.0006; d.shadow.normalBias = .02;
 scene.add(d);
 return scene;
}
function camTo(pos, tgt, dur = 2, fn = ease) {
 return new Promise(res => { camT = { p0: camera.position.clone(), p1: new V3(...pos), l0: look.clone(), l1: new V3(...tgt), t: 0, dur, fn, res }; });
}
function camSet(pos, tgt) { camera.position.set(...pos); look.set(...tgt); camera.lookAt(look); }

/* ================= TEXTURES ================= */
function canvasTex(w, h, draw, rep) {
 const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
 const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
 if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); }
 return t;
}
// procedural Kazakh-style ornaments
function drawOrn(x, i, cx, cy, R, col = '#fff', lw) {
 x.save(); x.strokeStyle = col; x.fillStyle = col; x.lineWidth = lw || R * .1; x.lineCap = 'round'; x.lineJoin = 'round';
 const spiral = (s, ox, oy, r0, turns, rot = 0) => { x.beginPath(); for (let t = 0; t <= turns * PI; t += .08) { const r = r0 * (1 - t / (turns * PI + 1.2)), a = rot + (s > 0 ? PI + t : -t); const px = ox + r * Math.cos(a), py = oy + r * Math.sin(a); t ? x.lineTo(px, py) : x.moveTo(px, py); } x.stroke(); };
 if (i === 1) { // ram horns
  x.beginPath(); x.moveTo(cx, cy + R * .75); x.lineTo(cx, cy - R * .05); x.stroke();
  [1, -1].forEach(s => spiral(s, cx + s * R * .38, cy - R * .05, R * .38, 2.2));
  x.beginPath(); x.moveTo(cx - R * .3, cy + R * .45); x.quadraticCurveTo(cx, cy + R * .25, cx + R * .3, cy + R * .45); x.stroke();
 } else if (i === 0) { // flower
  for (let k = 0; k < 8; k++) { x.save(); x.translate(cx, cy); x.rotate(k * PI / 4); x.beginPath(); x.ellipse(0, -R * .45, R * .16, R * .36, 0, 0, 2 * PI); x.stroke(); x.restore(); }
  x.beginPath(); x.arc(cx, cy, R * .16, 0, 2 * PI); x.fill();
 } else if (i === 2) { // sun
  x.beginPath(); x.arc(cx, cy, R * .3, 0, 2 * PI); x.stroke();
  for (let k = 0; k < 12; k++) { const a = k * PI / 6; x.beginPath(); x.moveTo(cx + Math.cos(a) * R * .45, cy + Math.sin(a) * R * .45); x.quadraticCurveTo(cx + Math.cos(a + .25) * R * .7, cy + Math.sin(a + .25) * R * .7, cx + Math.cos(a) * R * .85, cy + Math.sin(a) * R * .85); x.stroke(); }
  x.beginPath(); x.arc(cx, cy, R * .1, 0, 2 * PI); x.fill();
 } else if (i === 3) { // waves
  for (let r = -1; r <= 1; r++) { x.beginPath(); for (let k = -R * .8; k <= R * .8; k += 2) { const yy = cy + r * R * .38 + Math.sin(k / R * 7) * R * .12; k === -R * .8 ? x.moveTo(cx + k, yy) : x.lineTo(cx + k, yy); } x.stroke(); }
  [-1, 1].forEach(s => spiral(s, cx + s * R * .55, cy - R * .62, R * .12, 1.5));
 } else if (i === 4) { // 8-point star
  x.beginPath(); for (let k = 0; k < 16; k++) { const r = k % 2 ? R * .4 : R * .85, a = k * PI / 8 - PI / 2; k ? x.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a)) : x.moveTo(cx + r * Math.cos(a), cy + r * Math.sin(a)); } x.closePath(); x.stroke();
  x.beginPath(); x.arc(cx, cy, R * .18, 0, 2 * PI); x.fill();
 } else if (i === 5) { // bird wings
  [1, -1].forEach(s => { x.beginPath(); x.moveTo(cx, cy + R * .2); x.bezierCurveTo(cx + s * R * .3, cy - R * .6, cx + s * R * .7, cy - R * .5, cx + s * R * .85, cy - R * .1); x.bezierCurveTo(cx + s * R * .6, cy - R * .1, cx + s * R * .4, cy + R * .05, cx, cy + R * .2); x.stroke(); spiral(s, cx + s * R * .5, cy + R * .45, R * .2, 1.6); });
  x.beginPath(); x.moveTo(cx, cy + R * .2); x.lineTo(cx, cy + R * .8); x.stroke();
 } else { // tree of life
  x.beginPath(); x.moveTo(cx, cy + R * .85); x.lineTo(cx, cy - R * .7); x.stroke();
  for (let k = 0; k < 3; k++) [1, -1].forEach(s => { const yy = cy + R * .4 - k * R * .4; x.beginPath(); x.moveTo(cx, yy); x.quadraticCurveTo(cx + s * R * .5, yy - R * .05, cx + s * R * .55, yy - R * .4); x.stroke(); spiral(-s, cx + s * R * .42, yy - R * .4, R * .12, 1.4); });
  x.beginPath(); x.arc(cx, cy - R * .78, R * .1, 0, 2 * PI); x.fill();
 }
 x.restore();
}
function ornCanvas(i, size = 360, lit = true) {
 const c = document.createElement('canvas'); c.width = c.height = size; const x = c.getContext('2d'), R = size / 2;
 const g = x.createRadialGradient(R, R * .8, R * .1, R, R, R); g.addColorStop(0, lit ? '#3f7fe0' : '#5a5f73'); g.addColorStop(1, lit ? '#173d9a' : '#33374a');
 x.fillStyle = g; x.beginPath(); x.arc(R, R, R * .96, 0, 2 * PI); x.fill();
 x.lineWidth = R * .08; x.strokeStyle = lit ? '#f6c64f' : '#777'; x.stroke();
 x.lineWidth = R * .02; x.beginPath(); x.arc(R, R, R * .8, 0, 2 * PI); x.strokeStyle = lit ? 'rgba(255,255,255,.5)' : 'rgba(255,255,255,.15)'; x.stroke();
 drawOrn(x, i, R, R, R * .62, lit ? '#fff' : 'rgba(255,255,255,.25)', R * .07);
 return c;
}
function rugTex(cols, n = 7) {
 return canvasTex(1024, 1024, (x, w) => {
  const R = w / 2;
  for (let k = 0; k < n; k++) { x.fillStyle = cols[k % cols.length]; x.beginPath(); x.arc(R, R, R * (1 - k / n), 0, 2 * PI); x.fill(); }
  for (let k = 1; k < n; k += 2) { const r = R * (1 - (k + .5) / n), cnt = Math.max(6, Math.round(r / 34)); for (let j = 0; j < cnt; j++) { const a = j / cnt * 2 * PI; drawOrn(x, j % 2 ? 1 : 4, R + Math.cos(a) * r, R + Math.sin(a) * r, R / n * .38, 'rgba(255,255,255,.85)', 4); } }
  drawOrn(x, 2, R, R, R / n * .8, '#fff', 8);
 });
}

/* ================= MODELS ================= */
function yurt(s = 1) {
 const g = new THREE.Group();
 add(g, new THREE.CylinderGeometry(3, 3, 2.4, 18), '#f3ede2', 0, 1.2, 0);
 add(g, new THREE.CylinderGeometry(3.04, 3.04, .35, 18), '#c0392b', 0, 2.1, 0);
 add(g, new THREE.CylinderGeometry(3.04, 3.04, .12, 18), '#f2b632', 0, .5, 0);
 add(g, new THREE.ConeGeometry(3.5, 1.9, 18), '#f7f2ea', 0, 3.35, 0);
 add(g, new THREE.CylinderGeometry(.62, .62, .2, 12), '#8a4b2a', 0, 4.25, 0);
 const d = add(g, new THREE.BoxGeometry(1.15, 1.75, .2), '#d9772b', 0, .9, 2.95);
 add(g, new THREE.BoxGeometry(.9, .14, .22), '#f2b632', 0, 1.45, 3.0); add(g, new THREE.BoxGeometry(.9, .14, .22), '#f2b632', 0, .4, 3.0);
 g.scale.setScalar(s); return g;
}
function mountain(r, h, rock = '#8090ad', snow = '#ffffff', line = .6) {
 const g = new THREE.ConeGeometry(r, h, 9, 5); g.translate(0, h / 2, 0);
 const p = g.attributes.position, col = [], A = new THREE.Color(rock), S = new THREE.Color(snow), c = new THREE.Color();
 const hs = (x, y, z) => { const s = Math.sin(x * 12.9898 + y * 78.233 + z * 37.719) * 43758.5453; return s - Math.floor(s); };
 for (let i = 0; i < p.count; i++) {
  const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = Math.round(x * 10) / 10, kz = Math.round(z * 10) / 10, ky = Math.round(y * 10) / 10;
  if (y < h - .01 && y > .01) { p.setX(i, x + (hs(k, ky, kz) - .5) * r * .25); p.setZ(i, z + (hs(kz, k, ky) - .5) * r * .25); p.setY(i, y + (hs(ky, kz, k) - .5) * h * .08); }
  c.copy(A).offsetHSL(0, 0, (hs(k, kz, ky) - .5) * .08); if (y > h * line + (hs(k, 1, kz) - .5) * h * .12) c.copy(S);
  col.push(c.r, c.g, c.b);
 }
 g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals();
 const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 1 })); m.receiveShadow = true; return m;
}
function mountainRing(n, r0, r1, sMin, sMax, rock, snow, line) {
 const g = new THREE.Group();
 for (let k = 0; k < n; k++) { const a = k / n * 2 * PI + rand(-.1, .1), r = rand(r0, r1), s = rand(sMin, sMax); const m = mountain(s * .9, s * rand(1, 1.5), rock, snow, line); m.position.set(Math.cos(a) * r, -2, Math.sin(a) * r); m.rotation.y = rand(0, 6); g.add(m); }
 return g;
}
function makeGround({ size = 340, seg = 110, c1 = '#86cc55', c2 = '#5ea83b', h = null, colFn = null } = {}) {
 const g = new THREE.PlaneGeometry(size, size, seg, seg); g.rotateX(-PI / 2);
 const p = g.attributes.position, col = [], A = new THREE.Color(c1), B = new THREE.Color(c2), c = new THREE.Color();
 for (let i = 0; i < p.count; i++) {
  const x = p.getX(i), z = p.getZ(i), y = h ? h(x, z) : 0; p.setY(i, y);
  c.copy(A).lerp(B, clamp(.5 + .5 * nz(x * 1.7 + 5, z * 1.7 - 3), 0, 1)); if (colFn) colFn(c, x, y, z);
  col.push(c.r, c.g, c.b);
 }
 g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals();
 const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 1 })); m.receiveShadow = true; return m;
}
const hills = (amp = 2.5, flat = 16) => (x, z) => { const d = Math.hypot(x, z); return nz(x, z) * amp * smooth(flat, flat * 2.5, d) + smooth(50, 140, d) * 10; };
function forest(pts, c = '#2f6b3a', snow = false) {
 const g = new THREE.Group(), n = pts.length; if (!n) return g;
 const parts = [[new THREE.CylinderGeometry(.18, .26, 1.2, 6), '#6b4a2b', .6], [new THREE.ConeGeometry(1.45, 2, 7), c, 1.8], [new THREE.ConeGeometry(1.1, 1.7, 7), c, 2.7], [new THREE.ConeGeometry(.72, 1.4, 7), snow ? '#f4f8ff' : c, 3.5]];
 const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new V3(), p = new V3();
 for (const [geo, col, y] of parts) {
  const im = new THREE.InstancedMesh(geo, M(col), n); im.castShadow = im.receiveShadow = true;
  pts.forEach((t, k) => { const sc = t[3] || 1; p.set(t[0], t[1] + y * sc, t[2]); q.setFromAxisAngle(UP, k); s.set(sc, sc, sc); m4.compose(p, q, s); im.setMatrixAt(k, m4); });
  g.add(im);
 }
 return g;
}
function scatter(n, rMin, rMax, hfn, avoid) {
 const out = []; let tries = 0;
 while (out.length < n && tries++ < n * 20) { const a = rand(0, 2 * PI), r = rand(rMin, rMax), x = Math.cos(a) * r, z = Math.sin(a) * r; if (avoid && avoid(x, z)) continue; out.push([x, hfn ? hfn(x, z) : 0, z, rand(.7, 1.4)]); }
 return out;
}
function roundTree(s = 1) {
 const g = new THREE.Group();
 add(g, new THREE.CylinderGeometry(.35, .5, 3, 7), '#6b4a2b', 0, 1.5, 0);
 add(g, new THREE.IcosahedronGeometry(2.2, 0), '#4f9e35', 0, 4.2, 0); add(g, new THREE.IcosahedronGeometry(1.6, 0), '#66b843', 1.4, 3.6, .6); add(g, new THREE.IcosahedronGeometry(1.5, 0), '#3f8a2b', -1.3, 3.8, -.5);
 g.scale.setScalar(s); return g;
}
function person({ robe = '#2a6fb0', trim = '#f2c14e', skin = '#eab48c', hat = 'elder', beard = false, cape = null, staff = false } = {}) {
 const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
 add(body, new THREE.CylinderGeometry(.32, .58, 1.35, 10), robe, 0, .88, 0);
 add(body, new THREE.CylinderGeometry(.6, .6, .1, 10), trim, 0, .24, 0);
 add(body, new THREE.BoxGeometry(.09, 1.2, .05), trim, 0, .9, .44).rotation.x = -.18;
 add(body, new THREE.TorusGeometry(.37, .06, 6, 14), trim, 0, 1.12, 0).rotation.x = PI / 2;
 add(body, new THREE.SphereGeometry(.38, 10, 8), robe, 0, 1.52, 0).scale.set(1.15, .62, .95);
 add(body, new THREE.BoxGeometry(.18, .14, .3), '#3b2a1e', -.18, .08, .1); add(body, new THREE.BoxGeometry(.18, .14, .3), '#3b2a1e', .18, .08, .1);
 const head = new THREE.Group(); head.position.set(0, 1.86, 0); body.add(head);
 add(head, new THREE.SphereGeometry(.28, 14, 12), skin);
 add(head, new THREE.SphereGeometry(.04, 6, 6), '#1d1d1d', -.1, .04, .25); add(head, new THREE.SphereGeometry(.04, 6, 6), '#1d1d1d', .1, .04, .25);
 if (beard) { add(head, new THREE.ConeGeometry(.2, .55, 8), '#f1f1f1', 0, -.32, .14).rotation.x = PI + .25; add(head, new THREE.BoxGeometry(.3, .06, .06), '#f1f1f1', 0, -.06, .26); }
 if (hat === 'elder') { add(head, new THREE.CylinderGeometry(.33, .3, .26, 12), '#7a4a2a', 0, .2, 0); add(head, new THREE.ConeGeometry(.24, .3, 12), '#c0392b', 0, .46, 0); }
 else { add(head, new THREE.ConeGeometry(.32, .55, 12), '#c3ccd6', 0, .35, 0); add(head, new THREE.CylinderGeometry(.33, .33, .1, 12), '#f2b632', 0, .13, 0); add(head, new THREE.SphereGeometry(.07, 6, 6), '#e14b4b', 0, .66, 0); add(head, new THREE.BoxGeometry(.06, .2, .1), '#c3ccd6', 0, -.02, .27); }
 const arm = s => { const a = new THREE.Group(); a.position.set(s * .44, 1.55, 0); body.add(a); add(a, new THREE.CylinderGeometry(.11, .14, .8, 7), robe, 0, -.38, 0); add(a, new THREE.SphereGeometry(.1, 8, 6), skin, 0, -.82, 0); a.rotation.z = s * .12; return a; };
 const armL = arm(1), armR = arm(-1);
 if (staff) { const st = add(armR, new THREE.CylinderGeometry(.05, .05, 2.4, 6), '#7a5230', 0, -.5, .12); add(armR, new THREE.SphereGeometry(.1, 8, 6), '#f2b632', 0, .7, .12); armR.rotation.x = -.25; }
 let capeM = null;
 if (cape) {
  capeM = add(body, new THREE.PlaneGeometry(1.05, 1.35, 1, 4), M(cape, { side: THREE.DoubleSide }), 0, .95, -.42); capeM.rotation.x = .1;
  const tab = add(body, new THREE.BoxGeometry(.62, .9, .06), cape, 0, .85, .44); tab.rotation.x = -.16;
  add(body, new THREE.CylinderGeometry(.17, .17, .03, 16), '#f2b632', 0, .95, .48).rotation.x = PI / 2 - .16;
 }
 g.userData = { body, head, armL, armR, cape: capeM, jump: -9, seed: rand(0, 9) };
 return g;
}
function animPerson(p, t, talk) {
 const u = p.userData, k = t + u.seed;
 u.body.position.y = Math.sin(k * 2) * .025;
 u.head.rotation.y = Math.sin(k * .7) * .15; u.head.rotation.x = talk ? Math.sin(t * 9) * .08 : 0;
 u.armL.rotation.x = Math.sin(k * 1.6) * .06; if (!u.cheer) u.armR.rotation.x = (u.armR.children.length > 3 ? -.25 : 0) + Math.sin(k * 1.6 + 1) * .06;
 if (u.cape) u.cape.rotation.x = .12 + Math.sin(k * 2.4) * .07;
 const j = t - u.jump; if (j >= 0 && j < 1.2) { const n = j / .6; p.position.y = u.baseY + Math.abs(Math.sin(n * PI)) * .9; u.armL.rotation.z = 2.6; } else { p.position.y = u.baseY; u.armL.rotation.z = .12; }
}
function makeDragon(c = '#22b3c4', c2 = '#9be8e3', rider = true) {
 const g = new THREE.Group(), inner = new THREE.Group(); g.add(inner);
 add(inner, new THREE.SphereGeometry(1, 14, 10), c).scale.set(.85, .78, 1.8);
 add(inner, new THREE.SphereGeometry(1, 12, 8), c2, 0, -.22, .15).scale.set(.66, .6, 1.5);
 for (let k = 0; k < 6; k++) add(inner, new THREE.ConeGeometry(.13, .4, 5), '#f6c64f', 0, .78 - k * .02, 1.2 - k * .5).rotation.x = -.4;
 const neck = new THREE.Group(); neck.position.set(0, .35, 1.4); inner.add(neck);
 add(neck, new THREE.CylinderGeometry(.32, .48, 1.5, 8), c, 0, .55, .35).rotation.x = .75;
 const head = new THREE.Group(); head.position.set(0, 1.15, .95); neck.add(head);
 add(head, new THREE.BoxGeometry(.72, .58, .95), c, 0, 0, .15); add(head, new THREE.BoxGeometry(.56, .32, .7), c, 0, -.12, .75);
 add(head, new THREE.BoxGeometry(.5, .1, .6), c2, 0, -.3, .65);
 [1, -1].forEach(s => { add(head, new THREE.ConeGeometry(.09, .6, 6), '#f3e9c9', s * .22, .4, -.25).rotation.x = -.9; add(head, new THREE.SphereGeometry(.09, 8, 6), M('#ffd23f', { emissive: '#ffb300', emissiveIntensity: .8 }), s * .3, .12, .45); });
 let prev = inner; const segs = [];
 for (let i = 0; i < 7; i++) { const s = new THREE.Group(); s.position.set(0, i ? 0 : .05, i ? -.55 : -1.6); prev.add(s); add(s, new THREE.ConeGeometry(.42 * (1 - i / 8), .75, 7), c, 0, 0, -.3).rotation.x = -PI / 2; segs.push(s); prev = s; }
 add(prev, new THREE.ConeGeometry(.28, .5, 3), '#f6c64f', 0, 0, -.7).rotation.x = -PI / 2;
 [[.5, 1], [-.5, 1], [.5, -1], [-.5, -1]].forEach(([x, z]) => add(inner, new THREE.CylinderGeometry(.13, .1, .7, 6), c, x, -.62, z * .9).rotation.x = .9);
 const sh = new THREE.Shape(); sh.moveTo(0, .6); sh.lineTo(2.2, 1.35); sh.lineTo(4.9, .85); sh.lineTo(4, -.15); sh.lineTo(3.1, -.85); sh.lineTo(2.2, -.35); sh.lineTo(1.25, -1.15); sh.lineTo(.35, -.75); sh.lineTo(0, -.55);
 const wg = new THREE.ShapeGeometry(sh); wg.rotateX(PI / 2);
 const wm = M('#38c6d8', { side: THREE.DoubleSide, roughness: .6 });
 const wing = s => { const w = new THREE.Group(); w.position.set(s * .55, .45, .35); if (s < 0) w.scale.x = -1; inner.add(w); add(w, wg, wm); [[2.2, 1.35], [4.9, .85], [4, -.15], [3.1, -.85]].forEach(([x, z]) => { const v = new V3(x, 0, z), L = v.length(), b = add(w, new THREE.CylinderGeometry(.05, .07, L, 5), '#1a7f8d', x / 2, .03, z / 2); b.quaternion.setFromUnitVectors(UP, v.normalize()); }); return w; };
 const wl = wing(1), wr = wing(-1);
 if (rider) { const r = person({ robe: '#6a2fb0', hat: 'hero', cape: '#7b2fbe' }); r.scale.setScalar(.55); r.position.set(0, .55, .55); r.userData.baseY = .55; inner.add(r); g.userData.rider = r; }
 g.userData.tick = (t, sp = 1) => { const f = Math.sin(t * 4 * sp); wl.rotation.z = f * .55; wr.rotation.z = -f * .55; inner.position.y = -f * .18; segs.forEach((s, i) => s.rotation.y = Math.sin(t * 2.2 - i * .6) * .16); head.rotation.x = Math.sin(t * 1.3) * .1; };
 return g;
}
function circler(dr, R, H, sp, off = 0) {
 tickers.push(t => { const a = t * sp + off; dr.position.set(Math.cos(a) * R, H + Math.sin(t * 1.3 + off) * 1.2, Math.sin(a) * R); dr.rotation.set(0, sp > 0 ? -a : PI - a, sp > 0 ? -.25 : .25); dr.userData.tick(t + off); });
}
function cloudTex() { return canvasTex(128, 128, (x) => { const g = x.createRadialGradient(64, 64, 4, 64, 64, 62); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.5, 'rgba(255,255,255,.7)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); }); }
function cloud(tex, s = 1, tint = '#ffffff') {
 const g = new THREE.Group(), m = new THREE.SpriteMaterial({ map: tex, color: tint, transparent: true, depthWrite: false, opacity: .95 });
 for (let k = 0; k < 6; k++) { const sp = new THREE.Sprite(m); sp.position.set(rand(-3, 3) * s, rand(-.6, .8) * s, rand(-1.5, 1.5) * s); sp.scale.setScalar(rand(4, 7) * s); g.add(sp); }
 return g;
}
function particles(n, box, color, size, fn) {
 const geo = new THREE.BufferGeometry(), pos = new Float32Array(n * 3);
 for (let i = 0; i < n; i++) { pos[i * 3] = rand(-box[0], box[0]); pos[i * 3 + 1] = rand(0, box[1]); pos[i * 3 + 2] = rand(-box[2], box[2]); }
 geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
 const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color, size, transparent: true, opacity: .9, depthWrite: false })); scene.add(pts);
 tickers.push((t, dt) => { for (let i = 0; i < n; i++) fn(pos, i * 3, t, dt, box); geo.attributes.position.needsUpdate = true; });
 return pts;
}
function burst(at, colors = ['#f6c64f', '#ff6b8b', '#4fd1ff', '#6be37a', '#ffffff']) {
 const bits = []; const g = new THREE.BoxGeometry(.12, .12, .02);
 for (let k = 0; k < 60; k++) { const m = new THREE.Mesh(g, M(colors[k % colors.length], { side: THREE.DoubleSide, emissive: colors[k % colors.length], emissiveIntensity: .4 })); m.position.copy(at); m.userData.v = new V3(rand(-3, 3), rand(3, 7), rand(-3, 3)); scene.add(m); bits.push(m); }
 let life = 0; const tk = (t, dt) => { life += dt; bits.forEach(b => { b.userData.v.y -= 9 * dt; b.position.addScaledVector(b.userData.v, dt); b.rotation.x += dt * 8; b.rotation.y += dt * 6; }); if (life > 2.2) { bits.forEach(b => { scene.remove(b); b.material.dispose(); }); g.dispose(); tickers.splice(tickers.indexOf(tk), 1); } };
 tickers.push(tk);
}

/* ================= SCENES ================= */
function placeCast(y = 0, z = 0, dx = 1.15) {
 const elder = person({ robe: '#2f6fb3', trim: '#f2c14e', beard: true, hat: 'elder', staff: true });
 const hero = person({ robe: '#5a2aa8', trim: '#f2c14e', hat: 'hero', cape: '#7b2fbe' });
 elder.position.set(-dx, y, z); elder.rotation.y = .45; elder.userData.baseY = y;
 hero.position.set(dx, y, z); hero.rotation.y = -.45; hero.userData.baseY = y;
 scene.add(elder, hero); cast.elder = elder; cast.hero = hero;
 tickers.push(t => { animPerson(elder, t, cast.talking); animPerson(hero, t, false); });
}
function sunDisc(pos, col = '#fff6d8', s = 14) {
 const t = canvasTex(256, 256, x => { const g = x.createRadialGradient(128, 128, 10, 128, 128, 128); g.addColorStop(0, col); g.addColorStop(.25, col); g.addColorStop(.32, 'rgba(255,240,200,.6)'); g.addColorStop(1, 'rgba(255,240,200,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); });
 const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, fog: false })); sp.position.set(...pos); sp.scale.setScalar(s); scene.add(sp); return sp;
}

function buildAul() {
 newScene({ top: '#7fb6e8', mid: '#f7c9d9', bot: '#ffe6b8', fog: '#f3dcd0', fogNear: 60, fogFar: 230, sunPos: [-30, 30, -40], sun: '#ffe2b8' });
 const hf = hills(2, 22);
 scene.add(makeGround({ h: hf }));
 scene.add(mountainRing(18, 120, 170, 22, 38, '#8b94c4', '#fff', .55));
 sunDisc([-60, 40, -160], '#fff3c8', 40);
 [[-9, -8, 1], [-2, -14, 1.1], [6, -10, .95], [13, -16, 1], [-15, -18, .9], [9, 2, .85], [-13, 3, .9]].forEach(([x, z, s]) => { const y = yurt(s); y.position.set(x, hf(x, z), z); y.rotation.y = Math.atan2(-x, -z + 30) + PI; scene.add(y); });
 scene.add(forest(scatter(40, 40, 90, hf), '#3d7a3c'));
 const tex = cloudTex(); for (let k = 0; k < 12; k++) { const c = cloud(tex, rand(1.5, 3)); c.position.set(rand(-120, 120), rand(30, 55), rand(-160, -60)); scene.add(c); }
 // poles with flags & horse-ish sheep
 for (let k = 0; k < 14; k++) { const sx = rand(-30, 30), sz = rand(-30, 20); if (Math.hypot(sx, sz) < 8) continue; const s = add(scene, new THREE.SphereGeometry(.5, 8, 6), '#f5f2ea', sx, hf(sx, sz) + .5, sz); s.scale.set(1, .8, 1.3); add(s, new THREE.SphereGeometry(.25, 6, 5), '#3a3030', 0, .1, .6); }
 const pole = add(scene, new THREE.CylinderGeometry(.08, .1, 9, 6), '#7a5230', 4, 4.5, -4);
 const flag = add(scene, new THREE.PlaneGeometry(1.8, 1, 6, 1), M('#2fa7e0', { side: THREE.DoubleSide }), 4.9, 8.4, -4);
 tickers.push(t => { const p = flag.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(t * 5 + p.getX(i) * 3) * .12 * (p.getX(i) + .9)); p.needsUpdate = true; });
 const d1 = makeDragon(); d1.scale.setScalar(1.1); scene.add(d1); circler(d1, 26, 16, .35);
 const d2 = makeDragon('#2fb67a', '#bdf2c8'); scene.add(d2); circler(d2, 34, 22, -.25, 2);
 return hf;
}
function buildStartScene() {
 buildAul();
 camSet([0, 6, 30], [0, 6, 0]);
 camIdle = t => { const a = t * .05; camera.position.set(Math.sin(a) * 30, 7 + Math.sin(t * .3), Math.cos(a) * 30); look.set(0, 7, 0); };
}
function buildIntroScene() {
 const hf = buildAul();
 placeCast(hf(0, 6), 6);
 const dr = makeDragon(); dr.scale.setScalar(1.3); dr.position.set(4.2, hf(4, 5) + 1.3, 4.6); dr.rotation.y = -.7; dr.userData.rider.visible = false; scene.add(dr);
 tickers.push(t => dr.userData.tick(t * .35));
}

// ---------- yurt interior with 3D map ----------
const SECT = 6, MAPR = 3.9;
function mapInfo(x, z) {
 const a = Math.atan2(z, x), r = Math.hypot(x, z); let H = 0, W = 0; const col = new THREE.Color(0, 0, 0), c = new THREE.Color();
 for (let s = 0; s < SECT; s++) {
  const ca = s * PI / 3 + PI / 6; let da = Math.atan2(Math.sin(a - ca), Math.cos(a - ca)); const w = Math.exp(-((da / .5) ** 2)); if (w < .001) continue;
  const lx = Math.cos(ca) * 2.3, lz = Math.sin(ca) * 2.3, dl = Math.hypot(x - lx, z - lz); let h = 0;
  if (s === 0) { h = .14 + .07 * nz(x * 5, z * 5); c.set('#7ccf4a'); }
  else if (s === 1) { h = .2 + 1.1 * Math.max(0, 1 - dl / 1.2) ** 1.4 * (.75 + .35 * Math.abs(Math.sin(x * 5) * Math.cos(z * 5))); c.set(h > .8 ? '#ffffff' : h > .4 ? '#6d7c91' : '#4f9a45'); }
  else if (s === 2) { h = .25 + .18 * Math.abs(Math.sin(x * 7 + z * 3)); c.set(h > .36 ? '#d0603a' : '#e89452'); }
  else if (s === 3) { h = dl < 1 ? .05 : .2; c.set(dl < 1 ? '#3fb8e0' : '#2f7a3e'); }
  else if (s === 4) { h = .12 + .04 * nz(x * 6, z * 6); c.set('#ecd08e'); }
  else { h = .25 + 1.7 * Math.max(0, 1 - dl / 1.3) ** 1.6; c.set(h > .7 ? '#ffffff' : h > .35 ? '#8fa3bf' : '#b9cbe0'); }
  H += h * w; W += w; col.r += c.r * w; col.g += c.g * w; col.b += c.b * w;
 }
 H /= W; col.multiplyScalar(1 / W);
 if (r < .9) { col.lerp(new THREE.Color('#5fb4e8'), smooth(.9, .6, r)); H = H * smooth(.4, .9, r) + .05; }
 H *= smooth(MAPR, MAPR - .5, r); return { h: H + .02, col };
}
function buildHub() {
 newScene({ top: '#2a160e', bot: '#2a160e', hemi: ['#ffe6c4', '#6b2e1c', 1.0], sun: '#ffd9a6', sunI: 1.6, sunPos: [6, 22, 10] });
 const pl = new THREE.PointLight('#ffb871', 40, 30, 1.6); pl.position.set(0, 8, 0); scene.add(pl);
 // floor + rug
 add(scene, new THREE.CylinderGeometry(12, 12, .2, 48), '#7a4a2e', 0, -.1, 0);
 const rug = add(scene, new THREE.CircleGeometry(10.5, 64), new THREE.MeshStandardMaterial({ map: rugTex(['#b8282e', '#e07a2c', '#1f6f8b', '#f2b632', '#b8282e', '#7b2fbe', '#e07a2c']), roughness: 1 }), 0, .02, 0); rug.rotation.x = -PI / 2;
 // walls (kerege) + roof poles (uyk)
 const wallT = canvasTex(256, 256, (x, w) => { x.fillStyle = '#f1e3c8'; x.fillRect(0, 0, w, w); x.strokeStyle = '#b5532b'; x.lineWidth = 14; for (let k = -w; k < w * 2; k += 64) { x.beginPath(); x.moveTo(k, 0); x.lineTo(k + w, w); x.stroke(); x.beginPath(); x.moveTo(k + w, 0); x.lineTo(k, w); x.stroke(); } }, [14, 2]);
 add(scene, new THREE.CylinderGeometry(12, 12, 5, 48, 1, true), new THREE.MeshStandardMaterial({ map: wallT, side: THREE.BackSide, roughness: 1 }), 0, 2.5, 0);
 const band = canvasTex(1024, 64, (x, w, h) => { x.fillStyle = '#b8282e'; x.fillRect(0, 0, w, h); for (let k = 0; k < 16; k++) drawOrn(x, k % 2 ? 1 : 4, k * 64 + 32, 32, 22, '#f6c64f', 3); }, [4, 1]);
 add(scene, new THREE.CylinderGeometry(11.9, 11.9, .9, 48, 1, true), new THREE.MeshStandardMaterial({ map: band, side: THREE.BackSide }), 0, 4.6, 0);
 const roofT = canvasTex(256, 32, (x, w, h) => { x.fillStyle = '#efe0c4'; x.fillRect(0, 0, w, h); x.fillStyle = '#c0392b'; for (let k = 0; k < 8; k++) x.fillRect(k * 32 + 12, 0, 8, h); }, [6, 1]);
 add(scene, new THREE.ConeGeometry(12.1, 6, 48, 1, true), new THREE.MeshStandardMaterial({ map: roofT, side: THREE.BackSide, roughness: 1 }), 0, 8, 0);
 add(scene, new THREE.TorusGeometry(1.6, .25, 8, 24), '#8a4b2a', 0, 10.4, 0).rotation.x = PI / 2;
 // props around the wall
 const chest = (a, col) => { const g = new THREE.Group(); add(g, new THREE.BoxGeometry(2.4, 1.3, 1.2), col, 0, .65, 0); add(g, new THREE.BoxGeometry(2.5, .15, 1.25), '#f2b632', 0, 1.1, 0); add(g, new THREE.BoxGeometry(.4, .4, .1), '#f2b632', 0, .7, .62); g.position.set(Math.cos(a) * 10.4, 0, Math.sin(a) * 10.4); g.rotation.y = -a - PI / 2; scene.add(g); };
 chest(-1.9, '#d2782f'); chest(-1.2, '#1f6f8b'); chest(2.4, '#b8282e'); chest(.9, '#d2782f');
 [[-2.6, ['#b8282e', '#f2b632', '#1f6f8b', '#7b2fbe', '#e07a2c']], [1.6, ['#1f6f8b', '#e07a2c', '#b8282e', '#f2b632']]].forEach(([a, cols]) => cols.forEach((c, k) => { const b = add(scene, new THREE.BoxGeometry(2.6, .4, 1.4), c, Math.cos(a) * 10.3, .2 + k * .4, Math.sin(a) * 10.3); b.rotation.y = -a - PI / 2; }));
 for (let k = 0; k < 10; k++) { const a = k / 10 * 2 * PI + .3, r = 7.2; const cu = add(scene, new THREE.CylinderGeometry(.75, .8, .35, 12), k % 2 ? '#c0392b' : '#1f8a9b', Math.cos(a) * r, .18, Math.sin(a) * r); cu.scale.z = .75; cu.rotation.y = -a; }
 // tapestries
 [-.4, .2, 3.1, 3.7].forEach((a, k) => { const tp = add(scene, new THREE.PlaneGeometry(2.2, 2.6), new THREE.MeshStandardMaterial({ map: canvasTex(256, 300, (x, w, h) => { x.fillStyle = ['#7b2fbe', '#1f6f8b', '#b8282e', '#d2782f'][k]; x.fillRect(0, 0, w, h); x.strokeStyle = '#f6c64f'; x.lineWidth = 10; x.strokeRect(14, 14, w - 28, h - 28); drawOrn(x, k + 1, w / 2, h / 2, 80, '#fff', 8); }) }), Math.cos(a) * 11.8, 2.8, Math.sin(a) * 11.8); tp.lookAt(0, 2.8, 0); });
 // map table
 add(scene, new THREE.CylinderGeometry(4.25, 4.5, 1.1, 48), '#8a4b2a', 0, .55, 0);
 add(scene, new THREE.TorusGeometry(4.25, .12, 8, 64), '#f2b632', 0, 1.1, 0).rotation.x = PI / 2;
 const g = new THREE.PlaneGeometry(MAPR * 2, MAPR * 2, 110, 110); g.rotateX(-PI / 2);
 const p = g.attributes.position, col = [];
 for (let i = 0; i < p.count; i++) { let x = p.getX(i), z = p.getZ(i); const r = Math.hypot(x, z); if (r > MAPR) { x *= MAPR / r; z *= MAPR / r; p.setX(i, x); p.setZ(i, z); } const m = mapInfo(x, z); p.setY(i, m.h); col.push(m.col.r, m.col.g, m.col.b); }
 g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals();
 const map = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 1 })); map.position.y = 1.1; map.receiveShadow = map.castShadow = true; scene.add(map);
 // tiny trees / yurts on map
 const mini = []; for (let k = 0; k < 70; k++) { const a = rand(0, 2 * PI), r = rand(1, 3.6), x = Math.cos(a) * r, z = Math.sin(a) * r, s = Math.floor(((a + 2 * PI) % (2 * PI)) / (PI / 3)); if (s === 3 || s === 0 || s === 1) mini.push([x, 1.1 + mapInfo(x, z).h, z, .09]); }
 scene.add(forest(mini, '#2c6b38'));
 [[.5, .3], [.9, -.4]].forEach(([a, r]) => { const y = yurt(.07); const x = Math.cos(a) * 2.8, z = Math.sin(a) * 2.8; y.position.set(x, 1.1 + mapInfo(x, z).h, z); scene.add(y); });
 // sky city
 const city = new THREE.Group(); city.scale.setScalar(.7); city.position.set(0, 3.1, 0); scene.add(city);
 add(city, new THREE.ConeGeometry(.75, 1, 8), '#8c7a9e', 0, -.5, 0).rotation.x = PI; add(city, new THREE.CylinderGeometry(.78, .78, .12, 16), '#f2ecff', 0, .06, 0);
 [[0, 0, .55], [.45, .2, .35], [-.4, .25, .3], [.1, -.45, .3]].forEach(([x, z, h]) => { add(city, new THREE.CylinderGeometry(.09, .1, h, 8), '#ffffff', x, .12 + h / 2, z); add(city, new THREE.SphereGeometry(.11, 8, 6, 0, 2 * PI, 0, PI / 2), '#2f7fd6', x, .12 + h, z); });
 tickers.push(t => { city.position.y = 3.1 + Math.sin(t * 1.4) * .1; city.rotation.y = t * .2; });
 // pins
 for (let i = 0; i < 7; i++) {
  let x, y, z; if (i < 6) { const a = i * PI / 3 + PI / 6; x = Math.cos(a) * 2.35; z = Math.sin(a) * 2.35; y = 1.1 + mapInfo(x, z).h; } else { x = 0; y = 3.4; z = 0; }
  const pin = new THREE.Group(); pin.position.set(x, y, z); scene.add(pin);
  const st = done(i) ? 'done' : open(i) ? 'open' : 'lock', pc = st === 'lock' ? '#7d8396' : st === 'done' ? '#f6c64f' : WORLDS[i].color;
  const inner = new THREE.Group(); pin.add(inner);
  add(inner, new THREE.ConeGeometry(.16, .5, 10), M(pc, { emissive: pc, emissiveIntensity: .35 }), 0, .3, 0).rotation.x = PI;
  add(inner, new THREE.SphereGeometry(.22, 14, 10), M(pc, { emissive: pc, emissiveIntensity: .5 }), 0, .66, 0);
  const hit = add(inner, new THREE.SphereGeometry(.6, 8, 6), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }), 0, .55, 0); hit.castShadow = false; hit.userData.world = i; pickables.push(hit);
  if (st !== 'lock') { const ring = add(scene, new THREE.RingGeometry(.25, .34, 24), new THREE.MeshBasicMaterial({ color: pc, transparent: true, side: THREE.DoubleSide, depthWrite: false }), x, y + .04, z); ring.rotation.x = -PI / 2; tickers.push(t => { const k = (t * .8 + i * .3) % 1; ring.scale.setScalar(1 + k * 2.2); ring.material.opacity = 1 - k; }); }
  tickers.push(t => { inner.position.y = Math.sin(t * 2 + i) * .08; inner.rotation.y = t; });
  const el = document.createElement('div'); el.className = 'ml ' + (st === 'lock' ? 'lock' : st === 'done' ? 'done' : ''); el.textContent = (st === 'lock' ? '🔒 ' : st === 'done' ? '✦ ' : '') + WORLDS[i].name; $('#labels').appendChild(el);
  labels.push({ el, pos: new V3(x, y + 1.15, z), follow: inner });
 }
 // little dragon resting by the table
 const dr = makeDragon('#22b3c4', '#9be8e3', false); dr.scale.setScalar(.9); dr.position.set(8.6, .9, -1); dr.rotation.y = -1.2; scene.add(dr); tickers.push(t => dr.userData.tick(t * .3));
 particles(120, [9, 9, 9], '#ffd58a', .06, (p, i, t, dt) => { p[i + 1] += dt * .25; p[i] += Math.sin(t + i) * dt * .1; if (p[i + 1] > 9) p[i + 1] = 0; });
 camSet([0, 12, 12], [0, 1.2, 0]);
 camIdle = t => { const a = Math.sin(t * .08) * .7, f = innerWidth < 760 ? 1.45 : 1; camera.position.set(Math.sin(a) * 6 * f, 9 * f, Math.cos(a) * 6 * f); look.set(0, 1.2, -.3); };
}

// ---------- flight ----------
function buildFlight() {
 newScene({ top: '#3f8fdc', mid: '#9fd0f7', bot: '#f3e6d6', fog: '#cfe3f5', fogNear: 40, fogFar: 190, sunPos: [20, 40, 30] });
 const tiles = [];
 for (let k = 0; k < 3; k++) {
  const t = new THREE.Group(); t.position.z = k * 200 - 100; scene.add(t);
  t.add(makeGround({ size: 200, seg: 50, c1: '#7cc455', c2: '#4f9a3c', h: (x, z) => nz(x * .6, z * .6) * 4 })); t.children[0].position.y = -38;
  for (let j = 0; j < 9; j++) { const m = mountain(rand(10, 22), rand(16, 34), '#7d8fb3', '#fff', .55); m.position.set(rand(-90, 90), -40, rand(-100, 100)); t.add(m); }
  const pts = scatter(60, 0, 95, () => -38); t.add(forest(pts, '#2f6b3a'));
  const lake = add(t, new THREE.CircleGeometry(rand(8, 14), 24), M('#3fb8e0', { roughness: .2 }), rand(-60, 60), -37.5, rand(-60, 60)); lake.rotation.x = -PI / 2;
  tiles.push(t);
 }
 const tex = cloudTex(), clouds = [];
 for (let k = 0; k < 40; k++) { const c = cloud(tex, rand(1, 2.4)); c.position.set(rand(-50, 50), rand(-14, 14), rand(-30, 200)); scene.add(c); clouds.push(c); }
 const dr = makeDragon(); dr.scale.setScalar(1.25); scene.add(dr);
 tickers.push((t, dt) => {
  dr.userData.tick(t, 1.3); dr.rotation.z = Math.sin(t * .9) * .18; dr.position.y = Math.sin(t * 1.2) * .6; dr.position.x = Math.sin(t * .7) * 1.2;
  tiles.forEach(tl => { tl.position.z -= dt * 38; if (tl.position.z < -300) tl.position.z += 600; });
  clouds.forEach(c => { c.position.z -= dt * 46; if (c.position.z < -40) { c.position.z += 240; c.position.x = rand(-50, 50); } });
 });
 sunDisc([60, 70, 260], '#fff6d8', 60);
}

// ---------- worlds ----------
const THEMES = [
 () => { // meadow - plants
  newScene({ top: '#56aef0', mid: '#a9dcf7', bot: '#fff1c9', fog: '#e3f1e0', fogNear: 60, fogFar: 230 });
  const hf = hills(2.2, 14); scene.add(makeGround({ h: hf, c1: '#8fd35c', c2: '#5fae3c' }));
  scene.add(mountainRing(16, 110, 160, 20, 34, '#7f95bf', '#fff', .55)); sunDisc([40, 60, -170], '#fff8d6', 46);
  const tr = roundTree(1.5); tr.position.set(7, hf(7, -5), -5); scene.add(tr);
  const tr2 = roundTree(1.1); tr2.position.set(-9, hf(-9, -9), -9); scene.add(tr2);
  [[-14, -26], [-4, -32], [10, -28]].forEach(([x, z]) => { const y = yurt(1); y.position.set(x, hf(x, z), z); scene.add(y); });
  const heads = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.16, 0), M('#ffffff'), 400), m4 = new THREE.Matrix4(), cl = new THREE.Color(), fc = ['#ff5d73', '#ffd23f', '#ffffff', '#ff9fd1', '#b388ff', '#ff8c42'];
  for (let k = 0; k < 400; k++) { const a = rand(0, 2 * PI), r = rand(3, 34), x = Math.cos(a) * r, z = Math.sin(a) * r; if (Math.abs(x) < 3 && z > -2 && z < 6) continue; m4.makeTranslation(x, hf(x, z) + .25, z); heads.setMatrixAt(k, m4); heads.setColorAt(k, cl.set(fc[k % fc.length])); }
  scene.add(heads); scene.add(forest(scatter(50, 36, 90, hf), '#3d7a3c'));
  // giant leaf showing photosynthesis
  const lf = new THREE.Shape(); lf.moveTo(0, 0); lf.bezierCurveTo(1.6, .8, 1.6, 3, 0, 4.2); lf.bezierCurveTo(-1.6, 3, -1.6, .8, 0, 0);
  const leaf = new THREE.Group(); leaf.position.set(0, 4.2, -5); scene.add(leaf);
  add(leaf, new THREE.ExtrudeGeometry(lf, { depth: .08, bevelEnabled: true, bevelSize: .05, bevelThickness: .05, bevelSegments: 1 }), M('#4fc23a', { emissive: '#1f6b10', emissiveIntensity: .3 }), 0, -2.1, 0);
  add(leaf, new THREE.CylinderGeometry(.04, .06, 4.2, 5), '#2c7d1f', 0, 0, .1);
  tickers.push(t => { leaf.rotation.y = Math.sin(t * .6) * .5; leaf.position.y = 4.2 + Math.sin(t) * .25; leaf.rotation.z = Math.sin(t * .8) * .1; });
  particles(160, [6, 9, 3], '#fff3a0', .14, (p, i, t, dt) => { p[i + 1] -= dt * 1.5; if (p[i + 1] < 1) p[i + 1] = 9; p[i + 2] = -5 + Math.sin(t + i) * 2.5; }); // sunlight rays into leaf
  for (let k = 0; k < 6; k++) { const b = new THREE.Group(); const c = ['#ffb703', '#fb5607', '#8338ec', '#3a86ff', '#ff006e', '#ffffff'][k]; const w1 = add(b, new THREE.CircleGeometry(.22, 6), M(c, { side: THREE.DoubleSide }), .15, 0, 0), w2 = add(b, new THREE.CircleGeometry(.22, 6), M(c, { side: THREE.DoubleSide }), -.15, 0, 0); scene.add(b); tickers.push(t => { const a = t * .5 + k; b.position.set(Math.sin(a) * (4 + k), 1.5 + Math.sin(t * 2 + k) * .6, -3 + Math.cos(a * 1.3) * 4); w1.rotation.y = Math.sin(t * 18) * 1; w2.rotation.y = -Math.sin(t * 18) * 1; b.rotation.y = a; }); }
  return { y: hf(0, 1) };
 },
 () => { // Alatau - animals
  newScene({ top: '#4c9ee6', bot: '#e6f4ff', fog: '#d9ebf7', fogNear: 50, fogFar: 200 });
  const river = (x, z) => Math.abs(z + 5 + Math.sin(x * .08) * 3);
  const hf = (x, z) => hills(1.6, 10)(x, z) - Math.max(0, 2.2 - river(x, z) * .55) * 1.5;
  scene.add(makeGround({ h: hf, c1: '#7fc15a', c2: '#4f9d3f', colFn: (c, x, y, z) => { if (river(x, z) < 4.5) c.set('#9a9a92'); } }));
  const water = add(scene, new THREE.PlaneGeometry(240, 6, 120, 1), M('#3fb3e0', { roughness: .15, metalness: .1, flatShading: false }), 0, -1.0, -5); water.rotation.x = -PI / 2; water.receiveShadow = true;
  { const p = water.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) - Math.sin(p.getX(i) * .08) * 3); p.needsUpdate = true; }
  const foam = particles(140, [40, .2, 2.4], '#ffffff', .12, (p, i, t, dt) => { p[i] += dt * 4; if (p[i] > 40) p[i] = -40; p[i + 2] = -5 - Math.sin(p[i] * .08) * 3 + Math.sin(i) * 2.4; p[i + 1] = -.9; });
  for (let k = 0; k < 30; k++) { const x = rand(-30, 30), side = k % 2 ? 1 : -1, z = -5 - Math.sin(x * .08) * 3 + side * rand(3, 4.5); add(scene, new THREE.DodecahedronGeometry(rand(.4, 1.1), 0), '#8e8f8a', x, hf(x, z), z); }
  scene.add(mountainRing(14, 55, 95, 26, 42, '#6f86ad', '#ffffff', .5));
  scene.add(forest(scatter(90, 14, 55, hf, (x, z) => river(x, z) < 6), '#2f6b3a'));
  for (let k = 0; k < 7; k++) { const x = -6 + k * 1.6, z = 2.5; add(scene, new THREE.CylinderGeometry(.1, .1, 1.2, 6), '#8a5a33', x, hf(x, z) + .6, z); if (k) add(scene, new THREE.BoxGeometry(1.6, .1, .08), '#a06a3c', x - .8, hf(x, z) + .9, z); }
  const deer = (x, z, r) => { const g = new THREE.Group(); add(g, new THREE.BoxGeometry(.6, .6, 1.4), '#a8673a', 0, 1.1, 0); [[.2, .5], [-.2, .5], [.2, -.5], [-.2, -.5]].forEach(([a, b]) => add(g, new THREE.CylinderGeometry(.06, .05, .9, 5), '#7a4a2a', a, .45, b)); const n = new THREE.Group(); n.position.set(0, 1.3, .6); g.add(n); add(n, new THREE.BoxGeometry(.3, .7, .3), '#a8673a', 0, .3, .1).rotation.x = -.5; add(n, new THREE.BoxGeometry(.32, .3, .55), '#a8673a', 0, .65, .35); [1, -1].forEach(s => { add(n, new THREE.CylinderGeometry(.03, .04, .6, 4), '#e8dcc0', s * .15, 1.05, .2).rotation.z = s * -.4; add(n, new THREE.CylinderGeometry(.03, .03, .3, 4), '#e8dcc0', s * .3, 1.25, .25).rotation.z = s * -1.1; }); g.position.set(x, hf(x, z), z); g.rotation.y = r; scene.add(g); tickers.push(t => n.rotation.x = .6 + Math.sin(t * .8 + x) * .55); };
  deer(-8, 6, 1.2); deer(9, 4, -2); deer(12, 8, -2.6);
  // snow leopard on rock
  const rk = add(scene, new THREE.DodecahedronGeometry(2.2, 0), '#8e8f8a', -10, hf(-10, -14) + 1, -14);
  const leo = new THREE.Group(); leo.position.set(-10, hf(-10, -14) + 2.8, -14); scene.add(leo); add(leo, new THREE.CapsuleGeometry(.35, 1.1, 4, 8), '#e9e6de').rotation.z = PI / 2; add(leo, new THREE.SphereGeometry(.32, 10, 8), '#e9e6de', .85, .2, 0); const tail = add(leo, new THREE.CapsuleGeometry(.12, 1.2, 3, 6), '#d8d3c6', -1.1, .3, 0); tail.rotation.z = -.8; [[.4, .1], [-.4, .1], [.4, -.1], [-.4, -.1]].forEach(([a]) => add(leo, new THREE.CylinderGeometry(.08, .08, .5, 5), '#e9e6de', a, -.4, 0));
  for (let k = 0; k < 10; k++) add(leo, new THREE.SphereGeometry(.07, 5, 4), '#555', rand(-.6, .6), rand(.1, .32), rand(-.3, .3));
  leo.rotation.y = .6; tickers.push(t => { tail.rotation.z = -.8 + Math.sin(t * 2) * .3; });
  const eagle = new THREE.Group(); add(eagle, new THREE.CapsuleGeometry(.25, .8, 3, 6), '#5a3a22').rotation.x = PI / 2; add(eagle, new THREE.SphereGeometry(.2, 8, 6), '#f4f1ea', 0, .1, .55); const ew = [1, -1].map(s => { const w = new THREE.Group(); w.position.x = s * .2; eagle.add(w); add(w, new THREE.BoxGeometry(2, .05, .6), '#4a2f1c', s * 1, 0, 0); return w; }); scene.add(eagle);
  tickers.push(t => { const a = t * .3; eagle.position.set(Math.cos(a) * 14, 13 + Math.sin(t) * 1, Math.sin(a) * 14 - 6); eagle.rotation.set(0, -a, -.3); ew[0].rotation.z = Math.sin(t * 3) * .3; ew[1].rotation.z = -Math.sin(t * 3) * .3; });
  return { y: hf(0, 1) };
 },
 () => { // Charyn - cell
  newScene({ top: '#5aa6e6', bot: '#ffd8a3', fog: '#f2c99a', fogNear: 50, fogFar: 200, sunPos: [30, 35, 10], hemi: ['#ffe8cc', '#a0522d', 1.1] });
  const hf = hills(.6, 10); scene.add(makeGround({ h: hf, c1: '#e0a96d', c2: '#c98a54' }));
  const cols = ['#c2552f', '#d8743d', '#a8432a', '#e08a4c', '#b9502f'];
  for (let k = 0; k < 90; k++) {
   const side = k % 3, x = side === 2 ? rand(-40, 40) : (side ? 1 : -1) * rand(10, 28), z = side === 2 ? rand(-40, -24) : rand(-40, 14), h = rand(6, 20);
   const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
   const w = rand(2.5, 5.5), d = rand(2.5, 5.5); let y = 0; for (let s = 0; s < 3; s++) { const hh = h / 3; add(g, new THREE.BoxGeometry(w * (1 - s * .12), hh, d * (1 - s * .12)), cols[(k + s) % cols.length], 0, y + hh / 2, 0); y += hh; }
   g.rotation.y = rand(0, 1);
  }
  for (let k = 0; k < 40; k++) { const x = rand(-9, 9), z = rand(-20, 12); if (Math.abs(x) < 3 && z > -2) continue; add(scene, new THREE.IcosahedronGeometry(rand(.3, .6), 0), '#6f8f3a', x, hf(x, z) + .2, z); }
  const cell = new THREE.Group(); cell.position.set(0, 4.6, -9); scene.add(cell);
  const mem = add(cell, new THREE.SphereGeometry(3.2, 40, 28), new THREE.MeshPhysicalMaterial({ color: '#9fe0ff', transparent: true, opacity: .32, roughness: .1, transmission: 0, clearcoat: 1, depthWrite: false, side: THREE.DoubleSide })); mem.castShadow = false;
  add(cell, new THREE.SphereGeometry(1.1, 24, 18), M('#7b4fc9', { roughness: .5, emissive: '#3a1f80', emissiveIntensity: .3, flatShading: false }), 0, 0, 0);
  add(cell, new THREE.SphereGeometry(.4, 16, 12), M('#3b1d7a', { flatShading: false }), .5, .4, .7);
  const orgs = [];
  for (let k = 0; k < 6; k++) { const m = add(cell, new THREE.CapsuleGeometry(.22, .6, 4, 10), M('#ff8a3d', { flatShading: false, emissive: '#7a2c00', emissiveIntensity: .3 })); const a = k / 6 * 2 * PI; m.position.set(Math.cos(a) * 2, Math.sin(a * 2) * .8, Math.sin(a) * 2); m.rotation.set(rand(0, 3), rand(0, 3), 0); orgs.push(m); }
  for (let k = 0; k < 3; k++) { const er = add(cell, new THREE.TorusGeometry(1.6 + k * .2, .07, 6, 30, 2.2), M('#5ad1a0', { flatShading: false }), 0, 0, 0); er.rotation.set(rand(0, 3), rand(0, 3), 0); }
  for (let k = 0; k < 4; k++) add(cell, new THREE.TorusGeometry(.6 - k * .08, .06, 6, 20, 2.4), M('#ff6fa8', { flatShading: false }), -1.6, -1 + k * .16, .8).rotation.x = PI / 2;
  const rib = new THREE.InstancedMesh(new THREE.SphereGeometry(.06, 6, 4), M('#ffd54f', { emissive: '#ffb300', emissiveIntensity: .5 }), 80), m4 = new THREE.Matrix4();
  for (let k = 0; k < 80; k++) { const v = new V3(rand(-1, 1), rand(-1, 1), rand(-1, 1)).normalize().multiplyScalar(rand(1.4, 2.9)); m4.makeTranslation(v.x, v.y, v.z); rib.setMatrixAt(k, m4); } cell.add(rib);
  tickers.push(t => { cell.rotation.y = t * .25; cell.rotation.x = Math.sin(t * .3) * .2; cell.position.y = 4.6 + Math.sin(t * .9) * .3; const s = 1 + Math.sin(t * 2) * .02; mem.scale.set(s, 1 / s, s); orgs.forEach((o, i) => o.rotation.z += .01 + i * .002); });
  particles(80, [20, 10, 20], '#fff0d0', .1, (p, i, t, dt) => { p[i] += dt * .8; if (p[i] > 20) p[i] = -20; });
  return { y: hf(0, 1) };
 },
 () => { // Kolsay - lake ecosystem
  newScene({ top: '#4f9fe6', bot: '#e3f6ff', fog: '#d2eaf5', fogNear: 50, fogFar: 190 });
  const lakeE = (x, z) => (x / 34) ** 2 + ((z + 20) / 22) ** 2;
  const hf = (x, z) => { const e = lakeE(x, z); return e < 1 ? -3 * (1 - e) : hills(2, 30)(x, z) + smooth(1, 2.2, e) * 3; };
  scene.add(makeGround({ h: hf, c1: '#5fa64a', c2: '#3f8a3a' }));
  const water = add(scene, new THREE.PlaneGeometry(80, 56, 60, 40), M('#1fa3c9', { roughness: .15, metalness: .15, flatShading: true }), 0, .1, -20); water.rotation.x = -PI / 2; water.castShadow = false;
  const wp = water.geometry.attributes.position;
  tickers.push(t => { for (let i = 0; i < wp.count; i++) { const x = wp.getX(i), y = wp.getY(i); wp.setZ(i, Math.sin(x * .3 + t * 1.5) * .12 + Math.cos(y * .4 + t) * .1); } wp.needsUpdate = true; water.geometry.computeVertexNormals(); });
  const trees = []; for (let k = 0; k < 260; k++) { const a = rand(0, 2 * PI), r = rand(1.05, 2.1), x = Math.cos(a) * 34 * r, z = Math.sin(a) * 22 * r - 20; if (z > 0 && Math.abs(x) < 8) continue; trees.push([x, hf(x, z), z, rand(.9, 1.8)]); }
  scene.add(forest(trees, '#2a5f36'));
  scene.add(mountainRing(14, 80, 120, 26, 44, '#6f86ad', '#ffffff', .55));
  // pier
  for (let k = 0; k < 12; k++) add(scene, new THREE.BoxGeometry(3, .14, .7), k % 2 ? '#b07a45' : '#9c6a3b', 0, .55, 4 - k * .78);
  for (let k = 0; k < 4; k++) [1, -1].forEach(s => add(scene, new THREE.CylinderGeometry(.12, .12, 3, 6), '#7a5230', s * 1.4, -.8, 3.5 - k * 3));
  const boat = new THREE.Group(); boat.position.set(3.6, .25, -5.5); scene.add(boat);
  add(boat, new THREE.BoxGeometry(1.4, .5, 3.4), '#b5642e', 0, 0, 0); add(boat, new THREE.BoxGeometry(1.1, .1, 3), '#d9935a', 0, .2, 0); add(boat, new THREE.ConeGeometry(.7, 1, 4), '#b5642e', 0, 0, 2.1).rotation.x = PI / 2;
  tickers.push(t => { boat.position.y = .25 + Math.sin(t * 1.4) * .08; boat.rotation.z = Math.sin(t * 1.1) * .05; boat.rotation.x = Math.sin(t * .9) * .03; });
  const fish = []; for (let k = 0; k < 4; k++) { const f = new THREE.Group(); add(f, new THREE.SphereGeometry(.3, 8, 6), '#ff9f43').scale.set(.6, .8, 1.6); add(f, new THREE.ConeGeometry(.25, .4, 4), '#ff7f11', 0, 0, -.6).rotation.x = -PI / 2; scene.add(f); fish.push({ f, x: rand(-14, 14), z: rand(-30, -8), off: k * 1.7 }); }
  tickers.push(t => fish.forEach(o => { const k = ((t + o.off) % 4) / 1.2; if (k < 1) { o.f.visible = true; o.f.position.set(o.x + (k - .5) * 3, .1 + Math.sin(k * PI) * 2, o.z); o.f.rotation.set(0, PI / 2, 0); o.f.rotateX(-Math.cos(k * PI) * .9); } else { o.f.visible = false; if (k > 3.2) { o.x = rand(-14, 14); o.z = rand(-30, -8); } } }));
  return { y: .62, z: -2.5 };
 },
 () => { // Turkistan - human body
  newScene({ top: '#5fb0ec', bot: '#ffe6bd', fog: '#f5ddb5', fogNear: 60, fogFar: 220, hemi: ['#fff3dd', '#b08a52', 1.1] });
  const hf = hills(1, 12); scene.add(makeGround({ h: hf, c1: '#ecd29a', c2: '#d9b475' }));
  scene.add(mountainRing(14, 120, 170, 18, 30, '#b9a3a0', '#f6efe6', .7));
  const mz = new THREE.Group(); mz.position.set(0, 0, -27); scene.add(mz);
  add(mz, new THREE.BoxGeometry(20, 9, 13), '#dcbf8c', 0, 4.5, 0);
  add(mz, new THREE.BoxGeometry(10, 14, 2.4), '#d4b07a', 0, 7, 7);
  add(mz, new THREE.BoxGeometry(5, 8, .5), '#4a3424', 0, 4, 8.1);
  add(mz, new THREE.CylinderGeometry(2.5, 2.5, .5, 16, 1, false, 0, PI), '#4a3424', 0, 8, 8.1).rotation.set(PI / 2, 0, PI / 2);
  add(mz, new THREE.BoxGeometry(10.2, 1.2, 2.5), '#2f86c9', 0, 13, 7);
  for (let k = 0; k < 8; k++) add(mz, new THREE.BoxGeometry(.6, .6, .1), '#2f86c9', -3.5 + k, 11.5, 8.25);
  add(mz, new THREE.CylinderGeometry(4.2, 4.4, 2.5, 20), '#2a78b8', -2, 10.2, -1);
  add(mz, new THREE.SphereGeometry(4.3, 20, 12, 0, 2 * PI, 0, PI / 2), M('#2f8fd6', { roughness: .4 }), -2, 11.4, -1).scale.y = 1.25;
  add(mz, new THREE.CylinderGeometry(2.2, 2.3, 1.5, 16), '#2a78b8', 6, 9.7, -2); add(mz, new THREE.SphereGeometry(2.2, 16, 10, 0, 2 * PI, 0, PI / 2), M('#34a3d8', { roughness: .4 }), 6, 10.4, -2).scale.y = 1.2;
  [-1, 1].forEach(s => { add(mz, new THREE.CylinderGeometry(.6, .8, 13, 10), '#d4b07a', s * 9, 6.5, 6.5); add(mz, new THREE.SphereGeometry(.7, 10, 6), '#2f86c9', s * 9, 13.3, 6.5); });
  for (let k = 0; k < 18; k++) { const s = k % 2 ? 1 : -1, x = s * rand(12, 30), z = rand(-30, 10); const g = new THREE.Group(); g.position.set(x, hf(x, z), z); add(g, new THREE.CylinderGeometry(.15, .2, 1.5, 5), '#6b4a2b', 0, .75, 0); add(g, new THREE.ConeGeometry(.9, 6, 7), '#4e8a3a', 0, 4.2, 0); scene.add(g); }
  // beating heart
  const hs = new THREE.Shape(); hs.moveTo(0, -1); hs.bezierCurveTo(-2, .3, -1.2, 1.8, 0, .9); hs.bezierCurveTo(1.2, 1.8, 2, .3, 0, -1);
  const heart = new THREE.Group(); heart.position.set(0, 4.4, -6); scene.add(heart);
  const hm = add(heart, new THREE.ExtrudeGeometry(hs, { depth: .5, bevelEnabled: true, bevelSize: .25, bevelThickness: .3, bevelSegments: 3, curveSegments: 16 }), M('#e5394a', { emissive: '#8a0f1c', emissiveIntensity: .45, roughness: .4, flatShading: false }), 0, 0, -.25);
  const cells = []; for (let k = 0; k < 14; k++) { const c = add(scene, new THREE.TorusGeometry(.16, .08, 6, 12), M('#d62839', { flatShading: false }), 0, 0, 0); cells.push(c); }
  tickers.push(t => { const b = (t * 1.2) % 1, s = 1 + (b < .12 ? Math.sin(b / .12 * PI) * .14 : 0) + (b > .2 && b < .3 ? Math.sin((b - .2) / .1 * PI) * .08 : 0); heart.scale.setScalar(s * 1.3); heart.rotation.y = Math.sin(t * .6) * .6; cells.forEach((c, i) => { const a = t * .8 + i / 14 * 2 * PI; c.position.set(Math.cos(a) * 3.4, 4.4 + Math.sin(a * 2) * .9, -6 + Math.sin(a) * 3.4); c.rotation.set(t + i, t * .7, 0); }); });
  return { y: hf(0, 1) };
 },
 () => { // snowy peak - genetics
  newScene({ top: '#6ea6dc', bot: '#eef5ff', fog: '#e4eefa', fogNear: 40, fogFar: 170, hemi: ['#eaf4ff', '#9fb3cc', 1.2] });
  const hf = hills(2.5, 12); scene.add(makeGround({ h: hf, c1: '#f6f9ff', c2: '#d3e1f2' }));
  scene.add(mountainRing(16, 40, 80, 24, 40, '#a9b8cf', '#ffffff', .35));
  scene.add(forest(scatter(50, 16, 40, hf), '#2a5a46', true));
  for (let k = 0; k < 26; k++) { const x = rand(-16, 16), z = rand(-22, 8); if (Math.abs(x) < 3 && z > -3) continue; const c = add(scene, new THREE.OctahedronGeometry(rand(.3, .9), 0), M('#9fe8ff', { transparent: true, opacity: .8, emissive: '#3fb8e0', emissiveIntensity: .35, roughness: .1 }), x, hf(x, z) + .5, z); c.scale.y = 1.8; }
  particles(700, [30, 22, 30], '#ffffff', .16, (p, i, t, dt) => { p[i + 1] -= dt * 1.6; p[i] += Math.sin(t + i) * dt * .3; if (p[i + 1] < 0) p[i + 1] = 22; });
  const dna = new THREE.Group(); dna.position.set(0, .8, -9); scene.add(dna);
  const pair = [['#43c463', '#ff5a5f'], ['#ff5a5f', '#43c463'], ['#ffc93c', '#3d8bff'], ['#3d8bff', '#ffc93c']];
  for (let k = 0; k < 22; k++) {
   const y = k * .3, a = k * .42, r = 1.5, [ca, cb] = pair[k % 4], x1 = Math.cos(a) * r, z1 = Math.sin(a) * r;
   add(dna, new THREE.SphereGeometry(.2, 10, 8), M('#4fc3f7', { flatShading: false, emissive: '#0b6aa0', emissiveIntensity: .3 }), x1, y, z1);
   add(dna, new THREE.SphereGeometry(.2, 10, 8), M('#c77dff', { flatShading: false, emissive: '#5a1a9a', emissiveIntensity: .3 }), -x1, y, -z1);
   const rung = new THREE.Group(); rung.position.y = y; rung.rotation.y = -a; dna.add(rung);
   add(rung, new THREE.CylinderGeometry(.07, .07, r, 6), ca, r / 2, 0, 0).rotation.z = PI / 2; add(rung, new THREE.CylinderGeometry(.07, .07, r, 6), cb, -r / 2, 0, 0).rotation.z = PI / 2;
  }
  tickers.push(t => { dna.rotation.y = t * .5; dna.position.y = .8 + Math.sin(t * .8) * .2; });
  return { y: hf(0, 1) };
 },
 () => { // sky city - final
  newScene({ top: '#5b57c9', mid: '#b79be6', bot: '#ffd7e6', hemi: ['#f3e8ff', '#7d6aa8', 1.2], sun: '#fff0f6', sunPos: [10, 30, 25] });
  const tex = cloudTex();
  for (let k = 0; k < 30; k++) { const c = cloud(tex, rand(2, 4), '#fff3fb'); c.position.set(rand(-90, 90), rand(-30, -8), rand(-120, 20)); scene.add(c); }
  const isle = (x, y, z, r, top = '#efeaff') => { const g = new THREE.Group(); g.position.set(x, y, z); scene.add(g); add(g, new THREE.CylinderGeometry(r, r * .95, 1.2, 36), top, 0, -.6, 0); add(g, new THREE.ConeGeometry(r * .95, r * 1.2, 10), '#8c7a9e', 0, -1.2 - r * .6, 0).rotation.x = PI; return g; };
  const main = isle(0, 0, 0, 9);
  const top = add(main, new THREE.CircleGeometry(8.6, 64), new THREE.MeshStandardMaterial({ map: rugTex(['#e9e4ff', '#2f6fd6', '#ffffff', '#7fb1ff', '#e9e4ff', '#2f6fd6'], 6), roughness: .9 }), 0, .02, 0); top.rotation.x = -PI / 2;
  const tower = (g, x, z, h, s = 1) => { add(g, new THREE.CylinderGeometry(.9 * s, 1 * s, h, 14), '#ffffff', x, h / 2, z); add(g, new THREE.CylinderGeometry(1.05 * s, 1.05 * s, .3, 14), '#2f6fd6', x, h * .7, z); add(g, new THREE.SphereGeometry(1 * s, 14, 8, 0, 2 * PI, 0, PI / 2), M('#2f7fd6', { roughness: .35 }), x, h, z); add(g, new THREE.ConeGeometry(.12 * s, .8 * s, 6), '#f6c64f', x, h + 1.2 * s, z); };
  tower(main, -6, -5, 7); tower(main, 6, -5, 8); tower(main, -7.5, 1, 4.5, .7); tower(main, 7.5, 1, 5, .7);
  [[-22, -6, -26, 6], [24, -4, -30, 7], [-30, 4, -48, 5], [28, 8, -56, 6], [0, 10, -70, 8]].forEach(([x, y, z, r], k) => { const g = isle(x, y, z, r); tower(g, 0, 0, rand(6, 11)); tower(g, r * .5, r * .3, rand(4, 7), .7); tickers.push(t => g.position.y = y + Math.sin(t * .6 + k) * .6); });
  // ornament wheel
  const wheel = new THREE.Group(); wheel.position.set(0, 5.6, -5.8); scene.add(wheel);
  add(wheel, new THREE.CylinderGeometry(4, 4, .4, 48), '#b8323c', 0, 0, 0).rotation.x = PI / 2;
  add(wheel, new THREE.TorusGeometry(4, .18, 8, 64), '#f6c64f', 0, 0, .1);
  add(wheel, new THREE.CylinderGeometry(.35, .5, 5.6, 8), '#efeaff', 0, -3.2, -.4);
  const meds = [];
  for (let i = 0; i < 7; i++) {
   const a = i * PI / 3 + PI / 2, x = i < 6 ? Math.cos(a) * 2.55 : 0, y = i < 6 ? Math.sin(a) * 2.55 : 0;
   const lit = done(i), m = add(wheel, new THREE.CircleGeometry(1.08, 40), new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(ornCanvas(i, 256, lit)), emissive: '#ffffff', emissiveIntensity: lit ? .35 : 0, roughness: .6 }), x, y, .22);
   m.material.map.colorSpace = THREE.SRGBColorSpace; meds.push(m);
  }
  cast.wheel = { wheel, meds };
  tickers.push(t => meds.forEach((m, i) => { if (done(i)) m.material.emissiveIntensity = .3 + Math.sin(t * 2 + i) * .15; }));
  const birds = []; for (let k = 0; k < 6; k++) { const b = new THREE.Group(); [1, -1].forEach(s => add(b, new THREE.BoxGeometry(.8, .04, .25), '#ffffff', s * .4, 0, 0)); scene.add(b); birds.push(b); }
  tickers.push(t => birds.forEach((b, k) => { const a = t * .25 + k; b.position.set(Math.cos(a) * (18 + k), 10 + Math.sin(t + k) * 2, Math.sin(a) * (18 + k) - 10); b.rotation.set(0, -a, Math.sin(t * 6 + k) * .4); }));
  particles(100, [16, 14, 16], '#fff2a8', .12, (p, i, t, dt) => { p[i + 1] += dt * .4; if (p[i + 1] > 14) p[i + 1] = 0; });
  return { y: 0, z: 1.2, dist: 14, ly: 3.6 };
 },
];
function buildWorld(i) {
 const st = THEMES[i]();
 placeCast(st.y, st.z || 1);
 const d = makeDragon(); d.scale.setScalar(.9); scene.add(d); circler(d, 30, 18, .22, i);
 const cy = st.y, cz = st.z || 1;
 cast.view = { pos: [0, cy + 3.0, cz + (st.dist || 10)], look: [0, cy + (st.ly || 2.6), cz - 1.5] };
 camSet([0, cy + 18, cz + 26], [0, cy + 3, cz - 6]);
 camIdle = t => { const v = cast.view; camera.position.set(v.pos[0] + Math.sin(t * .25) * .7, v.pos[1] + Math.sin(t * .4) * .15, v.pos[2]); look.set(...v.look); };
}

/* ================= LOOP ================= */
const clock = new THREE.Clock(), raycaster = new THREE.Raycaster(), ptr = new THREE.Vector2(), tmp = new V3();
let T = 0;
function loop() {
 requestAnimationFrame(loop);
 const dt = Math.min(clock.getDelta(), .05); T += dt;
 for (let k = tickers.length - 1; k >= 0; k--) tickers[k] && tickers[k](T, dt);
 if (camT) {
  camT.t += dt; const k = camT.fn(clamp(camT.t / camT.dur, 0, 1));
  camera.position.lerpVectors(camT.p0, camT.p1, k); look.lerpVectors(camT.l0, camT.l1, k);
  if (camT.t >= camT.dur) { const r = camT.res; camT = null; if (camIdle) { /* blend to idle */ } r(); }
 } else if (camIdle) camIdle(T);
 camera.lookAt(look);
 for (const l of labels) { tmp.copy(l.pos); if (l.follow) tmp.y += l.follow.position.y; tmp.project(camera); const vis = tmp.z < 1; l.el.style.display = vis ? '' : 'none'; l.el.style.transform = `translate(${(tmp.x * .5 + .5) * innerWidth}px,${(-tmp.y * .5 + .5) * innerHeight}px) translate(-50%,-100%)`; }
 renderer.render(scene, camera);
}

/* ================= UI ================= */
let flow = 0, curWorld = -1;
const show = (sel, on) => $(sel).classList.toggle('hide', !on);
function fade(on) { $('#fade').style.opacity = on ? 1 : 0; return wait(650); }
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 2200); }
function hud(m) {
 mode = m; resize();
 show('#top', m === 'hub' || m === 'world'); show('#side', m === 'hub'); show('#hint', m === 'hub');
 show('#bBack', m === 'world'); show('#start', m === 'start');
 if (m !== 'world') { show('#quiz', false); show('#dlg', false); }
 $('#orn').textContent = '✦ ' + nDone() + '/7';
 if (m === 'hub') { $('#tN').textContent = 'Киіз үй'; $('#tS').textContent = 'Жеті әлемнің картасы'; renderList(); }
}
function renderList() {
 $('#cnt').textContent = nDone() + '/7';
 $('#list').innerHTML = WORLDS.map((w, i) => {
  const st = done(i) ? 'done' : open(i) ? 'open' : 'lock';
  const right = st === 'done' ? '★'.repeat(stars[i]) : st === 'lock' ? '🔒' : 'Ашық';
  return `<button class="wi ${st === 'lock' ? 'lock' : ''} ${st === 'open' ? 'cur' : ''}" data-w="${i}"><span class="ic" style="background:${st === 'lock' ? 'rgba(255,255,255,.15)' : w.color}">${String(i + 1).padStart(2, '0')}</span><span><b>${w.name}</b><small>${w.topic}</small></span><span class="st">${right}</span></button>`;
 }).join('');
}
function pick(i) {
 if (mode !== 'hub') return;
 Snd.init(); Snd.click();
 if (!open(i)) { toast(i === 6 ? 'Алдымен алты оюды жина!' : 'Алдымен «' + WORLDS[i - 1].name + '» әлемін аш!'); return; }
 goWorld(i);
}

// dialog with typewriter
function say(lines, last = 'Жарайды ▸') {
 const id = flow;
 return new Promise(async res => {
  show('#dlg', true); const T = $('#dlgT'), B = $('#dlgB');
  for (let k = 0; k < lines.length; k++) {
   if (id !== flow) return;
   B.textContent = k === lines.length - 1 ? last : 'Әрі қарай ▸';
   let skip = false, n = 0; const txt = lines[k]; cast.talking = true;
   const clickP = new Promise(r => { B.onclick = () => { Snd.init(); Snd.click(); if (n < txt.length) { skip = true; } else r(); }; });
   while (n < txt.length && !skip) { n += 1; T.textContent = txt.slice(0, n); await wait(22); if (id !== flow) return; }
   n = txt.length; T.textContent = txt; cast.talking = false;
   await clickP;
  }
  show('#dlg', false); res();
 });
}

async function quiz(i) {
 const W = WORLDS[i], id = flow, n = W.final ? 5 : 3, pass = W.final ? 3 : 2;
 const qs = shuffle(W.qs).slice(0, n); let right = 0; const res = [];
 show('#quiz', true);
 for (let k = 0; k < n; k++) {
  if (id !== flow) return;
  const Q = qs[k]; $('#qN').textContent = (k + 1) + '/' + n; $('#qT').textContent = Q.q; show('#qE', false);
  $('#qP').innerHTML = Array.from({ length: n }, (_, j) => `<span class="${j < k ? (res[j] ? 'g' : 'r') : j === k ? 'c' : ''}"></span>`).join('');
  const opts = shuffle(Q.a.map((t, j) => ({ t, ok: j === 0 })));
  $('#opts').innerHTML = opts.map((o, j) => `<button class="op" data-j="${j}"><i>${'ABC'[j]}</i><span>${o.t}</span></button>`).join('');
  const q = $('#quiz'); q.style.animation = 'none'; void q.offsetWidth; q.style.animation = '';
  const ok = await new Promise(r => { $('#opts').querySelectorAll('.op').forEach(b => b.onclick = () => { Snd.init(); const o = opts[+b.dataset.j]; $('#opts').querySelectorAll('.op').forEach((x, j) => { x.disabled = true; if (opts[j].ok) x.classList.add('ok'); }); if (!o.ok) b.classList.add('no'); r(o.ok); }); });
  if (id !== flow) return;
  res.push(ok);
  if (ok) { right++; Snd.good(); cast.hero.userData.jump = T; burst(cast.hero.position.clone().add(new V3(0, 2.2, 0))); $('#qEx').textContent = '✔ Дұрыс! ' + Q.e; }
  else { Snd.bad(); q.classList.remove('shake'); void q.offsetWidth; q.classList.add('shake'); $('#qEx').textContent = '✘ Қате. ' + Q.e; }
  $('#qP').innerHTML = Array.from({ length: n }, (_, j) => `<span class="${j <= k ? (res[j] ? 'g' : 'r') : ''}"></span>`).join('');
  show('#qE', true); $('#qNext').textContent = k === n - 1 ? 'Нәтиже ▸' : 'Келесі ▸';
  await new Promise(r => $('#qNext').onclick = () => { Snd.click(); r(); });
 }
 show('#quiz', false);
 if (id !== flow) return;
 const s = right >= pass ? (W.final ? right - 2 : right === 3 ? 3 : 2) : 0;
 result(i, s, right, n);
}

function result(i, s, right, n) {
 const W = WORLDS[i], card = $('#card'), first = !done(i);
 if (s > 0) {
  stars[i] = Math.max(stars[i], Math.min(3, s)); persist(); Snd.win();
  if (W.final && cast.wheel) { const m = cast.wheel.meds[6]; m.material.map = new THREE.CanvasTexture(ornCanvas(6, 256, true)); m.material.map.colorSpace = THREE.SRGBColorSpace; m.material.needsUpdate = true; const wh = cast.wheel.wheel; let sp = 0; tickers.push((t, dt) => { sp += dt; wh.rotation.z = ease(Math.min(sp / 2.5, 1)) * PI * 2; }); burst(new V3(0, 5.6, -5)); burst(new V3(-2, 4, -4)); burst(new V3(2, 4, -4)); }
  const st = Math.min(3, s);
  card.innerHTML = `<h3>${W.final ? 'Құттықтаймыз, батыр!' : 'Жаңа ою ашылды!'}</h3><div id="ornBox"></div><div class="stars">${[0, 1, 2].map(k => `<span class="${k < st ? '' : 'off'}" style="animation-delay:${.6 + k * .2}s">★</span>`).join('')}</div>
  <p>${W.final ? 'Сен тіршіліктің жеті құпиясын аштың! «' + W.orn + '» оюы дөңгелекке қонды. Дұрыс жауап: ' + right + '/' + n + '.' : '«' + W.orn + '» оюы сенікі. Дұрыс жауап: ' + right + '/' + n + '.'}</p>
  <div class="row">${W.final ? '<button class="btn ghost" id="mAgain">Қайта ойнау</button>' : ''}<button class="btn" id="mOk">${W.final ? 'Картаға оралу' : 'Айдаһарға мін ▸'}</button></div>`;
  $('#ornBox').appendChild(ornCanvas(i, 360, true));
 } else {
  card.innerHTML = `<h3>Тағы бір талпын!</h3><p>Дұрыс жауап: ${right}/${n}. Өту үшін кемінде ${W.final ? 3 : 2} сұраққа дұрыс жауап беру керек. Ақсақал саған тағы мүмкіндік береді.</p><div class="row"><button class="btn ghost" id="mOk">Картаға оралу</button><button class="btn" id="mRetry">Қайталау</button></div>`;
 }
 show('#modal', true);
 $('#mOk').onclick = () => { Snd.click(); show('#modal', false); goHub(true); };
 const rt = $('#mRetry'); if (rt) rt.onclick = () => { Snd.click(); show('#modal', false); quiz(i); };
 const ag = $('#mAgain'); if (ag) ag.onclick = () => { Snd.click(); stars = [0, 0, 0, 0, 0, 0, 0]; persist(); show('#modal', false); goHub(false); };
}

async function goHub(fly) {
 const id = ++flow; cast.talking = false; show('#dlg', false); show('#quiz', false);
 await fade(true); if (id !== flow) return;
 if (fly) { buildFlight(); hud('flight'); camSet([-7, 4, -10], [0, 1, 4]); fade(false); Snd.whoosh(); await camTo([0, 3.5, -11], [0, 1.2, 6], 2.6); if (id !== flow) return; await fade(true); if (id !== flow) return; }
 buildHub(); hud('hub'); await fade(false);
 if (nDone() === 0) toast('Картадан алғашқы әлемді таңда!');
}
async function goWorld(i) {
 const id = ++flow; curWorld = i;
 await fade(true); if (id !== flow) return;
 buildFlight(); hud('flight'); camSet([6, 6, 8], [0, 1, 0]); fade(false); Snd.whoosh();
 await camTo([-1, 3.5, -11], [0, 1.2, 6], 3); if (id !== flow) return;
 await fade(true); if (id !== flow) return;
 buildWorld(i); hud('world'); $('#tN').textContent = WORLDS[i].name; $('#tS').textContent = WORLDS[i].topic;
 await fade(false); const v = cast.view; await camTo(v.pos, v.look, 2.6); if (id !== flow) return;
 await say(WORLDS[i].intro, 'Тапсырманы бастау ▸'); if (id !== flow) return;
 quiz(i);
}
async function startGame(fresh) {
 Snd.init(); Snd.click(); Snd.music();
 const id = ++flow;
 if (fresh) { stars = [0, 0, 0, 0, 0, 0, 0]; persist(); }
 if (!fresh) return goHub(false);
 await fade(true); if (id !== flow) return;
 buildIntroScene(); hud('intro');
 camSet([0, 34, 70], [0, 4, 0]); await fade(false);
 const b = $('#banner'); b.innerHTML = 'Тіршіліктің жеті құпиясы<small>Биология әлеміне саяхат</small>'; b.classList.add('on');
 await camTo([12, 14, 34], [0, 3, 0], 4.5); if (id !== flow) return;
 b.classList.remove('on');
 const y = cast.hero.userData.baseY;
 await camTo([1.5, y + 3.2, 15.5], [0, y + 1.9, 5], 2.6); if (id !== flow) return;
 camIdle = t => { camera.position.set(1.5 + Math.sin(t * .3) * .5, y + 3.2, 15.5); look.set(0, y + 1.9, 5); };
 await say(['Сәлем, батыр! Мен — осы ауылдың ақсақалымын. Сені көптен күттім.', 'Ұлы далада жеті ғажайып әлем бар. Әр әлемде тіршіліктің бір құпиясы — биологияның сыры жасырынған.', 'Сұрақтарыма дұрыс жауап берсең, қасиетті ою аласың. Жеті оюды жинап, Аспан қаласының дөңгелегін толтыр!', 'Айдаһарың дайын. Киіз үйге кір — сонда жеті әлемнің картасы тұр.'], 'Киіз үйге кіру ▸');
 if (id !== flow) return;
 goHub(false);
}

/* ================= EVENTS ================= */
$('#bPlay').onclick = () => startGame(true);
$('#bCont').onclick = () => startGame(false);
$('#bBack').onclick = () => { Snd.click(); goHub(false); };
$('#list').onclick = e => { const b = e.target.closest('.wi'); if (b) pick(+b.dataset.w); };
$('#bSnd').onclick = () => { Snd.init(); Snd.on = !Snd.on; $('#bSnd').style.opacity = Snd.on ? 1 : .5; if (Snd.on) Snd.music(); else { clearInterval(Snd.mus); Snd.mus = null; } };
$('#bFs').onclick = () => { try { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}); } catch (e) {} };
canvas.addEventListener('pointerdown', e => {
 if (mode !== 'hub') return;
 ptr.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); raycaster.setFromCamera(ptr, camera);
 const h = raycaster.intersectObjects(pickables, false)[0]; if (h) pick(h.object.userData.world);
});
canvas.addEventListener('pointermove', e => {
 if (mode !== 'hub') { canvas.style.cursor = ''; return; }
 ptr.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); raycaster.setFromCamera(ptr, camera);
 canvas.style.cursor = raycaster.intersectObjects(pickables, false).length ? 'pointer' : '';
});
addEventListener('keydown', e => {
 if (!$('#quiz').classList.contains('hide') && /^[123abcABC]$/.test(e.key)) { const j = '123'.includes(e.key) ? +e.key - 1 : 'abc'.indexOf(e.key.toLowerCase()); const b = $('#opts').querySelectorAll('.op')[j]; if (b && !b.disabled) b.click(); }
});

buildStartScene(); hud('start');
if (nDone() > 0) { show('#bCont', true); $('#bPlay').textContent = '▶ Жаңадан бастау'; }
$('#load').remove(); loop(); fade(false);
}
