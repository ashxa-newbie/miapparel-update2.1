export type ProductCategory =
  | 'Sublim & Jersey'
  | 'Sablon & Kaos'
  | 'Cetak DTF & Polyflex'
  | 'Seragam & Kemeja'
  | 'Banner & Promosi'
  | 'Merchandise & Souvenir';

export interface SiteConfig {
  name: string;
  company: string;
  tagline: string;
  description: string;
  heroDescription: string;
  whatsapp: {
    number: string;
    display: string;
    messageTemplate: string;
  };
  email: string;
  address: string;
  googleMapsUrl?: string;
  instagram: {
    main: string;
    mainLink: string;
    dtf: string;
    dtfLink: string;
  };
  facebook: string;
  tiktok: string;
  shopee?: string;
  shopeeUrl?: string;
}

export interface CategoryInfo {
  id: ProductCategory;
  slug: string;
  label: string;
  shortDesc: string;
  items: string[];
  productCount: number;
}

export type Product = {
  id: number;
  name: string;
  category: ProductCategory;
  image: string;
  description: string;
  materials: string[];
  customOptions: string[];
  minOrder: string;
  eta: string;
  sizes: string[];
  price: string;
  featured?: boolean;
  specifications?: string[];
  orderGuide?: string[];
};

export type InquiryItem = {
  product: Product;
  quantity: number;
  selectedMaterial?: string;
  sizeOrLength?: string;
  customOptions?: string[];
  note?: string;
  designUrl?: string;
  designFileName?: string;
};

export type ProductionPhase = 'queue' | 'printing' | 'sewing' | 'shipping' | 'completed';

export interface OrderSample {
  orderId: string;
  customerName: string;
  productName: string;
  currentPhase: ProductionPhase;
  statusTitle: string;
}

export interface OrderTracking {
  orderId: string;
  customerName: string;
  teamName?: string;
  productName: string;
  quantity: number;
  orderDate: string;
  estimatedCompletion: string;
  currentPhase: ProductionPhase;
  phasePercentage: number;
  statusTitle: string;
  notes: string;
  details?: {
    material: string;
    model: string;
    collar?: string;
    sleeve?: string;
  };
  timeline: {
    phase: ProductionPhase;
    title: string;
    date: string;
    completed: boolean;
    current: boolean;
    description: string;
  }[];
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
  filters?: {
    category: ProductCategory | null;
    q: string | null;
    featured: boolean | null;
    sort: string;
    order: 'asc' | 'desc';
  };
}

export interface ApiSuccessResponse<T, M = Record<string, unknown>> {
  success: true;
  data: T;
  meta?: M;
}

export interface ApiErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
}

export interface HealthResponse {
  status: string;
  service: string;
  version: string;
  environment: string;
  timestamp: string;
  uptimeSeconds: number;
}
