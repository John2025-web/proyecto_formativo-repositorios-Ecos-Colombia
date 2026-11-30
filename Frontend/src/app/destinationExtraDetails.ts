export type DestinationExtraDetail = {
  extraHistoria: string;
  eventosInfo: [string, string, string];
  sitiosInfo: [string, string, string];
};

const ES_EXTRA_DETAILS: Record<number, DestinationExtraDetail> = {
  1: {
    extraHistoria:
      "Dato histórico y arquitectónico clave: El sistema defensivo de Cartagena de Indias incluye 11 kilómetros de murallas abaluartadas, el Castillo de San Felipe de Barajas (la mayor obra de ingeniería militar española en América, ampliada por el ingeniero Antonio de Arévalo en 1762) y los fuertes insulares de Bocachica. En 1741 resistió el asedio de la armada británica de Edward Vernon gracias a la defensa comandada por el almirante Blas de Lezo.",
    eventosInfo: [
      "El Festival Internacional de Cine de Cartagena de Indias (FICCI), fundado en 1960, es el festival cinematográfico más antiguo de América Latina. Proyecta estrenos mundiales y cine iberoamericano en plazas históricas y teatros coloniales con entrada gratuita para el público.",
      "El Hay Festival Cartagena reúne cada enero a premios Nobel, escritores, periodistas, músicos y pensadores internacionales en conversatorios, talleres y conciertos en el Centro Histórico y comunidades de Bolívar.",
      "Las Fiestas de Independencia del 11 de Noviembre conmemoran el Acta de Independencia absoluta firmada en 1811. Incluyen el Bando, desfiles de carrozas, comparsas de lanceros, música champeta y cumbia en toda la ciudad.",
    ],
    sitiosInfo: [
      "Fortaleza militar del siglo XVII construida sobre el cerro de San Lázaro con túneles subterráneos, baterías de cañones y vistas panorámicas de 360° sobre la bahía y el centro histórico.",
      "Recinto colonial declarado Patrimonio de la Humanidad por la UNESCO, rodeado por 11 km de baluartes, plazas adoquinadas, iglesias virreinales y balcones floridos.",
      "Archipiélago coralino de 28 islas dentro del Parque Nacional Natural Corales del Rosario, ideal para aguas cristalinas, careteo y descanso frente al mar Caribe.",
    ],
  },
  2: {
    extraHistoria:
      "Dato histórico y urbano clave: Antes de la fundación hispánica, el valle de Bacatá era el corazón político del Zipa muisca y escenario de la ceremonia que dio origen a la leyenda de El Dorado. En los siglos XIX y XX Bogotá recibió el sobrenombre de «La Atenas Suramericana» por su proliferación de universidades, academias científicas, bibliotecas públicas como la Luis Ángel Arango y teatros patrimoniales como el Teatro Colón (1892).",
    eventosInfo: [
      "Rock al Parque se celebra en el Parque Metropolitano Simón Bolívar desde 1995. Es el festival de rock al aire libre y gratuito más grande de Hispanoamérica, con tres escenarios simultáneos.",
      "La Feria Internacional del Libro de Bogotá (FILBo) en Corferias es uno de los eventos editoriales y culturales más importantes de América Latina, con un país invitado de honor cada año y más de 500.000 asistentes.",
      "El Festival Iberoamericano de Teatro de Bogotá transforma salas, parques y calles de la capital en el escenario de artes escénicas más grande del continente, con compañías de los cinco continentes.",
    ],
    sitiosInfo: [
      "Custodia más de 55.000 piezas de orfebrería precolombina (incluyendo la célebre Balsa Muisca de El Dorado), siendo la colección de oro prehispánico más grande del planeta.",
      "Santuario y mirador andino a 3.152 metros sobre el nivel del mar, accesible por teleférico, funicular o sendero peatonal con la mejor vista panorámica de toda la sabana de Bogotá.",
      "Centro fundacional con casonas coloniales y republicanas, la Plaza de Bolívar, el Chorro de Quevedo, el Museo Botero y coloridos murales de arte urbano.",
    ],
  },
  3: {
    extraHistoria:
      "Dato histórico y de innovación clave: El desarrollo de Medellín estuvo impulsado en el siglo XIX por la minería aurífera, la colonización cafetera y la creación de la Escuela de Minas (1887), cuyo lema «Trabajo y Rectitud» formó a las generaciones de ingenieros que construyeron el Ferrocarril de Antioquia y el primer sistema de Metro y Metrocable urbano de Colombia (inaugurado en 1995).",
    eventosInfo: [
      "La Feria de las Flores celebra cada agosto la herencia campesina antioqueña con el Desfile de Silleteros de Santa Elena, el desfile de autos clásicos y antiguos, tablados musicales y exposiciones de orquídeas.",
      "Colombiamoda es la semana de la moda y plataforma textil más importante de América Latina, reuniendo diseñadores, pasarelas e innovación en Plaza Mayor Medellín.",
      "El Festival Internacional de Poesía de Medellín, ganador del Premio Nobel Alternativo (Right Livelihood Award), convoca poetas de más de 70 países en parques, barrios y teatros abiertos.",
    ],
    sitiosInfo: [
      "Centro interactivo de ciencia, tecnología y biodiversidad con el acuario de agua dulce más grande de Suramérica, planetario y vivario.",
      "Red de teleféricos urbanos e icónicas escaleras eléctricas al aire libre en la Comuna 13, rodeadas de galerías de grafiti, música hip-hop y miradores del valle.",
      "Zona cosmopolita de parques arbolados, cafés de especialidad, diseño contemporáneo, hoteles boutique y alta gastronomía.",
    ],
  },
  4: {
    extraHistoria:
      "Dato histórico y geográfico clave: Santa Marta alberga la Catedral Basílica más antigua de Colombia y fue la primera diócesis de Tierra Firme. A pocos kilómetros de su costa se levanta la Sierra Nevada de Santa Marta, el macizo montañoso litoral más alto de la Tierra, cuyas cumbres gemelas (los picos Cristóbal Colón y Simón Bolívar, a 5.775 m s. n. m.) se elevan a solo 42 kilómetros del mar Caribe.",
    eventosInfo: [
      "Las Fiestas del Mar celebran el aniversario de fundación de Santa Marta con competencias nacionales de deportes náuticos, esquí acuático, kayak, desfiles folclóricos y conciertos frente a la bahía.",
      "El Carnaval samario llena de tamboras, cumbiambas y disfraces tradicionales los barrios históricos como Pescaíto y el Centro Histórico en febrero.",
      "Encuentro musical caribeño que rinde homenaje a los juglares del Magdalena y la música de acordeón junto al mar.",
    ],
    sitiosInfo: [
      "Reserva natural donde la selva húmeda de la Sierra Nevada se encuentra con playas de arena blanca y rocas gigantes como Cabo San Juan del Guía y Playa Cristal.",
      "Antigua metrópoli indígena Tayrona fundada hacia el año 800 d. C. con más de 169 terrazas circulares de piedra en medio de la selva montañosa.",
      "Hacienda histórica del siglo XVII rodeada de jardines centenarios y museo de arte bolivariano donde falleció el Libertador Simón Bolívar en 1830.",
    ],
  },
  5: {
    extraHistoria:
      "Dato histórico y llanero clave: La Villa de Santa Bárbara de Arauca fue capital provisional de la República de la Nueva Granada en julio de 1816 durante la resistencia patriota en los Llanos. De sus sabanas salieron los lanceros llaneros que protagonizaron la carga decisiva del Pantano de Vargas en 1819.",
    eventosInfo: [
      "Certamen binacional de arpa, cuatro y maracas que reúne a los mejores intérpretes de joropo, bailadores de zapateo y cantadores de copla recia del llano colombo-venezolano.",
      "Celebración cultural y de integración fronteriza a orillas del río Arauca con muestras gastronómicas, desfiles de cabalgatas y conciertos llaneros.",
      "Feria agropecuaria y artesanal que exhibe la tradición ganadera, caballar y quesera de las sabanas de la Orinoquía.",
    ],
    sitiosInfo: [
      "Paseo ribereño frente al río Arauca y el Puente Internacional José Antonio Páez, ideal para contemplar el atardecer llanero y avistar toninas (delfines de río).",
      "Espacio recreativo y cultural rodeado de vegetación nativa donde se realizan muestras folclóricas y encuentros familiares.",
      "Ecosistema de sabanas inundables y palmas de moriche donde habitan chigüiros, garzas reales, corocoras rojas, babillas y venados sabaneros.",
    ],
  },
  6: {
    extraHistoria:
      "Dato histórico y biogeográfico clave: El Chocó Biogeográfico es reconocido por la comunidad científica como uno de los mayores puntos calientes (hotspots) de biodiversidad y endemismo del planeta. Además, en el siglo XVIII fue el primer lugar del mundo donde se explotó comercialmente el platino a gran escala en los ríos Atrato y San Juan.",
    eventosInfo: [
      "Las Fiestas de San Pacho (Patrimonio Inmaterial de la UNESCO) recorren los 12 barrios franciscanos de Quibdó con " +
        "disfraces (carrozas), bandas de chirimía, bundes y procesiones fluviales por el río Atrato.",
      "Entre julio y noviembre, cientos de ballenas jorobadas (Megaptera novaeangliae) viajan desde la Antártida hasta las cálidas aguas de Nuquí y Bahía Solano para tener a sus ballenatos.",
      "Conmemoración cultural con foros académicos, muestras de danza afro-pacífica, gastronomía ancestral, turbantes y cantos de alabaos.",
    ],
    sitiosInfo: [
      "Paraíso del Pacífico colombiano donde la selva tropical virgen llega hasta playas de arena oscura, cascadas junto al mar y zonas de avistamiento de ballenas y tortugas.",
      "Parque Nacional declarado Patrimonio Natural de la Humanidad por la UNESCO en la región del Darién, famoso por sus saltos de agua y fauna endémica.",
      "Golfo de aguas cálidas con aguas termales naturales, manglares intactos, surf de clase mundial y gastronomía tradicional en la aldea de Coquí.",
    ],
  },
  7: {
    extraHistoria:
      "Dato histórico y ecológico clave: El trapecio amazónico colombiano conecta la cordillera y la selva baja con el río Amazonas, que en época de aguas altas puede superar los 40 kilómetros de ancho. En los alrededores de Leticia se registran más de 670 especies de aves, el loto gigante Victoria amazonica y seis pueblos indígenas ancestrales.",
    eventosInfo: [
      "El Festival Internacional de la Confraternidad Amazónica celebra cada julio la hermandad entre Colombia, Brasil y Perú con desfiles culturales, danzas indígenas, regatas en el río Amazonas y muestras gastronómicas.",
      "Encuentro comercial, artesanal y musical de fin de año en el malecón turístico de Leticia y la frontera con Tabatinga.",
      "Jornadas de intercambio de saberes indígenas con exposición de tejidos en chambira, tallas en palo de sangre, cantos rituales y gastronomía de chagra.",
    ],
    sitiosInfo: [
      "Reserva de más de 293.000 hectáreas de selva inundable (várzea) y tierra firme, hogar del tití león, el manatí amazónico, caimanes negros y árboles de ceiba gigantes.",
      "Sistema de lagos amazónicos de aguas tranquilas donde nadan los delfines rosados (Inia geoffrensis) y grises (Sotalia fluviatilis) entre bosques inundados.",
      "Santuario natural en medio del río Amazonas famoso por la observación de monos fraile (Saimiri sciureus), senderos elevados y avistamiento de aves.",
    ],
  },
  8: {
    extraHistoria:
      "Dato histórico y marino clave: Las aguas de San Andrés, Providencia y Santa Catalina son conocidas mundialmente como «El Mar de los Siete Colores» debido a la combinación de bancos de arena coralina, praderas de pastos marinos y diferentes profundidades del arrecife. La Reserva de Biosfera Seaflower protege más de 180.000 km² de ecosistemas marinos en el Caribe occidental.",
    eventosInfo: [
      "Semana dedicada a la conservación de los arrecifes coralinos, competencias de apnea, buceo sostenible y muestras de cultura isleña.",
      "El Green Moon Festival celebra la identidad afrocaribeña y raizal del archipiélago con conciertos internacionales de reggae, calypso, soca, mento y gastronomía isleña.",
      "Competencia náutica en las aguas turquesas de la bahía de San Andrés con veleros, sunfish, windsurf ykitesurf.",
    ],
    sitiosInfo: [
      "Islote coralino de palmeras y arena blanca frente a un banco natural poco profundo donde se practica snorkel entre mantarrayas y peces multicolores.",
      "legendaria caverna coralina asociada a las historias del corsario inglés Henry Morgan, rodeada de museos del coco y tradiciones isleñas.",
      "Isla hermana de origen volcánico conectada con Santa Catalina por el Puente de los Enamorados, poseedora de la tercera barrera de coral más larga del mundo.",
    ],
  },
  9: {
    extraHistoria:
      "Dato histórico y paleontológico clave: En Villa de Leyva se reunió en octubre de 1812 el primer Congreso de las Provincias Unidas de la Nueva Granada y allí falleció en 1823 el precursor de la Independencia, Antonio Nariño. En la prehistoria (Cretácico Inferior), todo este valle era un mar poco profundo, razón por la cual sus colinas son hoy uno de los yacimientos de fósiles marinos más ricos de América.",
    eventosInfo: [
      "Reúne astrónomos profesionales y aficionados con decenas de telescopios instalados en los adoquines de la Plaza Mayor bajo el cielo despejado de Boyacá.",
      "Aprovecha los vientos de agosto en la Plaza Mayor con exhibiciones de cometas gigantes, acrobáticas y nocturnas de delegaciones internacionales.",
      "Exposición de artesanías en barro de Ráquira, tejidos en lana virgen de oveja, antigüedades coloniales y gastronomía boyacense.",
    ],
    sitiosInfo: [
      "Con 14.000 m² totalmente empedrados, es la plaza colonial más grande de Colombia, enmarcada por la iglesia parroquial de 1604 y casonas blancas con balcones de madera.",
      "Parque Nacional de páramo andino a 3.800 m s. n. m. donde se ubica la laguna sagrada de Iguaque, cuna mitológica de Bachué, madre de la humanidad muisca.",
      "Museo paleontológico construido en el lugar exacto donde se halló el esqueleto fosilizado más completo del mundo de un pliosaurio marino de hace 120 millones de años.",
    ],
  },
  10: {
    extraHistoria:
      "Dato histórico y geológico clave: El Peñón de Guatapé (o Piedra del Peñol) es un batolito de cuarzo, feldespato y mica de más de 65 millones de años de antigüedad que fue venerado por los indígenas Tahamíes. Fue escalado por primera vez en julio de 1954 por Luis Eduardo Villegas López y sus amigos en una hazaña que duró cinco días usando tablones de madera.",
    eventosInfo: [
      "Celebración de la identidad guatapense con muestras de elaboración de zócalos en vivo, desfiles de silletas acuáticas, música parrandera y trova paisa.",
      "Competencias de vela, kayak, paddleboard y exhibiciones náuticas en los espejos de agua de la represa Peñol-Guatapé.",
      "Evento deportivo internacional de natación, ciclismo de ruta y atletismo alrededor de las colinas y bahías del embalse.",
    ],
    sitiosInfo: [
      "Monolito de 220 metros de altura con 740 escalones que ofrece en su cima la vista panorámica más famosa de los islotes verdes del embalse.",
      "Paseo peatonal frente al lago desde donde zarpan barcos turísticos, lanchas y ferris hacia las islas y antiguos emplazamientos inundados.",
      "Calles empedradas como la Plazoleta de los Zócalos y la Calle del Recuerdo, donde cada casa exhibe coloridos bajorrelieves artesanales.",
    ],
  },
  11: {
    extraHistoria:
      "Dato histórico y vial clave: Durante la época colonial y el siglo XIX, por Salento pasaba el histórico «Camino del Quindío», el paso más importante a través de la Cordillera Central que comunicaba a Santa Fe de Bogotá y Popayán, recorrido en 1801 por el sabio Alexander von Humboldt y en 1830 por Simón Bolívar.",
    eventosInfo: [
      "Encuentro de música tradicional andina, repentismo paisa (trova), tiple, guitarra y bandola en la plaza principal de Salento.",
      "Degustación de cafés especiales de altura, concursos de barismo, catación, desfile del Yipao (jeeps Willys cargados de tradición) y muestras campesinas.",
      "Exhibición familiar de cometas entre las montañas verdes y las palmas de cera del alto río Quindío.",
    ],
    sitiosInfo: [
      "Reserva natural en las faldas del Parque Nacional Los Nevados donde crecen las palmas de cera del Quindío de hasta 60 metros de altura entre bosques de niebla.",
      "Recorrido interactivo del grano a la taza por cafetales tradicionales de sombra para conocer la recolección manual, el beneficio húmedo y la tostión artesanal.",
      "Avenida patrimonial de casas de bahareque con puertas y balcones multicolores que conduce a los 250 escalones del Mirador Alto de la Cruz.",
    ],
  },
  12: {
    extraHistoria:
      "Dato histórico y republicano clave: Popayán es la ciudad con mayor número de presidentes nacidos en su territorio en la historia de Colombia, además de grandes poetas, científicos como Francisco José de Caldas y próceres de la Independencia. Su sector histórico conserva más de 230 manzanas coloniales de fachadas blancas encaladas.",
    eventosInfo: [
      "Patrimonio Cultural Inmaterial de la Humanidad por la UNESCO: cinco procesiones nocturnas entre el Martes y el Sábado Santo con imágenes españolas y quiteñas de los siglos XVI al XVIII.",
      "El Congreso Gastronómico de Popayán reúne cada septiembre a chefs internacionales, cocineras tradicionales de plazas de mercado, catas y muestras académicas en el Parque Caldas.",
      "Conciertos de música sacra y sinfónica de agrupaciones mundiales en los templos coloniales de San Francisco, Santo Domingo y La Ermita.",
    ],
    sitiosInfo: [
      "Basílica neoclásica frente al Parque Caldas que alberga la Custodia de las Aguilas y valiosas obras de arte religioso colonial.",
      "Emblemático puente de ladrillo de 12 arcos construido en 1873 para salvar el desnivel entre el centro histórico y el barrio El Callejón.",
      "Símbolo arquitectónico construido en 1673 (conocido como «La Nariz de Popayán») cuyo reloj inglés original funciona con una sola manecilla.",
    ],
  },
  13: {
    extraHistoria:
      "Dato histórico y arqueológico clave: Las primeras referencias escritas sobre las estatuas de San Agustín fueron realizadas por fray Juan de Santa Gertrudis en 1756 y estudiadas posteriormente por Agustín Codazzi (1857) y el etnólogo alemán Konrad Theodor Preuss (1913). El complejo abarca más de 50 kilómetros cuadrados entre San Agustín e Isnos (Alto de los Ídolos y Alto de las Piedras).",
    eventosInfo: [
      "Encuentro de agrupaciones de música andina, folclor latinoamericano y sonidos ancestrales al aire libre en el macizo huilense.",
      "Desfile multicultural con comparsas ecológicas, muestras artesanales en piedra y talla en madera, y danzas del Huila.",
      "Celebración de la caficultura de especialidad del sur del Huila (el mayor productor de café de calidad de Colombia) junto al patrimonio arqueológico.",
    ],
    sitiosInfo: [
      "Conjunto principal de montículos funerarios monumentales, dólmenes y guardianes de piedra tallados hace más de 1.500 años, además del Bosque de las Estatuas.",
      "Santuario ceremonial prehispánico tallado directamente sobre el lecho rocoso de una quebrada, con canales hidráulicos y figuras de serpientes y anfibios.",
      "Impresionante salto de agua de casi 400 metros de caída libre en medio del cañón del Parque Nacional Natural Puracé.",
    ],
  },
  14: {
    extraHistoria:
      "Dato histórico y fluvial clave: Ubicada en la isla de Margarita (la isla fluvial más grande de Colombia, rodeada por los brazos de Mompox y Loba del río Magdalena), la ciudad de Mompox acogió seis colegios reales, su propia universidad colonial en 1804 y las primeras embarcaciones a vapor que navegaron el río Magdalena en el siglo XIX.",
    eventosInfo: [
      "Conocida por la marcha rítmica de sus nazarenos («dos pasos adelante y uno atrás»), el adornado de las tumbas en el cementerio blanco y las procesiones a la luz de los cirios.",
      "El Festival Internacional de Jazz de Mompox (Festijazz) llena cada año la Plaza de Santa Bárbara y las riberas del Magdalena con artistas de jazz, blues y música caribeña.",
      "Feria de maestros orfebres donde se exhibe en vivo el tejido de hilos de oro y plata que ha dado fama mundial a la joyería momposina.",
    ],
    sitiosInfo: [
      "Albarrada colonial frente al brazo del río Magdalena con casonas señoriales, portales de arcos y las plazas de La Concepción, San Francisco y Santa Bárbara.",
      "Destaca la Iglesia de Santa Bárbara (1613) con su famosa torre octogonal barroca rodeada por un balcón y molduras de leones y palmeras.",
      "Joya de arquitectura republicana blanqueada donde los artesanos locales abren sus talleres para mostrar el arte centenario de la filigrana.",
    ],
  },
  15: {
    extraHistoria:
      "Dato histórico y cultural clave: En la cosmovisión del pueblo Wayuu, el promontorio de Jepirachi en el Cabo de la Vela es el lugar sagrado a donde viajan los espíritus de los difuntos (yolujas) para descansar antes de partir hacia la Vía Láctea. Además, en 2010 el sistema normativo Wayuu aplicado por el Pütchipü'üi («palabrero») fue declarado Patrimonio Cultural Inmaterial de la Humanidad por la UNESCO.",
    eventosInfo: [
      "Reúne a los clanes de la Alta y Media Guajira con muestras de danza de la Yonna (chichamaya), toque de kasha (tambor), tejido de chinchorros y relatos de los palabreros.",
      "Regatas y exhibiciones internacionales de kitesurf y windsurf aprovechando los vientos alisios constantes en la bahía del Cabo.",
      "Celebración tradicional de los pescadores y comunidades costeras con procesiones marítimas en cayucos y música de acordeón.",
    ],
    sitiosInfo: [
      "El punto continental más septentrional de toda América del Sur, donde las dunas anaranjadas de Taroa caen directamente sobre el mar Caribe.",
      "Colina rocosa sagrada esculpida por el viento que ofrece una vista de 360° del desierto guajiro y la playa de Ojo de Agua.",
      "Ensenada tranquila de aguas poco profundas y vientos constantes considerada una de las mejores escuelas naturales de kitesurf de América.",
    ],
  },
  16: {
    extraHistoria:
      "Dato histórico y geológico clave: Las rocas sobre las que corre Caño Cristales pertenecen al Escudo Guayanés y tienen cerca de 1.200 millones de años de antigüedad, siendo las formaciones geológicas más antiguas de Colombia. Sobre esta cuarcita milenaria se forman marmitas de gigante (pozos circulares excavados por piedras que giran con la corriente) donde prospera la planta endémica Macarenia clavigera.",
    eventosInfo: [
      "Época del año en que el caudal y el sol permiten ver las plantas subacuáticas en tonos fucsia, rojo carmín, amarillo, verde esmeralda y azul cristalino.",
      "Jornadas de educación ambiental, fotografía de naturaleza y avistamiento de aves organizadas por los guías comunitarios de La Macarena.",
      "Muestras de música llanera, joropo macarenense, artesanías sostenibles y gastronomía del piedemonte amazónico-llanero.",
    ],
    sitiosInfo: [
      "Senderos ecoturísticos regulados por Parques Nacionales que recorren los brazos más coloridos del río, como el Tapete Rojo y Los Pianos.",
      "Piscinas naturales circulares talladas en la roca milenaria (como Pozo del Turista y Los Ochos) con aguas tan transparentes que dejan ver todo el lecho.",
      "Saltos escalonados como la Cascada de la Virgen y la Cascada de los Cuarzos, rodeados de vegetación rupícola y miradores de la serranía.",
    ],
  },
  17: {
    extraHistoria:
      "Dato histórico y científico clave: Durante el período Mioceno (hace 13 millones de años), la Tatacoa no era árida sino una exuberante selva tropical lluviosa similar al Amazonas actual (conocida por los científicos como la «Fauna de La Venta»). El levantamiento de la Cordillera Oriental bloqueó las nubes húmedas y transformó gradualmente la cuenca en el espectacular bosque seco erosionado que vemos hoy.",
    eventosInfo: [
      "El Star Party de la Tatacoa congrega astrónomos de toda América con charlas científicas, astrofotografía nocturna y observación de planetas y galaxias a simple vista.",
      "Encuentro folclórico en Villavieja y Neiva con bambucos, sanjuaneros, rajaleñas, comparsas y muestras artesanales del Magdalena alto.",
      "Recorridos guiados con el Museo Paleontológico de Villavieja para conocer restos fósiles de tortugas gigantes, perezosos megaterios y primates prehistóricos.",
    ],
    sitiosInfo: [
      "Laberinto de estoraques y cañones de arcilla color terracota intenso que alcanzan hasta 20 metros de altura, ideal para recorrer al amanecer o atardecer.",
      "Paisaje de aspecto lunar formado por sedimentos minerales grises y blancos, donde se encuentra el famoso Oasis y la piscina de agua mineral en medio del desierto.",
      "Centro científico astronómico ubicado a solo 3° al norte del ecuador terrestre, lo que permite observar constelaciones tanto del hemisferio norte como del hemisferio sur.",
    ],
  },
  18: {
    extraHistoria:
      "Dato histórico y cultural clave: Santiago de Cali fue precursora del grito de independencia vallecaucano el 3 de julio de 1810, diecisiete días antes que Santa Fe de Bogotá. Además, al estar atravesada por siete ríos que bajan del Parque Nacional Natural Farallones de Cali, la ciudad goza de una brisa fresca que entra todas las tardes desde el océano Pacífico.",
    eventosInfo: [
      "La Feria de Cali (del 25 al 30 de diciembre) inaugura su fiesta con el Salsódromo —un desfile de más de 1.500 bailarines profesionales—, el Encuentro de Melómanos y Coleccionistas y el Carnaval de Cali Viejo.",
      "Competencia internacional donde las mejores escuelas de baile del planeta compiten en las modalidades de cabaret, ensamble y estilo caleño de velocidad.",
      "En Cali también se celebra el Festival de Música del Pacífico Petronio Álvarez, el encuentro de cultura afrocolombiana, marimba de chonta y viche más grande de Latinoamérica.",
    ],
    sitiosInfo: [
      "Monumento de 26 metros de altura en el Cerro de los Cristales, inaugurado en 1953, desde donde se domina todo el valle geográfico del río Cauca.",
      "Barrio histórico de calles empedradas, capilla barroca de 1747, cuenteros al aire libre, cafés bohemios, talleres de grabado y mirador urbano.",
      "Considerado uno de los mejores parques zoológicos de América Latina por sus hábitats inmersivos dedicados a la fauna nativa de Colombia.",
    ],
  },
  19: {
    extraHistoria:
      "Dato histórico y de modernidad clave: Barranquilla es conocida como «La Puerta de Oro de Colombia» porque por su muelle de Puerto Colombia (que en 1893 fue el segundo muelle más largo del mundo) entraron al país el teléfono, el ferrocarril, la radio comercial, el cine, el fútbol y los miles de inmigrantes árabes, italianos, alemanes y españoles que forjaron su carácter cosmopolita.",
    eventosInfo: [
      "Cuatro días de fiesta declarados Obra Maestra del Patrimonio Oral e Inmaterial de la Humanidad: Batalla de Flores en la Vía 40, Gran Parada de Tradición, Festival de Orquestas y Entierro de Joselito.",
      "Muestra anual de danzas ribereñas del río Magdalena, cumbiambas, garabatos, congos y son de negro en plazas y parques de la ciudad.",
      "Uno de los festivales de jazz y latin jazz más prestigiosos de la cuenca del Caribe, celebrado en el Teatro Amira de la Rosa y espacios abiertos.",
    ],
    sitiosInfo: [
      "Atractivo histórico junto al Gran Malecón del Río y la Ventana al Mundo, donde hoy también se encuentra el Ecoparque Ciénaga de Mallorquín y Bocas de Ceniza.",
      "Primer urbanismo planificado de Colombia (1920), famoso por sus mansiones neoclásicas, republicanas y art déco declaradas Patrimonio Cultural de la Nación.",
      "Obra maestra de la ingeniería moderna sobre el río Magdalena con el tablero más ancho de América Latina, puerta de conexión entre el Caribe occidental y oriental.",
    ],
  },
  20: {
    extraHistoria:
      "Dato histórico y ambiental clave: En la década de 1920 Manizales sufrió tres grandes incendios que destruyeron su centro de bahareque, tras lo cual fue reconstruida con una colección única de arquitectura republicana en concreto y acero liderada por arquitectos europeos. Además, el municipio protege el Bosque Popular y el Parque Nacional Natural Los Nevados, reserva hídrica del Eje Cafetero.",
    eventosInfo: [
      "Inspirada en la Feria de Abril de Sevilla y declarada Patrimonio Cultural de la Nación, incluye el Reinado Internacional del Café, desfile de carretas del Rocío, trovas y deportes extremos de montaña.",
      "El Festival Internacional de Teatro de Manizales, fundado en 1968, es el evento de artes escénicas más antiguo de Suramérica.",
      "Homenaje a la música andina colombiana y a los compositores caldenses con conciertos de gala en el Teatro Los Fundadores.",
    ],
    sitiosInfo: [
      "Cumbre volcánica glaciar a 5.321 m s. n. m. rodeada de frailejones gigantes, aguas termales sulfurosas y paisajes de alta montaña andina.",
      "Sistema de transporte por cable que conecta el centro histórico con municipios vecinos y la antigua estación patrimonial de madera de principios del siglo XX.",
      "La Catedral Basílica de Nuestra Señora del Rosario (113 metros de altura) cuenta con el Corredor Polaco, un mirador en su aguja central con vista a cinco departamentos.",
    ],
  },
  21: {
    extraHistoria:
      "Dato histórico y comunero clave: El departamento de Santander fue cuna de la Revolución de los Comuneros de 1781 —liderada por Manuela Beltrán y José Antonio Galán en el cercano Socorro y Barichara—, primer gran levantamiento popular contra los impuestos coloniales en la Nueva Granada. Bucaramanga es hoy reconocida como «La Ciudad de los Parques» por sus más de 200 zonas verdes urbanas.",
    eventosInfo: [
      "La Feria Bonita de Bucaramanga celebra en septiembre la cultura santandereana con el Carnaval del Oriente Colombiano, conciertos, festival gastronómico y desfile de carrozas.",
      "Certamen musical que reúne en Bucaramanga a los mejores intérpretes de tiple, requinto, torbellino, guabina y bambuco santandereano.",
      "Competencias internacionales de vuelo libre en parapente sobre las corrientes térmicas del Cañón del Chicamocha y la Mesa de Ruitoque.",
    ],
    sitiosInfo: [
      "Uno de los cañones más profundos del mundo (2.000 metros de profundidad), atravesado por un teleférico panorámico de 6,3 km y el Monumento a la Santandereanidad.",
      "Pueblo vecino declarado Monumento Nacional (a corta distancia de Bucaramanga), famoso por sus calles de piedra amarilla tallada a mano y arquitectura en tapia pisada.",
      "Red de parques emblemáticos como el Parque del Agua, el Parque San Pío (con la escultura de Fernando Botero) y el Parque García Rovira.",
    ],
  },
  22: {
    extraHistoria:
      "Dato histórico y artesanal clave: El Valle de Atriz donde se asienta Pasto es un corredor cultural que conecta el mundo andino ecuatorial con el piedemonte amazónico del Putumayo. Además del Barniz de Pasto (mopa-mopa), Nariño es célebre por el tallado en madera y el tejido en paja toquilla, declarados patrimonios culturales inmateriales.",
    eventosInfo: [
      "El Carnaval de Negros y Blancos (del 2 al 7 de enero, Patrimonio UNESCO) deslumbra con el Canto a la Tierra, el Desfile de la Familia Castañeda, el Día de Negros (juego de caricia) y el Desfile Magno de carrozas gigantes el 6 de enero.",
      "Encuentro de agrupaciones de sonsureño, música campesina andina, quenas, zampoñas y danzas del sur de Colombia.",
      "Tradición espiritual y arquitectónica que convoca miles de viajeros en el cañón del río Guáitara para admirar la basílica iluminada en la noche.",
    ],
    sitiosInfo: [
      "Basílica neogótica de piedra gris y blanca edificada a 100 metros de altura sobre el abismo del río Guáitara, considerada una de las iglesias más bellas del mundo.",
      "Humedal Ramsar de origen glacial a 2.780 m s. n. m., rodeado de casas de madera estilo suizo en la vereda El Puerto y el santuario de flora Isla de La Corota.",
      "Imponente estratovolcán activo de 4.276 m s. n. m. rodeado por un santuario de flora y fauna de páramo con más de 16 kilómetros de senderos ecológicos.",
    ],
  },
  23: {
    extraHistoria:
      "Dato histórico y musical clave: En 1576 Valledupar protagonizó la leyenda del Milagro de Santo Ecce Homo, patrono de la ciudad. Tres siglos después, la provincia de Padilla y el Valle de Upar dieron vida a los cantos de vaquería y a los juglares de acordeón que inspiraron la obra «Cien años de soledad» de Gabriel García Márquez, quien afirmó que dicha novela no era más que un vallenato de 350 páginas.",
    eventosInfo: [
      "El Festival de la Leyenda Vallenata corona cada abril al Rey Vallenato Profesional en los cuatro aires tradicionales (paseo, merengue, son y puya), además del concurso de canción inédita y desfile de Piloneras.",
      "Festejo tradicional que da inicio a la temporada cultural del Cesar con comparsas, tamboras y parrandas vallenatas bajo los árboles de mango y cañaguate.",
      "Encuentro folclórico que preserva la danza de El Pilón, las décimas costumbristas y la tradición oral de los pueblos de la Sierra Nevada.",
    ],
    sitiosInfo: [
      "Histórica plaza colonial donde nació el Festival Vallenato en 1968, rodeada por la Iglesia de la Inmaculada Concepción y monumentos a los juglares.",
      "Balneario natural de aguas frías y cristalinas que descienden del glaciar de la Sierra Nevada, presidido por la escultura dorada de la Sirena de Hurtado.",
      "Complejo cultural y coliseo Cacique Upar con capacidad para más de 25.000 espectadores, sede oficial de las finales del Festival de la Leyenda Vallenata.",
    ],
  },
  24: {
    extraHistoria:
      "Dato histórico y cívico clave: Pereira se distingue en la historia de Colombia por sus «convites cívicos»: grandes jornadas de trabajo voluntario en las que miles de ciudadanos construyeron con sus propias manos el Aeropuerto Internacional Matecaña (1945), la Villa Olímpica y el Hospital San Jorge, forjando el espíritu solidario de la capital risaraldense.",
    eventosInfo: [
      "Las Fiestas de la Cosecha celebran cada agosto el aniversario de fundación de Pereira con el desfile de chivas, conciertos gratuitos, festival gastronómico y exposiciones de orquídeas y café.",
      "Semana cultural y artística con teatro al aire libre, exposiciones en el Museo de Arte de Pereira y recorridos por los corredores ambientales.",
      "Feria especializada que reúne productores, tostadores y exportadores de café de Risaralda, Caldas y Quindío con degustaciones abiertas al público.",
    ],
    sitiosInfo: [
      "Complejo de piscinas termales naturales rodeadas por una cascada de 95 metros de altura que brota entre el bosque de niebla andino.",
      "El bioparque más grande de su tipo en América Latina (45 hectáreas), dividido en biorregiones como Bosques Andinos y Sabana Africana dedicadas a la conservación.",
      "Icono arquitectónico de ingeniería atirantada sobre el río Otún, cercano a la Plaza de Bolívar donde se erige el famoso Bolívar Desnudo de Rodrigo Arenas Betancourt.",
    ],
  },
  25: {
    extraHistoria:
      "Dato histórico y de sostenibilidad clave: Puerto Nariño fue el primer municipio de Colombia certificado como Destino Turístico Sostenible al 100 % gracias a su modelo de «Basura Cero», recolección de aguas lluvias, ausencia total de vehículos automotores y cogestión ambiental con el Resguardo Indígena Ticuna-Cocama-Yagua (TICOYA).",
    eventosInfo: [
      "Encuentro intercultural de las comunidades ribereñas del Amazonas y el río Loretoyacu con muestras de canotaje tradicional, arco y flecha, danzas y gastronomía amazónica.",
      "Ritual ancestral del pueblo Tikuna que celebra el paso a la vida adulta y la armonía con la selva mediante cantos, máscaras de yanchama y danzas colectivas.",
      "Época ideal para navegar en canoa silenciosa por el sistema de lagos de Tarapoto y observar a corta distancia delfines rosados y grises.",
    ],
    sitiosInfo: [
      "Primer humedal de la Amazonía colombiana designado Sitio Ramsar de importancia internacional, refugio de delfines de río, caimanes, nutrias gigantes y pirarucús.",
      "Aldeas indígenas como San Martín de Amacayacu y Macedonia, famosas por su artesanía tallada en madera de palo de sangre y tejidos en fibra natural de chambira.",
      "Torre mirador de más de 20 metros de altura en el casco urbano peatonal desde donde se contempla la inmensidad del dosel amazónico y la desembocadura del río Loretoyacu.",
    ],
  },
};

