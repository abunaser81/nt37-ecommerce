'use client';
import {useStore} from '../context/StoreContext';

export default function Header(){
  const s=useStore();
  const go=v=>()=>s.setView(v);
  // Profile appears only after login, or after the customer has placed an order.
  // Before that the navbar shows a single Login button.
  const showProfile=Boolean(s.user)||Boolean(s.orders&&s.orders.length>0);
  return <>
    <div className="top"><div className="wrap"><span>🚚 Nationwide delivery · COD · bKash · Nagad</span><span>Hotline: 01832617081</span></div></div>
    <header><div className="wrap head">
      <div className="logo" onClick={go('home')}>NT<span>37</span></div>
      <div className="search"><input value={s.q} onChange={e=>s.setQ(e.target.value)} placeholder="Search products, brands and categories"/><button onClick={go('home')}>Search</button></div>
      <nav>
        <button onClick={go('home')}>Home</button>
        <button onClick={go('cart')}>🛒 Cart <b>{s.cart.reduce((a,c)=>a+c.qty,0)}</b></button>
        {showProfile
          ? <button onClick={go('profile')}>👤 Profile</button>
          : <button onClick={go('auth')}>Login</button>}
        {s.user?.role==='admin'&&<button onClick={go('admin')}>Admin</button>}
        {s.user&&<button onClick={s.logout}>Logout</button>}
      </nav>
    </div></header>
  </>;
}
