// Kontrak RG_TOOLS untuk 4 tool kategori Keputusan
window.RG_TOOLS = window.RG_TOOLS || [];

// 1. Bracket Turnamen
window.RG_TOOLS.push({
  id: 'bracket-turnamen',
  name: 'Bracket Turnamen',
  category: 'Keputusan',
  desc: 'Buat bracket turnamen acak dari daftar peserta',
  inputs: [
  { key: 'peserta', label: 'Daftar Peserta (satu per baris)', type: 'textarea', default: 'Peserta 1\nPeserta 2\nPeserta 3\nPeserta 4' },
  { key: 'jumlah_putaran', label: 'Jumlah Putaran', type: 'number', default: 1 }
  ],
  generate: function (v) {
  const peserta = String(v.peserta || '').trim.split(/\r?\n/).map(s => s.trim).filter(Boolean);
  if (peserta.length < 2) return 'Daftar peserta minimal 2 orang.';
  const totalPutaran = Math.max(1, Math.floor(Number(v.jumlah_putaran) || 1));
  const bracket = [];
  let currentRound = window.RG.shuffle(peserta);
  for (let putaran = 0; putaran < totalPutaran; putaran++) {
  if (currentRound.length < 2) break;
  const nextRound = [];
  for (let i = 0; i < currentRound.length; i += 2) {
  if (i + 1 < currentRound.length) {
  nextRound.push(currentRound[i] + ' vs ' + currentRound[i + 1]);
  } else {
  nextRound.push(currentRound[i] + ' (bye)');
  }
  }
  bracket.push('Putaran ' + (putaran + 1) + ':\n' + nextRound.join('\n'));
  // Pemenang acak untuk lanjut ke putaran berikutnya
  currentRound = nextRound.map(babak => {
  const pesertaBabak = babak.replace(' (bye)', '').split(' vs ');
  return window.RG.pick(pesertaBabak);
  });
  }
  return bracket.join('\n\n');
  }
});

// 2. Secret Santa
window.RG_TOOLS.push({
  id: 'secret-santa',
  name: 'Secret Santa',
  category: 'Keputusan',
  desc: 'Acak pasangan Secret Santa dari daftar nama',
  inputs: [
  { key: 'peserta', label: 'Daftar Peserta (satu per baris)', type: 'textarea', default: 'Alice\nBob\nCharlie\nDiana' },
  { key: 'pengecualian', label: 'Pengecualian (format: A -> B, satu per baris)', type: 'textarea', default: '' }
  ],
  generate: function (v) {
  const peserta = String(v.peserta || '').trim.split(/\r?\n/).map(s => s.trim).filter(Boolean);
  if (peserta.length < 2) return 'Daftar peserta minimal 2 orang.';
  if (new Set(peserta).size !== peserta.length) return 'Nama peserta tidak boleh duplikat.';
  const pengecualian = String(v.pengecualian || '').trim.split(/\r?\n/).map(s => s.trim).filter(Boolean);
  const terlarang = new Set(pengecualian);

  for (let attempt = 0; attempt < 50; attempt++) {
  const shuffled = window.RG.shuffle(peserta);
  const pairs = [];
  let valid = true;
  for (let i = 0; i < shuffled.length; i++) {
  const giver = shuffled[i];
  const receiver = shuffled[(i + 1) % shuffled.length];
  if (giver === receiver || terlarang.has(giver + ' -> ' + receiver)) {
  valid = false;
  break;
  }
  pairs.push(giver + ' -> ' + receiver);
  }
  if (valid) return pairs.join('\n');
  }
  return 'Tidak dapat menemukan pasangan yang valid. Coba lagi atau periksa pengecualian.';
  }
});

// 3. Wheel Spinner Custom
window.RG_TOOLS.push({
  id: 'wheel-spinner-custom',
  name: 'Wheel Spinner Custom',
  category: 'Keputusan',
  desc: 'Putar roda pilihan acak dari daftar yang bisa disesuaikan',
  inputs: [
  { key: 'pilihan', label: 'Daftar Pilihan (satu per baris)', type: 'textarea', default: 'Makan Pizza\nMain Game\nNonton Film\nTidur' }
  ],
  generate: function (v) {
  const pilihan = String(v.pilihan || '').trim.split(/\r?\n/).map(s => s.trim).filter(Boolean);
  if (pilihan.length === 0) return 'Daftar pilihan tidak boleh kosong.';
  const hasil = window.RG.pick(pilihan);
  return 'Roda berhenti di: ' + hasil;
  }
});

// 4. Suit Batu-Gunting-Kertas
window.RG_TOOLS.push({
  id: 'suit-batu-gunting-kertas',
  name: 'Suit Batu-Gunting-Kertas',
  category: 'Keputusan',
  desc: 'Main suit batu-gunting-kertas melawan komputer',
  inputs: [
  { key: 'pilihan_pemain', label: 'Pilihan Kamu', type: 'text', default: 'acak' }
  ],
  generate: function (v) {
  const choices = ['Batu', 'Gunting', 'Kertas'];
  const input = String(v.pilihan_pemain || 'acak').trim.toLowerCase;
  const cocok = choices.find(c => c.toLowerCase === input);
  const playerChoice = cocok || window.RG.pick(choices);
  const computerChoice = window.RG.pick(choices);

  let result;
  if (playerChoice === computerChoice) {
  result = 'Seri!';
  } else if (
  (playerChoice === 'Batu' && computerChoice === 'Gunting') ||
  (playerChoice === 'Gunting' && computerChoice === 'Kertas') ||
  (playerChoice === 'Kertas' && computerChoice === 'Batu')
  ) {
  result = 'Kamu Menang!';
  } else {
  result = 'Komputer Menang!';
  }

  return 'Kamu memilih: ' + playerChoice + '\nKomputer memilih: ' + computerChoice + '\nHasil: ' + result;
  }
});
