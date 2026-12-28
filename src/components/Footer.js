'use client';
import {useStore} from '../context/StoreContext';

export default function Footer(){
  const s=useStore();
  const showProfile=Boolean(s.user)||Boolean(s.orders&&s.orders.length>0);
  const go=v=>()=>s.setView(v);
  return <footer className="foot"><div className="wrap">
    <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:24}}>
      <div>
        <h2>NT37</h2>
        <p>Bangladesh online shopping — electronics, fashion, grocery, home, beauty and sports.</p>
        <p>COD · bKash · Nagad · Nationwide delivery</p>
      </div>
      <div>
        <h3>Owner &amp; Developer</h3>
        <p><b>Abu Bin Naser</b></p>
        <p>B.Sc in CSE</p>
        <p>Port City International University (PCIU)</p>
        <p>📍 Chattogram, Bangladesh</p>
      </div>
      <div>
        <h3>Contact</h3>
        <p>📞 <a href="tel:+8801832617081">01832617081</a></p>
        <p>✉️ <a href="mailto:abunaser50032@gmail.com">abunaser50032@gmail.com</a></p>
        <p>📍 Chattogram, Bangladesh</p>
      </div>
      <div>
        <h3>Quick Links</h3>
        <p><a href="#" onClick={e=>{e.preventDefault();go('home')();}}>Home</a></p>
        <p><a href="#" onClick={e=>{e.preventDefault();go('cart')();}}>Cart</a></p>
        <p>{showProfile
          ? <a href="#" onClick={e=>{e.preventDefault();go('profile')();}}>Profile</a>
          : <a href="#" onClick={e=>{e.preventDefault();go('auth')();}}>Login</a>}</p>
      </div>
    </div>
    <hr/>
    <p>© 2026 NT37 · Abu Bin Naser · B.Sc in CSE, PCIU · Chattogram, Bangladesh</p>
  </div></footer>;
}
