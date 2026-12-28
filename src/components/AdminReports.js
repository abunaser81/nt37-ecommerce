'use client';
import {CATEGORIES} from '../lib/seed';
import {tk} from '../context/StoreContext';

export default function AdminReports({s,revenue}){return <section className="card"><h3>Sales Report</h3><p>Total revenue {tk(revenue)} · Orders {s.orders.length} · Average order {tk(s.orders.length?Math.round(revenue/s.orders.length):0)}</p>{CATEGORIES.slice(1).map(c=>{const n=s.products.filter(p=>p.category===c).length;return <div key={c}><p>{c}: {n} products</p><div className="bar"><i style={{width:(n*25)+'%'}}></i></div></div>})}<h3>Order status</h3>{['Pending','Confirmed','Shipped','Delivered','Cancelled'].map(x=><p key={x}>{x}: {s.orders.filter(o=>o.status===x).length}</p>)}</section>}
