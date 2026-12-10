export type BandTheme = 'cream' | 'sage' | 'blush';

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  whatsappTopic: string;
}

export interface ServiceBandFooter {
  whatsappNumber: string;
  whatsappDisplay: string;
  whatsappGreeting: string;
  portfolioUrl: string;
  portfolioLabel: string;
}

export interface ServiceBandData {
  id: string;
  eyebrow: string;
  eyebrowHref?: string;
  theme: BandTheme;
  accentEyebrow?: boolean;
  whatsappNumber?: string;
  whatsappGreeting?: string;
  footerActions?: ServiceBandFooter;
  items: ServiceItem[];
}

export interface ClientReviewImage {
  id: string;
  src: string;
  client: string;
  business: string;
  alt: string;
}

export const BRAND = {
  name: 'mmm',
  subtitle: 'Marketing y Publicidad',
  tagline: 'Gestión de Redes Sociales y Campañas Publicitarias',
  manifestoLines: ['Las redes', 'no se llenan.', 'Se piensan.'],
  manifestoNote:
    'Cada publicación, cada video y cada anuncio responde a un objetivo claro: construir una marca coherente que conecte con las personas correctas y genere resultados reales.',
  contactHeading: '¿Arrancamos? Escribime.',
  whatsappDisplay: '+54 9 341 654 1321',
  whatsappCopyValue: '+5493416541321',
  whatsappNumber: '5493416541321',
  instagramHandle: '@mmm.mktdigital',
  instagramUrl: 'https://www.instagram.com/mmm.mktdigital/',
  email: 'mariattimicaela@gmail.com',
  developerCredit: 'Matías Mariatti',
  developerWhatsappNumber: '5493468640642',
  developerWhatsappDisplay: '+54 9 3468 640642',
  developerPortfolioUrl: 'https://matiasmariatti.netlify.app/trabajos',
};

