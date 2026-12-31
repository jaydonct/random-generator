window.RG_TOOLS = window.RG_TOOLS || [];

// Tool 1: Kata Indonesia Acak
window.RG_TOOLS.push({
  id: 'kata-indonesia-acak',
  name: 'Kata Indonesia',
  category: 'Kata',
  desc: 'Generate kata acak dalam bahasa Indonesia',
  inputs: [
  { key: 'jumlah', label: 'Jumlah Kata', type: 'number', default: 5 },
  { key: 'daftarKata', label: 'Daftar Kata (satu per baris)', type: 'textarea', default: 'apel\njeruk\nmangga\npisang\nsemangka\nrambutan\ndurian\nnanas\npepaya\nsawo' }
  ],
  generate: function(v) {
  const kataList = v.daftarKata.split('\n').filter(k => k.trim !== '');
  const hasil = [];
  for (let i = 0; i < Math.min(v.jumlah, kataList.length); i++) {
  hasil.push(RG.pick(kataList));
  }
  return hasil.join(' ');
  }
});

// Tool 2: Kata Inggris Acak
window.RG_TOOLS.push({
  id: 'kata-inggris-acak',
  name: 'Kata Inggris',
  category: 'Kata',
  desc: 'Generate random English words',
  inputs: [
  { key: 'jumlah', label: 'Jumlah Kata', type: 'number', default: 5 },
  { key: 'daftarKata', label: 'Daftar Kata (satu per baris)', type: 'textarea', default: 'apple\norange\nbanana\ngrape\nwatermelon\nmango\npineapple\npeach\npear\ncherry' }
  ],
  generate: function(v) {
  const kataList = v.daftarKata.split('\n').filter(k => k.trim !== '');
  const hasil = [];
  for (let i = 0; i < Math.min(v.jumlah, kataList.length); i++) {
  hasil.push(RG.pick(kataList));
  }
  return hasil.join(' ');
  }
});

// Tool 3: Kalimat Acak
window.RG_TOOLS.push({
  id: 'kalimat-acak',
  name: 'Kalimat Acak',
  category: 'Kata',
  desc: 'Generate kalimat acak dari kata-kata yang disediakan',
  inputs: [
  { key: 'jumlah', label: 'Jumlah Kalimat', type: 'number', default: 3 },
  { key: 'daftarKata', label: 'Daftar Kata (satu per baris)', type: 'textarea', default: 'saya\nkamu\ndia\nmereka\npergi\nke\npasar\nsekolah\nrumah\nmakan\nminum' }
  ],
  generate: function(v) {
  const kataList = v.daftarKata.split('\n').filter(k => k.trim !== '');
  const hasil = [];
  for (let i = 0; i < v.jumlah; i++) {
  const panjangKalimat = RG.randInt(3, 8);
  const kalimat = [];
  for (let j = 0; j < panjangKalimat; j++) {
  kalimat.push(RG.pick(kataList));
  }
  hasil.push(kalimat.join(' ').charAt(0).toUpperCase + kalimat.join(' ').slice(1) + '.');
  }
  return hasil.join(' ');
  }
});

// Tool 4: Lorem Ipsum
window.RG_TOOLS.push({
  id: 'lorem-ipsum',
  name: 'Lorem Ipsum',
  category: 'Kata',
  desc: 'Generate teks Lorem Ipsum acak',
  inputs: [
  { key: 'paragraf', label: 'Jumlah Paragraf', type: 'number', default: 3 },
  { key: 'kalimatPerParagraf', label: 'Jumlah Kalimat per Paragraf', type: 'number', default: 5 }
  ],
  generate: function(v) {
  const kataLorem = ['lorem', 'ipsum', 'dolor', 'sit', 'amet', 'consectetur', 'adipiscing', 'elit', 'sed', 'do', 'eiusmod', 'tempor', 'incididunt', 'ut', 'labore', 'et', 'dolore', 'magna', 'aliqua', 'enim', 'ad', 'minim', 'veniam', 'quis', 'nostrud', 'exercitation', 'ullamco', 'laboris', 'nisi', 'ut', 'aliquip', 'ex', 'ea', 'commodo', 'consequat'];
  
  const hasil = [];
  for (let p = 0; p < v.paragraf; p++) {
  const kalimatList = [];
  for (let k = 0; k < v.kalimatPerParagraf; k++) {
  const panjangKalimat = RG.randInt(5, 15);
  const kalimat = [];
  for (let i = 0; i < panjangKalimat; i++) {
  kalimat.push(RG.pick(kataLorem));
  }
  kalimatList.push(kalimat.join(' ').charAt(0).toUpperCase + kalimat.join(' ').slice(1) + '.');
  }
  hasil.push(kalimatList.join(' '));
  }
  return hasil.join('\n\n');
  }
});