// RG_TOOLS: Nama (Bayi, Hewan, Bisnis/Brand, Band)
// Vanilla JS, no dependencies, no GUI/browser, no file access

(() => {
  if (!window.RG_TOOLS) window.RG_TOOLS = [];

  const babyNames = [
  "Aaliyah", "Adrian", "Ahmad", "Aira", "Akmal", "Alia", "Alya", "Amar", "Amelia", "Andi",
  "Bella", "Budi", "Cahya", "Dafa", "Dewi", "Ega", "Elsa", "Fajar", "Fira", "Gading",
  "Hana", "Handi", "Intan", "Joko", "Kanya", "Kezia", "Lala", "Luna", "Maya", "Nadia"
  ];

  const animalNames = [
  "Macan", "Gajah", "Kucing", "Anjing", "Burung", "Kuda", "Kambing", "Sapi", "Kelinci", "Panda"
  ];

  const businessBrandNames = [
  "Nusantara", "Berkah", "Cahaya", "Daya", "Elang", "Fajar", "Gemilang", "Harmoni", "Indah", "Jaya"
  ];

  const bandNames = [
  "Kunci", "Melodi", "Ritme", "Nada", "Gitar", "Drum", "Vokal", "Ekspresi", "Suara", "Irama"
  ];

  const generateName = (category, min = 1, teks = "", daftar = "") => {
  let list = [];
  switch (category) {
  case "Bayi":
  list = [...babyNames];
  break;
  case "Hewan":
  list = [...animalNames];
  break;
  case "Bisnis/Brand":
  list = [...businessBrandNames];
  break;
  case "Band":
  list = [...bandNames];
  break;
  default:
  list = [];
  }

  // Custom input override
  if (daftar.trim) {
  list = daftar.split(/\r?\n/).filter(Boolean);
  }

  const count = Math.max(1, Math.min(Math.abs(parseInt(min, 10) || 1), 100));
  const result = [];
  for (let i = 0; i < count; i++) {
  if (list.length === 0) break;
  result.push(window.RG.pick(list));
  }

  return result.join(" ");
  };

  window.RG_TOOLS.push(
  {
  id: "nama-bayi",
  name: "Nama Bayi",
  category: "Nama",
  desc: "Daftar nama bayi Indonesia",
  inputs: [
  { key: "min", label: "Jumlah", type: "number", default: 1 },
  { key: "teks", label: "Teks", type: "text", default: "" },
  { key: "daftar", label: "Daftar (ganti default)", type: "textarea", default: babyNames.join("\n") }
  ],
  generate: (v) => generateName("Bayi", v.min, v.teks, v.daftar)
  },
  {
  id: "nama-hewan",
  name: "Nama Hewan",
  category: "Nama",
  desc: "Daftar nama hewan",
  inputs: [
  { key: "min", label: "Jumlah", type: "number", default: 1 },
  { key: "teks", label: "Teks", type: "text", default: "" },
  { key: "daftar", label: "Daftar (ganti default)", type: "textarea", default: animalNames.join("\n") }
  ],
  generate: (v) => generateName("Hewan", v.min, v.teks, v.daftar)
  },
  {
  id: "nama-bisnis-brand",
  name: "Nama Bisnis/Brand",
  category: "Nama",
  desc: "Daftar nama bisnis/brand",
  inputs: [
  { key: "min", label: "Jumlah", type: "number", default: 1 },
  { key: "teks", label: "Teks", type: "text", default: "" },
  { key: "daftar", label: "Daftar (ganti default)", type: "textarea", default: businessBrandNames.join("\n") }
  ],
  generate: (v) => generateName("Bisnis/Brand", v.min, v.teks, v.daftar)
  },
  {
  id: "nama-band",
  name: "Nama Band",
  category: "Nama",
  desc: "Daftar nama band",
  inputs: [
  { key: "min", label: "Jumlah", type: "number", default: 1 },
  { key: "teks", label: "Teks", type: "text", default: "" },
  { key: "daftar", label: "Daftar (ganti default)", type: "textarea", default: bandNames.join("\n") }
  ],
  generate: (v) => generateName("Band", v.min, v.teks, v.daftar)
  }
  );
});