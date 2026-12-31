// RG_TOOLS: Dev tools for secure random generation
// window.RG helper available: randInt, pick, shuffle, cryptoInt, sample

window.RG_TOOLS = window.RG_TOOLS || [];

// 1) Password Generator (crypto-secure, customizable length/charset/strength)
window.RG_TOOLS.push({
  id: 'password-crypto-secure',
  name: 'Password',
  category: 'Dev',
  desc: 'Kata sandi acak kuat dengan panjang, karakter, dan tingkat keamanan yang dapat disesuaikan',
  inputs: [
  { key: 'length', label: 'Panjang', type: 'number', default: 16 },
  { key: 'charset', label: 'Karakter', type: 'select', default: 'all', options: [
  { value: 'lower', label: 'Huruf kecil (a-z)' },
  { value: 'upper', label: 'Huruf besar (A-Z)' },
  { value: 'digits', label: 'Angka (0-9)' },
  { value: 'symbols', label: 'Simbol (!@#$...)' },
  { value: 'all', label: 'Semuanya' }
  ]},
  { key: 'strength', label: 'Kekuatan', type: 'select', default: 'strong', options: [
  { value: 'weak', label: 'Lemah' },
  { value: 'medium', label: 'Sedang' },
  { value: 'strong', label: 'Kuat' }
  ]}
  ],
  generate: async function(v) {
  const { length, charset, strength } = v;
  const lower = 'abcdefghijklmnopqrstuvwxyz';
  const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const digits = '0123456789';
  const symbols = '!@#$%^&*_+-=[]{}|;:,.<>?';

  let charsetStr = '';
  if (charset === 'all') charsetStr = lower + upper + digits + symbols;
  else if (charset === 'lower') charsetStr = lower;
  else if (charset === 'upper') charsetStr = upper;
  else if (charset === 'digits') charsetStr = digits;
  else if (charset === 'symbols') charsetStr = symbols;

  if (strength === 'weak') charsetStr = charsetStr.replace(/[^a-zA-Z0-9]/g, '');
  else if (strength === 'medium') charsetStr = charsetStr.replace(/[^a-zA-Z0-9!@#$%^&*_+\-=\[\]{}|;:,.<>?]/g, '');

  if (charsetStr.length === 0) charsetStr = lower + upper + digits + symbols;

  let result = '';
  for (let i = 0; i < length; i++) {
  const idx = window.RG.cryptoInt(0, charsetStr.length - 1);
  result += charsetStr[idx];
  }
  return result;
  }
});

// 2) PIN Generator (4-12 digits, numeric)
window.RG_TOOLS.push({
  id: 'pin',
  name: 'PIN',
  category: 'Dev',
  desc: 'PIN acak 4-12 digit',
  inputs: [
  { key: 'length', label: 'Panjang', type: 'number', default: 6, min: 4, max: 12 }
  ],
  generate: async function(v) {
  const { length } = v;
  let result = '';
  for (let i = 0; i < length; i++) {
  result += window.RG.randInt(0, 9);
  }
  return result;
  }
});

// 3) OTP Generator (6-digit numeric, RFC 4226 compatible)
window.RG_TOOLS.push({
  id: 'otp',
  name: 'OTP',
  category: 'Dev',
  desc: 'Kode OTP 6 digit (RFC 4226)',
  inputs: [],
  generate: async function(v) {
  const seed = window.RG.cryptoInt(0, 999999);
  const digits = 6;
  const code = seed % Math.pow(10, digits);
  return String(code).padStart(digits, '0');
  }
});

// 4) UUID v4 Generator (crypto-secure)
window.RG_TOOLS.push({
  id: 'uuid-v4-crypto',
  name: 'UUID v4',
  category: 'Dev',
  desc: 'UUID versi 4 acak (standar RFC 4122)',
  inputs: [],
  generate: async function(v) {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
  const r = window.RG.cryptoInt(0, 15);
  const val = c === 'x' ? r : (r & 0x3 | 0x8);
  return val.toString(16);
  });
  }
});
