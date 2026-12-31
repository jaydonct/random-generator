// Random Generator Tools - Mock Kategori
// Kontrak: window.RG_TOOLS
// window.RG_TOOLS.push({id, name, category, desc, inputs, generate})
// Helper: window.RG {randInt, pick, shuffle, cryptoInt, sample}

window.RG_TOOLS = window.RG_TOOLS || [];

// 1. Mock MAC Address
window.RG_TOOLS.push({
  id: 'mock-mac-address',
  name: 'MAC Address',
  category: 'Mock',
  desc: 'Menghasilkan alamat MAC address acak (format: 00:1A:2B:3C:4D:5E)',
  inputs: [],
  generate: function () {
  const hex = (val) => val.toString(16).padStart(2, '0').toUpperCase();
  const parts = [];
  for (let i = 0; i < 6; i++) {
  parts.push(hex(window.RG.randInt(0, 255)));
  }
  return parts.join(':');
  }
});

// 2. Mock Port
window.RG_TOOLS.push({
  id: 'mock-port',
  name: 'Port',
  category: 'Mock',
  desc: 'Menghasilkan nomor port acak (1-65535)',
  inputs: [],
  generate: function () {
  return window.RG.randInt(1, 65535);
  }
});

// 3. Mock User Agent
window.RG_TOOLS.push({
  id: 'mock-user-agent',
  name: 'User Agent',
  category: 'Mock',
  desc: 'Menghasilkan user agent string acak untuk browser umum',
  inputs: [],
  generate: function () {
  const browsers = [
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/{versi} Safari/537.36',
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/{versi} Safari/537.36',
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:{versi}.0) Gecko/20100101 Firefox/{versi}',
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.1.1 Safari/605.1.15',
  'Mozilla/5.0 (iPhone; CPU iPhone OS 14_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.0 Mobile/15E148 Safari/604.1'
  ];
  const versi = window.RG.randInt(90, 120);
  const bro = browsers[window.RG.randInt(0, browsers.length - 1)];
  return bro.replace(/\{versi\}/g, versi);
  }
});

// 4. Mock SKU
window.RG_TOOLS.push({
  id: 'mock-sku',
  name: 'SKU',
  category: 'Mock',
  desc: 'Menghasilkan kode SKU acak (format: PROD-{3 huruf}-{4 angka})',
  inputs: [],
  generate: function () {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const huruf = Array.from({ length: 3 }, () => chars[window.RG.randInt(0, chars.length - 1)]).join('');
  const angka = Array.from({ length: 4 }, () => window.RG.randInt(0, 9)).join('');
  return 'PROD-' + huruf + '-' + angka;
  }
});
