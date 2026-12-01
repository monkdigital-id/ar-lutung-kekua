// =====================================================================
// Fitur tambahan AR "I Lutung dan I Kekua"
// (kata tokoh per halaman, tebak perasaan, efek adegan, foto, offline,
//  layar memuat, narasi rekaman suara asli, statistik opsional)
// =====================================================================

// ---- Pengaturan ----
// Statistik (opsional): isi dengan kode akun GoatCounter (gratis, tanpa cookie), mis. 'lutungkekua'.
// Kosong = statistik mati, tidak ada data yang dikirim ke mana pun.
const GOATCOUNTER = '';
// Narasi: rekaman suara asli (guru/pendongeng), BUKAN suara robot.
// Letakkan file di assets/suara/h{ID}.mp3 (lihat guru.html). Tombol 🔊 hanya muncul jika filenya ada.
const FOLDER_SUARA = 'assets/suara/';

// ---- Ucapan tokoh di setiap halaman (urutan sama dengan daftar tokoh halaman itu) ----
const KATA = {
  3:   ['Aku senang sekali bermain bersama I Lutung!', 'Kekua sahabat terbaikku! Ayo bermain di tepi sungai!'],
  4:   ['Aduh, perutku berbunyi kruuuk... Aku lapar sekali.'],
  5:   ['Wah, kupu-kupu dan bunga saling membantu. Hebat sekali!'],
  6:   ['Kekua, kamu tampak sedih. Ayo kita ke kebun pisang bersama!', 'Aku lapar... Daun muda sulit ditemukan.'],
  7:   ['Pegangan yang erat, ya! Kalau bekerja sama, kita pasti sampai di seberang!'],
  8:   ['Kami hendak ke kebun pisang.', 'Halo! Aku Ni Jalak. Kalian mau ke mana?', 'Halo, Ni Jalak! Senang bertemu denganmu!'],
  '8b':['Kenapa anggrek menempel di pohon? Apakah pohonnya terganggu?', 'Tidak, Kekua. Anggrek dapat tempat hidup, pohonnya tidak dirugikan.', 'Oh, begitu! Namanya simbiosis komensalisme.'],
  9:   ['Ni Jalak, maukah kamu mengantar kami?', 'Ingat, ya. Kita harus minta izin dulu sebelum mengambil pisangnya!', 'Ayo cepat! Perutku sudah keroncongan!'],
  10:  ['Lutung, mana bagianku?', 'Nyam... nyam... Pisangnya enak sekali!'],
  11:  ['Kamu berjanji membagi pisang, tetapi aku tidak mendapat bagian...', 'Hahaha!'],
  12:  ['Aduh, Lutung jatuh!', 'Aduh! Kakiku sakit sekali!', 'Siapa yang memakan pisangku tanpa izin?', 'Waduh, itulah akibatnya kalau lupa minta izin.'],
  13:  ['Jangan takut, Lutung. Aku menemanimu.', 'Kakek, maafkan aku. Aku memakan pisangmu tanpa izin.', 'Tenang, Kakek akan menolongmu.', 'Kakek pasti bisa membantu!'],
  14:  ['Wah, kasihan pohonnya!', 'Benalu diuntungkan, pohonnya dirugikan. Itulah parasitisme!', 'Aku jadi teringat perbuatanku kepada Kekua...'],
  15:  ['Lutung: "Maafkan aku, Kekua." Kekua: "Aku memaafkanmu!"', 'Kakek senang kalian sudah berbaikan.', 'Saling memaafkan itu indah!'],
  16:  ['Hebat! Peran kalian berbeda, tetapi semuanya berguna.', 'Aku mengumpulkan benalu yang jatuh.', 'Aku memanjat dan membersihkan benalu!', 'Aku menunjukkan dahan yang masih terkena benalu!'],
  17:  ['Terima kasih, Lutung! Kamu berbagi dengan adil.', 'Satu untukmu, satu untukku!', 'Terima kasih juga untuk pisangnya!']
};

