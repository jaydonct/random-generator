/**
 * RG_TOOLS: Kategori Warna
 * - blob border-radius
 * - pola SVG (string)
 * - pixel art grid blok
 * - maze ASCII
 */
window.RG_TOOLS = window.RG_TOOLS || [];

// 1. Blob Border-Radius
window.RG_TOOLS.push({
  id: 'blob-border-radius',
  name: 'Blob Border Radius',
  category: 'Warna',
  desc: 'Hasilkan bentuk blob dengan border-radius acak',
  inputs: [
  { key: 'warnaBg', label: 'Warna Background (hex)', type: 'text', default: '#ff6b6b' },
  { key: 'warnaBorder', label: 'Warna Border (hex)', type: 'text', default: '#4ecdc4' },
  { key: 'ukuran', label: 'Ukuran (px)', type: 'number', default: 120 },
  { key: 'borderWidth', label: 'Lebar Border (px)', type: 'number', default: 8 }
  ],
  generate: function(v) {
  const { warnaBg, warnaBorder, ukuran, borderWidth } = v;
  const radius = Math.floor(ukuran * 0.3);
  return `
  <div style="
  width: ${ukuran}px;
  height: ${ukuran}px;
  background-color: ${warnaBg};
  border-radius: ${radius}px ${radius}px ${radius}px ${radius}px;
  border: ${borderWidth}px solid ${warnaBorder};
  display: inline-block;
  "></div>
  `.trim;
  }
});

// 2. Pola SVG (String)
window.RG_TOOLS.push({
  id: 'pola-svg',
  name: 'Pola SVG',
  category: 'Warna',
  desc: 'Hasilkan pola SVG dengan warna acak',
  inputs: [
  { key: 'lebar', label: 'Lebar SVG (px)', type: 'number', default: 200 },
  { key: 'tinggi', label: 'Tinggi SVG (px)', type: 'number', default: 200 },
  { key: 'jumlahBentuk', label: 'Jumlah Bentuk', type: 'number', default: 10 },
  { key: 'warnaDasar', label: 'Warna Dasar (hex)', type: 'text', default: '#3498db' }
  ],
  generate: async function(v) {
  const { lebar, tinggi, jumlahBentuk, warnaDasar } = v;
  const shapes = ['circle', 'rect', 'ellipse'];
  let svg = `<svg width="${lebar}" height="${tinggi}" xmlns="http://www.w3.org/2000/svg">\n`;
  
  for (let i = 0; i < jumlahBentuk; i++) {
  const shape = window.RG.pick(shapes);
  const x = window.RG.randInt(0, lebar);
  const y = window.RG.randInt(0, tinggi);
  const size = window.RG.randInt(10, 50);
  const opacity = (Math.random * 0.5 + 0.5).toFixed(2);
  const color = window.RG.randInt(0, 1) ? warnaDasar : `#${Math.floor(Math.random*16777215).toString(16).padStart(6, '0')}`;
  
  if (shape === 'circle') {
  svg += `  <circle cx="${x}" cy="${y}" r="${size/2}" fill="${color}" opacity="${opacity}" />\n`;
  } else if (shape === 'rect') {
  svg += `  <rect x="${x}" y="${y}" width="${size}" height="${size}" fill="${color}" opacity="${opacity}" />\n`;
  } else {
  svg += `  <ellipse cx="${x}" cy="${y}" rx="${size/2}" ry="${size/4}" fill="${color}" opacity="${opacity}" />\n`;
  }
  }
  
  svg += '</svg>';
  return svg;
  }
});

// 3. Pixel Art Grid Blok
window.RG_TOOLS.push({
  id: 'pixel-art-grid',
  name: 'Pixel Art Grid',
  category: 'Warna',
  desc: 'Hasilkan grid pixel art dengan warna acak',
  inputs: [
  { key: 'ukuranGrid', label: 'Ukuran Grid (px per blok)', type: 'number', default: 20 },
  { key: 'jumlahBaris', label: 'Jumlah Baris', type: 'number', default: 8 },
  { key: 'jumlahKolom', label: 'Jumlah Kolom', type: 'number', default: 8 },
  { key: 'warnaAwal', label: 'Warna Awal (hex)', type: 'text', default: '#f1c40f' }
  ],
  generate: function(v) {
  const { ukuranGrid, jumlahBaris, jumlahKolom, warnaAwal } = v;
  let html = '<div style="display: grid; grid-template-columns: repeat(' + jumlahKolom + ', ' + ukuranGrid + 'px); gap: 1px; background: #ddd; padding: 1px; border: 1px solid #aaa;">\n';
  
  for (let baris = 0; baris < jumlahBaris; baris++) {
  for (let kolom = 0; kolom < jumlahKolom; kolom++) {
  const warna = window.RG.randInt(0, 1) ? warnaAwal : `#${Math.floor(Math.random*16777215).toString(16).padStart(6, '0')}`;
  html += `  <div style="width: ${ukuranGrid}px; height: ${ukuranGrid}px; background-color: ${warna}; border: 1px solid #fff;"></div>\n`;
  }
  }
  
  html += '</div>';
  return html;
  }
});

// 4. Maze ASCII
window.RG_TOOLS.push({
  id: 'maze-ascii',
  name: 'Maze ASCII',
  category: 'Warna',
  desc: 'Hasilkan labirin ASCII dengan pola acak',
  inputs: [
  { key: 'tinggi', label: 'Tinggi Labirin', type: 'number', default: 15 },
  { key: 'lebar', label: 'Lebar Labirin', type: 'number', default: 30 },
  { key: 'jalan', label: 'Karakter Jalan', type: 'text', default: '.' },
  { key: 'dinding', label: 'Karakter Dinding', type: 'text', default: '#' }
  ],
  generate: async function(v) {
  const { tinggi, lebar, jalan, dinding } = v;
  let maze = '';
  
  // Inisialisasi grid
  let grid = Array(tinggi).fill.map(() => Array(lebar).fill(1));
  
  // Fungsi pembantu untuk memeriksa tetangga
  function isValid(x, y) {
  return x >= 0 && x < tinggi && y >= 0 && y < lebar && grid[x][y] === 1;
  }
  
  // Algoritma Recursive Backtracking untuk labirin
  function carve(x, y) {
  grid[x][y] = 0;
  const directions = [[0, 2], [2, 0], [0, -2], [-2, 0]];
  window.RG.shuffle(directions);
  
  for (const [dx, dy] of directions) {
  const nx = x + dx, ny = y + dy;
  if (isValid(nx, ny)) {
  grid[x + dx/2][y + dy/2] = 0; // Tembok antara sel
  carve(nx, ny);
  }
  }
  }
  
  // Mulai dari tengah
  carve(Math.floor(tinggi/2), Math.floor(lebar/2));
  
  // Konversi grid ke string ASCII
  for (let i = 0; i < tinggi; i++) {
  for (let j = 0; j < lebar; j++) {
  maze += grid[i][j] === 0 ? jalan : dinding;
  }
  maze += '\n';
  }
  
  return maze.trim;
  }
});

console.log('RG_TOOLS: 4 tool kategori Warna telah dimuat.');