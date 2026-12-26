import React, { useState, useMemo, useEffect } from 'react';
import { 
  Car, 
  Bike, 
  Search, 
  Filter, 
  ShieldCheck, 
  Gauge, 
  Calendar, 
  Fuel, 
  Layers, 
  ChevronRight, 
  ChevronLeft,
  Phone, 
  Mail, 
  MapPin, 
  Sparkles, 
  X, 
  Calculator, 
  CheckCircle, 
  ArrowUpDown, 
  Clock, 
  CreditCard,
  Send,
  Star,
  Info,
  Zap,
  SlidersHorizontal
} from 'lucide-react';

// ==========================================
// 1. GENERATEUR DE CATALOGUE (1,850 VÉHICULES)
// ==========================================

const CAR_BRANDS = [
  { brand: 'Porsche', models: ['911 Carrera', '911 GT3 RS', 'Taycan Turbo S', 'Panamera GTS', 'Cayenne Coupé', '718 Cayman GT4'], type: 'Luxe / Sport' },
  { brand: 'BMW', models: ['M3 Competition', 'M4 Coupé', 'M5 CS', 'M8 Gran Coupé', 'X5 M Competition', 'i7 M70'], type: 'Premium' },
  { brand: 'Mercedes-Benz', models: ['AMG GT 63 S', 'C 63 S AMG', 'G 63 AMG', 'EQS 580', 'S 500 4MATIC', 'SL 63 AMG'], type: 'Luxe / Sport' },
  { brand: 'Audi', models: ['RS6 Avant', 'RS7 Sportback', 'RS e-tron GT', 'R8 V10 Performance', 'RSQ8', 'S5 Sportback'], type: 'Premium' },
  { brand: 'Ferrari', models: ['F8 Tributo', 'SF90 Stradale', '296 GTB', '812 GTS', 'Roma', 'Purosangue'], type: 'Luxe / Sport' },
  { brand: 'Lamborghini', models: ['Huracán Tecnica', 'Aventador SVJ', 'Urus Performante', 'Revuelto'], type: 'Luxe / Sport' },
  { brand: 'Toyota', models: ['GR Supra', 'GR Yaris', 'Land Cruiser 300', 'RAV4 Hybrid', 'Camry TRD'], type: 'Entrée de gamme' },
  { brand: 'Tesla', models: ['Model S Plaid', 'Model X Plaid', 'Model 3 Performance', 'Model Y Performance', 'Cyberbeast'], type: 'Premium' },
  { brand: 'Aston Martin', models: ['Vantage V8', 'DB12 Coupé', 'DBS Superleggera', 'DBX 707'], type: 'Luxe / Sport' }
];

const BIKE_BRANDS = [
  { brand: 'Ducati', models: ['Panigale V4 S', 'Streetfighter V4 SP2', 'Multistrada V4 Pikes Peak', 'Monster SP', 'Diavel V4', 'Hypermotard 698'], type: 'Luxe / Sport' },
  { brand: 'Kawasaki', models: ['Ninja H2 Carbon', 'Ninja ZX-10RR', 'Z H2 SE', 'Ninja 1000SX', 'Z900 SE', 'ZX-6R'], type: 'Luxe / Sport' },
  { brand: 'BMW Motorrad', models: ['M 1000 RR', 'S 1000 RR', 'M 1000 R', 'R 1250 GS Adventure', 'R 1300 GS', 'K 1600 GT'], type: 'Premium' },
  { brand: 'Yamaha', models: ['YZF-R1M', 'YZF-R7', 'MT-10 SP', 'MT-09 SP', 'TÉNÉRÉ 700 Rally', 'Tracer 9 GT+'], type: 'Premium' },
  { brand: 'Honda', models: ['CBR1000RR-R Fireblade SP', 'CB1000R Black Edition', 'CRF1100L Africa Twin', 'Gold Wing Tour'], type: 'Premium' },
  { brand: 'KTM', models: ['1290 Super Duke R EVO', '890 Duke GP', '1290 Super Adventure S', 'RC 390'], type: 'Premium' },
  { brand: 'Harley-Davidson', models: ['CVO Road Glide', 'Sportster S', 'Pan America 1250 Special', 'Low Rider ST'], type: 'Luxe / Sport' },
  { brand: 'Aprilia', models: ['RSV4 Factory', 'Tuono V4 Factory', 'RS 660 Extrema', 'Tuareg 660'], type: 'Luxe / Sport' }
];

