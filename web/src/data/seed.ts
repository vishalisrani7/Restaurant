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
  image: string;
  featured?: boolean;
  available: boolean;
  visible: boolean;
  placement: 'HERO FEATURED' | 'STANDARD';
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

export interface KdsTicket {
  id: string;
  table: string;
  status: 'New Ticket' | 'Preparing' | 'Ready for Pass' | 'Served';
  station: 'kitchen' | 'bar';
  elapsed: string;
  items: { qty: number; name: string; note: string }[];
}

export interface TableInfo {
  id: string;
  number: string;
  label: string;
  status: 'occupied' | 'available' | 'bill';
  guests: number;
  detail: string;
  meta: string;
  ticketId?: string;
  amount?: number;
}

export interface InventoryItem {
  id: string;
  name: string;
  station: 'SLOW BAR' | 'PATISSERIE' | 'KITCHEN';
  onHand: string;
  status: 'AVAILABLE' | 'LOW STOCK' | 'UNAVAILABLE';
  linkedMenuId?: string;
}

export interface InvoiceRecord {
  id: string;
  table: string;
  summary: string;
  items: { qty: number; name: string; price: number }[];
  subtotal: number;
  tax: number;
  total: number;
  status: string;
}

export interface StaffMember {
  id: string;
  name: string;
  shortName: string;
  role: string;
  branch: string;
  refundsAllowed: boolean;
  status: 'ON SHIFT' | 'KDS ONLY' | 'ACTIVE';
}

export interface BranchInfo {
  id: string;
  name: string;
  address: string;
  contact: string;
  badge: string;
  tablesCount: number;
  todayRev: number;
  occupancy: string;
}

