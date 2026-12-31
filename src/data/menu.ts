export interface CafeItem {
  id: string;
  name: string;
  price: number;
  detail?: string; // e.g. '300 ml', '1 Bowl', '8 Pcs'
  desc?: string;
  category:
    | 'classic-float'
    | 'fruity-float'
    | 'desi-float'
    | 'fusion-float'
    | 'soda-special'
    | 'classic-soda'
    | 'sandwich'
    | 'fries'
    | 'maggi';
  liquidColor?: string;
  scoopColor?: string;
  jain?: boolean;
}

export const HERO_FLOATS = [
  {
    id: 'special-brown-cow',
    shortName: 'Brown Cow',
    name: 'Brown Cow Float',
    bgWord: 'BROWN COW',
    bgColor: '#4A2312',
    wordColor: '#D4B46A',
    textColor: '#FBF2DD',
    btnBg: '#D4B46A',
    btnText: '#3A190C',
    logoVariant: 'light' as const,
    size: '300 ml',
    price: 179,
    caption: 'Brown Cow. Vanilla ice cream drowned in rich chocolate soda.',
    liquid: '#5C2C16',
    accent: '#A96B3A',
    scoop: '#FFF5DD',
  },
  {
    id: 'desi-kala-khatta',
    shortName: 'Kala Khatta',
    name: 'Kaala Khatta Cloudy Float',
    bgWord: 'KHATTA',
    bgColor: '#6D1A36',
    wordColor: '#F4D9A0',
    textColor: '#FBF2DD',
    btnBg: '#FBF2DD',
    btnText: '#6D1A36',
    logoVariant: 'light' as const,
    size: '300 ml',
    price: 159,
    caption: 'Kaala Khatta Cloudy Float. Tangy jamun fizz topped with chilled vanilla.',
    liquid: '#4B1230',
    accent: '#A43866',
    scoop: '#FFF2EE',
  },
  {
    id: 'fusion-blue-bombay',
    shortName: 'Blue Bombay',
    name: 'Blue Bombay Creamsicle',
    bgWord: 'BOMBAY',
    bgColor: '#155E75',
    wordColor: '#F3DFB1',
    textColor: '#FBF2DD',
    btnBg: '#FBF2DD',
    btnText: '#155E75',
    logoVariant: 'light' as const,
    size: '300 ml',
    price: 179,
    caption: 'Blue Bombay Creamsicle. Signature citrus blue ice-cream soda.',
    liquid: '#0D7A9E',
    accent: '#4CC5E8',
    scoop: '#F7FCFF',
  },
  {
    id: 'desi-pista',
    shortName: 'Pista Desi',
    name: 'Pista Ice Cream Soda',
    bgWord: 'PISTA',
    bgColor: '#D4B46A',
    wordColor: '#4A2312',
    textColor: '#3A190C',
    btnBg: '#4A2312',
    btnText: '#FBF2DD',
    logoVariant: 'dark' as const,
    size: '300 ml',
    price: 179,
    caption: 'Pista Desi Float. Royal pistachio creaminess with crisp chilled fizz.',
    liquid: '#5F9359',
    accent: '#97C988',
    scoop: '#EEF9E4',
  },
];

// Layers for the Scroll-Driven Ice Cream Soda Builder (300 ml total)
export const FLOAT_LAYERS = [
  { id: 'glass', name: 'Chilled tall glass', ml: 0, quip: 'Straight from the freezer — frosty edge.', color: '#D8F1F5' },
  { id: 'syrup', name: 'House chocolate syrup', ml: 35, quip: 'Thick swirl coating the glass walls.', color: '#4A2312' },
  { id: 'ice', name: 'Crushed crystal ice', ml: 45, quip: 'Keeps every sip razor cold.', color: '#C6ECF4' },
  { id: 'soda', name: 'Sparkling club soda', ml: 140, quip: 'Fresh high-carbonation pour for the lift.', color: '#9D6234' },
  { id: 'scoop', name: 'Vanilla ice cream scoop', ml: 50, quip: 'Dense creamy scoop that triggers the foam.', color: '#FFF4DC' },
  { id: 'drizzle', name: 'Double choco drizzle', ml: 15, quip: 'Glossy ribbons over the cold scoop.', color: '#36160A' },
  { id: 'crown', name: 'Frothy fizz crown', ml: 15, quip: 'The best spoonful before the straw goes in.', color: '#F7E7C8' },
];

