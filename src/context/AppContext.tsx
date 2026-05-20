import React, { createContext, useContext, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { CartItem, Order, Product } from '../types';
import { effectivePrice } from '../utils/money';
import { readStorage, writeStorage } from '../utils/storage';

type Theme = 'light' | 'dark';
interface AppState {
  theme: Theme; toggleTheme: () => void;
  cart: CartItem[]; wishlist: string[]; compare: string[]; orders: Order[];
  isCustomer: boolean; isAdmin: boolean;
  loginCustomer: () => void; loginAdmin: () => void; logout: () => void;
  addToCart: (product: Product, qty?: number) => void; updateCartQty: (id:string, qty:number)=>void; removeFromCart:(id:string)=>void; clearCart:()=>void;
  toggleWishlist:(id:string)=>void; toggleCompare:(id:string)=>void; placeOrder:(order: Order)=>void;
  subtotal: number; cartCount: number;
}
const AppContext = createContext<AppState | null>(null);
export const AppProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>(() => readStorage('theme','dark'));
  const [cart, setCart] = useState<CartItem[]>(() => readStorage('cart', []));
  const [wishlist, setWishlist] = useState<string[]>(() => readStorage('wishlist', []));
  const [compare, setCompare] = useState<string[]>(() => readStorage('compare', []));
  const [orders, setOrders] = useState<Order[]>(() => readStorage('orders', []));
  const [role, setRole] = useState<'guest'|'customer'|'admin'>(() => readStorage('role','guest'));

  React.useEffect(()=>{ document.documentElement.classList.toggle('dark', theme === 'dark'); writeStorage('theme', theme); },[theme]);
  React.useEffect(()=>writeStorage('cart', cart),[cart]);
  React.useEffect(()=>writeStorage('wishlist', wishlist),[wishlist]);
  React.useEffect(()=>writeStorage('compare', compare),[compare]);
  React.useEffect(()=>writeStorage('orders', orders),[orders]);
  React.useEffect(()=>writeStorage('role', role),[role]);

  const subtotal = useMemo(()=>cart.reduce((s,i)=>s + effectivePrice(i.product.price, i.product.discountPrice)*i.quantity,0),[cart]);
  const cartCount = useMemo(()=>cart.reduce((s,i)=>s+i.quantity,0),[cart]);
  const addToCart = (product: Product, qty=1) => { setCart(prev => { const found = prev.find(i=>i.product.id===product.id); return found ? prev.map(i=>i.product.id===product.id ? {...i, quantity: Math.min(product.stock, i.quantity+qty)} : i) : [...prev,{product,quantity:qty}]; }); toast.success(`${product.name} added to cart`); };
  const updateCartQty = (id:string, qty:number) => setCart(prev=>prev.map(i=>i.product.id===id?{...i, quantity: Math.max(1, Math.min(i.product.stock, qty))}:i));
  const removeFromCart = (id:string) => { setCart(prev=>prev.filter(i=>i.product.id!==id)); toast.success('Item removed'); };
  const clearCart = () => setCart([]);
  const toggleWishlist = (id:string) => setWishlist(prev => prev.includes(id) ? prev.filter(x=>x!==id) : [...prev,id]);
  const toggleCompare = (id:string) => setCompare(prev => prev.includes(id) ? prev.filter(x=>x!==id) : prev.length >= 4 ? (toast.error('Compare up to 4 products'), prev) : [...prev,id]);
  const placeOrder = (order: Order) => { setOrders(prev=>[order,...prev]); clearCart(); toast.success('Order placed successfully'); };
  return <AppContext.Provider value={{ theme, toggleTheme:()=>setTheme(t=>t==='dark'?'light':'dark'), cart, wishlist, compare, orders, isCustomer:role==='customer', isAdmin:role==='admin', loginCustomer:()=>{setRole('customer');toast.success('Customer login successful');}, loginAdmin:()=>{setRole('admin');toast.success('Admin login successful');}, logout:()=>setRole('guest'), addToCart, updateCartQty, removeFromCart, clearCart, toggleWishlist, toggleCompare, placeOrder, subtotal, cartCount }}>{children}</AppContext.Provider>;
};
export const useApp = () => { const ctx = useContext(AppContext); if(!ctx) throw new Error('useApp must be used within AppProvider'); return ctx; };
