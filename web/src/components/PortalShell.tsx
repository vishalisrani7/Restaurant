import { useState, type ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Icon } from './Icon';
import { Monogram } from './Monogram';
import { useApp } from '../context/AppContext';

export interface NavItem {
  to: string;
  icon: string;
  label: string;
}

const STAFF_NAV: NavItem[] = [
  { to: '/staff/pos', icon: 'point_of_sale', label: 'POS & Orders' },
  { to: '/staff/kds', icon: 'skillet', label: 'Kitchen Display' },
  { to: '/staff/tables', icon: 'table_restaurant', label: 'Table Floor' },
  { to: '/staff/inventory', icon: 'inventory_2', label: 'Inventory' },
  { to: '/staff/billing', icon: 'receipt_long', label: 'Billing & Receipts' },
  { to: '/staff/qr-cards', icon: 'qr_code_2', label: 'QR Tent Cards' },
];

const OWNER_NAV: NavItem[] = [
  { to: '/owner/analytics', icon: 'analytics', label: 'Analytics & Reports' },
  { to: '/owner/brand', icon: 'palette', label: 'Brand Studio' },
  { to: '/owner/menu', icon: 'restaurant_menu', label: 'Menu & Media' },
  { to: '/owner/experience', icon: 'tune', label: 'Wi-Fi, Games & Rewards' },
  { to: '/owner/staff', icon: 'badge', label: 'Staff & Roles' },
  { to: '/owner/branches', icon: 'storefront', label: 'Branches' },
];

interface PortalShellProps {
  portal: 'staff' | 'owner';
  children: ReactNode;
}

export function PortalShell({ portal, children }: PortalShellProps) {
  const { activeBranch, setActiveBranch, activeStaff, brand } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const nav = portal === 'staff' ? STAFF_NAV : OWNER_NAV;

  const sidebarContent = (
    <div className="flex flex-col justify-between h-full">
      <div className="flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm pb-gutter-md border-b border-light-outline-variant">
          <Link to={portal === 'staff' ? '/staff/pos' : '/owner/analytics'} className="flex items-center gap-gutter-sm">
            <Monogram size={28} />
            <span className="font-display text-title-md text-light-on-surface">{brand.name}</span>
          </Link>

          {portal === 'staff' ? (
            <div className="flex items-center justify-between">
              <span className="font-mono text-mono-md text-light-on-surface-variant">{activeBranch}</span>
              <span className="inline-flex items-center gap-gutter-xs font-mono text-mono-md text-success">
                <span className="w-1.5 h-1.5 rounded-full bg-success" aria-hidden="true" />
                Live
              </span>
            </div>
          ) : (
            <select
              aria-label="Select branch"
              value={activeBranch}
              onChange={(e) => setActiveBranch(e.target.value)}
              className="w-full rounded bg-light-surface border border-light-outline-variant px-gutter-sm py-gutter-xs font-mono text-mono-md text-light-on-surface focus:border-light-primary focus:ring-light-primary"
            >
              <option>All 3 Branches</option>
              <option>Jaipur · Main Branch</option>
              <option>Jaipur · Johari Bazaar</option>
              <option>Udaipur · Lakeview</option>
            </select>
          )}
        </div>

        <nav aria-label={portal === 'staff' ? 'Staff operations' : 'Owner dashboard'} className="flex flex-col gap-gutter-xs">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded font-label text-label-lg transition-colors duration-state-change ${
                  isActive
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant hover:bg-light-surface-container'
                }`
              }
            >
              <Icon name={item.icon} className="text-title-md" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="pt-gutter-md border-t border-light-outline-variant flex flex-col gap-gutter-xs">
        {portal === 'staff' ? (
          <Link to="/staff/login" className="font-mono text-mono-md text-light-on-surface-variant hover:text-light-primary">
            SHIFT: MORNING · {activeStaff.toUpperCase()}
          </Link>
        ) : (
          <span className="font-title text-body-md text-light-on-surface">Rohan Mehta · Owner</span>
        )}
        <span className="font-mono text-mono-md text-light-on-surface-variant uppercase">
          Platform · NEVER PLAIN
        </span>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-light-surface text-light-on-surface">
      {/* Mobile / Tablet top bar */}
      <div className="no-print lg:hidden sticky top-0 z-30 flex items-center justify-between px-gutter-md py-gutter-sm bg-light-surface-container-low border-b border-light-outline-variant">
        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center w-9 h-9 rounded border border-light-outline-variant bg-light-surface"
        >
          <Icon name={mobileOpen ? 'close' : 'menu'} className="text-title-lg" />
        </button>
        <div className="flex items-center gap-gutter-xs">
          <Monogram size={24} />
          <span className="font-display text-title-md">{brand.name}</span>
        </div>
        <span className="font-mono text-mono-md text-light-primary uppercase">{portal}</span>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="no-print lg:hidden fixed inset-0 z-40 flex">
          <aside className="w-64 max-w-[80vw] bg-light-surface-container-low border-r border-light-outline-variant p-gutter-lg h-full">
            {sidebarContent}
          </aside>
          <button
            type="button"
            aria-label="Close navigation menu"
            className="flex-1 bg-dark-espresso/40"
            onClick={() => setMobileOpen(false)}
          />
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="no-print hidden lg:flex w-64 shrink-0 min-h-screen bg-light-surface-container-low border-r border-light-outline-variant p-gutter-lg pb-20 flex-col">
        {sidebarContent}
      </aside>

      {/* Main content */}
      <main className="flex-1 min-w-0 flex flex-col">{children}</main>
    </div>
  );
}
