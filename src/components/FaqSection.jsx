import { useState } from 'react';
import { ArrowUpRight, ChevronDown, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, formatWhatsAppDisplay } from '../lib/format.js';

export function buildFaqs(info) {
  return [
    {
      id: 'jam',
      question: 'Jam berapa Suka Rasa Pak Ji buka?',
      answer: `Jam buka kami: ${info.hours}. Untuk pesanan dalam jumlah banyak atau di luar jam tersebut, sebaiknya hubungi WhatsApp lebih dulu agar bisa disiapkan.`,
    },
    {
      id: 'cara-pesan',
      question: 'Bagaimana cara memesan lewat website ini?',
      answer:
        'Pilih bubur, tusukan, atau minuman favoritmu, lalu buka keranjang untuk mengatur jumlah dan mengisi data pemesan. Setelah itu tekan “Kirim Pesanan via WhatsApp”. Pesanan dianggap sah setelah kamu mengirim pesannya dan mendapat konfirmasi dari kami.',
    },
    {
      id: 'dine-in',
      question: 'Bisa makan di tempat atau dibungkus?',
      answer:
        'Bisa dua-duanya. Pilih Dine In bila ingin makan di tempat, atau Bungkus untuk dibawa pulang. Nomor meja boleh dikosongkan bila kamu belum tahu posisinya—kami akan bantu saat konfirmasi.',
    },
    {
      id: 'rombongan',
      question: 'Apakah menerima pesanan acara atau rombongan?',
      answer:
        'Ya, kami menerima pesanan untuk acara, rapat, atau rombongan. Chat WhatsApp lebih awal dengan perkiraan jumlah porsi, waktu pengambilan, dan kebutuhan khusus supaya pesanan bisa disiapkan tepat waktu.',
    },
    {
      id: 'bayar',
      question: 'Bagaimana cara pembayarannya?',
      answer:
        'Pembayaran dilakukan langsung di tempat saat pesanan disantap atau diambil. Website ini hanya membantu menyiapkan pesanan—tidak ada pembayaran online atau DP di muka.',
    },
    {
      id: 'lokasi',
      question: 'Di mana lokasinya dan apakah bisa diantar?',
      answer: `${info.locationNote} Kirim pesan lewat WhatsApp untuk memastikan lokasi, area antar, dan jadwal pengambilan pesananmu.`,
    },
  ];
}

export default function FaqSection({ info }) {
  const faqs = buildFaqs(info);
  const [openId, setOpenId] = useState('jam');
  const askUrl = buildWhatsAppUrl(
    info.whatsapp,
    `Halo ${info.brand}, saya mau tanya-tanya dulu soal menu dan pesanan.`,
  );
  const waDisplay = formatWhatsAppDisplay(info.whatsapp);

  return (
    <section className="section faq-section" id="faq" aria-labelledby="faq-title">
      <div className="container">
        <div className="faq-card reveal">
          <div className="faq-aside">
            <p className="eyebrow eyebrow--gold">Tanya Jawab</p>
            <h2 id="faq-title">
              Masih ada yang mau <em>ditanyakan?</em>
            </h2>
            <p className="faq-lead">
              Dari jam buka sampai pesanan rombongan—kami rangkum jawabannya supaya kamu
              tinggal pilih menu dan pesan.
            </p>

            <div className="faq-contact">
              <span className="faq-contact-icon" aria-hidden="true">
                <MessageCircle size={20} />
              </span>
              <span className="faq-contact-copy">
                <small>WhatsApp {waDisplay}</small>
                <strong>Masih ragu? Tanya langsung.</strong>
              </span>
              <a
                href={askUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="faq-contact-link"
                aria-label="Tanya lewat WhatsApp"
              >
                <ArrowUpRight size={19} aria-hidden="true" />
              </a>
            </div>
          </div>

          <ul className="faq-list">
            {faqs.map((item, index) => {
              const isOpen = openId === item.id;
              const triggerId = `faq-trigger-${item.id}`;
              const panelId = `faq-panel-${item.id}`;
              return (
                <li className={`faq-item ${isOpen ? 'is-open' : ''}`} key={item.id}>
                  <h3>
                    <button
                      type="button"
                      className="faq-question"
                      id={triggerId}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                    >
                      <span className="faq-index" aria-hidden="true">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="faq-q-text">{item.question}</span>
                      <span className="faq-chevron" aria-hidden="true">
                        <ChevronDown size={18} />
                      </span>
                    </button>
                  </h3>
                  <div
                    className="faq-answer"
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    hidden={!isOpen}
                  >
                    <p>{item.answer}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
