window.RG_TOOLS = window.RG_TOOLS || [];

// ULID Generator
window.RG_TOOLS.push({
  id: 'ulid-generator',
  name: 'ULID',
  category: 'Dev',
  desc: 'Generate ULID (Universally Unique Lexicographically Sortable Identifier)',
  inputs: [
  { key: 'prefix', label: 'Prefix (Opsional)', type: 'text', default: '' }
  ],
  generate: function(v) {
  const chars = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
  let t = Date.now;
  let timePart = '';
  for (let i = 0; i < 10; i++) {
  timePart = chars[t % 32] + timePart;
  t = Math.floor(t / 32);
  }
  let randomPart = '';
  for (let i = 0; i < 16; i++) {
  randomPart += chars[window.RG.cryptoInt(0, chars.length)];
  }
  const ulid = timePart + randomPart;
  return v.prefix ? v.prefix + '_' + ulid : ulid;
  }
});

// NanoID-style Generator
window.RG_TOOLS.push({
  id: 'nanoid-generator',
  name: 'NanoID',
  category: 'Dev',
  desc: 'Generate NanoID-style random string',
  inputs: [
  { key: 'length', label: 'Panjang', type: 'number', default: 21, min: 1, max: 100 }
  ],
  generate: function(v) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < (v.length || 21); i++) {
  result += chars[window.RG.cryptoInt(0, chars.length)];
  }
  return result;
  }
});

// API Key Format Generator
window.RG_TOOLS.push({
  id: 'api-key-generator',
  name: 'API Key',
  category: 'Dev',
  desc: 'Generate API key dengan format acak',
  inputs: [
  { key: 'prefix', label: 'Prefix', type: 'text', default: 'sk' },
  { key: 'length', label: 'Panjang Total', type: 'number', default: 32, min: 8, max: 128 }
  ],
  generate: function(v) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const prefix = v.prefix || 'sk';
  const remainingLength = Math.max(8, (v.length || 32) - prefix.length);
  let result = prefix + '_';
  for (let i = 0; i < remainingLength; i++) {
  result += chars[window.RG.cryptoInt(0, chars.length)];
  }
  return result;
  }
});

// JWT Secret Generator
window.RG_TOOLS.push({
  id: 'jwt-secret-generator',
  name: 'JWT Secret',
  category: 'Dev',
  desc: 'Generate JWT secret key yang aman',
  inputs: [
  { key: 'length', label: 'Panjang', type: 'number', default: 64, min: 32, max: 256 }
  ],
  generate: function(v) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~';
  let result = '';
  for (let i = 0; i < (v.length || 64); i++) {
  result += chars[window.RG.cryptoInt(0, chars.length)];
  }
  return result;
  }
});
