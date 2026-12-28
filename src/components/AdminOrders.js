'use client';
import {tk} from '../context/StoreContext';

export default function AdminOrders({s}){return <table className="table"><tbody>{s.orders.map(o=><tr key={o.id}><td>{o.id}<br/>{o.name} · {o.phone}</td><td>{tk(o.total)}</td><td>{o.payment}</td><td><select value={o.status} onChange={e=>s.persist('orders',s.orders.map(x=>x.id===o.id?{...x,status:e.target.value}:x),s.setOrders)}>{['Pending','Confirmed','Shipped','Delivered','Cancelled'].map(x=><option key={x}>{x}</option>)}</select></td></tr>)}</tbody></table>}
