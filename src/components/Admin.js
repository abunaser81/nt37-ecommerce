'use client';
import {useState} from 'react';
import {useStore,tk} from '../context/StoreContext';
import AdminProducts from './AdminProducts';
import AdminOrders from './AdminOrders';
import AdminUsers from './AdminUsers';
import AdminCoupons from './AdminCoupons';
import AdminReports from './AdminReports';

export default function Admin(){
  const s=useStore();
  const [tab,setTab]=useState('products');
  const [np,setNp]=useState({name:'',category:'Electronics',price:'',old:'',stock:'10',img:'',desc:''});
  const [nc,setNc]=useState({code:'',off:'10',min:'1000'});
  if(!s.user||s.user.role!=='admin')return <p>Admin login required.</p>;
  const revenue=s.orders.reduce((a,o)=>a+o.total,0);
  return <>
    <h1>Admin Dashboard</h1>
    <div className="stats"><div className="stat">Revenue<b><br/>{tk(revenue)}</b></div><div className="stat">Orders<b><br/>{s.orders.length}</b></div><div className="stat">Products<b><br/>{s.products.length}</b></div><div className="stat">Users<b><br/>{s.users.length}</b></div></div>
    <div className="tabs">{['products','orders','users','coupons','reports'].map(t=><button key={t} className={tab===t?'on':''} onClick={()=>setTab(t)}>{t}</button>)}</div>
    {tab==='products'&&<AdminProducts s={s} np={np} setNp={setNp}/>}
    {tab==='orders'&&<AdminOrders s={s}/>}
    {tab==='users'&&<AdminUsers s={s}/>}
    {tab==='coupons'&&<AdminCoupons s={s} nc={nc} setNc={setNc}/>}
    {tab==='reports'&&<AdminReports s={s} revenue={revenue}/>}
  </>;
}
