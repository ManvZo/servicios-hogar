import { useState, useEffect } from 'react';
import axios from 'axios';
import Header from '../components/Header';

export default function Admin(){
  const [pass, setPass] = useState('');
  const [authorized, setAuthorized] = useState(false);
  const [requests, setRequests] = useState([]);

  useEffect(()=>{ if(authorized) loadRequests() }, [authorized]);

  const loadRequests = async ()=>{
    const res = await axios.get('/api/admin/requests', { headers: { 'x-admin-token': process.env.NEXT_PUBLIC_ADMIN_API_TOKEN } });
    setRequests(res.data);
  }

  return (
    <div>
      <Header />
      <main className="max-w-5xl mx-auto p-6">
        {!authorized ? (
          <div className="bg-white p-6 rounded shadow">
            <h3 className="text-xl font-semibold">Admin — Iniciar sesión</h3>
            <input placeholder="Contraseña (front)" value={pass} onChange={e=>setPass(e.target.value)} className="p-3 border rounded mt-3" />
            <button onClick={()=>{ if(pass===process.env.NEXT_PUBLIC_ADMIN_PASS) setAuthorized(true); else alert('Contraseña incorrecta') }} className="bg-blue-600 text-white p-3 rounded mt-3">Entrar</button>
          </div>
        ) : (
          <div>
            <h2 className="text-2xl font-semibold mb-4">Solicitudes</h2>
            <div className="bg-white p-4 rounded shadow">
              {requests.length===0 ? <p>No hay solicitudes</p> : (
                <table className="w-full text-left">
                  <thead><tr><th>Nombre</th><th>Tel</th><th>Servicio</th><th>Estado</th></tr></thead>
                  <tbody>
                    {requests.map(r => (
                      <tr key={r.id}><td>{r.name}</td><td>{r.phone}</td><td>{r.service}</td><td>{r.status}</td></tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
