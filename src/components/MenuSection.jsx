import { Flame, Plus, Soup, Star } from 'lucide-react';
import { formatRupiah } from '../lib/format.js';
import { SkewerDoodle } from './Decor.jsx';

const SKEWER_ICON = {
  egg: 'egg',
  liver: 'liver',
  usus: 'usus',
};

export default function MenuSection({ items, onAdd }) {
  const foods = items.filter((item) => item.category === 'makanan');
  const skewers = items.filter((item) => item.category === 'tusukan');
  const minPrice = Math.min(...foods.map((item) => item.price));

  return (
    <section className="section menu-section" id="menu" aria-labelledby="menu-title">
      <div className="container">
        <div className="section-head section-head--split reveal">
          <div>
            <p className="eyebrow">Menu Favorit</p>
            <h2 id="menu-title">
              Pilih bubur, <em>tambah lauknya.</em>
            </h2>
          </div>
          <p className="section-lead section-lead--right">
            Semua harga mengikuti papan menu <strong>Suka Rasa Pak Ji</strong>. Klik
            &ldquo;Tambah&rdquo; untuk memasukkan menu ke pesananmu.
          </p>
        </div>

        <div className="food-card reveal">
          <div className="food-visual">
            <img
              src="/images/bubur-ayam-putih.jpg"
              alt="Bubur ayam hangat dalam mangkuk putih dengan topping suwiran ayam, bawang goreng, daun bawang, dan irisan cabai merah"
              width="558"
              height="564"
              loading="lazy"
            />
            <span className="food-ribbon">
              <Star size={14} fill="currentColor" strokeWidth={0} aria-hidden="true" />
              Menu andalan
            </span>
            <div className="food-sticker">
              <span className="food-sticker-label">Mulai dari</span>
              <strong>{formatRupiah(minPrice)}</strong>
              <span className="food-sticker-note">per porsi</span>
            </div>
          </div>

          <div className="food-content">
            <div className="food-content-head">
              <span className="food-content-icon">
                <Soup size={22} aria-hidden="true" />
              </span>
              <div>
                <span className="food-content-kicker">Makanan</span>
                <h3>Bubur Ayam</h3>
              </div>
            </div>

            <ul className="food-list">
              {foods.map((item) => (
                <li className="food-item" key={item.id}>
                  <div className="food-item-main">
                    <div className="food-item-title">
                      <h4>{item.name}</h4>
                      {item.badge && (
                        <span className="tag tag--popular">
                          <Flame size={12} aria-hidden="true" />
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <p>{item.description}</p>
                  </div>
                  <div className="food-item-action">
                    <span className="price">{formatRupiah(item.price)}</span>
                    <button
                      type="button"
                      className="add-btn"
                      onClick={() => onAdd(item.id)}
                      aria-label={`Tambah ${item.name} ke pesanan`}
                    >
                      <Plus size={16} strokeWidth={2.6} aria-hidden="true" />
                      Tambah
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="tusukan-panel reveal">
          <div className="tusukan-intro">
            <p className="eyebrow eyebrow--gold">Lauk tambahan</p>
            <h3>
              Mau lebih lengkap? <em>Tambah tusukan.</em>
            </h3>
            <p>Harga kecil, rasa maksimal. Pilih sesuai selera.</p>
          </div>

          <div className="tusukan-list">
            {skewers.map((item) => (
              <article className="tusukan-card" key={item.id}>
                <span className="tusukan-icon">
                  <SkewerDoodle type={SKEWER_ICON[item.icon] ?? 'egg'} />
                </span>
                <div className="tusukan-copy">
                  <h4>{item.name}</h4>
                  <p>{item.description}</p>
                </div>
                <div className="tusukan-foot">
                  <span className="price">{formatRupiah(item.price)}</span>
                  <button
                    type="button"
                    className="add-btn add-btn--light add-btn--sm"
                    onClick={() => onAdd(item.id)}
                    aria-label={`Tambah ${item.name} ke pesanan`}
                  >
                    <Plus size={16} strokeWidth={2.6} aria-hidden="true" />
                    Tambah
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        <p className="menu-footnote reveal">
          <span aria-hidden="true">*</span> Semua harga dalam Rupiah. Gambar hanya ilustrasi,
          porsi asli dijamin bikin kenyang.
        </p>
      </div>
    </section>
  );
}
