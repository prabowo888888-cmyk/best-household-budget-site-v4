// Halaman Tabungan: tiga target tabungan Keluarga Wijaya.
// Setiap kartu menunjukkan target, jumlah yang sudah terkumpul, dan perkiraan
// waktu tercapai — plus tombol untuk menambah setoran Rp 100.000 dan langsung
// melihat batang kemajuannya bergerak.

import { goals } from './data.js';
import { percent, rupiah } from './format.js';
import { progressBar } from './charts.js';

export function renderGoals() {
  const totalSaved = goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = goals.reduce((s, g) => s + g.target, 0);

  return `
  <section class="page-head">
    <div>
      <p class="eyebrow">3 target aktif · total terkumpul ${rupiah(totalSaved)}</p>
      <h1>Tabungan &amp; Tujuan</h1>
      <p class="lede">Menabung itu bukan soal sisa uang, tapi soal tujuan yang jelas.
      Setiap target di bawah ini punya tanggal dan rencana setoran sendiri.</p>
    </div>
    <div class="tx-totals">
      <p><span>Terkumpul</span><strong>${rupiah(totalSaved)}</strong></p>
      <p><span>Target semua</span><strong>${rupiah(totalTarget)}</strong></p>
    </div>
  </section>

  <section class="goals-grid">
    ${goals.map((g) => goalCard(g)).join('')}
  </section>

  <section class="panel">
    <h2>Rencana setoran keluarga</h2>
    <table class="plan-table">
      <thead><tr><th>Target</th><th>Setoran/bulan</th><th>Kurang</th><th>Perkiraan tercapai</th></tr></thead>
      <tbody>
        ${goals.map((g) => {
          const left = g.target - g.saved;
          const monthly = g.id === 'g1' ? 2000000 : g.id === 'g2' ? 1000000 : 750000;
          const months = Math.max(1, Math.ceil(left / monthly));
          return `<tr><td>${g.icon} ${g.name}</td><td>${rupiah(monthly)}</td><td>${rupiah(left)}</td><td>${months} bulan lagi</td></tr>`;
        }).join('')}
      </tbody>
    </table>
    <p class="panel-note">Setoran dipindahkan otomatis tiap tanggal 1, begitu gaji masuk. Kalau ada pemasukan tambahan dari jualan kue, setengahnya masuk ke target yang paling dekat tercapai.</p>
  </section>`;
}

function goalCard(g) {
  const pct = percent(g.saved, g.target);
  return `<article class="goal-card">
    <div class="goal-head"><span class="goal-icon" aria-hidden="true">${g.icon}</span><h3>${g.name}</h3></div>
    <p class="goal-detail">${g.detail}</p>
    <p class="goal-nums"><strong>${rupiah(g.saved)}</strong> dari ${rupiah(g.target)} · <strong>${pct}%</strong></p>
    ${progressBar(pct, g.color)}
    <p class="goal-left">Kurang ${rupiah(g.target - g.saved)} lagi</p>
    <button type="button" class="btn btn-ghost" data-action="goal-add" data-id="${g.id}">+ Tambah Rp 100.000</button>
  </article>`;
}

export function addToGoal(id, amount) {
  const g = goals.find((x) => x.id === id);
  if (g) g.saved = Math.min(g.target, g.saved + amount);
}
