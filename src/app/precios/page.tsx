'use client';

import Link from 'next/link';
import Button from '@/components/ui/Button';
import { BuildingIcon, CheckCircleIcon, ArrowRightIcon, ArrowLeftIcon } from '@/components/ui/Icons';
import { pricingPlans, formatCurrency } from '@/data/mockData';

export default function PreciosPage() {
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
              <Link href="/login"><Button variant="outline" size="sm">Iniciar Sesión</Button></Link>
              <Link href="/contacto"><Button size="sm">Solicitar Demo</Button></Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-primary py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Planes y Precios</h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Soluciones flexibles para familias, constructoras y administradores
          </p>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16 -mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, i) => (
              <div key={i} className={`card p-8 ${plan.popular ? 'border-2 border-primary shadow-xl relative scale-105' : ''}`}>
                {plan.popular && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 badge badge-primary px-4 py-1">
                    Más Popular
                  </span>
                )}
                <h3 className="text-2xl font-bold text-slate-900 mb-2">{plan.name}</h3>
                <p className="text-slate-500 mb-6">{plan.description}</p>
                <div className="mb-8">
                  <span className="text-4xl font-bold gradient-text">{formatCurrency(plan.price)}</span>
                  <span className="text-slate-500">/mes</span>
                </div>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <CheckCircleIcon className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                      <span className="text-slate-600">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/contacto">
                  <Button variant={plan.popular ? 'primary' : 'outline'} className="w-full">
                    Comenzar Ahora
                    <ArrowRightIcon className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">Preguntas Frecuentes</h2>
          <div className="space-y-4">
            {[
              { q: '¿Puedo cambiar de plan en cualquier momento?', a: 'Sí, podés actualizar o degradar tu plan en cualquier momento. Los cambios se aplican en el siguiente ciclo de facturación.' },
              { q: '¿Qué métodos de pago aceptan?', a: 'Aceptamos tarjetas de crédito, débito y transferencias bancarias. También ofrecemos facturación mensual o anual.' },
              { q: '¿Hay un período de prueba?', a: 'Ofrecemos una demo personalizada gratuita y 14 días de prueba sin compromiso en todos los planes.' },
              { q: '¿El soporte técnico está incluido?', a: 'Sí, todos los planes incluyen soporte técnico. Los planes superiores ofrecen soporte prioritario y 24/7.' },
              { q: '¿Puedo integrar con otras herramientas?', a: 'Los planes Profesional y Enterprise incluyen acceso a nuestra API REST para integración con otras plataformas.' },
            ].map((faq, i) => (
              <div key={i} className="card p-6">
                <h3 className="font-semibold text-slate-900 mb-2">{faq.q}</h3>
                <p className="text-slate-500">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">¿Necesitás un Plan Personalizado?</h2>
          <p className="text-lg text-slate-500 mb-8">Contactanos para diseñar una solución a medida para tu empresa</p>
          <Link href="/contacto">
            <Button variant="accent" size="lg">
              Hablar con Ventas
              <ArrowRightIcon className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-8">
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
