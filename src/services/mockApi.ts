import { products, categories, brands, banners, coupons, reviews } from '../data/products';
import { Product } from '../types';
const delay = <T,>(value:T, ms=280) => new Promise<T>(res => setTimeout(()=>res(value), ms));
export const api = {
  products: () => delay(products),
  product: (slug: string) => delay(products.find(p => p.slug === slug)),
  categories: () => delay([...categories]),
  brands: () => delay([...brands]),
  banners: () => delay(banners),
  coupons: () => delay(coupons),
  reviews: () => delay(reviews),
  dashboard: () => delay({
    revenue: 68420, orders: 324, customers: 1280, products: products.length,
    monthly: [
      { month:'Jan', revenue:4200, orders:34 },{ month:'Feb', revenue:5400, orders:41 },{ month:'Mar', revenue:7200, orders:53 },
      { month:'Apr', revenue:6300, orders:48 },{ month:'May', revenue:9100, orders:69 },{ month:'Jun', revenue:11200, orders:76 }
    ],
    best: products.filter((p:Product)=>p.isBestSeller).slice(0,4),
    lowStock: products.filter(p=>p.stock <= 12).slice(0,5)
  })
};
