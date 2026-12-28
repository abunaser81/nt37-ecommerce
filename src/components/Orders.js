'use client';
import {useStore,tk} from '../context/StoreContext';
import Auth from './Auth';

// Orders remain available after login or after a guest places an order.
export default function Orders(){
  const s=useStore();
  if(!s.user&&!(s.orders&&s.orders.length))return <Auth/>;
  return <><h1>My Orders</h1>{s.orders.map(o=><div className="card" key={o.id} style={{marginBottom:12}}><div className="row between"><b>{o.id}</b><span className="badge">{o.status}</span></div><p>{o.date} · {o.payment} · {o.district}</p>{(o.items||[]).map((x,i)=><p key={i}>{x.name} × {x.qty} — {tk(x.price*x.qty)}</p>)}<b>Total {tk(o.total)}</b></div>)}{!s.orders.length&&<p>No orders yet.</p>}</>;
}
