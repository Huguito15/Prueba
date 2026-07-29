export interface ArticleSection {
  heading: string;
  body: string[];
}

export interface ArticleFAQItem {
  question: string;
  answer: string;
}

export interface ArticleData {
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  categorySlug: string;
  categoryName: string;
  publishedAt: string;
  readingTime: number;
  coverImage: string;
  coverAlt: string;
  sections: ArticleSection[];
  faqs: ArticleFAQItem[];
  relatedSlugs: string[];
  metaDescription: string;
}

export const articles: ArticleData[] = [
  {
    slug: "cuanto-cuesta-reformar-piso-150-m2",
    title: "Cuánto cuesta reformar un piso de 150 m²",
    excerpt:
      "Los rangos de precio que maneja el sector rara vez explican de qué dependen. Desglosamos las variables reales que determinan el coste de una reforma integral de 150 m².",
    author: "Mateo Ruiz",
    categorySlug: "presupuesto",
    categoryName: "Presupuesto",
    publishedAt: "2026-01-14",
    readingTime: 8,
    coverImage:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1600&auto=format&fit=crop",
    coverAlt: "Plano de vivienda de 150 m² sobre mesa de trabajo junto a muestras de materiales",
    sections: [
      {
        heading: "Por qué los rangos de precio genéricos no sirven de mucho",
        body: [
          "Es habitual encontrar en internet cifras como “reformar cuesta entre 500 y 1.000 euros por metro cuadrado”. El problema no es que sean falsas, sino que ese rango tan amplio no ayuda a decidir nada: la diferencia entre el extremo inferior y el superior, aplicada a 150 m², es de 75.000 euros.",
          "Lo que realmente determina el coste final no es la superficie en sí, sino un conjunto de decisiones concretas: el estado de partida de las instalaciones, el nivel de calidad de los acabados, si se modifica la distribución y cuántos industriales distintos hay que coordinar.",
        ],
      },
      {
        heading: "Las partidas que más pesan en el presupuesto",
        body: [
          "En una reforma integral de un piso de 150 m² en una ciudad como Barcelona o Madrid, la instalación eléctrica y de fontanería suele representar entre el 15 % y el 20 % del presupuesto cuando hay que sustituirla por completo, especialmente en edificios anteriores a los años 90.",
          "Los revestimientos (suelos, alicatados, pintura) representan otro bloque significativo, y es aquí donde el rango de precios se dispara más en función de la calidad elegida: un suelo de gres porcelánico de gama media y uno de piedra natural pueden diferir en varios miles de euros solo en material.",
          "La carpintería —tanto exterior como interior— y la cocina suelen ser, junto con los baños, las partidas donde los clientes deciden invertir por encima de la media, porque son los elementos que más se usan y más se notan a largo plazo.",
        ],
      },
      {
        heading: "Cómo trabajamos el presupuesto en AUREA Habitat",
        body: [
          "Como orientación de partida, una reforma integral de piso en nuestro rango de trabajo parte de 80.000 €, y una reforma premium con acabados de alta gama se sitúa habitualmente entre 1.400 € y 2.800 € por metro cuadrado. Para 150 m², eso sitúa el rango entre 210.000 € y 420.000 € en el segmento premium, siempre como estimación orientativa y nunca como presupuesto cerrado.",
          "El presupuesto definitivo se entrega cerrado por partidas después de estudiar la vivienda concreta, de forma que sepas exactamente qué parte del coste corresponde a instalaciones, cuál a revestimientos, cuál a carpintería y mobiliario, y cuál a honorarios de dirección de proyecto.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Por qué el mismo tipo de piso puede costar el doble en dos presupuestos distintos?",
        answer:
          "Casi siempre por el nivel de calidad de los acabados y por si se incluye o no el mobiliario. Dos presupuestos para el mismo alcance pueden partir de calidades de partida muy diferentes sin que el cliente lo perciba a simple vista.",
      },
      {
        question: "¿El precio por metro cuadrado incluye el proyecto técnico y la licencia?",
        answer:
          "En nuestros presupuestos, los honorarios de proyecto técnico, dirección de obra y gestión de licencias se detallan como partida independiente, separada del coste estricto de ejecución material.",
      },
      {
        question: "¿Merece la pena pedir varios presupuestos antes de decidir?",
        answer:
          "Sí, siempre que se comparen alcances equivalentes. Un presupuesto cerrado por partidas facilita mucho esa comparación frente a una cifra global sin desglosar.",
      },
    ],
    relatedSlugs: ["que-debe-incluir-presupuesto-reforma", "reforma-integral-fases-duracion"],
    metaDescription:
      "Qué determina realmente el coste de reformar un piso de 150 m²: partidas principales, rangos orientativos y cómo se elabora un presupuesto cerrado.",
  },
  {
    slug: "como-elegir-estudio-arquitectura",
    title: "Cómo elegir un estudio de arquitectura",
    excerpt:
      "No todos los estudios ofrecen el mismo servicio bajo el mismo nombre. Estas son las preguntas que conviene hacer antes de firmar un encargo.",
    author: "Elena Vidal",
    categorySlug: "proceso",
    categoryName: "Proceso",
    publishedAt: "2026-01-21",
    readingTime: 7,
    coverImage:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1600&auto=format&fit=crop",
    coverAlt: "Arquitecta revisando planos con clientes en una reunión de estudio",
    sections: [
      {
        heading: "El nombre del servicio importa menos que su alcance real",
        body: [
          "Dos estudios pueden llamar “proyecto integral” a servicios muy distintos. Antes de comparar precios, conviene preguntar exactamente qué incluye ese proyecto: ¿diseño únicamente, o también dirección de obra? ¿Se encarga el estudio de tramitar la licencia o eso corre por cuenta del cliente? ¿Quién coordina a los industriales durante la ejecución?",
          "Estas diferencias no son detalles menores: determinan si vas a necesitar contratar y coordinar tú mismo a varios profesionales distintos, o si vas a tener un único interlocutor durante todo el proceso.",
        ],
      },
      {
        heading: "Referencias que conviene pedir",
        body: [
          "Más allá del portfolio fotográfico, es razonable pedir referencias de proyectos con una superficie y complejidad similares al tuyo, y preguntar directamente a esos clientes cómo se gestionaron los imprevistos y las desviaciones de presupuesto, que es donde se ve la solidez real de un estudio.",
          "También conviene entender cómo se comunica el estudio durante la obra: ¿hay informes periódicos? ¿Con qué frecuencia? ¿A través de qué canal? Un proceso poco transparente durante la ejecución suele ser la principal fuente de insatisfacción en reformas, más que el resultado final.",
        ],
      },
      {
        heading: "Preguntas concretas para la primera reunión",
        body: [
          "Qué incluye exactamente el presupuesto y qué queda fuera; cómo se gestionan los cambios sobre el proyecto inicial; quién es el interlocutor único durante la obra; qué documentación se entrega al finalizar; y qué ocurre si aparece un imprevisto no visible en el diagnóstico inicial.",
          "Un estudio con procesos maduros debería poder responder a estas preguntas con ejemplos concretos de proyectos anteriores, no solo con afirmaciones generales.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Es mejor contratar arquitecto, interiorista y constructora por separado?",
        answer:
          "Puede funcionar si tienes tiempo y experiencia para coordinar a los tres, pero implica asumir tú el riesgo de que la ejecución no se ajuste al diseño. Un servicio integral traslada esa coordinación al estudio.",
      },
      {
        question: "¿Cuánto tiempo debería durar la primera reunión con un estudio?",
        answer:
          "En AUREA Habitat, la consulta inicial dura 90 minutos, tiempo suficiente para revisar la propiedad o el planteamiento del proyecto y dar una primera orientación honesta sobre alcance y plazos.",
      },
      {
        question: "¿Qué red flags conviene vigilar al elegir estudio?",
        answer:
          "Presupuestos verbales sin desglose por partidas, ausencia de referencias verificables y falta de claridad sobre quién dirige la obra en el día a día.",
      },
    ],
    relatedSlugs: ["diferencias-arquitecto-interiorista-empresa-reformas", "que-debe-incluir-presupuesto-reforma"],
    metaDescription:
      "Qué preguntar antes de contratar un estudio de arquitectura: alcance real del servicio, referencias, comunicación durante la obra y red flags habituales.",
  },
  {
    slug: "reforma-integral-fases-duracion",
    title: "Reforma integral: fases y duración",
    excerpt:
      "Desde el diagnóstico inicial hasta la entrega de llaves, así se estructura una reforma integral y cuánto suele durar cada fase.",
    author: "Adrián Serra",
    categorySlug: "proceso",
    categoryName: "Proceso",
    publishedAt: "2026-02-02",
    readingTime: 9,
    coverImage:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1600&auto=format&fit=crop",
    coverAlt: "Obra de reforma integral en fase de instalaciones con andamios interiores",
    sections: [
      {
        heading: "Diseño y proyecto técnico: entre 6 y 10 semanas",
        body: [
          "Antes de que entre ninguna herramienta en la vivienda, hay un trabajo previo de diseño, definición técnica y, si corresponde, tramitación de licencia. Para una reforma integral estándar, esta fase suele ocupar entre seis y diez semanas, dependiendo de la complejidad del proyecto y de los plazos de la administración si se requiere licencia.",
          "Esta fase es la que más margen da para ajustar decisiones sin coste: cambiar un material o una distribución sobre plano es mucho más barato que hacerlo una vez iniciada la obra.",
        ],
      },
      {
        heading: "Demoliciones e instalaciones: el tramo más disruptivo",
        body: [
          "Una vez concedida la licencia (si aplica) y cerrado el presupuesto, comienzan las demoliciones, seguidas de la renovación de instalaciones eléctricas, de fontanería y de climatización. En un piso de 100-150 m², este bloque suele ocupar entre cuatro y seis semanas.",
          "Es la fase más ruidosa y disruptiva, y también la que revela con más frecuencia imprevistos ocultos —instalaciones antiguas no documentadas, humedades no visibles— que pueden requerir un ajuste de presupuesto aprobado por el cliente antes de continuar.",
        ],
      },
      {
        heading: "Revestimientos, carpintería y acabados",
        body: [
          "Con las instalaciones cerradas, se ejecutan alicatados, solados, pintura, carpintería interior y exterior, y por último cocina, baños y mobiliario. Esta fase suele ser la más larga en tiempo, entre ocho y doce semanas, porque depende de los plazos de fabricación de carpintería y mobiliario a medida.",
          "El calendario global de una reforma integral de piso, sumando todas las fases, suele situarse entre seis y nueve meses desde la firma del contrato hasta la entrega. Proyectos más complejos o de mayor superficie pueden extenderse considerablemente más.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Se puede vivir en la vivienda durante una reforma integral?",
        answer:
          "No lo recomendamos durante las fases de demolición e instalaciones por el nivel de polvo, ruido y cortes de suministro. Es habitual planificar un alojamiento alternativo durante esas semanas.",
      },
      {
        question: "¿Qué fase suele generar más retrasos?",
        answer:
          "Los plazos de fabricación de carpintería y mobiliario a medida son, con diferencia, la causa más frecuente de retraso sobre el calendario inicial, por lo que conviene encargarlos con la máxima antelación posible dentro del proyecto.",
      },
      {
        question: "¿Los informes de seguimiento se reciben durante toda la obra?",
        answer:
          "Sí, en nuestros proyectos se entregan informes periódicos con fotografías y estado de cada partida durante todas las fases, no solo al finalizar.",
      },
    ],
    relatedSlugs: ["errores-habituales-reformar-vivienda", "como-gestionar-reforma-viviendo-extranjero"],
    metaDescription:
      "Las fases de una reforma integral explicadas paso a paso: diseño, licencias, demoliciones, instalaciones, revestimientos y plazos orientativos de cada una.",
  },
  {
    slug: "errores-habituales-reformar-vivienda",
    title: "Errores habituales al reformar una vivienda",
    excerpt:
      "La mayoría de los problemas en una reforma no aparecen durante la obra, sino que se decidieron —o se dejaron de decidir— antes de empezar.",
    author: "Mateo Ruiz",
    categorySlug: "consejos",
    categoryName: "Consejos",
    publishedAt: "2026-02-11",
    readingTime: 7,
    coverImage:
      "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?q=80&w=1600&auto=format&fit=crop",
    coverAlt: "Detalle de obra de reforma con herramientas y materiales sobre suelo protegido",
    sections: [
      {
        heading: "Empezar la obra sin un presupuesto cerrado por partidas",
        body: [
          "Es el error más costoso y también el más frecuente: iniciar una obra con un presupuesto orientativo global, sin desglose por partidas, deja la puerta abierta a que cualquier ajuste se traduzca en un incremento de coste difícil de justificar o de discutir.",
          "Un presupuesto cerrado por partidas, aunque requiera más tiempo de preparación antes de empezar, es la mejor protección frente a desviaciones no controladas.",
        ],
      },
      {
        heading: "Decidir la distribución antes de resolver las instalaciones",
        body: [
          "Cambiar la ubicación de un baño o una cocina parece una decisión de interiorismo, pero tiene implicaciones estructurales y de instalaciones que hay que validar con un técnico antes de comprometerse con esa distribución, no después.",
          "Hemos visto proyectos donde el cliente ya había comprado mobiliario para una distribución que finalmente no era viable por la ubicación de bajantes existentes, generando gastos evitables.",
        ],
      },
      {
        heading: "No dejar margen de contingencia en el presupuesto",
        body: [
          "En edificios con más de 30-40 años, es razonable reservar entre un 8 % y un 12 % del presupuesto como contingencia para imprevistos no visibles en el diagnóstico inicial. No reservar este margen suele generar tensión innecesaria cuando aparece cualquier hallazgo durante la demolición.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Es normal que aparezcan imprevistos en cualquier reforma?",
        answer:
          "En edificios antiguos, sí, especialmente relacionados con instalaciones no documentadas o humedades ocultas. Lo importante es que cualquier cambio de presupuesto derivado se apruebe explícitamente antes de ejecutarse.",
      },
      {
        question: "¿Cuánto margen de contingencia recomendáis reservar?",
        answer:
          "Como referencia general, entre un 8 % y un 12 % del presupuesto total en viviendas de más de 30 años, algo menos en construcciones más recientes.",
      },
      {
        question: "¿Se puede evitar por completo el riesgo de imprevistos?",
        answer:
          "No por completo, pero un buen diagnóstico inicial —incluyendo catas cuando es necesario— reduce significativamente la probabilidad de sorpresas graves durante la obra.",
      },
    ],
    relatedSlugs: ["que-debe-incluir-presupuesto-reforma", "reforma-integral-fases-duracion"],
    metaDescription:
      "Los errores más habituales al reformar una vivienda: presupuestos sin desglosar, decisiones de distribución sin validar instalaciones y falta de contingencia.",
  },
  {
    slug: "materiales-naturales-interiores",
    title: "Materiales naturales para interiores",
    excerpt:
      "Madera, piedra, lino y cerámica artesanal: cómo elegir materiales naturales que envejezcan bien y aporten calidez sin comprometer el mantenimiento.",
    author: "Clara Morell",
    categorySlug: "interiorismo",
    categoryName: "Interiorismo",
    publishedAt: "2026-02-19",
    readingTime: 6,
    coverImage:
      "https://images.unsplash.com/photo-1615529182904-14819c35db37?q=80&w=1600&auto=format&fit=crop",
    coverAlt: "Muestras de materiales naturales: madera, piedra y lino sobre mesa de estudio",
    sections: [
      {
        heading: "Por qué priorizamos materiales naturales",
        body: [
          "Más allá de una preferencia estética, los materiales naturales bien seleccionados envejecen de forma más noble que muchos sintéticos: la madera maciza se puede lijar y renovar, la piedra natural gana pátina con el uso, y el lino se ablanda con los lavados en lugar de deteriorarse.",
          "Esto no significa renunciar a la practicidad: la clave está en elegir el material natural adecuado para cada uso, no en aplicarlos de forma indiscriminada.",
        ],
      },
      {
        heading: "Madera: elegir la especie según el uso",
        body: [
          "El roble es una elección segura para pavimentos y mobiliario por su dureza y estabilidad. La madera de iroko o teca, tratada, resiste bien la exposición exterior en porches y terrazas. Para mobiliario interior de menor uso, especies más blandas como el pino tratado ofrecen una alternativa más económica sin sacrificar calidez.",
        ],
      },
      {
        heading: "Piedra, lino y cerámica: dónde rinden mejor",
        body: [
          "La piedra caliza o el mármol funcionan especialmente bien en encimeras y baños, donde su resistencia compensa el mantenimiento adicional que requieren frente a materiales sintéticos. El lino es una opción excelente para cortinas y tapicerías en estancias de uso moderado, aunque exige más cuidado en zonas de alto tránsito. La cerámica artesanal, por su parte, aporta carácter como elemento puntual —vajilla, piezas decorativas, algún revestimiento acotado— sin comprometer el mantenimiento general de la vivienda.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Los materiales naturales requieren más mantenimiento?",
        answer:
          "Algunos sí, especialmente la piedra porosa sin tratar o la madera en exteriores. Por eso seleccionamos el material y su acabado en función del uso real de cada espacio, no solo de la estética.",
      },
      {
        question: "¿Son más caros que los materiales sintéticos equivalentes?",
        answer:
          "En general el coste inicial es mayor, pero su durabilidad y capacidad de renovación (lijado, pulido) suelen compensar esa diferencia a largo plazo.",
      },
      {
        question: "¿Se pueden combinar materiales naturales y sintéticos en el mismo proyecto?",
        answer:
          "Sí, de hecho es habitual y recomendable: usar materiales naturales donde aportan más valor y soluciones técnicas más resistentes en zonas de alto desgaste o humedad constante.",
      },
    ],
    relatedSlugs: ["interiorismo-viviendas-pequenas", "mejorar-eficiencia-energetica-casa"],
    metaDescription:
      "Guía práctica para elegir materiales naturales en interiorismo: madera, piedra, lino y cerámica artesanal según el uso de cada espacio.",
  },
  {
    slug: "mejorar-eficiencia-energetica-casa",
    title: "Cómo mejorar la eficiencia energética de una casa",
    excerpt:
      "Aislamiento, carpintería, climatización y generación propia: las intervenciones que más impacto tienen sobre el consumo real de una vivienda.",
    author: "Elena Vidal",
    categorySlug: "sostenibilidad",
    categoryName: "Sostenibilidad",
    publishedAt: "2026-03-03",
    readingTime: 8,
    coverImage:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=1600&auto=format&fit=crop",
    coverAlt: "Ventana con carpintería de aluminio y rotura de puente térmico en fachada",
    sections: [
      {
        heading: "El aislamiento y la carpintería, primero",
        body: [
          "Antes de invertir en sistemas de climatización más eficientes, tiene sentido reducir la demanda energética de la vivienda: aislamiento de cubierta y fachada, y sustitución de carpintería exterior por perfilería con rotura de puente térmico y doble o triple vidrio. Esta secuencia —reducir demanda antes de invertir en generación— es la que ofrece mejor relación coste-beneficio.",
          "En Casa Llum, un proyecto de Begur documentado en nuestro portfolio, esta combinación permitió una reducción estimada del 38 % en el consumo energético respecto a la situación previa.",
        ],
      },
      {
        heading: "Climatización: aerotermia como estándar",
        body: [
          "La aerotermia se ha convertido en nuestra recomendación por defecto para climatización y agua caliente sanitaria en la mayoría de proyectos, por su eficiencia frente a sistemas de gasóleo o gas convencionales, siempre que la instalación eléctrica de la vivienda pueda soportarla o se adapte para ello.",
        ],
      },
      {
        heading: "Generación propia y ventilación",
        body: [
          "En viviendas unifamiliares con cubierta disponible, la instalación fotovoltaica con batería de acumulación puede cubrir una parte relevante del consumo eléctrico anual. Combinada con un sistema de ventilación mecánica controlada, mejora también la calidad del aire interior sin penalizar el aislamiento conseguido.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Cuál es la inversión con mejor retorno en eficiencia energética?",
        answer:
          "Como norma general, la sustitución de carpintería exterior y la mejora del aislamiento suelen ofrecer el mejor equilibrio entre coste e impacto en el consumo, antes que la generación propia.",
      },
      {
        question: "¿La aerotermia funciona bien en clima mediterráneo?",
        answer:
          "Sí, es especialmente eficiente en climas templados como el de la costa catalana o balear, donde las temperaturas extremas son menos frecuentes que en climas continentales.",
      },
      {
        question: "¿Es necesario un estudio energético previo?",
        answer:
          "Lo recomendamos siempre que se plantee una reforma orientada a eficiencia energética, ya que permite priorizar las intervenciones con mayor impacto real sobre el consumo de cada vivienda concreta.",
      },
    ],
    relatedSlugs: ["materiales-naturales-interiores", "cuanto-cuesta-reformar-piso-150-m2"],
    metaDescription:
      "Las intervenciones con más impacto real en la eficiencia energética de una vivienda: aislamiento, carpintería, aerotermia y generación fotovoltaica.",
  },
  {
    slug: "interiorismo-viviendas-pequenas",
    title: "Interiorismo para viviendas pequeñas",
    excerpt:
      "En superficies reducidas, cada decisión pesa el doble. Estrategias de interiorismo que amplían la sensación de espacio sin renunciar al carácter.",
    author: "Clara Morell",
    categorySlug: "interiorismo",
    categoryName: "Interiorismo",
    publishedAt: "2026-03-17",
    readingTime: 6,
    coverImage:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1600&auto=format&fit=crop",
    coverAlt: "Salón pequeño con mobiliario a medida que optimiza el espacio disponible",
    sections: [
      {
        heading: "Mobiliario a medida frente a mobiliario de catálogo",
        body: [
          "En superficies reducidas, el mobiliario a medida suele justificar su coste adicional: aprovecha cada centímetro disponible, integra almacenaje en zonas que de otro modo quedarían perdidas (bajo escaleras, huecos de pasillo) y evita los espacios muertos habituales del mobiliario estándar.",
        ],
      },
      {
        heading: "Continuidad visual: menos elementos, mejor elegidos",
        body: [
          "Reducir el número de materiales y colores distintos en un espacio pequeño ayuda a que se perciba más amplio. Una paleta cromática contenida, con dos o tres tonos principales, funciona mejor que la acumulación de texturas y colores que sí puede convivir en espacios más grandes.",
        ],
      },
      {
        heading: "Luz natural como prioridad de proyecto",
        body: [
          "En espacios reducidos, maximizar la entrada de luz natural —mediante la eliminación de tabiques innecesarios, el uso de mamparas translúcidas en baños interiores o espejos bien orientados— tiene más impacto en la sensación de amplitud que cualquier truco decorativo.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿El mobiliario a medida siempre es más caro que el de catálogo?",
        answer:
          "El coste inicial suele ser mayor, pero en espacios pequeños el aprovechamiento del espacio y la ausencia de piezas sobrantes o mal ajustadas compensan la diferencia con creces.",
      },
      {
        question: "¿Los colores oscuros hacen que un espacio pequeño parezca más reducido?",
        answer:
          "No necesariamente: bien combinados con buena iluminación natural y artificial, los tonos oscuros pueden aportar carácter sin penalizar la sensación de amplitud, aunque requieren más cuidado en el proyecto de iluminación.",
      },
      {
        question: "¿Merece la pena eliminar tabiques en una vivienda pequeña?",
        answer:
          "En muchos casos sí, siempre que se valide con un técnico que no sean muros de carga, ya que la conexión visual entre estancias suele tener más impacto en la sensación de espacio que la superficie ganada en sí.",
      },
    ],
    relatedSlugs: ["materiales-naturales-interiores", "diferencias-arquitecto-interiorista-empresa-reformas"],
    metaDescription:
      "Estrategias de interiorismo para viviendas pequeñas: mobiliario a medida, paleta cromática contenida y priorización de la luz natural.",
  },
  {
    slug: "que-debe-incluir-presupuesto-reforma",
    title: "Qué debe incluir un presupuesto de reforma",
    excerpt:
      "Un presupuesto que solo da una cifra global no protege al cliente. Estas son las partidas y condiciones que debería especificar cualquier presupuesto serio.",
    author: "Mateo Ruiz",
    categorySlug: "presupuesto",
    categoryName: "Presupuesto",
    publishedAt: "2026-04-01",
    readingTime: 7,
    coverImage:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1600&auto=format&fit=crop",
    coverAlt: "Documento de presupuesto de reforma desglosado por partidas sobre una mesa",
    sections: [
      {
        heading: "Desglose por partidas, no una cifra global",
        body: [
          "Un presupuesto serio detalla el coste de cada partida —demoliciones, instalaciones, revestimientos, carpintería, cocina, baños, honorarios— de forma independiente. Esto permite entender en qué se invierte el dinero y comparar de forma justa entre distintas propuestas.",
        ],
      },
      {
        heading: "Calidades específicas, no solo categorías genéricas",
        body: [
          "No basta con que un presupuesto diga “pavimento de gres porcelánico”: debería especificar marca, modelo o al menos rango de precio por metro cuadrado del material previsto, ya que dentro de una misma categoría genérica los precios pueden variar varias veces.",
        ],
      },
      {
        heading: "Condiciones de pago, plazos y gestión de cambios",
        body: [
          "El presupuesto debería incluir también el calendario de pagos asociado a hitos de obra, el plazo estimado de ejecución, y el procedimiento acordado para aprobar cualquier cambio sobre lo pactado inicialmente, incluyendo cómo se documenta y factura ese cambio.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Es normal que un presupuesto tenga varias páginas de detalle?",
        answer:
          "Sí, un presupuesto de reforma integral bien desglosado suele extenderse varias páginas por la cantidad de partidas y calidades que debe especificar.",
      },
      {
        question: "¿Qué debería quedar excluido explícitamente del presupuesto?",
        answer:
          "Cualquier elemento no incluido —mobiliario decorativo, electrodomésticos concretos, imprevistos no visibles en el diagnóstico inicial— debería figurar como exclusión explícita para evitar malentendidos posteriores.",
      },
      {
        question: "¿Se puede negociar el presupuesto una vez presentado?",
        answer:
          "Es habitual ajustar calidades o alcance para adaptar el presupuesto a un rango de inversión concreto, siempre manteniendo la coherencia técnica del proyecto.",
      },
    ],
    relatedSlugs: ["cuanto-cuesta-reformar-piso-150-m2", "errores-habituales-reformar-vivienda"],
    metaDescription:
      "Qué debe incluir un presupuesto de reforma serio: desglose por partidas, calidades específicas, condiciones de pago y gestión de cambios.",
  },
  {
    slug: "como-gestionar-reforma-viviendo-extranjero",
    title: "Cómo gestionar una reforma viviendo en el extranjero",
    excerpt:
      "Cada vez más propietarios reforman una vivienda en España sin residir aquí. Así se organiza un proyecto para que la distancia no sea un obstáculo.",
    author: "Laia Ferrer",
    categorySlug: "proceso",
    categoryName: "Proceso",
    publishedAt: "2026-04-15",
    readingTime: 7,
    coverImage:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=1600&auto=format&fit=crop",
    coverAlt: "Videollamada de seguimiento de obra entre cliente internacional y equipo de proyecto",
    sections: [
      {
        heading: "Un único interlocutor es la primera condición",
        body: [
          "Cuando no puedes estar presente de forma continuada, necesitas un responsable de proyecto único al que dirigirte para cualquier decisión o duda, en lugar de tener que coordinar tú directamente con arquitecto, interiorista, constructora y proveedores por separado.",
        ],
      },
      {
        heading: "Seguimiento digital y reuniones programadas",
        body: [
          "El seguimiento a distancia funciona cuando se sustituye la presencia física por informes periódicos con fotografías del estado real de la obra, y reuniones por videollamada programadas con antelación para las decisiones que sí requieren tu validación directa.",
          "En nuestro portal de cliente, cada proyecto muestra el porcentaje de avance, las fases completadas y pendientes, y permite aprobar cambios de presupuesto sin necesidad de coincidir en el mismo huso horario que el equipo de obra.",
        ],
      },
      {
        heading: "Poderes y firmas: qué se puede delegar",
        body: [
          "Para trámites administrativos —licencias, altas de suministros— suele ser necesario otorgar un poder notarial que permita a tu responsable de proyecto actuar en tu nombre en gestiones concretas, evitando que tengas que firmar documentación física desde el extranjero para cada trámite.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Es necesario viajar a España durante la obra?",
        answer:
          "No es imprescindible, aunque recomendamos al menos una visita presencial en fases clave (por ejemplo, tras las demoliciones o antes de la entrega final) si el calendario del cliente lo permite.",
      },
      {
        question: "¿Cómo se aprueban los cambios de presupuesto a distancia?",
        answer:
          "A través del portal de cliente, donde cada cambio se documenta con su justificación y coste antes de solicitar tu aprobación explícita.",
      },
      {
        question: "¿Qué pasa con la recepción de mobiliario si no estoy en la vivienda?",
        answer:
          "El equipo de obra gestiona directamente las entregas y la instalación de mobiliario, documentando el proceso con fotografías en el portal de cliente.",
      },
    ],
    relatedSlugs: ["reforma-integral-fases-duracion", "errores-habituales-reformar-vivienda"],
    metaDescription:
      "Cómo gestionar a distancia una reforma en España: interlocutor único, seguimiento digital, videollamadas programadas y poderes para trámites administrativos.",
  },
  {
    slug: "diferencias-arquitecto-interiorista-empresa-reformas",
    title: "Diferencias entre arquitecto, interiorista y empresa de reformas",
    excerpt:
      "Tres perfiles profesionales que a menudo se confunden, con responsabilidades y garantías muy distintas. Aquí queda claro cuál necesitas y cuándo.",
    author: "Adrián Serra",
    categorySlug: "proceso",
    categoryName: "Proceso",
    publishedAt: "2026-04-28",
    readingTime: 6,
    coverImage:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop",
    coverAlt: "Equipo de arquitectura e interiorismo revisando un proyecto conjunto",
    sections: [
      {
        heading: "El arquitecto: responsabilidad técnica y normativa",
        body: [
          "El arquitecto es quien firma el proyecto técnico, asume la responsabilidad legal ante la administración y garantiza que la intervención cumple la normativa urbanística y de edificación aplicable. Es imprescindible en cualquier cambio estructural, ampliación o cambio de uso.",
        ],
      },
      {
        heading: "El interiorista: experiencia de uso y atmósfera",
        body: [
          "El interiorista trabaja sobre la distribución (dentro de lo que permite la estructura), los materiales, la iluminación y el mobiliario. No sustituye al arquitecto cuando hay implicaciones estructurales o normativas, pero es quien define cómo se siente y se usa realmente cada espacio.",
        ],
      },
      {
        heading: "La empresa de reformas: ejecución material",
        body: [
          "La empresa de reformas ejecuta físicamente el proyecto: coordina industriales, gestiona compras y lleva a cabo la obra según lo definido por arquitecto e interiorista. Sin un proyecto técnico claro detrás, su margen de decisión sobre calidad y coherencia del resultado es limitado.",
          "Cuando estos tres roles no están coordinados por un único equipo, el riesgo más habitual es que el resultado construido no se parezca al diseño aprobado, precisamente porque nadie tiene la visión completa del proyecto durante la ejecución.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Necesito arquitecto para una reforma que no toca la estructura?",
        answer:
          "Depende del alcance: cambios de instalaciones o acabados no suelen requerir proyecto de arquitecto, pero cualquier modificación de distribución que afecte a muros de carga sí lo requiere.",
      },
      {
        question: "¿Un interiorista puede sustituir a un arquitecto en una reforma integral?",
        answer:
          "No cuando hay implicaciones estructurales o de licencia. Ambos perfiles son complementarios, no intercambiables.",
      },
      {
        question: "¿Por qué AUREA Habitat integra los tres roles en un mismo equipo?",
        answer:
          "Porque la fragmentación entre estos tres perfiles es, en nuestra experiencia, la causa más frecuente de que un proyecto se retrase, se desvíe de presupuesto o no coincida con el diseño aprobado.",
      },
    ],
    relatedSlugs: ["como-elegir-estudio-arquitectura", "interiorismo-viviendas-pequenas"],
    metaDescription:
      "Arquitecto, interiorista y empresa de reformas: responsabilidades, garantías y por qué su coordinación bajo un mismo equipo reduce riesgos en una reforma.",
  },
];

export function getArticleBySlug(slug: string) {
  return articles.find((a) => a.slug === slug);
}

export function getRelatedArticles(slugs: string[]) {
  return articles.filter((a) => slugs.includes(a.slug));
}
