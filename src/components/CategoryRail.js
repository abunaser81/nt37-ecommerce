'use client';

const cats=[['📱','Phones','Electronics'],['💻','Laptops','Electronics'],['👗','Fashion','Fashion'],['🏠','Home','Home & Living'],['💄','Beauty','Beauty'],['⌚','Watches','Fashion'],['🎧','Audio','Electronics'],['⚽','Sports','Sports']];

export default function CategoryRail({onCategory}){return <section className="section"><h2>Shop by Category</h2><div className="cat-rail">{cats.map(c=><a key={c[1]} href="#products" onClick={e=>{e.preventDefault();onCategory&&onCategory(c[2])}}><span className="em">{c[0]}</span>{c[1]}</a>)}</div></section>}
