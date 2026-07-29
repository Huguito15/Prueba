export const PROJECT_TYPES = [
  { value: "reforma-integral", label: "Reforma integral" },
  { value: "interiorismo", label: "Interiorismo" },
  { value: "arquitectura", label: "Arquitectura" },
  { value: "llave-en-mano", label: "Vivienda llave en mano" },
  { value: "inversion", label: "Inversión inmobiliaria" },
  { value: "hotel-negocio", label: "Hotel o negocio" },
  { value: "otro", label: "Otro" },
] as const;

export const PROPERTY_STAGES = [
  { value: "tengo-propiedad", label: "Ya tengo la propiedad" },
  { value: "en-compra", label: "Estoy en proceso de compra" },
  { value: "buscando", label: "Todavía estoy buscando" },
  { value: "inversion", label: "Es una propiedad de inversión" },
] as const;

export const PROPERTY_TYPES_LEAD = [
  { value: "piso", label: "Piso" },
  { value: "atico", label: "Ático" },
  { value: "casa-unifamiliar", label: "Casa unifamiliar" },
  { value: "villa", label: "Villa" },
  { value: "oficina", label: "Oficina" },
  { value: "hotel-alojamiento", label: "Hotel o alojamiento" },
  { value: "otro", label: "Otro" },
] as const;

export const CURRENT_CONDITIONS_LEAD = [
  { value: "buen-estado", label: "Buen estado" },
  { value: "necesita-actualizacion", label: "Necesita actualización" },
  { value: "necesita-reforma-profunda", label: "Necesita reforma profunda" },
  { value: "obra-nueva-o-ruina", label: "Obra nueva o estado de ruina" },
] as const;

export const MAIN_USES = [
  { value: "residencia-habitual", label: "Residencia habitual" },
  { value: "segunda-residencia", label: "Segunda residencia" },
  { value: "alquiler", label: "Alquiler" },
  { value: "uso-comercial", label: "Uso comercial u hotelero" },
] as const;

export const BUDGET_RANGES = [
  { value: "menos-50000", label: "Menos de 50.000 €" },
  { value: "50000-100000", label: "50.000–100.000 €" },
  { value: "100000-200000", label: "100.000–200.000 €" },
  { value: "200000-400000", label: "200.000–400.000 €" },
  { value: "mas-400000", label: "Más de 400.000 €" },
  { value: "no-lo-se", label: "Todavía no lo sé" },
] as const;

export const TIMELINES = [
  { value: "inmediato", label: "Quiero empezar inmediatamente" },
  { value: "menos-3-meses", label: "En menos de tres meses" },
  { value: "3-6-meses", label: "Entre tres y seis meses" },
  { value: "6-12-meses", label: "Entre seis y doce meses" },
  { value: "sin-fecha", label: "Sin fecha definida" },
] as const;

export const PREFERRED_CONTACTS = [
  { value: "telefono", label: "Teléfono" },
  { value: "email", label: "Correo electrónico" },
  { value: "whatsapp", label: "WhatsApp" },
] as const;

export const BEST_TIMES = [
  { value: "manana", label: "Mañana" },
  { value: "tarde", label: "Tarde" },
  { value: "indiferente", label: "Indiferente" },
] as const;

export const REFERRAL_SOURCES = [
  { value: "buscador", label: "Buscador (Google u otro)" },
  { value: "redes-sociales", label: "Redes sociales" },
  { value: "recomendacion", label: "Recomendación de otra persona" },
  { value: "prensa", label: "Prensa o revista" },
  { value: "evento", label: "Evento o feria" },
  { value: "otro", label: "Otro" },
] as const;

export const PREFERRED_LANGUAGES = [
  { value: "es", label: "Castellano" },
  { value: "ca", label: "Català" },
  { value: "en", label: "English" },
] as const;

export const MAX_FILE_SIZE_BYTES = 15 * 1024 * 1024;
export const MAX_FILES = 8;
export const ALLOWED_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/pdf",
];
