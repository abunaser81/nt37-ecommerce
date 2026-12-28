'use client';
import {useStore} from '../context/StoreContext';
import {CATEGORIES} from '../lib/seed';

export default function ProductCategories(){const s=useStore();return <div className="cats">{CATEGORIES.map(c=><button key={c} className={s.cat===c?'on':''} onClick={()=>s.setCat(c)}>{c}</button>)}</div>}
