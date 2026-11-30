import {
  DE_DESTINATIONS,
  DE_NAV_ITEMS_MAP,
  FR_DESTINATIONS,
  FR_NAV_ITEMS_MAP,
  PT_DESTINATIONS,
  PT_NAV_ITEMS_MAP,
  type NavMapType,
} from "./i18nEuropean";
import {
  JA_DESTINATIONS,
  JA_NAV_ITEMS_MAP,
  KO_DESTINATIONS,
  KO_NAV_ITEMS_MAP,
  ZH_DESTINATIONS,
  ZH_NAV_ITEMS_MAP,
} from "./i18nAsian";

export type LocalizedDestinationContent = {
  region: string;
  tagline: string;
  description: string;
  weather: string;
  historia: string;
  cultura: string;
  eventos: { nombre: string; fecha: string }[];
  sitios: { nombre: string }[];
  restaurantes: { tipo: string }[];
};

export const EN_NAV_ITEMS_MAP: NavMapType = {
  Destinos: {
    title: "Colombian Destinations",
    desc: "Explore incredible destinations across the Caribbean, Andes, Pacific, Orinoquía, and Amazonia.",
    items: [
      { label: "Cartagena de Indias", destId: 1 },
      { label: "Bogotá D.C.", destId: 2 },
      { label: "Medellín", destId: 3 },
      { label: "Santa Marta", destId: 4 },
      { label: "San Andrés Island", destId: 8 },
      { label: "Guatapé", destId: 10 },
      { label: "Salento (Coffee Axis)", destId: 11 },
      { label: "Popayán", destId: 12 },
      { label: "Caño Cristales", destId: 16 },
      { label: "Cabo de la Vela", destId: 15 },
      { label: "Cali", destId: 18 },
      { label: "Barranquilla", destId: 19 },
      { label: "Leticia (Amazon)", destId: 7 },
      { label: "San Agustín", destId: 13 },
      { label: "Mompox", destId: 14 },
      { label: "View all →", destId: undefined },
    ],
  },
  Experiencias: {
    title: "Unique Experiences",
    desc: "Experience Colombia in an authentic way.",
    items: [
      { label: "Hiking & nature", destId: 16, defaultTab: "sitios" },
      { label: "Local gastronomy", destId: 12, defaultTab: "restaurantes" },
      { label: "Coffee farm tours", destId: 11, defaultTab: "cultura" },
      { label: "Birdwatching", destId: 6, defaultTab: "sitios" },
      { label: "Surfing & beaches", destId: 4, defaultTab: "sitios" },
      { label: "Indigenous cultural tourism", destId: 15, defaultTab: "cultura" },
      { label: "Scuba diving & snorkeling", destId: 8, defaultTab: "sitios" },
      { label: "Urban cycling", destId: 2, defaultTab: "cultura" },
    ],
  },
  Cultura: {
    title: "Colombian Culture",
    desc: "Discover Colombia's rich cultural heritage.",
    items: [
      { label: "Festivals & carnivals", destId: 19, defaultTab: "eventos" },
      { label: "Vallenato music", destId: 23, defaultTab: "cultura" },
      { label: "Art & museums", destId: 2, defaultTab: "sitios" },
      { label: "Traditional gastronomy", destId: 12, defaultTab: "restaurantes" },
      { label: "Handicrafts & weaving", destId: 22, defaultTab: "cultura" },
      { label: "Colonial architecture", destId: 9, defaultTab: "historia" },
      { label: "Traditional dances", destId: 18, defaultTab: "cultura" },
      { label: "Colombian literature", destId: 14, defaultTab: "cultura" },
    ],
  },
  Blog: {
    title: "Travel Blog",
    desc: "Helpful travel recommendations and practical tips for Colombia.",
    items: [
      { label: "Safety tips", blogAction: "safety" },
      { label: "Best times to visit", blogAction: "seasons" },
    ],
  },
  Contacto: {
    title: "Contact Us",
    desc: "We are here to help you plan the trip of a lifetime.",
    items: [
      { label: "Email", contactAction: "email" },
      { label: "WhatsApp", contactAction: "whatsapp" },
      { label: "Frequently asked questions", contactAction: "faq" },
    ],
  },
};

