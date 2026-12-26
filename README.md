# Bubur Ayam Suka Rasa Pak Ji — Website Menu & Pemesanan

Website profil dan pemesanan untuk **Bubur Ayam Suka Rasa Pak Ji**. Semua menu dan harga diambil dari papan menu asli, lengkap dengan foto bubur ayam, foto minuman (Es Jeruk, Es Teh, Es Susu), dan keranjang pesanan yang terhubung ke WhatsApp.

## Fitur

- **Hero editorial** dengan foto bubur ayam, badge berputar, dan tombol tambah cepat untuk menu favorit.
- **Menu lengkap sesuai papan menu**:
  - Makanan: Bubur Original `Rp11.000`, Bubur Ayam + Cakwe `Rp12.000`, Bubur Ayam + T. Ayam `Rp14.000`.
  - Tusukan: T. Puyuh `Rp3.000`, Pelo Ati `Rp3.000`, Usus `Rp2.000`.
  - Minuman: Es Jeruk `Rp4.000`, Es Teh `Rp3.000`, Es Susu `Rp5.000`, Kopi `Rp5.000`, Teh `Rp3.000`, Jeruk `Rp4.000`, Jahe `Rp5.000`, Susu `Rp5.000`.
- **Section Minuman** berlatar hijau dengan kartu foto Es Jeruk, Es Teh, dan Es Susu, plus daftar minuman lainnya.
- **Keranjang & checkout**: ubah jumlah, hapus item, pilih Dine In/Bungkus, isi nama, nomor meja (opsional), dan catatan. Keranjang tersimpan di `localStorage`.
- **Kirim ke WhatsApp**: pesanan disimpan lewat API, lalu pesan terformat otomatis dibuka di WhatsApp nomor resmi **0895-7102-45010**. Jika API sedang offline, alur tetap berjalan langsung ke WhatsApp.
- **Kontak jelas**: nomor WhatsApp tampil di footer, kartu FAQ, dan catatan checkout, serta dipakai di semua tautan `wa.me`.
- **Papan menu asli** dengan lightbox untuk memperbesar foto.
- **Tanya jawab (FAQ)** interaktif seputar jam buka, cara pesan, dine in/bungkus, pesanan rombongan, pembayaran, dan lokasi.
- **Navigasi aktif** yang mengikuti bagian halaman saat digulir, bilah progres baca, serta tombol kembali ke atas.
- **SEO & berbagi tautan**: meta Open Graph/Twitter, data terstruktur Schema.org (Restaurant, Menu, FAQPage) yang mengikuti isi menu, dan manifest aplikasi web.
- **Responsif** dari 320px hingga layar lebar, mendukung `prefers-reduced-motion`, fokus keyboard, dan atribut ARIA.
- **Font self-hosted** (Fraunces, Plus Jakarta Sans, Caveat) sehingga tidak bergantung pada Google Fonts.
- **Server produksi**: header keamanan dasar, caching aset ber-hash (`immutable`), dan `Cache-Control: no-store` untuk API.

## Teknologi

| Bagian | Teknologi |
| --- | --- |
| Frontend | React 18, Vite 6, CSS custom, Lucide Icons |
| Backend | Node.js (Express 4) |
| Data menu | `shared/menu.js` |
| Penyimpanan pesanan | `data/orders.json` (dibuat otomatis) |

## Menjalankan

Butuh **Node.js 20 atau lebih baru**.

```bash
npm install
npm run dev
```

- Website (Vite): <http://localhost:5173>
- API: <http://localhost:8787/api/menu>

### Mode produksi

```bash
npm run build
npm start
```

Website dan API berjalan di <http://localhost:8787>.

## Konfigurasi

Salin `.env.example` menjadi `.env`, lalu sesuaikan:

| Variabel | Default | Keterangan |
| --- | --- | --- |
| `PORT` | `8787` | Port server Express. |
| `WHATSAPP_NUMBER` | `62895710245010` | Nomor WhatsApp resmi Pak Ji (**0895-7102-45010**), format internasional tanpa `+` atau spasi. |
| `SHOP_HOURS` | `Setiap hari · 06.00–21.00 WIB` | Jam buka yang tampil di header & footer. |
| `SHOP_LOCATION_NOTE` | `Chat WhatsApp untuk lokasi & area antar.` | **Placeholder.** Ganti dengan alamat/area layanan sebenarnya. |

