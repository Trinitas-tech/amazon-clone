// Données des produits (images locales dans src/assets/products)
import p1 from '../assets/products/p1.png';
import p2 from '../assets/products/p2.png';
import p3 from '../assets/products/p3.png';
import p4 from '../assets/products/p4.png';
import p5 from '../assets/products/p5.png';
import p6 from '../assets/products/p6.png';
import p7 from '../assets/products/p7.png';
import p8 from '../assets/products/p8.png';
import p9 from '../assets/products/p9.png';
import p10 from '../assets/products/p10.png';
import p11 from '../assets/products/p11.png';
import p12 from '../assets/products/p12.png';
import p13 from '../assets/products/p13.png';
import p14 from '../assets/products/p14.png';
import p15 from '../assets/products/p15.png';
import p16 from '../assets/products/p16.png';
import p17 from '../assets/products/p17.png';
import p18 from '../assets/products/p18.png';
import p19 from '../assets/products/p19.png';
import p20 from '../assets/products/p20.png';
import p21 from '../assets/products/p21.png';
import p22 from '../assets/products/p22.png';
import p23 from '../assets/products/p23.png';
import p24 from '../assets/products/p24.png';

export const categories = [
  { id: 'electronique', name: 'Électronique', emoji: '💻' },
  { id: 'maison', name: 'Maison & Cuisine', emoji: '🏠' },
  { id: 'mode', name: 'Mode', emoji: '👕' },
  { id: 'livres', name: 'Livres', emoji: '📚' },
  { id: 'sport', name: 'Sport & Loisirs', emoji: '⚽' },
  { id: 'jouets', name: 'Jouets', emoji: '🧸' },
  { id: 'beaute', name: 'Beauté', emoji: '💄' },
];