// ---- Tebak perasaan: i = tokoh yang ditanyakan (indeks di daftar tokoh), opsi pertama = jawaban benar ----
const EMOSI = {
  3:   { i:0, siapa:'I Kekua', opsi:[['😊','Senang'],['😢','Sedih'],['😠','Marah']], alasan:'I Kekua senang karena bermain bersama sahabatnya.' },
  4:   { i:0, siapa:'I Kekua', opsi:[['😣','Lapar dan lemas'],['😄','Gembira'],['😠','Marah']], alasan:'Daun muda sulit ditemukan, jadi I Kekua lapar dan lemas.' },
  5:   { i:0, siapa:'I Kekua', opsi:[['🤩','Kagum'],['😨','Takut'],['😠','Marah']], alasan:'I Kekua kagum melihat kupu-kupu dan bunga saling membantu.' },
  6:   { i:1, siapa:'I Kekua', opsi:[['😢','Sedih dan murung'],['😄','Gembira'],['😲','Kaget']], alasan:'I Kekua murung karena lapar. I Lutung melihat wajahnya yang sedih.' },
  7:   { i:0, siapa:'I Lutung dan I Kekua', opsi:[['💪','Berani dan kompak'],['😠','Marah'],['😴','Bosan']], alasan:'Mereka berani menyeberang karena saling membantu.' },
  8:   { i:1, siapa:'Ni Jalak', opsi:[['😊','Ramah dan senang'],['😠','Marah'],['😨','Takut']], alasan:'Ni Jalak menyapa dengan ramah dan senang bertemu teman baru.' },
  '8b':{ i:0, siapa:'I Kekua', opsi:[['🤔','Penasaran'],['😢','Sedih'],['😠','Marah']], alasan:'I Kekua penasaran mengapa anggrek menempel di pohon.' },
  9:   { i:2, siapa:'I Lutung', opsi:[['😫','Tidak sabar karena lapar'],['😢','Sedih'],['😨','Takut']], alasan:'Perut I Lutung keroncongan, jadi ia tidak sabar.' },
  10:  { i:0, siapa:'I Kekua', opsi:[['😕','Bingung dan kecewa'],['😄','Gembira'],['😨','Takut']], alasan:'I Kekua tidak mendapat bagian pisang, padahal sudah berjanji.' },
  11:  { i:0, siapa:'I Kekua', opsi:[['😢','Sedih dan kecewa'],['😊','Senang'],['😲','Kaget']], alasan:'I Lutung melupakan janjinya untuk berbagi.' },
  12:  { i:1, siapa:'I Lutung', opsi:[['😖','Kaget dan kesakitan'],['😄','Gembira'],['😴','Bosan']], alasan:'I Lutung terkejut, lalu jatuh dan kakinya terkilir.' },
  13:  { i:0, siapa:'I Kekua', opsi:[['😟','Khawatir'],['😠','Marah'],['😄','Gembira']], alasan:'Walau masih kecewa, I Kekua khawatir sahabatnya kesakitan.' },
  14:  { i:2, siapa:'I Lutung', opsi:[['😔','Menyesal'],['😎','Bangga'],['😠','Marah']], alasan:'I Lutung teringat perbuatannya yang merugikan I Kekua.' },
  15:  { i:0, siapa:'I Lutung dan I Kekua', opsi:[['🥰','Lega dan bahagia'],['😠','Marah'],['😨','Takut']], alasan:'Setelah saling memaafkan, hati mereka lega dan bahagia.' },
  16:  { i:0, siapa:'I Kaki Perodong', opsi:[['😊','Bangga dan senang'],['😠','Marah'],['😢','Sedih']], alasan:'Kakek bangga karena semua bekerja sama sesuai kemampuan.' },
  17:  { i:1, siapa:'I Lutung', opsi:[['😄','Bahagia'],['😕','Kecewa'],['😨','Takut']], alasan:'Berbagi dengan adil membuat semua sahabat bahagia.' }
};

