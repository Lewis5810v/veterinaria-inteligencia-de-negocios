import { useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import api from '../services/api';
import { ArrowRight, Package, ShoppingCart, RefreshCw, Users, Target, Award, Mail, Phone, MapPin } from 'lucide-react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Inicio() {
  const container = useRef(null);

  const { data: productos = [], isLoading } = useQuery({
    queryKey: ['productos-public'],
    queryFn: () => api.get('/api/consolidado/productos').then((r) => r.data),
  });

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.hero-title', { y: 60, opacity: 0, duration: 1, ease: 'power3.out' });
      gsap.from('.hero-subtitle', { y: 40, opacity: 0, duration: 1, delay: 0.3, ease: 'power3.out' });
      gsap.from('.hero-cta', { y: 30, opacity: 0, duration: 0.8, delay: 0.6, ease: 'power3.out' });

      gsap.from('.feature-card', {
        y: 80, opacity: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out',
        scrollTrigger: { trigger: '.features', start: 'top 75%' }
      });

      gsap.from('.section-title', {
        y: 40, opacity: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '.section-title', start: 'top 85%' }
      });

      gsap.from('.about-card', {
        y: 60, opacity: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out',
        scrollTrigger: { trigger: '.about-grid', start: 'top 80%' }
      });

      gsap.from('.contact-item', {
        x: -30, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: '.contact-section', start: 'top 80%' }
      });

      gsap.from('.contact-form', {
        x: 30, opacity: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '.contact-section', start: 'top 80%' }
      });
    });

    return () => mm.revert();
  }, { scope: container });

  return (
    <div ref={container}>
      <section id="inicio" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-indigo-800 to-purple-900" />
        <div
          className="absolute inset-0 opacity-20 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1920&q=80')" }}
        />
        <div className="relative z-10 text-center text-white px-6 max-w-4xl">
          <h1 className="hero-title text-6xl md:text-7xl font-bold mb-6 tracking-tight">
            Consolidado<span className="text-blue-400">.</span>
          </h1>
          <p className="hero-subtitle text-xl md:text-2xl mb-8 text-blue-100">
            Gestión centralizada de productos con sincronización automática entre bases de datos
          </p>
          <Link
            to="/login"
            className="hero-cta inline-flex items-center gap-2 bg-white text-blue-700 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition shadow-2xl"
          >
            Comenzar <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white text-sm animate-bounce">
          ↓ Desliza para ver más
        </div>
      </section>

      <section className="features py-20 max-w-6xl mx-auto px-6">
        <h2 className="section-title text-4xl font-bold text-center mb-12">Nuestras Características</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: <Package className="w-8 h-8 text-blue-600" />, color: 'blue', title: 'Catálogo Centralizado', desc: 'Productos de múltiples orígenes en un solo lugar' },
            { icon: <RefreshCw className="w-8 h-8 text-green-600" />, color: 'green', title: 'Sincronización Automática', desc: 'Los cambios se propagan a las bases de origen en tiempo real' },
            { icon: <ShoppingCart className="w-8 h-8 text-purple-600" />, color: 'purple', title: 'Catálogo de Productos', desc: 'Explora nuestra amplia variedad de productos disponibles' },
          ].map((f, i) => (
            <div key={i} className="feature-card text-center p-8 bg-white rounded-2xl shadow-lg border border-gray-100">
              <div className={`w-16 h-16 bg-${f.color}-100 rounded-full flex items-center justify-center mx-auto mb-4`}>
                {f.icon}
              </div>
              <h3 className="font-bold text-xl mb-2">{f.title}</h3>
              <p className="text-gray-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="productos" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="section-title text-4xl font-bold text-center mb-4">Nuestros Productos</h2>
          <p className="text-center text-gray-500 mb-12">Descubre nuestra colección de productos</p>
          {isLoading ? (
            <p className="text-center text-gray-400">Cargando productos...</p>
          ) : productos.length === 0 ? (
            <p className="text-center text-gray-400">No hay productos disponibles</p>
          ) : (
            <div id="productos-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {productos.slice(0, 9).map((p) => (
                <div key={p.idRegistro} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition group cursor-pointer">
                  <div className="h-48 bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                    <Package className="w-16 h-16 text-blue-400" />
                  </div>
                  <div className="p-6">
                    <h3 className="font-bold text-lg mb-2">{p.nomProducto}</h3>
                    <p className="text-gray-500 text-sm mb-4 line-clamp-2">{p.descripcion || 'Sin descripción'}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-blue-600">${p.precioUnitario?.toFixed(2)}</span>
                      <Link to="/login" className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition flex items-center gap-1">
                        <ShoppingCart className="w-4 h-4" /> Comprar
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
          {productos.length > 9 && (
            <div className="text-center mt-8">
              <Link to="/login" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium">
                Ver todos los productos <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
      </section>

      <section id="sobre-nosotros" className="py-20 max-w-6xl mx-auto px-6">
        <h2 className="section-title text-4xl font-bold text-center mb-4">Sobre Nosotros</h2>
        <p className="text-center text-gray-500 mb-12 max-w-2xl mx-auto">
          Somos una empresa dedicada a la gestión centralizada de productos, integrando información
          de múltiples bases de datos en un único punto de acceso.
        </p>
        <div className="about-grid grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: <Users className="w-8 h-8 text-blue-600" />, color: 'blue', title: 'Nuestro Equipo', desc: 'Profesionales dedicados al desarrollo de soluciones empresariales' },
            { icon: <Target className="w-8 h-8 text-green-600" />, color: 'green', title: 'Nuestra Misión', desc: 'Simplificar la gestión de datos en entornos distribuidos' },
            { icon: <Award className="w-8 h-8 text-purple-600" />, color: 'purple', title: 'Nuestros Valores', desc: 'Compromiso, innovación y excelencia técnica' },
          ].map((a, i) => (
            <div key={i} className="about-card text-center p-8 bg-white rounded-2xl shadow-lg">
              <div className={`w-16 h-16 bg-${a.color}-100 rounded-full flex items-center justify-center mx-auto mb-4`}>
                {a.icon}
              </div>
              <h3 className="font-bold text-xl mb-2">{a.title}</h3>
              <p className="text-gray-600 text-sm">{a.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contactanos" className="contact-section py-20 bg-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="section-title text-4xl font-bold text-center mb-4">Contáctanos</h2>
          <p className="text-center text-gray-500 mb-12">¿Tienes preguntas? Estamos aquí para ayudarte</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              {[
                { icon: <Mail className="w-6 h-6 text-blue-600" />, color: 'blue', label: 'Email', value: 'info@consolidado.com' },
                { icon: <Phone className="w-6 h-6 text-green-600" />, color: 'green', label: 'Teléfono', value: '+1 (809) 555-0100' },
                { icon: <MapPin className="w-6 h-6 text-purple-600" />, color: 'purple', label: 'Dirección', value: 'Santo Domingo, República Dominicana' },
              ].map((c, i) => (
                <div key={i} className="contact-item flex items-center gap-4 bg-white p-6 rounded-2xl shadow-lg">
                  <div className={`w-12 h-12 bg-${c.color}-100 rounded-full flex items-center justify-center`}>
                    {c.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold">{c.label}</h4>
                    <p className="text-gray-600">{c.value}</p>
                  </div>
                </div>
              ))}
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}

function ContactForm() {
  const [form, setForm] = useState({ nombre: '', email: '', mensaje: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('¡Mensaje enviado! Te contactaremos pronto.');
    setForm({ nombre: '', email: '', mensaje: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="contact-form bg-white p-8 rounded-2xl shadow-lg space-y-4">
      <h3 className="font-bold text-xl mb-4">Envíanos un mensaje</h3>
      <input
        className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        placeholder="Nombre"
        value={form.nombre}
        onChange={(e) => setForm({ ...form, nombre: e.target.value })}
        required
      />
      <input
        className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        required
      />
      <textarea
        className="w-full border p-3 rounded-lg h-32 focus:ring-2 focus:ring-blue-500 outline-none"
        placeholder="Mensaje"
        value={form.mensaje}
        onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
        required
      />
      <button className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition font-semibold">
        Enviar Mensaje
      </button>
    </form>
  );
}