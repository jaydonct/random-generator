// RG_TOOLS: Kategori Dev - Enkripsi/Hashing
// window.RG_TOOLS.push({id, name, category, desc, inputs, generate})

window.RG_TOOLS = window.RG_TOOLS || [];

// Base64 Encode/Decode
window.RG_TOOLS.push({
  id: 'base64',
  name: 'Base64',
  category: 'Dev',
  desc: 'Encode/decode Base64',
  inputs: [
  { key: 'mode', label: 'Mode', type: 'select', options: ['encode', 'decode'], default: 'encode' },
  { key: 'teks', label: 'Teks', type: 'text', default: '' }
  ],
  generate: async function(v) {
  if (!v.teks) return '';
  const encoder = new TextEncoder;
  const decoder = new TextDecoder;
  
  if (v.mode === 'encode') {
  return btoa(unescape(encodeURIComponent(v.teks)));
  } else {
  try {
  return decodeURIComponent(escape(atob(v.teks)));
  } catch (e) {
  return 'Error: Input bukan Base64 valid';
  }
  }
  }
});

// Base32 Encode/Decode (RFC 4648)
window.RG_TOOLS.push({
  id: 'base32',
  name: 'Base32',
  category: 'Dev',
  desc: 'Encode/decode Base32 (RFC 4648)',
  inputs: [
  { key: 'mode', label: 'Mode', type: 'select', options: ['encode', 'decode'], default: 'encode' },
  { key: 'teks', label: 'Teks', type: 'text', default: '' }
  ],
  generate: async function(v) {
  if (!v.teks) return '';
  
  const base32Chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  
  if (v.mode === 'encode') {
  const encoder = new TextEncoder;
  const bytes = encoder.encode(v.teks);
  let bits = 0;
  let value = 0;
  let output = '';
  
  for (let i = 0; i < bytes.length; i++) {
  value = (value << 8) | bytes[i];
  bits += 8;
  
  while (bits >= 5) {
  output += base32Chars[(value >>> (bits - 5)) & 31];
  bits -= 5;
  }
  }
  
  if (bits > 0) {
  output += base32Chars[(value << (5 - bits)) & 31];
  }
  
  return output;
  } else {
  const bytes = [];
  let buffer = 0;
  let bufferLength = 0;
  
  for (let i = 0; i < v.teks.length; i++) {
  const char = v.teks[i].toUpperCase;
  const index = base32Chars.indexOf(char);
  
  if (index === -1) {
  return 'Error: Input bukan Base32 valid';
  }
  
  buffer = (buffer << 5) | index;
  bufferLength += 5;
  
  if (bufferLength >= 8) {
  bytes.push((buffer >>> (bufferLength - 8)) & 255);
  bufferLength -= 8;
  }
  }
  
  return new TextDecoder.decode(new Uint8Array(bytes));
  }
  }
});

// Hex Encode/Decode
window.RG_TOOLS.push({
  id: 'hex',
  name: 'Hex',
  category: 'Dev',
  desc: 'Encode/decode Hex',
  inputs: [
  { key: 'mode', label: 'Mode', type: 'select', options: ['encode', 'decode'], default: 'encode' },
  { key: 'teks', label: 'Teks', type: 'text', default: '' }
  ],
  generate: async function(v) {
  if (!v.teks) return '';
  
  if (v.mode === 'encode') {
  const encoder = new TextEncoder;
  const bytes = encoder.encode(v.teks);
  return Array.from(bytes).map(b => b.toString(16).padStart(2, '0')).join('');
  } else {
  try {
  // Handle both even and odd length hex strings
  const cleanHex = v.teks.length % 2 !== 0 ? '0' + v.teks : v.teks;
  const bytes = new Uint8Array(cleanHex.match(/.{1,2}/g).map(byte => parseInt(byte, 16)));
  return new TextDecoder.decode(bytes);
  } catch (e) {
  return 'Error: Input bukan Hex valid';
  }
  }
  }
});

// Hash SHA-256/384/512
window.RG_TOOLS.push({
  id: 'hash',
  name: 'Hash',
  category: 'Dev',
  desc: 'Hash SHA-256/384/512 via WebCrypto',
  inputs: [
  { key: 'alg', label: 'Algoritma', type: 'select', options: ['SHA-256', 'SHA-384', 'SHA-512'], default: 'SHA-256' },
  { key: 'teks', label: 'Teks', type: 'text', default: '' }
  ],
  generate: async function(v) {
  if (!v.teks) return '';
  
  const encoder = new TextEncoder;
  const data = encoder.encode(v.teks);
  
  try {
  const hashBuffer = await crypto.subtle.digest(v.alg, data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  } catch (e) {
  return `Error: ${e.message}`;
  }
  }
});