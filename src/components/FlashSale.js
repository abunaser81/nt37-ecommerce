'use client';
import {useStore} from '../context/StoreContext';
import ProductCard from './ProductCard';

export default function FlashSale(){const s=useStore();return <section className="flash"><div className="row between"><h2>⚡ Flash Sale</h2><b>Ends in {s.left}</b></div><div className="grid">{s.products.filter(p=>p.flash).slice(0,4).map(p=><ProductCard key={p.id} p={p}/>)}</div></section>}
