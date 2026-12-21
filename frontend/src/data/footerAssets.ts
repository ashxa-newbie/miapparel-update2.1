export interface FooterAssetItem {
  name: string;
  image: string;
  alt: string;
}

export const paymentMethods: FooterAssetItem[] = [
  {
    name: 'BCA',
    image: '/assets/payment/bca.svg',
    alt: 'Logo BCA',
  },
  {
    name: 'Mandiri',
    image: '/assets/payment/mandiri.svg',
    alt: 'Logo Bank Mandiri',
  },
  {
    name: 'BRI',
    image: '/assets/payment/bri.svg',
    alt: 'Logo Bank BRI',
  },
  {
    name: 'QRIS',
    image: '/assets/payment/qris.svg',
    alt: 'Logo QRIS',
  },
  {
    name: 'Cash Workshop',
    image: '/assets/payment/cash-workshop.svg',
    alt: 'Pembayaran tunai di workshop',
  },
];

export const shippingPartners: FooterAssetItem[] = [
  {
    name: 'J&T Cargo',
    image: '/assets/shipping/jnt-cargo.svg',
    alt: 'Logo J&T Cargo',
  },
  {
    name: 'JNE',
    image: '/assets/shipping/jne.svg',
    alt: 'Logo JNE',
  },
  {
    name: 'SiCepat',
    image: '/assets/shipping/sicepat.svg',
    alt: 'Logo SiCepat',
  },
  {
    name: 'Instant Courier',
    image: '/assets/shipping/instant-courier.svg',
    alt: 'Instant Courier',
  },
  {
    name: 'Ambil di Workshop',
    image: '/assets/shipping/pickup-workshop.svg',
    alt: 'Ambil pesanan di workshop',
  },
];
