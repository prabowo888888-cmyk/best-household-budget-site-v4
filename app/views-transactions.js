// Halaman Transaksi: daftar lengkap pemasukan & pengeluaran Keluarga Wijaya,
// filter per kategori, dan formulir pencatatan transaksi baru yang langsung
// mengubah daftar dan total anggaran.

import { categories, transactions } from './data.js';
import { rupiah } from './format.js';
import { txRow } from './views-dashboard.js';

let activeFilter = 'semua';

export function setTxFilter(f) {
  activeFilter = f;
}

export function renderTransactions() {
  const chips = [{ id: 'semua', name: 'Semua' }, { id: 'in', name: 'Pemasukan' }, { id: 'out', name: 'Pengeluaran' },
    ...categories.map((c) => ({ id: c.id, name: c.name }))];
  const list = transactions.filter((t) => {
    if (activeFilter === 'semua') return true;
    if (activeFilter === 'in') return t.type === 'in';
    if (activeFilter === 'out') return t.type === 'out';
    return t.category === activeFilter;
  });
  const totalIn = transactions.filter((t) => t.type === 'in').reduce((s, t) => s + t.amount, 0);
  const totalOut = transactions.filter((t) => t.type === 'out').reduce((s, t) => s + t.amount, 0);

  return `
  <section class="page-head">
    <div>
      <p class="eyebrow">November 2026 · ${transactions.length} transaksi tercatat</p>
      <h1>Transaksi</h1>
      <p class="lede">Semua uang masuk dan keluar keluarga, dari gaji sampai belanja pasar.
      Pilih kategori untuk menyaring, atau catat pengeluaran baru di bawah.</p>
    </div>
    <div class="tx-totals">
      <p><span>Masuk</span><strong class="in">+${rupiah(totalIn)}</strong></p>
      <p><span>Keluar</span><strong class="out">−${rupiah(totalOut)}</strong></p>
    </div>
  </section>

  <section class="panel">
    <div class="chips" role="group" aria-label="Saring transaksi">
      ${chips.map((c) => `<button type="button" class="chip ${activeFilter === c.id ? 'active' : ''}" data-action="filter-tx" data-filter="${c.id}">${c.name}</button>`).join('')}
    </div>
    <ul class="tx-list full">
      ${list.length ? list.map((t) => txRow(t)).join('') : '<li class="empty">Tidak ada transaksi pada kategori ini.</li>'}
    </ul>
    <p class="panel-note">Menampilkan ${list.length} dari ${transactions.length} transaksi. Daftar ini adalah transaksi yang dicatat bulan November; total per kategori dihitung penuh di halaman Anggaran.</p>
  </section>

  <section class="panel form-panel">
    <h2>Catat pengeluaran baru</h2>
    <p class="panel-note">Isi formulir ini setiap kali ada uang keluar — total anggaran langsung berubah begitu disimpan.</p>
    <form id="add-tx" class="tx-form">
      <label>Keterangan<input name="desc" type="text" required maxlength="80" placeholder="cth: Belanja sayur di pasar pagi"></label>
      <label>Kategori
        <select name="category">
          ${categories.map((c) => `<option value="${c.id}">${c.icon} ${c.name}</option>`).join('')}
        </select>
      </label>
      <label>Siapa yang mencatat
        <select name="member"><option>Budi</option><option>Sari</option><option>Nadia</option></select>
      </label>
      <label>Jumlah (Rp)<input name="amount" type="number" required min="1000" step="500" placeholder="cth: 125000"></label>
      <button type="submit" class="btn btn-primary">Simpan transaksi</button>
    </form>
    <p class="form-status" id="form-status" role="status"></p>
  </section>`;
}

export function addTransaction(desc, category, member, amount) {
  const id = Math.max(...transactions.map((t) => t.id)) + 1;
  transactions.unshift({ id, date: '28 Nov', desc, category, member, amount, type: 'out' });
  const cat = categories.find((c) => c.id === category);
  if (cat) cat.spent += amount;
  return id;
}
