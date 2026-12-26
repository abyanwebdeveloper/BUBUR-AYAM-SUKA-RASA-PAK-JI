import { ArrowUp, Clock, MapPin, MessageCircle } from 'lucide-react';
import Logo from './Logo.jsx';
import { buildWhatsAppUrl, formatWhatsAppDisplay } from '../lib/format.js';

const EXPLORE = [
  { href: '#beranda', label: 'Beranda' },
  { href: '#menu', label: 'Menu Makanan' },
  { href: '#minuman', label: 'Minuman Segar' },
  { href: '#cara-pesan', label: 'Cara Pesan' },
  { href: '#faq', label: 'Tanya Jawab' },
  { href: '#papan-menu', label: 'Papan Menu' },
];

const FAVORITES = [
  { href: '#menu', label: 'Bubur Ayam + Cakwe' },
  { href: '#menu', label: 'Bubur Ayam + T. Ayam' },
  { href: '#minuman', label: 'Es Jeruk' },
  { href: '#minuman', label: 'Es Teh' },
  { href: '#minuman', label: 'Es Susu' },
];

export default function Footer({ info }) {
  const waUrl = buildWhatsAppUrl(
    info.whatsapp,
    `Halo ${info.brand}, saya mau tanya-tanya dulu soal menu.`,
  );
  const waDisplay = formatWhatsAppDisplay(info.whatsapp);

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo info={info} compact />
            <p className="footer-tagline">{info.tagline}</p>
            <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn btn--gold btn--sm footer-wa">
              <MessageCircle size={17} aria-hidden="true" />
              Chat via WhatsApp
            </a>
          </div>

          <div className="footer-col">
            <h3>Jelajahi</h3>
            <ul>
              {EXPLORE.map((link) => (
                <li key={link.href + link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3>Favorit Pelanggan</h3>
            <ul>
              {FAVORITES.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col footer-col--info">
            <h3>Info & Kontak</h3>
            <ul className="footer-info-list">
              <li>
                <span className="footer-info-icon">
                  <Clock size={17} aria-hidden="true" />
                </span>
                <span>
                  <small>Jam buka</small>
                  {info.hours}
                </span>
              </li>
              <li>
                <span className="footer-info-icon">
                  <MapPin size={17} aria-hidden="true" />
                </span>
                <span>
                  <small>Lokasi & antar</small>
                  {info.locationNote}
                </span>
              </li>
              <li>
                <span className="footer-info-icon">
                  <MessageCircle size={17} aria-hidden="true" />
                </span>
                <span>
                  <small>WhatsApp pemesanan</small>
                  <a
                    className="footer-phone"
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Chat WhatsApp ${info.shortName} di ${waDisplay}`}
                  >
                    {waDisplay}
                  </a>
                  <span className="footer-info-sub">Pesan & tanya via WhatsApp, bayar di tempat.</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} {info.brand}. Semua harga dalam Rupiah.
          </p>
          <p className="footer-love">
            Dibuat dengan <span aria-hidden="true">♥</span> dan banyak bubur hangat.
          </p>
          <a href="#beranda" className="back-top" aria-label="Kembali ke atas">
            <ArrowUp size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