// FULL D'DRINKS MENU FROM UPLOADED PHOTOS
export const SANDWICHES: CafeItem[] = [
  { id: 'sw-bread-butter', name: 'Bread & Butter W / Wo Jam', price: 49, detail: 'Whole wheat / Multigrain', category: 'sandwich' },
  { id: 'sw-peanut-butter', name: 'Peanut Butter Bread', price: 99, detail: 'Also available Sugarfree', category: 'sandwich' },
  { id: 'sw-aloo-slice', name: 'Cheese Grilled Aloo Slice Sandwich', price: 89, detail: 'Grilled · Whole wheat', category: 'sandwich' },
  { id: 'sw-veg-cheese-grilled', name: 'Veg Cheese Grilled Sandwich', price: 149, detail: 'Grilled · Golden crust', category: 'sandwich' },
  { id: 'sw-spicy-veggie', name: 'Spicy Veggie Sandwich', price: 139, detail: 'House chilli dressing', category: 'sandwich' },
  { id: 'sw-garlic-veggie', name: 'Garlic Veggie Grilled Sandwich', price: 139, detail: 'Roasted garlic butter', category: 'sandwich' },
  { id: 'sw-mexican', name: 'Mexican Grilled Sandwich', price: 149, detail: 'Jalapeno, corn & salsa', category: 'sandwich' },
  { id: 'sw-jumbo-melting', name: 'Jumbo Melting Sandwich', price: 199, detail: 'Triple-layer cheese pull', category: 'sandwich' },
];

export const FRIES_MUNCHIES: CafeItem[] = [
  { id: 'fr-classic', name: 'Classic French Fries', price: 79, detail: '1 Bowl', category: 'fries' },
  { id: 'fr-banana', name: 'Banana Fries (J)', price: 149, detail: '1 Bowl · Jain', jain: true, category: 'fries' },
  { id: 'fr-peri', name: 'Peri-Peri Fries', price: 99, detail: '1 Bowl', category: 'fries' },
  { id: 'fr-wedges', name: 'Classic Potato Wedges', price: 99, detail: '1 Bowl', category: 'fries' },
  { id: 'fr-pizza-fingers', name: 'Cheesy Pizza Fingers', price: 119, detail: '8 Pcs', category: 'fries' },
  { id: 'fr-jalapeno', name: 'Cheese & Jalapeno Poppers', price: 119, detail: '10 Pcs', category: 'fries' },
  { id: 'fr-corn-tri', name: 'Cheesy Corn Triangles', price: 119, detail: '10 Pcs', category: 'fries' },
  { id: 'fr-nachos', name: 'Veggie Nachos', price: 149, detail: '1 Bowl', category: 'fries' },
  { id: 'fr-aloo-tikki', name: 'Aloo Tikki (3 Pcs)', price: 79, detail: '1 Bowl', category: 'fries' },
  { id: 'fr-batata-vada', name: 'Batata Vada', price: 49, detail: '2 Pcs', category: 'fries' },
  { id: 'fr-chilli-garlic', name: 'Chilli Garlic Pops', price: 99, detail: '16 Pcs', category: 'fries' },
  { id: 'fr-onion-rings', name: 'Onion Rings', price: 139, detail: '8 Pcs', category: 'fries' },
];

export const MAGGI_ITEMS: CafeItem[] = [
  { id: 'mg-plain', name: 'Plain Masala Maggi', price: 79, detail: 'Jain also available', jain: true, category: 'maggi' },
  { id: 'mg-butter', name: 'Classic Butter Maggi', price: 99, detail: 'Extra butter finish', jain: true, category: 'maggi' },
  { id: 'mg-tadka', name: 'Veggie Tadka Maggi', price: 129, detail: 'Spiced veggie tempering', jain: true, category: 'maggi' },
  { id: 'mg-corn-cheese', name: 'Corn N Cheese Maggi', price: 169, detail: 'Loaded sweet corn & cheese', jain: true, category: 'maggi' },
  { id: 'mg-paneer-tikka', name: 'Paneer Tikka Maggi', price: 219, detail: 'Charred paneer cubes', jain: true, category: 'maggi' },
  { id: 'mg-schezwan', name: 'Schezwan Paneer Maggi', price: 209, detail: 'Fiery schezwan toss', jain: true, category: 'maggi' },
  { id: 'mg-pavbhaji', name: 'Pavbhaji Maggi', price: 159, detail: 'Mumbai street masala', jain: true, category: 'maggi' },
];

export const CLASSIC_FLOATS: CafeItem[] = [
  { id: 'cf-vanilla', name: 'Vanilla', price: 129, detail: '300 ml', category: 'classic-float', liquidColor: '#E5CFA3', scoopColor: '#FFF8E8' },
  { id: 'cf-chocolate', name: 'Chocolate', price: 149, detail: '300 ml', category: 'classic-float', liquidColor: '#5B2D16', scoopColor: '#F9E7D2' },
  { id: 'cf-strawberry', name: 'Strawberry', price: 149, detail: '300 ml', category: 'classic-float', liquidColor: '#D64F6B', scoopColor: '#FFEBF0' },
  { id: 'cf-butterscotch', name: 'Butterscotch', price: 159, detail: '300 ml', category: 'classic-float', liquidColor: '#C98A32', scoopColor: '#FFF4DC' },
  { id: 'cf-coffee', name: 'Coffee', price: 129, detail: '300 ml', category: 'classic-float', liquidColor: '#694025', scoopColor: '#FBF2E3' },
];