const EN_EXTRA_DETAILS: Record<number, DestinationExtraDetail> = {
  1: {
    extraHistoria:
      "Key historical & architectural highlight: Cartagena's defensive system spans 11 km of bastioned stone walls, the San Felipe de Barajas Castle (the largest Spanish military fortress built in the Americas, expanded by engineer Antonio de Arévalo in 1762), and the island forts of Bocachica. In 1741, the city famously repelled the British fleet of Admiral Edward Vernon under the command of Admiral Blas de Lezo.",
    eventosInfo: [
      "Founded in 1960, the Cartagena International Film Festival (FICCI) is the oldest film festival in Latin America, featuring open-air screenings in historic colonial plazas and theaters.",
      "Held every January, Hay Festival Cartagena gathers Nobel laureates, authors, journalists, and musicians from around the globe for talks and concerts in the Walled City.",
      "The November 11 Independence Festivities commemorate Cartagena's 1811 declaration of absolute independence from Spain with parades, floats, cumbia, and champeta.",
    ],
    sitiosInfo: [
      "17th-century hilltop military fortress featuring an intricate network of underground tunnels, cannon batteries, and panoramic views over Cartagena Bay.",
      "UNESCO World Heritage colonial district enclosed by 11 km of stone ramparts, cobblestone plazas, churches, and flower-draped balconies.",
      "Coral archipelago of 28 islands inside the Rosario and San Bernardo Corals National Natural Park, famous for turquoise waters and snorkeling.",
    ],
  },
  2: {
    extraHistoria:
      "Key historical & urban highlight: Before the Spanish foundation, the Bacatá plateau was the political heart of the Muisca Zipa and birthplace of the El Dorado legend. In the 19th and 20th centuries, Bogotá earned the nickname 'The Athens of South America' for its universities, scientific academies, public libraries such as Luis Ángel Arango, and the historic Teatro Colón (1892).",
    eventosInfo: [
      "Hosted at Simón Bolívar Metropolitan Park since 1995, Rock al Parque is the largest free open-air rock festival in the Spanish-speaking world.",
      "The Bogotá International Book Fair (FILBo) at Corferias is one of Latin America's premier literary and cultural gatherings, welcoming over 500,000 visitors each April.",
      "The Ibero-American Theater Festival turns Bogotá's theaters, parks, and streets into one of the world's largest performing arts stages.",
    ],
    sitiosInfo: [
      "Safeguards over 55,000 pre-Columbian gold artifacts—including the famous Muisca Golden Raft—making it the largest pre-Hispanic gold collection on Earth.",
      "Andean sanctuary and viewpoint at 3,152 meters above sea level, accessible by cable car, funicular, or hiking trail with sweeping views of the capital.",
      "Bogotá's historic heart featuring colonial mansions, Plaza de Bolívar, Chorro de Quevedo, the Botero Museum, and vibrant street art.",
    ],
  },
};

export function getDestinationExtraDetail(destId: number, lang: string): DestinationExtraDetail | undefined {
  if (lang === "ES") {
    return ES_EXTRA_DETAILS[destId];
  }
  if (lang === "EN" && EN_EXTRA_DETAILS[destId]) {
    return EN_EXTRA_DETAILS[destId];
  }
  return ES_EXTRA_DETAILS[destId];
}