// Dictionnaires d'images thématiques haute définition Unsplash par marque
const BRAND_IMAGE_BANKS = {
  // Voitures
  'Porsche': [
    'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e',
    'https://images.unsplash.com/photo-1503376780353-7e6692767b70',
    'https://images.unsplash.com/photo-1611821064430-0d40291d0f0d',
    'https://images.unsplash.com/photo-1580273916550-e323be2ae537'
  ],
  'BMW': [
    'https://images.unsplash.com/photo-1555215695-3004980ad54e',
    'https://images.unsplash.com/photo-1556189250-72ba954cfc2b',
    'https://images.unsplash.com/photo-1523983388277-336a66bf9bcd',
    'https://images.unsplash.com/photo-1549399542-7e3f8b79c341'
  ],
  'Mercedes-Benz': [
    'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8',
    'https://images.unsplash.com/photo-1617814076367-b759c7d7e738',
    'https://images.unsplash.com/photo-1563720223185-11003d516935',
    'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2'
  ],
  'Audi': [
    'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a',
    'https://images.unsplash.com/photo-1606152421802-db97b9c7a11b',
    'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd'
  ],
  'Ferrari': [
    'https://images.unsplash.com/photo-1583121274602-3e2820c69888',
    'https://images.unsplash.com/photo-1592198084033-aade902d1aae',
    'https://images.unsplash.com/photo-1617788138017-80ad40651399'
  ],
  'Lamborghini': [
    'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a',
    'https://images.unsplash.com/photo-1511919884226-fd3cad34687c',
    'https://images.unsplash.com/photo-1621135802920-133df287f89c'
  ],
  'Toyota': [
    'https://images.unsplash.com/photo-1629897048514-3dd7414fe72a',
    'https://images.unsplash.com/photo-1559416523-140ddc3d238c'
  ],
  'Tesla': [
    'https://images.unsplash.com/photo-1560958089-b8a1929cea89',
    'https://images.unsplash.com/photo-1617788138017-80ad40651399'
  ],
  'Aston Martin': [
    'https://images.unsplash.com/photo-1600793575654-910699b5e4d4',
    'https://images.unsplash.com/photo-1627454820516-dc767bcb4d3e'
  ],

  // Motos
  'Ducati': [
    'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87',
    'https://images.unsplash.com/photo-1558981806-ec527fa84c39',
    'https://images.unsplash.com/photo-1609630875171-b1321377ee65'
  ],
  'Kawasaki': [
    'https://images.unsplash.com/photo-1591637333184-19aa84b3e01f',
    'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87'
  ],
  'BMW Motorrad': [
    'https://images.unsplash.com/photo-1558981403-c5f9899a28bc',
    'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87'
  ],
  'Yamaha': [
    'https://images.unsplash.com/photo-1558981806-ec527fa84c39',
    'https://images.unsplash.com/photo-1591637333184-19aa84b3e01f'
  ],
  'Honda': [
    'https://images.unsplash.com/photo-1609630875171-b1321377ee65',
    'https://images.unsplash.com/photo-1558981403-c5f9899a28bc'
  ],
  'KTM': [
    'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87',
    'https://images.unsplash.com/photo-1591637333184-19aa84b3e01f'
  ],
  'Harley-Davidson': [
    'https://images.unsplash.com/photo-1558981403-c5f9899a28bc',
    'https://images.unsplash.com/photo-1609630875171-b1321377ee65'
  ],
  'Aprilia': [
    'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87',
    'https://images.unsplash.com/photo-1558981806-ec527fa84c39'
  ]
};

const DEFAULT_CAR_IMG = 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=800&q=80';
const DEFAULT_BIKE_IMG = 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=800&q=80';

// Générateur d'URL unique Unsplash avec signature dynamique
function getUniqueVehicleImage(brand, index, type) {
  const bank = BRAND_IMAGE_BANKS[brand] || (type === 'car' ? [DEFAULT_CAR_IMG] : [DEFAULT_BIKE_IMG]);
  const baseUrl = bank[index % bank.length];
  // Utilisation de sig=${index} pour forcer la délivrance d'un cliché distinct par Unsplash
  return `${baseUrl}?auto=format&fit=crop&w=800&q=80&sig=${index + 1}`;
}

const FUEL_TYPES_CAR = ['Essence', 'Hybride Rechargeable', 'Électrique', 'Diesel Mild-Hybrid'];
const FUEL_TYPES_BIKE = ['Essence SP98', 'Essence SP95-E10'];

// Fonction de génération exacte (250 Cars New, 300 Cars Used, 600 Bikes New, 700 Bikes Used = 1,850 items)
function generateVehicleCatalog() {
  const catalog = [];
  let idCounter = 1;

  const createEntries = (count, type, condition) => {
    const isCar = type === 'car';
    const brandPool = isCar ? CAR_BRANDS : BIKE_BRANDS;

    for (let i = 0; i < count; i++) {
      const brandData = brandPool[i % brandPool.length];
      const modelName = brandData.models[i % brandData.models.length];
      
      // Image unique générée grâce à la signature dynamique et à la banque de la marque
      const image = getUniqueVehicleImage(brandData.brand, idCounter, type);
      const isNew = condition === 'Neuf';

      const year = isNew ? (2024 + (i % 2 === 0 ? 0 : 1)) : (2015 + (i % 9));
      const mileage = isNew ? Math.floor(Math.random() * 250) + 10 : Math.floor(Math.random() * 45000) + 1500;
      
      let basePrice = isCar ? 45000 + ((i * 137) % 285000) : 12000 + ((i * 83) % 48000);
      if (!isNew) basePrice = Math.round(basePrice * 0.62);

      const fuel = isCar ? FUEL_TYPES_CAR[i % FUEL_TYPES_CAR.length] : FUEL_TYPES_BIKE[i % FUEL_TYPES_BIKE.length];
      const transmission = isCar 
        ? (i % 4 === 0 ? 'Manuelle 6 Vitesses' : 'Automatique Double Débrayage') 
        : (i % 3 === 0 ? 'Manuelle avec Shifter Pro' : 'Manuelle 6 Vitesses');
      
      const powerHp = isCar ? 300 + ((i * 17) % 520) : 110 + ((i * 7) % 130);

      const vehicleId = `veh-${idCounter}`;

      catalog.push({
        id: vehicleId,
        name: `${brandData.brand} ${modelName}`,
        brand: brandData.brand,
        type: type, // 'car' | 'bike'
        condition: condition, // 'Neuf' | 'Occasion'
        price: basePrice,
        year: year,
        mileage: mileage,
        fuel: fuel,
        transmission: transmission,
        category: brandData.type,
        power: `${powerHp} ch`,
        engine: isCar ? `${(2.0 + (i % 4) * 0.8).toFixed(1)}L ${i % 2 === 0 ? 'Turbo' : 'V8 Bi-Turbo'}` : `${600 + (i % 6) * 150} cc`,
        image: image,
        gallery: [
          image,
          getUniqueVehicleImage(brandData.brand, idCounter + 2000, type),
          getUniqueVehicleImage(brandData.brand, idCounter + 4000, type)
        ],
        description: `Modèle d'exception ${brandData.brand} ${modelName} (${condition}) révisé en concession avec carnet d'entretien à jour et garantie intégrale Youssef Motors.`,
        features: [
          'Garantie Constructeur / Premium 24 Mois',
          'Système d\'échappement Sport',
          'Aide au pilotage & ABS Pro',
          'Finition Carbone & Intérieur Sur-Mesure',
          'Dernier service effectué'
        ]
      });

      idCounter++;
    }
  };

  createEntries(250, 'car', 'Neuf');
  createEntries(300, 'car', 'Occasion');
  createEntries(600, 'bike', 'Neuf');
  createEntries(700, 'bike', 'Occasion');

  return catalog;
}

