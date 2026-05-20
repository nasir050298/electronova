export type Category = 'E-Bike' | 'Mobile & Tablet' | 'Laptop' | 'PC & Components' | 'Audio' | 'Smart Home' | 'Accessories';
export type OrderStatus = 'Pending' | 'Confirmed' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled' | 'Returned';
export type PaymentStatus = 'Unpaid' | 'Paid' | 'Refunded';

export interface Spec { label: string; value: string; }
export interface Product {
  id: string; slug: string; name: string; brand: string; model: string; category: Category;
  price: number; discountPrice?: number; stock: number; rating: number; reviewCount: number;
  images: string[]; description: string; shortDescription: string; specs: Spec[]; tags: string[];
  isFeatured?: boolean; isNew?: boolean; isBestSeller?: boolean; deal?: boolean; warranty: string; datasheetUrl?: string;
}
export interface CartItem { product: Product; quantity: number; }
export interface Address { label: string; fullName: string; phone: string; email: string; address: string; city: string; area: string; }
export interface Order { id: string; date: string; items: CartItem[]; total: number; status: OrderStatus; paymentMethod: string; paymentStatus: PaymentStatus; address: Address; }
export interface Coupon { code: string; type: 'percentage' | 'fixed'; value: number; minOrder: number; active: boolean; }
export interface Banner { id: string; title: string; subtitle: string; image: string; buttonText: string; link: string; active: boolean; }
