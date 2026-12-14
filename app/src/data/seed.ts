import type { ImageSourcePropType } from 'react-native';

export type MenuCategory = 'coffee' | 'kitchen' | 'pastry';

export interface MenuItem {
  id: string;
  name: string;
  shortName: string;
  category: MenuCategory;
  categoryLabel: string;
  price: number;
  description: string;
  shortDesc: string;
  prepTime: string;
  image: ImageSourcePropType;
  featured?: boolean;
  prepOptions?: { label: string; value: string }[];
  addons?: { id: string; label: string; price: number }[];
}

export interface CartItem {
  menuItemId: string;
  name: string;
  note: string;
  price: number;
  qty: number;
}

export const IMAGES = {
  hero: require('../../assets/01_guest_welcome_1_69d25d4ad0.jpg'),
  special: require('../../assets/01_guest_welcome_2_d24009510b.jpg'),
  tartine: require('../../assets/02_guest_menu_1_5281de3795.jpg'),
  pourOver: require('../../assets/02_guest_menu_2_36dd2cedfc.jpg'),
  matcha: require('../../assets/02_guest_menu_3_933d4d04c1.jpg'),
  burrata: require('../../assets/02_guest_menu_4_e9f0a179a4.jpg'),
  pastry: require('../../assets/02_guest_menu_5_5c18d54297.jpg'),
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'truffle-tartine',
    name: 'Truffle Mushroom Tartine',
    shortName: 'Truffle Tartine',
    category: 'kitchen',
    categoryLabel: 'KITCHEN · SIGNATURE',
    price: 640,
    description:
      '48-hour fermented country sourdough, pan-roasted wild shiitake and oyster mushrooms, soft-poached organic egg, 24-month aged parmesan, and cold-pressed black truffle oil.',
    shortDesc: '48h sourdough, wild shiitake, poached egg & truffle oil.',
    prepTime: 'PREP ~14 MIN',
    image: IMAGES.tartine,
    featured: true,
    prepOptions: [
      { label: 'Soft Poached', value: 'Soft Poached Egg' },
      { label: 'Soft Folded', value: 'Soft Folded Egg' },
    ],
    addons: [
      { id: 'black-truffle', label: 'Extra Shaved Black Truffle', price: 140 },
      { id: 'ricotta', label: 'Whipped Ricotta & Thyme', price: 90 },
    ],
  },
  {
    id: 'yirgacheffe-v60',
    name: 'Ethiopia Yirgacheffe V60',
    shortName: 'Yirgacheffe V60',
    category: 'coffee',
    categoryLabel: 'SLOW BAR',
    price: 340,
    description:
      'Single-origin Ethiopian Yirgacheffe hand-poured over V60. Floral jasmine and bergamot aromatics with a bright stone fruit finish.',
    shortDesc: 'Jasmine, bergamot & stone fruit clarity.',
    prepTime: 'PREP ~05 MIN',
    image: IMAGES.pourOver,
    prepOptions: [
      { label: 'Hot Pour Over', value: 'Hot Ceramic Carafe' },
      { label: 'Flash Iced', value: 'Japanese Iced Pour' },
    ],
    addons: [
      { id: 'carafe-share', label: 'Shared Carafe (2 Cups)', price: 120 },
      { id: 'tasting-card', label: 'Single-Origin Tasting Notes', price: 0 },
    ],
  },
  {
    id: 'uji-matcha-oat',
    name: 'Uji Matcha Oat',
    shortName: 'Uji Matcha Oat',
    category: 'coffee',
    categoryLabel: 'ICED SIGNATURE',
    price: 390,
    description:
      'First-harvest ceremonial Uji matcha hand-whisked over chilled Minor Figures oat milk with a touch of raw cane syrup.',
    shortDesc: 'First-harvest Uji matcha over chilled oat milk.',
    prepTime: 'PREP ~04 MIN',
    image: IMAGES.matcha,
    prepOptions: [
      { label: 'Iced Oat', value: 'Iced · Minor Figures Oat Milk' },
      { label: 'Warm Oat', value: 'Steamed · Oat Milk' },
    ],
    addons: [
      { id: 'extra-whisk', label: 'Extra Matcha Shot', price: 80 },
      { id: 'vanilla-bean', label: 'House Vanilla Bean Syrup', price: 50 },
    ],
  },
  {
    id: 'burrata-flatbread',
    name: 'Burrata & Fig Flatbread',
    shortName: 'Burrata & Fig Flatbread',
    category: 'kitchen',
    categoryLabel: 'WOOD-FIRED',
    price: 720,
    description:
      'Wood-fired 48-hour sourdough crust topped with creamy fresh burrata, roasted figs, wild rocket, cracked pepper, and aged balsamic glaze.',
    shortDesc: 'Wood-fired crust, fresh burrata & aged balsamic.',
    prepTime: 'PREP ~16 MIN',
    image: IMAGES.burrata,
    prepOptions: [
      { label: 'Classic Balsamic', value: 'With Aged Balsamic' },
      { label: 'No Balsamic', value: 'No Balsamic Glaze' },
    ],
    addons: [
      { id: 'hot-honey', label: 'Chilli Infused Hot Honey', price: 60 },
      { id: 'extra-burrata', label: 'Extra Burrata Half', price: 150 },
    ],
  },
  {
    id: 'cardamom-morning-bun',
    name: 'Cardamom Morning Bun',
    shortName: 'Cardamom Bun',
    category: 'pastry',
    categoryLabel: 'PATISSERIE',
    price: 240,
    description:
      'Flaky laminated pastry folded with freshly ground green cardamom, brown butter, and citrus pearl sugar, served warm.',
    shortDesc: 'Laminated dough with green cardamom & pearl sugar.',
    prepTime: 'PREP ~03 MIN',
    image: IMAGES.pastry,
    prepOptions: [
      { label: 'Warmed', value: 'Warmed in Oven' },
      { label: 'Room Temp', value: 'Served as Baked' },
    ],
    addons: [{ id: 'cultured-butter', label: 'Whipped Cultured Butter', price: 40 }],
  },
  {
    id: 'espresso-tonic',
    name: 'Espresso Tonic & Cardamom Bun',
    shortName: 'Espresso Tonic',
    category: 'coffee',
    categoryLabel: "CHEF'S PAIRING",
    price: 480,
    description: 'Single-origin Ethiopian pull over botanical tonic, paired warm with our cardamom bun.',
    shortDesc: 'Single-origin Ethiopian pull over botanical tonic.',
    prepTime: 'PREP ~03 MIN',
    image: IMAGES.special,
  },
];

export const INITIAL_CART: CartItem[] = [
  {
    menuItemId: 'truffle-tartine',
    name: 'Truffle Mushroom Tartine',
    note: 'Soft Poached Egg · Country Sourdough',
    price: 640,
    qty: 1,
  },
  {
    menuItemId: 'uji-matcha-oat',
    name: 'Uji Matcha Oat',
    note: 'Iced · Minor Figures Oat Milk',
    price: 390,
    qty: 1,
  },
];
