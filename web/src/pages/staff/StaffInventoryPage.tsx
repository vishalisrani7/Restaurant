import { PortalShell } from '../../components/PortalShell';
import { useApp } from '../../context/AppContext';

export function StaffInventoryPage() {
  const { inventory, toggleInventory86 } = useApp();

  return (
    <PortalShell portal="staff">
      <div className="p-gutter-lg flex flex-col gap-gutter-lg">
        <header className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div>
            <span className="font-label text-label-sm uppercase text-light-primary">
              LIVE STOCK &amp; MENU SYNC
            </span>
            <h1 className="font-headline text-headline-lg text-light-on-surface">
              Inventory &amp; Availability
            </h1>
          </div>
          <span className="font-mono text-mono-md text-light-on-surface-variant">
            AUTO-SYNCS WITH CUSTOMER QR MENU
          </span>
        </header>

        <section className="rounded-md bg-light-surface-container-low border border-light-outline-variant shadow-sm overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead className="border-b border-light-outline-variant bg-light-surface-container">
              <tr>
                <th className="px-gutter-lg py-gutter-md font-label text-label-sm uppercase text-light-on-surface-variant">
                  Ingredient / Menu Item
                </th>
                <th className="px-gutter-lg py-gutter-md font-label text-label-sm uppercase text-light-on-surface-variant">
                  Station
                </th>
                <th className="px-gutter-lg py-gutter-md font-label text-label-sm uppercase text-light-on-surface-variant">
                  On Hand
                </th>
                <th className="px-gutter-lg py-gutter-md font-label text-label-sm uppercase text-light-on-surface-variant">
                  Menu Status
                </th>
                <th className="px-gutter-lg py-gutter-md font-label text-label-sm uppercase text-light-on-surface-variant text-right">
                  Quick Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant">
              {inventory.map((row) => {
                const isOut = row.status === 'UNAVAILABLE';
                const isLow = row.status === 'LOW STOCK';
                return (
                  <tr key={row.id}>
                    <td className="px-gutter-lg py-gutter-md font-title text-title-md text-light-on-surface">
                      {row.name}
                    </td>
                    <td className="px-gutter-lg py-gutter-md font-mono text-mono-md text-light-on-surface-variant">
                      {row.station}
                    </td>
                    <td
                      className={`px-gutter-lg py-gutter-md font-mono text-mono-md tabular-nums ${
                        isLow ? 'text-light-primary' : 'text-light-on-surface'
                      }`}
                    >
                      {row.onHand}
                    </td>
                    <td className="px-gutter-lg py-gutter-md">
                      <span
                        className={`font-mono text-mono-md uppercase ${
                          isOut ? 'text-error' : isLow ? 'text-light-primary' : 'text-success'
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                    <td className="px-gutter-lg py-gutter-md text-right">
                      <button
                        type="button"
                        onClick={() => toggleInventory86(row.id)}
                        className="px-gutter-md py-gutter-xs rounded border border-light-outline-variant bg-light-surface font-label text-label-lg text-light-on-surface hover:bg-light-surface-container"
                      >
                        {isOut ? 'Restore' : 'Mark 86'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>
      </div>
    </PortalShell>
  );
}
