
export interface TravelDestination {
  id: string;
  name: string;
  country: string;
  image: string;
  href: string;
  tags: string[];
}

export interface TravelCountry {
  id: string;
  name: string;
  image: string;
}

export const defaultTravelCountries: TravelCountry[] = [
  { id: "all", name: "All", image: "/images/allCountries.webp" },
  { id: "usa", name: "USA", image: "/images/usaCountry.webp" },
  { id: "uk", name: "UK", image: "/images/ukCountry.webp" },
  { id: "saudi-arabia", name: "Saudi Arabia", image: "/images/saudi-arabiaCountry.webp" },
  { id: "uae", name: "UAE", image: "/images/uaeCountry.webp" },
  { id: "japan", name: "Japan", image: "/images/japanCountry.webp" },
  { id: "germany", name: "Germany", image: "/images/germanyCountry.webp" },
  { id: "indonesia", name: "Indonesia", image: "/images/indonesiaCountry.webp" },
  { id: "malaysia", name: "Malaysia", image: "/images/malaysiaCountry.webp" },
  { id: "philippines", name: "Philippines", image: "/images/philippinesCountry.webp" },
  { id: "thailand", name: "Thailand", image: "/images/thailandCountry.webp" },
  { id: "vietnam", name: "Vietnam", image: "/images/vietnamCountry.webp" },
  { id: "france", name: "France", image: "/images/franceCountry.webp" },
  { id: "italy", name: "Italy", image: "/images/italyCountry.webp" },
  { id: "switzerland", name: "Switzerland", image: "/images/switzerlandCountry.webp" },
  { id: "australia", name: "Australia", image: "/images/australiaCountry.webp" },
  { id: "singapore", name: "Singapore", image: "/images/singaporeCountry.webp" },
  { id: "canada", name: "Canada", image: "/images/canadaCountry.webp" },
  { id: "spain", name: "Spain", image: "/images/spainCountry.webp" },
];

