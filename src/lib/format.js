export function formatRupiah(value) {
  const number = Number(value) || 0;
  return `Rp${new Intl.NumberFormat('id-ID').format(number)}`;
}

export function formatNumber(value) {
  return new Intl.NumberFormat('id-ID').format(Number(value) || 0);
}

export function orderTypeLabel(type) {
  return type === 'dine-in' ? 'Dine In' : 'Bungkus';
}

export function buildOrderMessage({ orderId, customerName, orderType, tableNumber, notes, items, total, info }) {
  const lines = [
    `Halo ${info.brand}, saya mau pesan:`,
    '',
    ...items.map(
      (item, index) => `${index + 1}. ${item.name} x${item.qty} — ${formatRupiah(item.price * item.qty)}`,
    ),
    '',
    `Total: ${formatRupiah(total)}`,
    `Nama: ${customerName}`,
    `Tipe pesanan: ${orderTypeLabel(orderType)}`,
  ];

  if (orderType === 'dine-in' && tableNumber) {
    lines.push(`No. meja: ${tableNumber}`);
  }
  if (notes) {
    lines.push(`Catatan: ${notes}`);
  }
  lines.push('', `Kode pesanan: ${orderId}`);
  lines.push('Terima kasih! 🙏');
  return lines.join('\n');
}

export function buildWhatsAppUrl(number, message) {
  const digits = String(number || '').replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/**
 * Menampilkan nomor WhatsApp dalam format lokal yang mudah dibaca.
 * Contoh: 62895710245010 -> 0895-7102-45010.
 */
export function formatWhatsAppDisplay(number) {
  let local = String(number || '').replace(/\D/g, '');
  if (local.startsWith('62')) local = `0${local.slice(2)}`;
  if (local.length > 8) {
    const head = local.slice(0, 4);
    const middle = local.slice(4, 8);
    const tail = local.slice(8);
    return tail ? `${head}-${middle}-${tail}` : `${head}-${middle}`;
  }
  return local;
}

export function createLocalOrderId() {
  const time = Date.now().toString(36).slice(-5).toUpperCase();
  const random = Math.floor(Math.random() * 90 + 10);
  return `SR-${time}${random}`;
}
