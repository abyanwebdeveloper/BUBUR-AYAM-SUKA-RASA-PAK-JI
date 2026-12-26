import { useEffect, useRef, useState } from 'react';
import { Clock, Menu as MenuIcon, ShoppingBag, Sparkles, X } from 'lucide-react';
import Logo from './Logo.jsx';

const NAV_LINKS = [
  { id: 'beranda', href: '#beranda', label: 'Beranda' },
  { id: 'menu', href: '#menu', label: 'Menu' },
  { id: 'minuman', href: '#minuman', label: 'Minuman' },
  { id: 'cara-pesan', href: '#cara-pesan', label: 'Cara Pesan' },
  { id: 'faq', href: '#faq', label: 'FAQ' },
  { id: 'papan-menu', href: '#papan-menu', label: 'Papan Menu' },
];

const SECTION_OFFSET = 170;

export default function Header({ info, cartCount, onCartOpen }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('beranda');
  const progressRef = useRef(null);

  // Efek scroll: bayangan header, bilah progres baca, dan penanda bagian aktif.
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY || window.pageYOffset || 0;
      setScrolled(y > 16);

      const root = document.documentElement;
      const maxScroll = Math.max(0, root.scrollHeight - window.innerHeight);
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }

      // Bagian aktif = section terdekat di atas garis offset, bukan sekadar urutan menu.
      let current = NAV_LINKS[0].id;
      let closestTop = -Infinity;
      for (const link of NAV_LINKS) {
        const section = document.getElementById(link.id);
        if (!section) continue;
        const top = section.getBoundingClientRect().top;
        if (top <= SECTION_OFFSET && top > closestTop) {
          closestTop = top;
          current = link.id;
        }
      }
      setActiveId((previous) => (previous === current ? previous : current));
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 980) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  // Cegah halaman ikut bergulir saat menu mobile terbuka.
  // Kunci di <html>, bukan <body>: overflow:hidden pada body membuat header
  // sticky terlempar ke atas dokumen ketika menu dibuka dari posisi scroll jauh.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = 'hidden';
    return () => {
      root.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const handleCartClick = () => {
    setMenuOpen(false);
    onCartOpen();
  };

  return (
    <>
      <aside className="announcement" aria-label="Informasi jam buka dan pemesanan">
        <div className="container announcement-inner">
          <span className="announcement-item">
            <Clock size={14} aria-hidden="true" />
            {info.hours}
          </span>
          <span className="announcement-center">
            <Sparkles size={14} aria-hidden="true" />
            Bubur hangat, kuah gurih, harga bersahabat.
          </span>
          <a className="announcement-link" href="#menu">
            Pesan sekarang
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </aside>

      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container nav">
          <Logo info={info} />

          <nav className="desktop-nav" aria-label="Navigasi utama">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`nav-link ${isActive ? 'is-active' : ''}`}
                  aria-current={isActive ? 'location' : undefined}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="nav-actions">
            <button type="button" className="cart-button" onClick={handleCartClick}>
              <ShoppingBag size={18} aria-hidden="true" />
              <span className="cart-button-label">Pesanan</span>
              <span className={`cart-count ${cartCount > 0 ? 'has-items' : ''}`} key={cartCount}>
                {cartCount}
              </span>
              <span className="sr-only"> item di keranjang</span>
            </button>

            <button
              type="button"
              className="menu-toggle"
              aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={22} aria-hidden="true" /> : <MenuIcon size={22} aria-hidden="true" />}
            </button>
          </div>
        </div>

        <span className="scroll-progress" aria-hidden="true">
          <span className="scroll-progress-bar" ref={progressRef} />
        </span>

        {menuOpen && (
          <div className="mobile-nav-wrap" id="mobile-nav">
            <nav className="mobile-nav container" aria-label="Navigasi mobile">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    className={`mobile-nav-link ${isActive ? 'is-active' : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={closeMenu}
                  >
                    {link.label}
                  </a>
                );
              })}
              <div className="mobile-nav-cta">
                <a href="#menu" className="btn btn--primary btn--block" onClick={closeMenu}>
                  <ShoppingBag size={18} aria-hidden="true" />
                  Mulai Pesan
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>

      {menuOpen && <button type="button" className="mobile-nav-backdrop" aria-label="Tutup menu" onClick={closeMenu} />}
    </>
  );
}
