// Format angka uang dan persen untuk situs SakuKeluarga.
// Semua tampilan uang memakai rupiah tanpa desimal, dengan pemisah ribuan
// gaya Indonesia (titik), mis. Rp 12.500.000.

export function rupiah(amount) {
  const n = Math.round(Math.abs(amount));
  return 'Rp ' + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function signedRupiah(amount) {
  return (amount < 0 ? '−' : '+') + rupiah(amount);
}

export function percent(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 100);
}

export function shortRupiah(amount) {
  if (amount >= 1000000) return 'Rp ' + (amount / 1000000).toFixed(1).replace('.', ',') + ' jt';
  if (amount >= 1000) return 'Rp ' + Math.round(amount / 1000) + ' rb';
  return rupiah(amount);
}
