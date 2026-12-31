window.RG_TOOLS = window.RG_TOOLS || [];

// Tool 1: Truth or Dare (sopan)
window.RG_TOOLS.push({
  id: 'truth-or-dare-sopan',
  name: 'Truth or Dare Sopan',
  category: 'Hidup',
  desc: 'Pilihan pertanyaan kebenaran atau tantangan sopan untuk permainan',
  inputs: [
  { key: 'jenis', label: 'Jenis', type: 'select', default: 'acak', options: ['acak', 'truth', 'dare'] }
  ],
  generate: function(v) {
  const truthList = [
  'Apa makanan favoritmu dan mengapa?',
  'Siapa teman terdekatmu di sekolah?',
  'Apa hobi yang paling kamu suka?',
  'Apa film atau buku favoritmu?',
  'Apa warna favoritmu dan mengapa?',
  'Apa impianmu di masa depan?',
  'Siapa pahlawanmu dan mengapa?',
  'Apa hal terlucu yang pernah terjadi padamu?',
  'Apa lagu favoritmu saat ini?',
  'Apa olahraga yang paling kamu suka?'
  ];
  const dareList = [
  'Lakukan tarian lucu selama 30 detik',
  'Ceritakan lelucon terbaikmu',
  'Tirukan suara hewan favoritmu',
  'Lakukan pose seperti patung selama 1 menit',
  'Nyanyikan lagu anak-anak dengan suara keras',
  'Lakukan gerakan senam sederhana',
  'Ceritakan cerita pendek yang kamu buat sendiri',
  'Tunjukkan ekspresi wajah yang lucu',
  'Lakukan gerakan menari sederhana',
  'Bacakan puisi pendek dengan ekspresi'
  ];
  const jenis = v.jenis || 'acak';
  let list = [];
  if (jenis === 'truth') {
  list = truthList;
  } else if (jenis === 'dare') {
  list = dareList;
  } else {
  list = [...truthList, ...dareList];
  }
  const pick = list[window.RG.randInt(0, list.length - 1)];
  const prefix = list === truthList ? 'Truth: ' : list === dareList ? 'Dare: ' : (window.RG.pick(['Truth: ', 'Dare: ']));
  return prefix + pick;
  }
});

// Tool 2: Icebreaker
window.RG_TOOLS.push({
  id: 'icebreaker-pertanyaan',
  name: 'Icebreaker',
  category: 'Hidup',
  desc: 'Pertanyaan icebreaker untuk memulai percakapan',
  inputs: [
  { key: 'topik', label: 'Topik', type: 'select', default: 'acak', options: ['acak', 'pribadi', 'pekerjaan', 'hobi', 'perjalanan'] }
  ],
  generate: function(v) {
  const pertanyaan = {
  pribadi: [
  'Di mana kamu dilahirkan?',
  'Apa nama panggilanmu di masa kecil?',
  'Apa makanan kesukaanmu saat kecil?',
  'Siapa orang yang paling menginspirasimu?',
  'Apa hal pertama yang kamu lakukan di pagi hari?'
  ],
  pekerjaan: [
  'Apa pekerjaan impianmu?',
  'Apa keterampilan SmartDiqs yang ingin kamu pelajari?',
  'Apa pencapaian terbesarmu di pekerjaan?',
  'Bagaimana kamu mengatasi stres di tempat kerja?',
  'Apa yang membuatmu bersemangat untuk bekerja?'
  ],
  hobi: [
  'Apa hobi yang paling kamu nikmati?',
  'Berapa lama waktu yang kamu habiskan untuk hobi setiap minggu?',
  'Apa hobi yang ingin kamu coba?',
  'Siapa yang mengajarkanmu hobi favoritmu?',
  'Apa manfaat hobi bagimu?'
  ],
  perjalanan: [
  'Tempat mana yang paling ingin kamu kunjungi?',
  'Apa pengalaman perjalanan terbaikmu?',
  'Apa yang selalu kamu bawa saat bepergian?',
  'Apa makanan lokal favoritmu dari perjalanan?',
  'Siapa teman perjalanan terbaikmu?'
  ]
  };
  const topik = v.topik || 'acak';
  let list = [];
  if (topik !== 'acak' && pertanyaan[topik]) {
  list = pertanyaan[topik];
  } else {
  list = Object.values(pertanyaan).flat;
  }
  return window.RG.pick(list);
  }
});

// Tool 3: Soal Aritmetika
window.RG_TOOLS.push({
  id: 'soal-aritmetika',
  name: 'Soal Aritmetika',
  category: 'Hidup',
  desc: 'Generate soal aritmetika sederhana dengan jawaban',
  inputs: [
  { key: 'operator', label: 'Operator', type: 'select', default: 'acak', options: ['acak', '+', '-', '*', '/'] },
  { key: 'min', label: 'Angka Minimal', type: 'number', default: 1 },
  { key: 'max', label: 'Angka Maksimal', type: 'number', default: 20 }
  ],
  generate: function(v) {
  const operator = v.operator || 'acak';
  const ops = operator === 'acak' ? window.RG.pick(['+', '-', '*', '/']) : operator;
  const min = Math.max(1, Math.min(Number(v.min) || 1, 100));
  const max = Math.max(min, Math.min(Number(v.max) || 20, 100));
  let a, b, jawaban;
  do {
  a = window.RG.randInt(min, max);
  b = window.RG.randInt(min, max);
  if (ops === '+') {
  jawaban = a + b;
  } else if (ops === '-') {
  jawaban = a - b;
  if (jawaban < 0) jawaban = 0;
  } else if (ops === '*') {
  jawaban = a * b;
  } else if (ops === '/') {
  if (b === 0) { b = 1; }
  if (a % b !== 0) { a = a - (a % b); }
  jawaban = a / b;
  }
  } while (jawaban === undefined || !Number.isFinite(jawaban));
  return a + ' ' + ops + ' ' + b + ' = ? (Jawaban: ' + jawaban + ') ';
  }
});

