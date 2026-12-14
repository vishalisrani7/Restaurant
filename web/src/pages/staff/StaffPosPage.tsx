import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PortalShell } from '../../components/PortalShell';
import { useApp } from '../../context/AppContext';
import type { MenuCategory } from '../../data/seed';

interface TicketLine {
  name: string;
  note: string;
  price: number;
  qty: number;
}

const CATS: { id: 'all' | MenuCategory; label: string }[] = [
  { id: 'all', label: 'All Items' },
  { id: 'coffee', label: 'Slow Bar' },
  { id: 'kitchen', label: 'Kitchen' },
  { id: 'pastry', label: 'Patisserie' },
];

export function StaffPosPage() {
  const { menu, kdsTickets, tables, showToast } = useApp();
  const [cat, setCat] = useState<'all' | MenuCategory>('all');
  const [ticketLines, setTicketLines] = useState<TicketLine[]>([
    { name: 'Truffle Tartine', note: 'Soft Poached', price: 640, qty: 1 },
    { name: 'Uji Matcha Oat', note: 'Iced', price: 390, qty: 1 },
  ]);

  const items = menu.filter((m) => m.visible && (cat === 'all' || m.category === cat));
  const occupiedCount = tables.filter((t) => t.status !== 'available').length;

  const subtotal = ticketLines.reduce((sum, l) => sum + l.price * l.qty, 0);
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + tax;

  const addItem = (name: string, note: string, price: number) => {
    setTicketLines((prev) => {
      const idx = prev.findIndex((p) => p.name === name);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
        return next;
      }
      return [...prev, { name, note, price, qty: 1 }];
    });
  };

  return (
    <PortalShell portal="staff">
      <div className="flex-1 grid grid-cols-1 xl:grid-cols-12 min-h-screen">
        {/* Center: Quick-Entry Menu & Live Metrics */}
        <section className="xl:col-span-8 p-gutter-lg flex flex-col gap-gutter-lg xl:border-r border-light-outline-variant">
          <header className="flex flex-wrap items-center justify-between gap-gutter-md">
            <div>
              <span className="font-label text-label-sm uppercase text-light-secondary">
                OPERATIONS · TERMINAL 01
              </span>
              <h1 className="font-headline text-headline-lg text-light-on-surface">
                Point of Sale
              </h1>
            </div>
            <div className="flex items-center gap-gutter-md">
              <div className="px-gutter-md py-gutter-sm rounded bg-light-surface-container-low border border-light-outline-variant flex items-center gap-gutter-sm">
                <span className="font-label text-label-sm uppercase text-light-outline">
                  LIVE ORDERS
                </span>
                <span className="font-mono text-title-md text-light-primary tabular-nums">
                  {kdsTickets.length + 8}
                </span>
              </div>
              <div className="px-gutter-md py-gutter-sm rounded bg-light-surface-container-low border border-light-outline-variant flex items-center gap-gutter-sm">
                <span className="font-label text-label-sm uppercase text-light-outline">
                  OCCUPIED
                </span>
                <span className="font-mono text-title-md text-light-on-surface tabular-nums">
                  0{occupiedCount} / 12
                </span>
              </div>
            </div>
          </header>

          {/* Category Filters */}
          <div className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              {CATS.map((c) => {
                const active = cat === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setCat(c.id)}
                    className={`px-gutter-md py-gutter-xs rounded font-label text-label-lg transition-colors duration-state-change ${
                      active
                        ? 'bg-light-primary text-light-on-primary'
                        : 'border border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container'
                    }`}
                  >
                    {c.label}
                  </button>
                );
              })}
            </div>
            <span className="font-mono text-mono-md text-light-outline">
              TAP ITEM TO ADD TO TICKET
            </span>
          </div>

          {/* High-Speed Menu Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-gutter-md">
            {items.map((item) => (
              <button
                key={item.id}
                type="button"
                disabled={!item.available}
                onClick={() => addItem(item.shortName, item.categoryLabel, item.price)}
                className="text-left rounded-md bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col justify-between gap-gutter-md hover:border-light-primary transition-colors duration-state-change disabled:opacity-40"
              >
                <div className="flex items-center justify-between gap-gutter-xs">
                  <span className="font-label text-label-sm uppercase text-light-secondary">
                    {item.available ? item.categoryLabel : '86 / OUT'}
                  </span>
                  <span className="font-mono text-mono-md text-light-primary tabular-nums">
                    ₹{item.price.toLocaleString('en-IN')}
                  </span>
                </div>
                <span className="font-title text-title-md text-light-on-surface">
                  {item.shortName}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Right: Active Table Ticket */}
        <aside className="xl:col-span-4 p-gutter-lg bg-light-surface-container-low flex flex-col justify-between gap-gutter-lg border-t xl:border-t-0 border-light-outline-variant">
          <div className="flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-md">
              <div>
                <span className="font-mono text-mono-md text-light-secondary uppercase">
                  ACTIVE TICKET · #AR-408
                </span>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Table 08 (3 Guests)
                </h2>
              </div>
              <span className="px-gutter-sm py-gutter-xs rounded bg-light-surface border border-light-outline-variant font-mono text-mono-md text-light-primary">
                DINE-IN
              </span>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              {ticketLines.map((line, i) => (
                <div
                  key={`${line.name}-${i}`}
                  className="flex items-center justify-between py-gutter-xs border-b border-light-outline-variant"
                >
                  <div>
                    <p className="font-title text-title-md text-light-on-surface">
                      {line.qty}x {line.name}
                    </p>
                    <span className="font-body text-body-md text-light-on-surface-variant">
                      {line.note}
                    </span>
                  </div>
                  <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                    ₹{(line.price * line.qty).toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-gutter-md border-t border-light-outline-variant pt-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex justify-between font-body text-body-md text-light-on-surface-variant">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between font-body text-body-md text-light-on-surface-variant">
                <span>GST (5%)</span>
                <span className="font-mono tabular-nums">₹{tax.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between items-baseline pt-gutter-xs">
                <span className="font-title text-title-lg text-light-on-surface">Total</span>
                <span className="font-mono text-title-lg text-light-primary tabular-nums">
                  ₹{total.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-gutter-sm">
              <button
                type="button"
                onClick={() => showToast('KOT sent to Kitchen & Slow Bar')}
                className="py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-dark-teal"
              >
                Fire KOT
              </button>
              <Link
                to="/staff/billing"
                className="py-gutter-sm rounded border border-coral bg-light-surface text-light-on-surface font-label text-label-lg text-center hover:bg-light-surface-container"
              >
                Settle Bill
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </PortalShell>
  );
}
