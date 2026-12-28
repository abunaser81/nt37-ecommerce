'use client';

export default function AdminUsers({s}){return <table className="table"><tbody>{s.users.map((u,i)=><tr key={i}><td>{u.name}</td><td>{u.email}</td><td>{u.role}</td></tr>)}</tbody></table>}
