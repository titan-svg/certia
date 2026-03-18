'use client';

import { useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { BuildingIcon, MailIcon, PhoneIcon, LocationIcon, ArrowRightIcon, CheckCircleIcon, UserIcon } from '@/components/ui/Icons';

export default function ContactoPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navbar */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center">
                <BuildingIcon className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">Certia</span>
            </Link>
            <div className="flex items-center gap-4">
              <Link href="/precios" className="text-slate-600 hover:text-primary">Precios</Link>
              <Link href="/login"><Button variant="outline" size="sm">Iniciar Sesión</Button></Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div>
            <h1 className="text-4xl font-bold text-slate-900 mb-6">
              Hablemos sobre tu <span className="gradient-text">Proyecto</span>
            </h1>
            <p className="text-lg text-slate-500 mb-8">
              Completá el formulario y nuestro equipo se comunicará con vos para coordinar una demo personalizada de Certia.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MailIcon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">Email</h3>
                  <p className="text-slate-500">info@certia.com.ar</p>
                  <p className="text-slate-500">ventas@certia.com.ar</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <PhoneIcon className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">Teléfono</h3>
                  <p className="text-slate-500">+54 11 5555-0000</p>
                  <p className="text-slate-500">Lun - Vie: 9:00 - 18:00</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <LocationIcon className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">Oficina</h3>
                  <p className="text-slate-500">Av. Corrientes 1234, Piso 8</p>
                  <p className="text-slate-500">Buenos Aires, Argentina</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="card p-8">
            {!submitted ? (
              <>
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Solicitar Demo</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Nombre</label>
                      <input type="text" placeholder="Tu nombre" className="input-field" required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Apellido</label>
                      <input type="text" placeholder="Tu apellido" className="input-field" required />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                    <input type="email" placeholder="tu@email.com" className="input-field" required />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Teléfono</label>
                    <input type="tel" placeholder="+54 11 1234-5678" className="input-field" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Empresa</label>
                    <input type="text" placeholder="Nombre de tu empresa" className="input-field" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Tipo de Usuario</label>
                    <select className="input-field" required>
                      <option value="">Seleccioná una opción</option>
                      <option value="familia">Familia / Propietario</option>
                      <option value="constructora">Constructora</option>
                      <option value="desarrollador">Desarrollador Inmobiliario</option>
                      <option value="otro">Otro</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Mensaje</label>
                    <textarea
                      placeholder="Contanos sobre tu proyecto o consulta..."
                      className="input-field h-32"
                    ></textarea>
                  </div>

                  <Button type="submit" className="w-full">
                    Enviar Solicitud
                    <ArrowRightIcon className="w-5 h-5" />
                  </Button>
                </form>
              </>
            ) : (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircleIcon className="w-10 h-10 text-emerald-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">¡Mensaje Enviado!</h2>
                <p className="text-slate-500 mb-8">
                  Gracias por tu interés. Nuestro equipo se comunicará con vos en las próximas 24 horas hábiles.
                </p>
                <Link href="/">
                  <Button variant="outline">Volver al Inicio</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Link href="/" className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <BuildingIcon className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold">Certia</span>
          </Link>
          <p className="text-slate-400 text-sm">&copy; 2026 Certia. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
