# AR — I Lutung dan I Kekua

WebAR untuk buku cerita bergambar *I Lutung dan I Kekua* (IPAS Kelas III SD).
Pindai QR di buku → arahkan kamera ke halaman bertanda **“Pindai Aku!”** → tokoh muncul, dan ada pertanyaan *Ayo Berpikir*.

- Satu QR per halaman buku (3–18, sampul tanpa QR). Kode QR `h` adalah ID tetap, bukan nomor halaman: hlm 9 = `8b`, hlm 10–18 = `9`–`17`, URL `?h=N` → hanya memuat `assets/targets/hN.mind` (±0,6 MB). Tanpa parameter: muncul pemilih halaman.
- Teknologi: A-Frame 1.5.0 + MindAR 1.2.5 (disimpan di `vendor/`), tanpa instal aplikasi
- Teks cerita & pertanyaan: ubah di `index.html` bagian `HALAMAN`
