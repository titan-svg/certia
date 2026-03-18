'use client';

import Link from 'next/link';
import Button from '@/components/ui/Button';
import { BuildingIcon, HomeIcon, LayersIcon, CreditCardIcon, StarIcon, SettingsIcon, LogOutIcon, CheckCircleIcon, ClockIcon, TrendingUpIcon, CalendarIcon, ArrowRightIcon } from '@/components/ui/Icons';
import { projects, constructoras, payments, formatCurrency, formatDate, formatShortDate, statusLabels, statusColors } from '@/data/mockData';

export default function ConstructoraDashboard() {
  const constructora = constructoras[0];
  const constructoraProjects = projects.filter(p => p.constructoraId === constructora.id);
  const constructoraPayments = payments.filter(p => p.constructoraId === constructora.id);

  const navItems = [
    { href: '/dashboard/constructora', icon: HomeIcon, label: 'Dashboard', active: true },
    { href: '/dashboard/constructora', icon: LayersIcon, label: 'Mis Obras' },
    { href: '/dashboard/constructora', icon: CreditCardIcon, label: 'Pagos' },
    { href: '/dashboard/constructora', icon: StarIcon, label: 'Mi Score' },
    { href: '/dashboard/constructora', icon: SettingsIcon, label: 'Perfil' },
  ];

  const totalIncome = constructoraPayments.filter(p => p.status === 'completed').reduce((sum, p) => sum + p.amount, 0);
  const pendingPayments = constructoraPayments.filter(p => p.status === 'pending').reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex w-64 bg-white border-r border-slate-200 flex-col">
        <div className="p-6 border-b border-slate-200">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center">
              <BuildingIcon className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold gradient-text">Certia</span>
          </Link>
          <div className="mt-4 px-3 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full text-center">
            Constructora
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <Link key={item.label} href={item.href} className={`sidebar-link ${item.active ? 'sidebar-link-active' : ''}`}>
              <item.icon className="w-5 h-5" />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-slate-200">
          <Link href="/login" className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50">
            <LogOutIcon className="w-5 h-5" />
            Cerrar Sesión
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1">
        <header className="bg-white border-b border-slate-200 px-6 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
              <p className="text-slate-500">{constructora.name}</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-4 py-2 bg-amber-50 rounded-xl">
                <StarIcon className="w-5 h-5 text-amber-500" />
                <span className="font-bold text-amber-700">{constructora.score}</span>
                <span className="text-sm text-amber-600">Score</span>
              </div>
            </div>
          </div>
        </header>

        <main className="p-6">
          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-6 mb-6">
            <div className="stat-card">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                <LayersIcon className="w-5 h-5 text-primary" />
              </div>
              <div className="text-2xl font-bold text-slate-900 mb-1">{constructora.activeProjects}</div>
              <div className="text-slate-500 text-sm">Obras Activas</div>
            </div>
            <div className="stat-card">
              <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
                <CheckCircleIcon className="w-5 h-5 text-emerald-600" />
              </div>
              <div className="text-2xl font-bold text-slate-900 mb-1">{constructora.completedProjects}</div>
              <div className="text-slate-500 text-sm">Obras Completadas</div>
            </div>
            <div className="stat-card">
              <div className="w-10 h-10 bg-secondary/10 rounded-xl flex items-center justify-center mb-4">
                <TrendingUpIcon className="w-5 h-5 text-secondary" />
              </div>
              <div className="text-2xl font-bold text-slate-900 mb-1">{formatCurrency(totalIncome)}</div>
              <div className="text-slate-500 text-sm">Ingresos Recibidos</div>
            </div>
            <div className="stat-card">
              <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center mb-4">
                <ClockIcon className="w-5 h-5 text-amber-600" />
              </div>
              <div className="text-2xl font-bold text-slate-900 mb-1">{formatCurrency(pendingPayments)}</div>
              <div className="text-slate-500 text-sm">Pagos Pendientes</div>
            </div>
          </div>

          {/* Projects */}
          <div className="grid lg:grid-cols-2 gap-6 mb-6">
            <div className="card p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="font-semibold text-slate-900">Obras Activas</h2>
              </div>
              <div className="space-y-4">
                {constructoraProjects.map((project) => (
                  <div key={project.id} className="bg-slate-50 rounded-xl p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <div className="font-medium text-slate-900">{project.name}</div>
                        <div className="text-sm text-slate-500">{project.familyName}</div>
                      </div>
                      <span className={`badge ${statusColors[project.status]}`}>
                        {statusLabels[project.status]}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-slate-500">Etapa: {project.currentStage}</span>
                      <span className="font-medium text-slate-700">{project.progress}%</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${project.progress}%` }}></div>
                    </div>
                    <div className="flex justify-between items-center mt-3 pt-3 border-t border-slate-200">
                      <div className="text-sm text-slate-500">
                        <CalendarIcon className="w-4 h-4 inline mr-1" />
                        Entrega: {formatShortDate(project.estimatedEndDate)}
                      </div>
                      <Button variant="ghost" size="sm">Ver Detalles</Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Stages Approved */}
            <div className="card p-6">
              <h2 className="font-semibold text-slate-900 mb-6">Etapas Aprobadas Recientes</h2>
              <div className="space-y-4">
                {constructoraProjects.flatMap(p =>
                  p.stages.filter(s => s.status === 'approved').slice(-3).map(stage => ({
                    ...stage,
                    projectName: p.name,
                  }))
                ).map((stage, i) => (
                  <div key={i} className="flex items-center gap-4 p-3 bg-emerald-50 rounded-xl">
                    <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                      <CheckCircleIcon className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-slate-900">{stage.name}</div>
                      <div className="text-sm text-slate-500">{stage.projectName}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-emerald-600">{formatCurrency(stage.paidAmount)}</div>
                      <div className="text-xs text-slate-400">Cobrado</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Payment History */}
          <div className="card p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-semibold text-slate-900">Historial de Pagos</h2>
              <Button variant="ghost" size="sm">Ver Todos</Button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">Fecha</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">Concepto</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">Proyecto</th>
                    <th className="text-right py-3 px-4 text-sm font-medium text-slate-500">Monto</th>
                    <th className="text-center py-3 px-4 text-sm font-medium text-slate-500">Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {constructoraPayments.map((payment) => {
                    const project = projects.find(p => p.id === payment.projectId);
                    return (
                      <tr key={payment.id} className="border-b border-slate-100">
                        <td className="py-3 px-4 text-sm text-slate-600">{formatShortDate(payment.date)}</td>
                        <td className="py-3 px-4 text-sm text-slate-900 font-medium">{payment.concept}</td>
                        <td className="py-3 px-4 text-sm text-slate-600">{project?.name}</td>
                        <td className="py-3 px-4 text-sm text-slate-900 font-bold text-right">{formatCurrency(payment.amount)}</td>
                        <td className="py-3 px-4 text-center">
                          <span className={`badge ${payment.status === 'completed' ? 'badge-success' : 'badge-warning'}`}>
                            {payment.status === 'completed' ? 'Completado' : 'Pendiente'}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
