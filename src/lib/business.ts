export const business = {
  name: "AUREA Habitat",
  descriptor: "Arquitectura, interiorismo y reformas integrales de alta gama.",
  legalName: "AUREA Habitat Estudio de Arquitectura, S.L.",
  cif: "B-00000000 (ficticio)",
  phone: "+34 931 84 27 60",
  phoneHref: "tel:+34931842760",
  whatsapp: "+34 640 28 74 11",
  whatsappHref: "https://wa.me/34640287411",
  emailGeneral: "hola@aureahabitat.es",
  emailProjects: "proyectos@aureahabitat.es",
  emailPress: "press@aureahabitat.es",
  offices: [
    {
      city: "Barcelona",
      address: "Passeig de Gràcia, 88, 3.º 2.ª",
      postalCode: "08008",
      mapQuery: "Passeig de Gràcia, 88, 08008 Barcelona",
    },
    {
      city: "Madrid",
      address: "Calle de Velázquez, 34, 2.º",
      postalCode: "28001",
      mapQuery: "Calle de Velázquez, 34, 28001 Madrid",
    },
  ],
  workZones: [
    "Barcelona",
    "Madrid",
    "Costa Brava",
    "Maresme",
    "Sitges",
    "Ibiza",
    "Mallorca",
    "Marbella",
  ],
  languages: ["Castellano", "Català", "English"],
  hours: {
    weekdays: "Lunes a jueves: 09:00–18:30",
    friday: "Viernes: 09:00–15:00",
    weekend: "Sábado y domingo: cerrado",
    note: "Visitas al estudio únicamente con cita previa.",
    timeZone: "Europe/Madrid",
    schedule: [
      { day: 1, open: "09:00", close: "18:30" },
      { day: 2, open: "09:00", close: "18:30" },
      { day: 3, open: "09:00", close: "18:30" },
      { day: 4, open: "09:00", close: "18:30" },
      { day: 5, open: "09:00", close: "15:00" },
    ],
  },
  social: {
    instagram: "https://www.instagram.com/",
    pinterest: "https://www.pinterest.com/",
    linkedin: "https://www.linkedin.com/",
  },
} as const;

export const team = [
  {
    slug: "elena-vidal",
    name: "Elena Vidal",
    role: "Fundadora y directora creativa",
    bio: "Arquitecta especializada en rehabilitación residencial y diseño bioclimático. Lidera la visión creativa de cada proyecto desde el primer boceto.",
    photo:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=800&auto=format&fit=crop",
  },
  {
    slug: "adrian-serra",
    name: "Adrián Serra",
    role: "Director de arquitectura",
    bio: "Responsable de diseño técnico, licencias, ejecución y dirección de obra. Garantiza que cada proyecto es viable, seguro y conforme a normativa.",
    photo:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=800&auto=format&fit=crop",
  },
  {
    slug: "clara-morell",
    name: "Clara Morell",
    role: "Directora de interiorismo",
    bio: "Especializada en materiales naturales, iluminación y mobiliario a medida. Traduce el concepto arquitectónico en atmósferas habitables.",
    photo:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop",
  },
  {
    slug: "mateo-ruiz",
    name: "Mateo Ruiz",
    role: "Responsable de proyectos",
    bio: "Coordina presupuestos, proveedores, calendario y comunicación con clientes. Es el interlocutor principal durante la ejecución de la obra.",
    photo:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800&auto=format&fit=crop",
  },
  {
    slug: "laia-ferrer",
    name: "Laia Ferrer",
    role: "Responsable de atención al cliente",
    bio: "Gestiona primeras consultas, reuniones y seguimiento comercial. Es habitualmente el primer contacto de cada nuevo proyecto.",
    photo:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=800&auto=format&fit=crop",
  },
] as const;

export const values = [
  "Serenidad",
  "Precisión",
  "Honestidad",
  "Sensibilidad estética",
  "Responsabilidad",
  "Excelencia técnica",
  "Cercanía",
  "Durabilidad",
] as const;

export const differentiators = [
  "Un interlocutor principal durante todo el proyecto.",
  "Presupuestos detallados y transparentes.",
  "Seguimiento digital del proyecto.",
  "Selección de proveedores verificados.",
  "Diseño completamente personalizado.",
  "Planificación de obra por fases.",
  "Informes periódicos de avance.",
  "Control de cambios y desviaciones.",
  "Proyectos orientados al bienestar y la eficiencia energética.",
  "Servicio posterior a la entrega.",
] as const;

export const processSteps = [
  {
    key: "escucha",
    title: "Escucha",
    description:
      "Una primera conversación para entender cómo vives, qué necesitas y qué te preocupa del proceso.",
  },
  {
    key: "analisis",
    title: "Análisis",
    description:
      "Estudiamos la propiedad, la normativa aplicable y la viabilidad técnica y económica del proyecto.",
  },
  {
    key: "diseno",
    title: "Diseño",
    description:
      "Desarrollamos el concepto arquitectónico y de interiorismo hasta un proyecto detallado y aprobado.",
  },
  {
    key: "presupuesto",
    title: "Presupuesto",
    description:
      "Presupuesto cerrado por partidas, con proveedores verificados y sin sorpresas ocultas.",
  },
  {
    key: "ejecucion",
    title: "Ejecución",
    description:
      "Dirigimos la obra, coordinamos industriales y te informamos con seguimiento digital periódico.",
  },
  {
    key: "entrega",
    title: "Entrega",
    description:
      "Recibes tu espacio terminado, con documentación completa y servicio posterior a la entrega.",
  },
] as const;

export const consultationTypes = [
  {
    slug: "online",
    name: "Consulta online",
    modality: "Videollamada",
    duration: 90,
    price: 290,
  },
  {
    slug: "presencial-barcelona",
    name: "Consulta presencial Barcelona",
    modality: "Presencial · Passeig de Gràcia, 88",
    duration: 90,
    price: 290,
  },
  {
    slug: "presencial-madrid",
    name: "Consulta presencial Madrid",
    modality: "Presencial · Calle de Velázquez, 34",
    duration: 90,
    price: 290,
  },
] as const;
