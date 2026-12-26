import { CupSoda, Plus } from 'lucide-react';
import { formatRupiah } from '../lib/format.js';

export default function DrinksSection({ items, onAdd }) {
  const drinks = items.filter((item) => item.category === 'minuman');
  const featured = drinks.filter((item) => item.featured);
  const extras = drinks.filter((item) => !item.featured);

  return (
    <section className="section drinks-section" id="minuman" aria-labelledby="drinks-title">
      <div className="drinks-decor drinks-decor--one" aria-hidden="true" />
      <div className="drinks-decor drinks-decor--two" aria-hidden="true" />

      <div className="container">
        <div className="section-head section-head--split drinks-head reveal">
          <div>
            <p className="eyebrow eyebrow--gold">Minuman Segar</p>
            <h2 id="drinks-title">
              Seger, pas diminum <em>bareng bubur.</em>
            </h2>
          </div>
          <p className="section-lead section-lead--right">
            Es jeruk, es teh, dan es susu sesuai foto papan menu. Ada juga pilihan hangat
            untuk menemani santapanmu.
          </p>
        </div>

        <div className="drink-grid">
          {featured.map((item, index) => (
            <article
              className="drink-card reveal"
              key={item.id}
              style={{ '--reveal-delay': `${index * 100}ms` }}
            >
              <div className="drink-media">
                <img
                  src={item.image}
                  alt={`${item.name} Suka Rasa Pak Ji, ${item.description.toLowerCase()}`}
                  width="496"
                  height="696"
                  loading="lazy"
                />
                <span className="drink-tag">{item.tag}</span>
              </div>
              <div className="drink-body">
                <div className="drink-title-row">
                  <h3>{item.name}</h3>
                  <span className="price price--red">{formatRupiah(item.price)}</span>
                </div>
                <p>{item.description}</p>
                <button
                  type="button"
                  className="add-btn add-btn--dark add-btn--wide"
                  onClick={() => onAdd(item.id)}
                  aria-label={`Tambah ke Pesanan: ${item.name}`}
                >
                  <Plus size={17} strokeWidth={2.6} aria-hidden="true" />
                  Tambah ke Pesanan
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="extras-panel reveal">
          <div className="extras-intro">
            <div className="extras-thumb">
              <img
                src="/images/minuman-board.jpg"
                alt="Aneka minuman segar Suka Rasa Pak Ji"
                width="856"
                height="776"
                loading="lazy"
              />
            </div>
            <div>
              <span className="extras-kicker">
                <CupSoda size={15} aria-hidden="true" />
                Minuman lainnya
              </span>
              <h3>Hangat atau dingin, tinggal pilih.</h3>
            </div>
          </div>

          <ul className="extras-grid">
            {extras.map((item) => (
              <li className="extra-item" key={item.id}>
                <div className="extra-copy">
                  <span className="extra-name">{item.name}</span>
                  <span className="extra-desc">{item.description}</span>
                </div>
                <span className="extra-price">{formatRupiah(item.price)}</span>
                <button
                  type="button"
                  className="add-circle"
                  onClick={() => onAdd(item.id)}
                  aria-label={`Tambah ${item.name} ke pesanan`}
                >
                  <Plus size={17} strokeWidth={2.6} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
