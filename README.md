# Random Generator All-in-One

Website generator acak **client-side murni** tanpa iklan, tracking, atau request jaringan. Siap deploy ke Cloudflare Pages.

## Fitur

- **100+ tool** generator acak berbagai kategori
- **Vanilla HTML/CSS/JS** - Tidak ada dependency, npm, atau CDN
- **Mobile-first** - Responsive design
- **Dark mode** - Otomatis mengikuti sistem + toggle manual
- **Favorit** - Simpan tool favorit di localStorage
- **Riwayat** - Riwayat penggunaan lokal
- **Copy** - Salin hasil dengan satu klik
- **Bulk generate** - Generate banyak hasil sekaligus
- **Export** - Ekspor hasil ke txt/json/csv
- **Deep-link** - Bagikan tool via hash URL
- **Search & Filter** - Cari dan filter tool per kategori

## Kategori Tool

### Angka
- Integer acak (range, min/max)
- Desimal acak
- Persentase acak
- Bilangan prima acak
- Genap/ganjil acak
- Sequence acak
- Distribusi Gaussian
- Pecahan acak

### Keputusan
- Pilih dari daftar
- Shuffle daftar
- Bagi tim
- Bagi kelompok
- Bracket turnamen
- Secret Santa
- Wheel spinner
- Suit (batu-gunting-kertas)

### Game
- Kartu remi (draw 1/5)
- Roulette
- Slot emoji
- Karakter RPG (class/race/stats)
- Loot item
- Superpower
- Plot twist
- Would You Rather

### Nama
- Nama Indonesia
- Nama global
- Username
- Gamertag
- Nama bayi
- Nama hewan
- Nama bisnis/brand
- Nama band
- Nama karakter fantasy
- Nama tempat/planet fiktif
- Email contoh
- Profil fiktif
- Pekerjaan
- Hobi

### Kata
- Kata Indonesia
- Kata Inggris
- Kalimat acak
- Lorem ipsum
- Story prompt
- Quote
- Fakta acak
- Joke
- Pantun
- Passphrase
- Gibberish
- Acak huruf/anagram
- Emoji
- Kaomoji
- Genre musik
- Menu makanan

### Dev
- Password (crypto-secure)
- PIN
- OTP
- UUID v4
- ULID
- NanoID-style
- API key format
- JWT secret
- Base64 encode/decode
- Base32 encode/decode
- Hex encode/decode
- Hash SHA-256/384/512
- String acak (charset custom)
- Slug
- Token URL
- Semver

### Mock
- Mock JSON
- Mock CSV
- IP v4
- IP v6
- MAC address
- Port
- User-agent
- SKU

### Warna
- Warna acak (hex/rgb/hsl)
- Palette harmoni
- Gradient CSS
- Box-shadow CSS
- Blob border-radius
- Pola SVG
- Pixel art (grid emoji/blok)
- Maze ASCII

### Waktu
- Tanggal acak
- Jam acak
- Rentang datetime
- Negara
- Kota Indonesia
- Koordinat lat/long
- Arah mata angin
- Diskon/harga acak

### Hidup
- Ide resep
- Workout
- Challenge harian
- Pertanyaan deep-talk
- Truth or dare (sopan)
- Icebreaker
- Soal aritmetika
- Unsur kimia

### Bisnis
- Planet
- Ide startup
- Slogan
- Nomor invoice
- Avatar identicon (SVG)
- Favicon identicon (SVG)
- Nama wifi lucu
- Plat nomor fiktif

### Ekstra
- Warna nama
- Zodiak/Shio
- Golongan darah fiktif
- Bahasa sapaan dunia
- Instrumen musik
- Olahraga
- Buah/sayur
- Kendaraan

## Struktur Folder

```
random-generator/
├── index.html  # Halaman utama
├── README.md  # Dokumentasi
├── css/
│  └── style.css  # Stylesheet
└── js/
  ├── app.js  # Core application
  └── tools/  # Modul tool (32 file)
  ├── angka.js
  ├── angka2.js
  ├── ...
  └── smartdiqs4.js
```

## Cara Pakai

1. Buka `index.html` di browser (bisa langsung dari file://)
2. Pilih tool dari daftar
3. Isi input jika diperlukan
4. Klik "Generate"
5. Salin hasil atau export

## Deploy ke Cloudflare Pages

1. Push ke repository GitHub
2. Hubungkan ke Cloudflare Pages
3. Deploy (tidak perlu build step)

## SSD Guard

- **Vanilla JS** - Tidak ada npm/yarn/pnpm
- **Tidak ada dependency**
- **Tidak ada CDN**
- **Tidak ada download**
- **Tidak ada screenshot**
- **Tidak ada browser/GUI**
- **Total ukuran < 5 MB**

## Kontrak Tool

Setiap tool mendaftarkan diri ke `window.RG_TOOLS`:

```javascript
window.RG_TOOLS = window.RG_TOOLS || [];
window.RG_TOOLS.push({
  id: 'kebab-id',
  name: 'Nama Tool',
  category: 'Kategori',
  desc: 'Deskripsi singkat',
  inputs: [
  { key: 'min', label: 'Min', type: 'number', default: 1 },
  { key: 'teks', label: 'Teks', type: 'text', default: '' },
  { key: 'mode', label: 'Mode', type: 'select', options: ['a', 'b'], default: 'a' },
  { key: 'daftar', label: 'Daftar', type: 'textarea', default: '' }
  ],
  generate: function(v) { return 'hasil string'; }
});
```

## Helper Global

Tersedia di `window.RG`:
- `randInt(min, max)` - Random integer [min, max]
- `pick(arr)` - Pick random element
- `shuffle(arr)` - Shuffle array
- `cryptoInt(maxExclusive)` - Crypto-secure random integer
- `sample(arr, n)` - Sample n unique elements

## Catatan

- Semua data **fiktif** dan **contoh**
- Togel/lotto **hiburan saja**
- Tidak ada data pribadi yang dikumpulkan
- Tidak ada request jaringan

## Lisensi

MIT
