import { Check, PartyPopper, ZoomIn } from 'lucide-react';
import { buildWhatsAppUrl } from '../lib/format.js';

const POINTS = [
  'Bubur dimasak fresh setiap hari',
  'Bisa dine in atau dibungkus',
  'Menerima pesanan untuk acara & rombongan',
];

export default function BoardSection({ info, onLightbox }) {
  const askUrl = buildWhatsAppUrl(
    info.whatsapp,
    `Halo ${info.brand}, saya mau tanya soal pesanan dalam jumlah banyak.`,
  );

  return (
    <section className="section board-section" id="papan-menu" aria-labelledby="board-title">
      <div className="container">
        <div className="board-card reveal">
          <figure className="board-polaroid">
            <button
              type="button"
              className="board-photo-button"
              onClick={() =>
                onLightbox({
                  src: '/images/menu-board.jpg',
                  alt: 'Papan menu asli Bubur Ayam Suka Rasa Pak Ji berisi daftar makanan, tusukan, dan minuman beserta harganya',
                  caption: 'Papan menu asli Suka Rasa Pak Ji',
                })
              }
              aria-label="Klik untuk perbesar foto papan menu asli"
            >
              <img
                src="/images/menu-board.jpg"
                alt="Papan menu Bubur Ayam Suka Rasa Pak Ji"
                width="583"
                height="633"
                loading="lazy"
              />
              <span className="board-zoom">
                <ZoomIn size={16} aria-hidden="true" />
                Klik untuk perbesar
              </span>
            </button>
            <figcaption>Papan menu asli Suka Rasa Pak Ji</figcaption>
          </figure>

          <div className="board-copy">
            <p className="eyebrow">Papan Menu</p>
            <h2 id="board-title">
              Harga jujur, <em>porsi nggak pelit.</em>
            </h2>
            <p className="board-lead">
              Semua menu dan harga di website ini diambil langsung dari papan menu
              Suka Rasa Pak Ji. Jadi yang kamu lihat di sini, itu juga yang kamu dapat
              di mangkuk.
            </p>

            <ul className="check-list">
              {POINTS.map((point) => (
                <li key={point}>
                  <span className="check-icon">
                    <Check size={15} strokeWidth={3} aria-hidden="true" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>

            <div className="board-note">
              <span className="board-note-icon">
                <PartyPopper size={22} aria-hidden="true" />
              </span>
              <div>
                <strong>Menerima pesanan</strong>
                <p>
                  Untuk acara, rapat, atau rombongan? Chat dulu untuk jumlah dan waktu
                  pengambilan.
                </p>
              </div>
              <a href={askUrl} target="_blank" rel="noopener noreferrer" className="btn btn--primary btn--sm">
                Tanya Pesanan
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