export const EN_DESTINATIONS: Record<number, LocalizedDestinationContent> = {
  1: {
    region: "Caribbean Coast",
    tagline: "The Walled City",
    description: "Colonial jewel of the Colombian Caribbean, featuring centuries-old walls, crystal-clear beaches, and a vibrant nightlife.",
    weather: "28°C · Sunny",
    historia: "Founded in 1533 by Pedro de Heredia, Cartagena de Indias was the main port of the Spanish Empire in the Americas. Its imposing walls, built over four centuries, made it one of the most impregnable strongholds of the New World.\n\nIn 1984, UNESCO declared its historic center a World Heritage Site, recognizing the exceptional preservation of its colonial architecture. During the colonial era, Cartagena was a key gateway of trade between South America and Spain.\n\nIn 1811, Cartagena proclaimed its independence from Spain, becoming one of the first Spanish-American cities to do so—a milestone celebrated every November 11. Today it welcomes over two million visitors each year as Colombia's top tourist destination.",
    cultura: "Cartagena's culture is a vibrant fusion of Spanish, African, and Indigenous heritage reflected in every corner of the city. Music is the soul of Cartagena: vallenato, cumbia, and champeta fill its streets by day, while Afro-Colombian rhythms from San Basilio de Palenque—the first free town in the Americas, proclaimed a UNESCO Intangible Heritage—resonate through its festivals.\n\nIts cuisine is equally rich: coconut rice, Cartagena-style ceviche, fried fish, corn bollos, and cocadas are iconic coastal dishes. Colorful fruit sellers (palenqueras) and flower-draped colonial balconies define the charm of the Old Town.\n\nEvery January, the Hay Festival Cartagena brings together writers, thinkers, and artists from around the world, cementing the city as the cultural capital of the Colombian Caribbean.",
    eventos: [
      { nombre: "Cartagena International Film Festival", fecha: "March 2025" },
      { nombre: "Hay Festival Cartagena", fecha: "January 2025" },
      { nombre: "Independence Festivities (Nov 11)", fecha: "November 2025" },
    ],
    sitios: [
      { nombre: "San Felipe de Barajas Castle" },
      { nombre: "Walled Old Town" },
      { nombre: "Rosario Islands" },
    ],
    restaurantes: [
      { tipo: "Caribbean cuisine · Live Jazz" },
      { tipo: "Fresh seafood" },
      { tipo: "Colombian fusion" },
    ],
  },
  2: {
    region: "Bogotá Savanna · Andes",
    tagline: "The Cultural Capital",
    description: "Cultural and gastronomic capital of Colombia. World-class museums, bohemian neighborhoods, and an unmatched arts scene.",
    weather: "14°C · Cloudy",
    historia: "Founded on August 6, 1538 by Gonzalo Jiménez de Quesada, Santa Fe de Bogotá was established on the Andean high plateau over the ancestral lands of the Muisca people at 2,600 meters above sea level. Throughout the colonial period it served as the capital of the Viceroyalty of New Granada.\n\nOn July 20, 1810, the Cry of Independence echoed through its streets, sparking the liberation movement that culminated in 1819.\n\nToday Bogotá is a vibrant metropolis of over 8 million people, home to world-renowned museums such as the Gold Museum, the Botero Museum, and the National Museum.",
    cultura: "Bogotá is globally recognized by UNESCO as a Creative City of Music and a gastronomic powerhouse with over 17,000 restaurants. Its neighborhoods offer distinct cultural worlds: La Candelaria preserves colonial memory and vibrant street art; Usaquén charms visitors with its Sunday flea market; and Chapinero and Parque de la 93 lead contemporary dining and design.\n\nBogotá hosts South America's premier jazz festival, the Ibero-American Theater Festival, and Rock al Parque. Its Gold Museum safeguards the largest collection of pre-Columbian goldwork in the world, with over 55,000 gold artifacts.\n\nIts Sunday Ciclovía network, opening over 120 km of car-free streets to cyclists and pedestrians, is a global model for sustainable urban life.",
    eventos: [
      { nombre: "Rock al Parque Music Festival", fecha: "July 2025" },
      { nombre: "International Book Fair (FILBo)", fecha: "April 2025" },
      { nombre: "Ibero-American Theater Festival", fecha: "March 2026" },
    ],
    sitios: [
      { nombre: "Gold Museum (Banco de la República)" },
      { nombre: "Mount Monserrate" },
      { nombre: "La Candelaria Historic Quarter" },
    ],
    restaurantes: [
      { tipo: "Colombian fine dining" },
      { tipo: "Biodiverse tasting cuisine" },
      { tipo: "Festive Colombian steakhouse" },
    ],
  },
  3: {
    region: "Aburrá Valley · Antioquia",
    tagline: "The City of Eternal Spring",
    description: "A global benchmark of urban transformation. Innovation, flowers, Metrocable, and warm Paisa hospitality.",
    weather: "22°C · Partly cloudy",
    historia: "Officially founded in 1616 in the Aburrá Valley, Medellín became Colombia's industrial engine in the 19th and 20th centuries thanks to its thriving textile and coffee trade.\n\nStarting in the 2000s, the city undertook an unprecedented urban and social transformation: the Metrocable connected hillside neighborhoods with the valley floor, library-parks and public escalators revitalized communities, and investment in education and culture reshaped urban life.\n\nIn 2013, the Urban Land Institute named Medellín the Most Innovative City in the World.",
    cultura: "Paisa culture is the heart of Medellín: genuine hospitality, regional pride, entrepreneurial spirit, and an identity forged among green mountains. The Flower Fair (Feria de las Flores), held every August, features the iconic Silleteros Parade, where farming families from Santa Elena carry monumental floral arrangements on their backs.\n\nThe Museum of Antioquia houses the largest collection of works by Fernando Botero, alongside Plaza Botero's 23 monumental bronze sculptures. Comuna 13's outdoor escalators, murals, and hip-hop tours are a worldwide symbol of resilience through art.",
    eventos: [
      { nombre: "Medellín Flower Fair", fecha: "August 2025" },
      { nombre: "Colombiamoda Fashion Week", fecha: "July 2025" },
      { nombre: "International Poetry Festival", fecha: "July 2025" },
    ],
    sitios: [
      { nombre: "Parque Explora Science Center" },
      { nombre: "Metrocable & Comuna 13" },
      { nombre: "El Poblado & Parque Lleras" },
    ],
    restaurantes: [
      { tipo: "Colombian molecular gastronomy" },
      { tipo: "Traditional Paisa cuisine" },
      { tipo: "Specialty Colombian coffee" },
    ],
  },
  4: {
    region: "Magdalena · Caribbean",
    tagline: "The Oldest City in Colombia",
    description: "The first Spanish-founded city in South America. Gateway to Tayrona National Park and the snow-capped Sierra Nevada by the Caribbean Sea.",
    weather: "30°C · Sunny",
    historia: "Founded on July 29, 1525 by Rodrigo de Bastidas, Santa Marta is the oldest surviving Spanish city on the South American mainland. Its scenic bay served as the starting point for expeditions into the interior.\n\nOn December 17, 1830, Liberator Simón Bolívar spent his final days at the Quinta de San Pedro Alejandrino estate, preserved today as a historical sanctuary.\n\nToday Santa Marta is the gateway to the Sierra Nevada de Santa Marta—the world's highest coastal mountain range—and Tayrona National Natural Park.",
    cultura: "Santa Marta's cultural identity is deeply shaped by four Indigenous peoples of the Sierra Nevada: the Kogui, Arhuaco, Wiwa, and Kankuamo, who regard the mountain range as the Heart of the World.\n\nThe Lost City (Teyuna), built by the Tayrona civilization between the 8th and 14th centuries, is one of South America's most breathtaking archaeological wonders.\n\nLocal gastronomy blends Caribbean seafood, cayeye (mashed green banana with coastal cheese), coconut rice, and tropical fruits.",
    eventos: [
      { nombre: "Sea Festival (Fiestas del Mar)", fecha: "July 2025" },
      { nombre: "Caribbean Sea Carnival", fecha: "February 2025" },
      { nombre: "Caribbean Vallenato Festival", fecha: "October 2025" },
    ],
    sitios: [
      { nombre: "Tayrona National Natural Park" },
      { nombre: "The Lost City (Teyuna)" },
      { nombre: "Quinta de San Pedro Alejandrino" },
    ],
    restaurantes: [
      { tipo: "Fresh Caribbean seafood" },
      { tipo: "Mediterranean-Caribbean fusion" },
    ],
  },
  5: {
    region: "Orinoquía · Eastern Plains",
    tagline: "Heart of the Llanos",
    description: "Cradle of Llanero cowboy culture, joropo harp music, and endless savannas teeming with wildlife.",
    weather: "32°C · Warm",
    historia: "Founded in 1780 on the banks of the Arauca River, Arauca played a decisive role in the 1819 Liberation Campaign when Simón Bolívar's troops marched across the flooded Eastern Plains toward Boyacá.\n\nToday Arauca stands out for its vast flooded savannas, gallery forests, and morichal palm wetlands rich in capybaras, caimans, and hundreds of bird species.",
    cultura: "Llanero culture revolves around horseback work, cattle ranches (hatos), and joropo music played with harp, cuatro, and maracas. Traditional cuisine features slow-roasted mamona (Llanero-style beef), hallacas, and river fish shared along the Arauca River boardwalk.",
    eventos: [
      { nombre: "International Joropo Festival", fecha: "January 2025" },
      { nombre: "Border Brotherhood Festivities", fecha: "July 2025" },
      { nombre: "Expo Arauca Livestock Fair", fecha: "November 2025" },
    ],
    sitios: [
      { nombre: "Arauca River Boardwalk" },
      { nombre: "Los Sueños Park" },
      { nombre: "Llanos Creeks & Morichal Wetlands" },
    ],
    restaurantes: [
      { tipo: "Traditional Llanero cuisine" },
      { tipo: "Llanero grill & meats" },
    ],
  },
  6: {
    region: "Pacific Region",
    tagline: "The Green Lung of Colombia",
    description: "One of the most biodiverse regions on Earth, where pristine rainforests meet Pacific beaches, humpback whales, and Afro-Colombian heritage.",
    weather: "28°C · Tropical rain",
    historia: "Founded in 1654 along the Atrato River, Quibdó is the capital of Chocó—the only Colombian department with coastlines on both the Pacific Ocean and the Caribbean Sea.\n\nRecognized by Alexander von Humboldt for its extraordinary natural wealth, Chocó hosts one of the highest rainfall levels and plant diversities on the planet.",
    cultura: "Chocó's Afro-Colombian and Indigenous Emberá-Wounaan heritage shines through chirimía brass-and-drum music and the Festival of San Pacho in Quibdó, inscribed on UNESCO's Intangible Cultural Heritage list.\n\nBetween July and November, humpback whales migrate to Nuquí and Bahía Solano to give birth in warm Pacific waters.",
    eventos: [
      { nombre: "San Pacho Festival (UNESCO)", fecha: "September–October 2025" },
      { nombre: "Humpback Whale Watching Season", fecha: "July–November 2025" },
      { nombre: "Afro-Colombian Heritage Week", fecha: "May 2025" },
    ],
    sitios: [
      { nombre: "Bahía Solano & El Valle Beach" },
      { nombre: "Los Katíos National Natural Park" },
      { nombre: "Nuquí & Coquí Mangrove Coast" },
    ],
    restaurantes: [
      { tipo: "Afro-Colombian Pacific cuisine" },
      { tipo: "Pacific seafood specialties" },
    ],
  },
  7: {
    region: "Amazonia",
    tagline: "Gateway to the Amazon Paradise",
    description: "Colombia's southernmost city in the heart of the Amazon River. Triple border with Brazil and Peru, pink river dolphins, and endless rainforest.",
    weather: "30°C · Tropical",
    historia: "Founded in 1867 on the banks of the Amazon River, Leticia is the capital of the Amazonas department. Accessible only by air or river, it has preserved its rainforest ecosystems remarkably well.\n\nIt forms an open three-nation frontier with Tabatinga (Brazil) and Santa Rosa (Peru) along the world's largest river.",
    cultura: "The Colombian Amazon is home to Indigenous nations including the Tikuna,Uitoto, Yagua, and Cocama, who safeguard ancestral knowledge of medicinal plants, natural dyes, and rainforest cosmology.\n\nLocal cuisine features pirarucú (giant Amazon river fish), cassava flatbread (casabe), and antioxidant-rich Amazonian fruits like copoazú, arazá, and camu camu.",
    eventos: [
      { nombre: "Amazonian Brotherhood Festival", fecha: "July 2025" },
      { nombre: "Leticia International Fair", fecha: "December 2025" },
      { nombre: "Tikuna Indigenous Cultural Week", fecha: "October 2025" },
    ],
    sitios: [
      { nombre: "Amacayacu National Natural Park" },
      { nombre: "Yahuarcaca Lakes" },
      { nombre: "Monkey Island (Isla de los Micos)" },
    ],
    restaurantes: [
      { tipo: "Traditional Amazonian cuisine" },
      { tipo: "Contemporary Amazonian fusion" },
    ],
  },
  8: {
    region: "Insular Caribbean",
    tagline: "The Sea of Seven Colors",
    description: "Coral island surrounded by emerald and turquoise Caribbean waters. UNESCO Seaflower Biosphere Reserve, world-class diving, and Raizal culture.",
    weather: "29°C · Sunny",
    historia: "Settled in the 17th century by English Puritans and African freedmen, the Archipelago of San Andrés, Providencia, and Santa Catalina blends Anglo-Caribbean and Colombian heritage.\n\nIn 2000, UNESCO declared the Seaflower Archipelago a World Biosphere Reserve, protecting the third-largest barrier reef system on Earth.",
    cultura: "The Raizal people speak San Andrés Creole alongside Spanish and English, and their musical heritage blends calypso, reggae, mento, and soca.\n\nIts signature dish is Rondón—a slow-cooked coconut milk stew with fish, conch, yams, and plantains—enjoyed after snorkeling at Johnny Cay and the Natural Aquarium.",
    eventos: [
      { nombre: "Sea & Coral Festival", fecha: "June 2025" },
      { nombre: "Green Moon Festival", fecha: "July 2025" },
      { nombre: "International Sailing Regatta", fecha: "August 2025" },
    ],
    sitios: [
      { nombre: "Johnny Cay & Natural Aquarium" },
      { nombre: "Morgan's Cave" },
      { nombre: "Providencia Island" },
    ],
    restaurantes: [
      { tipo: "Seafood & Caribbean Rondón" },
      { tipo: "Raizal cuisine & tropical cocktails" },
    ],
  },
  9: {
    region: "Boyacá · Andes",
    tagline: "The Colonial Jewel of Boyacá",
    description: "One of Colombia's most beautiful heritage towns, boasting the largest cobblestone plaza in the country, fossils, vineyards, and semi-arid hills.",
    weather: "17°C · Sunny",
    historia: "Founded on June 12, 1572 by Hernán Suárez de Villalobos, Villa de Leyva was declared a National Monument in 1954 thanks to its remarkably preserved 16th-century colonial architecture.\n\nIts 14,000-square-meter Plaza Mayor is one of the largest cobblestone squares in the Americas.",
    cultura: "Whitewashed colonial houses, stone convents, paleontological museums housing 130-million-year-old marine fossils, and the sacred Muisca lagoon of Iguaque make Villa de Leyva a cultural and natural treasure.",
    eventos: [
      { nombre: "Villa de Leyva Astronomy Festival", fecha: "May 2025" },
      { nombre: "International Kite Festival", fecha: "August 2025" },
      { nombre: "Weekend Antiques & Crafts Market", fecha: "Every weekend" },
    ],
    sitios: [
      { nombre: "Plaza Mayor (14,000 m²)" },
      { nombre: "Iguaque Flora & Fauna Sanctuary" },
      { nombre: "El Fósil Paleontological Museum" },
    ],
    restaurantes: [
      { tipo: "Contemporary Boyacá cuisine" },
      { tipo: "Colonial heritage gastronomy" },
    ],
  },
  10: {
    region: "Antioquia",
    tagline: "The Town of Colorful Zócalos",
    description: "Vibrant lakeside town on Colombia's largest reservoir, watched over by the monumental Piedra del Peñol monolith.",
    weather: "20°C · Mild",
    historia: "Founded in 1811 in eastern Antioquia, Guatapé was transformed in the 1970s by the construction of the Peñol-Guatapé reservoir, creating a labyrinth of green islands and turquoise water.",
    cultura: "Every house in Guatapé is adorned with colorful bas-relief panels called zócalos that tell stories of local families and traditions. Climbing the 740 steps up the 200-meter Piedra del Peñol rewards visitors with one of South America's most iconic panoramic views.",
    eventos: [
      { nombre: "Zócalos & Culture Festival", fecha: "August 2025" },
      { nombre: "Water & Reservoir Festival", fecha: "June 2025" },
      { nombre: "Peñol-Guatapé Triathlon", fecha: "October 2025" },
    ],
    sitios: [
      { nombre: "La Piedra del Peñol (740 steps)" },
      { nombre: "Guatapé Waterfront Boardwalk" },
      { nombre: "Zócalos Street & Historic Center" },
    ],
    restaurantes: [
      { tipo: "Fresh trout & Antioquian cuisine" },
      { tipo: "Lakeside grill & dining" },
    ],
  },
  11: {
    region: "Quindío · Coffee Triangle",
    tagline: "Heart of the Coffee Cultural Landscape",
    description: "Colorful Andean town in the Coffee Axis. Tower-high Cocora Valley wax palms, traditional coffee farms, and UNESCO heritage.",
    weather: "19°C · Cool",
    historia: "Founded in 1842 during the Antioquian Colonization, Salento is the oldest municipality in Quindío. In 2011, UNESCO inscribed Colombia's Coffee Cultural Landscape on the World Heritage List.\n\nNearby Cocora Valley protects the Quindío wax palm (Ceroxylon quindiuense), Colombia's national tree and the tallest palm species in the world, reaching up to 60 meters.",
    cultura: "Life in Salento revolves around specialty coffee farms where visitors experience the journey from seed to cup, colorful bahareque architecture along Calle Real, and fresh mountain trout.",
    eventos: [
      { nombre: "Trova & Bandola Music Festival", fecha: "July 2025" },
      { nombre: "National Coffee Fair", fecha: "May 2025" },
      { nombre: "Cocora Valley Kite Festival", fecha: "August 2025" },
    ],
    sitios: [
      { nombre: "Cocora Valley (Wax Palms)" },
      { nombre: "La Esperanza Coffee Farm" },
      { nombre: "Calle Real of Salento" },
    ],
    restaurantes: [
      { tipo: "Quindío trout & Paisa dishes" },
      { tipo: "Specialty coffee & pastries" },
    ],
  },
  12: {
    region: "Cauca",
    tagline: "The White City",
    description: "Colombia's White City, renowned for its chalk-white colonial streets, UNESCO Holy Week processions, and Creative City of Gastronomy status.",
    weather: "17°C · Mild",
    historia: "Founded on January 13, 1537 by Sebastián de Belalcázar, Popayán was a major political and cultural center of New Granada. In 2005, it became the first city in Latin America designated by UNESCO as a Creative City of Gastronomy.",
    cultura: "Popayán's Holy Week processions, celebrated continuously since 1558, are recognized by UNESCO as Intangible Cultural Heritage of Humanity. Its traditional Caucan cuisine features pipián empanadas, champús, and carantanta.",
    eventos: [
      { nombre: "Popayán Holy Week Processions (UNESCO)", fecha: "April 2025" },
      { nombre: "National Gastronomic Congress", fecha: "September 2025" },
      { nombre: "Religious Music Festival", fecha: "April 2025" },
    ],
    sitios: [
      { nombre: "Cathedral Basilica of Our Lady of the Assumption" },
      { nombre: "Humilladero Bridge" },
      { nombre: "Clock Tower & White Historic Center" },
    ],
    restaurantes: [
      { tipo: "Caucan fine dining" },
      { tipo: "Traditional Caucan gastronomy" },
    ],
  },
  13: {
    region: "Huila",
    tagline: "The Mystery of the Stone Gods",
    description: "South America's largest pre-Columbian megalithic complex, featuring over 500 sacred stone statues carved in the Andean massif.",
    weather: "16°C · Cool",
    historia: "Declared a UNESCO World Heritage Site in 1995, the San Agustín Archaeological Park preserves over 500 volcanic-stone sculptures and funerary temples carved between the 1st and 8th centuries AD.",
    cultura: "Located in the Colombian Massif where the Magdalena, Cauca, Patía, and Caquetá rivers are born, San Agustín combines enigmatic archaeological terraces, the carved riverbed of Fuente de Lavapatas, and world-awarded specialty coffee.",
    eventos: [
      { nombre: "World Music Festival", fecha: "June 2025" },
      { nombre: "Rainbow & Forgiveness Carnival", fecha: "February 2025" },
      { nombre: "San Agustín Coffee & Culture Fair", fecha: "September 2025" },
    ],
    sitios: [
      { nombre: "Archaeological Park (Mesitas A, B, C & D)" },
      { nombre: "Fuente de Lavapatas Carved Creek" },
      { nombre: "Bordones Waterfall" },
    ],
    restaurantes: [
      { tipo: "Traditional Huila cuisine" },
      { tipo: "Local gastronomy & specialty coffee" },
    ],
  },
  14: {
    region: "Bolívar · Magdalena River",
    tagline: "The City Time Forgot",
    description: "16th-century colonial river port on an island in the Magdalena River. UNESCO World Heritage site famous for gold filigree jewelry.",
    weather: "33°C · Warm",
    historia: "Founded in 1537 by Alonso de Heredia on an island in the Magdalena River, Santa Cruz de Mompox was declared a UNESCO World Heritage Site in 1995 for preserving its colonial riverfront architecture virtually untouched.",
    cultura: "Mompox is celebrated for its centuries-old gold and silver filigree craftsmanship, its candlelit Holy Week processions, and the magical realism atmosphere along Calle de la Albarrada.",
    eventos: [
      { nombre: "Mompox Holy Week", fecha: "April 2025" },
      { nombre: "Mompox Jazz & Culture Festival", fecha: "October 2025" },
      { nombre: "National Gold Filigree Gathering", fecha: "November 2025" },
    ],
    sitios: [
      { nombre: "Calle de la Albarrada Riverfront" },
      { nombre: "Santa Bárbara & Colonial Churches" },
      { nombre: "Central Cemetery & Filigree Workshops" },
    ],
    restaurantes: [
      { tipo: "Magdalena River coastal cuisine" },
      { tipo: "Grilled meats & river fish" },
    ],
  },
  15: {
    region: "La Guajira",
    tagline: "Where the Desert Meets the Caribbean Sea",
    description: "In arid La Guajira, golden desert dunes plunge into the turquoise Caribbean. Sacred Wayuu territory, world-class kitesurfing, and unforgettable sunsets.",
    weather: "35°C · Windy",
    historia: "Sighted in 1499 by Alonso de Ojeda and Amerigo Vespucci, Cabo de la Vela is ancestral territory of the Wayuu Indigenous nation—Colombia's largest Indigenous group, who have preserved their language (Wayuunaiki) and clan traditions for millennia.",
    cultura: "Wayuu women weave world-famous colorful mochilas with symbolic geometric patterns. Trade winds make Cabo de la Vela a premier global kitesurfing spot, while Pilón de Azúcar and Punta Gallinas offer dramatic desert-meets-ocean vistas.",
    eventos: [
      { nombre: "Wayuu Cultural Festival", fecha: "May 2025" },
      { nombre: "Cabo de la Vela Kitesurf Open", fecha: "February 2025" },
      { nombre: "Virgin of El Pilar Maritime Festivity", fecha: "October 2025" },
    ],
    sitios: [
      { nombre: "Punta Gallinas (Northernmost Point of South America)" },
      { nombre: "Pilón de Azúcar Sacred Hill" },
      { nombre: "Cabo Beach (Kitesurfing)" },
    ],
    restaurantes: [
      { tipo: "Wayuu cuisine: goat & friche" },
      { tipo: "Fresh Caribbean seafood in the desert" },
    ],
  },
  16: {
    region: "Meta · Serranía de la Macarena",
    tagline: "The River of Five Colors",
    description: "Often called the most beautiful river in the world: a liquid rainbow of red, yellow, green, blue, and black aquatic plants.",
    weather: "28°C · Tropical",
    historia: "Located in Sierra de la Macarena National Natural Park, Caño Cristales owes its vibrant colors to Macarenia clavigera, an endemic aquatic plant that turns brilliant crimson between July and November where the Amazon, Orinoquía, and Andes ecosystems converge.",
    cultura: "Strictly protected through community-based ecotourism in La Macarena, visitors hike guided trails along natural rock pools, waterfalls, and crystal-clear streams.",
    eventos: [
      { nombre: "Five-Color Blooming Season", fecha: "September–November 2025" },
      { nombre: "La Macarena Ecological Festival", fecha: "October 2025" },
      { nombre: "La Macarena Ecotourism Fair", fecha: "August 2025" },
    ],
    sitios: [
      { nombre: "Caño Cristales (River of Five Colors)" },
      { nombre: "Natural Rock Pools & Blue Wells" },
      { nombre: "Cristales River Waterfalls" },
    ],
    restaurantes: [
      { tipo: "Llanero & Amazonian cuisine" },
      { tipo: "Charcoal grill & river fish" },
    ],
  },
  17: {
    region: "Huila · Villavieja",
    tagline: "Colombia's Starry Red & Gray Desert",
    description: "Eroded red and gray badlands filled with giant cacti, prehistoric fossils, and Colombia's clearest night skies for stargazing.",
    weather: "38°C · Arid",
    historia: "Located near Villavieja in Huila, the Tatacoa Desert is a 330 km² tropical dry forest canyon system rich in 12-million-year-old Miocene fossils and home to one of South America's top astronomical observatories.",
    cultura: "The crimson labyrinths of El Cuzco contrast with the lunar gray formations of Los Hoyos. At night, zero light pollution reveals the Milky Way in breathtaking detail.",
    eventos: [
      { nombre: "Tatacoa Astronomy Star Party", fecha: "September 2025" },
      { nombre: "Huila Folk Dance Festival", fecha: "June 2025" },
      { nombre: "Guided Paleontological Expeditions", fecha: "Year-round" },
    ],
    sitios: [
      { nombre: "Red Desert Zone (El Cuzco)" },
      { nombre: "Gray Desert Zone (Los Hoyos)" },
      { nombre: "Tatacoa Astronomical Observatory" },
    ],
    restaurantes: [
      { tipo: "Huila roast & fresh tropical juices" },
      { tipo: "Traditional rural Huila kitchen" },
    ],
  },
  18: {
    region: "Valle del Cauca",
    tagline: "The World Capital of Salsa",
    description: "The city of rhythm, joy, and Pacific breeze. Cali dances salsa 24/7 in the homeland of world dance champions.",
    weather: "24°C · Warm",
    historia: "Founded on July 25, 1536 by Sebastián de Belalcázar, Cali grew between the fertile Cauca Valley and the Pacific port of Buenaventura, becoming Colombia's third-largest city and sports capital.",
    cultura: "Cali-style salsa is famous worldwide for its lightning-fast footwork and acrobatic energy. From the bohemian hilltop neighborhood of San Antonio to the Feria de Cali every December and the Petronio Álvarez Pacific Music Festival, music and gastronomy (lulada, champús, pandebono, and sancocho) define daily life.",
    eventos: [
      { nombre: "Cali Fair (Dec 25–30)", fecha: "December 2025" },
      { nombre: "World Salsa Festival", fecha: "August 2025" },
      { nombre: "Petronio Álvarez Pacific Festival", fecha: "August 2025" },
    ],
    sitios: [
      { nombre: "Cristo Rey Monument" },
      { nombre: "San Antonio Historic Quarter" },
      { nombre: "Cali Zoo (Top Ranked in Latin America)" },
    ],
    restaurantes: [
      { tipo: "Cauca Valley & Pacific fusion" },
      { tipo: "Traditional Cali gastronomy" },
    ],
  },
  19: {
    region: "Atlántico · Caribbean Coast",
    tagline: "The City of Eternal Carnival",
    description: "Home to Colombia's largest Carnival—a UNESCO Masterpiece where the Caribbean bursts into cumbia, mapalé, and joy.",
    weather: "30°C · Sunny",
    historia: "Situated where the Magdalena River meets the Caribbean Sea, Barranquilla—the Golden Gate of Colombia—pioneered commercial aviation in the Americas in 1919 and gave birth to global icons like Shakira.",
    cultura: "The Barranquilla Carnival, proclaimed a UNESCO Masterpiece of the Oral and Intangible Heritage of Humanity, unites over 300 folkloric dances under the motto 'Who lives it is who enjoys it'.",
    eventos: [
      { nombre: "Barranquilla Carnival (UNESCO)", fecha: "February 2025" },
      { nombre: "Caribbean Folklore Festival", fecha: "July 2025" },
      { nombre: "Barranquijazz International Festival", fecha: "October 2025" },
    ],
    sitios: [
      { nombre: "Gran Malecón del Río & Puerto Colombia" },
      { nombre: "El Prado Heritage Neighborhood" },
      { nombre: "Pumarejo Bridge over the Magdalena" },
    ],
    restaurantes: [
      { tipo: "Classic Caribbean literary restaurant" },
      { tipo: "Coastal seafood & mote de queso" },
    ],
  },
  20: {
    region: "Caldas · Coffee Triangle",
    tagline: "The City of Open Doors",
    description: "Andean city of mountain mists and endless coffee slopes, crowned by the snow-capped Nevado del Ruiz volcano and aerial cable cars.",
    weather: "17°C · Misty",
    historia: "Founded in 1849 on the ridge of the Central Andes at 2,160 meters above sea level, Manizales is a leading university and coffee capital overlooking Los Nevados National Natural Park.",
    cultura: "Every January, the Manizales Fair hosts the International Coffee Pageant, concerts, and cultural parades, while its aerial cable car system connects neighborhoods across steep Andean valleys.",
    eventos: [
      { nombre: "Manizales Fair (January)", fecha: "January 2026" },
      { nombre: "Manizales International Theater Festival", fecha: "October 2025" },
      { nombre: "Andean Bambuco Music Festival", fecha: "June 2025" },
    ],
    sitios: [
      { nombre: "Nevado del Ruiz Volcano" },
      { nombre: "Manizales Aerial Cable Car" },
      { nombre: "Cathedral Basilica of Manizales (Skywalk)" },
    ],
    restaurantes: [
      { tipo: "Mountain fondue & bakery" },
      { tipo: "Caldas cuisine & single-origin coffee" },
    ],
  },
  21: {
    region: "Santander",
    tagline: "The Pretty City & Chicamocha Canyon",
    description: "Colombia's adventure sports capital, framed by the monumental Chicamocha Canyon, paragliding cliffs, and whitewater rivers.",
    weather: "23°C · Pleasant",
    historia: "Founded in 1622 on an eastern Andean plateau over ancestral Guane territory, Bucaramanga is known as the City of Parks and the gateway to Santander's dramatic canyons.",
    cultura: "Santander combines extreme sports—paragliding over Ruitoque, rafting on the Fonce River, and riding the Chicamocha Canyon cable car—with bold culinary traditions like cabro, mute, bocadillo veleño, and crispy hormigas culonas.",
    eventos: [
      { nombre: "Bucaramanga Fair", fecha: "September 2025" },
      { nombre: "International Wind & Kite Festival", fecha: "August 2025" },
      { nombre: "Colombia Extreme Sports Fest", fecha: "September 2025" },
    ],
    sitios: [
      { nombre: "Chicamocha Canyon & Cable Car" },
      { nombre: "Los Estoraques Unique Natural Area" },
      { nombre: "Ruitoque Mesa (Paragliding)" },
    ],
    restaurantes: [
      { tipo: "Traditional Santander cuisine" },
      { tipo: "Grilled meats & regional sweets" },
    ],
  },
  22: {
    region: "Nariño · Southern Andes",
    tagline: "City of the Blacks and Whites Carnival",
    description: "At the foot of Galeras Volcano, Pasto celebrates its UNESCO Blacks and Whites Carnival and leads to Las Lajas Sanctuary.",
    weather: "14°C · Cool",
    historia: "Founded in 1537 in the Atriz Valley at the base of the active Galeras Volcano, San Juan de Pasto is the cultural heart of southern Colombia's Andean highlands.",
    cultura: "Its Blacks and Whites Carnival (January 2–7), inscribed by UNESCO, dazzles with giant mechanized floats crafted by master artisans. Nearby Ipiales boasts Las Lajas Sanctuary, a neo-Gothic basilica built across a dramatic river gorge.",
    eventos: [
      { nombre: "Blacks and Whites Carnival (UNESCO)", fecha: "January 2026" },
      { nombre: "Nariño Folkloric Festival", fecha: "September 2025" },
      { nombre: "Las Lajas Sanctuary Pilgrimage", fecha: "Year-round" },
    ],
    sitios: [
      { nombre: "Las Lajas Sanctuary Basilica" },
      { nombre: "La Cocha Andean Lagoon" },
      { nombre: "Galeras Volcano Sanctuary" },
    ],
    restaurantes: [
      { tipo: "Andean Nariño cuisine" },
      { tipo: "Traditional southern specialties" },
    ],
  },
  23: {
    region: "Cesar · Caribbean Coast",
    tagline: "The Cradle of Vallenato Music",
    description: "World capital of vallenato accordion music, nestled between the Sierra Nevada and the crystal-clear Guatapurí River.",
    weather: "33°C · Sunny",
    historia: "Founded in 1550 in the valley of Cacique Upar, Valledupar gave birth to vallenato music—declared UNESCO Intangible Cultural Heritage in 2015—uniting the European accordion, Indigenous guacharaca, and African caja drum.",
    cultura: "Every April, the Vallenato Legend Festival crowns the Vallenato King at Alfonso López Square, while locals cool off in the crystalline waters of the Guatapurí River at Hurtado.",
    eventos: [
      { nombre: "Vallenato Legend Festival (UNESCO)", fecha: "April 2025" },
      { nombre: "Vallenato Carnival", fecha: "February 2025" },
      { nombre: "Dances & Accordion Festival", fecha: "August 2025" },
    ],
    sitios: [
      { nombre: "Alfonso López Square" },
      { nombre: "Guatapurí River (Hurtado Natural Pool)" },
      { nombre: "Vallenato Legend Park" },
    ],
    restaurantes: [
      { tipo: "Traditional Valledupar cuisine" },
      { tipo: "Cesar grill & regional dishes" },
    ],
  },
  24: {
    region: "Risaralda · Coffee Triangle",
    tagline: "The City Without Doors",
    description: "Capital of Risaralda and hub of the Coffee Axis. Limitless hospitality, mountain hot springs, and lush coffee estates.",
    weather: "21°C · Mild",
    historia: "Founded on August 30, 1863 during the Antioquian Colonization, Pereira is known as 'The City Without Doors' for its warm hospitality and strategic location in the Golden Triangle of Colombia.",
    cultura: "Pereira connects travelers to the natural thermal waterfalls of Santa Rosa de Cabal, Ukumarí Biopark, Los Nevados National Park, and the iconic César Gaviria Viaduct.",
    eventos: [
      { nombre: "Pereira Harvest Fair (August)", fecha: "August 2025" },
      { nombre: "Pereira Beautiful City Festival", fecha: "October 2025" },
      { nombre: "Coffee Axis Expo", fecha: "May 2025" },
    ],
    sitios: [
      { nombre: "Santa Rosa de Cabal Hot Springs" },
      { nombre: "Ukumarí Biopark" },
      { nombre: "César Gaviria Viaduct & Bolívar Plaza" },
    ],
    restaurantes: [
      { tipo: "Coffee Axis regional gastronomy" },
      { tipo: "Single-origin coffee & local kitchen" },
    ],
  },
  25: {
    region: "Amazonas",
    tagline: "The Ecological Haven of the Amazon",
    description: "Colombia's car-free ecological town on the Amazon River, surrounded by Tikuna communities, giant water lilies, and pink dolphins.",
    weather: "31°C · Humid tropical",
    historia: "Founded in 1961 on the banks of the Amazon and Loretoyacu rivers, Puerto Nariño is completely free of cars and motorcycles—residents walk or travel by riverboat, making it a national model of sustainable tourism.",
    cultura: "Surrounded by 23 Tikuna, Cocama, and Yagua Indigenous communities and the Tarapoto Lakes—a Ramsar wetland sanctuary for pink and gray river dolphins—Puerto Nariño offers authentic Amazonian immersion.",
    eventos: [
      { nombre: "Amazonian Brotherhood Festival", fecha: "July 2025" },
      { nombre: "Tikuna Cultural Celebrations", fecha: "Year-round" },
      { nombre: "Pink River Dolphin High Season", fecha: "July–November 2025" },
    ],
    sitios: [
      { nombre: "Tarapoto Lakes (Pink Dolphins)" },
      { nombre: "Tikuna Indigenous Communities" },
      { nombre: "Naipata Viewpoint & Amazon Riverbank" },
    ],
    restaurantes: [
      { tipo: "Indigenous Amazonian community kitchen" },
      { tipo: "Patarasca roasted fish & Amazonian fruits" },
    ],
  },
};