export const FRUITY_FLOATS: CafeItem[] = [
  { id: 'ff-mango', name: 'Mango', price: 149, detail: '300 ml', category: 'fruity-float', liquidColor: '#EBA51E', scoopColor: '#FFF8E0' },
  { id: 'ff-pineapple', name: 'Pineapple', price: 129, detail: '300 ml', category: 'fruity-float', liquidColor: '#DFB62A', scoopColor: '#FFFBE6' },
  { id: 'ff-orange', name: 'Orange', price: 139, detail: '300 ml', category: 'fruity-float', liquidColor: '#E67322', scoopColor: '#FFF3E4' },
  { id: 'ff-raspberry', name: 'Raspberry', price: 149, detail: '300 ml', category: 'fruity-float', liquidColor: '#B82B5A', scoopColor: '#FFEAF1' },
  { id: 'ff-black-currant', name: 'Black Currant', price: 169, detail: '300 ml', category: 'fruity-float', liquidColor: '#5E2B7A', scoopColor: '#F5ECFA' },
  { id: 'ff-lychee', name: 'Lychee', price: 169, detail: '300 ml', category: 'fruity-float', liquidColor: '#E8CDD6', scoopColor: '#FFFFFF' },
  { id: 'ff-blueberry', name: 'Blueberry', price: 189, detail: '300 ml', category: 'fruity-float', liquidColor: '#3C4899', scoopColor: '#EEF0FF' },
];

export const DESI_FLOATS: CafeItem[] = [
  { id: 'df-rose', name: 'Rose', price: 149, detail: '300 ml', category: 'desi-float', liquidColor: '#D95384', scoopColor: '#FFF0F5' },
  { id: 'df-pista', name: 'Pista', price: 179, detail: '300 ml', category: 'desi-float', liquidColor: '#6BA363', scoopColor: '#EEF9E6' },
  { id: 'df-aam-panna', name: 'Aam Panna', price: 129, detail: '300 ml · Frost float', category: 'desi-float', liquidColor: '#90B542', scoopColor: '#F7FDE6' },
  { id: 'df-kala-khatta', name: 'Kaala Khatta Cloudy Float', price: 159, detail: '300 ml', category: 'desi-float', liquidColor: '#521435', scoopColor: '#F9E8F2' },
];

export const FUSION_FLOATS: CafeItem[] = [
  { id: 'fu-blue-bombay', name: 'Blue Bombay Creamsicle', price: 179, detail: '300 ml · Ice-cream soda', category: 'fusion-float', liquidColor: '#1282A2', scoopColor: '#F2FBFF' },
  { id: 'fu-green-apple', name: 'Green Apple Creamsicle', price: 199, detail: '300 ml · Ice-cream soda', category: 'fusion-float', liquidColor: '#48A942', scoopColor: '#F2FFE9' },
];

export const SODA_SPECIALS: CafeItem[] = [
  { id: 'sp-black-white', name: 'Black & White', price: 149, detail: 'Vanilla ice cream + chocolate syrup', category: 'soda-special', liquidColor: '#3B1E10', scoopColor: '#FFF8EA' },
  { id: 'sp-midnight', name: 'Midnight Coffee', price: 159, detail: 'Vanilla fizz ice-cream soda', category: 'soda-special', liquidColor: '#4A2B18', scoopColor: '#FAF0E1' },
  { id: 'sp-brown-cow', name: 'Brown Cow', price: 179, detail: 'Vanilla ice cream + chocolate soda', category: 'soda-special', liquidColor: '#5A2C16', scoopColor: '#FFF4DF' },
  { id: 'sp-root-beer', name: 'Root Beer Float', price: 399, detail: 'Non-alcoholic · 300 ml', category: 'soda-special', liquidColor: '#452212', scoopColor: '#FFF7E8' },
  { id: 'sp-choco-root-beer', name: 'Chocolate Root Beer Float', price: 419, detail: 'Non-alcoholic · 300 ml', category: 'soda-special', liquidColor: '#331509', scoopColor: '#F7E7D1' },
];