> Nomor WhatsApp sudah terpasang di `.env`, `.env.example`, dan nilai default `shared/menu.js`. Sebelum dipublikasikan, verifikasi jam buka dan ganti info lokasi dengan data asli. Menu, deskripsi, dan harga diatur di `shared/menu.js`.

## Alur Pesanan

1. Pengunjung menambah menu ke keranjang (tersimpan di browser).
2. Di drawer pesanan, pengunjung mengisi nama, tipe pesanan, nomor meja (jika Dine In), dan catatan.
3. Frontend mengirim `POST /api/orders`. Server memvalidasi item dan menghitung ulang total berdasarkan harga di `shared/menu.js`, lalu menyimpan pesanan ke `data/orders.json` (maksimal 500 pesanan terakhir).
4. Tab WhatsApp dibuka dengan pesan yang sudah terisi otomatis (daftar item, total, data pemesan, dan kode pesanan).
5. Pembayaran dilakukan langsung di tempat; website tidak memproses pembayaran.

Jika server API tidak dapat dihubungi, langkah 3 dilewati dan pesanan tetap dikirim ke WhatsApp dengan kode pesanan lokal.

## API

| Method | Endpoint | Keterangan |
| --- | --- | --- |
| `GET` | `/api/health` | Cek status server. |
| `GET` | `/api/menu` | Daftar menu, kategori, dan info toko. |
| `GET` | `/api/info` | Info toko (jam buka, WhatsApp, catatan). |
| `POST` | `/api/orders` | Simpan pesanan baru. Body: `customerName`, `orderType` (`dine-in`/`bungkus`), `tableNumber`, `notes`, `items: [{ id, qty }]`. |

Contoh body pesanan:

```json
{
  "customerName": "Rina",
  "orderType": "dine-in",
  "tableNumber": "4",
  "notes": "Tanpa seledri",
  "items": [
    { "id": "bubur-cakwe", "qty": 1 },
    { "id": "es-jeruk", "qty": 2 }
  ]
}
```

## Struktur Proyek

```text
├─ public/
│  ├─ favicon.png             # ikon tab dari foto logo bubur
│  ├─ apple-touch-icon.png
│  ├─ site.webmanifest         # manifest aplikasi web
│  ├─ icons/                   # ikon 192px & 512px untuk manifest
│  └─ images/                  # logo, foto bubur, papan menu, es jeruk/teh/susu, minuman
├─ server/
│  └─ index.js                 # API Express + serve hasil build
├─ shared/
│  └─ menu.js                  # sumber data menu, harga, info default
├─ src/
│  ├─ App.jsx                  # state keranjang, toast, lightbox
│  ├─ main.jsx
│  ├─ components/              # Header, Hero, Menu, Drinks, FAQ, CartDrawer, SeoJsonLd, dll.
│  ├─ lib/format.js            # format Rupiah, pesan WhatsApp
│  └─ styles/                  # CSS per bagian + responsif
├─ .env.example
├─ index.html
├─ vite.config.js
└─ package.json
```

## Catatan Aset

- `logo-bubur.jpg` adalah foto mangkuk bubur yang dipakai sebagai logo di header, footer, dan ikon keranjang kosong; `favicon.png` serta `apple-touch-icon.png` dibuat dari potongan foto yang sama.
- `bubur-ayam-putih.jpg` adalah foto bubur utama (mangkuk putih) yang tampil di hero, kartu menu, dan banner CTA.
- `menu-board.jpg` berasal dari foto papan menu asli.
- `es-jeruk.jpg`, `es-teh.jpg`, `es-susu.jpg`, dan `minuman-board.jpg` merupakan potongan foto minuman dari papan menu.
- **JSON-LD**: data terstruktur `Restaurant` (termasuk `telephone`), `Menu`, dan `FAQPage` dibuat otomatis oleh `src/components/SeoJsonLd.jsx` mengikuti `info.whatsapp`.
- Harga di website mengikuti papan menu; gambar makanan/minuman hanya ilustrasi.