export const LOCALIZED_PLACE_NAMES: Record<string, Record<string, string>> = {
  ZH: {
    "Cartagena": "卡塔赫纳 (Cartagena)",
    "Bogotá": "波哥大 (Bogotá)",
    "Medellín": "麦德林 (Medellín)",
    "Santa Marta": "圣玛尔塔 (Santa Marta)",
    "Arauca": "阿劳卡 (Arauca)",
    "Chocó (Quibdó)": "乔科·基布多 (Quibdó)",
    "Quibdó": "基布多 (Quibdó)",
    "Leticia": "莱蒂西亚 (Leticia)",
    "San Andrés": "圣安德烈斯岛 (San Andrés)",
    "Villa de Leyva": "莱瓦镇 (Villa de Leyva)",
    "Guatapé": "瓜塔佩 (Guatapé)",
    "Salento": "萨伦托 (Salento)",
    "Popayán": "波帕扬 (Popayán)",
    "San Agustín": "圣奥古斯丁 (San Agustín)",
    "Mompox": "蒙波斯 (Mompox)",
    "Cabo de la Vela": "维拉角 (Cabo de la Vela)",
    "Caño Cristales": "彩虹河 (Caño Cristales)",
    "Desierto de la Tatacoa": "塔塔科阿沙漠 (Tatacoa)",
    "Tatacoa": "塔塔科阿沙漠 (Tatacoa)",
    "Cali": "卡利 (Cali)",
    "Barranquilla": "巴兰基亚 (Barranquilla)",
    "Manizales": "马尼萨莱斯 (Manizales)",
    "Bucaramanga": "布卡拉曼加 (Bucaramanga)",
    "Pasto": "帕斯托 (Pasto)",
    "Valledupar": "巴耶杜帕尔 (Valledupar)",
    "Pereira": "佩雷拉 (Pereira)",
    "Puerto Nariño": "纳里尼奥港 (Puerto Nariño)",
    "Riohacha": "里奥阿查 (Riohacha)",
    "Montería": "蒙特里亚 (Montería)",
    "Palomino": "帕洛米诺 (Palomino)",
    "Nuquí": "努基 (Nuquí)",
    "Buenaventura": "布埃纳文图拉 (Buenaventura)",
    "Villavicencio": "比利亚维森西奥 (Villavicencio)",
    "Florencia": "弗洛伦西亚 (Florencia)",
  },
  JA: {
    "Cartagena": "カルタヘナ (Cartagena)",
    "Bogotá": "ボゴタ (Bogotá)",
    "Medellín": "メデジン (Medellín)",
    "Santa Marta": "サンタ・マルタ (Santa Marta)",
    "Arauca": "アラウカ (Arauca)",
    "Chocó (Quibdó)": "チョコ・キブド (Quibdó)",
    "Quibdó": "キブド (Quibdó)",
    "Leticia": "レティシア (Leticia)",
    "San Andrés": "サン・アンドレス島 (San Andrés)",
    "Villa de Leyva": "ビジャ・デ・レイバ (Villa de Leyva)",
    "Guatapé": "グアタペ (Guatapé)",
    "Salento": "サレント (Salento)",
    "Popayán": "ポパヤン (Popayán)",
    "San Agustín": "サン・アグスティン (San Agustín)",
    "Mompox": "モンポス (Mompox)",
    "Cabo de la Vela": "カボ・デ・ラ・ベラ (Cabo de la Vela)",
    "Caño Cristales": "キャニョ・クリスタレス (Caño Cristales)",
    "Desierto de la Tatacoa": "タタコア砂漠 (Tatacoa)",
    "Tatacoa": "タタコア砂漠 (Tatacoa)",
    "Cali": "カリ (Cali)",
    "Barranquilla": "バランキージャ (Barranquilla)",
    "Manizales": "マニサレス (Manizales)",
    "Bucaramanga": "ブカラマンガ (Bucaramanga)",
    "Pasto": "パスト (Pasto)",
    "Valledupar": "バジェドゥパル (Valledupar)",
    "Pereira": "ペレイラ (Pereira)",
    "Puerto Nariño": "プエルト・ナリーニョ (Puerto Nariño)",
    "Riohacha": "リオアチャ (Riohacha)",
    "Montería": "モンテリア (Montería)",
    "Palomino": "パロミノ (Palomino)",
    "Nuquí": "ヌキ (Nuquí)",
    "Buenaventura": "ブエナベントゥラ (Buenaventura)",
    "Villavicencio": "ビジャビセンシオ (Villavicencio)",
    "Florencia": "フロレンシア (Florencia)",
  },
  KO: {
    "Cartagena": "카르타헤나 (Cartagena)",
    "Bogotá": "보고타 (Bogotá)",
    "Medellín": "메데진 (Medellín)",
    "Santa Marta": "산타마르타 (Santa Marta)",
    "Arauca": "아라우카 (Arauca)",
    "Chocó (Quibdó)": "초코 · 키브도 (Quibdó)",
    "Quibdó": "키브도 (Quibdó)",
    "Leticia": "레티시아 (Leticia)",
    "San Andrés": "산안드레스 섬 (San Andrés)",
    "Villa de Leyva": "비야 데 레이바 (Villa de Leyva)",
    "Guatapé": "과타페 (Guatapé)",
    "Salento": "살렌토 (Salento)",
    "Popayán": "포파얀 (Popayán)",
    "San Agustín": "산아구스틴 (San Agustín)",
    "Mompox": "몸폭스 (Mompox)",
    "Cabo de la Vela": "카보 데 라 벨라 (Cabo de la Vela)",
    "Caño Cristales": "카뇨 크리스탈레스 (Caño Cristales)",
    "Desierto de la Tatacoa": "타타코아 사막 (Tatacoa)",
    "Tatacoa": "타타코아 사막 (Tatacoa)",
    "Cali": "칼리 (Cali)",
    "Barranquilla": "바랑키야 (Barranquilla)",
    "Manizales": "마니살레스 (Manizales)",
    "Bucaramanga": "부카라망가 (Bucaramanga)",
    "Pasto": "파스토 (Pasto)",
    "Valledupar": "바예두파르 (Valledupar)",
    "Pereira": "페레이라 (Pereira)",
    "Puerto Nariño": "푸에르토 나리뇨 (Puerto Nariño)",
    "Riohacha": "리오아차 (Riohacha)",
    "Montería": "몬테리아 (Montería)",
    "Palomino": "팔로미노 (Palomino)",
    "Nuquí": "누키 (Nuquí)",
    "Buenaventura": "부에나벤투라 (Buenaventura)",
    "Villavicencio": "비야비센시오 (Villavicencio)",
    "Florencia": "플로렌시아 (Florencia)",
  },
  EN: {
    "Desierto de la Tatacoa": "Tatacoa Desert",
  },
  PT: {
    "Desierto de la Tatacoa": "Deserto da Tatacoa",
  },
  FR: {
    "Cartagena": "Carthagène",
    "Desierto de la Tatacoa": "Désert de la Tatacoa",
  },
  DE: {
    "Desierto de la Tatacoa": "Tatacoa-Wüste",
  },
};

