window.RG_TOOLS = window.RG_TOOLS || [];

// Mock JSON
window.RG_TOOLS.push({
  id: 'mock-json',
  name: 'Mock JSON',
  category: 'Mock',
  desc: 'Generate mock JSON data dengan struktur sederhana',
  inputs: [
  { key: 'depth', label: 'Kedalaman Level', type: 'number', default: 2 },
  { key: 'keys', label: 'Daftar Key (pisahkan dengan koma)', type: 'text', default: 'nama,umur,alamat' },
  { key: 'count', label: 'Jumlah Item per Level', type: 'number', default: 3 }
  ],
  generate: function(v) {
  const depth = Math.max(1, Math.min(5, v.depth || 2));
  const keys = (v.keys || 'nama,umur,alamat').split(',').map(k => k.trim).filter(Boolean);
  const keyList = keys.length ? keys : ['nama', 'umur'];
  const count = Math.max(1, Math.min(10, v.count || 3));

  function generateLevel(currentDepth) {
  if (currentDepth >= depth) {
  const obj = {};
  keyList.forEach(key => {
  const t = RG.pick(['string', 'number', 'boolean']);
  if (t === 'number') obj[key] = RG.randInt(1, 100);
  else if (t === 'boolean') obj[key] = RG.pick([true, false]);
  else obj[key] = RG.pick(['contoh', 'data', 'mock', 'nilai']);
  });
  return obj;
  }
  const arr = [];
  for (let i = 0; i < count; i++) {
  const obj = {};
  keyList.forEach(key => {
  obj[key + (currentDepth > 0 ? '_' + i : '')] = generateLevel(currentDepth + 1);
  });
  arr.push(obj);
  }
  return arr;
  }

  return JSON.stringify(generateLevel(0), null, 2);
  }
});

// Mock CSV
window.RG_TOOLS.push({
  id: 'mock-csv',
  name: 'Mock CSV',
  category: 'Mock',
  desc: 'Generate mock CSV data dengan header dan baris acak',
  inputs: [
  { key: 'headers', label: 'Header (pisahkan dengan koma)', type: 'text', default: 'Nama,Umur,Kota' },
  { key: 'rows', label: 'Jumlah Baris', type: 'number', default: 10 }
  ],
  generate: function(v) {
  const headers = (v.headers || 'Nama,Umur,Kota').split(',').map(h => h.trim).filter(Boolean);
  const headerList = headers.length ? headers : ['Nama', 'Umur', 'Kota'];
  const rowCount = Math.max(1, Math.min(100, v.rows || 10));
  const firstNames = ['Andi', 'Budi', 'Citra', 'Dewi', 'Eko', 'Fajar', 'Gita', 'Hana', 'Indra', 'Joko'];
  const lastNames = ['Santoso', 'Wijaya', 'Pratama', 'Kusuma', 'Hidayat', 'Saputra'];
  const cities = ['Jakarta', 'Surabaya', 'Bandung', 'Yogyakarta', 'Semarang', 'Medan', 'Denpasar'];

  function cell(header) {
  const h = header.toLowerCase;
  if (h.includes('umur') || h.includes('usia')) return RG.randInt(18, 80);
  if (h.includes('nama')) return RG.pick(firstNames) + ' ' + RG.pick(lastNames);
  if (h.includes('kota')) return RG.pick(cities);
  return RG.pick(['data1', 'data2', 'data3', 'mock', 'contoh']);
  }

  const rows = [];
  for (let i = 0; i < rowCount; i++) {
  rows.push(headerList.map(cell).join(','));
  }
  return [headerList.join(','), ...rows].join('\n');
  }
});

// Mock IPv4
window.RG_TOOLS.push({
  id: 'mock-ipv4',
  name: 'Mock IPv4',
  category: 'Mock',
  desc: 'Generate alamat IP versi 4 acak',
  inputs: [
  { key: 'count', label: 'Jumlah IP', type: 'number', default: 1 }
  ],
  generate: function(v) {
  const count = Math.max(1, Math.min(50, v.count || 1));
  const ips = [];
  for (let i = 0; i < count; i++) {
  ips.push([
  RG.randInt(0, 255),
  RG.randInt(0, 255),
  RG.randInt(0, 255),
  RG.randInt(0, 255)
  ].join('.'));
  }
  return ips.join('\n');
  }
});

// Mock IPv6
window.RG_TOOLS.push({
  id: 'mock-ipv6',
  name: 'Mock IPv6',
  category: 'Mock',
  desc: 'Generate alamat IP versi 6 acak',
  inputs: [
  { key: 'count', label: 'Jumlah IP', type: 'number', default: 1 }
  ],
  generate: function(v) {
  const count = Math.max(1, Math.min(50, v.count || 1));

  function hexGroup() {
  return RG.cryptoInt(0, 65535).toString(16).padStart(4, '0');
  }

  function compress(groups) {
  let bestStart = -1, bestLen = 0, curStart = -1, curLen = 0;
  for (let i = 0; i < 8; i++) {
  if (groups[i] === '0000') {
  if (curStart === -1) curStart = i;
  curLen++;
  if (curLen > bestLen) { bestLen = curLen; bestStart = curStart; }
  } else {
  curStart = -1; curLen = 0;
  }
  }
  if (bestLen < 2) return groups.join(':');
  const left = groups.slice(0, bestStart).join(':');
  const right = groups.slice(bestStart + bestLen).join(':');
  return left + '::' + right;
  }

  const ips = [];
  for (let i = 0; i < count; i++) {
  const groups = [];
  for (let j = 0; j < 8; j++) groups.push(hexGroup);
  ips.push(compress(groups));
  }
  return ips.join('\n');
  }
});