// ---- Efek adegan per halaman ----
const EFEK = { 3:'kupu', 4:'hujan', 5:'kupu', 6:'daun', 7:'percik', 8:'daun', '8b':'kelopak', 9:'daun', 10:'pisang',
               11:'gerimis', 12:'bintang', 13:'hati', 14:'layu', 15:'hati', 16:'daun', 17:'konfeti' };

// ===== Tekstur partikel digambar dengan kanvas (tanpa file tambahan) =====
function teksturPartikel(nama) {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  g.translate(64, 64);
  const isi = (warna) => { g.fillStyle = warna; g.fill(); };
  switch (nama) {
    case 'tetes': g.beginPath(); g.moveTo(0,-52); g.bezierCurveTo(30,-10,34,20,0,48); g.bezierCurveTo(-34,20,-30,-10,0,-52); isi('rgba(120,190,255,.9)');
      g.beginPath(); g.ellipse(-8,12,6,12,0,0,7); isi('rgba(255,255,255,.7)'); break;
    case 'daun': case 'layu':
      g.rotate(.5); g.beginPath(); g.ellipse(0,0,24,52,0,0,7); isi(nama==='daun' ? '#5fae3a' : '#b08a3c');
      g.strokeStyle = nama==='daun' ? '#3d7f22' : '#7c5d22'; g.lineWidth = 4; g.beginPath(); g.moveTo(0,-48); g.lineTo(0,52); g.stroke(); break;
    case 'kupu':
      [[-1],[1]].forEach(([s]) => { g.beginPath(); g.ellipse(s*28,-14,26,32,s*.5,0,7); isi('#ff9a1f'); g.beginPath(); g.ellipse(s*22,24,17,20,-s*.4,0,7); isi('#ffc23d');
        g.beginPath(); g.arc(s*32,-18,7,0,7); isi('#fff'); });
      g.beginPath(); g.ellipse(0,4,6,34,0,0,7); isi('#3b2a1a'); break;
    case 'kelopak': g.beginPath(); g.ellipse(0,0,22,44,.6,0,7); isi('#b45cd6'); g.beginPath(); g.ellipse(-4,-6,8,20,.6,0,7); isi('rgba(255,255,255,.35)'); break;
    case 'kulit':
      g.fillStyle = '#f7d046'; g.strokeStyle = '#8a6a10'; g.lineWidth = 3;
      [-0.9,0,0.9].forEach(a => { g.save(); g.rotate(a); g.beginPath(); g.ellipse(0,26,13,36,0,0,7); g.fill(); g.stroke(); g.restore(); });
      g.beginPath(); g.arc(0,0,14,0,7); g.fill(); g.stroke(); g.fillStyle = '#6b4f0c'; g.fillRect(-5,-22,10,14); break;
    case 'hati': g.beginPath(); g.moveTo(0,44); g.bezierCurveTo(-60,4,-40,-48,0,-18); g.bezierCurveTo(40,-48,60,4,0,44); isi('#ff5d8f');
      g.beginPath(); g.ellipse(-20,-16,8,12,-.6,0,7); isi('rgba(255,255,255,.6)'); break;
    case 'bintang': g.beginPath(); for (let k=0;k<10;k++){ const r=k%2?22:52, a=k*Math.PI/5-Math.PI/2; g.lineTo(Math.cos(a)*r, Math.sin(a)*r); } g.closePath(); isi('#ffd23f');
      g.strokeStyle = '#e0a400'; g.lineWidth = 4; g.stroke(); break;
    case 'percik': g.beginPath(); g.arc(0,0,40,0,7); isi('rgba(170,220,255,.55)'); g.beginPath(); g.arc(0,0,40,0,7); g.lineWidth = 7; g.strokeStyle = 'rgba(255,255,255,.9)'; g.stroke(); break;
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const JENIS_EFEK = {
  hujan:   { tex:['tetes'], gerak:'jatuh', n:36, u:0.03, laju:0.9 },
  gerimis: { tex:['tetes'], gerak:'jatuh', n:14, u:0.025, laju:0.5 },
  daun:    { tex:['daun'], gerak:'jatuh', n:9, u:0.05, laju:0.12 },
  layu:    { tex:['layu'], gerak:'jatuh', n:10, u:0.05, laju:0.12 },
  kelopak: { tex:['kelopak'], gerak:'jatuh', n:12, u:0.04, laju:0.1 },
  pisang:  { tex:['kulit'], gerak:'jatuh', n:4, u:0.08, laju:0.18 },
  kupu:    { tex:['kupu'], gerak:'terbang', n:4, u:0.07 },
  percik:  { tex:['percik'], gerak:'naik', n:12, u:0.05, laju:0.12, bawah:true },
  bintang: { tex:['bintang'], gerak:'naik', n:10, u:0.045, laju:0.14 },
  hati:    { tex:['hati'], gerak:'naik', n:10, u:0.05, laju:0.12 },
  konfeti: { tex:['bintang','hati','kelopak'], gerak:'jatuh', n:24, u:0.035, laju:0.2 }
};

AFRAME.registerComponent('efek-partikel', {
  schema: { jenis: { default: '' } },
  init() {
    const J = JENIS_EFEK[this.data.jenis]; if (!J) return;
    this.J = J; this.p = [];
    const geo = new THREE.PlaneGeometry(1, 1), tex = {};
    J.tex.forEach(n => tex[n] = teksturPartikel(n));
    for (let k = 0; k < J.n; k++) {
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex[J.tex[k % J.tex.length]], transparent: true, depthWrite: false }));
      m.scale.setScalar(J.u * (0.7 + Math.random() * 0.6));
      const q = { m, s: m.scale.x, fase: Math.random() * 6.3, umur: Math.random() };
      this.awal(q, true); this.el.object3D.add(m); this.p.push(q);
    }
  },
  awal(q, pertama) {
    const J = this.J, r = Math.random;
    if (J.gerak === 'jatuh') { q.x = r() - 0.5; q.y = pertama ? r() * 0.8 - 0.4 : 0.42; q.z = 0.03 + r() * 0.25; q.v = J.laju * (0.7 + r() * 0.6); }
    if (J.gerak === 'naik')  { q.x = r() * 0.9 - 0.45; q.y = J.bawah ? -0.3 + r() * 0.15 : r() * 0.6 - 0.3; q.z = 0.01; q.v = J.laju * (0.7 + r() * 0.6); q.umur = pertama ? r() : 0; }
    if (J.gerak === 'terbang') { q.cx = r() * 0.6 - 0.3; q.cy = r() * 0.4 - 0.2; q.z = 0.12 + r() * 0.12; }
  },
  tick(t, dt) {
    if (!this.J || !this.el.parentEl.object3D.visible) return;
    const d = Math.min(dt, 50) / 1000, J = this.J, w = t / 1000;
    this.p.forEach(q => {
      const m = q.m;
      if (J.gerak === 'jatuh') {
        q.y -= q.v * d; if (q.y < -0.42) this.awal(q, false);
        m.position.set(q.x + Math.sin(w * 1.5 + q.fase) * 0.03, q.y, q.z); m.rotation.z = J.laju > 0.5 ? 0 : Math.sin(w + q.fase) * 0.8;
      } else if (J.gerak === 'naik') {
        q.umur += d / 2.2; if (q.umur >= 1) this.awal(q, false);
        q.z = 0.01 + q.umur * q.v * 2.2; m.position.set(q.x, q.y + Math.sin(w * 2 + q.fase) * 0.01, q.z);
        m.scale.setScalar(q.s * (0.5 + q.umur)); m.material.opacity = q.umur < 0.2 ? q.umur * 5 : 1 - (q.umur - 0.2) / 0.8;
      } else {
        m.position.set(q.cx + Math.sin(w * 0.6 + q.fase) * 0.18, q.cy + Math.sin(w * 0.9 + q.fase * 2) * 0.1, q.z + Math.sin(w * 1.3 + q.fase) * 0.03);
        m.scale.set(q.s * (0.35 + Math.abs(Math.sin(w * 9 + q.fase)) * 0.65), q.s, 1);
      }
    });
  }
});