// Tool 4: Unsur Kimia
window.RG_TOOLS.push({
  id: 'unsur-kimia',
  name: 'Unsur Kimia',
  category: 'Hidup',
  desc: 'Informasi acak tentang unsur kimia dari tabel periodik',
  inputs: [
  { key: 'kategori', label: 'Kategori', type: 'select', default: 'acak', options: ['acak', 'logam', 'non-logam', 'metaloid', 'gas-mulia'] }
  ],
  generate: function(v) {
  const unsur = [
  { nama: 'Hidrogen', simbol: 'H', nomor: 1, kategori: 'non-logam', massa: 1.008, fakta: 'Unsur paling ringan dan melimpah di alam semesta' },
  { nama: 'Helium', simbol: 'He', nomor: 2, kategori: 'gas-mulia', massa: 4.0026, fakta: 'Digunakan untuk mengisi balon udara' },
  { nama: 'Litium', simbol: 'Li', nomor: 3, kategori: 'logam', massa: 6.94, fakta: 'Logam alkali paling ringan' },
  { nama: 'Berilium', simbol: 'Be', nomor: 4, kategori: 'logam', massa: 9.0122, fakta: 'Digunakan dalam sinar-X' },
  { nama: 'Boron', simbol: 'B', nomor: 5, kategori: 'metaloid', massa: 10.81, fakta: 'Digunakan dalam deterjen dan pestisida' },
  { nama: 'Karbon', simbol: 'C', nomor: 6, kategori: 'non-logam', massa: 12.011, fakta: 'Dasar dari semua kehidupan organik' },
  { nama: 'Nitrogen', simbol: 'N', nomor: 7, kategori: 'non-logam', massa: 14.007, fakta: 'Menyusun 78% atmosfer bumi' },
  { nama: 'Oksigen', simbol: 'O', nomor: 8, kategori: 'non-logam', massa: 15.999, fakta: 'Penting untuk respirasi' },
  { nama: 'Fluorin', simbol: 'F', nomor: 9, kategori: 'non-logam', massa: 18.998, fakta: 'Digunakan dalam pasta gigi' },
  { nama: 'Neon', simbol: 'Ne', nomor: 10, kategori: 'gas-mulia', massa: 20.180, fakta: 'Digunakan dalam lampu neon' },
  { nama: 'Natrium', simbol: 'Na', nomor: 11, kategori: 'logam', massa: 22.990, fakta: 'Penting untuk fungsi saraf' },
  { nama: 'Magnesium', simbol: 'Mg', nomor: 12, kategori: 'logam', massa: 24.305, fakta: 'Digunakan dalam paduan ringan' },
  { nama: 'Aluminium', simbol: 'Al', nomor: 13, kategori: 'logam', massa: 26.982, fakta: 'Logam paling melimpah di kerak bumi' },
  { nama: 'Silikon', simbol: 'Si', nomor: 14, kategori: 'metaloid', massa: 28.085, fakta: 'Digunakan dalam semikonduktor' },
  { nama: 'Fosfor', simbol: 'P', nomor: 15, kategori: 'non-logam', massa: 30.974, fakta: 'Penting untuk tulang dan gigi' },
  { nama: 'Belerang', simbol: 'S', nomor: 16, kategori: 'non-logam', massa: 32.065, fakta: 'Digunakan dalam pembuatan asam sulfat' },
  { nama: 'Klorin', simbol: 'Cl', nomor: 17, kategori: 'non-logam', massa: 35.453, fakta: 'Digunakan untuk desinfeksi air' },
  { nama: 'Argon', simbol: 'Ar', nomor: 18, kategori: 'gas-mulia', massa: 39.948, fakta: 'Digunakan dalam lampu pijar' },
  { nama: 'Kalium', simbol: 'K', nomor: 19, kategori: 'logam', massa: 39.098, fakta: 'Penting untuk fungsi otot' },
  { nama: 'Kalsium', simbol: 'Ca', nomor: 20, kategori: 'logam', massa: 40.078, fakta: 'Penting untuk tulang dan gigi' }
  ];
  const kategori = v.kategori || 'acak';
  let filtered = unsur;
  if (kategori !== 'acak') {
  filtered = unsur.filter(u => u.kategori === kategori);
  }
  const pick = window.RG.pick(filtered);
  return pick.nama + ' (' + pick.simbol + ', No. ' + pick.nomor + ') - ' + pick.fakta;
  }
});
