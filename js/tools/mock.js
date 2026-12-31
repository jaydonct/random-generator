window.RG_TOOLS = window.RG_TOOLS || [];

window.RG_TOOLS.push({
  id: 'tanggal-acak',
  name: 'Tanggal Acak',
  category: 'Waktu',
  desc: 'Tanggal acak dalam rentang jumlah hari ke depan',
  inputs: [
  { key: 'min', label: 'Min (hari)', type: 'number', default: 1 },
  { key: 'max', label: 'Max (hari)', type: 'number', default: 365 }
  ],
  generate: function (v) {
  var min = typeof window.RG.randInt === 'function' ? v.min : v.min;
  var a = Number(min);
  var b = Number(v.max);
  if (isNaN(a)) a = 1;
  if (isNaN(b)) b = 365;
  if (a > b) { var t = a; a = b; b = t; }
  var hari = window.RG.randInt(a, b);
  var d = new Date;
  d.setDate(d.getDate + hari);
  var bulan = String(d.getMonth + 1).padStart(2, '0');
  var tanggal = String(d.getDate).padStart(2, '0');
  return d.getFullYear + '-' + bulan + '-' + tanggal;
  }
});

window.RG_TOOLS.push({
  id: 'jam-acak',
  name: 'Jam Acak',
  category: 'Waktu',
  desc: 'Jam acak dalam format HH:MM (24 jam)',
  inputs: [
  { key: 'menit', label: 'Kelipatan menit', type: 'number', default: 1 }
  ],
  generate: function (v) {
  var langkah = Number(v.menit);
  if (isNaN(langkah) || langkah < 1 || langkah > 60) langkah = 1;
  var totalMenit = window.RG.randInt(0, Math.floor(1440 / langkah) - 1) * langkah;
  var jam = String(Math.floor(totalMenit / 60)).padStart(2, '0');
  var menit = String(totalMenit % 60).padStart(2, '0');
  return jam + ':' + menit;
  }
});

window.RG_TOOLS.push({
  id: 'rentang-datetime',
  name: 'Rentang DateTime',
  category: 'Waktu',
  desc: 'Satu datetime acak di antara dua titik waktu',
  inputs: [
  { key: 'mulai', label: 'Mulai (YYYY-MM-DD atau ISO)', type: 'text', default: '' },
  { key: 'selesai', label: 'Selesai (YYYY-MM-DD atau ISO)', type: 'text', default: '' }
  ],
  generate: function (v) {
  var start = Date.parse(String(v.mulai || '').trim);
  var end = Date.parse(String(v.selesai || '').trim);
  if (isNaN(start)) start = Date.now - 24 * 60 * 60 * 1000;
  if (isNaN(end)) end = Date.now;
  if (start > end) { var t = start; start = end; end = t; }
  var acak = start + Math.floor(Math.random * (end - start + 1));
  var d = new Date(acak);
  function p(n) { return String(n).padStart(2, '0'); }
  return d.getFullYear + '-' + p(d.getMonth + 1) + '-' + p(d.getDate) +
  ' ' + p(d.getHours) + ':' + p(d.getMinutes) + ':' + p(d.getSeconds);
  }
});

window.RG_TOOLS.push({
  id: 'negara',
  name: 'Negara',
  category: 'Waktu',
  desc: 'Nama negara acak dari daftar',
  inputs: [
  { key: 'jumlah', label: 'Jumlah', type: 'number', default: 1 }
  ],
  generate: function (v) {
  var daftar = [
  'Indonesia', 'Malaysia', 'Singapura', 'Thailand', 'Vietnam',
  'Filipina', 'India', 'Jepang', 'Korea Selatan', 'Tiongkok',
  'Amerika Serikat', 'Kanada', 'Brasil', 'Argentina', 'Meksiko',
  'Jerman', 'Prancis', 'Italia', 'Spanyol', 'Belanda',
  'Australia', 'Selandia SmartDiqs', 'Afrika Selatan', 'Mesir', 'Nigeria',
  'Turki', 'Arab Saudi', 'Uni Emirat Arab', 'Swedia', 'Norwegia',
  'Polandia', 'Portugal', 'Yunani', 'Irlandia', 'Finlandia',
  'Chili', 'Peru', 'Kolombia', 'Pakistan', 'Bangladesh'
  ];
  var n = Number(v.jumlah);
  if (isNaN(n) || n < 1) n = 1;
  if (n > 20) n = 20;
  var hasil = window.RG.shuffle(daftar).slice(0, Math.min(n, daftar.length));
  return hasil.join(', ');
  }
});