// ===== Statistik opsional =====
let sudahHitung = false;
function hitungKunjungan(id) {
  if (!GOATCOUNTER || sudahHitung) return; sudahHitung = true;
  const kirim = () => window.goatcounter && window.goatcounter.count && window.goatcounter.count({ path: 'ar-halaman-' + id, title: 'AR halaman ' + id, event: true });
  if (window.goatcounter && window.goatcounter.count) return kirim();
  const s = document.createElement('script'); s.async = true; s.src = 'https://gc.zgo.at/count.js';
  s.dataset.goatcounter = `https://${GOATCOUNTER}.goatcounter.com/count`; s.dataset.goatcounterSettings = '{"no_onload":true}';
  s.onload = kirim; document.head.appendChild(s);
}

// ===== Unduh dengan kemajuan (untuk layar memuat) =====
async function unduhDenganKemajuan(url, kemajuan) {
  try {
    const r = await fetch(url); if (!r.ok || !r.body) return;
    const total = +r.headers.get('content-length') || 0, baca = r.body.getReader(); let dapat = 0;
    for (;;) { const { done, value } = await baca.read(); if (done) break; dapat += value.length; if (total) kemajuan(dapat / total); }
  } catch (e) {}
}

// ===== Simpan semua halaman untuk dipakai tanpa internet =====
const CACHE_ASET = 'lk-aset-v2'; // harus sama dengan sw.js
async function simpanOffline(tombol, keterangan) {
  if (!('caches' in window)) { keterangan.textContent = 'Browser ini belum mendukung mode offline.'; return; }
  const daftar = ['index.html', 'fitur.js', 'guru.html', 'manifest.json', 'vendor/aframe-v1.5.0.min.js', 'vendor/mindar-image-aframe.prod.js',
                  'assets/kekua.png', 'assets/lutung.png', 'assets/jalak.png', 'assets/kakek.png', 'assets/ikon-192.png', 'assets/ikon-512.png'];
  Object.keys(HALAMAN).forEach(id => { daftar.push(`assets/targets/h${id}.mind`); HALAMAN[id].tokoh.forEach(tk => daftar.push(`assets/tokoh/h${tk.g}.webp`)); });
  const suara = Object.keys(HALAMAN).map(id => FOLDER_SUARA + `h${id}.mp3`);
  tombol.disabled = true; const cache = await caches.open(CACHE_ASET); let k = 0, gagal = 0;
  for (const f of daftar) {
    try { if (!(await cache.match(f))) await cache.add(f); } catch (e) { gagal++; }
    k++; keterangan.textContent = `Menyimpan... ${Math.round(k / daftar.length * 100)}%`;
  }
  for (const f of suara) { try { const r = await fetch(f); if (r.ok) await cache.put(f, r); } catch (e) {} }
  keterangan.textContent = gagal ? `Sebagian gagal (${gagal} file). Coba lagi saat internet stabil.` : '✅ Semua halaman tersimpan. AR bisa dipakai tanpa internet.';
  tombol.disabled = false;
}

