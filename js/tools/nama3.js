// RG_TOOLS: Kata tools for random generation
// window.RG helper available: randInt, pick, shuffle, cryptoInt, sample

window.RG_TOOLS = window.RG_TOOLS || [];

// 1) Pantun Acak (4 baris, pola a-b-a-b)
window.RG_TOOLS.push({
  id: 'pantun-acak',
  name: 'Pantun',
  category: 'Kata',
  desc: 'Pantun acak 4 baris dengan pola a-b-a-b',
  inputs: [
  { key: 'jumlah', label: 'Jumlah baris', type: 'number', default: 4, min: 4, max: 16 }
  ],
  generate: async function(v) {
  const { jumlah } = v;
  const sukuKataAwal = ['Di', 'Ke', 'Dari', 'Pada', 'Para', 'Para', 'Setiap', 'Tiap', 'Hendak', 'Ingin', 'Mau', 'Akan', 'Jika', 'Bila', 'Ketika', 'Saat'];
  const sukuKataAkhir = ['hari', 'malam', 'pagi', 'petang', 'senja', 'waktu', 'saat', 'ketika', 'tempat', 'ruang', 'dunia', 'alam', 'bumi', 'langit', 'laut', 'gunung'];
  const isiBaris = [
  'Banyak bunga di taman indah',
  'Burung terbang di awan biru',
  'Anak kecil bermain di halaman',
  'Orang tua duduk di teras rumah',
  'Sungguh senang hati ini',
  'Melihat bintang di malam hari',
  'Bunyi angin sepoi-sepoi',
  'Membawa ketenangan di hati',
  'Padi menguning di sawah luas',
  'Petani bekerja dengan gembira',
  'Banyak rezeki datang bertubi',
  'Dari Tuhan Yang Maha Esa',
  'Hari ini cerah sekali',
  'Cuaca sangat menyenangkan',
  'Semua orang merasa senang',
  'Berkumpul di hari yang cerah'
  ];

  let pantun = '';
  for (let i = 0; i < Math.min(jumlah, 16); i++) {
  const barisPertama = window.RG.pick(sukuKataAwal) + ' ' + window.RG.pick(sukuKataAkhir);
  const barisKedua = isiBaris[i % isiBaris.length];
  const barisKetiga = window.RG.pick(sukuKataAwal) + ' ' + window.RG.pick(sukuKataAkhir);
  const barisKeempat = isiBaris[(i + 1) % isiBaris.length];

  if (i > 0) pantun += '\n';
  pantun += barisPertama + '\n' + barisKedua;
  if (i % 2 === 1) {
  pantun += '\n' + barisKetiga + '\n' + barisKeempat;
  }
  }
  return pantun.trim;
  }
});

// 2) Passphrase Kuat (kata acak dari daftar, panjang variatif)
window.RG_TOOLS.push({
  id: 'passphrase-kuat',
  name: 'Passphrase',
  category: 'Kata',
  desc: 'Frasa sandi kuat dari kata acak',
  inputs: [
  { key: 'jumlahKata', label: 'Jumlah kata', type: 'number', default: 4, min: 2, max: 12 },
  { key: 'pemisah', label: 'Pemisah', type: 'text', default: '-' }
  ],
  generate: async function(v) {
  const { jumlahKata, pemisah } = v;
  const kataDaftar = [
  'merah', 'hijau', 'biru', 'kuning', 'ungu', 'hitam', 'putih', 'emas', 'perak', 'coklat',
  'besi', 'kayu', 'batu', 'tanah', 'api', 'air', 'angin', 'bumi', 'langit', 'laut',
  'bintang', 'matahari', 'bulan', 'awan', 'hujan', 'salju', 'kering', 'basah', 'panas', 'dingin',
  'besar', 'kecil', 'tinggi', 'rendah', 'panjang', 'pendek', 'cepat', 'lambat', 'kuat', 'lemah',
  'senang', 'sedih', 'marah', 'takut', 'berani', 'malu', 'bangga', 'cinta', 'sayang', 'rindu',
  'pulang', 'pergi', 'datang', 'tinggal', 'berjalan', 'lari', 'melompat', 'terbang', 'naik', 'turun',
  'makan', 'minum', 'tidur', 'bangun', 'kerja', 'istirahat', 'belajar', 'mengajar', 'menulis', 'membaca'
  ];

  const kataTerpilih = [];
  for (let i = 0; i < jumlahKata; i++) {
  kataTerpilih.push(window.RG.pick(kataDaftar));
  }
  return kataTerpilih.join(pemisah);
  }
});

// 3) Gibberish Acak (kata tidak berarti, kombinasi huruf)
window.RG_TOOLS.push({
  id: 'gibberish-acak',
  name: 'Gibberish',
  category: 'Kata',
  desc: 'Kata tidak berarti acak',
  inputs: [
  { key: 'panjang', label: 'Panjang', type: 'number', default: 8, min: 3, max: 20 },
  { key: 'jumlah', label: 'Jumlah', type: 'number', default: 1, min: 1, max: 20 }
  ],
  generate: async function(v) {
  const { panjang, jumlah } = v;
  const huruf = 'abcdefghijklmnopqrstuvwxyz';
  let hasil = '';

  for (let j = 0; j < jumlah; j++) {
  if (j > 0) hasil += ' ';
  for (let i = 0; i < panjang; i++) {
  hasil += huruf[window.RG.randInt(0, huruf.length - 1)];
  }
  }
  return hasil;
  }
});

// 4) Acak Huruf / Anagram (acak huruf dari teks masukan)
window.RG_TOOLS.push({
  id: 'acak-huruf',
  name: 'Anagram',
  category: 'Kata',
  desc: 'Acak huruf dari teks masukan',
  inputs: [
  { key: 'teks', label: 'Teks', type: 'text', default: 'contoh teks' }
  ],
  generate: async function(v) {
  const { teks } = v;
  if (!teks || teks.length === 0) return '';

  const huruf = teks.split('');
  const hurufAcak = window.RG.shuffle(huruf);
  return hurufAcak.join('');
  }
});