'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Button from '@/components/ui/Button';
import { BuildingIcon, HomeIcon, WalletIcon, CameraIcon, FileIcon, SettingsIcon, LogOutIcon, CheckCircleIcon, ClockIcon, LocationIcon, UploadIcon, CalendarIcon } from '@/components/ui/Icons';
import { projects, formatCurrency, formatDate, statusLabels, statusColors } from '@/data/mockData';

export default function FamiliaDashboard() {
  const [showUploadModal, setShowUploadModal] = useState(false);
  const project = projects[0]; // Using first project for demo

  const navItems = [
    { href: '/dashboard/familia', icon: HomeIcon, label: 'Mi Proyecto', active: true },
    { href: '/dashboard/familia', icon: WalletIcon, label: 'Fideicomiso' },
    { href: '/dashboard/familia', icon: CameraIcon, label: 'Inspecciones' },
    { href: '/dashboard/familia', icon: FileIcon, label: 'Reportes' },
    { href: '/dashboard/familia', icon: SettingsIcon, label: 'Configuración' },
  ];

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
          <div className="mt-4 px-3 py-1 bg-secondary/10 text-secondary text-xs font-medium rounded-full text-center">
            Familia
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
              <h1 className="text-2xl font-bold text-slate-900">Mi Proyecto</h1>
              <p className="text-slate-500">Bienvenido, {project.familyName}</p>
            </div>
            <Button onClick={() => setShowUploadModal(true)}>
              <CameraIcon className="w-4 h-4" />
              Subir Inspección
            </Button>
          </div>
        </header>

        <main className="p-6">
          {/* Trust Balance Card */}
          <div className="grid lg:grid-cols-3 gap-6 mb-6">
            <div className="lg:col-span-2 card p-6 bg-gradient-primary text-white">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <div className="text-white/70 text-sm mb-1">Saldo en Fideicomiso</div>
                  <div className="text-4xl font-bold">{formatCurrency(project.trustBalance)}</div>
                </div>
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <WalletIcon className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-white/70 text-sm">Presupuesto Total</div>
                  <div className="text-xl font-semibold">{formatCurrency(project.totalBudget)}</div>
                </div>
                <div>
                  <div className="text-white/70 text-sm">Gastado</div>
                  <div className="text-xl font-semibold">{formatCurrency(project.spentAmount)}</div>
                </div>
              </div>
            </div>
            <div className="card p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="text-slate-500 text-sm">Progreso General</div>
                <span className={`badge ${statusColors[project.status]}`}>{statusLabels[project.status]}</span>
              </div>
              <div className="text-4xl font-bold gradient-text mb-4">{project.progress}%</div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${project.progress}%` }}></div>
              </div>
              <div className="mt-4 text-sm text-slate-500">
                <span className="font-medium text-slate-700">Etapa Actual:</span> {project.currentStage}
              </div>
            </div>
          </div>

          {/* Project Info */}
          <div className="grid lg:grid-cols-3 gap-6 mb-6">
            <div className="lg:col-span-2 card p-6">
              <h2 className="font-semibold text-slate-900 mb-4">Información del Proyecto</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-slate-500">Nombre</div>
                  <div className="font-medium text-slate-900">{project.name}</div>
                </div>
                <div>
                  <div className="text-sm text-slate-500">Dirección</div>
                  <div className="font-medium text-slate-900 flex items-center gap-1">
                    <LocationIcon className="w-4 h-4 text-slate-400" />
                    {project.address}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-slate-500">Constructora</div>
                  <div className="font-medium text-slate-900">{project.constructoraName}</div>
                </div>
                <div>
                  <div className="text-sm text-slate-500">Fecha Estimada de Entrega</div>
                  <div className="font-medium text-slate-900 flex items-center gap-1">
                    <CalendarIcon className="w-4 h-4 text-slate-400" />
                    {formatDate(project.estimatedEndDate)}
                  </div>
                </div>
              </div>
            </div>
            <div className="card p-6">
              <h2 className="font-semibold text-slate-900 mb-4">Próximos Pasos</h2>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <ClockIcon className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-600">Completar instalaciones eléctricas (40% restante)</span>
                </li>
                <li className="flex items-start gap-3">
                  <ClockIcon className="w-5 h-5 text-slate-300 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-600">Iniciar instalaciones sanitarias</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Stages */}
          <div className="card p-6 mb-6">
            <h2 className="font-semibold text-slate-900 mb-6">Etapas del Proyecto</h2>
            <div className="space-y-4">
              {project.stages.map((stage, i) => (
                <div key={stage.id} className="bg-slate-50 rounded-xl p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        stage.status === 'approved' ? 'bg-emerald-100 text-emerald-600' :
                        stage.status === 'in_progress' ? 'bg-primary/10 text-primary' :
                        'bg-slate-200 text-slate-400'
                      }`}>
                        {stage.status === 'approved' ? <CheckCircleIcon className="w-4 h-4" /> : i + 1}
                      </div>
                      <div>
                        <div className="font-medium text-slate-900">{stage.name}</div>
                        <div className="text-sm text-slate-500">{stage.description}</div>
                      </div>
                    </div>
                    <span className={`badge ${statusColors[stage.status]}`}>{statusLabels[stage.status]}</span>
                  </div>
                  <div className="ml-11">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-slate-500">Progreso</span>
                      <span className="font-medium text-slate-700">{stage.progress}%</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${stage.progress}%` }}></div>
                    </div>
                    <div className="flex justify-between text-sm mt-2 text-slate-500">
                      <span>Presupuesto: {formatCurrency(stage.budgetAmount)}</span>
                      <span>Pagado: {formatCurrency(stage.paidAmount)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Inspections */}
          <div className="card p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-semibold text-slate-900">Inspecciones Recientes</h2>
              <Button variant="ghost" size="sm" onClick={() => setShowUploadModal(true)}>
                <UploadIcon className="w-4 h-4" />
                Nueva Inspección
              </Button>
            </div>
            {project.inspections.length > 0 ? (
              <div className="space-y-4">
                {project.inspections.map((inspection) => (
                  <div key={inspection.id} className="bg-slate-50 rounded-xl p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <div className="font-medium text-slate-900">{formatDate(inspection.date)}</div>
                        <div className="text-sm text-slate-500">{inspection.notes}</div>
                      </div>
                      <span className={`badge ${statusColors[inspection.status]}`}>
                        {statusLabels[inspection.status]}
                      </span>
                    </div>
                    <div className="flex gap-3">
                      {inspection.photos.map((photo) => (
                        <div key={photo.id} className="relative w-24 h-24 rounded-lg overflow-hidden">
                          <Image src={photo.url} alt={photo.caption} fill className="object-cover" />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-slate-500 py-8">No hay inspecciones registradas</p>
            )}
          </div>
        </main>
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full">
            <h2 className="text-xl font-bold text-slate-900 mb-4">Nueva Inspección</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Etapa</label>
                <select className="input-field">
                  {project.stages.filter(s => s.status === 'in_progress').map(s => (
                    <option key={s.id}>{s.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Fotos</label>
                <div className="border-2 border-dashed border-slate-200 rounded-xl p-8 text-center">
                  <CameraIcon className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                  <p className="text-sm text-slate-500">Arrastrá fotos o hacé clic para subir</p>
                  <p className="text-xs text-slate-400 mt-1">Se capturará la geolocalización automáticamente</p>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Notas</label>
                <textarea className="input-field h-24" placeholder="Describí el avance..."></textarea>
              </div>
              <div className="flex gap-3">
                <Button variant="ghost" className="flex-1" onClick={() => setShowUploadModal(false)}>
                  Cancelar
                </Button>
                <Button className="flex-1" onClick={() => setShowUploadModal(false)}>
                  <UploadIcon className="w-4 h-4" />
                  Subir Inspección
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
