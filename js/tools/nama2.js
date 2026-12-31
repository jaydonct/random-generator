// ama2.js - Kata / teks: prompt cerita, kutipan, fakta, lelucon
const KATA_AMA2 = {
  genre: ['fantasi', 'sci-fi', 'misteri', 'horor', 'romansa', 'petualangan', 'dystopia', 'komedi', 'sejarah', 'slice of life', 'thriller', 'magis realistis'],
  tokoh: ['detektif tua', 'penjaga perpustakaan', 'tukang reparasi jam', 'navigator kapal', 'kurir paket', 'siswa SmartDiqs', 'pilot drone', 'penjual buku', 'pengetik naskah', 'gempaami peta', 'penjaga mercusuar', 'teknisi radio', 'pencari jejak', 'penjual kopi', 'penyanyi jalanan', 'perawat malam'],
  latar: ['stasiun kereta sepi', 'kota yang miring 12 derajat', 'kafe buka 24 jam', 'perahu di tengah kabut', 'perpustakaan bawah tanah', 'desa di tepi danau beku', 'menara jam', 'pasar malam yang berhenti waktu', 'pulau tanpa sinyal', 'lorong hotel tua', 'observatorium', 'museum yang tutup permanen'],
  konflik: ['kehilangan memori', 'surat yang salah alamat', 'suara aneh setiap tengah malam', 'kunci tanpa pintu', 'peta menuju tempat yang tidak ada', 'janji yang tidak bisa ditepati', 'buku yang menulis ulang dirinya', 'sinyal darurat palsu', 'ramalan yang jadi kenyataan', 'barang titipan yang harus diantarkan'],
  twist: ['semua cerita ini adalah mimpi yang sama', 'petunjuk terakhir ada di depan cermin', 'si penolong adalah pelakunya', 'waktu di tempat itu berjalan mundur', 'seluruh kota berada di dalam simulasi', 'yang dicari ternyata sudah ada dari awal', 'surat itu ditulis oleh dirinya di masa depan', 'objeknya hanya bisa dipakai sekali', 'tidak ada orang lain, hanya dirinya', 'akhirnya justru adalah awal cerita'],
  kalimat: ['jangan pernah percaya pada peta yang kamu buat sendiri', 'semua pintu bisa dibuka, asal tahu harganya', 'yang hilang tidak selalu hilang, kadang hanya pindah tempat', 'kita semua hanya tamu di cerita orang lain', 'tidak ada yang lebih berbahaya daripada orang yang sudah selesai membaca akhir cerita', 'kenangan adalah tempat persembunyian yang paling aman', 'terang bukan berarti ada harapan, tapi setidaknya kita bisa melihat', 'setiap langkah maju selalu dibayar oleh langkah mundur orang lain', 'keberanian itu memilih hidup walau tahu akhirnya', 'ada hal yang lebih sepi daripada tidak ada orang, yaitu tidak ada yang peduli'],
  fakta: ['Madu hampir tidak pernah basi; ditemukan madu berusia ribuan tahun yang masih layak makan.', 'Venus berputar terbalik dibandingkan sebagian besar planet lain di tata surya.', 'Ada lebih banyak pohon di Bumi daripada bintang di Bima Sakti.', 'Pisang secara teknis adalah buah beri, sedangkan stroberi bukan.', 'Sidik jari manusia unik, bahkan pada kembar identik.', 'Satu sendok teh neuron di otak kita mengandung miliaran sinapsis.', 'Gurita memiliki tiga jantung dan darah berwarna biru.', 'Menara Eiffel bisa lebih tinggi beberapa sentimeter saat cuaca panas.', 'Bulan menjauh dari Bumi sekitar 3,8 cm per tahun.', 'Es batu mengapung karena air lebih ringan dalam bentuk padat daripada cair.', 'Ubur-ubur sudah ada di Bumi lebih lama daripada pohon.', 'Suara petir bisa terdengar sampai 30 km jauhnya.'],
  lelucon: ['Kenapa programmer suka kopi? Karena tanpa Java, hidup terasa kosong.', 'Aku beli buku tentang cara berhenti menunda. Belum kubaca sampai sekarang.', 'Kenapa komputer selalu dingin? Karena sering membuka jendela.', 'Dokter: "Anda harus kurang minum kopi." Aku: "Baik, saya ganti ke teh." Dokter: "Itu masih kafein." Aku: "Berarti saya harus kurang teh."', 'Pacarku bilang aku terlalu banyak bercanda. Aku jawab: "Justru itu cara aku serius."', 'Kenapa matematika susah? Karena masalahnya tidak pernah selesai dibahas.', 'Aku bukan malas, aku sedang menghemat energi untuk hal yang lebih penting: tidur.', 'Ketemu orang yang ngaku bisa membaca pikiran. Aku bilang dalam hati "bohong". Dia langsung pergi.', 'Rencanaku hari ini: bangun pagi. Sayangnya rencana itu sudah gagal kemarin.', 'Kenapa kucing selalu mendarat berdiri? Karena dia tidak mau jatuh hati.', 'Aku mencoba jadi tenang, tapi antrean lampu merah membuatku sadar kesabaran itu mitos.']
};

