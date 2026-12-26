import { Flame, HeartHandshake, Soup } from 'lucide-react';

const FEATURES = [
  {
    number: '01',
    icon: Soup,
    title: 'Kuah kuning gurih',
    text: 'Rempahnya pas dan gurihnya nggak bikin enek. Dituang hangat tepat sebelum disajikan.',
  },
  {
    number: '02',
    icon: Flame,
    title: 'Ayam suwir melimpah',
    text: 'Suwiran ayam lembut di setiap suapan, lengkap dengan taburan kacang dan seledri.',
  },
  {
    number: '03',
    icon: HeartHandshake,
    title: 'Harga bersahabat',
    text: 'Mulai Rp11.000 sudah kenyang. Tambah cakwe, tusukan, dan minuman segar tetap ramah kantong.',
  },
];

export default function Features() {
  return (
    <section className="section features" aria-labelledby="features-title">
      <div className="container">
        <div className="section-head section-head--center reveal">
          <p className="eyebrow eyebrow--center">Kenapa Suka Rasa?</p>
          <h2 id="features-title">
            Sederhana, tapi bikin <em>balik lagi.</em>
          </h2>
          <p className="section-lead">
            Bukan cuma kenyang—kami ingin tiap mangkuk terasa seperti masakan rumahan yang
            dibuat dengan sepenuh hati.
          </p>
        </div>

        <div className="feature-grid">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <article
                className={`feature-card reveal ${index === 1 ? 'feature-card--dark' : ''}`}
                key={feature.number}
                style={{ '--reveal-delay': `${index * 110}ms` }}
              >
                <div className="feature-top">
                  <span className="feature-icon">
                    <Icon size={26} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span className="feature-number">{feature.number}</span>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
