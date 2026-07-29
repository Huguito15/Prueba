export interface TestimonialData {
  authorName: string;
  location: string;
  quote: string;
  projectRef?: string;
  rating: number;
}

export const testimonials: TestimonialData[] = [
  {
    authorName: "Mireia P.",
    location: "Begur, Girona",
    quote:
      "Vivíamos entre Londres y Begur, así que necesitábamos un equipo en quien confiar sin estar allí cada semana. Recibíamos un informe cada quince días con fotos y estado real de la obra, y el presupuesto final se desvió menos de un 3 % respecto al inicial.",
    projectRef: "casa-llum",
    rating: 5,
  },
  {
    authorName: "Jordi S.",
    location: "Eixample, Barcelona",
    quote:
      "Nos daba miedo perder los suelos hidráulicos y las molduras del piso. El equipo de AUREA los incorporó al proyecto en lugar de tratarlos como un obstáculo, y el resultado respeta la casa mucho más de lo que esperábamos.",
    projectRef: "atico-aribau",
    rating: 5,
  },
  {
    authorName: "Family Whitmore",
    location: "Marbella, Málaga",
    quote:
      "We bought the plot without living in Spain, so we needed one team to handle the design, the license and the construction from a distance. Every fortnightly video update made us feel completely informed, and the house was ready for the date we agreed on.",
    projectRef: "villa-serena",
    rating: 5,
  },
  {
    authorName: "Nuria y Álex",
    location: "Chamberí, Madrid",
    quote:
      "No queríamos tirar tabiques ni gastar el presupuesto en obra estructural. Clara nos propuso trabajar con mobiliario a medida y el cambio de percepción del piso ha sido enorme sin tocar la distribución original.",
    projectRef: "apartamento-albor",
    rating: 5,
  },
  {
    authorName: "Roser V.",
    location: "Sitges, Barcelona",
    quote:
      "Llevábamos años con humedades que nadie nos resolvía del todo. El diagnóstico inicial fue el más detallado que hemos recibido, y el problema no ha vuelto a aparecer desde la reforma.",
    projectRef: "casa-mirador",
    rating: 5,
  },
  {
    authorName: "Fondo inversor privado",
    location: "Palma de Mallorca",
    quote:
      "Necesitábamos ejecutar la reforma de seis apartamentos por fases sin dejar de alquilar los que ya estaban ocupados. La planificación por bloques de AUREA hizo posible mantener ingresos durante toda la obra.",
    projectRef: "apartamentos-nura",
    rating: 5,
  },
];
