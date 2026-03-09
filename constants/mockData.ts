export interface Store {
  id: string;
  name: string;
  category: string;
  city: string;
  neighborhood: string;
  distance: string;
  rating: number;
  reviewCount: number;
  image: string;
  bags: Bag[];
  description: string;
  address: string;
  phone: string;
}

export interface Bag {
  id: string;
  storeId: string;
  name: string;
  description: string;
  originalPrice: number;
  price: number;
  quantity: number;
  pickupStart: string;
  pickupEnd: string;
  category: string;
}

export interface Order {
  id: string;
  storeId: string;
  storeName: string;
  storeCategory: string;
  bagName: string;
  price: number;
  date: string;
  pickupTime: string;
  status: 'active' | 'completed' | 'cancelled';
  code: string;
}

export const STORES: Store[] = [
  {
    id: '1',
    name: 'Boulangerie Al Baraka',
    category: 'Boulangerie',
    city: 'Casablanca',
    neighborhood: 'Maarif',
    distance: '0.3 km',
    rating: 4.8,
    reviewCount: 124,
    image: 'bakery',
    description: 'Boulangerie artisanale depuis 1985. Pain traditionnel marocain, msemen, harcha et patisseries fines.',
    address: 'Rue Abderrahman Sahraoui, Maarif, Casablanca',
    phone: '+212 522 123 456',
    bags: [
      {
        id: 'b1',
        storeId: '1',
        name: 'Panier Pain & Viennoiseries',
        description: 'Assortiment de pains et viennoiseries du jour: baguettes, croissants, pain de mie, msemen...',
        originalPrice: 60,
        price: 20,
        quantity: 5,
        pickupStart: '19:00',
        pickupEnd: '20:30',
        category: 'Boulangerie',
      },
    ],
  },
  {
    id: '2',
    name: 'Restaurant Dar Zitoun',
    category: 'Restaurant',
    city: 'Casablanca',
    neighborhood: 'Centre-Ville',
    distance: '0.8 km',
    rating: 4.6,
    reviewCount: 89,
    image: 'restaurant',
    description: 'Cuisine marocaine traditionnelle. Tajines, couscous, pastilla et specialites de Fes.',
    address: 'Bd Mohammed V, Centre-Ville, Casablanca',
    phone: '+212 522 654 321',
    bags: [
      {
        id: 'b2',
        storeId: '2',
        name: 'Panier Repas du Soir',
        description: 'Plats du jour: tajine ou couscous + salade + pain + dessert pour 1-2 personnes.',
        originalPrice: 120,
        price: 40,
        quantity: 3,
        pickupStart: '21:00',
        pickupEnd: '22:00',
        category: 'Restaurant',
      },
    ],
  },
  {
    id: '3',
    name: 'Patisserie Rahmoune',
    category: 'Patisserie',
    city: 'Casablanca',
    neighborhood: 'Ain Diab',
    distance: '1.2 km',
    rating: 4.9,
    reviewCount: 201,
    image: 'pastry',
    description: 'Patisserie orientale et europeenne. Cornes de gazelle, kaab el ghzal, gateaux au miel.',
    address: 'Corniche Ain Diab, Casablanca',
    phone: '+212 522 789 012',
    bags: [
      {
        id: 'b3',
        storeId: '3',
        name: 'Boite Patisseries Orientales',
        description: 'Assortiment de patisseries marocaines: cornes de gazelle, chebakia, makrout, ghriba...',
        originalPrice: 100,
        price: 35,
        quantity: 8,
        pickupStart: '18:00',
        pickupEnd: '19:30',
        category: 'Patisserie',
      },
    ],
  },
  {
    id: '4',
    name: 'Superette Najma',
    category: 'Epicerie',
    city: 'Casablanca',
    neighborhood: 'Hay Hassani',
    distance: '1.5 km',
    rating: 4.3,
    reviewCount: 56,
    image: 'grocery',
    description: 'Epicerie de proximite avec produits frais locaux, fruits, legumes et produits laitiers.',
    address: 'Rue 10, Hay Hassani, Casablanca',
    phone: '+212 522 345 678',
    bags: [
      {
        id: 'b4',
        storeId: '4',
        name: 'Panier Fruits & Legumes',
        description: 'Assortiment de fruits et legumes frais de saison: tomates, concombres, oranges...',
        originalPrice: 80,
        price: 25,
        quantity: 10,
        pickupStart: '20:00',
        pickupEnd: '21:00',
        category: 'Epicerie',
      },
    ],
  },
  {
    id: '5',
    name: 'Cafe Atlas',
    category: 'Cafe',
    city: 'Marrakech',
    neighborhood: 'Gueliz',
    distance: '0.5 km',
    rating: 4.7,
    reviewCount: 145,
    image: 'cafe',
    description: 'Cafe moderne au coeur de Gueliz. Sandwichs, salades, jus frais et patisseries maison.',
    address: 'Rue de la Liberte, Gueliz, Marrakech',
    phone: '+212 524 111 222',
    bags: [
      {
        id: 'b5',
        storeId: '5',
        name: 'Panier Snacking',
        description: 'Sandwichs, wraps, salades et viennoiseries du jour non vendus.',
        originalPrice: 90,
        price: 30,
        quantity: 6,
        pickupStart: '17:30',
        pickupEnd: '19:00',
        category: 'Cafe',
      },
    ],
  },
  {
    id: '6',
    name: 'Pizza Medina',
    category: 'Fastfood',
    city: 'Rabat',
    neighborhood: 'Agdal',
    distance: '2.1 km',
    rating: 4.4,
    reviewCount: 78,
    image: 'pizza',
    description: 'Pizzeria artisanale avec ingredients frais. Pizza au feu de bois, calzone et pasta.',
    address: 'Avenue Fal Ould Oumeir, Agdal, Rabat',
    phone: '+212 537 222 333',
    bags: [
      {
        id: 'b6',
        storeId: '6',
        name: 'Boite Surprise Pizza',
        description: '1 a 2 pizzas du jour + garnitures. Pates et ingredients frais non utilises.',
        originalPrice: 110,
        price: 38,
        quantity: 4,
        pickupStart: '22:00',
        pickupEnd: '23:00',
        category: 'Fastfood',
      },
    ],
  },
];

