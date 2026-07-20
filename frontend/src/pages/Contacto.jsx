import { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { toast } from 'sonner';

export default function Contacto() {
  const [form, setForm] = useState({ nombre: '', email: '', mensaje: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('¡Mensaje enviado! Te contactaremos pronto.');
    setForm({ nombre: '', email: '', mensaje: '' });
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold mb-8 text-center">Contáctanos</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-bold mb-4">Información de Contacto</h2>
          <div className="space-y-4">
            <p className="flex items-center gap-2 text-gray-700">
              <Mail className="w-5 h-5 text-blue-600" /> info@consolidado.com
            </p>
            <p className="flex items-center gap-2 text-gray-700">
              <Phone className="w-5 h-5 text-blue-600" /> +1 (809) 555-0100
            </p>
            <p className="flex items-center gap-2 text-gray-700">
              <MapPin className="w-5 h-5 text-blue-600" /> Santo Domingo, República Dominicana
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            className="w-full border p-3 rounded"
            placeholder="Nombre"
            value={form.nombre}
            onChange={(e) => setForm({ ...form, nombre: e.target.value })}
            required
          />
          <input
            className="w-full border p-3 rounded"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <textarea
            className="w-full border p-3 rounded h-32"
            placeholder="Mensaje"
            value={form.mensaje}
            onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
            required
          />
          <button className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700">
            Enviar Mensaje
          </button>
        </form>
      </div>
    </div>
  );
}
