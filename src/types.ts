export type CursorStyle = 'glow' | 'paw' | 'minimal' | 'trail';

export interface ServiceItem {
  id: string;
  title: string;
  category: 'clinical' | 'emergency' | 'surgery' | 'preventive' | 'diagnostics';
  description: string;
  longDescription: string;
  icon: string;
  badge?: string;
  highlights: string[];
  estimatedTime?: string;
  whatsappMessage: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  avatar?: string;
  rating: number;
  date: string;
  content: string;
  badge: string;
  petMentioned?: string;
  verified: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'pacientes' | 'instalaciones' | 'tratamientos' | 'cirugias';
  imageUrl: string;
  fallbackUrl: string;
  description: string;
  tag: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'horarios' | 'urgencias' | 'pagos' | 'servicios';
}

export interface AppointmentFormData {
  ownerName: string;
  phone: string;
  petName: string;
  petType: 'perro' | 'gato' | 'otro';
  serviceType: string;
  urgencyLevel: 'normal' | 'alta' | 'emergencia';
  preferredDate: string;
  preferredTime: string;
  notes: string;
}
