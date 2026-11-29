// Grafik SVG sederhana untuk SakuKeluarga — tanpa pustaka apa pun.
// Donat dipakai di dasbor (pembagian pengeluaran), batang dipakai di laporan
// (pemasukan vs pengeluaran per bulan). Semua angka digambar dari data,
// bukan gambar statis.

export function donutChart(segments, size = 220) {
  const total = segments.reduce((s, x) => s + x.value, 0) || 1;
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  const circ = 2 * Math.PI * r;
  let offset = 0;
  const rings = segments.map((seg) => {
    const frac = seg.value / total;
    const len = frac * circ;
    const ring = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${seg.color}" stroke-width="26" stroke-dasharray="${len.toFixed(1)} ${(circ - len).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" />`;
    offset += len;
    return ring;
  }).join('');
  return `<svg viewBox="0 0 ${size} ${size}" class="donut" role="img" aria-label="Diagram pembagian pengeluaran per kategori">
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#eee7d8" stroke-width="26" />
    ${rings}
    <text x="${cx}" y="${cy - 6}" text-anchor="middle" class="donut-center-num">${segLabel(total)}</text>
    <text x="${cx}" y="${cy + 20}" text-anchor="middle" class="donut-center-cap">total belanja</text>
  </svg>`;
}

function segLabel(total) {
  if (total >= 1000000) return 'Rp ' + (total / 1000000).toFixed(1).replace('.', ',') + ' jt';
  return 'Rp ' + Math.round(total / 1000) + ' rb';
}

export function barChart(rows, height = 220) {
  const max = Math.max(...rows.flatMap((r) => [r.income, r.spent]), 1);
  const w = 560;
  const gap = 14;
  const groupW = (w - gap * (rows.length - 1)) / rows.length;
  const barW = (groupW - 10) / 2;
  let svg = `<svg viewBox="0 0 ${w} ${height + 34}" class="bars" role="img" aria-label="Grafik pemasukan dan pengeluaran empat bulan terakhir">`;
  rows.forEach((row, i) => {
    const x = i * (groupW + gap);
    const hIn = Math.max(4, (row.income / max) * height);
    const hOut = Math.max(4, (row.spent / max) * height);
    svg += `<rect x="${x.toFixed(1)}" y="${(height - hIn).toFixed(1)}" width="${barW}" height="${hIn.toFixed(1)}" rx="3" fill="#2f7d5b" />`;
    svg += `<rect x="${(x + barW + 10).toFixed(1)}" y="${(height - hOut).toFixed(1)}" width="${barW}" height="${hOut.toFixed(1)}" rx="3" fill="#c65b39" />`;
    svg += `<text x="${(x + groupW / 2).toFixed(1)}" y="${height + 22}" text-anchor="middle" class="bar-label">${row.month}</text>`;
  });
  svg += '</svg>';
  return svg;
}

export function progressBar(pct, color) {
  const safe = Math.max(0, Math.min(100, pct));
  return `<div class="bar-track" role="progressbar" aria-valuenow="${safe}" aria-valuemin="0" aria-valuemax="100">
    <div class="bar-fill" style="width:${safe}%;background:${color}"></div>
  </div>`;
}