export const SERVICE_BANDS: ServiceBandData[] = [
  {
    id: 'redes',
    eyebrow: 'SERVICIOS · GESTIÓN DE REDES SOCIALES',
    theme: 'cream',
    items: [
      {
        number: '01',
        title: 'Planificación y calendario de ideas estratégicas',
        description:
          'Definimos pilares de contenido, tono de voz y un calendario mensual pensado para posicionar tu marca sin improvisar.',
        whatsappTopic: 'Planificación y calendario de redes sociales',
      },
      {
        number: '02',
        title: 'Manejo de redes sociales',
        description:
          'Gestión integral de publicaciones, historias, optimización de perfil y coherencia visual para mantener tu comunidad activa.',
        whatsappTopic: 'Manejo de redes sociales',
      },
      {
        number: '03',
        title: 'Diseño de piezas gráficas',
        description:
          'Placas, carruseles, portadas y recursos visuales alineados a la identidad de tu negocio para destacar en el feed.',
        whatsappTopic: 'Diseño de piezas gráficas',
      },
    ],
  },
  {
    id: 'contenido',
    eyebrow: 'SERVICIOS · CREACIÓN DE CONTENIDO',
    theme: 'sage',
    items: [
      {
        number: '01',
        title: 'Creación de contenido',
        description:
          'Guiones, conceptos creativos y piezas pensadas para formatos actuales que retienen atención y transmiten valor.',
        whatsappTopic: 'Creación de contenido',
      },
      {
        number: '02',
        title: 'Grabación de videos y voz en off',
        description:
          'Producción audiovisual dinámica y locuciones claras para Reels, TikTok y anuncios con identidad propia.',
        whatsappTopic: 'Grabación de videos y voz en off',
      },
      {
        number: '03',
        title: 'Edición de contenido',
        description:
          'Montaje ágil, ritmo, subtítulos, corrección estética y adaptación a cada plataforma para maximizar el alcance.',
        whatsappTopic: 'Edición de contenido',
      },
    ],
  },
  {
    id: 'publicidad',
    eyebrow: 'SERVICIOS · PUBLICIDAD',
    theme: 'blush',
    items: [
      {
        number: '01',
        title: 'Anuncios en Meta',
        description:
          'Configuración y gestión de campañas en Instagram y Facebook Ads orientadas a consultas, tráfico o ventas.',
        whatsappTopic: 'Anuncios en Meta',
      },
      {
        number: '02',
        title: 'Estrategia y segmentación',
        description:
          'Definición de audiencias, creatividades y presupuestos para llegar exactamente a tus potenciales clientes.',
        whatsappTopic: 'Estrategia y segmentación publicitaria',
      },
      {
        number: '03',
        title: 'Seguimiento y resultados',
        description:
          'Monitoreo continuo, optimización de rendimiento y reportes claros para tomar decisiones basadas en datos.',
        whatsappTopic: 'Seguimiento y resultados de campañas',
      },
    ],
  },
  {
    id: 'web',
    eyebrow: 'PÁGINA WEB · DESARROLLADA POR MATÍAS MARIATTI →',
    eyebrowHref: BRAND.developerPortfolioUrl,
    theme: 'cream',
    accentEyebrow: true,
    whatsappNumber: BRAND.developerWhatsappNumber,
    whatsappGreeting: 'Hola Matías! Vengo desde la web de mmm. y me interesa consultar por:',
    footerActions: {
      whatsappNumber: BRAND.developerWhatsappNumber,
      whatsappDisplay: BRAND.developerWhatsappDisplay,
      whatsappGreeting:
        'Hola Matías! Vengo desde la web de mmm. y quiero consultar por una página web.',
      portfolioUrl: BRAND.developerPortfolioUrl,
      portfolioLabel: 'Ver trabajos de Matías Mariatti',
    },
    items: [
      {
        number: '01',
        title: 'Página web básica',
        description:
          'Landing page moderna, rápida y adaptable a celulares, ideal para presentar tus servicios y recibir consultas directas.',
        whatsappTopic: 'Página web básica',
      },
      {
        number: '02',
        title: 'Sitio corporativo',
        description:
          'Web institucional multipágina con arquitectura clara, SEO técnico y diseño a medida alineado a tu branding.',
        whatsappTopic: 'Sitio corporativo',
      },
      {
        number: '03',
        title: 'Plataforma a medida',
        description:
          'Desarrollo de aplicaciones web personalizadas con funcionalidades específicas, integraciones y panel autogestionable.',
        whatsappTopic: 'Plataforma web a medida',
      },
    ],
  },
];

export const CLIENT_REVIEW_IMAGES: ClientReviewImage[] = [
  {
    id: 'caro-kinea',
    src: './comentarios/6.png',
    client: 'Caro',
    business: 'KINEA',
    alt: 'Testimonio de Caro de KINEA sobre el trabajo de identidad y redes con Mica de mmm.',
  },
  {
    id: 'nati-nutricion',
    src: './comentarios/16.png',
    client: 'Nati',
    business: 'Nutrición en Equilibrio',
    alt: 'Testimonio de Nati de Nutrición en Equilibrio sobre trabajar con Mica de mmm.',
  },
  {
    id: 'ivana-coach',
    src: './comentarios/21.png',
    client: 'Ivana',
    business: 'IVI LIFE COACH',
    alt: 'Testimonio de Ivana de IVI LIFE COACH sobre branding, estrategia y publicidad con mmm.',
  },
  {
    id: 'ceci-bustos',
    src: './comentarios/29.png',
    client: 'Ceci Bustos',
    business: 'Cosmetóloga',
    alt: 'Testimonio de Ceci Bustos, cosmetóloga, sobre estrategias y planificación con Mica de mmm.',
  },
];

export const INQUIRY_OPTIONS = [
  'Gestión de Redes Sociales',
  'Creación de Contenido',
  'Publicidad en Meta',
  'Página Web',
  'Propuesta integral',
];

export function buildWhatsAppUrl(
  message: string,
  phoneNumber: string = BRAND.whatsappNumber
): string {
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}
