/*
 * RG_TOOLS: Kategori Warna
 * - Warna Acak (hex/rgb/hsl)
 * - Palette Harmoni
 * - Gradient CSS
 * - Box Shadow CSS
 */
window.RG_TOOLS = window.RG_TOOLS || [];

// 1. Warna Acak (hex/rgb/hsl)
window.RG_TOOLS.push({
  id: 'warna-acak-hex-rgb-hsl',
  name: 'Warna Acak (HEX/RGB/HSL)',
  category: 'Warna',
  desc: 'Hasilkan warna acak dalam format HEX, RGB, atau HSL',
  inputs: [
  { key: 'format', label: 'Format', type: 'select', default: 'hex', options: ['hex', 'rgb', 'hsl'] },
  { key: 'alpha', label: 'Transparansi (0-1)', type: 'number', default: 1, min: 0, max: 1, step: 0.1 }
  ],
  generate: function(v) {
  const { format, alpha } = v;
  let result = '';

  if (format === 'hex') {
  const hex = '#' + Math.floor(Math.random * 16777215).toString(16).padStart(6, '0');
  result = hex;
  } else if (format === 'rgb') {
  const r = window.RG.randInt(0, 255);
  const g = window.RG.randInt(0, 255);
  const b = window.RG.randInt(0, 255);
  result = `rgb(${r}, ${g}, ${b}${alpha < 1 ? `, ${alpha}` : ''})`;
  } else if (format === 'hsl') {
  const h = window.RG.randInt(0, 360);
  const s = window.RG.randInt(40, 100);
  const l = window.RG.randInt(30, 70);
  result = `hsl(${h}, ${s}%, ${l}%${alpha < 1 ? `, ${alpha}` : ''})`;
  }

  return result;
  }
});

// 2. Palette Harmoni
window.RG_TOOLS.push({
  id: 'palette-harmoni',
  name: 'Palette Harmoni',
  category: 'Warna',
  desc: 'Hasilkan palet warna harmoni dari warna dasar',
  inputs: [
  { key: 'warnaDasar', label: 'Warna Dasar (hex)', type: 'text', default: '#3498db' },
  { key: 'jumlahWarna', label: 'Jumlah Warna', type: 'number', default: 5, min: 2, max: 12 }
  ],
  generate: function(v) {
  const { warnaDasar, jumlahWarna } = v;

  // Konversi hex ke RGB
  let r = 0, g = 0, b = 0;
  if (warnaDasar.startsWith('#')) {
  const hex = warnaDasar.slice(1);
  r = parseInt(hex.slice(0, 2), 16);
  g = parseInt(hex.slice(2, 4), 16);
  b = parseInt(hex.slice(4, 6), 16);
  } else if (warnaDasar.includes('rgb')) {
  const match = warnaDasar.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
  if (match) {
  r = parseInt(match[1], 10);
  g = parseInt(match[2], 10);
  b = parseInt(match[3], 10);
  }
  }

  // Fungsi untuk menggetarkan warna
  function shadeColor(color, percent) {
  let R = color[0];
  let G = color[1];
  let B = color[2];

  R = parseInt(R * (100 + percent) / 100);
  G = parseInt(G * (100 + percent) / 100);
  B = parseInt(B * (100 + percent) / 100);

  R = Math.max(0, Math.min(255, R));
  G = Math.max(0, Math.min(255, G));
  B = Math.max(0, Math.min(255, B));

  return `rgb(${R}, ${G}, ${B})`;
  }

  // Buat palet harmoni
  const base = [r, g, b];
  const palettes = [];

  // Warna analog
  for (let i = 0; i < jumlahWarna; i++) {
  const t = i / jumlahWarna;
  const angle = t * 30 - 15; // -15 to 15 degrees
  const rad = angle * Math.PI / 180;
  const newR = Math.round(r * Math.cos(rad) - g * Math.sin(rad));
  const newG = Math.round(r * Math.sin(rad) + g * Math.cos(rad));
  palettes.push(shadeColor([newR, newG, b], 0));
  }

  // Tambahkan warna terang dan gelap
  palettes.push(shadeColor(base, 30));
  palettes.push(shadeColor(base, -30));

  // Format output
  return palettes.slice(0, jumlahWarna).join('\n');
  }
});

// 3. Gradient CSS
window.RG_TOOLS.push({
  id: 'gradient-css',
  name: 'Gradient CSS',
  category: 'Warna',
  desc: 'Hasilkan gradient CSS linier atau radial',
  inputs: [
  { key: 'tipe', label: 'Tipe Gradient', type: 'select', default: 'linear', options: ['linear', 'radial'] },
  { key: 'warna1', label: 'Warna 1 (hex)', type: 'text', default: '#ff7e5f' },
  { key: 'warna2', label: 'Warna 2 (hex)', type: 'text', default: '#feb47b' },
  { key: 'arah', label: 'Arah (linear)', type: 'text', default: 'to right' },
  { key: 'warnaTengah', label: 'Warna Tengah (opsional, hex)', type: 'text', default: '' }
  ],
  generate: function(v) {
  const { tipe, warna1, warna2, arah, warnaTengah } = v;

  let gradient = '';

  if (tipe === 'linear') {
  gradient = `linear-gradient(${arah}, ${warna1}, ${warnaTengah ? warnaTengah + ', ' : ''}${warna2})`;
  } else {
  gradient = `radial-gradient(circle, ${warna1}, ${warna2})`;
  }

  return `
background: ${gradient};
padding: 20px;
color: #333;
  `.trim;
  }
});

// 4. Box Shadow CSS
window.RG_TOOLS.push({
  id: 'box-shadow-css',
  name: 'Box Shadow CSS',
  category: 'Warna',
  desc: 'Hasilkan efek bayangan kotak CSS dengan warna acak',
  inputs: [
  { key: 'jumlahBayangan', label: 'Jumlah Bayangan', type: 'number', default: 3, min: 1, max: 10 },
  { key: 'ukuran', label: 'Ukuran Bayangan (px)', type: 'number', default: 10, min: 1, max: 50 },
  { key: 'blur', label: 'Blur (px)', type: 'number', default: 15, min: 0, max: 50 },
  { key: 'warnaBayangan', label: 'Warna Bayangan (hex)', type: 'text', default: '#000000' }
  ],
  generate: function(v) {
  const { jumlahBayangan, ukuran, blur, warnaBayangan } = v;

  let shadows = '';

  for (let i = 0; i < jumlahBayangan; i++) {
  const x = window.RG.randInt(-ukuran, ukuran);
  const y = window.RG.randInt(-ukuran, ukuran);
  const alpha = (Math.random * 0.5 + 0.3).toFixed(2);
  const color = warnaBayangan + Math.floor(alpha * 255).toString(16).padStart(2, '0');
  shadows += `${x}px ${y}px ${blur}px ${color}${i < jumlahBayangan - 1 ? ', ' : ''}`;
  }

  return `
box-shadow: ${shadows};
display: inline-block;
padding: 20px;
background: #fff;
  `.trim;
  }
});

console.log('RG_TOOLS: 4 tool kategori Warna telah dimuat.');