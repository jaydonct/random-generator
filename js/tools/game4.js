// Kontrak: window.RG_TOOLS=window.RG_TOOLS||[]; window.RG_TOOLS.push({id:'kebab-unik',name:'Nama',category:'Kata',desc:'singkat',inputs:[...],generate:function(v){return 'hasil string';}});

window.RG_TOOLS = window.RG_TOOLS || [];

// Data kategori
const KATEGORI_DATA = {
  pekerjaan: [
  "Dokter", "Guru", "Insinyur", "Arsitek", "Pengacara",
  "Akuntan", "Programmer", "Desainer", "Petani", "Nelayan"
  ],
  hobi: [
  "Membaca", "Memasak", "Berenang", "Berkebun", "Melukis",
  "Menulis", "Bermain musik", "Fotografi", "Traveling", "Olahraga"
  ],
  hewan: [
  "Kucing", "Anjing", "Burung", "Ikan", "Kelinci",
  "Harimau", "Gajah", "Panda", "Kura-kura", "Kodok"
  ],
  genre_film: [
  "Aksi", "Komedi", "Horor", "Romansa", "Sci-Fi",
  "Animasi", "Dokumenter", "Thriller", "Petualangan", "Fantasi"
  ]
};

// Tool 1: Pekerjaan Acak
window.RG_TOOLS.push({
  id: 'pekerjaan-acak',
  name: 'Pekerjaan Acak',
  category: 'Kata',
  desc: 'Menghasilkan pekerjaan acak dari daftar',
  inputs: [
  { key: 'jumlah', label: 'Jumlah', type: 'number', default: 1 }
  ],
  generate: function({ jumlah }) {
  const daftar = KATEGORI_DATA.pekerjaan;
  const hasil = [];
  for (let i = 0; i < Math.min(jumlah, daftar.length); i++) {
  hasil.push(window.RG.pick(daftar));
  }
  return hasil.join(', ');
  }
});

// Tool 2: Hobi Pilihan
window.RG_TOOLS.push({
  id: 'hobi-pilihan',
  name: 'Hobi Pilihan',
  category: 'Kata',
  desc: 'Menghasilkan hobi acak dari daftar',
  inputs: [
  { key: 'jumlah', label: 'Jumlah', type: 'number', default: 1 }
  ],
  generate: function({ jumlah }) {
  const daftar = KATEGORI_DATA.hobi;
  const hasil = [];
  for (let i = 0; i < Math.min(jumlah, daftar.length); i++) {
  hasil.push(window.RG.pick(daftar));
  }
  return hasil.join(', ');
  }
});

// Tool 3: Hewan Langka
window.RG_TOOLS.push({
  id: 'hewan-langka',
  name: 'Hewan Langka',
  category: 'Kata',
  desc: 'Menghasilkan hewan acak dari daftar',
  inputs: [
  { key: 'jumlah', label: 'Jumlah', type: 'number', default: 1 }
  ],
  generate: function({ jumlah }) {
  const daftar = KATEGORI_DATA.hewan;
  const hasil = [];
  for (let i = 0; i < Math.min(jumlah, daftar.length); i++) {
  hasil.push(window.RG.pick(daftar));
  }
  return hasil.join(', ');
  }
});

// Tool 4: Genre Film Seru
window.RG_TOOLS.push({
  id: 'genre-film-seru',
  name: 'Genre Film Seru',
  category: 'Kata',
  desc: 'Menghasilkan genre film acak dari daftar',
  inputs: [
  { key: 'jumlah', label: 'Jumlah', type: 'number', default: 1 }
  ],
  generate: function({ jumlah }) {
  const daftar = KATEGORI_DATA.genre_film;
  const hasil = [];
  for (let i = 0; i < Math.min(jumlah, daftar.length); i++) {
  hasil.push(window.RG.pick(daftar));
  }
  return hasil.join(', ');
  }
});

// Laporan: File js/tools/game4.js dibuat dengan 4 tool.