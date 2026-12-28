'use client';

export default function BrandRow(){return <section className="section"><h2>Official Brands</h2><div className="brand-row">{['Samsung','Xiaomi','Apple','Sony','LG','Walton','Singer','Aarong','Bata','Vision'].map(b=><span key={b}>{b}</span>)}</div></section>}
