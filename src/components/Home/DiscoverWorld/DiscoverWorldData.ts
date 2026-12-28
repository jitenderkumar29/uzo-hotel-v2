import { DiscoverCategory } from "./DiscoverWorld";


export const defaultCategories: DiscoverCategory[] = [
  {
    id: "cities",
    label: "Popular cities",
    icon: "/images/popular_cities.png",
    destinations: [
      { id: "hyderabad", name: "Hyderabad", image: "/images/hyderabad.png", href: "/" },
      { id: "kolkata", name: "Kolkata", image: "/images/kolkata.png", href: "/" },
      { id: "noida", name: "Noida", image: "/images/noida.png", href: "/" },
      { id: "chennai", name: "Chennai", image: "/images/chennai1.png", href: "/" },
      { id: "bangalore", name: "Bangalore", image: "/images/bangalore.png", href: "/" },
      { id: "ahmedabad", name: "Ahmedabad", image: "/images/ahmedabad1.png", href: "/" },
      { id: "gurgaon", name: "Gurgaon", image: "/images/gurgaon.png", href: "/" },
      { id: "new-delhi", name: "New Delhi", image: "/images/new_delhi.png", href: "/" },
      { id: "pune", name: "Pune", image: "/images/pune1.png", href: "/" },
      { id: "mumbai", name: "Mumbai", image: "/images/mumbai.png", href: "/" },
    ],
  },
  {
    id: "mountains",
    label: "Mountains",
    icon: "/images/mountains.png",
    destinations: [
      { id: "ooty", name: "Ooty", image: "/images/ootyMountains.png", href: "/" },
      { id: "shillong", name: "Shillong", image: "/images/shillong.png", href: "/" },
      { id: "katra", name: "Katra", image: "/images/katra.png", href: "/" },
      { id: "mussoorie", name: "Mussoorie", image: "/images/mussoorie.png", href: "/" },
      { id: "darjeeling", name: "Darjeeling", image: "/images/darjeeling.png", href: "/" },
      { id: "munnar", name: "Munnar", image: "/images/munnar.png", href: "/" },
      { id: "chikmagalur", name: "Chikmagalur", image: "/images/chikmagalur.png", href: "/" },
      { id: "shimla", name: "Shimla", image: "/images/shimla.png", href: "/" },
      { id: "coorg", name: "Coorg", image: "/images/coorg.png", href: "/" },
      { id: "srinagar", name: "Srinagar", image: "/images/srinagar.png", href: "/" },
    ],
  },
  {
    id: "pilgrims",
    label: "Pilgrims",
    icon: "/images/pilgrims.png",
    destinations: [
      { id: "shirdi", name: "Shirdi", image: "/images/shirdi.png", href: "/" },
      { id: "amritsar", name: "Amritsar", image: "/images/amritsar.png", href: "/" },
      { id: "puri", name: "Puri", image: "/images/puri.png", href: "/" },
      { id: "tirupati", name: "Tirupati", image: "/images/tirupati.png", href: "/" },
      { id: "madurai", name: "Madurai", image: "/images/madurai.png", href: "/" },
      { id: "haridwar", name: "Haridwar", image: "/images/haridwar.png", href: "/" },
      { id: "varanasi", name: "Varanasi", image: "/images/varanasi.png", href: "/" },
      { id: "vrindavan", name: "Vrindavan", image: "/images/vrindavan.png", href: "/" },
      { id: "somnath", name: "Somnath", image: "/images/somnath.png", href: "/" },
      { id: "ujjain", name: "Ujjain", image: "/images/ujjain.png", href: "/" },
    ],
  },
  {
    id: "beaches",
    label: "Beaches",
    icon: "/images/beaches.png",
    destinations: [
      { id: "goa", name: "Goa", image: "/images/goa.png", href: "/" },
      { id: "kochi", name: "Kochi", image: "/images/kochi.png", href: "/" },
      { id: "vizag", name: "Vizag", image: "/images/vizag.png", href: "/" },
      { id: "port-blair", name: "Port Blair", image: "/images/port_blair.png", href: "/" },
      { id: "pondicherry", name: "Pondicherry", image: "/images/pondicherry.png", href: "/" },
    ],
  },
  {
  id: "waterfalls",
  label: "Waterfalls",
  icon: "/images/waterfalls1.png",
  destinations: [
    { id: "jog-falls", name: "Jog Falls", image: "/images/jog_falls.png", href: "/" },
    { id: "dudhsagar", name: "Dudhsagar Falls", image: "/images/dudhsagar.png", href: "/" },
    { id: "athirappilly", name: "Athirappilly Falls", image: "/images/athirappilly.png", href: "/" },
    { id: "hogenakkal", name: "Hogenakkal Falls", image: "/images/hogenakkal.png", href: "/" },
    { id: "nohkalikai", name: "Nohkalikai Falls", image: "/images/nohkalikai.png", href: "/" },
    { id: "chitrakote", name: "Chitrakote Falls", image: "/images/chitrakote.png", href: "/" },
    { id: "dhuandhar", name: "Dhuandhar Falls", image: "/images/dhuandhar.png", href: "/" },
    { id: "shivanasamudra", name: "Shivanasamudra Falls", image: "/images/shivanasamudra.png", href: "/" },
    { id: "kempty", name: "Kempty Falls", image: "/images/kempty.png", href: "/" },
    { id: "bhagsu", name: "Bhagsu Waterfall", image: "/images/bhagsu.png", href: "/" },
  ],
},
{
  id: "heritage",
  label: "Heritage",
  icon: "/images/heritage1.png",
  destinations: [
    { id: "taj-mahal", name: "Taj Mahal", image: "/images/taj_mahal.png", href: "/" },
    { id: "red-fort", name: "Red Fort", image: "/images/red_fort.png", href: "/" },
    { id: "qutub-minar", name: "Qutub Minar", image: "/images/qutub_minar.png", href: "/" },
    { id: "hampi", name: "Hampi", image: "/images/hampi.png", href: "/" },
    { id: "khajuraho", name: "Khajuraho Temples", image: "/images/khajuraho.png", href: "/" },
    { id: "ajanta-caves", name: "Ajanta Caves", image: "/images/ajanta_caves.png", href: "/" },
    { id: "konark-sun-temple", name: "Konark Sun Temple", image: "/images/konark_sun_temple.png", href: "/" },
    { id: "amer-fort", name: "Amer Fort", image: "/images/amer_fort.png", href: "/" },
    { id: "sanchi-stupa", name: "Sanchi Stupa", image: "/images/sanchi_stupa.png", href: "/" },
    { id: "fatehpur-sikri", name: "Fatehpur Sikri", image: "/images/fatehpur_sikri.png", href: "/" },
  ],
},
];


export const internationalCategories: DiscoverCategory[] = [
  {
    id: "international-cities",
    label: "Popular Cities",
    icon: "/images/popular_cities.png",
    destinations: [
      { id: "paris", name: "Paris", image: "/images/paris.png", href: "/" },
      { id: "london", name: "London", image: "/images/london.png", href: "/" },
      { id: "dubai", name: "Dubai", image: "/images/dubai.png", href: "/" },
      { id: "singapore", name: "Singapore", image: "/images/singapore.png", href: "/" },
      { id: "new-york", name: "New York", image: "/images/new_york.png", href: "/" },
      { id: "tokyo", name: "Tokyo", image: "/images/tokyo.png", href: "/" },
      { id: "rome", name: "Rome", image: "/images/rome.png", href: "/" },
      { id: "barcelona", name: "Barcelona", image: "/images/barcelona.png", href: "/" },
      { id: "istanbul", name: "Istanbul", image: "/images/istanbul.png", href: "/" },
      { id: "amsterdam", name: "Amsterdam", image: "/images/amsterdam.png", href: "/" },
    ],
  },
];

