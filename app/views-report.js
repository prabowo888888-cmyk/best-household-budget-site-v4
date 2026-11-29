// Halaman Laporan: evaluasi empat bulan terakhir Keluarga Wijaya.
// Grafik batang pemasukan vs uang keluar, tabel pengeluaran per kategori,
// dan tiga catatan yang bisa langsung ditindaklanjuti bulan depan.

import { categories, monthlyComparison, tips } from './data.js';
import { rupiah, shortRupiah } from './format.js';
import { barChart } from './charts.js';

export function renderReport() {
  const sorted = [...categories].sort((a, b) => b.spent - a.spent);
  const totalOut = categories.reduce((s, c) => s + c.spent, 0);
  const nov = monthlyComparison[monthlyComparison.length - 1];
  const okt = monthlyComparison[monthlyComparison.length - 2];
  const delta = nov.spent - okt.spent;

  return `
  <section class="page-head">
    <div>
      <p class="eyebrow">Agustus – November 2026</p>
      <h1>Laporan Bulanan</h1>
      <p class="lede">November ini keluarga mengeluarkan ${rupiah(nov.spent)},
      ${delta < 0 ? rupiah(-delta) + ' lebih hemat dari Oktober' : rupiah(delta) + ' lebih boros dari Oktober'}.
      Pemasukan ${rupiah(nov.income)} — selisihnya ${rupiah(nov.income - nov.spent)} masuk ke tabungan dan cadangan.</p>
    </div>
  </section>

  <section class="panel">
    <div class="panel-head"><h2>Pemasukan vs uang keluar</h2><p class="legend-inline"><span class="swatch in"></span> Pemasukan &nbsp; <span class="swatch out"></span> Uang keluar</p></div>
    ${barChart(monthlyComparison)}
    <div class="month-nums">
      ${monthlyComparison.map((m) => `<p><strong>${m.month}</strong><span>Masuk ${shortRupiah(m.income)}</span><span>Keluar ${shortRupiah(m.spent)}</span><span>Sisa ${shortRupiah(m.income - m.spent)}</span></p>`).join('')}
    </div>
  </section>

  <div class="grid-2">
    <section class="panel">
      <div class="panel-head"><h2>Pengeluaran November per kategori</h2></div>
      <table class="cat-table">
        <thead><tr><th>Kategori</th><th>Terpakai</th><th>Bagian</th></tr></thead>
        <tbody>
          ${sorted.map((c) => `<tr><td>${c.icon} ${c.name}</td><td>${rupiah(c.spent)}</td><td>${Math.round((c.spent / totalOut) * 100)}%</td></tr>`).join('')}
        </tbody>
        <tfoot><tr><td><strong>Total</strong></td><td><strong>${rupiah(totalOut)}</strong></td><td><strong>100%</strong></td></tr></tfoot>
      </table>
    </section>

    <section class="panel">
      <div class="panel-head"><h2>Yang bisa diperbaiki bulan depan</h2></div>
      <ol class="insights">
        <li><strong>Sekolah Anak tepat di anggaran.</strong> SPP, buku, dan les Nadia menghabiskan seluruh ${rupiah(2600000)}. Siapkan Rp 200.000 cadangan untuk kebutuhan mendadak sekolah.</li>
        <li><strong>Makan di luar masih longgar.</strong> Baru ${rupiah(742000)} dari ${rupiah(900000)} terpakai. Sisa ${rupiah(158000)} bisa dipindah ke tabungan liburan.</li>
        <li><strong>Transport naik Rp 74.750 dari Oktober.</strong> Harga bensin naik; coba kurangi satu kali antar-jemput motor per minggu dengan jalan kaki ke sekolah Nadia yang dekat.</li>
      </ol>
      <h3 class="tips-title">Tips hemat keluarga</h3>
      ${tips.map((t) => `<article class="tip"><h4>${t.title}</h4><p>${t.text}</p></article>`).join('')}
    </section>
  </div>`;
}
