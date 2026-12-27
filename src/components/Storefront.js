'use client';
import {useStore} from '../context/StoreContext';
import Header from './Header';
import Home from './Home';
import ProductDetail from './ProductDetail';
import CartCheckout from './CartCheckout';
import {Wishlist,Orders,Auth} from './Account';
import Admin from './Admin';
import Portfolio from './Portfolio';
import Footer from './Footer';
export default function Storefront(){const s=useStore();return <div><Header/><main className="wrap">{s.toast&&<div className="toast">{s.toast}</div>}{s.view==='home'&&<Home/>}{s.view==='wish'&&<Wishlist/>}{(s.view==='cart'||s.view==='checkout')&&<CartCheckout/>}{s.view==='orders'&&<Orders/>}{s.view==='auth'&&<Auth/>}{s.view==='portfolio'&&<Portfolio/>}{s.view==='admin'&&<Admin/>}</main><ProductDetail/><Footer/></div>}
