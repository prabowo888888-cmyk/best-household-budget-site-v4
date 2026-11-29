// Halaman Anggaran: anggaran tiap kategori Keluarga Wijaya bulan November.
// Setiap kartu menunjukkan anggaran, pemakaian, sisa, dan status — plus tombol
// untuk menaikkan atau menurunkan anggaran Rp 50.000 dan langsung melihat
// efeknya pada sisa uang keluarga.

import { categories } from './data.js';
import { percent, rupiah } from './format.js';
import { progressBar } from './charts.js';
import { totalIncome, totalSpent, totalSaved } from './views-dashboard.js';

export function renderBudget() {
  const totalBudget = categories.reduce((s, c) => s + c.budget, 0);
  const income = totalIncome();
  const unallocated = income - totalBudget;

  return `
  <section class="page-head">
    <div>
      <p class="eyebrow">November 2026 · 8 kategori</p>
      <h1>Anggaran</h1>
      <p class="lede">Setiap rupiah punya tempatnya sebelum bulan berjalan. Total anggaran
      ${rupiah(totalBudget)} dari pemasukan ${rupiah(income)} — masih ada
      <strong>${rupiah(unallocated)}</strong> yang belum dialokasikan.</p>
    </div>
    <div class="tx-totals">
      <p><span>Total anggaran</span><strong>${rupiah(totalBudget)}</strong></p>
      <p><span>Terpakai</span><strong>${rupiah(totalSpent() + totalSaved())}</strong></p>
    </div>
  </section>

  <section class="budget-grid">
    ${categories.map((c) => budgetCard(c)).join('')}
  </section>

  <section class="panel">
    <h2>Cara keluarga ini menyusun anggaran</h2>
    <ol class="howto">
      <li><strong>Tagihan tetap dulu.</strong> Listrik, air, internet, dan SPP Nadia dibayar di awal bulan supaya tidak terganggu belanja.</li>
      <li><strong>Belanja harian pakai amplop mingguan.</strong> Rp 1.050.000 per minggu untuk pasar dan supermarket — kalau amplop habis, tunggu minggu depan.</li>
      <li><strong>Tabungan dipindah di tanggal gajian.</strong> Dana darurat Rp 2.000.000 langsung pindah begitu gaji masuk, bukan dari sisa belanja.</li>
      <li><strong>Sisa bulan lalu jadi cadangan.</strong> Sisa yang belum dialokasikan dipakai untuk hal tak terduga, bukan untuk menambah belanja.</li>
    </ol>
  </section>`;
}

function budgetCard(c) {
  const pct = percent(c.spent, c.budget);
  const left = c.budget - c.spent;
  const status = pct >= 100 ? ['Habis', 'bad'] : pct >= 85 ? ['Hampir habis', 'warn'] : ['Aman', 'good'];
  return `<article class="budget-card">
    <div class="budget-head">
      <span class="budget-icon" aria-hidden="true">${c.icon}</span>
      <div><h3>${c.name}</h3><p class="budget-status ${status[1]}">${status[0]} · ${pct}% terpakai</p></div>
      <span class="budget-left">${left >= 0 ? 'Sisa ' + rupiah(left) : 'Lebih ' + rupiah(-left)}</span>
    </div>
    ${progressBar(pct, c.color)}
    <div class="budget-nums">
      <p><span>Terpakai</span><strong>${rupiah(c.spent)}</strong></p>
      <p><span>Anggaran</span><strong>${rupiah(c.budget)}</strong></p>
    </div>
    <div class="budget-actions">
      <button type="button" class="mini-btn" data-action="budget-down" data-id="${c.id}">− Rp 50 rb</button>
      <button type="button" class="mini-btn" data-action="budget-up" data-id="${c.id}">+ Rp 50 rb</button>
    </div>
  </article>`;
}

export function adjustBudget(id, delta) {
  const cat = categories.find((c) => c.id === id);
  if (cat) cat.budget = Math.max(50000, cat.budget + delta);
}
