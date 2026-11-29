// Router dan pengikat interaksi SakuKeluarga.
// Rute hash: #/ dasbor, #/transaksi, #/anggaran, #/tabungan, #/laporan.
// Semua tombol dan formulir bekerja lewat satu pendengar klik di #app,
// jadi halaman mana pun yang sedang tampil tetap interaktif.

import { renderDashboard } from './views-dashboard.js';
import { addTransaction, renderTransactions, setTxFilter } from './views-transactions.js';
import { adjustBudget, renderBudget } from './views-budget.js';
import { addToGoal, renderGoals } from './views-goals.js';
import { renderReport } from './views-report.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('.mainnav a')];

const routes = {
  '': renderDashboard,
  transaksi: renderTransactions,
  anggaran: renderBudget,
  tabungan: renderGoals,
  laporan: renderReport,
};

function currentRoute() {
  const hash = location.hash.replace(/^#\/?/, '').split('?')[0];
  return routes[hash] ? hash : '';
}

function render() {
  const route = currentRoute();
  app.innerHTML = routes[route]();
  navLinks.forEach((a) => a.classList.toggle('active', a.dataset.route === route));
  window.scrollTo(0, 0);
}

app.addEventListener('click', (event) => {
  const btn = event.target.closest('[data-action]');
  if (!btn) return;
  const action = btn.dataset.action;
  if (action === 'filter-tx') {
    setTxFilter(btn.dataset.filter);
    render();
  } else if (action === 'budget-up') {
    adjustBudget(btn.dataset.id, 50000);
    render();
  } else if (action === 'budget-down') {
    adjustBudget(btn.dataset.id, -50000);
    render();
  } else if (action === 'goal-add') {
    addToGoal(btn.dataset.id, 100000);
    render();
  }
});

app.addEventListener('submit', (event) => {
  if (event.target.id !== 'add-tx') return;
  event.preventDefault();
  const form = event.target;
  const data = new FormData(form);
  const desc = String(data.get('desc') || '').trim();
  const amount = Number(data.get('amount'));
  if (!desc || !amount || amount < 1000) return;
  addTransaction(desc, String(data.get('category')), String(data.get('member')), amount);
  form.reset();
  render();
  const status = document.getElementById('form-status');
  if (status) status.textContent = '✓ Transaksi "' + desc + '" tersimpan dan total anggaran sudah diperbarui.';
});

window.addEventListener('hashchange', render);
render();
