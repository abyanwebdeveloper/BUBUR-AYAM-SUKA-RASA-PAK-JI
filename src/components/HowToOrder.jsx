import { ClipboardList, MessageCircle, UtensilsCrossed } from 'lucide-react';

const STEPS = [
  {
    number: '1',
    icon: UtensilsCrossed,
    title: 'Pilih menu & minuman',
    text: 'Klik tombol tambah pada bubur, tusukan, atau minuman favoritmu. Bisa sekalian buat rombongan.',
  },
  {
    number: '2',
    icon: ClipboardList,
    title: 'Cek pesananmu',
    text: 'Buka keranjang, atur jumlahnya, lalu isi nama dan pilih dine in atau bungkus.',
  },
  {
    number: '3',
    icon: MessageCircle,
    title: 'Kirim via WhatsApp',
    text: 'Pesanan otomatis terformat rapi. Tinggal kirim ke WhatsApp Pak Ji dan tunggu konfirmasi.',
  },
];

export default function HowToOrder() {
  return (
    <section className="section how-section" id="cara-pesan" aria-labelledby="how-title">
      <div className="container">
        <div className="section-head section-head--center reveal">
          <p className="eyebrow eyebrow--center">Cara Pesan</p>
          <h2 id="how-title">
            Tiga langkah, <em>langsung lapar.</em>
          </h2>
          <p className="section-lead">
            Nggak perlu ribet install aplikasi. Pilih menu di sini, sisanya beres lewat
            WhatsApp.
          </p>
        </div>

        <ol className="steps">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <li
                className="step-card reveal"
                key={step.number}
                style={{ '--reveal-delay': `${index * 110}ms` }}
              >
                <span className="step-number">{step.number}</span>
                <span className="step-icon">
                  <Icon size={26} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            );
          })}
        </ol>

        <div className="how-cta reveal">
          <p>
            Sudah tahu mau pesan apa? <strong>Mulai dari sini.</strong>
          </p>
          <a href="#menu" className="btn btn--primary">
            Lihat Menu
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
