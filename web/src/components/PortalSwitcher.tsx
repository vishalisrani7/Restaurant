import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Icon } from './Icon';

export function PortalSwitcher() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  const currentPortal = pathname.startsWith('/owner') ? 'Owner Portal' : 'Staff Portal';

  return (
    <div className="no-print fixed bottom-4 left-4 z-50 flex flex-col items-start gap-gutter-xs">
      {open && (
        <nav
          aria-label="Switch desktop portal"
          className="rounded-md bg-light-surface-container-low border border-light-outline-variant shadow-lg p-gutter-sm flex flex-col gap-gutter-xs min-w-[200px]"
        >
          <span className="px-gutter-sm py-gutter-xs font-label text-label-sm uppercase text-light-on-surface-variant border-b border-light-outline-variant">
            Switch Web Portal
          </span>
          <Link
            to="/staff/login"
            onClick={() => setOpen(false)}
            className="flex items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded hover:bg-light-surface-container font-body text-body-md text-light-on-surface"
          >
            <Icon name="lock" className="text-title-md text-light-primary" />
            <span>Staff PIN Login</span>
          </Link>
          <Link
            to="/staff/pos"
            onClick={() => setOpen(false)}
            className="flex items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded hover:bg-light-surface-container font-body text-body-md text-light-on-surface"
          >
            <Icon name="point_of_sale" className="text-title-md text-light-primary" />
            <span>Staff Operations</span>
          </Link>
          <div className="border-t border-light-outline-variant my-gutter-xs" />
          <Link
            to="/owner/analytics"
            onClick={() => setOpen(false)}
            className="flex items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded hover:bg-light-surface-container font-body text-body-md text-light-on-surface"
          >
            <Icon name="analytics" className="text-title-md text-light-primary" />
            <span>Owner / Admin</span>
          </Link>
        </nav>
      )}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-dark-espresso text-warm-ivory font-mono text-mono-md shadow-md hover:bg-light-primary transition-colors duration-state-change"
      >
        <Icon name={open ? 'close' : 'apps'} className="text-title-md" />
        <span>{currentPortal}</span>
      </button>
    </div>
  );
}
