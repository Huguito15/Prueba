export interface PortfolioImageData {
  url: string;
  alt: string;
}

export interface PortfolioProjectData {
  slug: string;
  name: string;
  location: string;
  propertyType: string;
  serviceSlug: string;
  surface: number;
  durationMonths: number;
  featured: boolean;
  summary: string;
  challenge: string;
  concept: string;
  intervention: string;
  materials: string;
  layout: string;
  lighting: string;
  sustainability: string;
  resultStat?: string;
  heroImage: string;
  heroAlt: string;
  images: PortfolioImageData[];
}

export const portfolioProjects: PortfolioProjectData[] = [
  {
    slug: "casa-llum",
    name: "Casa Llum",
    location: "Begur, Girona",
    propertyType: "Vivienda unifamiliar",
    serviceSlug: "arquitectura",
    surface: 310,
    durationMonths: 16,
    featured: true,
    summary:
      "Una casa de los años 80 sobre el Golfo de Roses, cerrada al paisaje y con graves problemas térmicos, transformada en una vivienda luminosa y eficiente para una familia que quería vivir todo el año en la Costa Brava.",
    challenge:
      "La vivienda original, construida en 1986, daba la espalda al mar: ventanas pequeñas, muros de carga mal orientados y una cubierta sin apenas aislamiento que hacía la casa fría en invierno y sofocante en verano. Los propietarios querían convertirla en su residencia principal, no solo en una casa de temporada, lo que exigía resolver a fondo su comportamiento térmico sin perder el carácter mediterráneo del conjunto.",
    concept:
      "Planteamos abrir la fachada sur hacia el golfo mediante un sistema de carpintería de suelo a techo y reorganizar la planta para que el estar, la cocina y el porche cubierto formasen una secuencia continua orientada a las vistas. La estructura original se reforzó para liberar dos crujías interiores sin muros de carga, ganando una sala diáfana como corazón de la casa.",
    intervention:
      "Se sustituyó la cubierta completa incorporando aislamiento continuo y una cámara ventilada, se renovó toda la carpintería exterior por perfilería de aluminio con rotura de puente térmico y triple vidrio, y se instaló una bomba de calor aerotérmica que sustituye a la antigua caldera de gasóleo. La redistribución interior separó la zona de noche —tres suites con vestidor— de la zona social, y se añadió un porche bioclimático que actúa como filtro solar en verano.",
    materials:
      "Piedra local de Girona recuperada en los muros existentes, pavimento continuo de microcemento en tonos arena, carpintería de madera de iroko en el porche y celosías de listones de madera termotratada para el control solar de la fachada oeste.",
    layout:
      "Planta baja completamente reorganizada en torno a un eje norte-sur que conecta la entrada con el porche y la piscina. La zona de noche se trasladó a la planta superior, orientada a las vistas del golfo, con una suite principal que incorpora una terraza privada.",
    lighting:
      "Iluminación indirecta empotrada en falsos techos perimetrales para reforzar la sensación de horizontalidad, complementada con puntos cálidos regulables en las zonas de estar y un sistema de control por escenas que se adapta a la hora del día.",
    sustainability:
      "La combinación de aislamiento reforzado, aerotermia y control solar redujo de forma estimada el consumo energético de la vivienda en un 38 % respecto a la situación previa a la reforma, según la comparativa de certificación energética antes y después de la intervención.",
    resultStat: "−38 % de consumo energético estimado",
    heroImage:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1800&auto=format&fit=crop",
    heroAlt:
      "Salón diáfano con grandes ventanales abiertos al paisaje mediterráneo en Casa Llum, Begur",
    images: [
      {
        url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1400&auto=format&fit=crop",
        alt: "Porche bioclimático de madera de iroko con vistas al golfo de Roses",
      },
      {
        url: "https://images.unsplash.com/photo-1600210492493-0946911123ea?q=80&w=1400&auto=format&fit=crop",
        alt: "Cocina abierta con isla de microcemento en tonos arena",
      },
      {
        url: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1400&auto=format&fit=crop",
        alt: "Suite principal con carpintería de suelo a techo orientada al mar",
      },
      {
        url: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=1400&auto=format&fit=crop",
        alt: "Detalle de celosía de madera termotratada en fachada oeste",
      },
    ],
  },
  {
    slug: "atico-aribau",
    name: "Ático Aribau",
    location: "Eixample, Barcelona",
    propertyType: "Ático urbano",
    serviceSlug: "reformas-integrales",
    surface: 185,
    durationMonths: 9,
    featured: true,
    summary:
      "La reforma integral de un ático modernista en el Eixample que recupera molduras y suelos hidráulicos originales mientras abre la planta hacia una terraza que antes apenas se usaba.",
    challenge:
      "El edificio, de 1920, conservaba elementos de valor —suelos hidráulicos, molduras de techo y carpintería de galería— ocultos bajo reformas de los años 90 que habían compartimentado la vivienda en habitaciones pequeñas y oscuras. La terraza, de 40 m², apenas se aprovechaba por su mal acceso desde la cocina.",
    concept:
      "El proyecto parte de recuperar lo que merecía conservarse y eliminar lo que no aportaba valor: se retiraron tabiques de la reforma anterior para liberar los techos originales y se replanteó la circulación para que la terraza pasara a ser una extensión real del salón, con un acceso directo de doble hoja.",
    intervention:
      "Restauración de suelos hidráulicos en las estancias principales y reproducción artesanal de las piezas perdidas, saneado y pintado de molduras originales, sustitución completa de instalaciones eléctricas y de fontanería, y apertura de un hueco de paso entre cocina y salón que integra ambos espacios sin perder la proporción de la crujía original.",
    materials:
      "Suelo hidráulico restaurado y reproducido, carpintería interior de roble macizo, encimera de cocina en piedra caliza compacta y pavimento exterior de gres porcelánico antideslizante para la terraza.",
    layout:
      "Se mantiene la fachada y la distribución de crujías original del edificio, reorganizando el interior en tres zonas: social hacia la fachada principal, de noche hacia el patio de luces y una franja de servicio que conecta con la terraza.",
    lighting:
      "Se conservaron los puntos de luz centrales bajo las molduras originales, combinados con iluminación lineal discreta en las zonas renovadas y una instalación exterior regulable para el uso nocturno de la terraza.",
    sustainability:
      "Sustitución de toda la carpintería exterior por perfilería con rotura de puente térmico y doble vidrio bajo emisivo, mejorando de forma notable el aislamiento acústico y térmico de una vivienda orientada a una avenida con tráfico intenso.",
    heroImage:
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?q=80&w=1800&auto=format&fit=crop",
    heroAlt: "Salón de ático modernista con suelo hidráulico restaurado y molduras originales",
    images: [
      {
        url: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?q=80&w=1400&auto=format&fit=crop",
        alt: "Detalle de suelo hidráulico restaurado en Ático Aribau",
      },
      {
        url: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1400&auto=format&fit=crop",
        alt: "Terraza integrada con el salón a través de un acceso de doble hoja",
      },
      {
        url: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?q=80&w=1400&auto=format&fit=crop",
        alt: "Cocina abierta con encimera de piedra caliza compacta",
      },
    ],
  },
  {
    slug: "villa-serena",
    name: "Villa Serena",
    location: "Marbella, Málaga",
    propertyType: "Villa",
    serviceSlug: "llave-en-mano",
    surface: 520,
    durationMonths: 20,
    featured: true,
    summary:
      "Vivienda llave en mano para una familia internacional que adquirió una parcela en la Milla de Oro: desde la evaluación del proyecto original hasta la entrega completamente amueblada.",
    challenge:
      "Los propietarios, residentes habituales fuera de España, habían comprado una parcela con un proyecto de villa ya redactado por otro estudio, pero necesitaban un único interlocutor capaz de revisar el diseño, gestionar la licencia, dirigir la obra y amueblar la vivienda sin poder estar presentes de forma continuada durante la ejecución.",
    concept:
      "Revisamos el proyecto original para mejorar la relación entre las estancias interiores y el jardín, ampliando los porches y reorientando la piscina para maximizar las horas de sol de tarde, que era el uso principal previsto por la familia.",
    intervention:
      "Dirección integral de obra nueva sobre proyecto revisado, coordinación de todos los industriales, gestión de compras de mobiliario y equipamiento en tres países distintos, e informes quincenales en vídeo para mantener informados a los propietarios durante toda la construcción.",
    materials:
      "Piedra caliza en fachadas y pavimentos exteriores, madera de teca en pérgolas y mobiliario de exterior, microcemento continuo en interiores y carpintería de aluminio de gran formato con apertura corredera oculta en pared.",
    layout:
      "Planta baja social abierta al jardín y la piscina, planta primera con cuatro suites orientadas a las vistas, y una planta de sótano con gimnasio, bodega y zona de invitados independiente.",
    lighting:
      "Diseño de iluminación por capas con control domótico centralizado, integrando luz arquitectónica en porches y jardín para prolongar el uso exterior de la vivienda durante la noche.",
    sustainability:
      "Instalación fotovoltaica con batería de acumulación, climatización por aerotermia y sistema de riego por goteo con sensores de humedad para un jardín de bajo consumo hídrico adaptado al clima mediterráneo.",
    heroImage:
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=1800&auto=format&fit=crop",
    heroAlt: "Villa contemporánea en Marbella con piscina infinita y porches de teca",
    images: [
      {
        url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1400&auto=format&fit=crop",
        alt: "Piscina infinita orientada al atardecer en Villa Serena",
      },
      {
        url: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=1400&auto=format&fit=crop",
        alt: "Salón exterior con pérgola de madera de teca",
      },
      {
        url: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=1400&auto=format&fit=crop",
        alt: "Suite principal con carpintería corredera de gran formato",
      },
      {
        url: "https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?q=80&w=1400&auto=format&fit=crop",
        alt: "Cocina de diseño en microcemento continuo",
      },
    ],
  },
  {
    slug: "apartamento-albor",
    name: "Apartamento Albor",
    location: "Chamberí, Madrid",
    propertyType: "Apartamento",
    serviceSlug: "interiorismo",
    surface: 140,
    durationMonths: 6,
    featured: true,
    summary:
      "Interiorismo integral de un piso clásico de Chamberí para una pareja joven que quería conservar el carácter del edificio sin renunciar a una forma de vida contemporánea.",
    challenge:
      "La vivienda tenía una distribución típica de principios del siglo XX, con una cocina cerrada y de reducido tamaño, un pasillo largo y oscuro, y un salón infrautilizado por su forma alargada. Los propietarios querían un espacio que sirviera tanto para el teletrabajo diario como para recibir a amigos los fines de semana.",
    concept:
      "En lugar de una redistribución estructural completa, trabajamos con mobiliario a medida y una nueva paleta de materiales para reorganizar los usos: la cocina se abrió parcialmente al salón con una gran isla que también funciona como zona de trabajo, y el pasillo se resolvió con armarios integrados que ganan almacenaje sin recargar el espacio.",
    intervention:
      "Diseño y fabricación de mobiliario de cocina y almacenaje a medida, renovación completa de pavimentos con tarima de roble, nueva iluminación decorativa y selección integral de mobiliario, textiles y piezas de iluminación de autor.",
    materials:
      "Tarima de roble natural, isla de cocina en piedra sinterizada, textiles de lino en tonos neutros y piezas de cerámica artesanal como elementos decorativos principales.",
    layout:
      "Se mantiene la distribución original de la vivienda, concentrando la intervención en la cocina —abierta parcialmente al salón— y en el pasillo, convertido en una zona de almacenaje integrado de suelo a techo.",
    lighting:
      "Combinación de lámparas de autor como piezas centrales en salón y comedor, con iluminación técnica regulable en cocina y un sistema de apliques de lectura en el dormitorio principal.",
    sustainability:
      "Reutilización de la carpintería exterior original en buen estado tras su restauración, y selección de mobiliario de proveedores con certificación de origen responsable de la madera.",
    heroImage:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1800&auto=format&fit=crop",
    heroAlt: "Salón de interiorismo contemporáneo con tarima de roble en Chamberí, Madrid",
    images: [
      {
        url: "https://images.unsplash.com/photo-1615529182904-14819c35db37?q=80&w=1400&auto=format&fit=crop",
        alt: "Isla de cocina en piedra sinterizada integrada con el salón",
      },
      {
        url: "https://images.unsplash.com/photo-1615874959474-d609969a20ed?q=80&w=1400&auto=format&fit=crop",
        alt: "Dormitorio principal con textiles de lino en tonos neutros",
      },
      {
        url: "https://images.unsplash.com/photo-1616046229478-9901c5536a45?q=80&w=1400&auto=format&fit=crop",
        alt: "Detalle de piezas de cerámica artesanal en comedor",
      },
    ],
  },
  {
    slug: "hotel-bruma",
    name: "Hotel Bruma",
    location: "Cadaqués, Girona",
    propertyType: "Hotel boutique",
    serviceSlug: "arquitectura",
    surface: 760,
    durationMonths: 22,
    featured: false,
    summary:
      "Rehabilitación de una antigua casa de pescadores en Cadaqués para convertirla en un hotel boutique de doce habitaciones, conservando su volumetría y su relación directa con el pueblo.",
    challenge:
      "El edificio, protegido parcialmente por su valor patrimonial, exigía una intervención cuidadosa: la propiedad quería un hotel de categoría alta sin perder la identidad de una construcción tradicional de pescadores ni alterar su lectura desde el espacio público.",
    concept:
      "Se planteó un proyecto de mínima intervención en fachada y volumetría exterior, concentrando el trabajo de transformación en el interior: patios existentes reconvertidos en zonas de estar, y una nueva planta bajo cubierta habilitada como conjunto de habitaciones con vistas a la bahía.",
    intervention:
      "Consolidación estructural completa del edificio original, instalación de nuevas redes de climatización e instalaciones sin alterar los paramentos protegidos, y recuperación de la carpintería exterior original mediante restauración artesanal pieza a pieza.",
    materials:
      "Piedra vista recuperada de los muros originales, cal en revestimientos interiores, suelos de terrazo tradicional reproducido y mobiliario de madera de castaño realizado por talleres locales.",
    layout:
      "Doce habitaciones distribuidas en tres plantas en torno a dos patios interiores, con zonas comunes —recepción, restaurante y terraza— ubicadas en la planta baja con acceso directo al paseo marítimo.",
    lighting:
      "Iluminación cálida y de bajo nivel en zonas comunes para reforzar el carácter íntimo del edificio, con proyectos de iluminación específicos para resaltar los muros de piedra vista recuperados.",
    sustainability:
      "Recuperación de elementos constructivos originales para minimizar residuos de obra, instalación de aerotermia para climatización y agua caliente, y selección de proveedores de proximidad para el mobiliario y la carpintería.",
    heroImage:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1800&auto=format&fit=crop",
    heroAlt: "Fachada de piedra tradicional de Hotel Bruma en Cadaqués",
    images: [
      {
        url: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=1400&auto=format&fit=crop",
        alt: "Patio interior reconvertido en zona de estar en Hotel Bruma",
      },
      {
        url: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=1400&auto=format&fit=crop",
        alt: "Habitación con vistas a la bahía de Cadaqués",
      },
      {
        url: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1400&auto=format&fit=crop",
        alt: "Terraza del restaurante con acceso directo al paseo marítimo",
      },
    ],
  },
  {
    slug: "casa-mirador",
    name: "Casa Mirador",
    location: "Sitges, Barcelona",
    propertyType: "Vivienda frente al mar",
    serviceSlug: "diseno-sostenible",
    surface: 270,
    durationMonths: 13,
    featured: false,
    summary:
      "Reforma orientada a resolver problemas crónicos de humedad y a mejorar la eficiencia energética de una vivienda de los años 70 frente al mar en Sitges.",
    challenge:
      "La vivienda arrastraba problemas de humedad por capilaridad en planta baja y una distribución poco funcional que desaprovechaba las vistas al mar desde las estancias principales. El salpicado salino propio de la primera línea de costa también había deteriorado gravemente la carpintería original.",
    concept:
      "El proyecto combina la resolución técnica de la patología de humedad con una redistribución que sitúa el salón y la cocina en la planta con mejores vistas, reservando la planta inferior, más protegida, para dormitorios y zonas de servicio.",
    intervention:
      "Ejecución de una barrera impermeabilizante perimetral y drenaje en planta baja, sustitución completa de la carpintería por perfilería específica para ambientes marinos, y redistribución interior para trasladar la zona social a la planta con orientación al mar.",
    materials:
      "Revestimientos transpirables de cal en las zonas tratadas contra la humedad, pavimento porcelánico de gran formato, carpintería de aluminio con tratamiento anticorrosión específico para primera línea de costa.",
    layout:
      "Planta superior reorganizada como zona social orientada al mar, planta inferior destinada a dormitorios, con una nueva escalera que actúa como eje de luz natural entre ambos niveles.",
    lighting:
      "Se maximiza la entrada de luz natural mediante un lucernario sobre la escalera, complementado con iluminación artificial de temperatura cálida para compensar las tardes de menor luminosidad en invierno.",
    sustainability:
      "Resolución definitiva de la patología de humedad mediante materiales transpirables, mejora del aislamiento térmico de fachada y sustitución de la caldera de gas por una bomba de calor aerotérmica de alta eficiencia.",
    heroImage:
      "https://images.unsplash.com/photo-1600566752229-250ed79470f8?q=80&w=1800&auto=format&fit=crop",
    heroAlt: "Salón con vistas al mar en Casa Mirador, Sitges",
    images: [
      {
        url: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=1400&auto=format&fit=crop",
        alt: "Escalera con lucernario que conecta ambas plantas en Casa Mirador",
      },
      {
        url: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1400&auto=format&fit=crop",
        alt: "Dormitorio principal en planta inferior protegida del salitre",
      },
    ],
  },
  {
    slug: "residencia-valdemarin",
    name: "Residencia Valdemarín",
    location: "Madrid",
    propertyType: "Vivienda unifamiliar",
    serviceSlug: "interiorismo",
    surface: 430,
    durationMonths: 12,
    featured: false,
    summary:
      "Interiorismo y mobiliario a medida para una vivienda unifamiliar en Valdemarín, con especial atención a los espacios de representación y a la vida familiar diaria.",
    challenge:
      "La familia propietaria necesitaba conciliar espacios amplios de representación —para eventos y reuniones de trabajo— con zonas cálidas y funcionales para el día a día de una familia con hijos pequeños, evitando que la vivienda resultara excesivamente formal o impersonal.",
    concept:
      "Se definieron dos registros complementarios: una planta baja de proporciones nobles y materiales sobrios pensada para recibir, y una zona de día informal y una planta superior cálida y doméstica pensada para la familia.",
    intervention:
      "Diseño integral de interiorismo con mobiliario a medida en salón, biblioteca y dormitorios principales, selección de piezas de iluminación de autor y coordinación de la ejecución de carpintería con talleres especializados.",
    materials:
      "Roble ahumado en mobiliario a medida, mármol Emperador en la zona de representación, lino y boucle en tapicerías, y latón envejecido en herrajes y piezas de iluminación.",
    layout:
      "Planta baja organizada en torno a un gran vestíbulo que distribuye salón, comedor y biblioteca; planta superior destinada a dormitorios con una zona de estar familiar informal.",
    lighting:
      "Iluminación arquitectónica discreta en la planta de representación combinada con lámparas de autor como piezas focales, y un esquema más cálido y flexible en la planta familiar.",
    sustainability:
      "Priorización de mobiliario de fabricación local y materiales de origen certificado, reduciendo el transporte asociado y facilitando el mantenimiento a largo plazo de las piezas a medida.",
    heroImage:
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?q=80&w=1800&auto=format&fit=crop",
    heroAlt: "Biblioteca con mobiliario de roble ahumado a medida en Residencia Valdemarín",
    images: [
      {
        url: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?q=80&w=1400&auto=format&fit=crop",
        alt: "Salón de representación con mármol Emperador en Residencia Valdemarín",
      },
      {
        url: "https://images.unsplash.com/photo-1615873968403-89e068629265?q=80&w=1400&auto=format&fit=crop",
        alt: "Zona de estar familiar informal en planta superior",
      },
    ],
  },
  {
    slug: "apartamentos-nura",
    name: "Apartamentos Nura",
    location: "Palma de Mallorca",
    propertyType: "Inversión inmobiliaria",
    serviceSlug: "inversion-inmobiliaria",
    surface: 680,
    durationMonths: 15,
    featured: false,
    summary:
      "Reposicionamiento de un edificio de seis apartamentos en Palma para un inversor que buscaba mejorar su rentabilidad de alquiler mediante una renovación integral orientada al mercado premium.",
    challenge:
      "Los apartamentos, construidos en los años 90, tenían distribuciones ineficientes y acabados desactualizados que limitaban el precio de alquiler alcanzable frente a otros edificios reformados de la zona. El inversor necesitaba maximizar la rentabilidad sin alterar la estructura del edificio.",
    concept:
      "Se diseñó una redistribución tipo replicable en los seis apartamentos, optimizando la relación entre dormitorios y zonas comunes, y se definió un paquete de acabados coherente que permitiera ejecutar la obra por fases sin detener el edificio completo.",
    intervention:
      "Redistribución interior de los seis apartamentos, renovación completa de cocinas y baños, sustitución de instalaciones eléctricas y de fontanería, y ejecución de un paquete de acabados unificado que agiliza el mantenimiento futuro del edificio.",
    materials:
      "Pavimento de gres porcelánico de gran formato, encimeras de cocina en cuarzo compacto, carpintería interior lacada en blanco y grifería de gama profesional para uso intensivo.",
    layout:
      "Redistribución tipo aplicada a los seis apartamentos, con dormitorios orientados a fachada principal y zonas de día conectadas a terrazas existentes previamente infrautilizadas.",
    lighting:
      "Esquema de iluminación técnico y eficiente pensado para minimizar el mantenimiento, con puntos de luz regulables en las zonas de estar de cada apartamento.",
    sustainability:
      "Sustitución de electrodomésticos y luminarias por modelos de alta eficiencia energética en los seis apartamentos, reduciendo los costes de suministros para los futuros inquilinos.",
    resultStat: "+24 % de valor de comercialización estimado",
    heroImage:
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1800&auto=format&fit=crop",
    heroAlt: "Fachada renovada de edificio de apartamentos Nura en Palma de Mallorca",
    images: [
      {
        url: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1400&auto=format&fit=crop",
        alt: "Salón renovado tipo en uno de los apartamentos Nura",
      },
      {
        url: "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?q=80&w=1400&auto=format&fit=crop",
        alt: "Cocina con encimera de cuarzo compacto en apartamentos Nura",
      },
    ],
  },
];

export function getPortfolioProjectBySlug(slug: string) {
  return portfolioProjects.find((p) => p.slug === slug);
}

export function getFeaturedPortfolioProjects() {
  return portfolioProjects.filter((p) => p.featured);
}
