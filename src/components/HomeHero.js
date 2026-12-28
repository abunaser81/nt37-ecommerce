'use client';
import {useStore} from '../context/StoreContext';
import {BANNERS} from '../lib/seed';

export default function HomeHero(){const s=useStore();return <section className="hero"><span className="badge">✨ NT37 Premium · Bangladesh Online Shopping</span><h1>{BANNERS[s.banner][0]}</h1><p>{BANNERS[s.banner][1]}</p><div className="row">{BANNERS.map((b,i)=><button key={i} className={i===s.banner?'':'alt'} onClick={()=>s.setBanner(i)}>Banner {i+1}</button>)}<button className="alt" onClick={()=>{s.setCoupon('NT37');s.say('Coupon NT37 ready in cart')}}>🎟️ Use Coupon NT37</button></div></section>}
