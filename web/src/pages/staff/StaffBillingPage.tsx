import { useState } from 'react';
import { PortalShell } from '../../components/PortalShell';
import { Monogram } from '../../components/Monogram';
import { useApp } from '../../context/AppContext';

export function StaffBillingPage() {
  const { invoices, brand, showToast } = useApp();
  const [selectedId, setSelectedId] = useState(invoices[0]?.id ?? '#AR-2048');
  const [printed, setPrinted] = useState(false);

  const active = invoices.find((inv) => inv.id === selectedId) ?? invoices[0];

  const handlePrint = () => {
    setPrinted(true);
    showToast(`Receipt ${active.id} sent to thermal printer`);
    setTimeout(() => setPrinted(false), 2000);
  };

  return (
    <PortalShell portal="staff">
      <div className="flex-1 grid grid-cols-1 xl:grid-cols-12 min-h-screen">
        {/* Left: Bills Queue */}
        <section className="xl:col-span-7 p-gutter-lg flex flex-col gap-gutter-lg xl:border-r border-light-outline-variant">
          <header>
            <span className="font-label text-label-sm uppercase text-light-primary">
              SETTLEMENTS &amp; GST INVOICES
            </span>
            <h1 className="font-headline text-headline-lg text-light-on-surface">
              Billing &amp; Receipts
            </h1>
          </header>

          <div className="flex flex-col gap-gutter-sm">
            {invoices.map((inv) => {
              const selected = inv.id === active.id;
              return (
                <button
                  key={inv.id}
                  type="button"
                  onClick={() => setSelectedId(inv.id)}
                  className={`text-left rounded-md bg-light-surface-container-low border shadow-sm p-gutter-md flex items-center justify-between gap-gutter-md transition-colors duration-state-change ${
                    selected
                      ? 'border-light-primary'
                      : 'border-light-outline-variant hover:border-light-primary'
                  }`}
                >
                  <div>
                    <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                      {inv.id} · {inv.table.toUpperCase()}
                    </span>
                    <h2 className="font-title text-title-md text-light-on-surface">
                      {inv.summary}
                    </h2>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-mono text-title-md text-light-primary tabular-nums block">
                      ₹{inv.total.toLocaleString('en-IN')}
                    </span>
                    <span
                      className={`font-mono text-mono-md uppercase ${
                        inv.status.includes('PAID') ? 'text-success' : 'text-light-primary'
                      }`}
                    >
                      {inv.status}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Right: Complete Branded POS Receipt Preview */}
        <aside className="xl:col-span-5 p-gutter-lg bg-light-surface-container-low flex flex-col justify-between gap-gutter-lg border-t xl:border-t-0 border-light-outline-variant">
          <div className="rounded-md bg-light-surface border border-light-outline-variant shadow-sm p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex flex-col items-center text-center gap-gutter-xs border-b border-light-outline-variant pb-gutter-md">
              <Monogram size={28} />
              <h2 className="font-display text-headline-md text-light-on-surface">{brand.name}</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Amber Hospitality Pvt. Ltd.
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {brand.address}
              </p>
              <span className="font-mono text-mono-md text-light-on-surface-variant">
                GSTIN: 08AABCA4921K1Z8 · +91 141 402 8819
              </span>
            </div>

            <div className="flex items-center justify-between font-mono text-mono-md text-light-on-surface-variant">
              <span>INV {active.id}</span>
              <span>{active.table.toUpperCase()}</span>
            </div>

            <div className="flex flex-col gap-gutter-xs border-y border-light-outline-variant py-gutter-md">
              {active.items.map((item, idx) => (
                <div key={idx} className="flex justify-between font-body text-body-md">
                  <span>
                    {item.qty}x {item.name}
                  </span>
                  <span className="font-mono tabular-nums">
                    ₹{item.price.toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
              <div className="flex justify-between font-body text-body-md text-light-on-surface-variant pt-gutter-xs">
                <span>CGST (2.5%) + SGST (2.5%)</span>
                <span className="font-mono tabular-nums">
                  ₹{active.tax.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="font-title text-title-lg text-light-on-surface">Grand Total</span>
              <span className="font-mono text-title-lg text-light-primary tabular-nums">
                ₹{active.total.toLocaleString('en-IN')}
              </span>
            </div>

            <p className="text-center font-mono text-mono-md text-light-on-surface-variant pt-gutter-sm">
              THANK YOU FOR VISITING {brand.name}
            </p>
          </div>

          <button
            type="button"
            onClick={handlePrint}
            className="w-full py-gutter-md rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-dark-teal"
          >
            {printed ? 'Receipt Sent to Thermal Printer' : 'Print POS Receipt'}
          </button>
        </aside>
      </div>
    </PortalShell>
  );
}
