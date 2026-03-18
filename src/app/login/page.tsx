'use client';

import { useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { BuildingIcon, MailIcon, LockIcon, EyeIcon, EyeOffIcon, ArrowRightIcon, UserIcon, HomeIcon, HardHatIcon, ChartIcon } from '@/components/ui/Icons';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState<'familia' | 'constructora' | 'admin'>('familia');

  const roles = [
    { id: 'familia' as const, icon: HomeIcon, label: 'Familia', desc: 'Propietario del proyecto' },
    { id: 'constructora' as const, icon: HardHatIcon, label: 'Constructora', desc: 'Empresa constructora' },
    { id: 'admin' as const, icon: ChartIcon, label: 'Administrador', desc: 'CEO / Admin' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-slate-50 to-secondary/5 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Link href="/" className="flex items-center justify-center gap-2 mb-8">
          <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center">
            <BuildingIcon className="w-7 h-7 text-white" />
          </div>
          <span className="text-2xl font-bold">
            <span className="gradient-text">Certia</span>
          </span>
        </Link>

        <div className="card p-8">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-slate-900 mb-2">Iniciar Sesión</h1>
            <p className="text-slate-500">Accede a tu cuenta de Certia</p>
          </div>

          {/* Role Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-700 mb-3">Selecciona tu Rol</label>
            <div className="grid grid-cols-3 gap-3">
              {roles.map((role) => (
                <button
                  key={role.id}
                  onClick={() => setSelectedRole(role.id)}
                  className={`p-3 rounded-xl border-2 text-center transition-all ${
                    selectedRole === role.id
                      ? 'border-primary bg-primary/5'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <role.icon className={`w-6 h-6 mx-auto mb-1 ${selectedRole === role.id ? 'text-primary' : 'text-slate-400'}`} />
                  <div className={`text-xs font-medium ${selectedRole === role.id ? 'text-primary' : 'text-slate-600'}`}>
                    {role.label}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
              <div className="relative">
                <MailIcon className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input type="email" placeholder="tu@email.com" className="input-field pl-10" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Contraseña</label>
              <div className="relative">
                <LockIcon className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  className="input-field pl-10 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                >
                  {showPassword ? <EyeOffIcon className="w-5 h-5" /> : <EyeIcon className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex justify-between items-center">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="w-4 h-4 text-primary rounded" />
                <span className="text-sm text-slate-600">Recordarme</span>
              </label>
              <a href="#" className="text-sm text-primary font-medium hover:underline">¿Olvidaste tu contraseña?</a>
            </div>

            <Link href={`/dashboard/${selectedRole}`}>
              <Button type="button" className="w-full">
                Iniciar Sesión
                <ArrowRightIcon className="w-5 h-5" />
              </Button>
            </Link>
          </form>

          <div className="mt-6 pt-6 border-t border-slate-200">
            <p className="text-center text-slate-500 text-sm">
              ¿No tenés cuenta?{' '}
              <Link href="/contacto" className="text-primary font-medium hover:underline">
                Solicitá acceso
              </Link>
            </p>
          </div>
        </div>

        <div className="text-center mt-6">
          <Link href="/" className="text-sm text-slate-500 hover:text-primary">
            ← Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}
