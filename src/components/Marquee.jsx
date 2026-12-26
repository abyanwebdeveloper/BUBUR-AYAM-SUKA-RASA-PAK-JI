import { Star } from 'lucide-react';

const ITEMS = [
  'Bubur Ayam',
  'Cakwe Renyah',
  'Tusukan',
  'Es Jeruk',
  'Es Teh',
  'Es Susu',
  'Kopi',
  'Jahe',
  'Menerima Pesanan',
];

export default function Marquee() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div className="marquee-wrap" aria-hidden="true">
      <div className="marquee">
        <div className="marquee-track">
          {[0, 1].map((group) => (
            <div className="marquee-group" key={group}>
              {row.map((item, index) => (
                <span className="marquee-item" key={`${group}-${item}-${index}`}>
                  {item}
                  <Star size={15} fill="currentColor" strokeWidth={0} />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