const NAV_MAPS_BY_LANG: Record<string, NavMapType> = {
  EN: EN_NAV_ITEMS_MAP,
  PT: PT_NAV_ITEMS_MAP,
  FR: FR_NAV_ITEMS_MAP,
  DE: DE_NAV_ITEMS_MAP,
  ZH: ZH_NAV_ITEMS_MAP,
  JA: JA_NAV_ITEMS_MAP,
  KO: KO_NAV_ITEMS_MAP,
};

const DESTINATIONS_BY_LANG: Record<string, Record<number, LocalizedDestinationContent>> = {
  EN: EN_DESTINATIONS,
  PT: PT_DESTINATIONS,
  FR: FR_DESTINATIONS,
  DE: DE_DESTINATIONS,
  ZH: ZH_DESTINATIONS,
  JA: JA_DESTINATIONS,
  KO: KO_DESTINATIONS,
};

export function getLocalizedNavItemsMap(lang: string, fallback: NavMapType): NavMapType {
  if (lang === "ES") return fallback;
  return NAV_MAPS_BY_LANG[lang] ?? EN_NAV_ITEMS_MAP;
}

export function getLocalizedDestinationContent(id: number, lang: string): LocalizedDestinationContent | undefined {
  if (lang === "ES") return undefined;
  const map = DESTINATIONS_BY_LANG[lang] ?? EN_DESTINATIONS;
  return map[id] ?? EN_DESTINATIONS[id];
}

