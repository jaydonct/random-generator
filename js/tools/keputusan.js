/**
 * RG_TOOLS: Keputusan
 * Kategori: Keputusan
 * Bahasa: Indonesia
 * Vanilla JS tanpa dependency
 */

window.RG_TOOLS = window.RG_TOOLS || [];

// Tool: Pilih dari Daftar
window.RG_TOOLS.push({
  id: 'pilih-dari-daftar',
  name: 'Pilih dari Daftar',
  category: 'Keputusan',
  desc: 'Pilih satu item secara acak dari daftar yang diberikan.',
  inputs: [
  {
  key: 'daftar',
  label: 'Daftar (satu per baris)',
  type: 'textarea',
  default: 'Item 1\nItem 2\nItem 3'
  }
  ],
  generate: async function(v) {
  const daftar = v.daftar.split('\n').filter(item => item.trim !== '');
  if (daftar.length === 0) return 'Daftar kosong.';
  return window.RG.pick(daftar);
  }
});

// Tool: Shuffle Daftar
window.RG_TOOLS.push({
  id: 'shuffle-daftar',
  name: 'Shuffle Daftar',
  category: 'Keputusan',
  desc: 'Acak urutan item dalam daftar.',
  inputs: [
  {
  key: 'daftar',
  label: 'Daftar (satu per baris)',
  type: 'textarea',
  default: 'Item 1\nItem 2\nItem 3'
  }
  ],
  generate: async function(v) {
  const daftar = v.daftar.split('\n').filter(item => item.trim !== '');
  return window.RG.shuffle(daftar).join('\n');
  }
});

// Tool: Bagi Tim
window.RG_TOOLS.push({
  id: 'bagi-tim',
  name: 'Bagi Tim',
  category: 'Keputusan',
  desc: 'Bagi daftar item menjadi beberapa tim dengan jumlah anggota yang seimbang.',
  inputs: [
  {
  key: 'daftar',
  label: 'Daftar (satu per baris)',
  type: 'textarea',
  default: 'Anggota 1\nAnggota 2\nAnggota 3\nAnggota 4\nAnggota 5\nAnggota 6'
  },
  {
  key: 'jumlah_tim',
  label: 'Jumlah Tim',
  type: 'number',
  default: 2
  }
  ],
  generate: async function(v) {
  const daftar = v.daftar.split('\n').filter(item => item.trim !== '');
  const jumlahTim = Math.min(Math.max(1, parseInt(v.jumlah_tim) || 2), daftar.length);
  
  const tim = [];
  for (let i = 0; i < jumlahTim; i++) {
  tim.push([]);
  }

  for (let i = 0; i < daftar.length; i++) {
  tim[i % jumlahTim].push(daftar[i]);
  }

  return tim.map((t, i) => `Tim ${i + 1}:\n${t.join('\n')}`).join('\n\n');
  }
});

// Tool: Bagi Kelompok
window.RG_TOOLS.push({
  id: 'bagi-kelompok',
  name: 'Bagi Kelompok',
  category: 'Keputusan',
  desc: 'Bagi daftar item menjadi kelompok-kelompok dengan jumlah anggota yang sama.',
  inputs: [
  {
  key: 'daftar',
  label: 'Daftar (satu per baris)',
  type: 'textarea',
  default: 'Item 1\nItem 2\nItem 3\nItem 4\nItem 5\nItem 6'
  },
  {
  key: 'jumlah_kelompok',
  label: 'Jumlah Kelompok',
  type: 'number',
  default: 2
  },
  {
  key: 'anggota_per_kelompok',
  label: 'Anggota per Kelompok',
  type: 'number',
  default: 3
  }
  ],
  generate: async function(v) {
  const daftar = v.daftar.split('\n').filter(item => item.trim !== '');
  let jumlahKelompok = Math.min(Math.max(1, parseInt(v.jumlah_kelompok) || 2), daftar.length);
  let anggotaPerKelompok = Math.min(Math.max(1, parseInt(v.anggota_per_kelompok) || 3), daftar.length);

  // Sesuaikan jumlah kelompok jika tidak memungkinkan
  const totalAnggota = jumlahKelompok * anggotaPerKelompok;
  if (totalAnggota > daftar.length) {
  jumlahKelompok = Math.ceil(daftar.length / anggotaPerKelompok);
  }

  const kelompok = [];
  for (let i = 0; i < jumlahKelompok; i++) {
  kelompok.push([]);
  }

  for (let i = 0; i < daftar.length; i++) {
  kelompok[Math.floor(i / anggotaPerKelompok)].push(daftar[i]);
  }

  return kelompok.map((k, i) => `Kelompok ${i + 1}:\n${k.join('\n')}`).join('\n\n');
  }
});

// Helper RG (tersedia di lingkungan)
// window.RG = {
//  randInt: (min, max) => Math.floor(Math.random * (max - min + 1)) + min,
//  pick: (arr) => arr[window.RG.randInt(0, arr.length - 1)],
//  shuffle: (arr) => {
//  const a = [...arr];
//  for (let i = a.length - 1; i > 0; i--) {
//  const j = window.RG.randInt(0, i);
//  [a[i], a[j]] = [a[j], a[i]];
//  }
//  return a;
//  },
//  cryptoInt: (min, max) => window.RG.randInt(min, max),
//  sample: (arr, n) => window.RG.shuffle(arr).slice(0, n)
// };