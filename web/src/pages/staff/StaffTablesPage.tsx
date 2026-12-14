import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PortalShell } from '../../components/PortalShell';
import { useApp } from '../../context/AppContext';

type Filter = 'all' | 'occupied' | 'available' | 'bill';

export function StaffTablesPage() {
  const { tables, seatTable } = useApp();
  const [filter, setFilter] = useState<Filter>('all');

  const visible = tables.filter((t) => filter === 'all' || t.status === filter);

  return (
    <PortalShell portal="staff">
      <div className="p-gutter-lg flex flex-col gap-gutter-lg">
        <header className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div>
            <span className="font-label text-label-sm uppercase text-light-secondary">
              MAIN DINING &amp; COURTYARD
            </span>
            <h1 className="font-headline text-headline-lg text-light-on-surface">Table Floor</h1>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-sm">
            {[
              { id: 'all' as const, label: `All (${tables.length})` },
              { id: 'occupied' as const, label: 'Occupied' },
              { id: 'available' as const, label: 'Available' },
              { id: 'bill' as const, label: 'Bill Requested' },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`px-gutter-md py-gutter-xs rounded font-label text-label-lg transition-colors duration-state-change ${
                  filter === f.id
                    ? 'bg-light-primary text-light-on-primary'
                    : 'border border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
          {visible.map((table) => {
            const isBill = table.status === 'bill';
            const isAvail = table.status === 'available';
            const isHighlighted = table.number === '08';

            return (
              <article
                key={table.id}
                className={`rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md border ${
                  isBill
                    ? 'bg-light-secondary-container border-light-secondary'
                    : isAvail
                      ? 'bg-light-surface border-light-outline-variant'
                      : isHighlighted
                        ? 'bg-light-surface-container-low border-light-primary'
                        : 'bg-light-surface-container-low border-light-outline-variant'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-headline text-headline-md ${
                      isBill ? 'text-light-on-secondary-container' : 'text-light-on-surface'
                    }`}
                  >
                    {table.label}
                  </span>
                  <span
                    className={`font-mono text-mono-md uppercase ${
                      isBill
                        ? 'text-light-on-secondary-container'
                        : isAvail
                          ? 'text-success'
                          : 'text-light-primary'
                    }`}
                  >
                    {isBill ? 'BILL REQ' : table.status.toUpperCase()}
                  </span>
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <span
                    className={`font-body text-body-md ${
                      isBill ? 'text-light-on-secondary-container' : 'text-light-on-surface-variant'
                    }`}
                  >
                    {table.detail}
                  </span>
                  <span
                    className={`font-mono text-mono-md tabular-nums ${
                      isBill
                        ? 'text-light-on-secondary-container'
                        : isAvail
                          ? 'text-light-outline'
                          : 'text-light-on-surface'
                    }`}
                  >
                    {table.meta}
                  </span>
                </div>

                {isAvail ? (
                  <button
                    type="button"
                    onClick={() => seatTable(table.id)}
                    className="text-left font-label text-label-lg text-light-secondary hover:underline"
                  >
                    Seat Guests
                  </button>
                ) : isBill ? (
                  <Link
                    to="/staff/billing"
                    className="font-label text-label-lg text-light-on-secondary-container hover:underline"
                  >
                    Settle Bill →
                  </Link>
                ) : (
                  <Link
                    to="/staff/pos"
                    className="font-label text-label-lg text-light-primary hover:underline"
                  >
                    Open Ticket →
                  </Link>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </PortalShell>
  );
}
