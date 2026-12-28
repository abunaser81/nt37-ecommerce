'use client';
import {useStore,tk} from '../context/StoreContext';
import {useState} from 'react';
import ProductCard from './ProductCard';

export function Wishlist(){const s=useStore();if(!s.user)return <Auth/>;return <><h1>My Wishlist</h1><div className="grid">{s.products.filter(p=>s.wish.includes(p.id)).map(p=><ProductCard key={p.id} p={p}/>)}</div>{!s.wish.length&&<p>Wishlist is empty.</p>}</>}

// Orders/Profile are reachable after login, or after placing an order as a guest.
export function Orders(){
  const s=useStore();
  if(!s.user&&!(s.orders&&s.orders.length))return <Auth/>;
  return <><h1>My Orders</h1>{s.orders.map(o=><div className="card" key={o.id} style={{marginBottom:12}}><div className="row between"><b>{o.id}</b><span className="badge">{o.status}</span></div><p>{o.date} · {o.payment} · {o.district}</p>{(o.items||[]).map((x,i)=><p key={i}>{x.name} × {x.qty} — {tk(x.price*x.qty)}</p>)}<b>Total {tk(o.total)}</b></div>)}{!s.orders.length&&<p>No orders yet.</p>}</>;
}

export function Auth(){const s=useStore();const [mode,setMode]=useState('login');const signup=mode==='signup';return <section className="card" style={{maxWidth:520,margin:'30px auto'}}><h1>{signup?'Create account':'Login'}</h1>{signup&&<><label>Name</label><input value={s.auth.name} onChange={e=>s.setAuth({...s.auth,name:e.target.value})}/></>}<label>Email</label><input value={s.auth.email} onChange={e=>s.setAuth({...s.auth,email:e.target.value})}/><label>Password</label><input type="password" value={s.auth.pass} onChange={e=>s.setAuth({...s.auth,pass:e.target.value})}/><button onClick={signup?s.signup:s.login}>{signup?'Create Account':'Login'}</button><p>{signup?'Already have an account? ':'New to NT37? '}<a href="#" onClick={e=>{e.preventDefault();setMode(signup?'login':'signup')}}>{signup?'Login':'Create account'}</a></p><p>Demo admin: admin@nt37.com / admin123</p></section>}

export function Profile(){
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
