'use client';
import {useStore} from '../context/StoreContext';
import ProductCard from './ProductCard';
import Auth from './Auth';

export default function Wishlist(){const s=useStore();if(!s.user)return <Auth/>;return <><h1>My Wishlist</h1><div className="grid">{s.products.filter(p=>s.wish.includes(p.id)).map(p=><ProductCard key={p.id} p={p}/>)}</div>{!s.wish.length&&<p>Wishlist is empty.</p>}</>}
