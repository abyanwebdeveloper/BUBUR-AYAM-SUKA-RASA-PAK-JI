import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowRight, Check, ShoppingBag } from 'lucide-react';
import { menu as fallbackMenu, defaultInfo } from '../shared/menu.js';
import { formatRupiah } from './lib/format.js';

import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Marquee from './components/Marquee.jsx';
import Features from './components/Features.jsx';
import MenuSection from './components/MenuSection.jsx';
import DrinksSection from './components/DrinksSection.jsx';
import HowToOrder from './components/HowToOrder.jsx';
import BoardSection from './components/BoardSection.jsx';
import FaqSection from './components/FaqSection.jsx';
import CtaSection from './components/CtaSection.jsx';
import Footer from './components/Footer.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import Lightbox from './components/Lightbox.jsx';
import SeoJsonLd from './components/SeoJsonLd.jsx';

const CART_STORAGE_KEY = 'sukarasa-pak-ji-cart-v1';

function readStoredCart() {
  if (typeof window === 'undefined') return {};
  try {
    const parsed = JSON.parse(window.localStorage.getItem(CART_STORAGE_KEY) || '{}');
    if (!parsed || typeof parsed !== 'object') return {};
    const validIds = new Set(fallbackMenu.map((item) => item.id));
    return Object.fromEntries(
      Object.entries(parsed).filter(
        ([id, qty]) => validIds.has(id) && Number.isInteger(qty) && qty > 0 && qty <= 50,
      ),
    );
  } catch {
    return {};
  }
}

export default function App() {
  const [items, setItems] = useState(fallbackMenu);
  const [info, setInfo] = useState(defaultInfo);
  const [cart, setCart] = useState(readStoredCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [lightbox, setLightbox] = useState(null);

  // Ambil menu & info terbaru dari API (fallback tetap memakai data lokal).
  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/menu', { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error('API offline'))))
      .then((payload) => {
        if (Array.isArray(payload?.menu) && payload.menu.length > 0) setItems(payload.menu);
        if (payload?.info) setInfo({ ...defaultInfo, ...payload.info });
      })
      .catch(() => {
        /* memakai data fallback dari shared/menu.js */
      });
    return () => controller.abort();
  }, []);

  // Simpan keranjang di localStorage.
  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      /* penyimpanan browser tidak tersedia */
    }
  }, [cart]);

  // Animasi muncul saat elemen masuk viewport.
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('.reveal'));
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -6% 0px' },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  // Hilangkan toast otomatis.
  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const cartItems = useMemo(
    () =>
      items
        .filter((item) => cart[item.id])
        .map((item) => ({
          ...item,
          qty: cart[item.id],
          subtotal: item.price * cart[item.id],
        })),
    [items, cart],
  );

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.qty, 0),
    [cartItems],
  );
  const total = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.subtotal, 0),
    [cartItems],
  );

  const addToCart = useCallback(
    (id) => {
      const item = items.find((entry) => entry.id === id);
      if (!item) return;
      setCart((previous) => ({
        ...previous,
        [id]: Math.min((previous[id] || 0) + 1, 50),
      }));
      setToast({ id: Date.now(), text: `${item.name} ditambahkan ke pesanan.` });
    },
    [items],
  );

  const increaseQty = useCallback((id) => {
    setCart((previous) => ({
      ...previous,
      [id]: Math.min((previous[id] || 0) + 1, 50),
    }));
  }, []);

  const decreaseQty = useCallback((id) => {
    setCart((previous) => {
      const nextQty = (previous[id] || 0) - 1;
      if (nextQty <= 0) {
        const next = { ...previous };
        delete next[id];
        return next;
      }
      return { ...previous, [id]: nextQty };
    });
  }, []);

  const removeFromCart = useCallback((id) => {
    setCart((previous) => {
      const next = { ...previous };
      delete next[id];
      return next;
    });
  }, []);

  const openCart = useCallback(() => setCartOpen(true), []);
  const closeCart = useCallback(() => setCartOpen(false), []);
  const handleOrderSuccess = useCallback(() => setCart({}), []);

  return (
    <div className="app">
      <a href="#menu" className="skip-link">
        Langsung ke menu
      </a>

      <SeoJsonLd items={items} info={info} />

      <Header info={info} cartCount={cartCount} onCartOpen={openCart} />

      <main>
        <Hero items={items} onQuickAdd={addToCart} />
        <Marquee />
        <Features />
        <MenuSection items={items} onAdd={addToCart} />
        <DrinksSection items={items} onAdd={addToCart} />
        <HowToOrder />
        <BoardSection info={info} onLightbox={setLightbox} />
        <FaqSection info={info} />
        <CtaSection info={info} />
      </main>

      <Footer info={info} />

      {cartCount > 0 && !cartOpen && (
        <div className="mobile-cart-bar">
          <button type="button" className="mobile-cart-button" onClick={openCart}>
            <span className="mobile-cart-icon">
              <ShoppingBag size={19} aria-hidden="true" />
              <span className="mobile-cart-count">{cartCount}</span>
            </span>
            <span className="mobile-cart-copy">
              <small>{cartCount} item dipilih</small>
              <strong>Lihat Pesanan</strong>
            </span>
            <span className="mobile-cart-total">
              {formatRupiah(total)}
              <ArrowRight size={17} aria-hidden="true" />
            </span>
          </button>
        </div>
      )}

      {cartOpen && (
        <CartDrawer
          cartItems={cartItems}
          total={total}
          info={info}
          onClose={closeCart}
          onInc={increaseQty}
          onDec={decreaseQty}
          onRemove={removeFromCart}
          onOrderSuccess={handleOrderSuccess}
        />
      )}

      {lightbox && <Lightbox image={lightbox} onClose={() => setLightbox(null)} />}

      {toast && (
        <div className="toast" role="status" key={toast.id}>
          <span className="toast-icon">
            <Check size={15} strokeWidth={3} aria-hidden="true" />
          </span>
          {toast.text}
        </div>
      )}
    </div>
  );
}
