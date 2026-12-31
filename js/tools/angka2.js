/**
 * RG_TOOLS: Kategori Angka
 * - genap/ganjil acak
 * - sequence acak
 * - distribusi gaussian
 * - pecahan acak
 */

window.RG_TOOLS = window.RG_TOOLS || [];

// Helper RG
window.RG = {
  randInt: (min, max) => Math.floor(Math.random() * (max - min + 1)) + min,
  pick: (arr) => arr[Math.floor(Math.random() * arr.length)],
  shuffle: (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
  },
  cryptoInt: (min, max) => {
  const range = max - min + 1;
  const randomBuffer = new Uint32Array(1);
  window.crypto.getRandomValues(randomBuffer);
  return min + (randomBuffer[0] % range);
  },
  sample: (arr, k) => {
  const shuffled = [...arr].sort(() => 0.5 - Math.random);
  return shuffled.slice(0, k);
  },
};

// 1. Genap/Ganjil Acak
window.RG_TOOLS.push({
  id: 'genap-ganjil-acak',
  name: 'Genap/Ganjil Acak',
  category: 'Angka',
  desc: 'Menghasilkan angka acak genap atau ganjil dalam rentang tertentu',
  inputs: [
  { key: 'min', label: 'Minimal', type: 'number', default: 1 },
  { key: 'max', label: 'Maksimal', type: 'number', default: 100 },
  { key: 'jenis', label: 'Jenis', type: 'select', default: 'acak', options: ['acak', 'genap', 'ganjil'] },
  ],
  generate: function(v) {
  const min = Number(v.min) || 1;
  const max = Number(v.max) || 100;
  const jenis = v.jenis || 'acak';

  let num;
  if (jenis === 'genap') {
  const count = Math.floor((max - min) / 2) + 1;
  const offset = min % 2 === 0 ? 0 : 1;
  const idx = window.RG.randInt(0, count - 1);
  num = min + offset + idx * 2;
  } else if (jenis === 'ganjil') {
  const count = Math.floor((max - min) / 2) + (min % 2 === 0 ? 0 : 1);
  const offset = min % 2 === 0 ? 1 : 0;
  const idx = window.RG.randInt(0, count - 1);
  num = min + offset + idx * 2;
  } else {
  num = window.RG.randInt(min, max);
  if (num % 2 !== 0 && jenis === 'genap') num--;
  if (num % 2 === 0 && jenis === 'ganjil') num++;
  if (num > max) num -= 2;
  if (num < min) num += 2;
  }

  return String(num);
  },
});

// 2. Sequence Acak
window.RG_TOOLS.push({
  id: 'sequence-acak',
  name: 'Sequence Acak',
  category: 'Angka',
  desc: 'Menghasilkan urutan angka acak dari rentang yang ditentukan',
  inputs: [
  { key: 'start', label: 'Awal', type: 'number', default: 1 },
  { key: 'end', label: 'Akhir', type: 'number', default: 10 },
  { key: 'jumlah', label: 'Jumlah Angka', type: 'number', default: 5 },
  ],
  generate: async function(v) {
  const start = Number(v.start) || 1;
  const end = Number(v.end) || 10;
  const jumlah = Math.min(Math.max(Number(v.jumlah) || 5, 1), end - start + 1);

  const numbers = [];
  const used = new Set();

  while (numbers.length < jumlah) {
  const num = window.RG.randInt(start, end);
  if (!used.has(num)) {
  used.add(num);
  numbers.push(num);
  }
  }

  return numbers.join(', ');
  },
});

// 3. Distribusi Gaussian
window.RG_TOOLS.push({
  id: 'distribusi-gaussian',
  name: 'Distribusi Gaussian',
  category: 'Angka',
  desc: 'Menghasilkan angka acak berdasarkan distribusi Gaussian (normal)',
  inputs: [
  { key: 'mean', label: 'Rata-rata (mean)', type: 'number', default: 0 },
  { key: 'stddev', label: 'Simpangan baku (stddev)', type: 'number', default: 1 },
  { key: 'min', label: 'Minimal', type: 'number', default: -5 },
  { key: 'max', label: 'Maksimal', type: 'number', default: 5 },
  { key: 'jumlah', label: 'Jumlah Angka', type: 'number', default: 5 },
  ],
  generate: async function(v) {
  const mean = Number(v.mean) || 0;
  const stddev = Math.max(Number(v.stddev) || 1, 0.1);
  const min = Number(v.min) || -5;
  const max = Number(v.max) || 5;
  const jumlah = Math.max(Number(v.jumlah) || 5, 1);

  const numbers = [];
  for (let i = 0; i < jumlah; i++) {
  let num;
  do {
  let u = 0, v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  const z = Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
  num = z * stddev + mean;
  } while (num < min || num > max);
  numbers.push(num.toFixed(4));
  }

  return numbers.join(', ');
  },
});

// 4. Pecahan Acak
window.RG_TOOLS.push({
  id: 'pecahan-acak',
  name: 'Pecahan Acak',
  category: 'Angka',
  desc: 'Menghasilkan pecahan acak dari rentang yang ditentukan',
  inputs: [
  { key: 'min', label: 'Pembilang Minimal', type: 'number', default: 1 },
  { key: 'max', label: 'Pembilang Maksimal', type: 'number', default: 10 },
  { key: 'denomMin', label: 'Penyebut Minimal', type: 'number', default: 2 },
  { key: 'denomMax', label: 'Penyebut Maksimal', type: 'number', default: 20 },
  { key: 'jumlah', label: 'Jumlah Pecahan', type: 'number', default: 5 },
  ],
  generate: async function(v) {
  const min = Math.max(Number(v.min) || 1, 1);
  const max = Math.max(Number(v.max) || 10, min);
  const denomMin = Math.max(Number(v.denomMin) || 2, 2);
  const denomMax = Math.max(Number(v.denomMax) || 20, denomMin);
  const jumlah = Math.max(Number(v.jumlah) || 5, 1);

  const fractions = [];
  for (let i = 0; i < jumlah; i++) {
  const numerator = window.RG.randInt(min, max);
  const denominator = window.RG.randInt(denomMin, denomMax);
  fractions.push(`${numerator}/${denominator}`);
  }

  return fractions.join(', ');
  },
});

// Laporan
console.log('js/tools/angka2.js: 4 tool kategori Angka telah ditambahkan.');