'use client';
import {useStore} from '../context/StoreContext';
import ProductCard from './ProductCard';

export default function ProductCatalog(){const s=useStore();return <><div id="products" className="row between"><h2>🛍️ {s.cat} Products ({s.list.length})</h2><select style={{width:220}} value={s.sort} onChange={e=>s.setSort(e.target.value)}><option value="popular">Most Popular</option><option value="low">Price: Low to High</option><option value="high">Price: High to Low</option><option value="rating">Top Rated</option></select></div><div className="grid">{s.list.map(p=><ProductCard key={p.id} p={p}/>)}</div>{!s.list.length&&<p>No products found. Try another search.</p>}</>}
