export function BowlMark({ size = 30, className = '' }) {
  return (
    <img
      src="/images/logo-bubur.jpg"
      alt=""
      width="600"
      height="600"
      className={`bowl-mark ${className}`.trim()}
      style={{ '--bowl-size': `${size}px` }}
      draggable={false}
    />
  );
}

export default function Logo({ info, compact = false }) {
  return (
    <a href="#beranda" className={`brand ${compact ? 'brand--compact' : ''}`}>
      <span className="brand-mark">
        <BowlMark size={46} />
      </span>
      <span className="brand-copy">
        <span className="brand-kicker">Bubur Ayam</span>
        <span className="brand-name">
          Suka Rasa <em>Pak Ji</em>
        </span>
      </span>
    </a>
  );
}
