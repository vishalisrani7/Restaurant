import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import {
  INITIAL_BRANCHES,
  INITIAL_CART,
  INITIAL_INVENTORY,
  INITIAL_INVOICES,
  INITIAL_KDS_TICKETS,
  INITIAL_MENU,
  INITIAL_STAFF,
  INITIAL_TABLES,
  type BranchInfo,
  type CartItem,
  type InventoryItem,
  type InvoiceRecord,
  type KdsTicket,
  type MenuItem,
  type StaffMember,
  type TableInfo,
} from '../data/seed';

export interface BrandSettings {
  name: string;
  tagline: string;
  address: string;
  contact: string;
  themeMode: 'light' | 'dark';
  fontPairing: string;
  menuLayout: string;
}

export interface ExperienceSettings {
  wifiSsid: string;
  wifiPasscode: string;
  wifiLimit: string;
  enableImposter: boolean;
  enableTrivia: boolean;
  enableCrossTable: boolean;
  enableLeaderboard: boolean;
  earnRate: string;
  gameBonus: string;
}

interface AppContextValue {
  activeBranch: string;
  setActiveBranch: (b: string) => void;
  activeStaff: string;
  setActiveStaff: (s: string) => void;
  branches: BranchInfo[];
  menu: MenuItem[];
  toggleMenuVisible: (id: string) => void;
  addMenuItem: (item: MenuItem) => void;
  cart: CartItem[];
  cartCount: number;
  addToCart: (item: CartItem) => void;
  updateCartQty: (index: number, delta: number) => void;
  placeOrder: () => void;
  activeOrderId: string;
  kdsTickets: KdsTicket[];
  advanceKdsTicket: (id: string) => void;
  tables: TableInfo[];
  seatTable: (id: string) => void;
  inventory: InventoryItem[];
  toggleInventory86: (id: string) => void;
  invoices: InvoiceRecord[];
  staff: StaffMember[];
  toggleStaffRefund: (id: string) => void;
  addStaffMember: (member: StaffMember) => void;
  rewardPoints: number;
  redeemPoints: (cost: number) => boolean;
  addRewardPoints: (pts: number) => void;
  brand: BrandSettings;
  updateBrand: (next: Partial<BrandSettings>) => void;
  experience: ExperienceSettings;
  updateExperience: (next: Partial<ExperienceSettings>) => void;
  toast: string | null;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [activeBranch, setActiveBranch] = useState('Jaipur · Main Branch');
  const [activeStaff, setActiveStaff] = useState('Aarav S.');
  const [branches] = useState<BranchInfo[]>(INITIAL_BRANCHES);
  const [menu, setMenu] = useState<MenuItem[]>(INITIAL_MENU);
  const [cart, setCart] = useState<CartItem[]>(INITIAL_CART);
  const [activeOrderId, setActiveOrderId] = useState('#AR-408');
  const [kdsTickets, setKdsTickets] = useState<KdsTicket[]>(INITIAL_KDS_TICKETS);
  const [tables, setTables] = useState<TableInfo[]>(INITIAL_TABLES);
  const [inventory, setInventory] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [invoices, setInvoices] = useState<InvoiceRecord[]>(INITIAL_INVOICES);
  const [staff, setStaff] = useState<StaffMember[]>(INITIAL_STAFF);
  const [rewardPoints, setRewardPoints] = useState(285);
  const [toast, setToast] = useState<string | null>(null);

  const [brand, setBrand] = useState<BrandSettings>({
    name: 'THE AMBER ROOM',
    tagline: 'A little pause, beautifully served.',
    address: '14 Ashoka Marg, C-Scheme, Jaipur',
    contact: '+91 141 402 8819 · @theamberroom.in',
    themeMode: 'light',
    fontPairing: 'Gelasio Serif + Lato Sans (Editorial)',
    menuLayout: 'Editorial Signature + Curated List',
  });

