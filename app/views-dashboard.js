// Dasbor SakuKeluarga: ringkasan uang Keluarga Wijaya bulan ini.
// Menampilkan empat angka utama, diagram pembagian pengeluaran, transaksi
// terbaru, dan cuplikan tabungan — semua dihitung dari data.js.

import { categories, goals, household, incomes, transactions } from './data.js';
import { percent, rupiah, shortRupiah } from './format.js';
import { donutChart, progressBar } from './charts.js';

export function totalIncome() {
  return incomes.reduce((s, x) => s + x.amount, 0);
}

export function totalSpent() {
  return categories.filter((c) => c.id !== 'darurat').reduce((s, c) => s + c.spent, 0);
}

export function totalSaved() {
  return categories.find((c) => c.id === 'darurat').spent;
}

export function renderDashboard() {
  const income = totalIncome();
  const spent = totalSpent();
  const saved = totalSaved();
  const remaining = income - spent - saved;
  const spendCats = categories.filter((c) => c.id !== 'darurat');
  const donut = donutChart(spendCats.map((c) => ({ value: c.spent, color: c.color })));
  const recent = [...transactions].slice(0, 6);
  const topGoal = goals[0];

  return `
  <section class="hero">
    <div>
      <p class="eyebrow">Selamat pagi, Keluarga Wijaya ☀️</p>
      <h1>Uang bulan ini sudah rapi.<br>Sisa <span class="accent">${rupiah(remaining)}</span> masih bisa diatur.</h1>
      <p class="lede">Gaji sudah masuk, tagihan sudah dibayar, dan dana darurat sudah disisihkan.
      Sisa sebesar ini cukup untuk menambah tabungan liburan atau cadangan bulan depan.</p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="#/transaksi">+ Catat pengeluaran</a>
        <a class="btn btn-ghost" href="#/tabungan">Lihat tabungan →</a>
      </div>
    </div>
    <div class="hero-card">
      <p class="card-label">Sisa yang bisa dialokasikan</p>
      <p class="hero-big">${rupiah(remaining)}</p>
      <p class="card-note">dari pemasukan ${rupiah(income)} bulan November</p>
      ${progressBar(percent(spent + saved, income), '#2f7d5b')}
      <p class="card-note">${percent(spent + saved, income)}% pemasukan sudah dipakai &amp; ditabung</p>
    </div>
  </section>

  <section class="stats" aria-label="Ringkasan bulan ini">
    <article class="stat"><p class="stat-label">💰 Pemasukan</p><p class="stat-num">${rupiah(income)}</p><p class="stat-sub">Gaji Budi + Sari + jualan kue</p></article>
    <article class="stat"><p class="stat-label">🛒 Pengeluaran</p><p class="stat-num">${rupiah(spent)}</p><p class="stat-sub">7 kategori belanja &amp; tagihan</p></article>
    <article class="stat"><p class="stat-label">🛟 Ditabung</p><p class="stat-num">${rupiah(saved)}</p><p class="stat-sub">Dana darurat keluarga</p></article>
    <article class="stat stat-good"><p class="stat-label">✨ Sisa</p><p class="stat-num">${rupiah(remaining)}</p><p class="stat-sub">Belum dialokasikan</p></article>
  </section>

  <div class="grid-2">
    <section class="panel">
      <div class="panel-head"><h2>Ke mana uang pergi?</h2><a href="#/anggaran">Semua anggaran →</a></div>
      <div class="donut-wrap">
        ${donut}
        <ul class="legend">
          ${spendCats.map((c) => `<li><span class="dot" style="background:${c.color}"></span>${c.name}<strong>${shortRupiah(c.spent)}</strong></li>`).join('')}
        </ul>
      </div>
      <p class="panel-note">Kategori terbesar: <strong>Belanja Harian</strong> (${shortRupiah(3412500)}) dan <strong>Sekolah Anak</strong> (${shortRupiah(2600000)}). Keduanya masih dalam anggaran.</p>
    </section>

    <section class="panel">
      <div class="panel-head"><h2>Transaksi terbaru</h2><a href="#/transaksi">Semua transaksi →</a></div>
      <ul class="tx-list">
        ${recent.map((t) => txRow(t)).join('')}
      </ul>
      <div class="goal-mini">
        <p><strong>${topGoal.icon} ${topGoal.name}</strong> — ${rupiah(topGoal.saved)} dari ${rupiah(topGoal.target)} (${percent(topGoal.saved, topGoal.target)}%)</p>
        ${progressBar(percent(topGoal.saved, topGoal.target), topGoal.color)}
        <p class="panel-note">Kurang ${rupiah(topGoal.target - topGoal.saved)} lagi. Dengan setoran Rp 2.000.000/bulan, tercapai sekitar Mei 2027.</p>
      </div>
    </section>
  </div>

  <section class="panel">
    <div class="panel-head"><h2>Anggota keluarga bulan ini</h2></div>
    <div class="members">
      ${household.members.map((m) => `<article class="member"><span class="avatar big" style="--av:${m.color}">${m.initials}</span><div><strong>${m.name}</strong><p>${m.role}</p></div></article>`).join('')}
      <p class="member-note">Budi mencatat bensin &amp; tagihan, Sari mencatat belanja &amp; SPP, Nadia mencatat jajan sekolahnya sendiri — semua masuk ke satu anggaran yang sama.</p>
    </div>
  </section>`;
}

export function txRow(t) {
  const cat = categories.find((c) => c.id === t.category);
  const label = t.category === 'income' ? 'Pemasukan' : (cat ? cat.name : 'Lainnya');
  const sign = t.type === 'in' ? '+' : '−';
  const cls = t.type === 'in' ? 'in' : 'out';
  return `<li class="tx-row">
    <span class="tx-icon" aria-hidden="true">${t.type === 'in' ? '⬇️' : (cat ? cat.icon : '•')}</span>
    <span class="tx-main"><strong>${t.desc}</strong><small>${t.date} · ${label} · ${t.member}</small></span>
    <span class="tx-amount ${cls}">${sign}${rupiah(t.amount)}</span>
  </li>`;
}