export const CLASSIC_SODAS: CafeItem[] = [
  'Fresh Lime', 'Strawberry', 'Mango', 'Pineapple', 'Orange', 'Raspberry',
  'Black Currant', 'Lychee', 'Blueberry', 'Rose', 'Kala Khatta',
  'Aam Panna', 'Green Apple', 'Berry Blast',
].map((flavour, i) => ({
  id: `cs-${i}`,
  name: `${flavour} Soda`,
  price: 59,
  detail: '300 ml · No milk',
  category: 'classic-soda' as const,
  liquidColor: [
    '#A8D66E', '#E35D78', '#F2AE2E', '#E6CA3A', '#EE7B24', '#C43463',
    '#6B338A', '#E6C2CF', '#3E51A8', '#E05E8E', '#57193C', '#8AB048',
    '#52B048', '#96285A',
  ][i],
}));

export const MENU_SPREADS = [
  {
    id: 'classic-fruity',
    title: 'Classic & Fruity',
    subtitle: 'Ice Cream Soda · 300 ml',
    pageNum: 1,
    bg: '#E8CFA0',
    tagline: 'Chilled scoop. Loud fizz.',
    items: [...CLASSIC_FLOATS, ...FRUITY_FLOATS.slice(0, 3)],
  },
  {
    id: 'desi-specials',
    title: 'Desi & Specials',
    subtitle: 'Fusion & Soda Shop Specials',
    pageNum: 2,
    bg: '#D4B46A',
    tagline: 'Bombay nostalgia in a frosty glass.',
    items: [...DESI_FLOATS, ...FUSION_FLOATS, ...SODA_SPECIALS.slice(0, 3)],
  },
  {
    id: 'classic-soda',
    title: 'Classic Soda',
    subtitle: 'No Milk · All ₹59',
    pageNum: 3,
    bg: '#9FC8B0',
    tagline: 'Crisp, cold, zero milk.',
    items: CLASSIC_SODAS.slice(0, 8),
  },
  {
    id: 'sandwiches',
    title: 'Sandwiches',
    subtitle: 'Whole Wheat / Multigrain',
    pageNum: 4,
    bg: '#E6B89C',
    tagline: 'Pressed golden, pulled cheesy.',
    items: SANDWICHES,
  },
  {
    id: 'fries-maggi',
    title: 'Fries & Maggi',
    subtitle: 'Munchies & Jain Available',
    pageNum: 5,
    bg: '#E9CE7C',
    tagline: 'Hot bowls for long table chats.',
    items: [...MAGGI_ITEMS.slice(0, 4), ...FRIES_MUNCHIES.slice(0, 4)],
  },
];

export const CAFE_OFFERS = [
  {
    id: 'offer-float-duo',
    tabNum: 1,
    bgColor: '#4A2312',
    stripBg: '#261006',
    headlineTop: 'BROWN',
    headlineBottom: 'COW DUO',
    title: 'Double Float Hour',
    desc: 'Brown Cow + Classic French Fries. Save ₹49.',
    oldPrice: 258,
    price: 209,
    wordColor: '#D4B46A',
    btnBg: '#D4B46A',
    btnText: '#3A190C',
    liquid: '#5C2C16',
  },
  {
    id: 'offer-cheese-combo',
    tabNum: 2,
    bgColor: '#155E75',
    stripBg: '#092F3B',
    headlineTop: 'MELT &',
    headlineBottom: 'BOMBAY',
    title: 'Melt & Bombay',
    desc: 'Jumbo Melting Sandwich + Blue Bombay Creamsicle. Save ₹49.',
    oldPrice: 378,
    price: 329,
    wordColor: '#FBF2DD',
    btnBg: '#D4B46A',
    btnText: '#155E75',
    liquid: '#0D7A9E',
  },
  {
    id: 'offer-maggi-soda',
    tabNum: 3,
    bgColor: '#6D1A36',
    stripBg: '#390C1B',
    headlineTop: 'MAGGI',
    headlineBottom: 'NIGHT',
    title: 'Maggi & Fizz',
    desc: 'Paneer Tikka Maggi + Kaala Khatta Cloudy Float. Save ₹59.',
    oldPrice: 378,
    price: 319,
    wordColor: '#F5DCB0',
    btnBg: '#FBF2DD',
    btnText: '#6D1A36',
    liquid: '#4B1230',
  },
  {
    id: 'offer-soda-squad',
    tabNum: 4,
    bgColor: '#1E563B',
    stripBg: '#0C2A1C',
    headlineTop: 'SODA',
    headlineBottom: 'SQUAD',
    title: 'Soda Squad (4×)',
    desc: 'Any 4 Classic No-Milk Sodas + Peri-Peri Fries. Save ₹56.',
    oldPrice: 335,
    price: 279,
    wordColor: '#FBF2DD',
    btnBg: '#D4B46A',
    btnText: '#1E563B',
    liquid: '#52B048',
  },
];

export const formatINR = (num: number) => `₹${num.toLocaleString('en-IN')}`;
