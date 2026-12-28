'use client';
import {useStore} from '../context/StoreContext';
import {useState} from 'react';

export default function Auth(){const s=useStore();const [mode,setMode]=useState('login');const signup=mode==='signup';return <section className="card" style={{maxWidth:520,margin:'30px auto'}}><h1>{signup?'Create account':'Login'}</h1>{signup&&<><label>Name</label><input value={s.auth.name} onChange={e=>s.setAuth({...s.auth,name:e.target.value})}/></>}<label>Email</label><input value={s.auth.email} onChange={e=>s.setAuth({...s.auth,email:e.target.value})}/><label>Password</label><input type="password" value={s.auth.pass} onChange={e=>s.setAuth({...s.auth,pass:e.target.value})}/><button onClick={signup?s.signup:s.login}>{signup?'Create Account':'Login'}</button><p>{signup?'Already have an account? ':'New to NT37? '}<a href="#" onClick={e=>{e.preventDefault();setMode(signup?'login':'signup')}}>{signup?'Login':'Create account'}</a></p><p>Demo admin: admin@nt37.com / admin123</p></section>}
