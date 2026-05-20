import ProductCard from '../../components/product/ProductCard';
import { useApp } from '../../context/AppContext';
import { products } from '../../data/products';
export default function WishlistPage(){const {wishlist}=useApp();const list=products.filter(p=>wishlist.includes(p.id));return <div><h2 className="text-2xl font-black">Wishlist</h2><div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{list.map(p=><ProductCard key={p.id} product={p}/>)}</div>{!list.length&&<div className="card mt-6 p-8">No wishlist products yet.</div>}</div>}
