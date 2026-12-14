import { useState } from 'react';
import { PortalShell } from '../../components/PortalShell';
import { Monogram } from '../../components/Monogram';
import { useApp } from '../../context/AppContext';

const QR_TABLES = ['TABLE 01', 'TABLE 02', 'TABLE 03', 'TABLE 04', 'TABLE 08', 'TABLE 09'];

export function StaffQrCardsPage() {
  const { brand, showToast } = useApp();
  const [selectedTable, setSelectedTable] = useState('TABLE 08');
  const [sent, setSent] = useState(false);

  const handlePrint = () => {
    setSent(true);
    showToast(`${selectedTable} QR tent card sent to printer`);
    setTimeout(() => setSent(false), 1800);
  };

  return (
    <PortalShell portal="staff">
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-screen">
        {/* Left: Table Selector */}
        <section className="lg:col-span-6 p-gutter-xl flex flex-col gap-gutter-lg lg:border-r border-light-outline-variant">
          <header>
            <span className="font-label text-label-sm uppercase text-light-primary">
              TABLE QR PROVISIONING
            </span>
            <h1 className="font-headline text-headline-lg text-light-on-surface">QR Tent Cards</h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Select a table to preview or reprint its branded QR table card.
            </p>
          </header>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-gutter-sm">
            {QR_TABLES.map((t) => {
              const active = selectedTable === t;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => setSelectedTable(t)}
                  className={`py-gutter-md rounded font-mono text-mono-md transition-colors duration-state-change ${
                    active
                      ? 'bg-light-primary text-light-on-primary'
                      : 'border border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container'
                  }`}
                >
                  {t}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handlePrint}
            className="w-full py-gutter-md rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-dark-teal"
          >
            {sent ? 'Sent to Card Printer' : 'Print Branded Tent Card'}
          </button>
        </section>

        {/* Right: Printable Branded Tent Card Preview */}
        <aside className="lg:col-span-6 p-gutter-xl bg-light-surface-container flex items-center justify-center">
          <div className="w-full max-w-xs rounded-md bg-light-surface border border-light-outline-variant shadow-sm p-gutter-xl flex flex-col items-center text-center gap-gutter-md">
            <Monogram size={32} />
            <div>
              <h2 className="font-display text-headline-md text-light-on-surface">{brand.name}</h2>
              <p className="font-headline text-body-md text-light-primary italic">
                {brand.tagline}
              </p>
            </div>

            {/* Clean Architectural QR Graphic */}
            <div className="p-gutter-md rounded border border-light-outline-variant bg-light-surface-container-low">
              <svg width="128" height="128" viewBox="0 0 128 128" fill="none" aria-label="Table QR Code">
                <rect x="8" y="8" width="36" height="36" stroke="#302E2B" strokeWidth="6" />
                <rect x="18" y="18" width="16" height="16" fill="#174A45" />
                <rect x="84" y="8" width="36" height="36" stroke="#302E2B" strokeWidth="6" />
                <rect x="94" y="18" width="16" height="16" fill="#302E2B" />
                <rect x="8" y="84" width="36" height="36" stroke="#302E2B" strokeWidth="6" />
                <rect x="18" y="94" width="16" height="16" fill="#302E2B" />
                <rect x="56" y="16" width="12" height="12" fill="#302E2B" />
                <rect x="56" y="40" width="16" height="16" fill="#E76F51" />
                <rect x="56" y="68" width="12" height="24" fill="#302E2B" />
                <rect x="80" y="60" width="16" height="16" fill="#174A45" />
                <rect x="104" y="60" width="12" height="36" fill="#302E2B" />
                <rect x="80" y="96" width="24" height="16" fill="#302E2B" />
                <rect x="16" y="56" width="24" height="12" fill="#302E2B" />
              </svg>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-title-md text-light-on-surface tabular-nums">
                {selectedTable}
              </span>
              <span className="font-body text-body-md text-light-on-surface-variant">
                Scan for Menu, Wi-Fi &amp; Table Games
              </span>
            </div>

            <span className="font-mono text-mono-md text-light-on-surface-variant uppercase pt-gutter-sm border-t border-light-outline-variant w-full">
              POWERED BY NEVER PLAIN
            </span>
          </div>
        </aside>
      </div>
    </PortalShell>
  );
}