// ===== Narasi rekaman suara asli =====
let narasi = null;
async function siapkanNarasi(id, tombol) {
  tombol.style.display = 'none';
  try {
    const r = await fetch(FOLDER_SUARA + `h${id}.mp3`); if (!r.ok) return;
    narasi = new Audio(URL.createObjectURL(await r.blob()));   // blob: aman diputar offline di semua browser
    narasi.onended = () => tombol.textContent = '🔊 Dengarkan';
    tombol.style.display = '';
    tombol.onclick = () => {
      if (narasi.paused) { narasi.play(); tombol.textContent = '⏸️ Berhenti'; }
      else { narasi.pause(); narasi.currentTime = 0; tombol.textContent = '🔊 Dengarkan'; }
    };
  } catch (e) {}
}

// ===== Tebak perasaan =====
function bukaKuis(id) {
  const q = EMOSI[id]; if (!q) return;
  const tk = HALAMAN[id].tokoh[q.i], kotak = document.getElementById('kuis');
  document.getElementById('kuisImg').src = `assets/tokoh/h${tk.g}.webp`;
  document.getElementById('kuisTanya').textContent = `Bagaimana perasaan ${q.siapa}?`;
  const hasil = document.getElementById('kuisHasil'); hasil.textContent = ''; hasil.className = '';
  const wadah = document.getElementById('kuisOpsi'); wadah.innerHTML = '';
  q.opsi.map((o, k) => ({ o, benar: k === 0 })).sort(() => Math.random() - 0.5).forEach(({ o, benar }) => {
    const b = document.createElement('button'); b.innerHTML = `<span>${o[0]}</span>${o[1]}`;
    b.onclick = () => {
      if (benar) { bunyi(880); setTimeout(() => bunyi(1100), 120); b.classList.add('benar'); hasil.className = 'benar'; hasil.textContent = '🎉 Hebat, benar! ' + q.alasan;
        wadah.querySelectorAll('button').forEach(x => x.disabled = true); }
      else { bunyi(300); b.classList.add('salah'); b.disabled = true; hasil.className = 'salah'; hasil.textContent = '🙂 Coba lagi. Lihat wajahnya baik-baik, ya!'; }
    };
    wadah.appendChild(b);
  });
  kotak.classList.add('tampil');
}

