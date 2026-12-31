window.RG_TOOLS = window.RG_TOOLS || [];

// 1. String Acak dengan Charset Custom
window.RG_TOOLS.push({
  id: 'string-acak-charset',
  name: 'String Acak Charset',
  category: 'Dev',
  desc: 'Generate string acak dengan charset yang ditentukan',
  inputs: [
  { key: 'panjang', label: 'Panjang String', type: 'number', default: 16 },
  { key: 'charset', label: 'Charset', type: 'text', default: 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789' }
  ],
  generate: function(v) {
  const panjang = parseInt(v.panjang) || 16;
  const charset = v.charset || 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < panjang; i++) {
  result += charset[RG.randInt(0, charset.length - 1)];
  }
  return result;
  }
});

// 2. Slug Generator
window.RG_TOOLS.push({
  id: 'slug-generator',
  name: 'Slug Generator',
  category: 'Dev',
  desc: 'Generate slug dari teks yang diberikan',
  inputs: [
  { key: 'teks', label: 'Teks', type: 'text', default: '' }
  ],
  generate: function(v) {
  const teks = v.teks || '';
  return teks
  .toLowerCase
  .trim
  .replace(/[^\w\s-]/g, '')
  .replace(/[\s_-]+/g, '-')
  .replace(/^-+|-+$/g, '');
  }
});

// 3. Token URL
window.RG_TOOLS.push({
  id: 'token-url',
  name: 'Token URL',
  category: 'Dev',
  desc: 'Generate token URL-safe dengan panjang yang ditentukan',
  inputs: [
  { key: 'panjang', label: 'Panjang Token', type: 'number', default: 32 }
  ],
  generate: function(v) {
  const panjang = parseInt(v.panjang) || 32;
  const charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~';
  let result = '';
  for (let i = 0; i < panjang; i++) {
  result += charset[RG.cryptoInt(0, charset.length - 1)];
  }
  return result;
  }
});

// 4. Semver Generator
window.RG_TOOLS.push({
  id: 'semver-generator',
  name: 'Semver Generator',
  category: 'Dev',
  desc: 'Generate versi semver acak',
  inputs: [
  { key: 'major', label: 'Major (0-9)', type: 'number', default: 1 },
  { key: 'minor', label: 'Minor (0-9)', type: 'number', default: 0 },
  { key: 'patch', label: 'Patch (0-9)', type: 'number', default: 0 },
  { key: 'prerelease', label: 'Prerelease (opsional)', type: 'text', default: '' }
  ],
  generate: function(v) {
  const major = Math.min(parseInt(v.major) || 1, 9);
  const minor = Math.min(parseInt(v.minor) || 0, 9);
  const patch = Math.min(parseInt(v.patch) || 0, 9);
  const prerelease = v.prerelease ? '-' + v.prerelease : '';
  return `${major}.${minor}.${patch}${prerelease}`;
  }
});
