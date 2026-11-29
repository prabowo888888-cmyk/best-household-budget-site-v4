// Data rumah tangga Keluarga Wijaya untuk November 2026.
// Semua angka di sini adalah angka contoh yang dibuat untuk situs ini:
// pemasukan dua orang tua, anggaran tiap kategori, transaksi harian,
// dan target tabungan keluarga. Tidak ada data yang diambil dari luar.

export const household = {
  name: 'Keluarga Wijaya',
  month: 'November 2026',
  members: [
    { initials: 'BW', name: 'Budi Wijaya', role: 'Ayah', color: '#2f7d5b' },
    { initials: 'SW', name: 'Sari Wijaya', role: 'Ibu', color: '#c65b39' },
    { initials: 'NW', name: 'Nadia Wijaya', role: 'Anak · 12 tahun', color: '#e8a33d' },
  ],
};

export const incomes = [
  { source: 'Gaji Budi — teknisi listrik', amount: 12500000, day: '1 Nov' },
  { source: 'Gaji Sari — guru SD', amount: 8750000, day: '1 Nov' },
  { source: 'Jualan kue Sari (mingguan)', amount: 1240000, day: '8–28 Nov' },
];

export const categories = [
  { id: 'belanja', name: 'Belanja Harian', icon: '🛒', budget: 4200000, spent: 3412500, color: '#2f7d5b' },
  { id: 'listrik', name: 'Listrik, Air & Internet', icon: '💡', budget: 1450000, spent: 1318000, color: '#e8a33d' },
  { id: 'transport', name: 'Transport & Bensin', icon: '🛵', budget: 1800000, spent: 1524750, color: '#3a7ca5' },
  { id: 'sekolah', name: 'Sekolah Anak', icon: '🎒', budget: 2600000, spent: 2600000, color: '#7a5fb0' },
  { id: 'makan', name: 'Makan di Luar', icon: '🍜', budget: 900000, spent: 742000, color: '#c65b39' },
  { id: 'kesehatan', name: 'Kesehatan', icon: '💊', budget: 750000, spent: 385000, color: '#4a9e8f' },
  { id: 'hiburan', name: 'Hiburan & Langganan', icon: '🎬', budget: 600000, spent: 512000, color: '#b06a8f' },
  { id: 'darurat', name: 'Dana Darurat', icon: '🛟', budget: 2000000, spent: 2000000, color: '#5b7a3a' },
];

export const transactions = [
  { id: 1, date: '28 Nov', desc: 'Belanja mingguan — pasar & supermarket', category: 'belanja', member: 'Sari', amount: 486000, type: 'out' },
  { id: 2, date: '27 Nov', desc: 'Bensin motor Budi', category: 'transport', member: 'Budi', amount: 52000, type: 'out' },
  { id: 3, date: '26 Nov', desc: 'Bayar listrik PLN', category: 'listrik', member: 'Budi', amount: 612000, type: 'out' },
  { id: 4, date: '25 Nov', desc: 'Makan malam keluarga — warung soto', category: 'makan', member: 'Budi', amount: 148000, type: 'out' },
  { id: 5, date: '24 Nov', desc: 'Buku & alat tulis Nadia', category: 'sekolah', member: 'Sari', amount: 234000, type: 'out' },
  { id: 6, date: '23 Nov', desc: 'Jualan kue — pesanan tetangga', category: 'income', member: 'Sari', amount: 310000, type: 'in' },
  { id: 7, date: '22 Nov', desc: 'Belanja mingguan — sayur & lauk', category: 'belanja', member: 'Sari', amount: 512500, type: 'out' },
  { id: 8, date: '21 Nov', desc: 'Internet rumah (bulanan)', category: 'listrik', member: 'Budi', amount: 349000, type: 'out' },
  { id: 9, date: '20 Nov', desc: 'Bioskop keluarga — film anak', category: 'hiburan', member: 'Budi', amount: 185000, type: 'out' },
  { id: 10, date: '19 Nov', desc: 'SPP Nadia — November', category: 'sekolah', member: 'Sari', amount: 1850000, type: 'out' },
  { id: 11, date: '18 Nov', desc: 'Obat flu Nadia + vitamin', category: 'kesehatan', member: 'Sari', amount: 96000, type: 'out' },
  { id: 12, date: '16 Nov', desc: 'Setor dana darurat', category: 'darurat', member: 'Budi', amount: 1000000, type: 'out' },
  { id: 13, date: '15 Nov', desc: 'Belanja mingguan — beras 10 kg & minyak', category: 'belanja', member: 'Budi', amount: 428000, type: 'out' },
  { id: 14, date: '12 Nov', desc: 'Servis motor — ganti oli', category: 'transport', member: 'Budi', amount: 178000, type: 'out' },
  { id: 15, date: '10 Nov', desc: 'Langganan streaming keluarga', category: 'hiburan', member: 'Sari', amount: 54000, type: 'out' },
  { id: 16, date: '8 Nov', desc: 'Belanja mingguan — pasar pagi', category: 'belanja', member: 'Sari', amount: 461000, type: 'out' },
  { id: 17, date: '5 Nov', desc: 'Air PDAM', category: 'listrik', member: 'Budi', amount: 187000, type: 'out' },
  { id: 18, date: '3 Nov', desc: 'Makan siang keluarga — ayam geprek', category: 'makan', member: 'Sari', amount: 92000, type: 'out' },
  { id: 19, date: '2 Nov', desc: 'Setor tabungan liburan', category: 'darurat', member: 'Budi', amount: 500000, type: 'out' },
  { id: 20, date: '1 Nov', desc: 'Gaji Budi — November', category: 'income', member: 'Budi', amount: 12500000, type: 'in' },
  { id: 21, date: '1 Nov', desc: 'Gaji Sari — November', category: 'income', member: 'Sari', amount: 8750000, type: 'in' },
];

export const goals = [
  { id: 'g1', name: 'Dana Darurat Keluarga', detail: '6 bulan biaya hidup, kalau ada hal tak terduga', target: 30000000, saved: 18450000, icon: '🛟', color: '#5b7a3a' },
  { id: 'g2', name: 'Liburan ke Yogyakarta', detail: 'Libur sekolah Nadia, Juni 2027 — kereta, hotel & wisata', target: 12000000, saved: 7800000, icon: '🚂', color: '#3a7ca5' },
  { id: 'g3', name: 'Laptop untuk Nadia', detail: 'Belajar coding & tugas sekolah, beli saat diskon akhir tahun', target: 9500000, saved: 3200000, icon: '💻', color: '#7a5fb0' },
];

export const monthlyComparison = [
  { month: 'Agu', income: 21800000, spent: 12940000 },
  { month: 'Sep', income: 22150000, spent: 13180000 },
  { month: 'Okt', income: 22400000, spent: 13920000 },
  { month: 'Nov', income: 22490000, spent: 13494250 },
];

export const tips = [
  { title: 'Belanja mingguan, bukan harian', text: 'Satu kali belanja besar tiap minggu menghemat Rp 180.000–250.000 sebulan dibanding belanja harian yang sering kebablasan.' },
  { title: 'Sisihkan dulu, belanja belakangan', text: 'Begitu gajian masuk, pindahkan dana darurat dan tabungan liburan lebih dulu. Sisanya baru dipakai belanja — bukan sebaliknya.' },
  { title: 'Cek meteran sebelum tagihan datang', text: 'Catat angka meteran listrik tiap tanggal 25. Kalau naik mendadak, ketahuan sebelum tagihannya membengkak.' },
];
