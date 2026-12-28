'use client';
import {useStore,tk} from '../context/StoreContext';
import Auth from './Auth';

export default function Profile(){
  const s=useStore();
  const hasOrder=Boolean(s.orders&&s.orders.length>0);
  if(!s.user&&!hasOrder)return <Auth/>;
  const mine=s.user?s.orders.filter(o=>!o.email||o.email===s.user.email||s.user.role==='admin'):s.orders;
  const latest=mine[0]||{};
  const name=s.user?.name||latest.name||latest.customer||'Guest customer';
  const email=s.user?.email||latest.email||'';
  return <section className="card yum-profile" style={{maxWidth:760,margin:'30px auto'}}>
    <span className="badge">👤 My Profile</span><h1>{name}</h1>
    {email&&<p><b>Email:</b> {email}</p>}
    <p><b>Role:</b> {s.user?.role||'customer'}</p>
    <div className="stats"><div className="stat"><b>{mine.length}</b><span>Orders</span></div><div className="stat"><b>{s.wish.length}</b><span>Wishlist</span></div><div className="stat"><b>{s.cart.length}</b><span>Cart items</span></div></div>
    {mine.length===0?<p>No orders yet.</p>:mine.slice(0,5).map(o=><div className="card" key={o.id}><b>{o.id}</b> · {o.status||'Pending'} · {tk(o.total)}</div>)}
    <div className="row"><button className="btn" onClick={()=>s.setView('orders')}>My Orders</button><button className="btn ghost" onClick={()=>s.setView('wishlist')}>Wishlist</button>{s.user?.role==='admin'&&<button className="btn ghost" onClick={()=>s.setView('admin')}>Admin</button>}{s.user?<button className="btn ghost" onClick={s.logout}>Logout</button>:<button className="btn ghost" onClick={()=>s.setView('auth')}>Login</button>}</div>
  </section>;
}
