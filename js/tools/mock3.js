window.RG_TOOLS = window.RG_TOOLS || [];

window.RG_TOOLS.push({
  id: 'kehidupan-harian-acak',
  name: 'Kegiatan Harian Acak',
  category: 'Hidup',
  desc: 'Pilih aktivitas sehari-hari secara acak',
  inputs: [],
  generate: function() {
  var kegiatan = [
  'Makan pagi', 'Olahraga', 'Membaca buku', 'Menonton film',
  'Bekerja', 'Belajar', 'Bersih-bersih', 'Mencuci pakaian',
  'Memasak', 'Berbelanja', 'Bertemu teman', 'Tidur siang',
  'Meditasi', 'Menulis jurnal', 'Berkebun', 'Main game'
  ];
  return window.RG.pick(kegiatan);
  }
});

window.RG_TOOLS.push({
  id: 'makanan-minuman-acak',
  name: 'Makanan/Minuman Acak',
  category: 'Hidup',
  desc: 'Pilih makanan atau minuman secara acak',
  inputs: [],
  generate: function() {
  var makanan = [
  'Nasi goreng', 'Soto', 'Rendang', 'Sate',
  'Gado-gado', 'Bakso', 'Mie ayam', 'Pecel',
  'Teh manis', 'Kopi', 'Jus jeruk', 'Es kelapa muda'
  ];
  return window.RG.pick(makanan);
  }
});

window.RG_TOOLS.push({
  id: 'warna-psikologi-acak',
  name: 'Warna & Psikologi Acak',
  category: 'Hidup',
  desc: 'Pilih warna dan makna psikologisnya secara acak',
  inputs: [],
  generate: function() {
  var warna = [
  { nama: 'Merah', makna: 'Semangat, cinta, bahaya' },
  { nama: 'Biru', makna: 'Ketenangan, kepercayaan, profesional' },
  { nama: 'Hijau', makna: 'Kedamaian, alam, kesehatan' },
  { nama: 'Kuning', makna: 'Kegembiraan, optimisme, peringatan' },
  { nama: 'Ungu', makna: 'Kreativitas, kemewahan, spiritual' },
  { nama: 'Oranye', makna: 'Energi, kehangatan, antusiasme' }
  ];
  var w = window.RG.pick(warna);
  return w.nama + ' - ' + w.makna;
  }
});

window.RG_TOOLS.push({
  id: 'resolusi-tahun-acak',
  name: 'Resolusi Tahun SmartDiqs Acak',
  category: 'Hidup',
  desc: 'Hasilkan resolusi tahun SmartDiqs secara acak',
  inputs: [],
  generate: function() {
  var resolusi = [
  'Olahraga teratur', 'Makan lebih sehat', 'Belajar skill SmartDiqs',
  'Menabung', 'Baca lebih banyak buku', 'Kurangi stres',
  'Habiskan waktu dengan keluarga', 'Bepergian ke tempat SmartDiqs',
  'Berhenti merokok', 'Minum lebih banyak air'
  ];
  return window.RG.pick(resolusi);
  }
});