export function getLocalizedPlaceName(name: string, lang: string): string {
  if (lang === "ES") return name;
  return LOCALIZED_PLACE_NAMES[lang]?.[name] ?? name;
}

export type ContactPanelTranslation = {
  emailLabel: string;
  emailHelper: string;
  copyEmail: string;
  copiedEmail: string;
  whatsappTitle: string;
  whatsappBadge: string;
  whatsappNotice: string;
  faqTitle: string;
  faqs: { q: string; a: string }[];
};

export const CONTACT_SECTION_TR: Record<string, ContactPanelTranslation> = {
  ES: {
    emailLabel: "Correo electrónico oficial de Ecos Colombia",
    emailHelper: "Escríbenos directamente a nuestro correo oficial o utiliza el botón de Soporte o ayuda.",
    copyEmail: "Copiar correo",
    copiedEmail: "¡Copiado!",
    whatsappTitle: "Canal de WhatsApp",
    whatsappBadge: "Próxima versión",
    whatsappNotice: "Aviso: la atención directa por WhatsApp se implementará en una próxima versión del proyecto.",
    faqTitle: "Preguntas frecuentes sobre Ecos Colombia",
    faqs: [
      {
        q: "¿Cómo se usa la página de Ecos Colombia?",
        a: "Navega por el menú superior o las tarjetas de destinos en la página principal, haz clic en «Explorar» para ver su historia, cultura, eventos, sitios y restaurantes, o usa la lista flotante inferior derecha para ubicar lugares en Google Maps.",
      },
      {
        q: "¿Cómo puedo comunicarme con soporte o ayuda?",
        a: "Haz clic en el botón «Soporte o ayuda» en la barra superior (o en el menú de usuario), escribe tu correo, asunto y mensaje, o envía un correo directamente a ecos.colombia1@gmail.com.",
      },
      {
        q: "¿Cómo reservar alojamiento en un destino turístico?",
        a: "Dentro de la ventana de cada destino encontrarás el botón «Reservar en Airbnb», que te lleva directamente a los hospedajes disponibles en esa ciudad o región.",
      },
      {
        q: "¿Cómo cambiar el idioma de la plataforma?",
        a: "Usa el selector en la barra superior para cambiar toda la información de la página entre Español, Inglés, Portugués, Francés, Alemán, Chino, Japonés y Coreano.",
      },
    ],
  },
  EN: {
    emailLabel: "Ecos Colombia Official Email",
    emailHelper: "Write directly to our official email address or use the Support & Help quick access.",
    copyEmail: "Copy email",
    copiedEmail: "Copied!",
    whatsappTitle: "WhatsApp Channel",
    whatsappBadge: "Upcoming version",
    whatsappNotice: "Notice: direct support via WhatsApp will be implemented in an upcoming version of the project.",
    faqTitle: "Frequently Asked Questions about Ecos Colombia",
    faqs: [
      {
        q: "How do I use the Ecos Colombia website?",
        a: "Browse the top navigation menu or the destination cards on the main page, click 'Explore' to view history, culture, events, sites, and restaurants, or use the bottom-right floating list to open places on Google Maps.",
      },
      {
        q: "How can I contact support or get help?",
        a: "Click the 'Support & Help' button in the top bar (or inside your user menu), enter your email, subject, and message, or write directly to ecos.colombia1@gmail.com.",
      },
      {
        q: "How do I book accommodation at a destination?",
        a: "Inside each destination modal you will find the 'Book on Airbnb' button, taking you directly to available stays in that city or region.",
      },
      {
        q: "How do I change the platform language?",
        a: "Use the language selector in the top navbar to switch all page content between Spanish, English, Portuguese, French, German, Chinese, Japanese, and Korean.",
      },
    ],
  },
  PT: {
    emailLabel: "E-mail oficial da Ecos Colombia",
    emailHelper: "Escreva diretamente para nosso e-mail oficial ou utilize o botão de Suporte ou ajuda.",
    copyEmail: "Copiar e-mail",
    copiedEmail: "Copiado!",
    whatsappTitle: "Canal do WhatsApp",
    whatsappBadge: "Próxima versão",
    whatsappNotice: "Aviso: o atendimento pelo WhatsApp será implementado em uma próxima versão do projeto.",
    faqTitle: "Perguntas frequentes sobre a Ecos Colombia",
    faqs: [
      {
        q: "Como usar a página da Ecos Colombia?",
        a: "Navegue pelo menu superior ou pelos cartões de destinos na página principal, clique em «Explorar» para ver história, cultura, eventos, locais e restaurantes, ou use a lista flutuante no canto inferior direito para abrir o Google Maps.",
      },
      {
        q: "Como posso entrar em contato com o suporte?",
        a: "Clique no botão «Suporte ou ajuda» na barra superior (ou no menu do usuário), preencha seu e-mail, assunto e mensagem, ou escreva diretamente para ecos.colombia1@gmail.com.",
      },
      {
        q: "Como reservar hospedagem em um destino?",
        a: "Dentro da janela de cada destino há o botão «Reservar no Airbnb» para consultar acomodações na região.",
      },
      {
        q: "Como alterar o idioma da plataforma?",
        a: "Use o seletor de idioma no topo para alternar todo o conteúdo entre Espanhol, Inglês, Português, Francês, Alemão, Chinês, Japonês e Coreano.",
      },
    ],
  },
  FR: {
    emailLabel: "Courriel officiel d'Ecos Colombia",
    emailHelper: "Écrivez directement à notre adresse officielle ou utilisez le bouton Support & Aide.",
    copyEmail: "Copier l'e-mail",
    copiedEmail: "Copié !",
    whatsappTitle: "Canal WhatsApp",
    whatsappBadge: "Prochaine version",
    whatsappNotice: "Avis : l'assistance via WhatsApp sera implémentée dans une prochaine version du projet.",
    faqTitle: "Foire aux questions sur Ecos Colombia",
    faqs: [
      {
        q: "Comment utiliser le site Ecos Colombia ?",
        a: "Parcourez le menu supérieur ou les cartes de destinations, cliquez sur « Explorer » pour consulter l'histoire, la culture, les événements, les sites et les restaurants, ou utilisez la liste flottante en bas à droite pour ouvrir Google Maps.",
      },
      {
        q: "Comment contacter le support ou l'assistance ?",
        a: "Cliquez sur « Support & Aide » dans la barre supérieure (ou dans le menu utilisateur), saisissez votre e-mail, l'objet et votre message, ou écrivez directement à ecos.colombia1@gmail.com.",
      },
      {
        q: "Comment réserver un hébergement ?",
        a: "Dans la fenêtre de chaque destination, cliquez sur « Réserver sur Airbnb » pour voir les logements disponibles.",
      },
      {
        q: "Comment changer la langue du site ?",
        a: "Utilisez le sélecteur de langue en haut pour traduire toute la page en 8 langues (espagnol, anglais, portugais, français, allemand, chinois, japonais et coréen).",
      },
    ],
  },
  DE: {
    emailLabel: "Offizielle E-Mail von Ecos Colombia",
    emailHelper: "Schreiben Sie direkt an unsere offizielle E-Mail-Adresse oder nutzen Sie Support & Hilfe.",
    copyEmail: "E-Mail kopieren",
    copiedEmail: "Kopiert!",
    whatsappTitle: "WhatsApp-Kanal",
    whatsappBadge: "Nächste Version",
    whatsappNotice: "Hinweis: Der WhatsApp-Kontakt wird in einer kommenden Version des Projekts implementiert.",
    faqTitle: "Häufig gestellte Fragen zu Ecos Colombia",
    faqs: [
      {
        q: "Wie benutze ich die Seite von Ecos Colombia?",
        a: "Nutzen Sie das obere Menü oder die Reiseziel-Karten auf der Startseite, klicken Sie auf „Erkunden“ für Geschichte, Kultur, Events, Orte und Restaurants oder öffnen Sie über die Liste unten rechts Google Maps.",
      },
      {
        q: "Wie kann ich den Support kontaktieren?",
        a: "Klicken Sie oben auf „Support & Hilfe“ (oder im Benutzermenü), geben Sie Ihre E-Mail, den Betreff und Ihre Nachricht ein oder schreiben Sie direkt an ecos.colombia1@gmail.com.",
      },
      {
        q: "Wie buche ich eine Unterkunft?",
        a: "In jedem Reiseziel-Fenster führt Sie die Schaltfläche „Bei Airbnb buchen“ direkt zu passenden Unterkünften.",
      },
      {
        q: "Wie ändere ich die Sprache der Plattform?",
        a: "Über die Sprachauswahl oben lässt sich die gesamte Seite in 8 Sprachen umschalten (Spanisch, Englisch, Portugiesisch, Französisch, Deutsch, Chinesisch, Japanisch und Koreanisch).",
      },
    ],
  },
  ZH: {
    emailLabel: "Ecos Colombia 官方电子邮箱",
    emailHelper: "您可以直接发送邮件至我们的官方邮箱，或使用顶部的“客服与帮助”快捷通道。",
    copyEmail: "复制邮箱",
    copiedEmail: "已复制！",
    whatsappTitle: "WhatsApp 在线通道",
    whatsappBadge: "即将推出",
    whatsappNotice: "提示：WhatsApp 客服功能将在本项目的后续版本中正式上线。",
    faqTitle: "Ecos Colombia 常见问题解答 (FAQ)",
    faqs: [
      {
        q: "如何使用 Ecos Colombia 网站？",
        a: "您可以通过顶部导航菜单或首页目的地卡片浏览，点击“探索详情”查看当地历史、文化、节庆、景点与餐厅，或通过右下角浮动列表在 Google 地图中定位。",
      },
      {
        q: "如何联系客服或获取帮助？",
        a: "点击顶部导航栏（或用户菜单中）的“客服与帮助”按钮，填写您的邮箱、主题和留言，或直接发送邮件至 ecos.colombia1@gmail.com。",
      },
      {
        q: "如何预订目的地住宿？",
        a: "在每个目的地详情弹窗底部点击“在 Airbnb 预订住宿”即可查看当地房源。",
      },
      {
        q: "如何切换整站语言？",
        a: "点击顶部导航栏的语言选择器，即可在西班牙语、英语、葡萄牙语、法语、德语、中文、日语和韩语之间切换整页内容。",
      },
    ],
  },
  JA: {
    emailLabel: "Ecos Colombia 公式メールアドレス",
    emailHelper: "公式メールアドレスへ直接ご連絡いただくか、上部の「サポート・ヘルプ」をご利用ください。",
    copyEmail: "メールをコピー",
    copiedEmail: "コピーしました！",
    whatsappTitle: "WhatsApp サポート",
    whatsappBadge: "次期バージョン",
    whatsappNotice: "お知らせ：WhatsApp によるサポート機能は今後のバージョンで実装される予定です。",
    faqTitle: "Ecos Colombia よくある質問 (FAQ)",
    faqs: [
      {
        q: "Ecos Colombia のサイトの使い方は？",
        a: "上部メニューや目的地のカードから気になる都市を選び、「詳しく見る」をクリックすると歴史・文化・イベント・名所・レストランを確認できます。右下のリストからGoogleマップも開けます。",
      },
      {
        q: "サポートへの連絡方法は？",
        a: "上部バー（またはユーザーメニュー）の「サポート・ヘルプ」をクリックしてメールアドレス・件名・メッセージを送るか、ecos.colombia1@gmail.com へ直接メールをお送りください。",
      },
      {
        q: "宿泊先の予約方法は？",
        a: "各目的地の詳細ウィンドウにある「Airbnbで宿泊を予約」ボタンから直接宿泊施設を検索できます。",
      },
      {
        q: "サイトの表示言語を変更するには？",
        a: "上部の言語セレクターから、スペイン語・英語・ポルトガル語・フランス語・ドイツ語・中国語・日本語・韓国語の8言語に切り替えられます。",
      },
    ],
  },
  KO: {
    emailLabel: "Ecos Colombia 공식 이메일",
    emailHelper: "공식 이메일 주소로 직접 문의하시거나 상단의 '고객지원 및 도움말' 버튼을 이용해 주세요.",
    copyEmail: "이메일 복사",
    copiedEmail: "복사됨!",
    whatsappTitle: "WhatsApp 상담 채널",
    whatsappBadge: "차기 버전 예정",
    whatsappNotice: "안내: WhatsApp 실시간 상담 기능은 다음 버전에서 구현될 예정입니다.",
    faqTitle: "Ecos Colombia 자주 묻는 질문 (FAQ)",
    faqs: [
      {
        q: "Ecos Colombia 웹사이트는 어떻게 이용하나요?",
        a: "상단 메뉴나 메인 화면의 여행지 카드에서 '탐험하기'를 클릭하면 역사, 문화, 축제, 명소, 맛집 정보를 볼 수 있으며, 우측 하단 목록에서 Google 지도로 위치를 바로 열 수 있습니다.",
      },
      {
        q: "고객지원팀에 어떻게 문의할 수 있나요?",
        a: "상단 바(또는 사용자 메뉴)의 '고객지원 및 도움말' 버튼을 눌러 이메일, 제목, 메시지를 보내거나 ecos.colombia1@gmail.com 으로 직접 문의해 주세요.",
      },
      {
        q: "여행지 숙소 예약은 어떻게 하나요?",
        a: "각 여행지 상세 창 하단의 'Airbnb에서 숙소 예약' 버튼을 클릭하면 해당 지역의 숙소를 바로 확인할 수 있습니다.",
      },
      {
        q: "사이트 언어는 어떻게 변경하나요?",
        a: "상단 내비게이션 바의 언어 선택기에서 스페인어, 영어, 포르투갈어, 프랑스어, 독일어, 중국어, 일본어, 한국어 등 8개 언어로 전체 페이지를 전환할 수 있습니다.",
      },
    ],
  },
};