window.RG_TOOLS.push({
  id: 'story-prompt-generator',
  name: 'Prompt Cerita Acak',
  category: 'Kata',
  desc: 'Membuat ide dasar cerita: genre, tokoh, latar, konflik, dan twist acak.',
  inputs: [
  { key: 'jumlah', label: 'Jumlah ide (1-5)', type: 'number', default: 1 },
  { key: 'genre', label: 'Genre (kosong = acak)', type: 'text', default: '' }
  ],
 generate: function (v) {
 const n = Math.max(1, Math.min(5, Math.floor(v.jumlah) || 1));
  const g = String(v.genre || '').trim.toLowerCase();
 const out = [];
 for (let i = 0; i < n; i++) {
  const genre = g || KATA_AMA2.genre[Math.floor(Math.random() * KATA_AMA2.genre.length)];
  const tokoh = KATA_AMA2.tokoh[Math.floor(Math.random() * KATA_AMA2.tokoh.length)];
  const latar = KATA_AMA2.latar[Math.floor(Math.random() * KATA_AMA2.latar.length)];
  const konflik = KATA_AMA2.konflik[Math.floor(Math.random() * KATA_AMA2.konflik.length)];
  const twist = KATA_AMA2.twist[Math.floor(Math.random() * KATA_AMA2.twist.length)];
 out.push(`${i + 1}. [${genre}] Seorang ${tokoh} berada di ${latar}. Masalah utama: ${konflik}. Twist: ${twist}.`);
 }
  return out.join('\n\n');
  }
});

window.RG_TOOLS.push({
  id: 'quote-generator',
  name: 'Kutipan Bijak',
  category: 'Kata',
  desc: 'Menampilkan satu atau beberapa kutipan inspiratif acak.',
  inputs: [
  { key: 'jumlah', label: 'Jumlah kutipan (1-5)', type: 'number', default: 1 }
  ],
  generate: function (v) {
  const n = Math.max(1, Math.min(5, Math.floor(v.jumlah) || 1));
  const picked = RG.sample(KATA_AMA2.kalimat, Math.min(n, KATA_AMA2.kalimat.length));
  return picked.map(function (q, i) {
  return (picked.length > 1 ? (i + 1) + '. ' : '') + '"' + q + '"';
  }).join('\n');
  }
});

window.RG_TOOLS.push({
  id: 'fakta-acak',
  name: 'Fakta Acak',
  category: 'Kata',
  desc: 'Menampilkan fakta menarik acak untuk hiburan atau bahan tulisan.',
  inputs: [
  { key: 'jumlah', label: 'Jumlah fakta (1-5)', type: 'number', default: 3 }
  ],
  generate: function (v) {
  const n = Math.max(1, Math.min(5, Math.floor(v.jumlah) || 3));
  const picked = RG.sample(KATA_AMA2.fakta, Math.min(n, KATA_AMA2.fakta.length));
  return picked.map(function (f, i) {
  return '• ' + f;
  }).join('\n');
  }
});

window.RG_TOOLS.push({
  id: 'joke-generator',
  name: 'Lelucon Acak',
  category: 'Kata',
  desc: 'Menampilkan lelucon atau candaan ringan secara acak.',
  inputs: [
  { key: 'jumlah', label: 'Jumlah lelucon (1-3)', type: 'number', default: 1 }
  ],
  generate: function (v) {
  const n = Math.max(1, Math.min(3, Math.floor(v.jumlah) || 1));
  const picked = RG.sample(KATA_AMA2.lelucon, n);
  return picked.map(function (j, i) {
  return (picked.length > 1 ? (i + 1) + '. ' : '') + j;
  }).join('\n');
  }
});
