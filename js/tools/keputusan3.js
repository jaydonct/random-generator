// Kontrak RG_TOOLS untuk 4 tool kategori Game
window.RG_TOOLS = window.RG_TOOLS || [];

// Helper lokal untuk kartu remi
function generateKartuRem(v) {
  const suits = ['♠', '♥', '♦', '♣'];
  const values = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
  const deck = [];
  for (const s of suits) {
  for (const val of values) {
  deck.push(val + s);
  }
  }
  const picked = window.RG.sample(deck, Math.max(1, Math.min(52, Math.floor(Number(v.jumlah) || 1))));
  return picked.join(' ');
}

// Helper lokal untuk roulette
function generateRoulette(v) {
  const numbers = Array.from({ length: 37 }, (_, i) => String(i));
  const picked = window.RG.pick(numbers);
  let color = 'Hijau';
  const num = Number(picked);
  if (num !== 0) {
  color = num % 2 === 0 ? 'Hitam' : 'Merah';
  }
  return `Angka: ${picked} (${color})`;
}

// Helper lokal untuk slot emoji
function generateSlotEmoji(v) {
  const emojis = ['🍒', '🍋', '🍊', '🍇', '💎', '7️⃣', '🎰', '🔔', '⭐', '🍀'];
  const reels = [];
  for (let i = 0; i < 3; i++) {
  reels.push(window.RG.pick(emojis));
  }
  const result = reels.join(' | ');
  let status = 'Kalah';
  if (reels.every((val, i, a) => val === a[0])) {
  status = 'Jackpot!'; // semua sama
  } else if (reels[0] === reels[1] || reels[1] === reels[2] || reels[0] === reels[2]) {
  status = 'Hampir'; // ada pasangan
  }
  return `${result}\n${status}`;
}

// Helper lokal untuk karakter RPG
function generateKarakterRPG(v) {
  const classes = ['Prajurit', 'Penyihir', 'Pendeta', 'Pemburu', 'Paladin'];
  const races = ['Manusia', 'Elf', 'Orc', 'Kurcaci', 'Goblin'];
  const stats = ['ATK', 'DEF', 'INT', 'SPD', 'LUK'];
  const pickedClass = window.RG.pick(classes);
  const pickedRace = window.RG.pick(races);
  const base = { ATK: 10, DEF: 10, INT: 10, SPD: 10, LUK: 10 };
  // Modifikasi acak
  const mod = {};
  for (const s of stats) {
  mod[s] = base[s] + window.RG.randInt(-3, 5);
  }
  return `${pickedRace} ${pickedClass}\n${Object.entries(mod).map(([k, val]) => `${k}: ${val}`).join(' | ')}`;
}

// 1. Kartu Remi Acak
window.RG_TOOLS.push({
  id: 'kartu-reminya-acak',
  name: 'Kartu Remi Acak',
  category: 'Game',
  desc: 'Ambil sejumlah kartu remi acak dari dek',
  inputs: [
  { key: 'jumlah', label: 'Jumlah Kartu', type: 'number', default: 1 }
  ],
  generate: function(v) {
  return generateKartuRem(v);
  }
});

// 2. Roulette Angka
window.RG_TOOLS.push({
  id: 'roulette-angka',
  name: 'Roulette Angka',
  category: 'Game',
  desc: 'Putar roda roulette untuk mendapatkan angka dan warnanya',
  inputs: [],
  generate: function(v) {
  return generateRoulette(v);
  }
});

// 3. Slot Emoji
window.RG_TOOLS.push({
  id: 'slot-emoji',
  name: 'Slot Emoji',
  category: 'Game',
  desc: 'Main slot dengan emoji acak',
  inputs: [],
  generate: function(v) {
  return generateSlotEmoji(v);
  }
});

// 4. Karakter RPG
window.RG_TOOLS.push({
  id: 'karakter-rpg',
  name: 'Karakter RPG',
  category: 'Game',
  desc: 'Buat karakter RPG dengan kelas, ras, dan stats acak',
  inputs: [],
  generate: function(v) {
  return generateKarakterRPG(v);
  }
});

// Laporan: File js/tools/keputusan3.js dibuat dengan 4 tool.