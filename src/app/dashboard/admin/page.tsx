'use client';

import Link from 'next/link';
import Button from '@/components/ui/Button';
import { BuildingIcon, HomeIcon, UsersIcon, LayersIcon, AlertIcon, FileIcon, SettingsIcon, LogOutIcon, CheckCircleIcon, ClockIcon, TrendingUpIcon, DollarIcon, BellIcon, PlusIcon } from '@/components/ui/Icons';
import { projects, families, constructoras, alerts, stats, formatCurrency, formatDate, statusLabels, statusColors } from '@/data/mockData';

export default function AdminDashboard() {
  const unreadAlerts = alerts.filter(a => !a.read);
  const activeProjects = projects.filter(p => p.status === 'in_progress');
  const totalVolume = projects.reduce((sum, p) => sum + p.totalBudget, 0);

  const navItems = [
    { href: '/dashboard/admin', icon: HomeIcon, label: 'Dashboard', active: true },
    { href: '/dashboard/admin', icon: LayersIcon, label: 'Proyectos' },
    { href: '/dashboard/admin', icon: UsersIcon, label: 'Usuarios' },
    { href: '/dashboard/admin', icon: AlertIcon, label: 'Alertas', badge: unreadAlerts.length },
    { href: '/dashboard/admin', icon: FileIcon, label: 'Reportes' },
    { href: '/dashboard/admin', icon: SettingsIcon, label: 'Configuración' },
  ];

  const alertIcons: Record<string, string> = {
    warning: 'bg-amber-100 text-amber-600',
    info: 'bg-blue-100 text-blue-600',
    success: 'bg-emerald-100 text-emerald-600',
    error: 'bg-red-100 text-red-600',
  };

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
          <div className="mt-4 px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full text-center">
            Administrador
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <Link key={item.label} href={item.href} className={`sidebar-link ${item.active ? 'sidebar-link-active' : ''} relative`}>
              <item.icon className="w-5 h-5" />
              {item.label}
              {item.badge && item.badge > 0 && (
                <span className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {item.badge}
                </span>
              )}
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
              <h1 className="text-2xl font-bold text-slate-900">Panel de Control</h1>
              <p className="text-slate-500">CEO Dashboard - Vista General</p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm" className="relative">
                <BellIcon className="w-5 h-5" />
                {unreadAlerts.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                    {unreadAlerts.length}
                  </span>
                )}
              </Button>
              <Button>
                <PlusIcon className="w-4 h-4" />
                Nuevo Proyecto
              </Button>
            </div>
          </div>
        </header>

        <main className="p-6">
          {/* Stats Overview */}
          <div className="grid md:grid-cols-4 gap-6 mb-6">
            <div className="stat-card">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                <LayersIcon className="w-5 h-5 text-primary" />
              </div>
              <div className="text-2xl font-bold text-slate-900 mb-1">{stats.totalProjects}</div>
              <div className="text-slate-500 text-sm">Proyectos Totales</div>
            </div>
            <div className="stat-card">
              <div className="w-10 h-10 bg-secondary/10 rounded-xl flex items-center justify-center mb-4">
                <TrendingUpIcon className="w-5 h-5 text-secondary" />
              </div>
              <div className="text-2xl font-bold text-slate-900 mb-1">{stats.activeProjects}</div>
              <div className="text-slate-500 text-sm">Proyectos Activos</div>
            </div>
            <div className="stat-card">
              <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
                <UsersIcon className="w-5 h-5 text-emerald-600" />
              </div>
              <div className="text-2xl font-bold text-slate-900 mb-1">{stats.totalFamilies + stats.totalConstructoras}</div>
              <div className="text-slate-500 text-sm">Usuarios Registrados</div>
            </div>
            <div className="stat-card">
              <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center mb-4">
                <DollarIcon className="w-5 h-5 text-amber-600" />
              </div>
              <div className="text-2xl font-bold text-slate-900 mb-1">{formatCurrency(totalVolume)}</div>
              <div className="text-slate-500 text-sm">Volumen Gestionado</div>
            </div>
          </div>

          {/* Alerts & Projects */}
          <div className="grid lg:grid-cols-3 gap-6 mb-6">
            {/* Alerts */}
            <div className="card p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-semibold text-slate-900">Alertas Recientes</h2>
                <span className="badge badge-error">{unreadAlerts.length} nuevas</span>
              </div>
              <div className="space-y-3">
                {alerts.slice(0, 5).map((alert) => (
                  <div key={alert.id} className={`p-3 rounded-xl ${!alert.read ? 'bg-slate-50' : ''}`}>
                    <div className="flex gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${alertIcons[alert.type]}`}>
                        <AlertIcon className="w-4 h-4" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-slate-900 text-sm">{alert.title}</div>
                        <div className="text-xs text-slate-500 mt-1">{alert.message}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="ghost" className="w-full mt-4" size="sm">Ver Todas las Alertas</Button>
            </div>

            {/* Active Projects */}
            <div className="lg:col-span-2 card p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-semibold text-slate-900">Proyectos Activos</h2>
                <Button variant="ghost" size="sm">Ver Todos</Button>
              </div>
              <div className="space-y-4">
                {activeProjects.map((project) => (
                  <div key={project.id} className="bg-slate-50 rounded-xl p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <div className="font-medium text-slate-900">{project.name}</div>
                        <div className="text-sm text-slate-500">
                          {project.familyName} • {project.constructoraName}
                        </div>
                      </div>
                      <span className={`badge ${statusColors[project.status]}`}>
                        {statusLabels[project.status]}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-4 mb-3">
                      <div>
                        <div className="text-xs text-slate-500">Progreso</div>
                        <div className="font-bold text-slate-900">{project.progress}%</div>
                      </div>
                      <div>
                        <div className="text-xs text-slate-500">Presupuesto</div>
                        <div className="font-bold text-slate-900">{formatCurrency(project.totalBudget)}</div>
                      </div>
                      <div>
                        <div className="text-xs text-slate-500">En Fideicomiso</div>
                        <div className="font-bold text-secondary">{formatCurrency(project.trustBalance)}</div>
                      </div>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${project.progress}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Users Management */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Families */}
            <div className="card p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-semibold text-slate-900">Familias Registradas</h2>
                <span className="badge badge-secondary">{families.length}</span>
              </div>
              <div className="space-y-3">
                {families.map((family) => (
                  <div key={family.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center">
                        <UsersIcon className="w-5 h-5 text-secondary" />
                      </div>
                      <div>
                        <div className="font-medium text-slate-900">{family.name}</div>
                        <div className="text-sm text-slate-500">{family.email}</div>
                      </div>
                    </div>
                    <span className="badge badge-primary">{family.projects.length} proyecto(s)</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Constructoras */}
            <div className="card p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-semibold text-slate-900">Constructoras</h2>
                <span className="badge badge-primary">{constructoras.length}</span>
              </div>
              <div className="space-y-3">
                {constructoras.map((constructora) => (
                  <div key={constructora.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                        <BuildingIcon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <div className="font-medium text-slate-900">{constructora.name}</div>
                        <div className="text-sm text-slate-500">CUIT: {constructora.cuit}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-amber-500">
                        <CheckCircleIcon className="w-4 h-4" />
                        <span className="font-bold">{constructora.score}</span>
                      </div>
                      <div className="text-xs text-slate-500">{constructora.completedProjects} completados</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
