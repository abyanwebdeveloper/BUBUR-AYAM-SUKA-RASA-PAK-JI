import { ArrowUpRight, Utensils } from 'lucide-react';

export default function CtaSection({ info }) {
  return (
    <section className="cta-section" aria-labelledby="cta-title">
      <div className="container">
        <div className="cta-banner reveal">
          <span className="cta-circle cta-circle--one" aria-hidden="true" />
          <span className="cta-circle cta-circle--two" aria-hidden="true" />

          <div className="cta-bowl">
            <img
              src="/images/bubur-ayam-putih.jpg"
              alt="Bubur ayam Suka Rasa Pak Ji dalam mangkuk putih siap disantap"
              width="558"
              height="564"
              loading="lazy"
            />
          </div>

          <div className="cta-copy">
            <p className="eyebrow eyebrow--dark">Lapar? Yuk, pesan!</p>
            <h2 id="cta-title">
              Saatnya semangkuk <em>bubur hangat.</em>
            </h2>
            <p>
              Pilih menu favoritmu, isi data pesanan, lalu kirim ke WhatsApp. Kami tunggu
              pesananmu di {info.shortName}.
            </p>
          </div>

          <a href="#menu" className="btn btn--green btn--lg cta-button">
            <Utensils size={19} aria-hidden="true" />
            Pesan Sekarang
            <ArrowUpRight size={19} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
