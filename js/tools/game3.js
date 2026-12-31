window.RG_TOOLS = window.RG_TOOLS || [];

// Tool 1: Nama Karakter Fantasy
window.RG_TOOLS.push({
  id: 'nama-karakter-fantasy',
  name: 'Nama Karakter Fantasy',
  category: 'Nama',
  desc: 'Menghasilkan nama karakter fantasi acak',
  inputs: [],
  generate: function() {
  const prefixes = ['Ael', 'Borin', 'Cal', 'Dain', 'Eld', 'Fael', 'Gor', 'Hald', 'Ith', 'Jor'];
  const suffixes = ['arion', 'dor', 'ion', 'mar', 'nir', 'or', 'rin', 'thar', 'viel', 'wyn'];
  const randPrefix = window.RG.pick(prefixes);
  const randSuffix = window.RG.pick(suffixes);
  return `${randPrefix}${randSuffix}`;
  }
});

// Tool 2: Nama Tempat/Planet Fiktif
window.RG_TOOLS.push({
  id: 'nama-tempat-planet-fiktif',
  name: 'Nama Tempat/Planet Fiktif',
  category: 'Nama',
  desc: 'Menghasilkan nama tempat atau planet fiktif',
  inputs: [],
  generate: function() {
  const prefixes = ['Eld', 'Frost', 'Star', 'Moon', 'Shadow', 'Crystal', 'Dragon', 'Silver', 'Golden', 'Azure'];
  const suffixes = ['ria', 'mia', 'dor', 'nis', 'thos', 'via', 'mara', 'ion', 'ara', 'ynth'];
  const randPrefix = window.RG.pick(prefixes);
  const randSuffix = window.RG.pick(suffixes);
  return `${randPrefix}${randSuffix}`;
  }
});

// Tool 3: Email Contoh @example.com
window.RG_TOOLS.push({
  id: 'email-contoh',
  name: 'Email Contoh @example.com',
  category: 'Nama',
  desc: 'Menghasilkan email acak dengan domain @example.com',
  inputs: [],
  generate: function() {
  const names = ['user', 'hero', 'mage', 'warrior', 'elf', 'dwarf', 'orc', 'dragon', 'knight', 'wizard'];
  const randName = window.RG.pick(names);
  const randNum = window.RG.randInt(100, 999);
  return `${randName}${randNum}@example.com`;
  }
});

// Tool 4: Profil Fiktif Ringkas
window.RG_TOOLS.push({
  id: 'profil-fiktif-ringkas',
  name: 'Profil Fiktif Ringkas',
  category: 'Nama',
  desc: 'Menghasilkan profil fiktif singkat',
  inputs: [],
  generate: async function() {
  const names = ['Aelric', 'Brynja', 'Cedric', 'Dagny', 'Eirik', 'Freja', 'Gunnar', 'Hilda', 'Ingrid', 'Jarl'];
  const races = ['Manusia', 'Elf', 'Dwarf', 'Orc', 'Kucing Anthropomorfik', 'Naga', 'Goblin', 'Troll', 'Penyihir', 'Ksatria'];
  const classes = ['Penyihir', 'Prajurit', 'Pemburu', 'Pendeta', 'Pencuri', 'Tukang Besi', 'Pertanian', 'Pedagang', 'Penyair', 'Pemimpin'];
  const randName = window.RG.pick(names);
  const randRace = window.RG.pick(races);
  const randClass = window.RG.pick(classes);
  const randAge = window.RG.randInt(20, 200);
  
  return `${randName}, ${randAge} tahun, ${randRace}, ${randClass}.`;
  }
});