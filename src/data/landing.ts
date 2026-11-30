const whatsappNumber = '523348153699';

export const createWhatsappUrl = (message: string) =>
	`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

export const whatsappUrl = createWhatsappUrl('Hola AVANCIA, quiero platicarles sobre un proyecto para mi negocio.');

export const navLinks = [
	{ label: 'Inicio', href: '#home' },
	{ label: 'Servicios', href: '#servicios' },
	{ label: 'Proyectos', href: '#proyectos' },
	{ label: 'Proceso', href: '#proceso' },
	{ label: 'Contacto', href: '#contacto' },
];

export const benefitItems = [
	{ title: '01 — Diseño estratégico', description: 'No solo se ve moderna. Tu página transmite confianza y profesionalismo desde el primer segundo.', icon: 'fa-compass-drafting' },
	{ title: '02 — Perfecta en cualquier dispositivo', description: 'Experiencia fluida y rápida en celular, tablet y computadora.', icon: 'fa-mobile-screen-button' },
	{ title: '03 — Conversión directa por WhatsApp', description: 'Botones y llamadas a la acción pensadas para generar más mensajes y clientes.', icon: 'fa-whatsapp' },
	{ title: '04 — Optimizada para búsquedas locales', description: 'Preparada para negocios que quieren aparecer mejor en Google y destacar en su zona.', icon: 'fa-location-dot' },
	{ title: '05 — Rápida, ligera y moderna', description: 'Carga veloz, animaciones suaves y una estructura preparada para crecer.', icon: 'fa-bolt' },
];

export const serviceItems = [
	'Presencia digital premium',
	'Sitios enfocados en conversión',
	'Desarrollo web personalizado',
	'Automatización e integración',
	'Optimización y escalabilidad',
];

interface PortfolioProject {
	title: string;
	description: string;
	image: string;
	alt: string;
	href: string;
	status?: string;
	caption?: string;
	photos: { image: string; alt: string; caption?: string }[];
	badges: string[];
}

export const projectItems: PortfolioProject[] = [
	{
		title: 'NutriA',
		description: 'NutriA reúne el expediente clínico, las mediciones, los planes alimenticios y las citas en un mismo espacio de trabajo. Desde el panel de pacientes, el equipo puede consultar los avisos pendientes, revisar el seguimiento y continuar la atención de cada persona.',
		image: '/nutria.webp',
		alt: 'Panel de pacientes de NutriA con datos anonimizados',
		href: 'https://nutri-a-six.vercel.app/',
		photos: [
			{ image: '/proyectos/nutria-resumen.webp', alt: 'Resumen de la clínica con indicadores ocultos' },
			{ image: '/proyectos/nutria-mediciones.webp', alt: 'Comparación de mediciones con valores ocultos' },
			{ image: '/proyectos/nutria-calculo.webp', alt: 'Herramienta de cálculo nutricional con resultados ocultos' },
			{ image: '/proyectos/nutria-seguimiento.webp', alt: 'Seguimiento de comidas con datos del paciente ocultos' },
			{ image: '/proyectos/nutria-plan.webp', alt: 'Editor de planes alimenticios con datos ocultos' },
			{ image: '/proyectos/nutria-citas.webp', alt: 'Calendario de citas con datos de las consultas ocultos' },
			{ image: '/proyectos/nutria-horarios.webp', alt: 'Configuración de horarios y días no laborables' },
			{ image: '/proyectos/nutria-acceso.webp', alt: 'Página pública de NutriA' },
		],
		badges: ['React', 'Node.js', 'MongoDB'],
	},
	{
		title: 'Agencia de terrenos',
		description: 'Portafolio inmobiliario para presentar terrenos y propiedades en venta. El visitante puede filtrar el catálogo por tipo de propiedad, ubicar los inmuebles en un mapa interactivo y solicitar una cita con la agencia por WhatsApp.',
		image: '/proyectos/noe-inicio.webp',
		alt: 'Portada del sitio inmobiliario de Noé Aguilera',
		href: 'https://noeaguilera.com',
		photos: [
			{ image: '/proyectos/noe-catalogo.webp', alt: 'Catálogo inmobiliario con filtros por tipo de propiedad' },
			{ image: '/proyectos/noe-mapa.webp', alt: 'Mapa interactivo de propiedades de Noé Aguilera' },
			{ image: '/proyectos/noe-citas.webp', alt: 'Formulario de citas y mapa de la oficina inmobiliaria' },
		],
		badges: ['Inmobiliaria', 'Ventas', 'Responsive'],
	},
	{
		title: "Salón Diego’s",
		description: 'Sitio para un salón de eventos que muestra el espacio en una galería y reúne en un solo lugar la información para planear una celebración. Los accesos de contacto permiten consultar disponibilidad y solicitar una cotización para una fecha.',
		image: '/proyectos/diego-inicio.webp',
		alt: "Portada del sitio con una vista panorámica del salón",
		caption: "Portada. Una vista del salón ya montado presenta el espacio y ofrece dos accesos directos: consultar una fecha o explorar los paquetes.",
		href: 'https://salon-diegos.vercel.app/',
		photos: [
			{ image: '/proyectos/diego-salon.webp', alt: "Presentación del salón con la pista de baile iluminada", caption: "El salón. La fotografía muestra la pista de baile, la iluminación y la distribución de las mesas para que el visitante pueda imaginar el espacio durante su evento." },
			{ image: '/proyectos/diego-eventos.webp', alt: "Tarjetas para bodas, XV años y graduaciones", caption: "Tipos de eventos. Bodas, XV años y graduaciones tienen tarjetas propias, cada una con un enlace para solicitar una cotización según la ocasión." },
			{ image: '/proyectos/diego-paquetes.webp', alt: "Comparación de los paquetes Esencial, Celebración y Todo Incluido", caption: "Paquetes. La comparación muestra qué incluye cada opción, desde renta y mobiliario hasta decoración, alimentos o coordinación, según el paquete elegido." },
			{ image: '/proyectos/diego-cotizacion.webp', alt: "Formulario para solicitar disponibilidad por WhatsApp", caption: "Solicitud de cotización. El formulario reúne el tipo de evento, la fecha, el número de invitados y el paquete de interés para iniciar la consulta por WhatsApp." },
			{ image: '/proyectos/diego-galeria.webp', alt: "Galería de montajes, pasteles y decoración floral", caption: "Galería por categorías. Los filtros permiten explorar fotos de bodas, XV años, decoraciones e instalaciones para comparar distintos montajes." },
			{ image: '/proyectos/diego-detalle.webp', alt: "Detalle floral resaltado en la galería", caption: "Detalle de la galería. Al pasar el cursor sobre una foto aparece su título y un icono de ampliación para que el visitante pueda explorar el montaje." },
			{ image: '/proyectos/diego-ubicacion.webp', alt: "Mapa del salón en Encarnación de Díaz y opciones para llegar", caption: "Ubicación y visitas. El mapa sitúa el salón en Encarnación de Díaz, Jalisco. Los botones permiten abrir la ruta en Waze o solicitar una visita." },
		],
		badges: ['Eventos', 'Reservas', 'Galería'],
	},
	{
		title: 'Nutrióloga Alondra',
		description: 'Sitio profesional para la nutrióloga Alondra Aldana. Presenta su consulta y su enfoque de atención en Encarnación de Díaz, Jalisco, con una vía directa para que las personas puedan solicitar una cita desde el celular.',
		image: '/Alondra.webp',
		alt: 'Proyecto de nutrióloga Alondra',
		href: 'https://alondraaldananutricion.vercel.app/',
		photos: [
			{ image: '/proyectos/alondra-sitio.webp', alt: 'Portada de Alondra Aldana Nutrición' },
		],
		badges: ['Salud', 'Branding', 'Citas'],
	},
	{
		title: 'AgroSutti Queso',
		description: 'Catálogo digital para AgroSutti, una marca de quesos. Las fotografías y las fichas de producto ayudan a conocer su oferta, y los enlaces de contacto facilitan preguntar por presentaciones, disponibilidad o pedidos.',
		image: '/proyectos/agrosutti-portada.webp',
		alt: "Portada de AgroSutti con queso fundido",
		caption: "Portada. La fotografía de queso fundido presenta la marca y deja a la vista dos acciones: explorar los productos y hacer un pedido.",
		href: 'https://agro-sutti-chi.vercel.app/',
		photos: [
			{ image: '/proyectos/agrosutti-historia.webp', alt: "Línea del tiempo de AgroSutti", caption: "Historia. Una línea del tiempo recorre los orígenes de Granja Makelisa, su transición a la producción lechera y el nacimiento de AgroSutti en 2019." },
			{ image: '/proyectos/agrosutti-granja.webp', alt: "Tarjetas sobre el ganado, el equipo y los cultivos de Granja Makelisa", caption: "Granja Makelisa. La sección explica cómo se organiza la granja familiar y presenta por separado el ganado lechero, la infraestructura y los cultivos para forraje." },
			{ image: '/proyectos/agrosutti-proceso.webp', alt: "Etapas del proceso y fotografía del ganado", caption: "Proceso de producción. Un recorrido numerado permite explorar etapas como la cría, la alimentación, la higiene, el ordeño y el cuajado." },
			{ image: '/proyectos/agrosutti-productos.webp', alt: "Catálogo con quesos asadero, mozzarella y Chihuahua", caption: "Catálogo de quesos. Las fichas muestran el empaque, el nombre y los usos de cada variedad, desde asadero en bola y en barra hasta mozzarella y queso Chihuahua." },
			{ image: '/proyectos/agrosutti-menu.webp', alt: "Menú de brunch con molletes, flautas y tortas", caption: "Menú artesanal. La sección de brunch muestra fotos, descripciones, opciones de porción y precios de platillos como molletes, flautas y tortas." },
		],
		badges: ['Comida', 'Quesos', 'Catalogo'],
	},
	{
		title: 'Venta de baterías',
		description: 'Catálogo web de baterías industriales para que los clientes puedan explorar la oferta antes de comprar. La navegación organiza los productos y el acceso a WhatsApp permite consultar qué batería se ajusta a sus necesidades.',
		image: '/Gibs.webp',
		alt: 'Proyecto de venta de baterías',
		href: 'https://gibs1.vercel.app/',
		photos: [
			{ image: '/proyectos/gibs-sitio.webp', alt: 'Portada de GIBS y sus accesos para cotizar o ver baterías' },
		],
		badges: ['Catálogo', 'WhatsApp', 'Conversión'],
	},
	{
		title: 'Mármoles y Granitos La Providencia',
		description: 'Catálogo público de cubiertas, acabados y accesorios, organizado por tipo de producto para facilitar la consulta. El proyecto también incluye un panel interno para dar seguimiento a trabajos por etapa, coordinar al personal y consultar los indicadores del taller.',
		image: '/proyectos/providencia-portada.webp',
		alt: 'Portada pública de Mármoles y Granitos La Providencia',
		href: 'https://marmolesygranitoslaprovidencia.vercel.app/catalogo',
		photos: [
			{ image: '/proyectos/providencia-catalogo.webp', alt: 'Catálogo público de cubiertas y acabados' },
			{ image: '/proyectos/providencia-panel.webp', alt: 'Panel interno de La Providencia con los nombres de trabajos ocultos' },
			{ image: '/proyectos/providencia-clientes.webp', alt: 'Directorio de clientes con nombres y datos de contacto ocultos' },
			{ image: '/proyectos/providencia-trabajadores.webp', alt: 'Directorio de trabajadores con nombres y teléfonos ocultos' },
			{ image: '/proyectos/providencia-trabajos.webp', alt: 'Seguimiento de trabajos con datos identificables ocultos' },
			{ image: '/proyectos/providencia-calendario.webp', alt: 'Calendario de producción con los textos de las tareas ocultos' },
		],
		badges: ['Catálogo', 'Panel de gestión'],
	},
];

export const processSteps = [
	{ title: 'Analizo tu negocio', description: 'Analizamos tu negocio, objetivos y clientes para crear una solución alineada a lo que realmente necesitas.' },
	{ title: 'Diseñamos la estrategia visual', description: 'Definimos estructura, diseño y experiencia para transmitir profesionalismo y generar confianza.' },
	{ title: 'Desarrollamos la experiencia', description: 'Construimos una página rápida, moderna y optimizada para dispositivos móviles y conversión.' },
	{ title: 'Lanzamos y optimizamos', description: 'Publicamos tu proyecto y dejamos todo listo para captar clientes y escalar tu presencia digital.' },
];

export const packageItems = [
	{
		title: 'Básico',
		price: 'desde $3,500 MXN',
		description: 'Ideal para negocios que buscan una presencia profesional rápida y efectiva.',
		includes: [
			'Landing page profesional',
			'Diseño responsive',
			'Botón directo a WhatsApp',
			'Hasta 4 secciones',
			'Optimización básica SEO',
			'Publicación online',
			'1 revisión incluida',
		],
		featured: false,
	},
	{
		title: 'Profesional',
		price: 'desde $8,500 MXN',
		description: 'La opción más recomendada para negocios que quieren destacar y generar más clientes.',
		includes: [
			'Todo lo del básico',
			'Hasta 7 secciones',
			'Diseño premium personalizado',
			'Copy orientado a conversión',
			'Galería o proyectos',
			'Formularios de contacto',
			'Optimización visual avanzada',
			'SEO básico',
			'Animaciones y efectos modernos',
			'Mayor enfoque en conversión',
			'2 revisiones incluidas',
		],
		featured: true,
	},
	{
		title: 'Avanzado',
		price: 'desde $15,000+ MXN',
		description: 'Para negocios que necesitan un sistema más potente, escalable y personalizado.',
		includes: [
			'Todo lo del profesional',
			'Sistema administrable',
			'Integraciones personalizadas',
			'Base de datos',
			'Panel administrativo',
			'Automatizaciones',
			'Catálogo dinámico',
			'Escalabilidad',
			'Desarrollo personalizado',
			'Funciones avanzadas',
			'Mayor optimización y rendimiento',
		],
		featured: false,
	},
];

export const faqItems = [
	{ question: '¿Cuánto tarda?', answer: 'La mayoría de proyectos se entregan entre 7 y 15 días hábiles, según contenido, alcance y rondas de ajuste.' },
	{ question: '¿Incluye dominio?', answer: 'Puedo ayudarte a configurarlo y recomendarte la opción más conveniente, aunque el costo del dominio depende del proveedor.' },
	{ question: '¿Puedo pedir cambios?', answer: 'Sí, trabajamos con ajustes definidos para afinar textos, bloques y detalles visuales antes de publicar.' },
	{ question: '¿La página funciona en celular?', answer: 'Sí, cada entrega está pensada para verse y funcionar bien en celular, tablet y escritorio.' },
];

export const socialLinks = [
	{ label: 'Instagram', href: 'https://www.instagram.com/marco.olivares.guzman/' },
	{ label: 'Facebook', href: 'https://www.facebook.com/marco.olivaresguzman?locale=es_LA' },
	{ label: 'TikTok', href: 'https://www.tiktok.com/@marcowebstudio?_r=1&_t=ZS-96Wv3wDXamS' },
];