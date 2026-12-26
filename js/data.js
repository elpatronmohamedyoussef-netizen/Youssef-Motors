/**
 * Youssef Motors - Base de données & Générateur de Catalogue (1,850 Véhicules)
 * Vanilla JavaScript - Zéro dépendance
 */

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

function getUniqueVehicleImage(brand, index, type) {
  const bank = BRAND_IMAGE_BANKS[brand] || (type === 'car' ? [DEFAULT_CAR_IMG] : [DEFAULT_BIKE_IMG]);
  const baseUrl = bank[index % bank.length];
  return `${baseUrl}?auto=format&fit=crop&w=800&q=80&sig=${index + 1}`;
}

const FUEL_TYPES_CAR = ['Essence', 'Hybride Rechargeable', 'Électrique', 'Diesel Mild-Hybrid'];
const FUEL_TYPES_BIKE = ['Essence SP98', 'Essence SP95-E10'];

/**
 * Génère exactement 1,850 véhicules certifiés :
 * - 250 Voitures Neuves
 * - 300 Voitures d'Occasion
 * - 600 Motos Neuves
 * - 700 Motos d'Occasion
 */
function generateVehicleCatalog() {
  const catalog = [];
  let idCounter = 1;

  const createEntries = (count, type, condition) => {
    const isCar = type === 'car';
    const brandPool = isCar ? CAR_BRANDS : BIKE_BRANDS;

    for (let i = 0; i < count; i++) {
      const brandData = brandPool[i % brandPool.length];
      const modelName = brandData.models[i % brandData.models.length];
      const image = getUniqueVehicleImage(brandData.brand, idCounter, type);
      const isNew = condition === 'Neuf';

      const year = isNew ? (2024 + (i % 2 === 0 ? 0 : 1)) : (2015 + (i % 9));
      const mileage = isNew ? Math.floor((i * 17) % 240) + 10 : Math.floor(((i * 257) % 43500)) + 1500;
      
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

// Initialisation globale
const ALL_VEHICLES = generateVehicleCatalog();
const ALL_BRANDS = ['Toutes', ...Array.from(new Set(ALL_VEHICLES.map(v => v.brand))).sort()];
const CATEGORIES = ['Toutes', 'Luxe / Sport', 'Premium', 'Entrée de gamme'];

function formatPrice(price) {
  return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(price);
}