export type BlogSectionTranslation = {
  safetyTitle: string;
  safetySubtitle: string;
  safetyTips: { title: string; detail: string }[];
  seasonsTitle: string;
  seasonsSubtitle: string;
  seasonsTips: { title: string; detail: string }[];
};

export const BLOG_SECTION_TR: Record<string, BlogSectionTranslation> = {
  ES: {
    safetyTitle: "Tips de seguridad para viajar por Colombia",
    safetySubtitle: "Recomendaciones prácticas para recorrer las ciudades y regiones colombianas con tranquilidad:",
    safetyTips: [
      {
        title: "Transporte seguro y verificado",
        detail: "Utiliza aplicaciones de transporte autorizadas, taxis solicitados por app o desde tu hotel, y en Medellín o Bogotá aprovecha el Metro, Metrocable y TransMilenio en horarios diurnos.",
      },
      {
        title: "Cuidado de objetos personales («No dar papaya»)",
        detail: "En centros históricos concurridos como La Candelaria (Bogotá), el Centro Amurallado (Cartagena) o la Plaza Botero (Medellín), lleva tus pertenencias adelante y evita exhibir objetos de alto valor en vía pública.",
      },
      {
        title: "Guías certificados en parques y selvas",
        detail: "Para visitar Caño Cristales, el Parque Tayrona, el Amazonas (Leticia y Puerto Nariño) o Cabo de la Vela, contrata siempre operadores turísticos registrados y sigue los senderos demarcados.",
      },
      {
        title: "Líneas de emergencia y salud",
        detail: "La línea nacional de emergencias en toda Colombia es el 123 (Policía Turística y asistencia). En zonas tropicales usa protector solar, repelente e hidratación embotellada.",
      },
    ],
    seasonsTitle: "Mejores épocas para viajar a Colombia",
    seasonsSubtitle: "Colombia tiene clima tropical todo el año según la altitud, pero cada región brilla en meses específicos:",
    seasonsTips: [
      {
        title: "Temporadas secas ideales (Diciembre–Marzo y Julio–Agosto)",
        detail: "Son los mejores meses para disfrutar las playas del Caribe (Cartagena, Santa Marta, San Andrés), hacer senderismo en el Valle del Cocora (Salento) y recorrer pueblos coloniales como Villa de Leyva y Barichara.",
      },
      {
        title: "Caño Cristales y avistamiento de ballenas (Julio–Noviembre)",
        detail: "Entre julio y noviembre florece la Macarenia clavigera tiñendo de 5 colores a Caño Cristales (Meta) y llegan las ballenas jorobadas a las costas del Pacífico en el Chocó (Nuquí y Bahía Solano).",
      },
      {
        title: "Calendario de grandes ferias y carnavales",
        detail: "Enero: Carnaval de Negros y Blancos (Pasto) y Feria de Manizales · Febrero: Carnaval de Barranquilla · Abril: Festival Vallenato (Valledupar) y Semana Santa (Popayán y Mompox) · Agosto: Feria de las Flores (Medellín) · Diciembre: Feria de Cali.",
      },
      {
        title: "Qué empacar según la región",
        detail: "Lleva ropa ligera de algodón para la Costa Caribe y los Llanos (28°C–35°C), prendas de media estación para Medellín y el Eje Cafetero (19°C–24°C), y chaqueta abrigada para Bogotá, Boyacá y Pasto (10°C–17°C).",
      },
    ],
  },
  EN: {
    safetyTitle: "Safety Tips for Traveling in Colombia",
    safetySubtitle: "Practical recommendations to explore Colombian cities and natural regions with peace of mind:",
    safetyTips: [
      {
        title: "Use verified transportation",
        detail: "Book rides through official apps or your hotel rather than hailing street taxis at night, and take advantage of Medellín's Metro/Metrocable and official intercity terminals.",
      },
      {
        title: "Keep valuables discreet ('No dar papaya')",
        detail: "In busy historic districts like La Candelaria (Bogotá), Cartagena's Old Town, or Plaza Botero (Medellín), keep phones and cameras secure and avoid flashing expensive jewelry.",
      },
      {
        title: "Certified guides for nature & indigenous regions",
        detail: "When visiting Caño Cristales, Tayrona National Park, the Amazon (Leticia & Puerto Nariño), or Cabo de la Vela, travel with registered local guides and stay on marked trails.",
      },
      {
        title: "Emergency hotline & health tips",
        detail: "Colombia's nationwide emergency and Tourist Police number is 123. In tropical and high-altitude destinations, stay hydrated and use sunscreen and insect repellent.",
      },
    ],
    seasonsTitle: "Best Times to Visit Colombia",
    seasonsSubtitle: "Colombia enjoys year-round weather determined by altitude, with special highlights in each season:",
    seasonsTips: [
      {
        title: "Dry seasons (December–March & July–August)",
        detail: "Ideal months for Caribbean beaches (Cartagena, Santa Marta, San Andrés), hiking in the Coffee Axis (Salento & Cocora Valley), and exploring colonial towns like Villa de Leyva.",
      },
      {
        title: "Caño Cristales & Humpback Whales (July–November)",
        detail: "From July to November, Caño Cristales blooms in five vibrant colors in La Macarena, while humpback whales migrate to Colombia's Pacific coast in Chocó (Nuquí & Bahía Solano).",
      },
      {
        title: "Iconic festivals calendar",
        detail: "Jan: Blacks & Whites Carnival (Pasto) · Feb: Barranquilla Carnival · Apr: Vallenato Legend Festival (Valledupar) & Holy Week (Popayán/Mompox) · Aug: Flower Festival (Medellín) · Dec: Cali Fair.",
      },
      {
        title: "Packing by altitude",
        detail: "Pack breathable clothes for the Caribbean & Orinoquía (28°C–35°C), light layers for Medellín & the Coffee Region (19°C–24°C), and a warm jacket for Bogotá & the Andes (10°C–17°C).",
      },
    ],
  },
  PT: {
    safetyTitle: "Dicas de segurança para viajar pela Colômbia",
    safetySubtitle: "Recomendações práticas para percorrer as cidades e regiões colombianas com tranquilidade:",
    safetyTips: [
      {
        title: "Transporte seguro e verificado",
        detail: "Utilize aplicativos de transporte ou táxis solicitados pelo hotel e aproveite o Metrô e Metrocable em Medellín durante o dia.",
      },
      {
        title: "Cuidado com pertences pessoais",
        detail: "Em centros históricos movimentados como La Candelaria (Bogotá) e Cidade Murada (Cartagena), mantenha celular e câmera guardados quando não estiver usando.",
      },
      {
        title: "Guias certificados em parques naturais",
        detail: "Para visitar Caño Cristales, Parque Tayrona, Amazônia ou Cabo de la Vela, contrate sempre guias locais autorizados.",
      },
      {
        title: "Emergências e saúde",
        detail: "O número nacional de emergência e Polícia de Turismo na Colômbia é 123. Use protetor solar, repelente e mantenha-se hidratado.",
      },
    ],
    seasonsTitle: "Melhores épocas para viajar à Colômbia",
    seasonsSubtitle: "O clima na Colômbia varia conforme a altitude o ano todo, com temporadas ideais para cada experiência:",
    seasonsTips: [
      {
        title: "Temporadas secas (Dezembro–Março e Julho–Agosto)",
        detail: "Os melhores meses para aproveitar as praias do Caribe (Cartagena, Santa Marta, San Andrés) e as trilhas do Eixo Cafeeiro (Salento).",
      },
      {
        title: "Caño Cristales e baleias-jubarte (Julho–Novembro)",
        detail: "Entre julho e novembro o rio Caño Cristales ganha suas cinco cores e as baleias-jubarte visitam o Pacífico colombiano no Chocó.",
      },
      {
        title: "Grandes festivais culturais",
        detail: "Jan: Carnaval de Pasto · Fev: Carnaval de Barranquilla · Abr: Festival Vallenato (Valledupar) · Ago: Feira das Flores (Medellín) · Dez: Feira de Cali.",
      },
      {
        title: "O que levar na mala",
        detail: "Roupas leves para o Caribe (28°C–35°C), roupas amenas para Medellín e Eixo Cafeeiro (19°C–24°C) e casaco para Bogotá e Boyacá (10°C–17°C).",
      },
    ],
  },
  FR: {
    safetyTitle: "Conseils de sécurité pour voyager en Colombie",
    safetySubtitle: "Recommandations pratiques pour découvrir les villes et régions colombiennes en toute sérénité :",
    safetyTips: [
      {
        title: "Transports vérifiés",
        detail: "Privilégiez les applications de transport ou les taxis réservés par votre hôtel, ainsi que le Métro et le Metrocable à Medellín.",
      },
      {
        title: "Vigilance avec vos effets personnels",
        detail: "Dans les centres historiques animés (Bogotá, Carthagène, Medellín), gardez vos objets de valeur discrets.",
      },
      {
        title: "Guides certifiés dans les parcs naturels",
        detail: "Pour Caño Cristales, le parc Tayrona, l'Amazonie ou Cabo de la Vela, faites appel à des guides locaux officiels.",
      },
      {
        title: "Numéro d'urgence et santé",
        detail: "Le numéro national d'urgence et de la Police Touristique est le 123. Prévoyez crème solaire, répulsif et eau en bouteille.",
      },
    ],
    seasonsTitle: "Meilleures saisons pour partir en Colombie",
    seasonsSubtitle: "Le climat colombien dépend de l'altitude toute l'année, avec des périodes phares selon les régions :",
    seasonsTips: [
      {
        title: "Saisons sèches (Décembre–Mars et Juillet–Août)",
        detail: "Périodes idéales pour les plages des Caraïbes (Carthagène, Santa Marta, San Andrés) et la randonnée dans le Triangle du Café (Salento).",
      },
      {
        title: "Caño Cristales et baleines à bosse (Juillet–Novembre)",
        detail: "De juillet à novembre, Caño Cristales dévoile ses cinq couleurs et les baleines à bosse rejoignent la côte Pacifique du Chocó.",
      },
      {
        title: "Calendrier des grands festivals",
        detail: "Janv : Carnaval de Pasto · Févr : Carnaval de Barranquilla · Avr : Festival Vallenato (Valledupar) · Août : Fête des Fleurs (Medellín) · Déc : Feria de Cali.",
      },
      {
        title: "Que mettre dans sa valise",
        detail: "Tenues légères pour les Caraïbes (28°C–35°C), vêtements de mi-saison pour Medellín (19°C–24°C) et veste chaude pour Bogotá (10°C–17°C).",
      },
    ],
  },
  DE: {
    safetyTitle: "Sicherheitstipps für Reisen in Kolumbien",
    safetySubtitle: "Praktische Empfehlungen für eine entspannte und sichere Reise durch Kolumbien:",
    safetyTips: [
      {
        title: "Sichere Verkehrsmittel nutzen",
        detail: "Nutzen Sie offizielle Taxi-Apps oder vom Hotel bestellte Taxis sowie tagsüber die Metro und Seilbahnen (Metrocable) in Medellín.",
      },
      {
        title: "Wertsachen diskret aufbewahren",
        detail: "Tragen Sie in belebten Altstädten wie La Candelaria (Bogotá) oder Cartagena Kameras und Smartphones unauffällig bei sich.",
      },
      {
        title: "Zertifizierte Guides in Naturparks",
        detail: "Besuchen Sie Caño Cristales, den Tayrona-Nationalpark, den Amazonas oder Cabo de la Vela stets mit registrierten lokalen Guides.",
      },
      {
        title: "Notrufnummer & Gesundheit",
        detail: "Die landesweite Notrufnummer (inkl. Touristenpolizei) lautet 123. Denken Sie in tropischen Regionen an Sonnenschutz und Insektenspray.",
      },
    ],
    seasonsTitle: "Beste Reisezeiten für Kolumbien",
    seasonsSubtitle: "Das Klima in Kolumbien richtet sich ganzjährig nach der Höhenlage, mit besonderen Highlights je nach Monat:",
    seasonsTips: [
      {
        title: "Trockenzeiten (Dezember–März & Juli–August)",
        detail: "Perfekt für die Karibikküste (Cartagena, Santa Marta, San Andrés), Wanderungen im Kaffeedreieck (Salento) und Kolonialstädte wie Villa de Leyva.",
      },
      {
        title: "Caño Cristales & Buckelwale (Juli–November)",
        detail: "Zwischen Juli und November leuchtet der Fluss Caño Cristales in fünf Farben und Buckelwale ziehen an die Pazifikküste von Chocó.",
      },
      {
        title: "Wichtige Feste & Karnevale",
        detail: "Jan: Karneval in Pasto · Feb: Karneval in Barranquilla · Apr: Vallenato-Festival (Valledupar) · Aug: Blumenfest (Medellín) · Dez: Feria de Cali.",
      },
      {
        title: "Kleidung nach Klimazone",
        detail: "Leichte Sommerkleidung für die Karibik (28°C–35°C), Frühlingskleidung für Medellín (19°C–24°C) und eine warme Jacke für Bogotá (10°C–17°C).",
      },
    ],
  },
  ZH: {
    safetyTitle: "哥伦比亚安全出行贴士",
    safetySubtitle: "助您安心畅游哥伦比亚各大城市与自然保护区的实用建议：",
    safetyTips: [
      {
        title: "选择正规交通工具",
        detail: "建议使用正规打车软件或请酒店代叫出租车；在麦德林可放心乘坐城市地铁与空中缆车（Metrocable）。",
      },
      {
        title: "妥善保管随身贵重物品",
        detail: "在波哥大老城区、卡塔赫纳古城墙或麦德林博特罗广场等热闹景区游览时，请低调保管手机、相机与首饰。",
      },
      {
        title: "国家公园与雨林聘请认证向导",
        detail: "前往彩虹河（Caño Cristales）、泰罗纳国家公园、亚马逊雨林或维拉角时，请务必跟随当地持证生态向导游览。",
      },
      {
        title: "紧急电话与健康防护",
        detail: "哥伦比亚全国统一紧急求助与旅游警察热线为 123。热带地区出行请注意防晒、防蚊并饮用瓶装水。",
      },
    ],
    seasonsTitle: "哥伦比亚最佳旅行季节",
    seasonsSubtitle: "哥伦比亚全年气候取决于海拔高度，不同月份各有独特的自然与文化奇观：",
    seasonsTips: [
      {
        title: "旱季黄金出游期（12月至次年3月、7月至8月）",
        detail: "最适合前往加勒比海岸（卡塔赫纳、圣玛尔塔、圣安德烈斯岛）享受阳光海滩，或前往萨伦托考科拉山谷徒步。",
      },
      {
        title: "彩虹河与太平洋观鲸季（7月至11月）",
        detail: "每年7月至11月是梅塔省彩虹河绽放五彩河床的唯一季节，同时成群座头鲸会洄游至乔科省太平洋沿岸。",
      },
      {
        title: "全年重大节庆日历",
        detail: "1月：帕斯托黑白狂欢节 · 2月：巴兰基亚狂欢节 · 4月：瓦耶杜帕尔手风琴节 · 8月：麦德林鲜花节 · 12月：卡利萨尔萨狂欢节。",
      },
      {
        title: "不同海拔穿搭建议",
        detail: "加勒比海与平原地区（28°C–35°C）备夏装，麦德林与咖啡区（19°C–24°C）备薄外套，波哥大与安第斯高原（10°C–17°C）需备保暖外套。",
      },
    ],
  },
  JA: {
    safetyTitle: "コロンビアを安全に旅するヒント",
    safetySubtitle: "コロンビアの都市や大自然を安心して楽しむための実用的なアドバイス：",
    safetyTips: [
      {
        title: "信頼できる移動手段を利用",
        detail: "配車アプリやホテル手配のタクシーを利用し、メデジンでは便利なメトロやメトロカブレ（ロープウェイ）を活用しましょう。",
      },
      {
        title: "貴重品の管理に注意",
        detail: "ボゴタのラ・カンデラリア地区やカルタヘナ旧市街など人通りの多い場所では、スマートフォンやカメラの取り扱いに注意してください。",
      },
      {
        title: "自然公園では公認ガイドと同行",
        detail: "キャニョ・クリスタレス（五色の川）、タイ로나国立公園、アマゾン、カボ・デ・ラ・ベラでは必ず現地の公認ガイドを利用しましょう。",
      },
      {
        title: "緊急連絡先と健康管理",
        detail: "コロンビア全土共通の緊急・観光警察ダイヤルは「123」です。熱帯地域では日焼け止め・虫除け・ミネラルウォーターを携行しましょう。",
      },
    ],
    seasonsTitle: "コロンビア旅行のベストシーズン案内",
    seasonsSubtitle: "コロンビアの気候は標高によって一年中快適ですが、目的別に最適な時期があります：",
    seasonsTips: [
      {
        title: "乾季のベストシーズン（12月〜3月・7月〜8月）",
        detail: "カリブ海リゾート（カルタヘナ、サンタ・マルタ、サン・アンドレス島）やコーヒー地帯（サレント・ココラ渓谷）のハイキングに最適です。",
      },
      {
        title: "五色の川＆ザトウクジラ観察（7月〜11月）",
        detail: "7月〜11月はキャニョ・クリスタレスが5色に輝く唯一の時期であり、太平洋岸（チョコ県）でザトウクジラを観察できる季節です。",
      },
      {
        title: "代表的な祭典カレンダー",
        detail: "1月：黒と白のカーニバル（パスト） · 2月：バランキージャのカーニバル · 4月：バジェナート音楽祭 · 8月：メデジン花祭り · 12月：カリ・フェリア。",
      },
      {
        title: "地域別の服装アドバイス",
        detail: "カリブ海沿岸（28〜35℃）は夏服、メデジンやコーヒー地帯（19〜24℃）は春服、ボゴタなど高地（10〜17℃）は暖かいジャケットを用意しましょう。",
      },
    ],
  },
  KO: {
    safetyTitle: "콜롬비아 안전 여행 팁",
    safetySubtitle: "콜롬비아의 도시와 대자연을 안심하고 여행하기 위한 실용적인 권장 사항:",
    safetyTips: [
      {
        title: "검증된 교통수단 이용",
        detail: "공식 호출 앱이나 호텔에서 불러주는 택시를 이용하고, 메데진에서는 안전하고 편리한 메트로와 메트로카블레를 활용해 보세요.",
      },
      {
        title: "귀중품 보관 주의",
        detail: "보고타 라 칸델라리아, 카르타헤나 구시가지 등 인파가 많은 명소에서는 스마트폰과 카메라 등 귀중품 노출을 자제하세요.",
      },
      {
        title: "국립공원 및 정글 공인 가이드 동행",
        detail: "카뇨 크리스탈레스(무지개 강), 타이로나 국립공원, 아마존, 카보 데 라 벨라 방문 시에는 반드시 공인된 현지 가이드와 함께하세요.",
      },
      {
        title: "긴급 전화번호 및 건강 수칙",
        detail: "콜롬비아 전국 통합 긴급 및 관광경찰 번호는 123입니다. 열대 지역에서는 자외선 차단제, 벌레 퇴치제, 생수를 챙기세요.",
      },
    ],
    seasonsTitle: "콜롬비아 여행하기 가장 좋은 계절",
    seasonsSubtitle: "콜롬비아는 고도에 따라 연중 쾌적한 기후를 보이며, 시기별로 특별한 볼거리가 펼쳐집니다:",
    seasonsTips: [
      {
        title: "건기 추천 시즌 (12월~3월 & 7월~8월)",
        detail: "카리브해 해변(카르타헤나, 산타마르타, 산안드레스 섬) 휴양과 커피 삼각지대(살렌토 코코라 계곡) 트레킹에 가장 좋은 시기입니다.",
      },
      {
        title: "무지개 강 카뇨 크리스탈레스 & 혹등고래 시즌 (7월~11월)",
        detail: "7월~11월은 카뇨 크리스탈레스가 다섯 가지 색으로 물드는 유일한 시기이며, 태평양 연안(초코 주)에서 혹등고래를 만날 수 있습니다.",
      },
      {
        title: "대표 축제 캘린더",
        detail: "1월: 파스토 흑백 카니발 · 2월: 바랑키야 카니발 · 4월: 바예두파르 바예나토 축제 · 8월: 메데진 꽃 축제 · 12월: 칼리 살사 페리아.",
      },
      {
        title: "지역별 옷차림 가이드",
        detail: "카리브해 연안(28~35°C)은 시원한 여름옷, 메데진·커피 지대(19~24°C)는 가벼운 겉옷, 보고타·안데스 고원(10~17°C)은 따뜻한 자켓을 준비하세요.",
      },
    ],
  },
};
