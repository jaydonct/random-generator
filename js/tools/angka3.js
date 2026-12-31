window.RG_TOOLS = window.RG_TOOLS || [];

// Tool 1: Togel 2D/3D/4D
window.RG_TOOLS.push({
  id: 'togel-2d-3d-4d',
  name: 'Generator Togel',
  category: 'Angka',
  desc: 'Generate nomor togel 2D, 3D, atau 4D secara acak',
  inputs: [
  {
  key: 'digit',
  label: 'Jenis Togel',
  type: 'select',
  default: '2d',
  options: ['2d', '3d', '4d']
  },
  {
  key: 'jumlah',
  label: 'Jumlah Nomor',
  type: 'number',
  default: 1,
  min: 1,
  max: 10
  }
  ],
  generate: function(v) {
  const digit = parseInt(v.digit);
  const jumlah = parseInt(v.jumlah || 1);
  const results = [];
  
  for (let i = 0; i < jumlah; i++) {
  let nomor;
  if (digit === 2) {
  nomor = String(window.RG.randInt(0, 99)).padStart(2, '0');
  } else if (digit === 3) {
  nomor = String(window.RG.randInt(0, 999)).padStart(3, '0');
  } else {
  nomor = String(window.RG.randInt(0, 9999)).padStart(4, '0');
  }
  results.push(nomor);
  }
  
  return results.join(', ');
  }
});

// Tool 2: Lotto
window.RG_TOOLS.push({
  id: 'lotto-generator',
  name: 'Generator Lotto',
  category: 'Angka',
  desc: 'Generate kombinasi nomor lotto (6 nomor dari 1-49)',
  inputs: [
  {
  key: 'jumlah_set',
  label: 'Jumlah Set',
  type: 'number',
  default: 1,
  min: 1,
  max: 5
  }
  ],
  generate: function(v) {
  const jumlahSet = parseInt(v.jumlah_set || 1);
  const results = [];
  
  for (let i = 0; i < jumlahSet; i++) {
  const set = window.RG.sample(
  Array.from({ length: 49 }, (_, i) => i + 1),
  6
  ).sort((a, b) => a - b);
  results.push(set.join(', '));
  }
  
  return results.join(' | ');
  }
});

// Tool 3: Bingo 75
window.RG_TOOLS.push({
  id: 'bingo-75',
  name: 'Generator Bingo 75',
  category: 'Angka',
  desc: 'Generate kartu bingo 75 (5x5 grid dengan nomor 1-75)',
  inputs: [],
  generate: function(v) {
  const numbers = window.RG.shuffle(
  Array.from({ length: 75 }, (_, i) => i + 1)
  ).slice(0, 24);
  
  const card = [];
  for (let i = 0; i < 5; i++) {
  const row = numbers.slice(i * 5, (i + 1) * 5);
  card.push(row.join('\t'));
  }
  
  return card.join('\n');
  }
});

// Tool 4: Angka Keberuntungan
window.RG_TOOLS.push({
  id: 'angka-keberuntungan',
  name: 'Angka Keberuntungan',
  category: 'Angka',
  desc: 'Generate angka keberuntungan berdasarkan nama atau tanggal lahir',
  inputs: [
  {
  key: 'nama',
  label: 'Nama (opsional)',
  type: 'text',
  default: ''
  },
  {
  key: 'tanggal_lahir',
  label: 'Tanggal Lahir (DDMMYYYY)',
  type: 'text',
  default: ''
  }
  ],
  generate: function(v) {
  let seed = '';
  if (v.nama) seed += v.nama;
  if (v.tanggal_lahir) seed += v.tanggal_lahir;
  
  if (!seed) {
  return String(window.RG.randInt(1, 999));
  }
  
  // Simple hash to generate consistent number
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
  hash = (hash << 5) - hash + seed.charCodeAt(i);
  hash |= 0;
  }
  
  const luckyNumber = Math.abs(hash) % 999 + 1;
  return String(luckyNumber);
  }
});