export const INITIAL_MENU: MenuItem[] = [
  {
    id: 'truffle-tartine',
    name: 'Truffle Mushroom Tartine',
    shortName: 'Truffle Tartine',
    category: 'kitchen',
    categoryLabel: 'KITCHEN · SIGNATURE',
    price: 640,
    description:
      '48-hour fermented country sourdough, pan-roasted wild shiitake and oyster mushrooms, soft-poached organic egg, 24-month aged parmesan, and cold-pressed black truffle oil.',
    shortDesc: '48h Sourdough, Wild Shiitake',
    prepTime: 'PREP ~14 MIN',
    image: '/assets/02_guest_menu_1_5281de3795.jpg',
    featured: true,
    available: true,
    visible: true,
    placement: 'HERO FEATURED',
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
    image: '/assets/02_guest_menu_2_36dd2cedfc.jpg',
    available: true,
    visible: true,
    placement: 'STANDARD',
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
    image: '/assets/02_guest_menu_3_933d4d04c1.jpg',
    available: true,
    visible: true,
    placement: 'STANDARD',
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
    shortName: 'Burrata Flatbread',
    category: 'kitchen',
    categoryLabel: 'WOOD-FIRED',
    price: 720,
    description:
      'Wood-fired 48-hour sourdough crust topped with creamy fresh burrata, roasted figs, wild rocket, cracked pepper, and aged balsamic glaze.',
    shortDesc: 'Wood-fired crust, fresh burrata & aged balsamic.',
    prepTime: 'PREP ~16 MIN',
    image: '/assets/02_guest_menu_4_e9f0a179a4.jpg',
    available: true,
    visible: true,
    placement: 'STANDARD',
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
    image: '/assets/02_guest_menu_5_5c18d54297.jpg',
    available: true,
    visible: true,
    placement: 'STANDARD',
    prepOptions: [
      { label: 'Warmed', value: 'Warmed in Oven' },
      { label: 'Room Temp', value: 'Served as Baked' },
    ],
    addons: [{ id: 'cultured-butter', label: 'Whipped Cultured Butter', price: 40 }],
  },
  {
    id: 'espresso-tonic',
    name: 'Espresso Tonic',
    shortName: 'Espresso Tonic',
    category: 'coffee',
    categoryLabel: 'SIGNATURE',
    price: 320,
    description: 'Single-origin Ethiopian pull layered over chilled botanical tonic water and orange peel.',
    shortDesc: 'Single-origin pull over botanical tonic.',
    prepTime: 'PREP ~03 MIN',
    image: '/assets/01_guest_welcome_2_d24009510b.jpg',
    available: true,
    visible: true,
    placement: 'STANDARD',
  },
  {
    id: 'amber-tiramisu',
    name: 'Amber Espresso Tiramisu',
    shortName: 'Amber Tiramisu',
    category: 'pastry',
    categoryLabel: 'PATISSERIE',
    price: 460,
    description: 'Mascarpone cream layered with espresso-soaked savoiardi and dusted with single-origin cocoa.',
    shortDesc: 'Mascarpone cream & espresso-soaked savoiardi.',
    prepTime: 'PREP ~03 MIN',
    image: '/assets/02_guest_menu_5_5c18d54297.jpg',
    available: true,
    visible: true,
    placement: 'STANDARD',
  },
  {
    id: 'cortado',
    name: 'Cortado',
    shortName: 'Cortado',
    category: 'coffee',
    categoryLabel: 'ESPRESSO',
    price: 260,
    description: 'Equal parts double ristretto and silky steamed milk served in a warm fluted glass.',
    shortDesc: 'Double ristretto & equal silky steamed milk.',
    prepTime: 'PREP ~03 MIN',
    image: '/assets/02_guest_menu_2_36dd2cedfc.jpg',
    available: true,
    visible: true,
    placement: 'STANDARD',
  },
  {
    id: 'smoked-salmon-brioche',
    name: 'Smoked Salmon Brioche',
    shortName: 'Smoked Salmon Brioche',
    category: 'kitchen',
    categoryLabel: 'KITCHEN',
    price: 690,
    description: 'Toasted house brioche with cold-smoked salmon, dill crème fraîche, capers, and lemon zest.',
    shortDesc: 'Toasted brioche, dill crème fraîche & capers.',
    prepTime: 'PREP ~10 MIN',
    image: '/assets/02_guest_menu_1_5281de3795.jpg',
    available: true,
    visible: true,
    placement: 'STANDARD',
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

export const INITIAL_KDS_TICKETS: KdsTicket[] = [
  {
    id: '#AR-408',
    table: 'TABLE 08',
    status: 'Preparing',
    station: 'kitchen',
    elapsed: '06:12',
    items: [
      { qty: 1, name: 'Truffle Mushroom Tartine', note: 'Soft Poached Egg · Extra Crisp' },
      { qty: 1, name: 'Uji Matcha Oat', note: 'Iced · Slow Bar' },
    ],
  },
  {
    id: '#AR-409',
    table: 'TABLE 03',
    status: 'New Ticket',
    station: 'bar',
    elapsed: '01:45',
    items: [
      { qty: 2, name: 'Yirgacheffe V60', note: 'Shared Carafe · 2 Tasting Cups' },
      { qty: 1, name: 'Cardamom Morning Bun', note: 'Warmed' },
    ],
  },
  {
    id: '#AR-407',
    table: 'TABLE 11',
    status: 'Preparing',
    station: 'kitchen',
    elapsed: '09:20',
    items: [{ qty: 2, name: 'Burrata & Fig Flatbread', note: 'Wood-Fired · No Balsamic on 1' }],
  },
  {
    id: '#AR-410',
    table: 'TAKEAWAY',
    status: 'New Ticket',
    station: 'bar',
    elapsed: '00:38',
    items: [
      { qty: 1, name: 'Espresso Tonic', note: 'Less Ice' },
      { qty: 1, name: 'Cortado', note: 'Oat Milk' },
    ],
  },
];

export const INITIAL_TABLES: TableInfo[] = [
  {
    id: 't1',
    number: '01',
    label: 'Table 01',
    status: 'occupied',
    guests: 2,
    detail: '2 Guests · 24m',
    meta: '₹860 · #AR-402',
    ticketId: '#AR-402',
    amount: 860,
  },
  {
    id: 't2',
    number: '02',
    label: 'Table 02',
    status: 'available',
    guests: 0,
    detail: '4-Top · Window',
    meta: 'QR READY',
  },
  {
    id: 't3',
    number: '03',
    label: 'Table 03',
    status: 'occupied',
    guests: 4,
    detail: '4 Guests · Gaming Active',
    meta: '₹1,420 · #AR-409',
    ticketId: '#AR-409',
    amount: 1420,
  },
  {
    id: 't4',
    number: '04',
    label: 'Table 04',
    status: 'available',
    guests: 0,
    detail: '2-Top · Espresso Bar',
    meta: 'QR READY',
  },
  {
    id: 't8',
    number: '08',
    label: 'Table 08',
    status: 'occupied',
    guests: 3,
    detail: '3 Guests · 18m',
    meta: '₹1,082 · #AR-408',
    ticketId: '#AR-408',
    amount: 1082,
  },
  {
    id: 't9',
    number: '09',
    label: 'Table 09',
    status: 'bill',
    guests: 2,
    detail: '2 Guests · Split 2',
    meta: '₹1,240 · #AR-401',
    ticketId: '#AR-401',
    amount: 1240,
  },
  {
    id: 't11',
    number: '11',
    label: 'Table 11',
    status: 'occupied',
    guests: 5,
    detail: '5 Guests · Courtyard',
    meta: '₹2,180 · #AR-407',
    ticketId: '#AR-407',
    amount: 2180,
  },
  {
    id: 't12',
    number: '12',
    label: 'Table 12',
    status: 'available',
    guests: 0,
    detail: '6-Top · Courtyard',
    meta: 'QR READY',
  },
];

export const INITIAL_INVENTORY: InventoryItem[] = [
  {
    id: 'inv-1',
    name: 'Ethiopia Yirgacheffe Beans',
    station: 'SLOW BAR',
    onHand: '4.2 kg',
    status: 'AVAILABLE',
    linkedMenuId: 'yirgacheffe-v60',
  },
  {
    id: 'inv-2',
    name: 'Amber Espresso Tiramisu',
    station: 'PATISSERIE',
    onHand: '3 portions',
    status: 'LOW STOCK',
    linkedMenuId: 'amber-tiramisu',
  },
  {
    id: 'inv-3',
    name: '48h Country Sourdough Loaves',
    station: 'KITCHEN',
    onHand: '14 loaves',
    status: 'AVAILABLE',
    linkedMenuId: 'truffle-tartine',
  },
  {
    id: 'inv-4',
    name: 'Fresh Burrata',
    station: 'KITCHEN',
    onHand: '9 portions',
    status: 'AVAILABLE',
    linkedMenuId: 'burrata-flatbread',
  },
];

export const INITIAL_INVOICES: InvoiceRecord[] = [
  {
    id: '#AR-2048',
    table: 'Table 08',
    summary: 'Truffle Tartine, Uji Matcha Oat',
    items: [
      { qty: 1, name: 'Truffle Mushroom Tartine', price: 640 },
      { qty: 1, name: 'Uji Matcha Oat', price: 390 },
    ],
    subtotal: 1030,
    tax: 52,
    total: 1082,
    status: 'OPEN',
  },
  {
    id: '#AR-2047',
    table: 'Table 09',
    summary: '2x Yirgacheffe V60, Burrata Flatbread',
    items: [
      { qty: 2, name: 'Yirgacheffe V60', price: 680 },
      { qty: 1, name: 'Burrata & Fig Flatbread', price: 500 },
    ],
    subtotal: 1180,
    tax: 60,
    total: 1240,
    status: 'SPLIT 2 · REQ',
  },
  {
    id: '#AR-2046',
    table: 'Table 01',
    summary: '2x Cortado, Amber Tiramisu',
    items: [
      { qty: 2, name: 'Cortado', price: 520 },
      { qty: 1, name: 'Amber Espresso Tiramisu', price: 300 },
    ],
    subtotal: 820,
    tax: 40,
    total: 860,
    status: 'PAID · UPI',
  },
];

export const INITIAL_STAFF: StaffMember[] = [
  {
    id: 's1',
    name: 'Aarav Sharma',
    shortName: 'Aarav S.',
    role: 'HEAD BARISTA',
    branch: 'Jaipur · Main Branch',
    refundsAllowed: true,
    status: 'ON SHIFT',
  },
  {
    id: 's2',
    name: 'Priya Kulkarni',
    shortName: 'Priya K.',
    role: 'FLOOR LEAD',
    branch: 'Jaipur · Main Branch',
    refundsAllowed: true,
    status: 'ON SHIFT',
  },
  {
    id: 's3',
    name: 'Vikram Rathore',
    shortName: 'Vikram R.',
    role: 'SOUS CHEF',
    branch: 'Jaipur · Main Branch',
    refundsAllowed: false,
    status: 'KDS ONLY',
  },
  {
    id: 's4',
    name: 'Neha Agarwal',
    shortName: 'Neha A.',
    role: 'BRANCH MANAGER',
    branch: 'Udaipur · Lakeview',
    refundsAllowed: true,
    status: 'ACTIVE',
  },
];

export const INITIAL_BRANCHES: BranchInfo[] = [
  {
    id: 'b1',
    name: 'Jaipur · Main Branch',
    address: '14 Ashoka Marg, C-Scheme, Jaipur',
    contact: '+91 141 402 8819 · @theamberroom.in',
    badge: 'FLAGSHIP · LIVE',
    tablesCount: 12,
    todayRev: 48920,
    occupancy: '08 / 12',
  },
  {
    id: 'b2',
    name: 'Jaipur · Johari Bazaar',
    address: '28 Heritage Lane, Old City, Jaipur',
    contact: '+91 141 409 1120 · @theamberroom.in',
    badge: 'OPEN · LIVE',
    tablesCount: 8,
    todayRev: 31450,
    occupancy: '06 / 08',
  },
  {
    id: 'b3',
    name: 'Udaipur · Lakeview',
    address: '04 Pichola Ghat Road, Udaipur',
    contact: '+91 294 242 5531 · @theamberroom.in',
    badge: 'OPEN · LIVE',
    tablesCount: 14,
    todayRev: 56180,
    occupancy: '11 / 14',
  },
];
