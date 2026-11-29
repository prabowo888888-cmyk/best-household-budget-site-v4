# SakuKeluarga — Anggaran Rumah Tangga Keluarga Wijaya

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/prabowo888888-cmyk/best-household-budget-site-v4/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/prabowo888888-cmyk/best-household-budget-site-v4/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

Entry untuk bounty [Make the best household budget site](https://make.fun/bounty/best-household-budget-site-20261126-1457) di make.fun.

SakuKeluarga adalah situs anggaran rumah tangga untuk satu keluarga — bukan
untuk satu orang. Di sini Budi, Sari, dan Nadia Wijaya mengatur uang mereka
bersama: gaji masuk, tagihan dibayar, belanja dicatat, dan tabungan dipindah
sebelum uang sempat habis untuk hal lain.

## Yang bisa dilakukan di situs ini

- **Dasbor** — ringkasan bulan berjalan sekilas: pemasukan, pengeluaran,
  tabungan, dan sisa yang belum dialokasikan, plus diagram pembagian
  pengeluaran dan transaksi terbaru.
- **Transaksi** — seluruh pemasukan dan pengeluaran November 2026, bisa
  disaring per kategori, plus formulir untuk mencatat pengeluaran baru.
  Begitu disimpan, total anggaran langsung berubah.
- **Anggaran** — delapan kategori dengan anggaran, pemakaian, dan sisa
  masing-masing. Tombol +/− Rp 50.000 mengubah anggaran dan langsung
  terlihat efeknya pada sisa uang keluarga.
- **Tabungan** — tiga tujuan keluarga (dana darurat, liburan ke Yogyakarta,
  laptop untuk Nadia) dengan batang kemajuan dan rencana setoran bulanan.
  Tombol tambah setoran langsung menggerakkan batangnya.
- **Laporan** — perbandingan pemasukan dan uang keluar empat bulan terakhir,
  tabel pengeluaran per kategori, dan catatan yang bisa ditindaklanjuti
  bulan depan.

## Cara keluarga ini mengatur uang

Satu prinsip yang dipegang teguh: **sisihkan dulu, belanja belakangan**.
Begitu gaji masuk tanggal 1, dana darurat dan tabungan liburan pindah lebih
dulu. Tagihan tetap dibayar di awal bulan. Belanja harian memakai amplop
mingguan — kalau amplop habis, tunggu minggu depan. Sisa yang belum
dialokasikan bukan uang bebas belanja, melainkan cadangan untuk hal tak
terduga.

## Menjalankan situsnya

Situs ini file statis tanpa build step dan tanpa permintaan jaringan:

```sh
node serve.ts
```

Lalu buka http://localhost:8080 di desktop atau HP. Semua data tersimpan
di file situs sendiri; tidak ada akun, tidak ada pelacak, tidak ada yang
dikirim ke mana pun.

## Struktur source

- `app/index.html` — kerangka halaman dan navigasi lima rute
- `app/main.js` — router hash dan pengikat semua tombol serta formulir
- `app/data.js` — data rumah tangga: pemasukan, kategori, transaksi, tujuan
- `app/format.js` — format rupiah dan persen
- `app/charts.js` — grafik donat dan batang sebagai SVG, tanpa pustaka
- `app/views-dashboard.js` — dasbor ringkasan bulan ini
- `app/views-transactions.js` — daftar transaksi, saringan, dan formulir catat
- `app/views-budget.js` — kartu anggaran tiap kategori
- `app/views-goals.js` — kartu tujuan tabungan dan rencana setoran
- `app/views-report.js` — laporan empat bulan dan catatan perbaikan
- `app/style.css` — seluruh tampilan, termasuk layout HP

`main.ts` di root menyerahkan situs ini: menyalin `app/` dan `screenshots/`
ke direktori output dan menulis `dossier.json` dengan pustaka
`vendor/makefun-frontend.ts` dari kit.

## Lisensi

MIT — lihat `LICENSE`.
