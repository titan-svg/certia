'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { BuildingIcon, MenuIcon, XIcon, ArrowRightIcon, CheckCircleIcon, ShieldIcon, ChartIcon, UsersIcon, HomeIcon, LocationIcon, TrendingUpIcon, StarIcon, PhoneIcon, MailIcon } from '@/components/ui/Icons';
import { stats, pricingPlans, formatCurrency } from '@/data/mockData';

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navbar */}
      <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center">
                <BuildingIcon className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold">
                <span className="gradient-text">Certia</span>
              </span>
            </Link>
            <div className="hidden md:flex items-center gap-6">
              <a href="#como-funciona" className="text-slate-600 hover:text-primary transition-colors">Cómo Funciona</a>
              <Link href="/precios" className="text-slate-600 hover:text-primary transition-colors">Precios</Link>
              <Link href="/contacto" className="text-slate-600 hover:text-primary transition-colors">Contacto</Link>
              <Link href="/login"><Button variant="outline" size="sm">Iniciar Sesión</Button></Link>
              <Link href="/contacto"><Button size="sm">Solicitar Demo</Button></Link>
            </div>
            <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t px-4 py-4 space-y-3">
            <a href="#como-funciona" className="block py-2 text-slate-600">Cómo Funciona</a>
            <Link href="/precios" className="block py-2 text-slate-600">Precios</Link>
            <Link href="/contacto" className="block py-2 text-slate-600">Contacto</Link>
            <Link href="/login"><Button variant="outline" className="w-full">Iniciar Sesión</Button></Link>
            <Link href="/contacto"><Button className="w-full">Solicitar Demo</Button></Link>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&h=800&fit=crop" alt="Construcción" fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 to-primary/70"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-2xl">
            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Gestión Integral de <span className="text-secondary-300">Proyectos de Construcción</span>
            </h1>
            <p className="text-lg text-slate-200 mb-8">
              Plataforma SaaS PropTech para familias, constructoras y administradores. Control total de tu obra con fideicomiso, seguimiento en tiempo real e inspecciones geolocalizadas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contacto">
                <Button variant="accent" size="lg" className="w-full sm:w-auto">
                  Solicitar Demo Gratis
                  <ArrowRightIcon className="w-5 h-5" />
                </Button>
              </Link>
              <a href="#como-funciona">
                <Button variant="outline" size="lg" className="w-full sm:w-auto border-white text-white hover:bg-white hover:text-primary">
                  Ver Cómo Funciona
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 -mt-12 relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold gradient-text mb-1">{stats.totalProjects}</div>
              <div className="text-slate-500 text-sm">Proyectos Gestionados</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold gradient-text mb-1">{stats.totalFamilies}</div>
              <div className="text-slate-500 text-sm">Familias Confían</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold gradient-text mb-1">{stats.totalConstructoras}</div>
              <div className="text-slate-500 text-sm">Constructoras</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold gradient-text mb-1">$4.5B</div>
              <div className="text-slate-500 text-sm">Volumen Gestionado</div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="como-funciona" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              ¿Cómo Funciona <span className="gradient-text">Certia</span>?
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              Una plataforma que conecta familias, constructoras y administradores en un ecosistema transparente
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: HomeIcon, title: 'Para Familias', desc: 'Accede a tu saldo en fideicomiso, sigue el avance de tu obra en tiempo real, y sube fotos de inspección con geolocalización.', link: '/dashboard/familia' },
              { icon: BuildingIcon, title: 'Para Constructoras', desc: 'Gestiona tus obras activas, registra avances por etapas, recibe pagos automáticos y mejora tu score de reputación.', link: '/dashboard/constructora' },
              { icon: ChartIcon, title: 'Para Administradores', desc: 'Panel de control completo con visión general de todas las obras, gestión de usuarios, alertas y generación de reportes.', link: '/dashboard/admin' },
            ].map((item, i) => (
              <Link key={i} href={item.link} className="card p-8 text-center hover:border-primary/20">
                <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-500 mb-4">{item.desc}</p>
                <span className="text-primary font-medium inline-flex items-center gap-1">
                  Ver Demo <ArrowRightIcon className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                Control Total de tu <span className="gradient-text">Proyecto</span>
              </h2>
              <div className="space-y-6">
                {[
                  { icon: ShieldIcon, title: 'Fideicomiso Seguro', desc: 'Tu dinero protegido en fideicomiso, liberado por etapas aprobadas' },
                  { icon: LocationIcon, title: 'Inspecciones Geolocalizadas', desc: 'Fotos con ubicación GPS para verificar avances en obra' },
                  { icon: TrendingUpIcon, title: 'Seguimiento en Tiempo Real', desc: 'Dashboard actualizado con el progreso de cada etapa' },
                  { icon: UsersIcon, title: 'Múltiples Roles', desc: 'Accesos personalizados para familias, constructoras y admins' },
                ].map((f, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <f.icon className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900 mb-1">{f.title}</h3>
                      <p className="text-slate-500 text-sm">{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop"
                alt="Edificio moderno"
                width={800}
                height={600}
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-lg p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                    <CheckCircleIcon className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900">+156 Proyectos</div>
                    <div className="text-sm text-slate-500">Completados exitosamente</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Planes que se Adaptan a <span className="gradient-text">Tu Negocio</span>
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              Desde familias individuales hasta grandes constructoras
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, i) => (
              <div key={i} className={`card p-8 ${plan.popular ? 'border-2 border-primary relative' : ''}`}>
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 badge badge-primary">Más Popular</span>
                )}
                <h3 className="text-xl font-bold text-slate-900 mb-2">{plan.name}</h3>
                <p className="text-slate-500 text-sm mb-4">{plan.description}</p>
                <div className="text-3xl font-bold gradient-text mb-6">
                  {formatCurrency(plan.price)}<span className="text-base font-normal text-slate-500">/mes</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-slate-600">
                      <CheckCircleIcon className="w-5 h-5 text-secondary" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/contacto">
                  <Button variant={plan.popular ? 'primary' : 'outline'} className="w-full">
                    Comenzar
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Lo Que Dicen Nuestros Clientes</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'María González', role: 'Familia', text: 'Finalmente puedo ver exactamente cómo avanza la construcción de mi casa. La transparencia es increíble.' },
              { name: 'Carlos Fernández', role: 'CEO Constructora', text: 'Certia revolucionó nuestra gestión de proyectos. Los pagos automáticos por etapas son un game changer.' },
              { name: 'Ana Rodríguez', role: 'Inversora', text: 'Como inversora, poder monitorear múltiples proyectos desde un solo dashboard me da total tranquilidad.' },
            ].map((t, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <StarIcon key={s} className="w-5 h-5 text-amber-400" />
                  ))}
                </div>
                <p className="text-white/90 mb-4">&quot;{t.text}&quot;</p>
                <div>
                  <div className="font-semibold text-white">{t.name}</div>
                  <div className="text-white/60 text-sm">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
            ¿Listo para Transformar la Gestión de tu Proyecto?
          </h2>
          <p className="text-lg text-slate-500 mb-8">
            Solicita una demo personalizada y descubre cómo Certia puede ayudarte
          </p>
          <Link href="/contacto">
            <Button variant="accent" size="lg">
              Solicitar Demo Gratis
              <ArrowRightIcon className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center">
                  <BuildingIcon className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold">Certia</span>
              </div>
              <p className="text-slate-400 text-sm">Plataforma PropTech para gestión integral de proyectos de construcción</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Plataforma</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#como-funciona" className="hover:text-white">Cómo Funciona</a></li>
                <li><Link href="/precios" className="hover:text-white">Precios</Link></li>
                <li><Link href="/login" className="hover:text-white">Iniciar Sesión</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Roles</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><Link href="/dashboard/familia" className="hover:text-white">Familias</Link></li>
                <li><Link href="/dashboard/constructora" className="hover:text-white">Constructoras</Link></li>
                <li><Link href="/dashboard/admin" className="hover:text-white">Administradores</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contacto</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li className="flex items-center gap-2"><MailIcon className="w-4 h-4" /> info@certia.com.ar</li>
                <li className="flex items-center gap-2"><PhoneIcon className="w-4 h-4" /> +54 11 5555-0000</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-slate-400 text-sm">
            <p>&copy; 2026 Certia. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