export const ORDERS: Order[] = [
  {
    id: 'o1',
    storeId: '1',
    storeName: 'Boulangerie Al Baraka',
    storeCategory: 'Boulangerie',
    bagName: 'Panier Pain & Viennoiseries',
    price: 20,
    date: '2026-03-04',
    pickupTime: '19:00 - 20:30',
    status: 'active',
    code: 'BAR-4821',
  },
  {
    id: 'o2',
    storeId: '3',
    storeName: 'Patisserie Rahmoune',
    storeCategory: 'Patisserie',
    bagName: 'Boite Patisseries Orientales',
    price: 35,
    date: '2026-03-02',
    pickupTime: '18:00 - 19:30',
    status: 'completed',
    code: 'RAH-2934',
  },
  {
    id: 'o3',
    storeId: '5',
    storeName: 'Cafe Atlas',
    storeCategory: 'Cafe',
    bagName: 'Panier Snacking',
    price: 30,
    date: '2026-02-28',
    pickupTime: '17:30 - 19:00',
    status: 'completed',
    code: 'ATL-7751',
  },
];

export const CATEGORIES = [
  { id: 'all', label: 'Tout', icon: '🌟' },
  { id: 'Boulangerie', label: 'Boulangerie', icon: '🥖' },
  { id: 'Restaurant', label: 'Restaurant', icon: '🍽️' },
  { id: 'Patisserie', label: 'Patisserie', icon: '🥐' },
  { id: 'Epicerie', label: 'Epicerie', icon: '🛒' },
  { id: 'Cafe', label: 'Cafe', icon: '☕' },
  { id: 'Fastfood', label: 'Fast Food', icon: '🍕' },
];

export const CITIES = ['Casablanca', 'Rabat', 'Marrakech', 'Fes', 'Tanger', 'Agadir'];
