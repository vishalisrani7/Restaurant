import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../../components/Icon';
import { useApp } from '../../context/AppContext';

export function StaffKdsPage() {
  const { kdsTickets, advanceKdsTicket, brand, activeBranch } = useApp();
  const [station, setStation] = useState<'all' | 'kitchen' | 'bar'>('all');

  const visible = kdsTickets.filter((t) => station === 'all' || t.station === station);

  return (
    <div className="min-h-screen w-full flex flex-col justify-between bg-light-surface text-light-on-surface">
      {/* Compact Kitchen Header */}
      <header className="bg-light-surface-container-low border-b border-light-outline-variant px-gutter-lg py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-md">
          <Link
            to="/staff/pos"
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-lg hover:bg-light-surface-container"
          >
            <Icon name="arrow_back" className="text-title-md" />
            <span>POS</span>
          </Link>
          <div className="flex items-center gap-gutter-sm">
            <span className="font-display text-title-lg text-light-on-surface">{brand.name}</span>
            <span className="font-mono text-mono-md text-light-primary">· JAIPUR KDS</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-sm">
          {[
            { id: 'all' as const, label: `All Stations (${kdsTickets.length})` },
            { id: 'kitchen' as const, label: 'Hot Kitchen' },
            { id: 'bar' as const, label: 'Slow Bar' },
          ].map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setStation(s.id)}
              className={`px-gutter-md py-gutter-xs rounded font-label text-label-lg transition-colors duration-state-change ${
                station === s.id
                  ? 'bg-light-primary text-light-on-primary'
                  : 'border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-container'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-gutter-md">
          <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
            AVG PREP: 08m 40s
          </span>
        </div>
      </header>

      {/* Active KOT Ticket Grid */}
      <main className="flex-1 p-gutter-lg grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-gutter-md items-start">
        {visible.map((ticket) => {
          const isNew = ticket.status === 'New Ticket';
          const isPreparing = ticket.status === 'Preparing';
          const actionLabel = isNew
            ? 'Start Prep'
            : isPreparing
              ? 'Mark Ready'
              : ticket.status === 'Ready for Pass'
                ? 'Serve'
                : 'Served';

          return (
            <article
              key={ticket.id}
              className={`rounded-md bg-light-surface-container-low shadow-sm flex flex-col justify-between overflow-hidden border ${
                isNew ? 'border-coral' : 'border-light-outline-variant'
              }`}
            >
              <header
                className={`p-gutter-md border-b border-light-outline-variant flex items-center justify-between ${
                  isPreparing ? 'bg-pale-mint' : 'bg-light-surface'
                }`}
              >
                <div>
                  <span className="font-mono text-mono-md text-light-primary tabular-nums">
                    {ticket.id} · {ticket.table}
                  </span>
                  <h2 className="font-title text-title-lg text-light-on-surface">
                    {ticket.status}
                  </h2>
                </div>
                <span
                  className={`px-gutter-xs py-0.5 rounded font-mono text-title-md tabular-nums ${
                    isPreparing
                      ? 'bg-golden-amber text-dark-espresso'
                      : 'text-light-on-surface'
                  }`}
                >
                  {ticket.elapsed}
                </span>
              </header>
              <ul className="p-gutter-md flex flex-col gap-gutter-sm">
                {ticket.items.map((item, idx) => (
                  <li
                    key={idx}
                    className={`flex flex-col ${
                      idx < ticket.items.length - 1
                        ? 'border-b border-light-outline-variant pb-gutter-xs'
                        : ''
                    }`}
                  >
                    <span className="font-title text-title-md text-light-on-surface">
                      {item.qty}x {item.name}
                    </span>
                    <span
                      className={`font-body text-body-md ${
                        idx === 0 ? 'text-light-primary' : 'text-light-on-surface-variant'
                      }`}
                    >
                      {item.note}
                    </span>
                  </li>
                ))}
              </ul>
              <footer className="p-gutter-md border-t border-light-outline-variant">
                <button
                  type="button"
                  disabled={ticket.status === 'Served'}
                  onClick={() => advanceKdsTicket(ticket.id)}
                  className={`w-full py-gutter-sm rounded font-label text-label-lg transition-colors duration-state-change disabled:opacity-50 ${
                    isNew
                      ? 'bg-coral text-light-on-secondary hover:opacity-90'
                      : 'bg-light-primary text-light-on-primary hover:bg-dark-teal'
                  }`}
                >
                  {actionLabel}
                </button>
              </footer>
            </article>
          );
        })}
      </main>

      <footer className="px-gutter-lg py-gutter-sm pb-16 lg:pb-gutter-sm border-t border-light-outline-variant flex flex-wrap items-center justify-end gap-gutter-lg">
        <span className="font-mono text-mono-md text-light-on-surface-variant">
          {activeBranch.toUpperCase()} · KITCHEN DISPLAY
        </span>
        <span className="font-mono text-mono-md text-light-on-surface-variant uppercase">
          Platform · NEVER PLAIN
        </span>
      </footer>
    </div>
  );
}
