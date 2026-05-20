import { Heart, GitCompare, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Product } from '../../types';
import { effectivePrice, money } from '../../utils/money';
import { useApp } from '../../context/AppContext';
import Stars from '../common/Stars';
export default function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, wishlist, toggleCompare, compare } = useApp();
  const price = effectivePrice(product.price, product.discountPrice);
  const discount = product.discountPrice ? Math.round(((product.price-product.discountPrice)/product.price)*100) : 0;
  return <motion.div whileHover={{ y:-6 }} className="card group overflow-hidden p-4">
    <div className="relative overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800">
      <Link to={`/product/${product.slug}`}><img src={product.images[0]} alt={product.name} className="aspect-square w-full object-cover transition duration-500 group-hover:scale-110" /></Link>
      <div className="absolute left-3 top-3 flex flex-col gap-2">{discount>0&&<span className="badge bg-rose-500 text-white">-{discount}%</span>}{product.isNew&&<span className="badge bg-emerald-500 text-white">New</span>}{product.stock<=10&&<span className="badge bg-amber-500 text-white">Low stock</span>}</div>
      <div className="absolute right-3 top-3 flex flex-col gap-2"><button onClick={()=>toggleWishlist(product.id)} className={`rounded-full p-2 backdrop-blur ${wishlist.includes(product.id)?'bg-rose-500 text-white':'bg-white/80 text-slate-700 dark:bg-slate-900/80 dark:text-slate-100'}`}><Heart className="h-4 w-4"/></button><button onClick={()=>toggleCompare(product.id)} className={`rounded-full p-2 backdrop-blur ${compare.includes(product.id)?'bg-brand-500 text-white':'bg-white/80 text-slate-700 dark:bg-slate-900/80 dark:text-slate-100'}`}><GitCompare className="h-4 w-4"/></button></div>
    </div>
    <div className="mt-4"><div className="flex items-center justify-between gap-2 text-sm text-slate-500"><span>{product.brand}</span><span className={product.stock>0?'text-emerald-600':'text-rose-500'}>{product.stock>0?'In stock':'Out of stock'}</span></div><Link to={`/product/${product.slug}`} className="mt-2 block text-lg font-bold hover:text-brand-500">{product.name}</Link><p className="mt-1 line-clamp-2 text-sm text-slate-500 dark:text-slate-400">{product.shortDescription}</p><div className="mt-3"><Stars rating={product.rating}/></div><div className="mt-4 flex items-center justify-between"><div><span className="text-xl font-black">{money(price)}</span>{product.discountPrice&&<span className="ml-2 text-sm text-slate-400 line-through">{money(product.price)}</span>}</div><button onClick={()=>addToCart(product)} className="rounded-2xl bg-slate-900 p-3 text-white transition hover:bg-brand-500 dark:bg-white dark:text-slate-900 dark:hover:bg-brand-400"><ShoppingCart className="h-4 w-4"/></button></div></div>
  </motion.div>
}
