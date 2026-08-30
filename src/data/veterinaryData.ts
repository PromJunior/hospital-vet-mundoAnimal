import { ServiceItem, ReviewItem, GalleryItem, FAQItem } from '../types';

export const CLINIC_INFO = {
  name: 'Hospital Veterinario Mundo Animal',
  branch: 'Sede El Milagro',
  tagline: 'Cuidado médico de alta calidad, empatía y vocación por la vida de tus mascotas',
  phone: '949 305 060',
  phoneFormatted: '+51 949 305 060',
  whatsappUrl: 'https://wa.me/51949305060',
  address: 'Av Miguel Grau 811, Huanchaco 13014',
  reference: 'Sede El Milagro, Huanchaco, La Libertad, Perú',
  plusCode: 'XWFP+H7 Huanchaco',
  googleMapsUrl: 'https://maps.google.com/?q=-8.0260748,-79.0643371',
  wazeUrl: 'https://waze.com/ul?ll=-8.0260748,-79.0643371&navigate=yes',
  rating: 4.3,
  totalReviews: 151,
  schedule: {
    weekdays: 'Lunes a Sábado: 8:00 AM - 12:00 AM (Medianoche)',
    sunday: 'Domingos: 9:00 AM - 8:00 PM',
    emergencyNotice: 'Atención continua para casos de urgencia'
  }
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'diagnostico-clinico',
    title: 'Diagnóstico Clínico Avanzado',
    category: 'diagnostics',
    icon: 'Stethoscope',
    badge: 'Especialidad',
    description: 'Evaluación exhaustiva de signos vitales, sintomatología y descartes de patologías complejas.',
    longDescription: 'Contamos con protocolos médicos rigurosos para identificar con precisión la causa del malestar de tu mascota. Desde problemas digestivos y respiratorios hasta cuadros neurológicos y dermatológicos.',
    highlights: ['Análisis clínico detallado', 'Descarte de enfermedades virales/bacterianas', 'Seguimiento riguroso de evolución', 'Plan terapéutico personalizado'],
    estimatedTime: '30 - 45 min',
    whatsappMessage: 'Hola, deseo agendar una consulta de diagnóstico clínico para mi mascota.'
  },
  {
    id: 'urgencias-hospitalizacion',
    title: 'Urgencias & Hospitalización',
    category: 'emergency',
    icon: 'ShieldAlert',
    badge: 'Horario Extendido',
    description: 'Manejo de emergencias médicas, fluidoterapia, oxigenoterapia y monitoreo intensivo.',
    longDescription: 'Área equipada para estabilizar mascotas con traumatismos, intoxicaciones, torsión gástrica, parásitos sanguíneos y emergencias críticas hasta las 12:00 a.m.',
    highlights: ['Monitoreo continuo de constantes', 'Boxes climatizados y desinfectados', 'Terapia endovenosa controlada', 'Atención inmediata sin demora'],
    estimatedTime: 'Atención Inmediata',
    whatsappMessage: '¡URGENCIA! Necesito atención inmediata para mi mascota en el Hospital de El Milagro.'
  },
  {
    id: 'tratamientos-medicamentos',
    title: 'Tratamientos & Cuidados Continuos',
    category: 'clinical',
    icon: 'Syringe',
    badge: 'Recuperación',
    description: 'Administración protocolizada de antibióticos, analgésicos, curaciones y terapias de soporte.',
    longDescription: 'Garantizamos que tu mascota complete sus ciclos de tratamiento bajo la supervisión directa de nuestros médicos veterinarios, asegurando una recuperación efectiva.',
    highlights: ['Control del dolor agudo y crónico', 'Curaciones especializadas', 'Manejo de heridas y suturas', 'Control de progreso y alta médica'],
    estimatedTime: '20 - 40 min',
    whatsappMessage: 'Hola, requiero información para continuar el tratamiento médico de mi perrito/gatito.'
  },
  {
    id: 'cirugia-esterilizacion',
    title: 'Cirugías & Esterilizaciones',
    category: 'surgery',
    icon: 'Activity',
    badge: 'Quirófano Seguro',
    description: 'Procedimientos quirúrgicos de tejidos blandos, cesáreas y esterilización preventiva.',
    longDescription: 'Quirófano esterilizado con monitoreo anestésico permanente, minimizando riesgos y asegurando una rápida recuperación post-operatoria para caninos y felinos.',
    highlights: ['Evaluación pre-quirúrgica completa', 'Monitoreo multiparamétrico', 'Esterilizaciones y castraciones seguras', 'Medicamento analgésico post-operatorio'],
    estimatedTime: '1 - 3 horas',
    whatsappMessage: 'Hola, deseo cotizar y consultar fechas disponibles para una cirugía/esterilización.'
  },
  {
    id: 'vacunas-desparasitacion',
    title: 'Vacunación & Medicina Preventiva',
    category: 'preventive',
    icon: 'HeartPulse',
    badge: 'Prevención',
    description: 'Esquemas completos de inmunización (quíntuple, séxtuple, antirrábica) y antiparasitarios.',
    longDescription: 'Protege a cachorros y adultos contra parvovirus, distémper, leucemia felina, rabia y parásitos internos/externos con vacunas de marcas internacionales certificadas.',
    highlights: ['Cartilla de vacunación digital y física', 'Vacunas de alta eficacia comprobada', 'Control de pulgas, garrapatas y ácaros', 'Asesoría en nutrición preventiva'],
    estimatedTime: '20 min',
    whatsappMessage: 'Hola, deseo agendar la vacunación o desparasitación para mi mascota.'
  },
  {
    id: 'laboratorio-ecografia',
    title: 'Ecografía & Exámenes Auxiliares',
    category: 'diagnostics',
    icon: 'FileCheck2',
    badge: 'Tecnología',
    description: 'Imágenes ecográficas y pruebas sanguíneas rápidas para corroborar diagnósticos en el acto.',
    longDescription: 'Evaluación de órganos abdominales, gestación, vejiga, riñones y perfiles hematológicos para tomar decisiones médicas certeras y a tiempo.',
    highlights: ['Ecografía abdominal y gestacional', 'Hemograma y bioquímica', 'Pruebas rápidas virales (distemper/parvo)', 'Resultados claros explicados por el doctor'],
    estimatedTime: '30 - 60 min',
    whatsappMessage: 'Hola, necesito programar una ecografía o exámenes de laboratorio para mi mascota.'
  }
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Miguel Arteaga Guevara',
    rating: 5,
    date: 'Hace 2 meses',
    badge: 'Cliente Verificado en Google',
    petMentioned: 'Mascota familiar',
    content: 'Excelente, el doctor y su personal son unas personas muy buenas y tratables con los animalitos 🫶🏻. Tienen muchísima paciencia y dedicación en cada consulta.',
    verified: true
  },
  {
    id: 'rev-2',
    author: 'Nancy Sandoval Villegas',
    rating: 5,
    date: 'Hace 3 meses',
    badge: 'Cliente Verificado en Google',
    petMentioned: 'Rocky (Perrito)',
    content: 'Gracias a su buen diagnóstico mi perrito Rocky ya está mucho mejor ❤️🐕 excelentes Veterinarios muchas gracias ❤️. Supieron exactamente qué medicación darle cuando otros no acertaban.',
    verified: true
  },
  {
    id: 'rev-3',
    author: 'Adriana Guzmán',
    rating: 5,
    date: 'Hace 4 meses',
    badge: 'Local Guide Google • 48 reseñas',
    petMentioned: 'Gatito en estado delicado',
    content: 'Estoy súper agradecida con el personal... llevé a mi gatito muy delicado y dimos con lo que tenía. Viajé desde Puerto Malabrigo por 5 días seguidos por el tratamiento y hoy gracias a Dios ya está recuperado. Recomendado 100%.',
    verified: true
  },
  {
    id: 'rev-4',
    author: 'Carlos Miranda Rojas',
    rating: 5,
    date: 'Hace 1 mes',
    badge: 'Cliente Local Huanchaco',
    petMentioned: 'Luna (Golden Retriever)',
    content: 'La atención de noche nos salvó la vida con Luna que se había intoxicado. El horario extendido hasta medianoche es vital en El Milagro. Muy profesionales y amables.',
    verified: true
  },
  {
    id: 'rev-5',
    author: 'Lucía Paredes Soto',
    rating: 5,
    date: 'Hace 5 meses',
    badge: 'Cliente Verificado',
    petMentioned: 'Michi & Zeus',
    content: 'Precios justos, explicaciones claras del veterinario y un trato amoroso. Se nota la vocación de servicio que tienen con los animales.',
    verified: true
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Monitoreo y Recuperación de Paciente Canino',
    category: 'pacientes',
    imageUrl: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&q=80&w=900',
    fallbackUrl: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=900',
    description: 'Atención personalizada y acompañamiento constante durante el proceso de recuperación post-tratamiento.',
    tag: 'Hospitalización Canina'
  },
  {
    id: 'gal-2',
    title: 'Cuidado y Evaluación Especializada Felina',
    category: 'pacientes',
    imageUrl: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=900',
    fallbackUrl: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&q=80&w=900',
    description: 'Ambiente tranquilo diseñado especialmente para reducir el estrés en gatos.',
    tag: 'Medicina Felina'
  },
  {
    id: 'gal-3',
    title: 'Consultorio Clínico y Diagnóstico',
    category: 'instalaciones',
    imageUrl: 'https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&q=80&w=900',
    fallbackUrl: 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?auto=format&fit=crop&q=80&w=900',
    description: 'Equipamiento estéril para auscultación, pesaje y evaluación clínica completa.',
    tag: 'Consultorio 1'
  },
  {
    id: 'gal-4',
    title: 'Área Quirúrgica e Instrumental',
    category: 'cirugias',
    imageUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=900',
    fallbackUrl: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=900',
    description: 'Espacio higiénico y tecnología de control térmico para cirugías seguras.',
    tag: 'Quirófano'
  },
  {
    id: 'gal-5',
    title: 'Control de Cachorros y Plan Vacunal',
    category: 'tratamientos',
    imageUrl: 'https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&q=80&w=900',
    fallbackUrl: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=900',
    description: 'Inmunizaciones y chequeos de crecimiento para los más pequeños del hogar.',
    tag: 'Preventiva'
  },
  {
    id: 'gal-6',
    title: 'Farmacia Veterinaria y Medicamentos',
    category: 'instalaciones',
    imageUrl: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&q=80&w=900',
    fallbackUrl: 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&q=80&w=900',
    description: 'Stock garantizado de antibióticos, fluidos y sueros de grado veterinario.',
    tag: 'Farmacia'
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'horarios',
    question: '¿Hasta qué hora atienden en la Sede El Milagro?',
    answer: 'Atendemos de Lunes a Sábado desde las 8:00 AM hasta las 12:00 AM (medianoche). Los Domingos abrimos de 9:00 AM a 8:00 PM. Para emergencias o consultas fuera de hora puedes escribirnos directamente por WhatsApp.'
  },
  {
    id: 'faq-2',
    category: 'urgencias',
    question: '¿Qué debo hacer si mi mascota tiene una urgencia?',
    answer: 'Comunícate de inmediato al 949 305 060 o dirígete a nuestra sede en Av. Miguel Grau 811, El Milagro. Mientras vienes, mantén a tu mascota abrigada, en posición lateral si está inconsciente, y evita darle medicamentos caseros.'
  },
  {
    id: 'faq-3',
    category: 'servicios',
    question: '¿Atienden tanto a perros como a gatos u otros animales?',
    answer: 'Sí, contamos con protocolos clínicos diferenciados para caninos y felinos para reducir el estrés. También atendemos pequeñas mascotas como conejos y cobayos.'
  },
  {
    id: 'faq-4',
    category: 'pagos',
    question: '¿Cuáles son los métodos de pago aceptados?',
    answer: 'Aceptamos transferencias bancarias, Yape, Plin, tarjetas de débito/crédito y efectivo para tu total comodidad.'
  },
  {
    id: 'faq-5',
    category: 'servicios',
    question: '¿Es necesario agendar cita previa o puedo ir directo?',
    answer: 'Puedes acudir directamente por orden de llegada o urgencia, pero recomendamos escribirnos previamente por WhatsApp para reservar un horario preferente y evitar tiempos de espera.'
  }
];
