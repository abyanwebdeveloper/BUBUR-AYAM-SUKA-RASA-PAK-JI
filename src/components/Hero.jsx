import { ArrowDownRight, ArrowUpRight, Flame, Plus, Soup, Star } from 'lucide-react';
import { formatRupiah } from '../lib/format.js';

function SpinBadge() {
  return (
    <div className="spin-badge" aria-hidden="true">
      <svg viewBox="0 0 120 120" className="spin-ring">
        <defs>
          <path
            id="hero-spin-path"
            d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0"
          />
        </defs>
        <text>
          <textPath href="#hero-spin-path" startOffset="0%">
            SUKA RASA PAK JI • BUBUR AYAM ENAK •
          </textPath>
        </text>
      </svg>
      <span className="spin-center">
        <Soup size={30} strokeWidth={1.8} />
      </span>
    </div>
  );
}

export default function Hero({ items, onQuickAdd }) {
  const popular = items.find((item) => item.id === 'bubur-cakwe');

  return (
    <section className="hero" id="beranda">
      <div className="hero-bg" aria-hidden="true">
        <span className="hero-bg-dots" />
        <span className="hero-bg-leaf hero-bg-leaf--one" />
        <span className="hero-bg-leaf hero-bg-leaf--two" />
      </div>

      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">
            <span className="eyebrow-dot">
              <Star size={13} fill="currentColor" strokeWidth={0} aria-hidden="true" />
            </span>
            Bubur ayam rumahan · Suka Rasa Pak Ji
          </p>

          <h1>
            Bubur ayam
            <span className="hero-h1-line">hangat, gurih,</span>
            <em className="hero-accent">
              bikin kangen.
              <svg className="hero-scribble" viewBox="0 0 300 18" preserveAspectRatio="none" aria-hidden="true">
                <path
                  d="M5 12C56 3 133 2 187 7c37 3 74 4 108 1"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </em>
          </h1>

          <p className="hero-lead">
            Bubur lembut dengan kuah kuning gurih, suwiran ayam melimpah, dan cakwe renyah.
            Racikan rumahan Pak Ji yang bikin pagi—atau kapan pun—terasa lebih hangat.
          </p>

          <div className="hero-actions">
            <a href="#menu" className="btn btn--primary btn--lg">
              Pesan Sekarang
              <ArrowUpRight size={20} aria-hidden="true" />
            </a>
            <a href="#cara-pesan" className="btn btn--ghost btn--lg">
              Cara Pesan
              <ArrowDownRight size={19} aria-hidden="true" />
            </a>
          </div>

          <ul className="hero-trust" aria-label="Keunggulan Suka Rasa Pak Ji">
            <li>
              <span className="trust-icon trust-icon--gold">
                <Flame size={17} aria-hidden="true" />
              </span>
              Dimasak fresh
            </li>
            <li>
              <span className="trust-icon trust-icon--red">
                <Soup size={17} aria-hidden="true" />
              </span>
              Mulai Rp11.000
            </li>
            <li>
              <span className="trust-icon trust-icon--green">
                <Star size={16} aria-hidden="true" />
              </span>
              Dine in / bungkus
            </li>
          </ul>
        </div>

        <div className="hero-visual">
          <span className="hero-blob" aria-hidden="true" />
          <span className="hero-ring" aria-hidden="true" />

          <figure className="hero-arch">
            <img
              src="/images/bubur-ayam-putih.jpg"
              alt="Semangkuk bubur ayam dalam mangkuk putih dengan suwiran ayam, bawang goreng, daun bawang, dan irisan cabai merah"
              width="558"
              height="564"
              fetchPriority="high"
            />
            <figcaption className="hero-arch-caption">
              <span className="caption-dot" aria-hidden="true" />
              Racikan khas Pak Ji
            </figcaption>
          </figure>

          <button
            type="button"
            className="hero-float hero-float--popular"
            onClick={() => popular && onQuickAdd(popular.id)}
          >
            <span className="float-icon float-icon--gold">
              <Flame size={19} aria-hidden="true" />
            </span>
            <span className="float-copy">
              <span className="float-kicker">Paling dicari</span>
              <span className="float-title">Bubur Ayam + Cakwe</span>
              <span className="float-price">{formatRupiah(popular?.price ?? 12000)}</span>
            </span>
            <span className="float-plus" aria-hidden="true">
              <Plus size={17} />
            </span>
            <span className="sr-only">Tambah ke pesanan</span>
          </button>

          <div className="hero-float hero-float--note">
            <span className="float-icon float-icon--green">
              <Soup size={19} aria-hidden="true" />
            </span>
            <span className="float-copy">
              <span className="float-kicker float-kicker--green">Kuah kuning</span>
              <span className="float-title float-title--sm">Gurih, nggak bikin enek</span>
            </span>
          </div>

          <SpinBadge />
        </div>
      </div>
    </section>
  );
}
