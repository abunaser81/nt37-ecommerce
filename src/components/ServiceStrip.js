'use client';

const services=[['🚚','Fast Delivery','Dhaka 24h • Nationwide 2-4 days'],['🛡️','Buyer Protection','100% genuine products'],['💳','bKash & COD','Cash on delivery available'],['↩️','Easy Returns','7-day hassle-free returns']];

export default function ServiceStrip(){return <div className="premium-strip">{services.map(s=><article key={s[1]}><span className="ic">{s[0]}</span><span><b>{s[1]}</b><small>{s[2]}</small></span></article>)}</div>}