const products = [
  {
    id: 1,
    title: 'Casque sans fil SoundMax Pro à réduction de bruit',
    price: 199.99,
    oldPrice: 249.99,
    image: p1,
    rating: 4.5,
    reviews: 1284,
    category: 'electronique',
    description:
      "Profitez d'un son immersif avec la réduction de bruit active, 30 heures d'autonomie et des coussinets ultra confortables. Compatible Bluetooth 5.3 et charge rapide USB-C.",
    stock: 15,
  },
  {
    id: 2,
    title: 'Montre connectée FitTrack Series 5, GPS, étanche',
    price: 149.0,
    oldPrice: 179.0,
    image: p2,
    rating: 4,
    reviews: 876,
    category: 'electronique',
    description:
      'Suivez votre activité, votre sommeil et votre fréquence cardiaque. Écran AMOLED lumineux, GPS intégré et autonomie de 7 jours.',
    stock: 22,
  },
  {
    id: 3,
    title: 'Ordinateur portable UltraBook 14" - 16 Go RAM, 512 Go SSD',
    price: 899.99,
    image: p3,
    rating: 5,
    reviews: 432,
    category: 'electronique',
    description:
      'Un ordinateur fin et léger pour le travail et les études. Processeur rapide, écran Full HD anti-reflets et clavier rétroéclairé.',
    stock: 8,
  },
  {
    id: 4,
    title: 'Smartphone Nova X 128 Go - Double SIM, écran 6.5"',
    price: 429.0,
    oldPrice: 499.0,
    image: p4,
    rating: 4.5,
    reviews: 2310,
    category: 'electronique',
    description:
      'Un smartphone performant avec triple caméra 50 Mpx, batterie 5000 mAh et charge rapide 33 W. Livré avec coque de protection.',
    stock: 30,
  },
  {
    id: 5,
    title: 'Appareil photo hybride PixelCam 24 Mpx avec objectif 18-55 mm',
    price: 649.0,
    image: p5,
    rating: 4,
    reviews: 215,
    category: 'electronique',
    description:
      'Capturez des photos et vidéos 4K exceptionnelles. Stabilisation optique, autofocus rapide et écran orientable tactile.',
    stock: 5,
  },
  {
    id: 6,
    title: 'Enceinte Bluetooth portable BoomBox, 20 h, étanche IPX7',
    price: 59.99,
    oldPrice: 79.99,
    image: p6,
    rating: 4.5,
    reviews: 3520,
    category: 'electronique',
    description:
      "Un son puissant et des basses profondes dans un format compact. Résistante à l'eau, idéale pour la plage et les pique-niques.",
    stock: 40,
  },
  {
    id: 7,
    title: 'Clavier mécanique RGB KeyMaster - switches rouges, AZERTY',
    price: 89.9,
    image: p7,
    rating: 4,
    reviews: 980,
    category: 'electronique',
    description:
      'Clavier mécanique rétroéclairé RGB avec switches rouges silencieux. Touches anti-ghosting et câble USB-C détachable.',
    stock: 18,
  },
  {
    id: 8,
    title: 'Souris gaming sans fil ProClick 16000 DPI',
    price: 49.99,
    oldPrice: 69.99,
    image: p8,
    rating: 4.5,
    reviews: 1450,
    category: 'electronique',
    description:
      "Capteur optique haute précision, 6 boutons programmables et 70 heures d'autonomie. Compatible PC et Mac.",
    stock: 25,
  },
  {
    id: 9,
    title: 'Machine à café expresso automatique CafeDeluxe 15 bars',
    price: 299.0,
    oldPrice: 349.0,
    image: p9,
    rating: 4.5,
    reviews: 678,
    category: 'maison',
    description:
      'Préparez expressos, cappuccinos et lattes en un clic grâce au broyeur intégré et à la buse vapeur. Réservoir de 1,8 L.',
    stock: 12,
  },
  {
    id: 10,
    title: 'Poêle antiadhésive 28 cm, tous feux dont induction',
    price: 34.5,
    image: p10,
    rating: 4,
    reviews: 2100,
    category: 'maison',
    description:
      'Revêtement antiadhésif sans PFOA, poignée ergonomique et fond épais pour une cuisson uniforme. Compatible lave-vaisselle.',
    stock: 50,
  },
  {
    id: 11,
    title: "Plante d'intérieur Monstera Deliciosa avec pot en céramique",
    price: 24.99,
    image: p11,
    rating: 5,
    reviews: 540,
    category: 'maison',
    description:
      "Apportez une touche de verdure à votre intérieur. Plante facile d'entretien livrée dans un élégant pot en céramique blanche.",
    stock: 35,
  },
  {
    id: 12,
    title: 'Lampe de bureau LED tactile, 3 couleurs, port USB',
    price: 39.99,
    oldPrice: 49.99,
    image: p12,
    rating: 4.5,
    reviews: 1120,
    category: 'maison',
    description:
      'Lampe LED sans scintillement avec 3 températures de couleur et 5 niveaux de luminosité. Bras articulé et port USB pour charger vos appareils.',
    stock: 28,
  },
  {
    id: 13,
    title: 'Baskets de running AeroRun légères et respirantes',
    price: 79.95,
    oldPrice: 99.95,
    image: p13,
    rating: 4.5,
    reviews: 1980,
    category: 'mode',
    description:
      'Semelle amortissante en mousse, tige en mesh respirant et design moderne. Parfaites pour la course et la marche quotidienne.',
    stock: 20,
  },
  {
    id: 14,
    title: 'Veste en jean classique coupe regular - Bleu délavé',
    price: 54.0,
    image: p14,
    rating: 4,
    reviews: 760,
    category: 'mode',
    description:
      'Une veste en jean intemporelle en coton 100 %. Fermeture boutonnée, deux poches poitrine et coupe confortable.',
    stock: 16,
  },
  {
    id: 15,
    title: 'Sac à dos urbain antivol 25 L avec port USB',
    price: 44.9,
    oldPrice: 59.9,
    image: p15,
    rating: 4.5,
    reviews: 2650,
    category: 'mode',
    description:
      'Compartiment rembourré pour ordinateur 15,6", tissu imperméable et fermeture cachée antivol. Idéal pour les trajets et les voyages.',
    stock: 33,
  },
  {
    id: 16,
    title: 'Lunettes de soleil polarisées SunShield UV400',
    price: 29.99,
    image: p16,
    rating: 4,
    reviews: 890,
    category: 'mode',
    description:
      'Verres polarisés avec protection UV400, monture légère et résistante. Livrées avec étui rigide et chiffon microfibre.',
    stock: 45,
  },
  {
    id: 17,
    title: "Roman « Les Lumières de l'Aube » - Best-seller 2025",
    price: 19.9,
    image: p17,
    rating: 4.5,
    reviews: 3200,
    category: 'livres',
    description:
      "Un roman captivant qui mêle aventure, mystère et émotion. Plus d'un million d'exemplaires vendus dans le monde. 480 pages, broché.",
    stock: 60,
  },
  {
    id: 18,
    title: 'Guide complet JavaScript moderne & React - 3e édition',
    price: 39.0,
    oldPrice: 45.0,
    image: p18,
    rating: 5,
    reviews: 1540,
    category: 'livres',
    description:
      'Apprenez JavaScript ES6+, React, les hooks et React Router à travers des projets concrets. Idéal pour débutants et intermédiaires.',
    stock: 27,
  },
  {
    id: 19,
    title: 'Ballon de basket officiel taille 7 - intérieur/extérieur',
    price: 27.5,
    image: p19,
    rating: 4.5,
    reviews: 1310,
    category: 'sport',
    description:
      'Ballon en cuir composite offrant une excellente adhérence et une durabilité maximale sur tous les terrains.',
    stock: 38,
  },
  {
    id: 20,
    title: 'Tapis de yoga antidérapant 6 mm avec sangle de transport',
    price: 22.99,
    oldPrice: 29.99,
    image: p20,
    rating: 4.5,
    reviews: 4100,
    category: 'sport',
    description:
      'Tapis épais et confortable en TPE écologique. Double face antidérapante, léger et facile à nettoyer.',
    stock: 55,
  },
  {
    id: 21,
    title: 'Vélo urbain 7 vitesses CityRide 28" avec panier',
    price: 389.0,
    image: p21,
    rating: 4,
    reviews: 312,
    category: 'sport',
    description:
      'Cadre en aluminium léger, freins V-brake, garde-boue et panier avant. Parfait pour les déplacements en ville.',
    stock: 6,
  },
  {
    id: 22,
    title: 'Peluche ours géante 80 cm ultra douce',
    price: 34.99,
    image: p22,
    rating: 5,
    reviews: 2780,
    category: 'jouets',
    description:
      'Une peluche géante, douce et câline, parfaite comme cadeau pour les enfants. Lavable en machine, convient dès 3 ans.',
    stock: 21,
  },
  {
    id: 23,
    title: 'Puzzle 1000 pièces « Paysage de montagne »',
    price: 14.99,
    image: p23,
    rating: 4.5,
    reviews: 950,
    category: 'jouets',
    description:
      'Un puzzle de qualité supérieure avec des pièces en carton épais et un assemblage précis. Dimensions finales : 70 x 50 cm.',
    stock: 42,
  },
  {
    id: 24,
    title: "Crème hydratante visage à l'acide hyaluronique 50 ml",
    price: 18.5,
    oldPrice: 24.0,
    image: p24,
    rating: 4.5,
    reviews: 5600,
    category: 'beaute',
    description:
      'Hydratation intense 24 h pour tous types de peau. Formule sans parfum, non comédogène et testée dermatologiquement.',
    stock: 70,
  },
];

export default products;
