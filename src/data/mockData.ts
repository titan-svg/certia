export interface Project {
  id: string;
  name: string;
  address: string;
  familyId: string;
  familyName: string;
  constructoraId: string;
  constructoraName: string;
  status: 'planning' | 'in_progress' | 'paused' | 'completed';
  progress: number;
  currentStage: string;
  totalBudget: number;
  trustBalance: number;
  spentAmount: number;
  startDate: string;
  estimatedEndDate: string;
  stages: Stage[];
  inspections: Inspection[];
}

export interface Stage {
  id: string;
  name: string;
  description: string;
  progress: number;
  status: 'pending' | 'in_progress' | 'completed' | 'approved';
  budgetAmount: number;
  paidAmount: number;
  startDate?: string;
  endDate?: string;
}

export interface Inspection {
  id: string;
  projectId: string;
  stageId: string;
  date: string;
  photos: InspectionPhoto[];
  notes: string;
  status: 'pending' | 'approved' | 'rejected';
  approvedBy?: string;
}

export interface InspectionPhoto {
  id: string;
  url: string;
  caption: string;
  latitude: number;
  longitude: number;
  timestamp: string;
}

export interface Family {
  id: string;
  name: string;
  email: string;
  phone: string;
  projects: string[];
}

export interface Constructora {
  id: string;
  name: string;
  email: string;
  phone: string;
  cuit: string;
  score: number;
  completedProjects: number;
  activeProjects: number;
  totalRevenue: number;
}

export interface Payment {
  id: string;
  projectId: string;
  stageId: string;
  constructoraId: string;
  amount: number;
  status: 'pending' | 'completed' | 'failed';
  date: string;
  concept: string;
}

export interface Alert {
  id: string;
  type: 'warning' | 'info' | 'success' | 'error';
  title: string;
  message: string;
  projectId?: string;
  timestamp: string;
  read: boolean;
}

