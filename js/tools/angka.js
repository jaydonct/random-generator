/**
 * RG Tools: Kategori Angka
 * 4 tool: integer range, desimal acak, persen acak, bilangan prima acak.
 * Self-contained di dalam generate (tidak bergantung pada implementasi RG).
 */

window.RG_TOOLS = window.RG_TOOLS || [];

// Helper lokal (tidak bocor ke global) - hanya dipakai di dalam generate
function _angkaCryptoInt(maxExclusive) {
  if (maxExclusive <= 0) return 0;
  if (window.crypto && window.crypto.getRandomValues) {
  const buf = new Uint32Array(1);
  const limit = Math.floor(0xFFFFFFFF / maxExclusive) * maxExclusive;
  let x;
  do {
  window.crypto.getRandomValues(buf);
  x = buf[0];
  } while (x >= limit);
  return x % maxExclusive;
  }
  return Math.floor(Math.random * maxExclusive);
}

function _angkaRandInt(min, max) {
  if (min > max) [min, max] = [max, min];
  const lo = Math.ceil(min);
  const hi = Math.floor(max);
  return lo + _angkaCryptoInt(hi - lo + 1);
}

function _angkaIsPrime(n) {
  if (!Number.isFinite(n) || n < 2) return false;
  if (n === 2 || n === 3) return true;
  if (n % 2 === 0 || n % 3 === 0) return false;
  for (let i = 5; i * i <= n; i += 6) {
  if (n % i === 0 || n % (i + 2) === 0) return false;
  }
  return true;
}

// Tool 1: Integer Range
window.RG_TOOLS.push({
  id: 'angka-integer-range',
  name: 'Integer Range',
  category: 'Angka',
  desc: 'Hasilkan satu bilangan bulat acak dalam rentang min sampai max (inklusif)',
  inputs: [
  { key: 'min', label: 'Min', type: 'number', default: 1 },
  { key: 'max', label: 'Max', type: 'number', default: 100 }
  ],
  generate: function (v) {
  let min = Number(v.min);
  let max = Number(v.max);
  if (!Number.isFinite(min)) min = 1;
  if (!Number.isFinite(max)) max = 100;
  min = Math.ceil(min);
  max = Math.floor(max);
  if (min > max) [min, max] = [max, min];
  return String(_angkaRandInt(min, max));
  }
});

// Tool 2: Desimal Acak
window.RG_TOOLS.push({
  id: 'angka-desimal-acak',
  name: 'Desimal Acak',
  category: 'Angka',
  desc: 'Hasilkan bilangan desimal acak antara min dan max dengan jumlah digit desimal tertentu',
  inputs: [
  { key: 'min', label: 'Min', type: 'number', default: 0 },
  { key: 'max', label: 'Max', type: 'number', default: 1 },
  { key: 'presisi', label: 'Digit di belakang koma', type: 'number', default: 2 }
  ],
  generate: function (v) {
  let min = Number(v.min);
  let max = Number(v.max);
  if (!Number.isFinite(min)) min = 0;
  if (!Number.isFinite(max)) max = 1;
  if (min > max) [min, max] = [max, min];
  let presisi = Math.floor(Number(v.presisi));
  if (!Number.isFinite(presisi)) presisi = 2;
  presisi = Math.max(0, Math.min(12, presisi));
  const faktor = Math.pow(10, presisi);
  // Skala ke integer supaya distribusi merata dan presisi pasti
  const lo = Math.round(min * faktor);
  const hi = Math.round(max * faktor);
  // Hindari overflow Number saat rentang sangat besar
  let hasil;
  if (hi - lo > 1e15) {
  hasil = min + Math.random * (max - min);
  return hasil.toFixed(presisi);
  }
  const nilai = _angkaRandInt(lo, hi) / faktor;
  return nilai.toFixed(presisi);
  }
});

// Tool 3: Persen Acak
window.RG_TOOLS.push({
  id: 'angka-persen-acak',
  name: 'Persen Acak',
  category: 'Angka',
  desc: 'Hasilkan persentase acak antara 0% sampai 100% dengan presisi tertentu',
  inputs: [
  { key: 'min', label: 'Min (%)', type: 'number', default: 0 },
  { key: 'max', label: 'Max (%)', type: 'number', default: 100 },
  { key: 'presisi', label: 'Digit di belakang koma', type: 'number', default: 1 }
  ],
  generate: function (v) {
  let min = Number(v.min);
  let max = Number(v.max);
  if (!Number.isFinite(min)) min = 0;
  if (!Number.isFinite(max)) max = 100;
  min = Math.max(0, Math.min(100, min));
  max = Math.max(0, Math.min(100, max));
  if (min > max) [min, max] = [max, min];
  let presisi = Math.floor(Number(v.presisi));
  if (!Number.isFinite(presisi)) presisi = 1;
  presisi = Math.max(0, Math.min(6, presisi));
  const faktor = Math.pow(10, presisi);
  const lo = Math.round(min * faktor);
  const hi = Math.round(max * faktor);
  const nilai = _angkaRandInt(lo, hi) / faktor;
  return nilai.toFixed(presisi) + '%';
  }
});

// Tool 4: Bilangan Prima Acak
window.RG_TOOLS.push({
  id: 'angka-prima-acak',
  name: 'Bilangan Prima Acak',
  category: 'Angka',
  desc: 'Pilih satu bilangan prima acak dari rentang min sampai max',
  inputs: [
  { key: 'min', label: 'Min', type: 'number', default: 2 },
  { key: 'max', label: 'Max', type: 'number', default: 100 }
  ],
  generate: async function (v) {
  let min = Number(v.min);
  let max = Number(v.max);
  if (!Number.isFinite(min)) min = 2;
  if (!Number.isFinite(max)) max = 100;
  min = Math.ceil(min);
  max = Math.floor(max);
  if (min > max) [min, max] = [max, min];
  min = Math.max(2, min);

  // Batasi rentang agar aman untuk sieve
  const BATAS = 1000000;
  if (max > BATAS) {
  // Cari kandidat acak dan uji primalitas
  const span = max - min + 1;
  for (let coba = 0; coba < 5000; coba++) {
  const n = _angkaRandInt(min, max);
  if (_angkaIsPrime(n)) return String(n);
  }
  return 'Tidak ditemukan bilangan prima dalam rentang ini';
  }

  if (min > max) return 'Tidak ada bilangan prima dalam rentang ini';

  // Sieve of Eratosthenes pada [min, max]
  const ukuran = max - min + 1;
  const sieve = new Uint8Array(ukuran).fill(1);
  if (min === 1) sieve[0] = 0;
  const akar = Math.floor(Math.sqrt(max));
  const primesKecil = [];
  {
  const kecil = new Uint8Array(akar + 1).fill(1);
  for (let p = 2; p <= akar; p++) {
  if (kecil[p]) {
  primesKecil.push(p);
  if (p * p <= akar) {
  for (let m = p * p; m <= akar; m += p) kecil[m] = 0;
  }
  }
  }
  }
  for (const p of primesKecil) {
  const mulai = Math.max(p * p, Math.ceil(min / p) * p);
  for (let m = mulai; m <= max; m += p) sieve[m - min] = 0;
  }

  const prima = [];
  for (let i = 0; i < ukuran; i++) if (sieve[i]) prima.push(min + i);

  if (prima.length === 0) return 'Tidak ada bilangan prima dalam rentang ini';
  return String(prima[_angkaRandInt(0, prima.length - 1)]);
  }
});
