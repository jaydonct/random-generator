// Kontrak: window.RG_TOOLS=window.RG_TOOLS||[]; window.RG_TOOLS.push({id:'keputusan4-kebab-unik',name:'Nama',category:'Game',desc:'singkat',inputs:[...],generate:function(v){return 'hasil string';}});

window.RG_TOOLS = window.RG_TOOLS || [];

// Data kategori Game
const GAME_DATA = {
  loot_items: [
  "Pedang Legendaris", "Perisai Emas", "Ramuan Penyembuh", "Kunci Rahasia", "Koin Emas",
  "Kutang Adamantium", "Tombak Petir", "Cincin Invisibilitas", "Potion of Giant Strength", "Dragon Scale"
  ],
  superpowers: [
  "Teleportasi", "Manipulasi Api", "Kekuatan Super", "Invisibilitas", "Telekinetik",
  "Kontrol Cuaca", "Penyembuhan Cepat", "Prediksi Masa Depan", "Bicara dengan Hewan", "Lari Super Cepat"
  ],
  plot_twists: [
  "Karakter utama ternyata adalah anak dari musuh bebuyutan",
  "Ternyata semua yang terjadi hanyalah mimpi buruk",
  "Salah satu karakter ternyata sudah mati sejak awal",
  "Ada penyusup di antara kelompok protagonis",
  "Kota tempat cerita berlangsung sebenarnya adalah penjara raksasa",
  "Tokoh antagonis adalah saudara kembar protagonis yang hilang",
  "Kekuatan utama protagonis sebenarnya adalah kutukan",
  "Semua ingatan karakter utama adalah palsu",
  "Ternyata ada dunia paralel yang terhubung dengan cerita",
  "Kematian karakter utama hanyalah awal dari petualangan SmartDiqs"
  ],
  would_you_rathers: [
  "Mampu terbang tapi hanya bisa berjalan di atas air",
  "Memiliki kekuatan super tapi tidak bisa menggunakannya di depan umum",
  "Hidup di masa lalu tapi tidak bisa kembali ke masa kini",
  "Bisa berbicara dengan hewan tapi hewan tersebut hanya menjawab dengan kata-kata kasar",
  "Memiliki harta melimpah tapi semua barang elektronik di rumahmu rusak",
  "Jadi terkenal tapi tidak bisa meninggalkan rumah",
  "Bisa memakan apa saja tapi semuanya terasa seperti kertas koran",
  "Memiliki kemampuan untuk menghilang tapi hanya bisa muncul di tempat yang gelap",
  "Bisa berbicara semua bahasa tapi hanya bisa menulis dengan tangan kiri",
  "Hidup abadi tapi setiap hari harus makan makanan yang sama"
  ]
};

// Tool 1: Loot Item Acak
window.RG_TOOLS.push({
  id: 'loot-item-acak',
  name: 'Loot Item Acak',
  category: 'Game',
  desc: 'Menghasilkan item jarahan acak dari daftar',
  inputs: [
  { key: 'jumlah', label: 'Jumlah', type: 'number', default: 1 }
  ],
  generate: function({ jumlah }) {
  const daftar = GAME_DATA.loot_items;
  const hasil = [];
  for (let i = 0; i < Math.min(jumlah, daftar.length); i++) {
  hasil.push(window.RG.pick(daftar));
  }
  return hasil.join(', ');
  }
});

// Tool 2: Superpower Acak
window.RG_TOOLS.push({
  id: 'superpower-acak',
  name: 'Superpower Acak',
  category: 'Game',
  desc: 'Menghasilkan superpower acak dari daftar',
  inputs: [
  { key: 'jumlah', label: 'Jumlah', type: 'number', default: 1 }
  ],
  generate: function({ jumlah }) {
  const daftar = GAME_DATA.superpowers;
  const hasil = [];
  for (let i = 0; i < Math.min(jumlah, daftar.length); i++) {
  hasil.push(window.RG.pick(daftar));
  }
  return hasil.join(', ');
  }
});

// Tool 3: Plot Twist Acak
window.RG_TOOLS.push({
  id: 'plot-twist-acak',
  name: 'Plot Twist Acak',
  category: 'Game',
  desc: 'Menghasilkan plot twist acak untuk cerita game',
  inputs: [
  { key: 'jumlah', label: 'Jumlah', type: 'number', default: 1 }
  ],
  generate: function({ jumlah }) {
  const daftar = GAME_DATA.plot_twists;
  const hasil = [];
  for (let i = 0; i < Math.min(jumlah, daftar.length); i++) {
  hasil.push(window.RG.pick(daftar));
  }
  return hasil.join('\n\n');
  }
});

// Tool 4: Would You Rather
window.RG_TOOLS.push({
  id: 'would-you-rather-acak',
  name: 'Would You Rather',
  category: 'Game',
  desc: 'Menghasilkan pertanyaan would you rather acak',
  inputs: [
  { key: 'jumlah', label: 'Jumlah', type: 'number', default: 1 }
  ],
  generate: function({ jumlah }) {
  const daftar = GAME_DATA.would_you_rathers;
  const hasil = [];
  for (let i = 0; i < Math.min(jumlah, daftar.length); i++) {
  hasil.push(window.RG.pick(daftar));
  }
  return hasil.join('\n\n');
  }
});