export const projects: Project[] = [
  {
    id: 'p1',
    name: 'Casa Familia Rodríguez',
    address: 'Av. Libertador 1234, Buenos Aires',
    familyId: 'f1',
    familyName: 'Familia Rodríguez',
    constructoraId: 'c1',
    constructoraName: 'Constructora Andina S.A.',
    status: 'in_progress',
    progress: 65,
    currentStage: 'Instalaciones Eléctricas',
    totalBudget: 15000000,
    trustBalance: 8500000,
    spentAmount: 6500000,
    startDate: '2025-06-01',
    estimatedEndDate: '2026-06-01',
    stages: [
      { id: 's1', name: 'Cimientos', description: 'Excavación y hormigón de cimientos', progress: 100, status: 'approved', budgetAmount: 2000000, paidAmount: 2000000, startDate: '2025-06-01', endDate: '2025-07-15' },
      { id: 's2', name: 'Estructura', description: 'Columnas, vigas y losas', progress: 100, status: 'approved', budgetAmount: 3500000, paidAmount: 3500000, startDate: '2025-07-16', endDate: '2025-09-30' },
      { id: 's3', name: 'Mampostería', description: 'Muros y cerramientos', progress: 100, status: 'approved', budgetAmount: 2500000, paidAmount: 2500000, startDate: '2025-10-01', endDate: '2025-11-30' },
      { id: 's4', name: 'Instalaciones Eléctricas', description: 'Cableado y tableros', progress: 60, status: 'in_progress', budgetAmount: 1500000, paidAmount: 900000, startDate: '2025-12-01' },
      { id: 's5', name: 'Instalaciones Sanitarias', description: 'Cañerías y artefactos', progress: 0, status: 'pending', budgetAmount: 1500000, paidAmount: 0 },
      { id: 's6', name: 'Terminaciones', description: 'Pintura, pisos y detalles', progress: 0, status: 'pending', budgetAmount: 4000000, paidAmount: 0 },
    ],
    inspections: [
      {
        id: 'i1',
        projectId: 'p1',
        stageId: 's4',
        date: '2026-03-15',
        photos: [
          { id: 'ph1', url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800', caption: 'Instalación de tablero principal', latitude: -34.6037, longitude: -58.3816, timestamp: '2026-03-15T10:30:00' },
          { id: 'ph2', url: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800', caption: 'Cableado en dormitorio principal', latitude: -34.6037, longitude: -58.3816, timestamp: '2026-03-15T11:00:00' },
        ],
        notes: 'Avance satisfactorio en instalaciones eléctricas del primer piso',
        status: 'approved',
        approvedBy: 'CEO Admin',
      },
    ],
  },
  {
    id: 'p2',
    name: 'Edificio Torres del Sol',
    address: 'Calle San Martín 567, Córdoba',
    familyId: 'f2',
    familyName: 'Consorcio Torres del Sol',
    constructoraId: 'c2',
    constructoraName: 'Edificaciones del Centro',
    status: 'in_progress',
    progress: 35,
    currentStage: 'Estructura',
    totalBudget: 45000000,
    trustBalance: 32000000,
    spentAmount: 13000000,
    startDate: '2025-09-01',
    estimatedEndDate: '2027-03-01',
    stages: [
      { id: 's1', name: 'Cimientos', description: 'Excavación y fundaciones', progress: 100, status: 'approved', budgetAmount: 8000000, paidAmount: 8000000, startDate: '2025-09-01', endDate: '2025-11-30' },
      { id: 's2', name: 'Estructura', description: 'Estructura de hormigón', progress: 55, status: 'in_progress', budgetAmount: 15000000, paidAmount: 5000000, startDate: '2025-12-01' },
      { id: 's3', name: 'Cerramientos', description: 'Muros exteriores e interiores', progress: 0, status: 'pending', budgetAmount: 8000000, paidAmount: 0 },
      { id: 's4', name: 'Instalaciones', description: 'Eléctricas, sanitarias y gas', progress: 0, status: 'pending', budgetAmount: 6000000, paidAmount: 0 },
      { id: 's5', name: 'Terminaciones', description: 'Acabados finales', progress: 0, status: 'pending', budgetAmount: 8000000, paidAmount: 0 },
    ],
    inspections: [],
  },
];

export const families: Family[] = [
  { id: 'f1', name: 'Familia Rodríguez', email: 'rodriguez@email.com', phone: '+54 11 4567-8901', projects: ['p1'] },
  { id: 'f2', name: 'Consorcio Torres del Sol', email: 'consorcio@email.com', phone: '+54 351 456-7890', projects: ['p2'] },
];

export const constructoras: Constructora[] = [
  { id: 'c1', name: 'Constructora Andina S.A.', email: 'andina@email.com', phone: '+54 11 5678-1234', cuit: '30-71234567-9', score: 4.8, completedProjects: 45, activeProjects: 3, totalRevenue: 125000000 },
  { id: 'c2', name: 'Edificaciones del Centro', email: 'edificaciones@email.com', phone: '+54 351 567-8901', cuit: '30-70987654-1', score: 4.5, completedProjects: 28, activeProjects: 2, totalRevenue: 85000000 },
];

export const payments: Payment[] = [
  { id: 'pay1', projectId: 'p1', stageId: 's1', constructoraId: 'c1', amount: 2000000, status: 'completed', date: '2025-07-20', concept: 'Cimientos - Pago final' },
  { id: 'pay2', projectId: 'p1', stageId: 's2', constructoraId: 'c1', amount: 3500000, status: 'completed', date: '2025-10-05', concept: 'Estructura - Pago final' },
  { id: 'pay3', projectId: 'p1', stageId: 's3', constructoraId: 'c1', amount: 2500000, status: 'completed', date: '2025-12-10', concept: 'Mampostería - Pago final' },
  { id: 'pay4', projectId: 'p1', stageId: 's4', constructoraId: 'c1', amount: 900000, status: 'completed', date: '2026-03-01', concept: 'Instalaciones Eléctricas - Anticipo' },
  { id: 'pay5', projectId: 'p2', stageId: 's1', constructoraId: 'c2', amount: 8000000, status: 'completed', date: '2025-12-15', concept: 'Cimientos - Pago final' },
  { id: 'pay6', projectId: 'p2', stageId: 's2', constructoraId: 'c2', amount: 5000000, status: 'completed', date: '2026-02-20', concept: 'Estructura - Primer avance' },
];

export const alerts: Alert[] = [
  { id: 'a1', type: 'warning', title: 'Inspección pendiente', message: 'La etapa de Instalaciones Eléctricas requiere inspección', projectId: 'p1', timestamp: '2026-03-18T09:00:00', read: false },
  { id: 'a2', type: 'success', title: 'Pago procesado', message: 'Se procesó el pago de $900,000 para Constructora Andina', projectId: 'p1', timestamp: '2026-03-01T14:30:00', read: true },
  { id: 'a3', type: 'info', title: 'Nueva etapa iniciada', message: 'Edificio Torres del Sol comenzó la etapa de Estructura', projectId: 'p2', timestamp: '2025-12-01T08:00:00', read: true },
  { id: 'a4', type: 'error', title: 'Retraso detectado', message: 'El proyecto p2 tiene un retraso de 15 días en la etapa actual', projectId: 'p2', timestamp: '2026-03-15T10:00:00', read: false },
];

export const pricingPlans = [
  {
    name: 'Starter',
    price: 49000,
    description: 'Ideal para familias con un proyecto',
    features: ['1 proyecto activo', 'Seguimiento básico', 'Reportes mensuales', 'Soporte por email'],
    popular: false,
  },
  {
    name: 'Profesional',
    price: 99000,
    description: 'Para constructoras en crecimiento',
    features: ['Hasta 5 proyectos', 'Dashboard avanzado', 'Reportes semanales', 'Soporte prioritario', 'API REST acceso'],
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 199000,
    description: 'Solución completa para grandes operaciones',
    features: ['Proyectos ilimitados', 'Panel administrativo completo', 'Reportes en tiempo real', 'Soporte 24/7', 'API REST ilimitada', 'Integración móvil'],
    popular: false,
  },
];

export const stats = {
  totalProjects: 156,
  activeProjects: 42,
  completedProjects: 114,
  totalFamilies: 134,
  totalConstructoras: 28,
  totalVolume: 4500000000,
};

export const statusLabels: Record<string, string> = {
  planning: 'En Planificación',
  in_progress: 'En Progreso',
  paused: 'Pausado',
  completed: 'Completado',
  pending: 'Pendiente',
  approved: 'Aprobado',
  rejected: 'Rechazado',
};

export const statusColors: Record<string, string> = {
  planning: 'badge-warning',
  in_progress: 'badge-primary',
  paused: 'badge-error',
  completed: 'badge-success',
  pending: 'badge-warning',
  approved: 'badge-success',
  rejected: 'badge-error',
};

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(amount);
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('es-AR', { day: 'numeric', month: 'long', year: 'numeric' });
}

export function formatShortDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', year: 'numeric' });
}