  const [experience, setExperience] = useState<ExperienceSettings>({
    wifiSsid: 'AMBER_GUEST',
    wifiPasscode: 'amber1928',
    wifiLimit: '4 Hours per Table Scan',
    enableImposter: true,
    enableTrivia: true,
    enableCrossTable: true,
    enableLeaderboard: true,
    earnRate: '4 Points per ₹100',
    gameBonus: '+30 Amber Points',
  });

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2400);
    return () => clearTimeout(t);
  }, [toast]);

  const showToast = (msg: string) => setToast(msg);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const addToCart = (item: CartItem) => {
    setCart((prev) => {
      const idx = prev.findIndex((c) => c.menuItemId === item.menuItemId && c.note === item.note);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + item.qty };
        return next;
      }
      return [...prev, item];
    });
    showToast(`Added ${item.name} to Table 08 order`);
  };

  const updateCartQty = (index: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((c, i) => (i === index ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0)
    );
  };

  const placeOrder = () => {
    if (cart.length === 0) return;
    const newNum = 411 + kdsTickets.length - 4;
    const newId = `#AR-${newNum}`;
    const newTicket: KdsTicket = {
      id: newId,
      table: 'TABLE 08',
      status: 'New Ticket',
      station: 'kitchen',
      elapsed: '00:01',
      items: cart.map((c) => ({ qty: c.qty, name: c.name, note: c.note || 'Standard' })),
    };
    setKdsTickets((prev) => [newTicket, ...prev]);
    setActiveOrderId(newId);
    const sub = cart.reduce((s, c) => s + c.price * c.qty, 0);
    const tax = Math.round(sub * 0.05);
    setInvoices((prev) => [
      {
        id: `#AR-${2049 + prev.length - 3}`,
        table: 'Table 08',
        summary: cart.map((c) => `${c.qty}x ${c.name}`).join(', '),
        items: cart.map((c) => ({ qty: c.qty, name: c.name, price: c.price * c.qty })),
        subtotal: sub,
        tax,
        total: sub + tax,
        status: 'OPEN',
      },
      ...prev,
    ]);
    showToast(`Order ${newId} sent to Kitchen & Slow Bar`);
  };

  const advanceKdsTicket = (id: string) => {
    setKdsTickets((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const nextStatus =
          t.status === 'New Ticket'
            ? 'Preparing'
            : t.status === 'Preparing'
              ? 'Ready for Pass'
              : 'Served';
        return { ...t, status: nextStatus };
      })
    );
  };

  const seatTable = (id: string) => {
    setTables((prev) =>
      prev.map((t) =>
        t.id === id
          ? {
              ...t,
              status: 'occupied',
              guests: 2,
              detail: '2 Guests · Just Seated',
              meta: 'QR ACTIVE',
            }
          : t
      )
    );
    showToast('Table seated and QR session activated');
  };

  const toggleInventory86 = (id: string) => {
    setInventory((prev) =>
      prev.map((inv) => {
        if (inv.id !== id) return inv;
        const nextStatus = inv.status === 'UNAVAILABLE' ? 'AVAILABLE' : 'UNAVAILABLE';
        if (inv.linkedMenuId) {
          setMenu((mPrev) =>
            mPrev.map((mi) =>
              mi.id === inv.linkedMenuId ? { ...mi, available: nextStatus !== 'UNAVAILABLE' } : mi
            )
          );
        }
        return { ...inv, status: nextStatus };
      })
    );
  };

  const toggleMenuVisible = (id: string) => {
    setMenu((prev) => prev.map((m) => (m.id === id ? { ...m, visible: !m.visible } : m)));
  };

  const addMenuItem = (item: MenuItem) => {
    setMenu((prev) => [item, ...prev]);
    showToast(`Added "${item.name}" to Menu`);
  };

  const toggleStaffRefund = (id: string) => {
    setStaff((prev) =>
      prev.map((s) => (s.id === id ? { ...s, refundsAllowed: !s.refundsAllowed } : s))
    );
  };

  const addStaffMember = (member: StaffMember) => {
    setStaff((prev) => [...prev, member]);
    showToast(`Invited ${member.name}`);
  };

  const redeemPoints = (cost: number) => {
    if (rewardPoints < cost) return false;
    setRewardPoints((p) => p - cost);
    return true;
  };

  const addRewardPoints = (pts: number) => setRewardPoints((p) => p + pts);

  const updateBrand = (next: Partial<BrandSettings>) => setBrand((prev) => ({ ...prev, ...next }));

  const updateExperience = (next: Partial<ExperienceSettings>) =>
    setExperience((prev) => ({ ...prev, ...next }));

  return (
    <AppContext.Provider
      value={{
        activeBranch,
        setActiveBranch,
        activeStaff,
        setActiveStaff,
        branches,
        menu,
        toggleMenuVisible,
        addMenuItem,
        cart,
        cartCount,
        addToCart,
        updateCartQty,
        placeOrder,
        activeOrderId,
        kdsTickets,
        advanceKdsTicket,
        tables,
        seatTable,
        inventory,
        toggleInventory86,
        invoices,
        staff,
        toggleStaffRefund,
        addStaffMember,
        rewardPoints,
        redeemPoints,
        addRewardPoints,
        brand,
        updateBrand,
        experience,
        updateExperience,
        toast,
        showToast,
      }}
    >
      {children}
      {toast && (
        <div
          role="status"
          className="no-print fixed top-4 left-1/2 -translate-x-1/2 z-50 px-gutter-md py-gutter-sm rounded bg-dark-espresso text-warm-ivory font-label text-label-sm uppercase shadow-md border border-warm-sand/20 pointer-events-none"
        >
          {toast}
        </div>
      )}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