export const defaultTravelDestinations: TravelDestination[] = [
  // =====================================
  // INDONESIA
  // =====================================

  {
    id: "bali",
    name: "Bali",
    country: "indonesia",
    image: "/images/bali.webp",
    href: "/destinations/bali",
    tags: ["Beach Paradise", "Wellness Retreats"],
  },
  {
    id: "bandung",
    name: "Bandung",
    country: "indonesia",
    image: "/images/bandung.webp",
    href: "/destinations/bandung",
    tags: ["Cultural Heritage", "Mountain Views"],
  },
  {
    id: "bekasi",
    name: "Bekasi",
    country: "indonesia",
    image: "/images/bekasi.webp",
    href: "/destinations/bekasi",
    tags: ["Urban Escape", "Shopping"],
  },
  {
    id: "bogor",
    name: "Bogor",
    country: "indonesia",
    image: "/images/bogor.webp",
    href: "/destinations/bogor",
    tags: ["Nature Retreat", "Green Spaces"],
  },
  {
    id: "depok",
    name: "Depok",
    country: "indonesia",
    image: "/images/depok.webp",
    href: "/destinations/depok",
    tags: ["City Escape"],
  },
  {
    id: "jakarta",
    name: "Jakarta",
    country: "indonesia",
    image: "/images/jakarta.webp",
    href: "/destinations/jakarta",
    tags: ["Urban Lifestyle", "Shopping"],
  },
  {
    id: "lombok",
    name: "Lombok",
    country: "indonesia",
    image: "/images/lombok.webp",
    href: "/destinations/lombok",
    tags: ["Beach Paradise", "Island Escape"],
  },
  {
    id: "malang",
    name: "Malang",
    country: "indonesia",
    image: "/images/malang.webp",
    href: "/destinations/malang",
    tags: ["Mountain Escape", "Nature"],
  },
  {
    id: "surabaya",
    name: "Surabaya",
    country: "indonesia",
    image: "/images/surabaya.webp",
    href: "/destinations/surabaya",
    tags: ["Food Haven", "Urban Culture"],
  },
  {
    id: "tangerang",
    name: "Tangerang",
    country: "indonesia",
    image: "/images/tangerang.webp",
    href: "/destinations/tangerang",
    tags: ["Urban Escape", "Shopping"],
  },

  // =====================================
  // UAE
  // =====================================

  {
    id: "dubai",
    name: "Dubai",
    country: "uae",
    image: "/images/dubai.webp",
    href: "/destinations/dubai",
    tags: ["Luxury Getaway", "Vibrant Nightlife"],
  },
  {
    id: "abu-dhabi",
    name: "Abu Dhabi",
    country: "uae",
    image: "/images/abu-dhabi.webp",
    href: "/destinations/abu-dhabi",
    tags: ["Luxury Escape", "Cultural Charm"],
  },
  {
    id: "ajman",
    name: "Ajman",
    country: "uae",
    image: "/images/ajman.webp",
    href: "/destinations/ajman",
    tags: ["Beach Escape", "Relaxation"],
  },
  {
    id: "sharjah",
    name: "Sharjah",
    country: "uae",
    image: "/images/sharjah.webp",
    href: "/destinations/sharjah",
    tags: ["Cultural Charm", "Family Getaway"],
  },
  {
    id: "ras-al-khaimah",
    name: "Ras Al Khaimah",
    country: "uae",
    image: "/images/ras-al-khaimah.webp",
    href: "/destinations/ras-al-khaimah",
    tags: ["Mountain Adventure", "Desert Escape"],
  },

  // =====================================
  // UNITED KINGDOM
  // =====================================

  {
    id: "london",
    name: "London",
    country: "uk",
    image: "/images/london.webp",
    href: "/destinations/london",
    tags: ["Rich History", "Vibrant Nightlife"],
  },
  {
    id: "aberdeen",
    name: "Aberdeen",
    country: "uk",
    image: "/images/aberdeen.webp",
    href: "/destinations/aberdeen",
    tags: ["Historic Buildings", "Modern Charm"],
  },
  {
    id: "bristol",
    name: "Bristol",
    country: "uk",
    image: "/images/bristol.webp",
    href: "/destinations/bristol",
    tags: ["Historic Charm", "Countryside Escapes"],
  },
  {
    id: "cardiff",
    name: "Cardiff",
    country: "uk",
    image: "/images/cardiff.webp",
    href: "/destinations/cardiff",
    tags: ["City Culture", "Historic Heritage"],
  },
  {
    id: "liverpool",
    name: "Liverpool",
    country: "uk",
    image: "/images/liverpool.webp",
    href: "/destinations/liverpool",
    tags: ["Music City", "Nightlife"],
  },
  {
    id: "manchester",
    name: "Manchester",
    country: "uk",
    image: "/images/manchester.webp",
    href: "/destinations/manchester",
    tags: ["Modern City", "Vibrant Nightlife"],
  },

  // =====================================
  // USA
  // =====================================

  {
    id: "new-york",
    name: "New York",
    country: "usa",
    image: "/images/new-york.webp",
    href: "/destinations/new-york",
    tags: ["Iconic Sights", "Vibrant Nightlife"],
  },
  {
    id: "los-angeles",
    name: "Los Angeles",
    country: "usa",
    image: "/images/los-angeles.webp",
    href: "/destinations/los-angeles",
    tags: ["Hollywood Glam", "Beach Lifestyle"],
  },
  {
    id: "las-vegas",
    name: "Las Vegas",
    country: "usa",
    image: "/images/las-vegas.webp",
    href: "/destinations/las-vegas",
    tags: ["Vibrant Nightlife", "Luxury Getaway"],
  },
  {
    id: "miami",
    name: "Miami",
    country: "usa",
    image: "/images/miami.webp",
    href: "/destinations/miami",
    tags: ["Beach Paradise", "Shopping"],
  },
  {
    id: "san-francisco",
    name: "San Francisco",
    country: "usa",
    image: "/images/san-francisco.webp",
    href: "/destinations/san-francisco",
    tags: ["Iconic Landmarks", "Coastal Charm"],
  },

  // =====================================
  // THAILAND
  // =====================================

  {
    id: "bangkok",
    name: "Bangkok",
    country: "thailand",
    image: "/images/bangkok.webp",
    href: "/destinations/bangkok",
    tags: ["Vibrant Nightlife", "Shopping Hub"],
  },
  {
    id: "chiang-mai",
    name: "Chiang Mai",
    country: "thailand",
    image: "/images/chiang-mai.webp",
    href: "/destinations/chiang-mai",
    tags: ["Cultural Escape", "Mountain Retreat"],
  },
  {
    id: "kanchanaburi",
    name: "Kanchanaburi",
    country: "thailand",
    image: "/images/kanchanaburi.webp",
    href: "/destinations/kanchanaburi",
    tags: ["Nature Escape", "Scenic Views"],
  },
  {
    id: "phuket",
    name: "Phuket",
    country: "thailand",
    image: "/images/phuket.webp",
    href: "/destinations/phuket",
    tags: ["Beach Paradise", "Island Escape"],
  },
  {
    id: "rayong",
    name: "Rayong",
    country: "thailand",
    image: "/images/rayong.webp",
    href: "/destinations/rayong",
    tags: ["Beach Escape", "Relaxation"],
  },

  // =====================================
  // GERMANY
  // =====================================

  {
    id: "berlin",
    name: "Berlin",
    country: "germany",
    image: "/images/berlin.webp",
    href: "/destinations/berlin",
    tags: ["Rich History", "Modern Culture"],
  },
  {
    id: "grossbettlingen",
    name: "Großbettlingen",
    country: "germany",
    image: "/images/grossbettlingen.webp",
    href: "/destinations/grossbettlingen",
    tags: ["Countryside Charm", "Nature"],
  },
  {
    id: "rheinsberg",
    name: "Rheinsberg",
    country: "germany",
    image: "/images/rheinsberg.webp",
    href: "/destinations/rheinsberg",
    tags: ["Historic Heritage", "Nature"],
  },
  {
    id: "schleswig-holstein",
    name: "Schleswig-Holstein",
    country: "germany",
    image: "/images/schleswig-holstein.webp",
    href: "/destinations/schleswig-holstein",
    tags: ["Coastal Escape", "Historic Charm"],
  },
  {
    id: "stuttgart",
    name: "Stuttgart",
    country: "germany",
    image: "/images/stuttgart.webp",
    href: "/destinations/stuttgart",
    tags: ["Luxury Cars", "Wine Country"],
  },

  // =====================================
  // MALAYSIA
  // =====================================

  {
    id: "george-town",
    name: "George Town",
    country: "malaysia",
    image: "/images/george-town.webp",
    href: "/destinations/george-town",
    tags: ["Rich Heritage", "Food Haven"],
  },
  {
    id: "ipoh",
    name: "Ipoh",
    country: "malaysia",
    image: "/images/ipoh.webp",
    href: "/destinations/ipoh",
    tags: ["Food Haven", "Historic Charm"],
  },
  {
    id: "johor-bahru",
    name: "Johor Bahru",
    country: "malaysia",
    image: "/images/johor-bahru.webp",
    href: "/destinations/johor-bahru",
    tags: ["Shopping Hub", "Urban Escape"],
  },
  {
    id: "kota-bharu",
    name: "Kota Bharu",
    country: "malaysia",
    image: "/images/kota-bharu.webp",
    href: "/destinations/kota-bharu",
    tags: ["Cultural Heritage", "Local Culture"],
  },
  {
    id: "kuala-lumpur",
    name: "Kuala Lumpur",
    country: "malaysia",
    image: "/images/kuala-lumpur.webp",
    href: "/destinations/kuala-lumpur",
    tags: ["Modern City", "Shopping Hub"],
  },
  {
    id: "kuantan",
    name: "Kuantan",
    country: "malaysia",
    image: "/images/kuantan.webp",
    href: "/destinations/kuantan",
    tags: ["Beach Escape", "Nature"],
  },
  {
    id: "petaling-jaya",
    name: "Petaling Jaya",
    country: "malaysia",
    image: "/images/petaling-jaya.webp",
    href: "/destinations/petaling-jaya",
    tags: ["Modern City", "Shopping"],
  },
  {
    id: "seremban",
    name: "Seremban",
    country: "malaysia",
    image: "/images/seremban.webp",
    href: "/destinations/seremban",
    tags: ["Local Culture", "Historic Heritage"],
  },

  // =====================================
  // PHILIPPINES
  // =====================================

  {
    id: "bohol",
    name: "Bohol",
    country: "philippines",
    image: "/images/bohol.webp",
    href: "/destinations/bohol",
    tags: ["Nature Paradise", "Island Escape"],
  },
  {
    id: "cebu",
    name: "Cebu",
    country: "philippines",
    image: "/images/cebu.webp",
    href: "/destinations/cebu",
    tags: ["Island Escape", "Beach Paradise"],
  },
  {
    id: "makati-city",
    name: "Makati City",
    country: "philippines",
    image: "/images/makati-city.webp",
    href: "/destinations/makati-city",
    tags: ["Modern City", "Luxury Shopping"],
  },
  {
    id: "manila",
    name: "Manila",
    country: "philippines",
    image: "/images/manila.webp",
    href: "/destinations/manila",
    tags: ["Urban Buzz", "Rich History"],
  },
  {
    id: "quezon-city",
    name: "Quezon City",
    country: "philippines",
    image: "/images/quezon-city.webp",
    href: "/destinations/quezon-city",
    tags: ["Modern City", "Food Haven"],
  },
  {
    id: "tagaytay",
    name: "Tagaytay",
    country: "philippines",
    image: "/images/tagaytay.webp",
    href: "/destinations/tagaytay",
    tags: ["Mountain Views", "Nature Retreat"],
  },

  // =====================================
  // SAUDI ARABIA
  // =====================================

  {
    id: "riyadh",
    name: "Riyadh",
    country: "saudi-arabia",
    image: "/images/riyadh.webp",
    href: "/destinations/riyadh",
    tags: ["Modern City", "Cultural Heritage"],
  },
  {
    id: "jeddah",
    name: "Jeddah",
    country: "saudi-arabia",
    image: "/images/jeddah.webp",
    href: "/destinations/jeddah",
    tags: ["Beach Paradise", "Coastal Escape"],
  },
  {
    id: "alula",
    name: "AlUla",
    country: "saudi-arabia",
    image: "/images/alula.webp",
    href: "/destinations/alula",
    tags: ["Desert Heritage", "Historical Wonders"],
  },
  {
    id: "mecca",
    name: "Mecca",
    country: "saudi-arabia",
    image: "/images/mecca.webp",
    href: "/destinations/mecca",
    tags: ["Spiritual Journey", "Religious Heritage"],
  },
  {
    id: "medina",
    name: "Medina",
    country: "saudi-arabia",
    image: "/images/medina.webp",
    href: "/destinations/medina",
    tags: ["Sacred City", "Cultural Heritage"],
  },

  // =====================================
  // VIETNAM
  // =====================================

  {
    id: "ho-chi-minh",
    name: "Ho Chi Minh",
    country: "vietnam",
    image: "/images/ho-chi-minh.webp",
    href: "/destinations/ho-chi-minh",
    tags: ["Urban Buzz", "Food Haven"],
  },
  {
    id: "hanoi",
    name: "Hanoi",
    country: "vietnam",
    image: "/images/hanoi.webp",
    href: "/destinations/hanoi",
    tags: ["Rich History", "Local Cuisine"],
  },
  {
    id: "da-nang",
    name: "Da Nang",
    country: "vietnam",
    image: "/images/da-nang.webp",
    href: "/destinations/da-nang",
    tags: ["Beach Paradise", "Modern City"],
  },
  {
    id: "hoi-an",
    name: "Hoi An",
    country: "vietnam",
    image: "/images/hoi-an.webp",
    href: "/destinations/hoi-an",
    tags: ["Ancient Town", "Cultural Heritage"],
  },
  {
    id: "nha-trang",
    name: "Nha Trang",
    country: "vietnam",
    image: "/images/nha-trang.webp",
    href: "/destinations/nha-trang",
    tags: ["Beach Paradise", "Island Escape"],
  },


  // =====================================
  // FRANCE
  // =====================================

  {
    id: "paris",
    name: "Paris",
    country: "france",
    image: "/images/paris.webp",
    href: "/destinations/paris",
    tags: ["Iconic Landmarks", "Romantic Getaway"],
  },
  {
    id: "nice",
    name: "Nice",
    country: "france",
    image: "/images/nice.webp",
    href: "/destinations/nice",
    tags: ["French Riviera", "Beach Escape"],
  },
  {
    id: "lyon",
    name: "Lyon",
    country: "france",
    image: "/images/lyon.webp",
    href: "/destinations/lyon",
    tags: ["Food Capital", "Historic Charm"],
  },
  {
    id: "marseille",
    name: "Marseille",
    country: "france",
    image: "/images/marseille.webp",
    href: "/destinations/marseille",
    tags: ["Mediterranean Coast", "Old Port"],
  },
  {
    id: "bordeaux",
    name: "Bordeaux",
    country: "france",
    image: "/images/bordeaux.webp",
    href: "/destinations/bordeaux",
    tags: ["Wine Country", "Elegant Architecture"],
  },

  // =====================================
  // JAPAN
  // =====================================

  {
    id: "tokyo",
    name: "Tokyo",
    country: "japan",
    image: "/images/tokyo.webp",
    href: "/destinations/tokyo",
    tags: ["Modern Metropolis", "Pop Culture"],
  },
  {
    id: "kyoto",
    name: "Kyoto",
    country: "japan",
    image: "/images/kyoto.webp",
    href: "/destinations/kyoto",
    tags: ["Traditional Japan", "Temples & Gardens"],
  },
  {
    id: "osaka",
    name: "Osaka",
    country: "japan",
    image: "/images/osaka.webp",
    href: "/destinations/osaka",
    tags: ["Street Food", "Vibrant Nightlife"],
  },
  {
    id: "hiroshima",
    name: "Hiroshima",
    country: "japan",
    image: "/images/hiroshima.webp",
    href: "/destinations/hiroshima",
    tags: ["History & Culture", "Peace Memorial"],
  },
  {
    id: "sapporo",
    name: "Sapporo",
    country: "japan",
    image: "/images/sapporo.webp",
    href: "/destinations/sapporo",
    tags: ["Snow Festivals", "Mountain Escape"],
  },

  // =====================================
  // ITALY
  // =====================================

  {
    id: "rome",
    name: "Rome",
    country: "italy",
    image: "/images/rome.webp",
    href: "/destinations/rome",
    tags: ["Ancient History", "Iconic Landmarks"],
  },
  {
    id: "venice",
    name: "Venice",
    country: "italy",
    image: "/images/venice.webp",
    href: "/destinations/venice",
    tags: ["Canal City", "Romantic Escape"],
  },
  {
    id: "florence",
    name: "Florence",
    country: "italy",
    image: "/images/florence.webp",
    href: "/destinations/florence",
    tags: ["Renaissance Art", "Historic Beauty"],
  },
  {
    id: "milan",
    name: "Milan",
    country: "italy",
    image: "/images/milan.webp",
    href: "/destinations/milan",
    tags: ["Fashion Capital", "Design & Shopping"],
  },
  {
    id: "naples",
    name: "Naples",
    country: "italy",
    image: "/images/naples.webp",
    href: "/destinations/naples",
    tags: ["Authentic Cuisine", "Coastal Charm"],
  },

  // =====================================
  // SWITZERLAND
  // =====================================

  {
    id: "zurich",
    name: "Zurich",
    country: "switzerland",
    image: "/images/zurich.webp",
    href: "/destinations/zurich",
    tags: ["Luxury Shopping", "Lake Views"],
  },
  {
    id: "geneva",
    name: "Geneva",
    country: "switzerland",
    image: "/images/geneva.webp",
    href: "/destinations/geneva",
    tags: ["Lake Escape", "Luxury Lifestyle"],
  },
  {
    id: "interlaken",
    name: "Interlaken",
    country: "switzerland",
    image: "/images/interlaken.webp",
    href: "/destinations/interlaken",
    tags: ["Mountain Adventure", "Scenic Views"],
  },
  {
    id: "lucerne",
    name: "Lucerne",
    country: "switzerland",
    image: "/images/lucerne.webp",
    href: "/destinations/lucerne",
    tags: ["Alpine Beauty", "Historic Charm"],
  },
  {
    id: "zermatt",
    name: "Zermatt",
    country: "switzerland",
    image: "/images/zermatt.webp",
    href: "/destinations/zermatt",
    tags: ["Mountain Escape", "Ski Adventure"],
  },

  // =====================================
  // AUSTRALIA
  // =====================================

  {
    id: "sydney",
    name: "Sydney",
    country: "australia",
    image: "/images/sydney.webp",
    href: "/destinations/sydney",
    tags: ["Iconic Landmarks", "Beach Lifestyle"],
  },
  {
    id: "melbourne",
    name: "Melbourne",
    country: "australia",
    image: "/images/melbourne.webp",
    href: "/destinations/melbourne",
    tags: ["Art & Culture", "Food Haven"],
  },
  {
    id: "brisbane",
    name: "Brisbane",
    country: "australia",
    image: "/images/brisbane.webp",
    href: "/destinations/brisbane",
    tags: ["River Views", "Outdoor Lifestyle"],
  },
  {
    id: "gold-coast",
    name: "Gold Coast",
    country: "australia",
    image: "/images/gold-coast.webp",
    href: "/destinations/gold-coast",
    tags: ["Beach Paradise", "Surfing Adventure"],
  },
  {
    id: "perth",
    name: "Perth",
    country: "australia",
    image: "/images/perth.webp",
    href: "/destinations/perth",
    tags: ["Coastal Escape", "Nature Retreat"],
  },

  // =====================================
  // SINGAPORE
  // =====================================

  {
    id: "marina-bay",
    name: "Marina Bay",
    country: "singapore",
    image: "/images/marina-bay.webp",
    href: "/destinations/marina-bay",
    tags: ["Luxury Lifestyle", "Iconic Skyline"],
  },
  {
    id: "sentosa",
    name: "Sentosa",
    country: "singapore",
    image: "/images/sentosa.webp",
    href: "/destinations/sentosa",
    tags: ["Island Escape", "Beach Paradise"],
  },
  {
    id: "orchard-road",
    name: "Orchard Road",
    country: "singapore",
    image: "/images/orchard-road.webp",
    href: "/destinations/orchard-road",
    tags: ["Luxury Shopping", "Urban Lifestyle"],
  },
  {
    id: "chinatown",
    name: "Chinatown",
    country: "singapore",
    image: "/images/chinatown.webp",
    href: "/destinations/chinatown",
    tags: ["Cultural Heritage", "Street Food"],
  },
  {
    id: "gardens-by-the-bay",
    name: "Gardens by the Bay",
    country: "singapore",
    image: "/images/gardens-by-the-bay.webp",
    href: "/destinations/gardens-by-the-bay",
    tags: ["Nature Wonders", "Iconic Attractions"],
  },

  // =====================================
  // CANADA
  // =====================================

  {
    id: "toronto",
    name: "Toronto",
    country: "canada",
    image: "/images/toronto.webp",
    href: "/destinations/toronto",
    tags: ["Modern City", "Iconic Landmarks"],
  },
  {
    id: "vancouver",
    name: "Vancouver",
    country: "canada",
    image: "/images/vancouver.webp",
    href: "/destinations/vancouver",
    tags: ["Mountain Views", "Coastal Charm"],
  },
  {
    id: "montreal",
    name: "Montreal",
    country: "canada",
    image: "/images/montreal.webp",
    href: "/destinations/montreal",
    tags: ["French Culture", "Historic Charm"],
  },
  {
    id: "banff",
    name: "Banff",
    country: "canada",
    image: "/images/banff.webp",
    href: "/destinations/banff",
    tags: ["Alpine Adventure", "Nature Paradise"],
  },
  {
    id: "niagara-falls",
    name: "Niagara Falls",
    country: "canada",
    image: "/images/niagara-falls.webp",
    href: "/destinations/niagara-falls",
    tags: ["Natural Wonders", "Scenic Views"],
  },

  // =====================================
  // SPAIN
  // =====================================

  {
    id: "barcelona",
    name: "Barcelona",
    country: "spain",
    image: "/images/barcelona.webp",
    href: "/destinations/barcelona",
    tags: ["Architecture", "Beach Lifestyle"],
  },
  {
    id: "madrid",
    name: "Madrid",
    country: "spain",
    image: "/images/madrid.webp",
    href: "/destinations/madrid",
    tags: ["Art & Culture", "Vibrant Nightlife"],
  },
  {
    id: "seville",
    name: "Seville",
    country: "spain",
    image: "/images/seville.webp",
    href: "/destinations/seville",
    tags: ["Historic Heritage", "Spanish Culture"],
  },
  {
    id: "valencia",
    name: "Valencia",
    country: "spain",
    image: "/images/valencia.webp",
    href: "/destinations/valencia",
    tags: ["Beach Escape", "Food Haven"],
  },
  {
    id: "granada",
    name: "Granada",
    country: "spain",
    image: "/images/granada.webp",
    href: "/destinations/granada",
    tags: ["Moorish Heritage", "Historic Beauty"],
  },
];
