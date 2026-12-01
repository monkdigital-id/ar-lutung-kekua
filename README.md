# AR — I Lutung dan I Kekua

WebAR untuk buku cerita bergambar *I Lutung dan I Kekua* (IPAS Kelas III SD).
Pindai QR di buku → arahkan kamera ke halaman bertanda **“Pindai Aku!”** → tokoh muncul, dan ada pertanyaan *Ayo Berpikir*.

- Satu QR per halaman cerita bernomor 1–16 (halaman Canva 3–18; sampul, petunjuk, rangkuman, dan sampul belakang tanpa QR). Kode QR `h` adalah ID tetap, bukan nomor halaman: nomor 1–6 = `3`–`8`, nomor 7 = `8b`, nomor 8–16 = `9`–`17`. URL `?h=ID` hanya memuat `assets/targets/hID.mind` (±0,6 MB). Tanpa parameter: muncul pemilih halaman.
- Teknologi: A-Frame 1.5.0 + MindAR 1.2.5 (disimpan di `vendor/`), tanpa instal aplikasi
- Teks cerita & pertanyaan: ubah di `index.html` bagian `HALAMAN`

## Fitur
- Tokoh AR per halaman dengan ekspresi sesuai cerita; ketuk tokoh untuk melihatnya besar dan mendengar ucapannya.
- 😊 Tebak Perasaan, 💭 Ayo Berpikir, 📄 Teks, 🔍 Lihat Tokoh, 📸 Foto bersama tokoh.
- Efek adegan (hujan, kupu-kupu, percikan air, hati, bintang, dsb.).
- Mode offline (service worker `sw.js`): tombol "Simpan untuk dipakai tanpa internet" di layar pembuka. Naikkan `VERSI` di `sw.js` setiap ada pembaruan.
- 🔊 Narasi dari rekaman suara asli: taruh `assets/suara/h{ID}.mp3` (daftar nama di `guru.html`).
- Statistik opsional: isi `GOATCOUNTER` di `fitur.js` (kosong = mati).
- Panduan guru: `guru.html`.
