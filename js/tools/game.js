window.RG_TOOLS = window.RG_TOOLS || [];

(function() {
  'use strict';

  function randInt(a, b) { return Math.floor(Math.random * (b - a + 1)) + a; }
  function pick(arr) { return arr[randInt(0, arr.length - 1)]; }
  function clampInt(v, fallback, lo, hi) {
  var n = parseInt(v, 10);
  if (isNaN(n)) n = fallback;
  return Math.max(lo, Math.min(hi, n));
  }
  function toList(s) {
  return String(s || '').split('\n').map(function (x) { return x.trim; }).filter(Boolean);
  }
  function ribbon(rows) {
  return rows.length === 1 ? rows[0] : rows.join('\n');
  }
  function titleCase(s) {
  return s.charAt(0).toUpperCase + s.slice(1).toLowerCase;
  }
  function sub(v, fallback) {
  return String(v === undefined || v === null ? fallback : v).toLowerCase.replace(/[^a-z0-9]/g, '');
  }
  function out(hasil) { return ribbon(hasil); }

  // Tool: Nama Indonesia
  window.RG_TOOLS.push({
  id: 'nama-indonesia',
  name: 'Nama Indonesia',
  category: 'Nama',
  desc: 'Menghasilkan nama Indonesia acak',
  inputs: [
  { key: 'jumlah', label: 'Jumlah', type: 'number', default: 1 },
  { key: 'teks', label: 'Nama depan (opsional)', type: 'text', default: '' },
  { key: 'daftar', label: 'Nama belakang kustom (satu per baris)', type: 'textarea', default: '' }
  ],
  generate: function (v) {
  var depan = ['Adi','Agus','Ahmad','Andi','Ayu','Bagus','Budi','Citra','Dedi','Dewi','Dian','Eka','Fajar','Fitri','Gita','Hadi','Indah','Intan','Joko','Kartika','Lestari','Maya','Putri','Rizky','Sari','Siti','Surya','Wahyu'];
  var belakang = ['Wijaya','Santoso','Pratama','Kusuma','Saputra','Nugroho','Hidayat','Setiawan','Wibowo','Siregar','Simanjuntak','Nasution','Ramadhan','Maharani','Wulandari','Rahayu','Hakim','Firmansyah'];
  var kustom = toList(v.daftar);
  var n = clampInt(v.jumlah, 1, 1, 50);
  var hasil = [];
  for (var i = 0; i < n; i++) {
  var d = String(v.teks || '').trim;
  d = d ? titleCase(d) : pick(depan);
  var b = kustom.length ? pick(kustom) : pick(belakang);
  hasil.push(titleCase(d + ' ' + b));
  }
  return out(hasil);
  }
  });

  // Tool: Nama Global
  window.RG_TOOLS.push({
  id: 'nama-global',
  name: 'Nama Global',
  category: 'Nama',
  desc: 'Menghasilkan nama global acak',
  inputs: [
  { key: 'jumlah', label: 'Jumlah', type: 'number', default: 1 },
  { key: 'teks', label: 'Nama depan (opsional)', type: 'text', default: '' },
  { key: 'daftar', label: 'Nama belakang kustom (satu per baris)', type: 'textarea', default: '' }
  ],
  generate: function (v) {
  var depan = ['James','Mary','John','Patricia','Robert','Jennifer','Michael','Linda','William','Elizabeth','David','Maria','Chris','Sarah','Daniel','Laura','Thomas','Anna','Kevin','Claire'];
  var belakang = ['Smith','Johnson','Williams','Brown','Jones','Garcia','Miller','Davis','Rodriguez','Martinez','Wilson','Anderson','Taylor','Moore','Jackson','White','Harris','Clark'];
  var kustom = toList(v.daftar);
  var n = clampInt(v.jumlah, 1, 1, 50);
  var hasil = [];
  for (var i = 0; i < n; i++) {
  var d = String(v.teks || '').trim;
  d = d ? titleCase(d) : pick(depan);
  var b = kustom.length ? pick(kustom) : pick(belakang);
  hasil.push(titleCase(d + ' ' + b));
  }
  return out(hasil);
  }
  });

  // Tool: Username
  window.RG_TOOLS.push({
  id: 'username',
  name: 'Username',
  category: 'Nama',
  desc: 'Menghasilkan username acak',
  inputs: [
  { key: 'jumlah', label: 'Jumlah', type: 'number', default: 1 },
  { key: 'min', label: 'Panjang minimal', type: 'number', default: 4 },
  { key: 'max', label: 'Panjang maksimal', type: 'number', default: 12 },
  { key: 'teks', label: 'Awalan (opsional)', type: 'text', default: '' }
  ],
  generate: function (v) {
  var chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  var n = clampInt(v.jumlah, 1, 1, 50);
  var min = clampInt(v.min, 4, 1, 32);
  var max = clampInt(v.max, 12, 1, 64);
  var prefix = sub(v.teks, '');
  if (prefix.length > max) prefix = prefix.substring(0, max);
  if (min < prefix.length) min = prefix.length;
  if (max < min) max = min;
  var hasil = [];
  for (var i = 0; i < n; i++) {
  var len = randInt(min, max);
  var user = prefix;
  while (user.length < len) { user += pick(chars.split('')); }
  hasil.push(user.substring(0, len));
  }
  return out(hasil);
  }
  });

  // Tool: Gamertag
  window.RG_TOOLS.push({
  id: 'gamertag',
  name: 'Gamertag',
  category: 'Nama',
  desc: 'Menghasilkan gamertag acak',
  inputs: [
  { key: 'jumlah', label: 'Jumlah', type: 'number', default: 1 },
  { key: 'min', label: 'Panjang minimal', type: 'number', default: 5 },
  { key: 'max', label: 'Panjang maksimal', type: 'number', default: 15 },
  { key: 'teks', label: 'Awalan (opsional)', type: 'text', default: '' },
  { key: 'simbol', label: 'Sertakan simbol', type: 'boolean', default: true }
  ],
  generate: function (v) {
  var chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  var symbols = '!@#$%^&*_+-';
  var n = clampInt(v.jumlah, 1, 1, 50);
  var min = clampInt(v.min, 5, 1, 32);
  var max = clampInt(v.max, 15, 1, 64);
  var useSymbols = v.simbol !== false;
  var prefix = sub(v.teks, '');
  if (prefix.length > max) prefix = prefix.substring(0, max);
  if (min < prefix.length) min = prefix.length;
  if (max < min) max = min;
  var hasil = [];
  for (var i = 0; i < n; i++) {
  var len = randInt(min, max);
  var tag = prefix;
  while (tag.length < len) {
  if (useSymbols && tag.length > 0 && pick([true, false])) {
  tag += pick(symbols.split(''));
  } else {
  tag += pick(chars.split(''));
  }
  }
  hasil.push(tag.substring(0, len));
  }
  return out(hasil);
  }
  });
});
