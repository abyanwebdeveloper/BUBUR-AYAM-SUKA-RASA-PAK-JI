// Menu, harga, dan informasi toko.
// Harga mengikuti papan menu "Bubur Ayam Suka Rasa Pak Ji".
// Nomor WhatsApp resmi: 0895-7102-45010 (format internasional 62895710245010).

export const categories = [
  { id: 'makanan', label: 'Makanan' },
  { id: 'tusukan', label: 'Tusukan' },
  { id: 'minuman', label: 'Minuman' },
];

export const menu = [
  // ── MAKANAN ──────────────────────────────────────────────
  {
    id: 'bubur-original',
    name: 'Bubur Original',
    category: 'makanan',
    price: 11000,
    description:
      'Bubur lembut dengan kuah kuning gurih, suwiran ayam, dan taburan kacang.',
    image: '/images/bubur-ayam-putih.jpg',
    tag: 'Hangat & gurih',
  },
  {
    id: 'bubur-cakwe',
    name: 'Bubur Ayam + Cakwe',
    category: 'makanan',
    price: 12000,
    description:
      'Bubur ayam lengkap dengan cakwe renyah. Gurih dan crunch-nya pas!',
    image: '/images/bubur-ayam-putih.jpg',
    tag: 'Paling dicari',
    badge: 'Favorit',
  },
  {
    id: 'bubur-t-ayam',
    name: 'Bubur Ayam + T. Ayam',
    category: 'makanan',
    price: 14000,
    description:
      'Bubur ayam plus tusukan ayam. Porsi lebih mantap buat yang lapar.',
    image: '/images/bubur-ayam-putih.jpg',
    tag: 'Porsi mantap',
  },

  // ── TUSUKAN ──────────────────────────────────────────────
  {
    id: 't-puyuh',
    name: 'T. Puyuh',
    category: 'tusukan',
    price: 3000,
    description: 'Telur puyuh tusuk, gurih dan pas jadi lauk tambahan.',
    icon: 'egg',
  },
  {
    id: 'pelo-ati',
    name: 'Pelo Ati',
    category: 'tusukan',
    price: 3000,
    description: 'Olahan ati ayam berbumbu, gurih dan legit.',
    icon: 'liver',
  },
  {
    id: 'usus',
    name: 'Usus',
    category: 'tusukan',
    price: 2000,
    description: 'Usus ayam goreng renyah, gurihnya bikin ketagihan.',
    icon: 'usus',
  },

  // ── MINUMAN ──────────────────────────────────────────────
  {
    id: 'es-jeruk',
    name: 'Es Jeruk',
    category: 'minuman',
    price: 4000,
    description: 'Perasan jeruk segar dengan es batu. Asam manisnya pas.',
    image: '/images/es-jeruk.jpg',
    icon: 'jeruk',
    tag: 'Segar',
    featured: true,
  },
  {
    id: 'es-teh',
    name: 'Es Teh',
    category: 'minuman',
    price: 3000,
    description: 'Teh seduh dingin, manisnya pas dan bikin segar.',
    image: '/images/es-teh.jpg',
    icon: 'teh',
    tag: 'Favorit',
    featured: true,
  },
  {
    id: 'es-susu',
    name: 'Es Susu',
    category: 'minuman',
    price: 5000,
    description: 'Susu manis creamy dengan es batu yang bikin adem.',
    image: '/images/es-susu.jpg',
    icon: 'susu',
    tag: 'Creamy',
    featured: true,
  },
  {
    id: 'kopi',
    name: 'Kopi',
    category: 'minuman',
    price: 5000,
    description: 'Kopi seduh khas warung, pahit-manis pas.',
    icon: 'kopi',
  },
  {
    id: 'teh',
    name: 'Teh',
    category: 'minuman',
    price: 3000,
    description: 'Teh hangat seduhan manis, teman terbaik si bubur.',
    icon: 'teh',
  },
  {
    id: 'jeruk',
    name: 'Jeruk',
    category: 'minuman',
    price: 4000,
    description: 'Jeruk hangat, segar dan menenangkan.',
    icon: 'jeruk',
  },
  {
    id: 'jahe',
    name: 'Jahe',
    category: 'minuman',
    price: 5000,
    description: 'Wedang jahe hangat yang bikin badan anget.',
    icon: 'jahe',
  },
  {
    id: 'susu',
    name: 'Susu',
    category: 'minuman',
    price: 5000,
    description: 'Susu hangat manis creamy.',
    icon: 'susu',
  },
];

export const defaultInfo = {
  brand: 'Bubur Ayam Suka Rasa Pak Ji',
  shortName: 'Suka Rasa Pak Ji',
  tagline: 'Bubur ayam rumahan, gurihnya bikin kangen.',
  // Nomor WhatsApp resmi Pak Ji (format internasional, tanpa + atau spasi).
  whatsapp: '62895710245010',
  hours: 'Setiap hari · 06.00–21.00 WIB',
  locationNote: 'Chat WhatsApp untuk lokasi & area antar.',
  orderNote: 'Pembayaran langsung di tempat.',
};

export const getItemById = (id) => menu.find((item) => item.id === id);
