export interface ServiceData {
  slug: string;
  name: string;
  shortDesc: string;
  description: string;
  heroImage: string;
  fromPrice?: string;
  features: string[];
}

export const services: ServiceData[] = [
  {
    slug: "arquitectura",
    name: "Arquitectura residencial",
    shortDesc:
      "Proyectos técnicos, licencias y dirección de obra para viviendas unifamiliares, ampliaciones y cambios de uso.",
    description:
      "Diseñamos y dirigimos proyectos de arquitectura residencial desde el estudio de viabilidad hasta la entrega de llaves. Trabajamos con viviendas unifamiliares, rehabilitaciones integrales, redistribuciones de espacio, ampliaciones y cambios de uso, siempre con el rigor técnico que exige tramitar licencias y dirigir una obra con garantías.",
    heroImage:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop",
    fromPrice: "Presupuesto sujeto a superficie, ubicación y complejidad",
    features: [
      "Viviendas unifamiliares",
      "Rehabilitación integral",
      "Redistribución de espacios",
      "Ampliaciones",
      "Cambio de uso",
      "Estudios de viabilidad",
      "Proyectos técnicos",
      "Licencias y permisos",
      "Dirección de obra",
    ],
  },
  {
    slug: "interiorismo",
    name: "Interiorismo",
    shortDesc:
      "Concepto, materiales, iluminación y mobiliario a medida para espacios con personalidad propia.",
    description:
      "El interiorismo de AUREA Habitat parte de cómo se vive un espacio, no solo de cómo se ve. Definimos el concepto creativo, la distribución, la paleta cromática, la iluminación y el mobiliario —de catálogo o a medida— para que cada estancia tenga coherencia con el resto de la vivienda y con quien la habita.",
    heroImage:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1600&auto=format&fit=crop",
    fromPrice: "Interiorismo parcial desde 8.000 € · Proyecto completo desde 15.000 €",
    features: [
      "Concepto creativo",
      "Distribución",
      "Materiales",
      "Iluminación",
      "Paleta cromática",
      "Mobiliario",
      "Textiles",
      "Decoración",
      "Diseño de piezas a medida",
    ],
  },
  {
    slug: "reformas-integrales",
    name: "Reformas integrales",
    shortDesc:
      "Presupuesto cerrado por partidas, coordinación de industriales y seguimiento de obra transparente.",
    description:
      "Gestionamos la reforma integral de tu vivienda de principio a fin: presupuesto cerrado por partidas, coordinación de todos los industriales, gestión de compras, control de calidad y planificación por fases. Recibes informes periódicos para saber en todo momento en qué punto está tu obra.",
    heroImage:
      "https://images.unsplash.com/photo-1615873968403-89e068629265?q=80&w=1600&auto=format&fit=crop",
    fromPrice: "Reforma integral de piso desde 80.000 € · Reforma premium 1.400–2.800 €/m²",
    features: [
      "Presupuesto cerrado por partidas",
      "Coordinación de industriales",
      "Gestión de compras",
      "Control de calidad",
      "Planificación",
      "Seguimiento de obra",
      "Informes para clientes",
      "Entrega final",
    ],
  },
  {
    slug: "llave-en-mano",
    name: "Vivienda llave en mano",
    shortDesc:
      "Delega todo el proceso: diseño, licencias, obra, mobiliario y entrega de llaves con un único equipo.",
    description:
      "Pensado para quienes prefieren delegar cada decisión: desde la evaluación o búsqueda de la propiedad hasta la limpieza final y la entrega de llaves. Un único equipo gestiona diseño, proyecto técnico, licencias, obra, mobiliario, equipamiento y decoración, con especial atención a clientes que gestionan su proyecto desde otra ciudad o país.",
    heroImage:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1600&auto=format&fit=crop",
    fromPrice: "Vivienda llave en mano desde 180.000 €",
    features: [
      "Búsqueda o evaluación de propiedad",
      "Diseño",
      "Proyecto técnico",
      "Licencias",
      "Obra",
      "Mobiliario",
      "Equipamiento",
      "Decoración",
      "Limpieza final",
      "Entrega de llaves",
    ],
  },
  {
    slug: "diseno-sostenible",
    name: "Diseño sostenible",
    shortDesc:
      "Eficiencia energética, materiales saludables y reducción del consumo sin renunciar al diseño.",
    description:
      "Integramos criterios de sostenibilidad en cada proyecto: mejora de la eficiencia energética, aislamiento, ventilación, iluminación eficiente, materiales saludables y reutilización de elementos existentes cuando es posible. Trabajamos con proveedores responsables seleccionados por su trazabilidad y calidad.",
    heroImage:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=1600&auto=format&fit=crop",
    features: [
      "Mejora de eficiencia energética",
      "Aislamiento",
      "Ventilación",
      "Iluminación eficiente",
      "Materiales saludables",
      "Reducción del consumo",
      "Reutilización de elementos existentes",
      "Selección de proveedores responsables",
    ],
  },
  {
    slug: "inversion-inmobiliaria",
    name: "Inversión inmobiliaria",
    shortDesc:
      "Reposicionamiento de activos con criterios de rentabilidad, diseño y preparación comercial.",
    description:
      "Acompañamos a inversores y promotores boutique en la evaluación de rentabilidad, optimización de distribución y reposicionamiento de inmuebles orientados a venta o alquiler. Controlamos presupuesto y obra con el mismo rigor que en un proyecto residencial, preparando el activo para su mejor comercialización.",
    heroImage:
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=1600&auto=format&fit=crop",
    fromPrice: "Proyecto para inversión desde 12.000 € en honorarios",
    features: [
      "Evaluación de rentabilidad",
      "Optimización de distribución",
      "Reposicionamiento del inmueble",
      "Diseño orientado a venta o alquiler",
      "Control de presupuesto",
      "Coordinación de obra",
      "Preparación comercial del activo",
    ],
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}
