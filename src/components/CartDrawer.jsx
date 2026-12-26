import { useEffect, useRef, useState } from 'react';
import {
  Check,
  CupSoda,
  Info,
  LoaderCircle,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { BowlMark } from './Logo.jsx';
import {
  buildOrderMessage,
  buildWhatsAppUrl,
  createLocalOrderId,
  formatRupiah,
  formatWhatsAppDisplay,
  orderTypeLabel,
} from '../lib/format.js';

export default function CartDrawer({
  cartItems,
  total,
  info,
  onClose,
  onInc,
  onDec,
  onRemove,
  onOrderSuccess,
}) {
  const [step, setStep] = useState('cart');
  const [successData, setSuccessData] = useState(null);
  const [name, setName] = useState('');
  const [orderType, setOrderType] = useState('bungkus');
  const [tableNumber, setTableNumber] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const drawerRef = useRef(null);
  const closeButtonRef = useRef(null);
  const nameInputRef = useRef(null);
  const successButtonRef = useRef(null);
  const onCloseRef = useRef(onClose);

  const itemCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const waDisplay = formatWhatsAppDisplay(info.whatsapp);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // Kunci scroll, fokus awal, Esc, dan focus trap selama drawer terbuka.
  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current?.();
        return;
      }
      if (event.key !== 'Tab') return;

      const drawer = drawerRef.current;
      if (!drawer) return;
      const focusable = Array.from(
        drawer.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, []);

  useEffect(() => {
    if (step === 'success') successButtonRef.current?.focus();
  }, [step]);

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting) return;

    const cleanName = name.trim().replace(/\s+/g, ' ');
    if (cleanName.length < 2) {
      setError('Nama pemesan minimal 2 karakter, ya.');
      nameInputRef.current?.focus();
      return;
    }
    if (cartItems.length === 0) return;

    setError('');
    setSubmitting(true);

    // Buka tab lebih dulu (masih di dalam gesture klik) supaya tidak diblokir popup blocker.
    let waWindow = null;
    try {
      waWindow = window.open('', '_blank');
      if (waWindow) {
        waWindow.opener = null;
        waWindow.document.title = 'Menyiapkan WhatsApp…';
        waWindow.document.body.style.cssText =
          'margin:0;min-height:100vh;display:grid;place-items:center;background:#FBF4E4;color:#1B3B2B;font:600 18px system-ui,sans-serif;text-align:center;padding:24px;';
        waWindow.document.body.textContent = 'Menyiapkan pesan untuk Suka Rasa Pak Ji…';
      }
    } catch {
      waWindow = null;
    }

    const cleanTable = orderType === 'dine-in' ? tableNumber.trim() : '';
    const cleanNotes = notes.trim().replace(/\s+/g, ' ');

    let orderId = createLocalOrderId();
    let saved = false;

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 6000);
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          customerName: cleanName,
          orderType,
          tableNumber: cleanTable,
          notes: cleanNotes,
          items: cartItems.map((item) => ({ id: item.id, qty: item.qty })),
        }),
      });
      const payload = await response.json().catch(() => null);
      if (response.ok && payload?.ok && payload.order?.id) {
        orderId = payload.order.id;
        saved = true;
      }
    } catch {
      // Website tetap bisa dipakai walau server sedang offline: lanjut lewat WhatsApp.
    } finally {
      window.clearTimeout(timeout);
    }

    const message = buildOrderMessage({
      orderId,
      customerName: cleanName,
      orderType,
      tableNumber: cleanTable,
      notes: cleanNotes,
      items: cartItems,
      total,
      info,
    });
    const waUrl = buildWhatsAppUrl(info.whatsapp, message);

    try {
      if (waWindow && !waWindow.closed) {
        waWindow.location.href = waUrl;
      }
    } catch {
      /* kalau tab gagal diarahkan, tombol di layar sukses tetap bisa dipakai */
    }

    setSuccessData({ orderId, waUrl, saved, name: cleanName, orderType, total, itemCount });
    setSubmitting(false);
    setStep('success');
    onOrderSuccess();
  }

  return (
    <div className="drawer-root">
      <div className="drawer-backdrop" aria-hidden="true" onMouseDown={onClose} />

      <aside
        className="drawer"
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
      >
        <div className="drawer-head">
          <div>
            <span className="drawer-eyebrow">
              {step === 'success' ? 'Pesanan siap' : itemCount > 0 ? `${itemCount} item di keranjang` : 'Keranjang'}
            </span>
            <h2 id="drawer-title">{step === 'success' ? 'Terima kasih!' : 'Siap dipesan?'}</h2>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Tutup keranjang pesanan"
            ref={closeButtonRef}
          >
            <X size={22} aria-hidden="true" />
          </button>
        </div>

        {step === 'success' && successData ? (
          <div className="drawer-success">
            <span className="success-badge">
              <Check size={34} strokeWidth={2.8} aria-hidden="true" />
            </span>
            <h3>Pesanan siap dikirim!</h3>
            <p>
              {successData.saved
                ? 'Pesananmu sudah tercatat. Lanjutkan konfirmasi lewat WhatsApp, ya.'
                : 'Pesananmu sudah disiapkan. Lanjutkan lewat WhatsApp untuk konfirmasi.'}
            </p>

            <dl className="success-summary">
              <div>
                <dt>Kode pesanan</dt>
                <dd>{successData.orderId}</dd>
              </div>
              <div>
                <dt>Nama</dt>
                <dd>{successData.name}</dd>
              </div>
              <div>
                <dt>Tipe</dt>
                <dd>{orderTypeLabel(successData.orderType)}</dd>
              </div>
              <div>
                <dt>Total ({successData.itemCount} item)</dt>
                <dd>{formatRupiah(successData.total)}</dd>
              </div>
            </dl>

            <a
              href={successData.waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary btn--lg btn--block"
              ref={successButtonRef}
            >
              <MessageCircle size={19} aria-hidden="true" />
              Buka WhatsApp
            </a>
            <button type="button" className="btn btn--ghost btn--block" onClick={onClose}>
              Selesai
            </button>
            <p className="success-note">
              Jika WhatsApp tidak terbuka otomatis, tekan tombol &ldquo;Buka WhatsApp&rdquo;
              di atas.
            </p>
          </div>
        ) : cartItems.length === 0 ? (
          <div className="drawer-empty">
            <span className="empty-bowl">
              <BowlMark size={62} />
            </span>
            <h3>Keranjang masih kosong</h3>
            <p>Belum ada yang dipilih. Yuk, mulai dari bubur andalan atau minuman segar.</p>
            <a href="#menu" className="btn btn--primary" onClick={onClose}>
              <ShoppingBag size={18} aria-hidden="true" />
              Pilih Menu
            </a>
          </div>
        ) : (
          <form className="drawer-form" onSubmit={handleSubmit} noValidate>
            <div className="drawer-body">
              <ul className="cart-list" aria-label="Daftar pesanan">
                {cartItems.map((item) => (
                  <li className="cart-item" key={item.id}>
                    <span className="cart-thumb">
                      {item.image ? (
                        <img src={item.image} alt="" width="64" height="64" loading="lazy" />
                      ) : item.category === 'minuman' ? (
                        <CupSoda size={25} aria-hidden="true" />
                      ) : (
                        <BowlMark size={28} />
                      )}
                    </span>

                    <div className="cart-item-main">
                      <div className="cart-item-top">
                        <h3>{item.name}</h3>
                        <button
                          type="button"
                          className="cart-remove"
                          onClick={() => onRemove(item.id)}
                          aria-label={`Hapus ${item.name} dari pesanan`}
                        >
                          <Trash2 size={16} aria-hidden="true" />
                        </button>
                      </div>
                      <span className="cart-unit">{formatRupiah(item.price)} / porsi</span>
                      <div className="cart-item-bottom">
                        <div className="qty" role="group" aria-label={`Jumlah ${item.name}`}>
                          <button
                            type="button"
                            onClick={() => onDec(item.id)}
                            aria-label={`Kurangi jumlah ${item.name}`}
                          >
                            <Minus size={14} strokeWidth={2.6} aria-hidden="true" />
                          </button>
                          <span aria-live="polite">{item.qty}</span>
                          <button
                            type="button"
                            onClick={() => onInc(item.id)}
                            aria-label={`Tambah jumlah ${item.name}`}
                          >
                            <Plus size={14} strokeWidth={2.6} aria-hidden="true" />
                          </button>
                        </div>
                        <strong className="cart-subtotal">{formatRupiah(item.subtotal)}</strong>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="checkout">
                <div className="field">
                  <span className="field-label" id="order-type-label">
                    Tipe pesanan
                  </span>
                  <div className="segmented" role="group" aria-labelledby="order-type-label">
                    <button
                      type="button"
                      className={orderType === 'dine-in' ? 'is-active' : ''}
                      aria-pressed={orderType === 'dine-in'}
                      onClick={() => setOrderType('dine-in')}
                    >
                      Dine In
                    </button>
                    <button
                      type="button"
                      className={orderType === 'bungkus' ? 'is-active' : ''}
                      aria-pressed={orderType === 'bungkus'}
                      onClick={() => setOrderType('bungkus')}
                    >
                      Bungkus
                    </button>
                  </div>
                </div>

                <div className={`form-row ${orderType === 'dine-in' ? '' : 'form-row--single'}`}>
                  <label className="field" htmlFor="cart-name">
                    <span className="field-label">
                      Nama pemesan <em>*</em>
                    </span>
                    <input
                      id="cart-name"
                      ref={nameInputRef}
                      type="text"
                      value={name}
                      onChange={(event) => {
                        setName(event.target.value);
                        if (error) setError('');
                      }}
                      placeholder="Contoh: Rina"
                      autoComplete="name"
                      maxLength={60}
                      aria-invalid={error ? 'true' : 'false'}
                      aria-describedby={error ? 'cart-name-error' : undefined}
                    />
                  </label>

                  {orderType === 'dine-in' && (
                    <label className="field" htmlFor="cart-table">
                      <span className="field-label">
                        No. meja <small>(opsional)</small>
                      </span>
                      <input
                        id="cart-table"
                        type="text"
                        value={tableNumber}
                        onChange={(event) => setTableNumber(event.target.value)}
                        placeholder="Contoh: 4"
                        maxLength={20}
                      />
                    </label>
                  )}
                </div>

                {error && (
                  <p className="form-error" id="cart-name-error" role="alert">
                    {error}
                  </p>
                )}

                <label className="field" htmlFor="cart-notes">
                  <span className="field-label">
                    Catatan <small>(opsional)</small>
                  </span>
                  <textarea
                    id="cart-notes"
                    rows="2"
                    value={notes}
                    onChange={(event) => setNotes(event.target.value)}
                    placeholder="Contoh: tanpa seledri, sambal dipisah"
                    maxLength={240}
                  />
                </label>
              </div>
            </div>

            <div className="drawer-foot">
              <div className="total-row">
                <span>
                  Total <small>({itemCount} item)</small>
                </span>
                <strong>{formatRupiah(total)}</strong>
              </div>
              <p className="foot-note">
                <Info size={14} aria-hidden="true" />
                {info.orderNote} Pesanan dikirim ke WhatsApp {waDisplay} untuk konfirmasi.
              </p>
              <button
                type="submit"
                className="btn btn--primary btn--lg btn--block wa-submit"
                disabled={submitting}
              >
                {submitting ? (
                  <LoaderCircle size={19} className="spin" aria-hidden="true" />
                ) : (
                  <MessageCircle size={19} aria-hidden="true" />
                )}
                {submitting ? 'Menyiapkan Pesanan…' : 'Kirim Pesanan via WhatsApp'}
              </button>
            </div>
          </form>
        )}
      </aside>
    </div>
  );
}
