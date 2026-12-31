window.RG_TOOLS = window.RG_TOOLS || [];

// Tool 1: Emoji Acak
window.RG_TOOLS.push({
  id: 'emoji-acak',
  name: 'Emoji Acak',
  category: 'Kata',
  desc: 'Pilih emoji secara acak dari daftar populer',
  inputs: [
  { key: 'jumlah', label: 'Jumlah Emoji', type: 'number', default: 1 }
  ],
  generate: function(v) {
  const daftarEmoji = ['😀', '😂', '😍', '😎', '👍', '❤️', '🔥', '🌟', '🎉', '😢', '😠', '🤔', '👀', '🌈', '🍀', '🎮', '🎵', '📚', '✨', '💯'];
  const jumlah = Math.min(Math.max(v.jumlah || 1, 1), 10);
  return Array.from({ length: jumlah }, () => window.RG.pick(daftarEmoji)).join(' ');
  }
});

// Tool 2: Kaomoji Acak
window.RG_TOOLS.push({
  id: 'kaomoji-acak',
  name: 'Kaomoji Acak',
  category: 'Kata',
  desc: 'Pilih kaomoji (emoticon Jepang) secara acak',
  inputs: [
  { key: 'jumlah', label: 'Jumlah Kaomoji', type: 'number', default: 1 }
  ],
  generate: function(v) {
  const daftarKaomoji = [
  '(≧▽≦)', 'ヽ(•̀ω•́ )ゝ✧', '(ﾉ◕ヮ◕)ﾉ*:･ﾟ✧', '✧･ﾟ: *✧･ﾟ:* (ﾉ◕ヮ◕)ﾉ*:･ﾟ✧',
  '(ﾉ◕ヮ◕)ﾉ*:･ﾟ✧', '･ﾟ･(･∀･)･ﾟ･', '(ﾉ◕✿◕)ﾉ', '✧(≖ ͜ʖ≖)✧', '（ﾉ･ω･）ﾉ', '┌(▀Ĺ̯▀)┐',
  '(ﾉ◕ヮ◕)ﾉ*:･ﾟ✧', '｡ﾟ(ﾟ´ω`ﾟ)ﾟ｡', '(ﾉ´ヮ`)ﾉ*: ･ﾟ', '✧･ﾟ: *✧･ﾟ:* (ﾉ◕ヮ◕)ﾉ', '（ﾉ´∀`）ﾉ～ ✧'
  ];
  const jumlah = Math.min(Math.max(v.jumlah || 1, 1), 5);
  return Array.from({ length: jumlah }, () => window.RG.pick(daftarKaomoji)).join(' ');
  }
});

// Tool 3: Genre Musik Acak
window.RG_TOOLS.push({
  id: 'genre-musik-acak',
  name: 'Genre Musik Acak',
  category: 'Kata',
  desc: 'Pilih genre musik secara acak',
  inputs: [
  { key: 'jumlah', label: 'Jumlah Genre', type: 'number', default: 1 }
  ],
  generate: function(v) {
  const daftarGenre = [
  'Pop', 'Rock', 'Jazz', 'Hip-Hop', 'Electronic', 'Classical', 'R&B', 'Reggae',
  'Country', 'Blues', 'Metal', 'Punk', 'Folk', 'Indie', 'K-Pop', 'J-Pop',
  'Dangdut', 'Salsa', 'Tango', 'Flamenco'
  ];
  const jumlah = Math.min(Math.max(v.jumlah || 1, 1), 10);
  return Array.from({ length: jumlah }, () => window.RG.pick(daftarGenre)).join(', ');
  }
});

// Tool 4: Menu Makanan Acak
window.RG_TOOLS.push({
  id: 'menu-makanan-acak',
  name: 'Menu Makanan Acak',
  category: 'Kata',
  desc: 'Pilih menu makanan secara acak',
  inputs: [
  { key: 'jumlah', label: 'Jumlah Menu', type: 'number', default: 1 },
  { key: 'tipe', label: 'Tipe Menu', type: 'text', default: 'semua', desc: 'semua/makanan/minuman/cemilan' }
  ],
  generate: function(v) {
  const makanan = ['Nasi Goreng', 'Soto Betawi', 'Rendang', 'Sate Ayam', 'Gado-Gado', 'Pecel Lele', 'Bakso', 'Mie Ayam', 'Bubur Ayam', 'Nasi Uduk'];
  const minuman = ['Es Teh', 'Es Jeruk', 'Kopi', 'Jus Mangga', 'Teh Manis', 'Soda', 'Air Putih', 'Jus Apel', 'Kopi Susu', 'Es Kelapa Muda'];
  const cemilan = ['Pisang Goreng', 'Tempe Goreng', 'Kue Cubit', 'Donat', 'Bika Ambon', 'Klepon', 'Pempek', 'Martabak Manis', 'Serabi', 'Lumpia'];
  
  let daftarMenu = [...makanan, ...minuman, ...cemilan];
  if (v.tipe === 'makanan') daftarMenu = makanan;
  else if (v.tipe === 'minuman') daftarMenu = minuman;
  else if (v.tipe === 'cemilan') daftarMenu = cemilan;
  
  const jumlah = Math.min(Math.max(v.jumlah || 1, 1), 10);
  return Array.from({ length: jumlah }, () => window.RG.pick(daftarMenu)).join(', ');
  }
});
