export function pickRandomVendor<T>(vendors: T[]): T {
  if (vendors.length === 0) {
    throw new Error('pickRandomVendor: lista vazia');
  }
  const index = Math.floor(Math.random() * vendors.length);
  return vendors[index] as T;
}

export function buildWhatsappUrl({ phone, message }: { phone: string; message?: string }): string {
  if (!/^\d{12,}$/.test(phone)) {
    throw new Error(
      `buildWhatsappUrl: phone inválido — esperado ≥12 dígitos numéricos, recebido "${phone}"`
    );
  }
  const base = `https://wa.me/${phone}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function resolveRandomVendorUrl(
  vendors: Array<{ whatsapp: string; mensagemPadrao: string }>
): string {
  const vendor = pickRandomVendor(vendors);
  return buildWhatsappUrl({ phone: vendor.whatsapp, message: vendor.mensagemPadrao });
}