const ALL_VEHICLES = generateVehicleCatalog();

const ALL_BRANDS = ['Toutes', ...Array.from(new Set(ALL_VEHICLES.map(v => v.brand)))].sort();
const CATEGORIES = ['Toutes', 'Luxe / Sport', 'Premium', 'Entrée de gamme'];

const formatPrice = (price) => {
  return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(price);
};

// ==========================================
// 2. COMPOSANT PRINCIPAL (APP)
// ==========================================
export default function App() {
  const [activeTab, setActiveTab] = useState('home'); // 'home', 'catalog', 'simulation', 'contact'
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [bookingVehicle, setBookingVehicle] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  // State Filtres Catalogue
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all'); // 'all', 'car', 'bike'
  const [conditionFilter, setConditionFilter] = useState('all'); // 'all', 'Neuf', 'Occasion'
  const [brandFilter, setBrandFilter] = useState('Toutes');
  const [categoryFilter, setCategoryFilter] = useState('Toutes');
  const [maxPrice, setMaxPrice] = useState(350000);
  const [maxMileage, setMaxMileage] = useState(50000);
  const [sortBy, setSortBy] = useState('newest');

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 24;

  // Calcul dynamique des filtres avec comptages
  const filteredVehicles = useMemo(() => {
    return ALL_VEHICLES.filter((v) => {
      const matchSearch = v.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          v.brand.toLowerCase().includes(searchQuery.toLowerCase());
      const matchType = typeFilter === 'all' || v.type === typeFilter;
      const matchCondition = conditionFilter === 'all' || v.condition === conditionFilter;
      const matchBrand = brandFilter === 'Toutes' || v.brand === brandFilter;
      const matchCategory = categoryFilter === 'Toutes' || v.category === categoryFilter;
      const matchPrice = v.price <= maxPrice;
      const matchKm = v.mileage <= maxMileage;

      return matchSearch && matchType && matchCondition && matchBrand && matchCategory && matchPrice && matchKm;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'mileage-asc') return a.mileage - b.mileage;
      if (sortBy === 'newest') return b.year - a.year;
      return 0;
    });
  }, [searchQuery, typeFilter, conditionFilter, brandFilter, categoryFilter, maxPrice, maxMileage, sortBy]);

  // Re-initialiser la page à 1 quand les filtres changent
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, typeFilter, conditionFilter, brandFilter, categoryFilter, maxPrice, maxMileage, sortBy]);

  // Items de la page courante
  const totalPages = Math.ceil(filteredVehicles.length / ITEMS_PER_PAGE) || 1;
  const paginatedVehicles = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredVehicles.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredVehicles, currentPage]);

  const handleOpenCatalog = (type = 'all', condition = 'all') => {
    setTypeFilter(type);
    setConditionFilter(condition);
    setActiveTab('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-amber-400 selection:text-black">
      
      {/* NOTIFICATION TOAST */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 px-5 py-4 rounded-xl shadow-2xl font-bold border border-amber-300 animate-bounce">
          <CheckCircle className="w-6 h-6 shrink-0" />
          <span className="text-sm md:text-base">{toastMessage}</span>
        </div>
      )}

      {/* HEADER / NAVIGATION */}
      <header className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo Brand */}
          <div 
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform">
              <Sparkles className="w-6 h-6 text-slate-950" />
            </div>
            <div>
              <span className="text-xl font-black tracking-wider bg-gradient-to-r from-white via-slate-100 to-amber-400 bg-clip-text text-transparent">
                YOUSSEF
              </span>
              <span className="text-xs block text-amber-400 font-bold tracking-widest uppercase">
                MOTORS • 1,850 VEHICLES
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-1 bg-slate-900/80 p-1.5 rounded-full border border-slate-800">
            <button
              onClick={() => setActiveTab('home')}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
                activeTab === 'home' ? 'bg-amber-400 text-slate-950 shadow-md' : 'text-slate-300 hover:text-white'
              }`}
            >
              Accueil
            </button>
            <button
              onClick={() => setActiveTab('catalog')}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
                activeTab === 'catalog' ? 'bg-amber-400 text-slate-950 shadow-md' : 'text-slate-300 hover:text-white'
              }`}
            >
              Catalogue ({ALL_VEHICLES.length})
            </button>
            <button
              onClick={() => setActiveTab('simulation')}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
                activeTab === 'simulation' ? 'bg-amber-400 text-slate-950 shadow-md' : 'text-slate-300 hover:text-white'
              }`}
            >
              Financement
            </button>
            <button
              onClick={() => setActiveTab('contact')}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
                activeTab === 'contact' ? 'bg-amber-400 text-slate-950 shadow-md' : 'text-slate-300 hover:text-white'
              }`}
            >
              Contact & Devis
            </button>
          </nav>

          {/* Quick CTA */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setBookingVehicle(ALL_VEHICLES[0])}
              className="hidden lg:flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 hover:bg-amber-400 hover:text-slate-950 text-xs font-bold transition-all shadow-md"
            >
              <Phone className="w-4 h-4" />
              <span>Essai Privé</span>
            </button>
          </div>
        </div>

        {/* Mobile Bar */}
        <div className="md:hidden flex justify-around bg-slate-900 border-t border-slate-800 py-2.5 px-2 text-xs">
          <button onClick={() => setActiveTab('home')} className={`px-3 py-1 rounded-lg ${activeTab === 'home' ? 'bg-amber-400 text-slate-950 font-bold' : 'text-slate-400'}`}>Accueil</button>
          <button onClick={() => setActiveTab('catalog')} className={`px-3 py-1 rounded-lg ${activeTab === 'catalog' ? 'bg-amber-400 text-slate-950 font-bold' : 'text-slate-400'}`}>Catalogue (1,850)</button>
          <button onClick={() => setActiveTab('simulation')} className={`px-3 py-1 rounded-lg ${activeTab === 'simulation' ? 'bg-amber-400 text-slate-950 font-bold' : 'text-slate-400'}`}>Finance</button>
          <button onClick={() => setActiveTab('contact')} className={`px-3 py-1 rounded-lg ${activeTab === 'contact' ? 'bg-amber-400 text-slate-950 font-bold' : 'text-slate-400'}`}>Contact</button>
        </div>
      </header>

      {/* CONTENU PRINCIPAL */}
      <main className="pb-16">

        {/* ========================================== */}
        {/* TAB 1: ACCUEIL                             */}
        {/* ========================================== */}
        {activeTab === 'home' && (
          <div>
            {/* HERO HERO SECTION */}
            <section className="relative overflow-hidden pt-12 pb-24 md:pt-20 md:pb-32 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 border-b border-slate-800">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-amber-500/10 blur-[130px] rounded-full pointer-events-none" />
              
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid lg:grid-cols-12 gap-12 items-center">
                  
                  <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 border border-amber-500/30 text-amber-400 text-xs font-extrabold uppercase tracking-widest">
                      <Zap className="w-4 h-4 fill-amber-400" />
                      1,850 Véhicules d'Exception Certifiés
                    </div>

                    <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-tight">
                      L'Auto & Moto Prestige <br className="hidden sm:inline" />
                      <span className="bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-500 bg-clip-text text-transparent">
                        Youssef Motors
                      </span>
                    </h1>

                    <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto lg:mx-0">
                      Explorez le plus grand catalogue de supercars, berlines haut de gamme et hyperbikes neuves et d'occasion en Europe.
                    </p>

                    {/* Quick Access Badges Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-left">
                      <button 
                        onClick={() => handleOpenCatalog('car', 'Neuf')}
                        className="p-3 bg-slate-900 border border-slate-800 hover:border-amber-400 rounded-xl transition-all"
                      >
                        <span className="block text-amber-400 font-black text-lg">250</span>
                        <span className="text-[11px] text-slate-300 font-semibold">Voitures Neuves</span>
                      </button>
                      <button 
                        onClick={() => handleOpenCatalog('car', 'Occasion')}
                        className="p-3 bg-slate-900 border border-slate-800 hover:border-amber-400 rounded-xl transition-all"
                      >
                        <span className="block text-amber-400 font-black text-lg">300</span>
                        <span className="text-[11px] text-slate-300 font-semibold">Voitures Occasion</span>
                      </button>
                      <button 
                        onClick={() => handleOpenCatalog('bike', 'Neuf')}
                        className="p-3 bg-slate-900 border border-slate-800 hover:border-amber-400 rounded-xl transition-all"
                      >
                        <span className="block text-amber-400 font-black text-lg">600</span>
                        <span className="text-[11px] text-slate-300 font-semibold">Motos Neuves</span>
                      </button>
                      <button 
                        onClick={() => handleOpenCatalog('bike', 'Occasion')}
                        className="p-3 bg-slate-900 border border-slate-800 hover:border-amber-400 rounded-xl transition-all"
                      >
                        <span className="block text-amber-400 font-black text-lg">700</span>
                        <span className="text-[11px] text-slate-300 font-semibold">Motos Occasion</span>
                      </button>
                    </div>

                    {/* Main Actions */}
                    <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                      <button 
                        onClick={() => setActiveTab('catalog')}
                        className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-slate-950 font-black text-sm uppercase tracking-wider flex items-center justify-center gap-3 shadow-lg shadow-amber-500/25 transition-transform hover:scale-105"
                      >
                        <Search className="w-5 h-5" />
                        <span>Accéder aux 1,850 Véhicules</span>
                      </button>
                    </div>

                  </div>

                  {/* Featured Hero Card */}
                  <div className="lg:col-span-5 relative">
                    <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 shadow-2xl group">
                      <img 
                        src={ALL_VEHICLES[0].image} 
                        alt={ALL_VEHICLES[0].name} 
                        className="w-full h-80 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                      <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-slate-950/90 backdrop-blur-md border border-slate-800">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <span className="px-2 py-0.5 rounded bg-amber-400 text-slate-950 text-[10px] font-black uppercase">
                              Véhicule du Jour
                            </span>
                            <h3 className="text-base font-bold text-white mt-1">{ALL_VEHICLES[0].name}</h3>
                          </div>
                          <span className="text-base font-black text-amber-400">{formatPrice(ALL_VEHICLES[0].price)}</span>
                        </div>
                        <button 
                          onClick={() => setSelectedVehicle(ALL_VEHICLES[0])}
                          className="w-full py-2 bg-slate-800 hover:bg-amber-400 hover:text-slate-950 text-slate-200 text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-2"
                        >
                          <span>Consulter la Fiche</span>
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </section>

            {/* SELECTION RAPIDE ET APERÇU */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
              
              <div className="flex justify-between items-end">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-white">Nouveautés du Stock</h2>
                  <p className="text-slate-400 text-sm mt-1">Aperçu rapide parmi nos 1,850 modèles disponibles.</p>
                </div>
                <button 
                  onClick={() => setActiveTab('catalog')}
                  className="text-amber-400 hover:underline font-bold text-xs flex items-center gap-1"
                >
                  <span>Voir les 1,850 véhicules</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {ALL_VEHICLES.slice(0, 8).map((vehicle) => (
                  <VehicleCard 
                    key={vehicle.id} 
                    vehicle={vehicle} 
                    onSelect={() => setSelectedVehicle(vehicle)}
                    onBook={() => setBookingVehicle(vehicle)}
                  />
                ))}
              </div>

            </section>
          </div>
        )}

        {/* ========================================== */}
        {/* TAB 2: CATALOGUE AVEC 1,850 VÉHICULES     */}
        {/* ========================================== */}
        {activeTab === 'catalog' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            
            {/* Header Catalogue */}
            <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
              <div>
                <h1 className="text-3xl font-black text-white flex items-center gap-3">
                  <span>Catalogue Officiel</span>
                  <span className="text-xs px-3 py-1 bg-amber-400 text-slate-950 rounded-full font-black">
                    {filteredVehicles.length.toLocaleString()} trouvés
                  </span>
                </h1>
                <p className="text-slate-400 text-xs mt-1">
                  Base de données complète : 250 voitures neuves, 300 d'occasion, 600 motos neuves, 700 motos d'occasion.
                </p>
              </div>

              {/* Counter Badges Summary */}
              <div className="flex flex-wrap gap-2 text-[11px] font-bold">
                <span className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300">
                  Voitures: <span className="text-amber-400">{ALL_VEHICLES.filter(v => v.type === 'car').length}</span>
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300">
                  Motos: <span className="text-amber-400">{ALL_VEHICLES.filter(v => v.type === 'bike').length}</span>
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300">
                  Neufs: <span className="text-amber-400">{ALL_VEHICLES.filter(v => v.condition === 'Neuf').length}</span>
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300">
                  Occasion: <span className="text-amber-400">{ALL_VEHICLES.filter(v => v.condition === 'Occasion').length}</span>
                </span>
              </div>
            </div>

            {/* BARRE DE RECHERCHE ET FILTRES MULTI-CRITÈRES */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 mb-8 space-y-5 shadow-xl">
              
              {/* Ligne 1: Recherche & Tri */}
              <div className="grid md:grid-cols-12 gap-4">
                <div className="md:col-span-7 relative">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Rechercher parmi 1,850 modèles (ex: Porsche GT3, Ducati V4, BMW M3...)"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 transition-colors"
                  />
                  {searchQuery && (
                    <button 
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="md:col-span-5 flex items-center gap-2">
                  <ArrowUpDown className="w-5 h-5 text-amber-400 shrink-0" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full py-3 px-4 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-amber-400 cursor-pointer"
                  >
                    <option value="newest">Tri : Récent / Année</option>
                    <option value="price-asc">Tri : Prix Croissant</option>
                    <option value="price-desc">Tri : Prix Décroissant</option>
                    <option value="mileage-asc">Tri : Kilométrage Faible</option>
                  </select>
                </div>
              </div>

              {/* Ligne 2: Sub-tabs Type & Condition */}
              <div className="flex flex-wrap gap-4 pt-3 border-t border-slate-800 justify-between items-center">
                
                {/* Type Tab */}
                <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800">
                  <button
                    onClick={() => setTypeFilter('all')}
                    className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      typeFilter === 'all' ? 'bg-amber-400 text-slate-950' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Tous (1,850)
                  </button>
                  <button
                    onClick={() => setTypeFilter('car')}
                    className={`px-4 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                      typeFilter === 'car' ? 'bg-amber-400 text-slate-950' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Car className="w-3.5 h-3.5" />
                    Voitures (550)
                  </button>
                  <button
                    onClick={() => setTypeFilter('bike')}
                    className={`px-4 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                      typeFilter === 'bike' ? 'bg-amber-400 text-slate-950' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Bike className="w-3.5 h-3.5" />
                    Motos (1,300)
                  </button>
                </div>

                {/* Condition Tab */}
                <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800">
                  <button
                    onClick={() => setConditionFilter('all')}
                    className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      conditionFilter === 'all' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Neuf & Occasion
                  </button>
                  <button
                    onClick={() => setConditionFilter('Neuf')}
                    className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      conditionFilter === 'Neuf' ? 'bg-slate-800 text-amber-400' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Neufs Uniquement
                  </button>
                  <button
                    onClick={() => setConditionFilter('Occasion')}
                    className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      conditionFilter === 'Occasion' ? 'bg-slate-800 text-amber-400' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Occasion Uniquement
                  </button>
                </div>

              </div>

              {/* Ligne 3: Dropdowns & Sliders */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-1">
                
                {/* Brand Selector */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Marque ({ALL_BRANDS.length - 1})</label>
                  <select
                    value={brandFilter}
                    onChange={(e) => setBrandFilter(e.target.value)}
                    className="w-full py-2 px-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:border-amber-400"
                  >
                    {ALL_BRANDS.map(b => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>

                {/* Category Selector */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Gamme</label>
                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="w-full py-2 px-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:border-amber-400"
                  >
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>

                {/* Price Slider */}
                <div>
                  <div className="flex justify-between text-[11px] font-bold text-slate-400 mb-1">
                    <span>Prix Max</span>
                    <span className="text-amber-400">{formatPrice(maxPrice)}</span>
                  </div>
                  <input
                    type="range"
                    min={10000}
                    max={350000}
                    step={5000}
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full accent-amber-400 bg-slate-950 cursor-pointer"
                  />
                </div>

                {/* Km Slider */}
                <div>
                  <div className="flex justify-between text-[11px] font-bold text-slate-400 mb-1">
                    <span>Kilométrage Max</span>
                    <span className="text-amber-400">{maxMileage.toLocaleString()} km</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={50000}
                    step={1000}
                    value={maxMileage}
                    onChange={(e) => setMaxMileage(Number(e.target.value))}
                    className="w-full accent-amber-400 bg-slate-950 cursor-pointer"
                  />
                </div>

              </div>

              {/* Reset Filter Button */}
              <div className="flex justify-end pt-1">
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setTypeFilter('all');
                    setConditionFilter('all');
                    setBrandFilter('Toutes');
                    setCategoryFilter('Toutes');
                    setMaxPrice(350000);
                    setMaxMileage(50000);
                    setSortBy('newest');
                  }}
                  className="text-xs text-slate-400 hover:text-amber-400 underline cursor-pointer"
                >
                  Réinitialiser tous les filtres
                </button>
              </div>

            </div>

            {/* GRILLE VÉHICULES PAGINÉE */}
            <div className="space-y-6">
              
              {paginatedVehicles.length === 0 ? (
                <div className="text-center py-20 bg-slate-900/50 border border-slate-800 rounded-2xl space-y-3">
                  <Info className="w-12 h-12 text-slate-500 mx-auto" />
                  <h3 className="text-lg font-bold text-white">Aucun véhicule ne répond à ces critères</h3>
                  <p className="text-slate-400 text-xs">Veuillez ajuster les filtres de recherche ou réinitialiser.</p>
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {paginatedVehicles.map((vehicle) => (
                    <VehicleCard 
                      key={vehicle.id} 
                      vehicle={vehicle} 
                      onSelect={() => setSelectedVehicle(vehicle)}
                      onBook={() => setBookingVehicle(vehicle)}
                    />
                  ))}
                </div>
              )}

              {/* PAGINATION NUMÉRIQUE AVANCÉE */}
              {totalPages > 1 && (
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-800">
                  <div className="text-xs text-slate-400">
                    Affichage de <span className="text-white font-bold">{((currentPage - 1) * ITEMS_PER_PAGE) + 1}</span> à{' '}
                    <span className="text-white font-bold">
                      {Math.min(currentPage * ITEMS_PER_PAGE, filteredVehicles.length)}
                    </span>{' '}
                    sur <span className="text-amber-400 font-bold">{filteredVehicles.length.toLocaleString()}</span> résultats
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                      className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-800"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>

                    <span className="text-xs font-bold text-slate-200 px-3 py-1.5 bg-slate-900 rounded-lg border border-slate-800">
                      Page {currentPage} / {totalPages}
                    </span>

                    <button
                      onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                      disabled={currentPage === totalPages}
                      className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-800"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

            </div>

          </div>
        )}

        {/* ========================================== */}
        {/* TAB 3: SIMULATEUR DE FINANCEMENT           */}
        {/* ========================================== */}
        {activeTab === 'simulation' && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center mb-10">
              <div className="w-14 h-14 bg-amber-400/10 border border-amber-400/30 rounded-2xl flex items-center justify-center text-amber-400 mx-auto mb-4">
                <Calculator className="w-8 h-8" />
              </div>
              <h1 className="text-3xl font-black text-white">Simulateur LOA & Crédit Prestige</h1>
              <p className="text-slate-400 text-xs mt-2 max-w-xl mx-auto">
                Calculez en temps réel votre mensualité personnalisée sur l'ensemble de nos 1,850 véhicules.
              </p>
            </div>

            <FinancingCalculator vehicles={ALL_VEHICLES} onBook={setBookingVehicle} />
          </div>
        )}

        {/* ========================================== */}
        {/* TAB 4: CONTACT & DEMANDE DE DEVIS         */}
        {/* ========================================== */}
        {activeTab === 'contact' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid lg:grid-cols-12 gap-12">
              
              <div className="lg:col-span-5 space-y-8">
                <div>
                  <h1 className="text-3xl font-black text-white">Showroom & Service VIP</h1>
                  <p className="text-slate-400 text-xs mt-2">
                    L'équipe Youssef Motors est à votre entière disposition pour vous accompagner dans l'acquisition de votre véhicule.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-900 border border-slate-800">
                    <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-white text-xs">Adresse Showroom Principal</h4>
                      <p className="text-xs text-slate-400 mt-0.5">125 Avenue des Champs-Élysées, 75008 Paris, France</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-900 border border-slate-800">
                    <Phone className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-white text-xs">Ligne Directe / WhatsApp VIP</h4>
                      <p className="text-xs text-slate-400 mt-0.5">+33 (0)1 42 68 00 00</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-900 border border-slate-800">
                    <Mail className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-white text-xs">Email Conciergerie</h4>
                      <p className="text-xs text-slate-400 mt-0.5">contact@youssef-motors.com</p>
                    </div>
                  </div>
                </div>

                <div className="p-6 rounded-xl bg-gradient-to-br from-slate-900 to-slate-950 border border-amber-400/20">
                  <div className="flex items-center gap-2 text-amber-400 font-bold text-xs mb-2">
                    <Star className="w-4 h-4 fill-amber-400" />
                    <span>Mandat de Recherche Personnalisé</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Vous recherchez une configuration rare introuvable dans nos 1,850 offres ? Nos sourceurs internationaux dénichent le véhicule de vos rêves sous 14 jours.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 bg-slate-900 border border-slate-800 p-8 rounded-2xl">
                <h3 className="text-xl font-bold text-white mb-6">Demande de Devis ou d'Information</h3>
                
                <form onSubmit={(e) => {
                  e.preventDefault();
                  showToast('Votre message a été transmis à la conciergerie. Un conseiller vous rappelle dans l’heure.');
                  e.target.reset();
                }} className="space-y-4">

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1">Prénom & Nom</label>
                      <input required type="text" placeholder="Alexandre Dupont" className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:border-amber-400 outline-none" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1">Téléphone</label>
                      <input required type="tel" placeholder="+33 6 00 00 00 00" className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:border-amber-400 outline-none" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Adresse Email</label>
                    <input required type="email" placeholder="alexandre@example.com" className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:border-amber-400 outline-none" />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Message ou Spécifications</label>
                    <textarea required rows={4} placeholder="Détaillez votre demande ou le modèle ciblé parmi nos 1,850 véhicules..." className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:border-amber-400 outline-none" />
                  </div>

                  <button type="submit" className="w-full py-4 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2">
                    <Send className="w-4 h-4" />
                    <span>Envoyer à la Conciergerie</span>
                  </button>

                </form>
              </div>

            </div>
          </div>
        )}

      </main>

      {/* FOOTER */}
      <footer className="bg-slate-950 border-t border-slate-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-amber-400 flex items-center justify-center text-slate-950">
                  <Sparkles className="w-5 h-5" />
                </div>
                <span className="font-black text-white text-base tracking-wider">YOUSSEF MOTORS</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Stock record certifié : 250 voitures neuves, 300 d'occasion, 600 motos neuves et 700 motos d'occasion.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Naviguer</h4>
              <ul className="space-y-2 text-xs text-slate-400">
                <li><button onClick={() => setActiveTab('home')} className="hover:text-amber-400">Accueil Prestige</button></li>
                <li><button onClick={() => setActiveTab('catalog')} className="hover:text-amber-400">Stock 1,850 Véhicules</button></li>
                <li><button onClick={() => setActiveTab('simulation')} className="hover:text-amber-400">Calculateur LOA / Crédit</button></li>
                <li><button onClick={() => setActiveTab('contact')} className="hover:text-amber-400">Contact Conciergerie</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Catégories Directes</h4>
              <ul className="space-y-2 text-xs text-slate-400">
                <li><button onClick={() => handleOpenCatalog('car', 'Neuf')} className="hover:text-amber-400">250 Voitures Neuves</button></li>
                <li><button onClick={() => handleOpenCatalog('car', 'Occasion')} className="hover:text-amber-400">300 Voitures Occasion</button></li>
                <li><button onClick={() => handleOpenCatalog('bike', 'Neuf')} className="hover:text-amber-400">600 Motos Neuves</button></li>
                <li><button onClick={() => handleOpenCatalog('bike', 'Occasion')} className="hover:text-amber-400">700 Motos Occasion</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Garantie & Engagement</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Chaque véhicule bénéficie d'une inspection complète 150 points et d'une garantie valable dans tout le réseau constructeur européen.
              </p>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500">
            <p>© {new Date().getFullYear()} Youssef Motors. Catalogue complet 1,850 véhicules.</p>
            <p className="mt-2 sm:mt-0">Haute Performance & Luxe.</p>
          </div>
        </div>
      </footer>

      {/* MODAL FICHE DÉTAILLÉE */}
      {selectedVehicle && (
        <VehicleDetailModal 
          vehicle={selectedVehicle} 
          onClose={() => setSelectedVehicle(null)}
          onBook={(v) => {
            setSelectedVehicle(null);
            setBookingVehicle(v);
          }}
        />
      )}

      {/* MODAL RÉSERVATION / ESSAI */}
      {bookingVehicle && (
        <BookingModal 
          vehicle={bookingVehicle} 
          onClose={() => setBookingVehicle(null)}
          onSuccess={(msg) => {
            setBookingVehicle(null);
            showToast(msg);
          }}
        />
      )}

    </div>
  );
}

// ==========================================
// COMPOSANT: VÉHICULE CARD
// ==========================================
function VehicleCard({ vehicle, onSelect, onBook }) {
  const fallbackImg = vehicle.type === 'car' ? DEFAULT_CAR_IMG : DEFAULT_BIKE_IMG;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden group hover:border-amber-400/50 transition-all duration-300 flex flex-col justify-between shadow-lg">
      <div>
        <div className="relative h-48 overflow-hidden bg-slate-950">
          <img 
            src={vehicle.image} 
            alt={vehicle.name} 
            onError={(e) => { e.target.onerror = null; e.target.src = fallbackImg; }}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-3 left-3 flex gap-2">
            <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-wider ${
              vehicle.condition === 'Neuf' 
                ? 'bg-amber-400 text-slate-950' 
                : 'bg-slate-950/80 text-amber-400 border border-amber-400/40'
            }`}>
              {vehicle.condition}
            </span>
          </div>

          <div className="absolute top-3 right-3">
            <span className="p-1.5 rounded-lg bg-slate-950/80 backdrop-blur-md text-amber-400 inline-block">
              {vehicle.type === 'car' ? <Car className="w-3.5 h-3.5" /> : <Bike className="w-3.5 h-3.5" />}
            </span>
          </div>
        </div>

        <div className="p-4 space-y-3">
          <div>
            <span className="text-[10px] text-slate-400 font-bold tracking-widest uppercase">{vehicle.brand}</span>
            <h3 className="text-sm font-bold text-white group-hover:text-amber-400 transition-colors line-clamp-1">{vehicle.name}</h3>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-300 pt-2 border-t border-slate-800">
            <div className="flex items-center gap-1">
              <Calendar className="w-3 h-3 text-amber-400" />
              <span>{vehicle.year}</span>
            </div>
            <div className="flex items-center gap-1">
              <Gauge className="w-3 h-3 text-amber-400" />
              <span>{vehicle.mileage.toLocaleString()} km</span>
            </div>
            <div className="flex items-center gap-1">
              <Fuel className="w-3 h-3 text-amber-400" />
              <span className="truncate">{vehicle.fuel}</span>
            </div>
            <div className="flex items-center gap-1">
              <Layers className="w-3 h-3 text-amber-400" />
              <span>{vehicle.power}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 pt-0 space-y-2">
        <div className="flex justify-between items-baseline">
          <span className="text-[10px] text-slate-400">Comptant</span>
          <span className="text-base font-black text-amber-400">{formatPrice(vehicle.price)}</span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={onSelect}
            className="py-2 px-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg transition-colors text-center"
          >
            Fiche
          </button>
          <button
            onClick={onBook}
            className="py-2 px-2 bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold rounded-lg transition-colors text-center"
          >
            Réserver
          </button>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// COMPOSANT: MODAL DETAIL VÉHICULE
// ==========================================
function VehicleDetailModal({ vehicle, onClose, onBook }) {
  const [selectedImg, setSelectedImg] = useState(vehicle.image);
  const fallbackImg = vehicle.type === 'car' ? DEFAULT_CAR_IMG : DEFAULT_BIKE_IMG;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl relative">
        
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-950/80 text-slate-400 hover:text-white border border-slate-800"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid md:grid-cols-12 gap-6 p-6 sm:p-8">
          
          <div className="md:col-span-7 space-y-4">
            <div className="h-72 rounded-xl overflow-hidden bg-slate-950 border border-slate-800">
              <img 
                src={selectedImg} 
                alt={vehicle.name} 
                onError={(e) => { e.target.onerror = null; e.target.src = fallbackImg; }}
                className="w-full h-full object-cover" 
              />
            </div>

            <div className="flex gap-3">
              {vehicle.gallery.map((imgUrl, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImg(imgUrl)}
                  className={`w-20 h-14 rounded-lg overflow-hidden border-2 ${
                    selectedImg === imgUrl ? 'border-amber-400' : 'border-slate-800 opacity-60'
                  }`}
                >
                  <img 
                    src={imgUrl} 
                    alt="Gallery" 
                    onError={(e) => { e.target.onerror = null; e.target.src = fallbackImg; }}
                    className="w-full h-full object-cover" 
                  />
                </button>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-800">
              <h4 className="text-xs font-bold text-white mb-2">À propos de ce modèle</h4>
              <p className="text-xs text-slate-300 leading-relaxed">{vehicle.description}</p>
            </div>
          </div>

          <div className="md:col-span-5 space-y-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 rounded text-[10px] font-black bg-amber-400 text-slate-950 uppercase">
                  {vehicle.condition}
                </span>
                <span className="text-xs text-slate-400 font-bold uppercase">{vehicle.brand}</span>
              </div>

              <h2 className="text-xl font-black text-white leading-tight">{vehicle.name}</h2>
              
              <div className="mt-4 p-4 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-400 block">Prix comptant</span>
                <span className="text-2xl font-black text-amber-400">{formatPrice(vehicle.price)}</span>
                <span className="text-xs text-slate-400 block mt-1">
                  LOA dès <span className="text-white font-bold">{Math.round(vehicle.price * 0.014)} €/mois</span>
                </span>
              </div>

              <div className="mt-4 space-y-2">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Fiche Technique</h4>
                
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2 rounded bg-slate-950 border border-slate-800">
                    <span className="text-slate-500 block text-[10px]">Année</span>
                    <span className="font-bold text-white">{vehicle.year}</span>
                  </div>
                  <div className="p-2 rounded bg-slate-950 border border-slate-800">
                    <span className="text-slate-500 block text-[10px]">Kilométrage</span>
                    <span className="font-bold text-white">{vehicle.mileage.toLocaleString()} km</span>
                  </div>
                  <div className="p-2 rounded bg-slate-950 border border-slate-800">
                    <span className="text-slate-500 block text-[10px]">Puissance</span>
                    <span className="font-bold text-white">{vehicle.power}</span>
                  </div>
                  <div className="p-2 rounded bg-slate-950 border border-slate-800">
                    <span className="text-slate-500 block text-[10px]">Transmission</span>
                    <span className="font-bold text-white truncate block">{vehicle.transmission}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-2 pt-4 border-t border-slate-800">
              <button
                onClick={() => onBook(vehicle)}
                className="w-full py-3 bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl shadow-lg"
              >
                Demander un Essai / Devis
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

// ==========================================
// COMPOSANT: SIMULATEUR DE FINANCEMENT
// ==========================================
function FinancingCalculator({ vehicles, onBook }) {
  const [selectedVehicleId, setSelectedVehicleId] = useState(vehicles[0].id);
  const [deposit, setDeposit] = useState(15000);
  const [durationMonths, setDurationMonths] = useState(48);

  const currentVehicle = vehicles.find(v => v.id === selectedVehicleId) || vehicles[0];

  const monthlyPayment = useMemo(() => {
    const principal = Math.max(0, currentVehicle.price - deposit);
    const monthlyRate = 0.049 / 12;
    const payment = (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -durationMonths));
    return Math.round(payment);
  }, [currentVehicle.price, deposit, durationMonths]);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl">
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
          Sélectionnez un véhicule dans les 1,850 modèles
        </label>
        <select
          value={selectedVehicleId}
          onChange={(e) => setSelectedVehicleId(e.target.value)}
          className="w-full py-3 px-4 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:border-amber-400"
        >
          {vehicles.slice(0, 100).map((v) => (
            <option key={v.id} value={v.id}>
              [{v.condition}] {v.name} - {formatPrice(v.price)}
            </option>
          ))}
        </select>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Apport Initial</span>
            <span className="text-amber-400 font-bold">{formatPrice(deposit)}</span>
          </div>
          <input
            type="range"
            min={0}
            max={currentVehicle.price * 0.5}
            step={1000}
            value={deposit}
            onChange={(e) => setDeposit(Number(e.target.value))}
            className="w-full accent-amber-400 bg-slate-900"
          />
        </div>

        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Durée du contrat</span>
            <span className="text-amber-400 font-bold">{durationMonths} Mois</span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {[24, 36, 48, 60].map((m) => (
              <button
                key={m}
                onClick={() => setDurationMonths(m)}
                className={`py-1.5 text-xs font-bold rounded-lg border ${
                  durationMonths === m ? 'bg-amber-400 text-slate-950 border-amber-400' : 'bg-slate-900 text-slate-400 border-slate-800'
                }`}
              >
                {m} m
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="p-6 rounded-xl bg-slate-950 border border-amber-400/30 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span className="text-xs text-slate-400">Mensualité estimée</span>
          <div className="text-3xl font-black text-amber-400">
            {monthlyPayment.toLocaleString()} € <span className="text-xs font-normal text-slate-400">/mois</span>
          </div>
        </div>
        <button
          onClick={() => onBook(currentVehicle)}
          className="w-full sm:w-auto px-6 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs uppercase rounded-xl"
        >
          Valider cette offre
        </button>
      </div>
    </div>
  );
}

// ==========================================
// COMPOSANT: MODAL RESERVATION / ESSAI
// ==========================================
function BookingModal({ vehicle, onClose, onSuccess }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSuccess(`Demande d'essai envoyée pour la ${vehicle.name} !`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-6 relative shadow-2xl space-y-4">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-white">
          <X className="w-5 h-5" />
        </button>

        <div>
          <span className="text-xs font-bold uppercase text-amber-400">Réservation d'essai</span>
          <h3 className="text-lg font-black text-white mt-0.5">{vehicle.name}</h3>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Nom & Prénom</label>
            <input required type="text" placeholder="Karim Alami" className="w-full px-3 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white outline-none focus:border-amber-400" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Téléphone</label>
            <input required type="tel" placeholder="+33 6 12 34 56 78" className="w-full px-3 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white outline-none focus:border-amber-400" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Date d'essai souhaitée</label>
            <input required type="date" className="w-full px-3 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white outline-none focus:border-amber-400" />
          </div>

          <button type="submit" className="w-full py-3 bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-black text-xs uppercase rounded-xl shadow-lg mt-2">
            Confirmer le Rendez-vous
          </button>
        </form>
      </div>
    </div>
  );
}