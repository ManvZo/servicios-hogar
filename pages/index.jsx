import { useState } from "react";
import axios from "axios";
import Header from '../components/Header'
import Footer from '../components/Footer'

const services = ["Albañilería","Gasfitería","Electricidad","Pintura","Drywall","Otros"];

export default function Home() {
  const [form, setForm] = useState({ name:"", phone:"", email:"", service:"", description:"" });
  const [status, setStatus] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    try{
      const res = await axios.post('/api/solicitud', form);
      if(res.data.ok){ setStatus('ok'); setForm({ name:'', phone:'', email:'', service:'', description:'' }) }
      else setStatus('error');
    }catch(err){ setStatus('error') }
  }

  return (
    <div>
      <Header />
      <main className="max-w-5xl mx-auto p-6">
        <section className="grid md:grid-cols-2 gap-6 items-center">
          <div>
            <h2 className="text-3xl font-bold">Necesitas una solución para tu hogar?</h2>
            <p className="mt-3">Solicita tu servicio hoy mismo. Respuesta rápida y servicio garantizado.</p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {services.map(s=> (
                <div key={s} className="bg-white p-4 rounded shadow">
                  <h4 className="font-semibold">{s}</h4>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <h3 className="text-xl font-semibold mb-4">Solicitar servicio</h3>
            <form onSubmit={submit} className="grid gap-3">
              <input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}
                     placeholder="Tu nombre" className="p-3 border rounded" />
              <input required value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}
                     placeholder="Teléfono / WhatsApp" className="p-3 border rounded" />
              <input value={form.email} onChange={e=>setForm({...form,email:e.target.value})}
                     placeholder="Email (opcional)" className="p-3 border rounded" />
              <select required value={form.service} onChange={e=>setForm({...form,service:e.target.value})}
                      className="p-3 border rounded">
                <option value="">Selecciona un servicio</option>
                {services.map(s => <option key={s}>{s}</option>)}
              </select>
              <textarea value={form.description} onChange={e=>setForm({...form,description:e.target.value})}
                        placeholder="Describe tu necesidad" rows={4} className="p-3 border rounded" />
              <button className="bg-blue-600 text-white p-3 rounded">
                {status==='loading' ? 'Enviando...' : 'Enviar solicitud'}
              </button>
              {status==='ok' && <p className="text-green-600">Solicitud enviada. Te contactaremos pronto.</p>}
              {status==='error' && <p className="text-red-600">Error al enviar. Intenta de nuevo.</p>}
            </form>
          </div>
        </section>

        <section className="mt-12">
          <h3 className="text-2xl font-semibold mb-4">Portafolio</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded shadow">Proyecto 1</div>
            <div className="bg-white p-4 rounded shadow">Proyecto 2</div>
            <div className="bg-white p-4 rounded shadow">Proyecto 3</div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
