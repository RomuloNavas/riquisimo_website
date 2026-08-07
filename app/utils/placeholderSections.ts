import type { StackSectionData } from '../types/section'

// Placeholder content — swap for real Riquisimo POS copy later.
// The structure (themes alternate dark → light → cream) drives the visual stack.
export const placeholderSections: StackSectionData[] = [
  {
    id: 'features',
    theme: 'dark',
    eyebrow: 'Producto',
    title: 'Todo tu negocio en un solo lugar',
    cards: [
      { id: 'f1', icon: '🧾', title: 'Ventas rápidas', description: 'Placeholder — describe el flujo de cobro.' },
      { id: 'f2', icon: '📦', title: 'Inventario', description: 'Placeholder — control de stock en tiempo real.' },
      { id: 'f3', icon: '📊', title: 'Reportes', description: 'Placeholder — métricas de tu negocio.' },
      { id: 'f4', icon: '💳', title: 'Pagos', description: 'Placeholder — métodos de pago integrados.' },
    ],
  },
  {
    id: 'team',
    theme: 'cream',
    eyebrow: 'Casos de uso',
    title: 'Para todo tipo de negocio',
    cards: [
      { id: 't1', icon: '☕', title: 'Cafeterías', description: 'Placeholder.' },
      { id: 't2', icon: '🍔', title: 'Restaurantes', description: 'Placeholder.' },
      { id: 't3', icon: '🛍️', title: 'Retail', description: 'Placeholder.' },
      { id: 't4', icon: '💈', title: 'Servicios', description: 'Placeholder.' },
    ],
  },
]
