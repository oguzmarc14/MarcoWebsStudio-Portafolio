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
	id: string;
	title: string;
	description: string;
	image: string;
	alt: string;
	href: string;
	status?: string;
	caption: string;
	photos: { image: string; alt: string; caption: string }[];
	badges: string[];
}

export const projectItems: PortfolioProject[] = [
	{
		id: 'el-paso-ranch',
		title: 'El Paso Ranch',
		status: 'En creación',
		description: 'Tienda vaquera en desarrollo para El Paso Ranch. La demo muestra el diseño de la portada y permite explorar el catálogo, filtrar por colección y talla, y probar la bolsa con productos de ejemplo.',
		image: '/proyectos/el-paso-ranch-portada.webp',
		alt: 'Portada de El Paso Ranch con letrero de madera y jinete al atardecer',
		caption: 'Portada. El letrero de El Paso Ranch inspira la identidad de la tienda. Desde aquí se abre el catálogo.',
		href: 'https://avancia-mx.vercel.app/el-paso-ranch/',
		photos: [
			{ image: '/proyectos/el-paso-ranch-catalogo.webp', alt: 'Catálogo vaquero con colecciones Hombre y Mujer y filtros a la izquierda', caption: 'Catálogo de demostración con colecciones, filtros por categoría y talla, y tarjetas con precios de ejemplo.' },
			{ image: '/proyectos/el-paso-ranch-detalle.webp', alt: 'Ficha de Botas Sierra con selector de talla y cantidad', caption: 'Ficha de producto. El comprador elige la talla y la cantidad antes de agregar la pieza a la bolsa de prueba.' },
		],
		badges: ['Comercio electrónico', 'Catálogo', 'Demo'],
	},
	{
		id: 'nutria',
		title: 'NutriA',
		description: 'NutriA reúne el expediente clínico, las mediciones, los planes alimenticios y las citas en un mismo espacio de trabajo. Desde el panel de pacientes, el equipo puede consultar los avisos pendientes, revisar el seguimiento y continuar la atención de cada persona.',
		image: '/proyectos/nutria-portada.webp',
		alt: 'Portada de NutriA con vistas de la aplicación para profesionales y pacientes',
		caption: "Portada de NutriA. Presenta la plataforma web y Android, el expediente digital, la agenda, el progreso y los hábitos.",
		href: 'https://nutri-a-six.vercel.app/',
		photos: [
			{ image: '/nutria.webp', alt: 'Panel de pacientes de NutriA con datos anonimizados', caption: "Panel de pacientes. Las fichas reúnen avisos, mediciones y próximas consultas para retomar la atención desde un solo lugar." },
			{ image: '/proyectos/nutria-resumen.webp', alt: 'Resumen de la clínica con indicadores ocultos', caption: "Resumen de la clínica. El tablero organiza los indicadores de pacientes y los gráficos de seguimiento." },
			{ image: '/proyectos/nutria-mediciones.webp', alt: 'Comparación de mediciones con valores ocultos', caption: "Mediciones. La tabla compara registros por fecha y permite seleccionar un indicador para revisar su evolución." },
			{ image: '/proyectos/nutria-calculo.webp', alt: 'Herramienta de cálculo nutricional con resultados ocultos', caption: "Cálculo nutricional. El profesional puede ajustar los parámetros y revisar las estimaciones de energía y macronutrientes antes de guardar un borrador." },
			{ image: '/proyectos/nutria-seguimiento.webp', alt: 'Seguimiento de comidas con datos del paciente ocultos', caption: "Seguimiento. El panel reúne el cumplimiento del plan, la actividad alimenticia y los registros que se pueden filtrar por fecha." },
			{ image: '/proyectos/nutria-plan.webp', alt: 'Editor de planes alimenticios con datos ocultos', caption: "Editor de planes. La pantalla permite organizar comidas y platillos, con un panel lateral que muestra cómo se distribuyen las metas del plan." },
			{ image: '/proyectos/nutria-citas.webp', alt: 'Calendario de citas con datos de las consultas ocultos', caption: "Agenda. Las vistas de mes, semana, día y lista permiten consultar las citas y distinguir sus estados por color." },
			{ image: '/proyectos/nutria-horarios.webp', alt: 'Configuración de horarios y días no laborables', caption: "Disponibilidad. La clínica puede definir su horario, marcar descansos y bloquear días para nuevas reservas." },
			{ image: '/proyectos/nutria-acceso.webp', alt: 'Página pública de NutriA', caption: "Sitio público. La portada presenta NutriA a profesionales y pacientes, con accesos para conocer la plataforma e iniciar sesión." },
		],
		badges: ['React', 'Node.js', 'MongoDB'],
	},
	{
		id: 'agencia-de-terrenos',
		title: 'Agencia de terrenos',
		description: 'Portafolio inmobiliario para presentar terrenos y propiedades en venta. El visitante puede filtrar el catálogo por tipo de propiedad, ubicar los inmuebles en un mapa interactivo y solicitar una cita con la agencia por WhatsApp.',
		image: '/proyectos/noe-inicio.webp',
		alt: 'Portada del sitio inmobiliario de Noé Aguilera',
		caption: "Portada inmobiliaria. La imagen de apertura presenta a Noé Aguilera y dirige al visitante a los terrenos disponibles o al video de presentación.",
		href: 'https://noeaguilera.com',
		photos: [
			{ image: '/proyectos/noe-catalogo.webp', alt: 'Catálogo inmobiliario con filtros por tipo de propiedad', caption: "Catálogo de propiedades. Los filtros ayudan a elegir un tipo de inmueble y las fichas reúnen fotos, medidas, precios y accesos al detalle." },
			{ image: '/proyectos/noe-mapa.webp', alt: 'Mapa interactivo de propiedades de Noé Aguilera', caption: "Mapa de propiedades. Los marcadores y su leyenda permiten ubicar los inmuebles y distinguir sus categorías." },
			{ image: '/proyectos/noe-citas.webp', alt: 'Formulario de citas y mapa de la oficina inmobiliaria', caption: "Citas con la agencia. La sección combina el mapa de la oficina con un formulario que prepara una solicitud por WhatsApp." },
		],
		badges: ['Inmobiliaria', 'Ventas', 'Responsive'],
	},
	{
		id: 'mueblera-encarnacion',
		title: 'Mueblera Encarnación',
		status: 'En creación',
		description: 'Catálogo interactivo de muebles y decoración. Los visitantes pueden recorrer una sala en 3D, girar cada pieza y probar distintos acabados.',
		image: '/proyectos/mueblera-inicio.webp',
		alt: 'Portada de Mueblera Encarnación con asientos, salas, iluminación y arte',
		caption: 'Inicio. Cada ambiente abre una categoría del catálogo.',
		href: '',
		photos: [
			{ image: '/proyectos/mueblera-sala.webp', alt: 'Sala virtual con seis piezas numeradas', caption: 'Recorrido 3D. Los marcadores permiten seleccionar y mover los muebles dentro de la sala.' },
			{ image: '/proyectos/mueblera-pieza.webp', alt: 'Sillón mostaza en el visor 3D con selector de acabados', caption: 'Detalle en 3D. El sillón se puede girar para ver sus proporciones y comparar colores.' },
			{ image: '/proyectos/mueblera-catalogo.webp', alt: 'Catálogo de sillones y lámparas con filtros de categoría y forma de pago', caption: 'Catálogo. Los filtros ayudan a encontrar piezas por categoría y consultar las formas de pago.' },
		],
		badges: ['Muebles', 'Catálogo 3D', 'Comercio electrónico'],
	},
	{
		id: 'nutriologa-alondra',
		title: 'Nutrióloga Alondra',
		description: 'Sitio profesional para la nutrióloga Alondra Aldana. Presenta su consulta y su enfoque de atención en Encarnación de Díaz, Jalisco, con una vía directa para que las personas puedan solicitar una cita desde el celular.',
		image: '/proyectos/alondra-portada.webp',
		alt: "Portada de Alondra Aldana Nutrición con una manzana y un plato de aguacate y hojas verdes",
		caption: "Portada. La página presenta la consulta nutricional de Alondra Aldana en Encarnación de Díaz y ofrece accesos para agendar una cita o conocer sus servicios.",
		href: 'https://alondraaldananutricion.vercel.app/',
		photos: [
			{ image: '/proyectos/alondra-servicios.webp', alt: "Tarjetas de servicios en ¿Por qué elegir a Alondra Aldana?", caption: "¿Por qué elegir a Alondra Aldana? Las tarjetas con efecto giratorio presentan cada servicio y revelan más detalles mediante «Saber más»." },
			{ image: '/proyectos/alondra-planes.webp', alt: "Comparación visual de tres planes mensuales", caption: "Planes mensuales. La pantalla compara Básico, Duo y Premium, muestra qué incluye cada uno y ofrece un botón para elegirlo." },
			{ image: '/proyectos/alondra-beneficios.webp', alt: "Tarjetas de beneficios del acompañamiento nutricional", caption: "Beneficios. La sección organiza los objetivos del acompañamiento, como mejorar la energía diaria, cuidar el rendimiento físico y trabajar la relación con la comida." },
			{ image: '/proyectos/alondra-contacto.webp', alt: "Formulario de contacto y campo para el objetivo principal", caption: "Contacto. El formulario permite indicar un objetivo, dejar un mensaje y autorizar el contacto para recibir información sobre consultas y seguimiento." },
			{ image: '/proyectos/alondra-sobre-mi.webp', alt: "Perfil profesional y retrato de Alondra Aldana", caption: "Sobre Alondra. El retrato y la presentación explican su enfoque de consulta y las áreas de nutrición que atiende." },
		],
		badges: ['Salud', 'Branding', 'Citas'],
	},
	{
		id: 'agrosutti',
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
		id: 'venta-de-baterias',
		title: 'Venta de baterías',
		description: 'Catálogo web de baterías industriales para que los clientes puedan explorar la oferta antes de comprar. La navegación organiza los productos y el acceso a WhatsApp permite consultar qué batería se ajusta a sus necesidades.',
		image: '/proyectos/gibs-portada.webp',
		alt: "Portada de GIBS con el equipo de servicio",
		caption: "Portada. La fotografía del taller presenta a GIBS y da dos caminos directos: pedir una cotización o consultar las baterías.",
		href: 'https://gibs1.vercel.app/',
		photos: [
			{ image: '/proyectos/gibs-oferta.webp', alt: "Tarjetas de servicios, cargadores y equipo de GIBS", caption: "Qué ofrece GIBS. Tres tarjetas resumen los servicios, la oferta de cargadores y el equipo de la empresa." },
			{ image: '/proyectos/gibs-montacargas.webp', alt: "Comparación de baterías reacondicionadas de 24, 36, 48 y 80 voltios", caption: "Baterías para montacargas. Las fichas permiten comparar voltajes, precios iniciales y aplicaciones antes de solicitar una cotización." },
			{ image: '/proyectos/gibs-ubicacion.webp', alt: "Datos del taller de GIBS junto a su mapa", caption: "Ubicación. La página reúne la dirección, el horario y las vías de contacto. El mapa incluye un acceso para abrir la ruta al taller." },
			{ image: '/proyectos/gibs-servicios.webp', alt: "Fichas ilustradas de reparación y mantenimiento industrial", caption: "Servicios técnicos. Cada ficha explica un servicio de mantenimiento o reparación y ofrece un botón para consultar al equipo." },
			{ image: '/proyectos/gibs-cargadores.webp', alt: "Catálogo de cargadores PBM con especificaciones", caption: "Cargadores PBM. El catálogo organiza los modelos por voltaje, amperaje y rango de capacidad para facilitar su comparación." },
		],
		badges: ['Catálogo', 'WhatsApp', 'Conversión'],
	},
	{
		id: 'la-providencia',
		title: 'Mármoles y Granitos La Providencia',
		description: 'Catálogo público de cubiertas, acabados y accesorios, organizado por tipo de producto para facilitar la consulta. El proyecto también incluye un panel interno para dar seguimiento a trabajos por etapa, coordinar al personal y consultar los indicadores del taller.',
		image: '/proyectos/providencia-portada.webp',
		alt: 'Portada pública de Mármoles y Granitos La Providencia',
		caption: "Portada de La Providencia. Una cubierta de piedra ambienta la presentación del taller y da paso a las opciones para cotizar o ver trabajos.",
		href: 'https://marmolesygranitoslaprovidencia.vercel.app/catalogo',
		photos: [
			{ image: '/proyectos/providencia-catalogo.webp', alt: 'Catálogo público de cubiertas y acabados', caption: "Catálogo público. La navegación por categorías ayuda a encontrar cubiertas, acabados y accesorios y a consultar sus fichas." },
			{ image: '/proyectos/providencia-panel.webp', alt: 'Panel interno de La Providencia con los nombres de trabajos ocultos', caption: "Panel de gestión. Los indicadores y el resumen por etapa muestran cómo el taller puede organizar sus trabajos y revisar el avance." },
			{ image: '/proyectos/providencia-clientes.webp', alt: 'Directorio de clientes con nombres y datos de contacto ocultos', caption: "Directorio de clientes. La pantalla permite buscar registros y abrir la ficha con el historial de trabajos de cada cliente." },
			{ image: '/proyectos/providencia-trabajadores.webp', alt: 'Directorio de trabajadores con nombres y teléfonos ocultos', caption: "Directorio de trabajadores. Las fichas organizan los puestos, los estados y los accesos de seguimiento del personal." },
			{ image: '/proyectos/providencia-trabajos.webp', alt: 'Seguimiento de trabajos con datos identificables ocultos', caption: "Control de trabajos. Cada ficha muestra las etapas de producción y reúne la información necesaria para coordinar la fabricación y la instalación." },
			{ image: '/proyectos/providencia-calendario.webp', alt: 'Calendario de producción con los textos de las tareas ocultos', caption: "Calendario de producción. Las barras de colores muestran la prioridad y la duración de las tareas de fabricación e instalación." },
		],
		badges: ['Catálogo', 'Panel de gestión'],
	},
	{
		"id": "farohue",
		"title": "FAROHUE — Joyería",
		"description": "Tienda en línea de joyería con catálogo y promociones destacadas. La barra de cupones, justo debajo del menú, muestra el descuento y su código, con un acceso directo para usarlo durante la compra.",
		"image": "/proyectos/farohue-portada.webp",
		"alt": "Portada de FAROHUE con la barra de cupones debajo del menú, joyería dorada y promociones destacadas",
		"caption": "Portada. La barra superior muestra el cupón NAVIDAD con 10 % extra y el botón «Usar cupón». Debajo se ven el acceso al catálogo y las promociones destacadas.",
		"href": "https://joyeria-farohue.vercel.app/",
		"photos": [
			{ image: '/proyectos/farohue-catalogo.webp', alt: 'Catálogo de relojes, aretes y collares de FAROHUE con filtros al costado', caption: 'Catálogo. Los filtros ayudan a encontrar una pieza y las tarjetas muestran su fotografía, precio y descripción.' },
			{ image: '/proyectos/farohue-detalle.webp', alt: 'Ficha del arete de cobre con precio y selector de cantidad', caption: 'Detalle de la pieza. La ficha muestra la fotografía, el material, el precio normal y el de oferta, y permite elegir la cantidad antes de agregarla a la bolsa.' },
			{ image: '/proyectos/farohue-bolsa.webp', alt: 'Bolsa de compra con aretes y un collar de ejemplo', caption: 'Bolsa de compra. Permite ajustar cantidades, revisar el subtotal y finalizar la solicitud. El folio puede compartirse por WhatsApp para acordar la entrega y el pago.' },
			{ image: '/proyectos/farohue-pedidos.webp', alt: 'Panel de pedidos de ejemplo con filtro por estado y opción para confirmar solicitudes', caption: 'Gestión de pedidos. El equipo puede filtrar las solicitudes por estado, revisar las piezas y el subtotal de cada pedido, y marcarlo como confirmado.' },
			{ image: '/proyectos/farohue-notificaciones.webp', alt: 'Panel con avisos de solicitudes de compra y cumpleaños de ejemplo', caption: 'Notificaciones. El equipo puede abrir un pedido desde el aviso, consultar eventos como cumpleaños guardados y marcar las notificaciones como leídas.' },
			{ image: '/proyectos/farohue-nuevo-producto.webp', alt: 'Formulario para publicar una pieza en FAROHUE', caption: 'Nuevo producto. El formulario permite subir una foto, clasificar la pieza, definir sus precios y elegir si aparece en el carrusel de promociones.' },
			{ image: '/proyectos/farohue-productos-publicados.webp', alt: 'Listado de productos publicados con opciones de edición', caption: 'Productos publicados. El equipo revisa las piezas activas y puede editar o eliminar cada una desde el listado.' },
			{ image: '/proyectos/farohue-promociones.webp', alt: 'Formulario para asignar una promoción a una clienta de ejemplo', caption: 'Promociones personalizadas. El equipo puede asignar un precio exclusivo para un producto o aplicar una promoción a toda la tienda.' },
			{ image: '/proyectos/farohue-escaparate.webp', alt: 'Configuración de la portada y las ofertas destacadas', caption: 'Escaparate. El equipo puede cambiar la foto principal y seleccionar qué ofertas aparecen destacadas en la portada.' },
			{ image: '/proyectos/farohue-accesos.webp', alt: 'Panel de creación y restablecimiento de accesos con registros de ejemplo', caption: 'Accesos de clientas. El panel permite consultar el directorio, crear o restablecer un acceso y generar una contraseña temporal.' },
		],
		"badges": [
			"Comercio electrónico",
			"Joyería",
			"Responsive"
		]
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
export const businessLocation = 'Encarnación de Díaz, Jalisco';
