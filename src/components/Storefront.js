'use client';
import {useStore} from '../context/StoreContext';
import Header from './Header';
import Home from './Home';
import ProductDetail from './ProductDetail';
import CartCheckout from './CartCheckout';
import Wishlist from './Wishlist';
import Orders from './Orders';
import Auth from './Auth';
import Profile from './Profile';
import Admin from './Admin';
import Portfolio from './Portfolio';
import Footer from './Footer';
export default function Storefront(){const s=useStore();const v=s.view;return <div><Header/><main className="wrap">{s.toast&&<div className="toast">{s.toast}</div>}{(v==='home'||!v)&&<Home/>}{(v==='wish'||v==='wishlist')&&<Wishlist/>}{(v==='cart'||v==='checkout')&&<CartCheckout/>}{v==='orders'&&<Orders/>}{v==='profile'&&<Profile/>}{(v==='auth'||v==='login'||v==='signup')&&<Auth/>}{v==='admin'&&<Admin/>}{v==='portfolio'&&<Portfolio/>}{v==='detail'&&<ProductDetail/>}</main><Footer/></div>}