// ===== Foto bersama tokoh =====
function ambilFoto() {
  const sc = document.querySelector('a-scene'), v = document.querySelector('video');
  if (!sc || !sc.renderer || !v) return;
  const W = innerWidth, Hh = innerHeight, k = Math.min(window.devicePixelRatio || 1, 1920 / Math.max(W, Hh));
  const c = document.createElement('canvas'); c.width = Math.round(W * k); c.height = Math.round(Hh * k);
  const g = c.getContext('2d'); g.scale(k, k);
  const rv = v.getBoundingClientRect(); g.drawImage(v, rv.left, rv.top, rv.width, rv.height);
  sc.renderer.render(sc.object3D, sc.camera);                     // gambar ulang tepat sebelum disalin
  const rc = sc.canvas.getBoundingClientRect(); g.drawImage(sc.canvas, rc.left, rc.top, rc.width, rc.height);
  // label kecil di pojok
  const teks = `I Lutung dan I Kekua · Halaman ${LABEL(H)}`; g.font = 'bold 15px "Comic Sans MS", sans-serif';
  const lw = g.measureText(teks).width + 20; g.fillStyle = 'rgba(255,248,231,.9)'; g.beginPath(); g.roundRect ? g.roundRect(10, Hh - 40, lw, 28, 14) : g.rect(10, Hh - 40, lw, 28); g.fill();
  g.fillStyle = '#3f7a2a'; g.fillText(teks, 20, Hh - 21);
  bunyi(1200);
  const kilat = document.getElementById('kilat'); kilat.classList.remove('nyala'); kilat.offsetWidth; kilat.classList.add('nyala');
  c.toBlob(b => {
    const url = URL.createObjectURL(b), nama = `lutung-kekua-hal${LABEL(H)}.jpg`;
    document.getElementById('fotoImg').src = url;
    const simpan = document.getElementById('fotoSimpan'); simpan.href = url; simpan.download = nama;
    const bagi = document.getElementById('fotoBagi'), file = new File([b], nama, { type: 'image/jpeg' });
    bagi.style.display = navigator.canShare && navigator.canShare({ files: [file] }) ? '' : 'none';
    bagi.onclick = () => navigator.share({ files: [file], title: 'Foto bersama I Lutung dan I Kekua' }).catch(() => {});
    document.getElementById('foto').classList.add('tampil');
  }, 'image/jpeg', 0.9);
}
