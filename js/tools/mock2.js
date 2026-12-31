window.RG_TOOLS = window.RG_TOOLS || [];

window.RG_TOOLS.push({
  id: 'kota-indonesia-acak',
  name: 'Kota Indonesia Acak',
  category: 'Waktu',
  desc: 'Pilih satu nama kota besar di Indonesia secara acak',
  inputs: [],
  generate: function (v) {
  var kota = [
  'Jakarta', 'Surabaya', 'Bandung', 'Medan', 'Yogyakarta',
  'Semarang', 'Makassar', 'Palembang', 'Denpasar', 'Pontianak',
  'Balikpapan', 'Samarinda', 'Manado', 'Jambi', 'Pekanbaru',
  'Bengkulu', 'Padang', 'Malang', 'Sidoarjo', 'Bogor'
  ];
  return window.RG.pick(kota);
  }
});

window.RG_TOOLS.push({
  id: 'koordinat-indonesia-acak',
  name: 'Koordinat Indonesia Acak',
  category: 'Waktu',
  desc: 'Hasilkan koordinat latitude dan longitude acak di wilayah Indonesia',
  inputs: [],
  generate: function (v) {
  var lat = (-11 + window.RG.randInt(0, 17000000) / 1000000).toFixed(6);
  var lng = (95 + window.RG.randInt(0, 46000000) / 1000000).toFixed(6);
  return lat + ', ' + lng;
  }
});

window.RG_TOOLS.push({
  id: 'arah-mata-angin-acak',
  name: 'Arah Mata Angin Acak',
  category: 'Waktu',
  desc: 'Pilih satu arah mata angin utama atau antaranya secara acak',
  inputs: [],
  generate: function (v) {
  var arah = [
  'Utara', 'Timur Laut', 'Timur', 'Tenggara',
  'Selatan', 'Barat Daya', 'Barat', 'Barat Laut'
  ];
  return window.RG.pick(arah);
  }
});

window.RG_TOOLS.push({
  id: 'diskon-harga-acak',
  name: 'Diskon/Harga Acak',
  category: 'Waktu',
  desc: 'Hasilkan persentase diskon atau nominal harga acak dalam rentang tertentu',
  inputs: [
  { key: 'min', label: 'Nilai Minimum', type: 'number', default: 1 },
  { key: 'max', label: 'Nilai Maksimum', type: 'number', default: 100 },
  { key: 'jenis', label: 'Jenis (diskon/harga/acak)', type: 'text', default: 'acak' }
  ],
  generate: function (v) {
  var min = Math.ceil(Number(v && v.min));
  var max = Math.floor(Number(v && v.max));
  if (!isFinite(min) || min < 0) min = 1;
  if (!isFinite(max) || max < min) max = min;
  var jenis = String((v && v.jenis) || 'acak').toLowerCase();
  var nilai = window.RG.randInt(min, max);
  var mode = jenis === 'diskon' ? true : jenis === 'harga' ? false : window.RG.pick([true, false]);
  if (mode) {
  return nilai + '% diskon';
  }
  return 'Rp ' + nilai.toLocaleString('id-ID');
  }
});
