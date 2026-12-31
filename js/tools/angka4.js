/**
 * RG Tools: Kategori Keputusan
 * Tools: Dadu RPG, Koin, Ya/Tidak, Magic 8-Ball
 * Self-contained di dalam generate (tidak bergantung pada implementasi RG).
 */

window.RG_TOOLS = window.RG_TOOLS || [];

(function () {
  // Helper lokal (tidak bocor ke global) - hanya dipakai di dalam generate
  function randInt(min, max) {
  if (min > max) [min, max] = [max, min];
  const lo = Math.ceil(min);
  const hi = Math.floor(max);
  if (window.crypto && window.crypto.getRandomValues) {
  const buf = new Uint32Array(1);
  const limit = Math.floor(0xFFFFFFFF / (hi - lo + 1)) * (hi - lo + 1);
  let x;
  do {
  window.crypto.getRandomValues(buf);
  x = buf[0];
  } while (x >= limit);
  return lo + (x % (hi - lo + 1));
  }
  return lo + Math.floor(Math.random() * (hi - lo + 1));
  }

  function pick(arr) {
  if (!Array.isArray(arr) || arr.length === 0) return '';
  const idx = randInt(0, arr.length - 1);
  return arr[idx];
  }

  // Tool: Dadu RPG
  window.RG_TOOLS.push({
  id: 'dadu-rpg',
  name: 'Dadu RPG',
  category: 'Keputusan',
  desc: 'Gulung dadu dengan notasi RPG (contoh: 2d6+3, d4, d100-5)',
  inputs: [
  { key: 'notasi', label: 'Notasi Dadu', type: 'text', default: '1d20' }
  ],
  generate: function (v) {
  var notasi = String((v && v.notasi) || '1d20').replace(/\s+/g, '').toLowerCase();
  var match = notasi.match(/^(\d*)d(\d+)(?:([+-])(\d+))?$/);
  if (!match) return 'Notasi tidak valid. Contoh: 1d20, 2d6+3, d4, d100-5';

  var jumlah = parseInt(match[1] || '1', 10);
  var sisi = parseInt(match[2], 10);
  var mod = match[3] ? (match[3] === '-' ? -1 : 1) * parseInt(match[4] || '0', 10) : 0;

  if (jumlah < 1 || jumlah > 1000) return 'Jumlah dadu harus antara 1 dan 1000.';
  if (sisi < 2 || sisi > 100000) return 'Sisi dadu harus antara 2 dan 100000.';

  var rolls = [];
  var total = 0;
  for (var i = 0; i < jumlah; i++) {
  var roll = randInt(1, sisi);
  rolls.push(roll);
  total += roll;
  }
  var hasil = total + mod;

  var modStr = mod > 0 ? ' + ' + mod : mod < 0 ? ' - ' + Math.abs(mod) : '';
  if (jumlah === 1 && mod === 0) {
  return 'd' + sisi + ' = ' + rolls[0];
  }
  return jumlah + 'd' + sisi + (mod ? (mod > 0 ? '+' + mod : mod) : '') +
  ' = [' + rolls.join(', ') + ']' + modStr + ' = ' + hasil;
  }
  });

  // Tool: Koin
  window.RG_TOOLS.push({
  id: 'koin',
  name: 'Koin',
  category: 'Keputusan',
  desc: 'Lempar koin untuk mendapatkan Kepala atau Ekor',
  inputs: [],
  generate: function () {
  return randInt(1, 2) === 1 ? 'Kepala' : 'Ekor';
  }
  });

  // Tool: Ya/Tidak
  window.RG_TOOLS.push({
  id: 'ya-tidak',
  name: 'Ya/Tidak',
  category: 'Keputusan',
  desc: 'Jawaban sederhana Ya atau Tidak',
  inputs: [
  { key: 'pertanyaan', label: 'Pertanyaan (opsional)', type: 'text', default: '' }
  ],
  generate: function (v) {
  var jawaban = randInt(1, 2) === 1 ? 'Ya' : 'Tidak';
  var tanya = String((v && v.pertanyaan) || '').trim();
  return tanya ? tanya + ' -> ' + jawaban : jawaban;
  }
  });

  // Tool: Magic 8-Ball
  window.RG_TOOLS.push({
  id: 'magic-8ball',
  name: 'Magic 8-Ball',
  category: 'Keputusan',
  desc: 'Tanyakan pertanyaan dan dapatkan jawaban misterius bola 8',
  inputs: [
  { key: 'pertanyaan', label: 'Pertanyaan', type: 'text', default: '' }
  ],
  generate: function (v) {
  var jawaban = [
  'Tentu saja!',
  'Tidak diragukan lagi!',
  'Ya, pasti!',
  'Tanda-tandanya menunjuk ke ya',
  'Bisa jadi',
  'Kemungkinan besar ya',
  'Kabur, coba lagi',
  'Tanyakan lagi nanti',
  'Jangan terlalu yakin',
  'Tidak terlihat baik',
  'Sangat diragukan',
  'Tidak',
  'Jangan mengharapkan',
  'Jawabannya tidak',
  'Sangat tidak mungkin',
  'Tidak ada keraguan: tidak'
  ];
  var hasil = pick(jawaban);
  var tanya = String((v && v.pertanyaan) || '').trim();
  return tanya ? 'Pertanyaan: "' + tanya + '" -> ' + hasil : hasil;
  }
  });
})(window);
