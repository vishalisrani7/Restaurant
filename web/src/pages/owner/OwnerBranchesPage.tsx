import { Link } from 'react-router-dom';
import { PortalShell } from '../../components/PortalShell';
import { useApp } from '../../context/AppContext';

export function OwnerBranchesPage() {
  const { branches, setActiveBranch } = useApp();

  return (
    <PortalShell portal="owner">
      <div className="p-gutter-lg xl:p-gutter-xl flex flex-col gap-gutter-xl">
        <header className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div>
            <span className="font-label text-label-sm uppercase text-light-primary">
              CONSISTENT BRAND · LOCAL OPERATIONS
            </span>
            <h1 className="font-headline text-headline-lg text-light-on-surface">
              Multi-Branch Overview
            </h1>
          </div>
          <Link
            to="/owner/brand"
            className="px-gutter-lg py-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-low shadow-sm font-label text-label-lg text-light-on-surface hover:bg-light-surface-container"
          >
            Edit Shared Brand Identity
          </Link>
        </header>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg">
          {branches.map((branch, idx) => (
            <article
              key={branch.id}
              className={`rounded-md bg-light-surface-container-low shadow-sm p-gutter-lg flex flex-col justify-between gap-gutter-lg border ${
                idx === 0 ? 'border-light-primary' : 'border-light-outline-variant'
              }`}
            >
              <div className="flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono text-mono-md uppercase ${
                      idx === 0 ? 'text-light-primary' : 'text-success'
                    }`}
                  >
                    {branch.badge}
                  </span>
                  <span className="font-mono text-mono-md text-light-on-surface-variant">
                    {branch.tablesCount} TABLES
                  </span>
                </div>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  {branch.name}
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {branch.address}
                </p>
              </div>
              <div className="border-y border-light-outline-variant py-gutter-md grid grid-cols-2 gap-gutter-md">
                <div>
                  <span className="font-label text-label-sm uppercase text-light-on-surface-variant block">
                    TODAY REV
                  </span>
                  <span className="font-mono text-title-lg text-light-on-surface tabular-nums">
                    ₹{branch.todayRev.toLocaleString('en-IN')}
                  </span>
                </div>
                <div>
                  <span className="font-label text-label-sm uppercase text-light-on-surface-variant block">
                    OCCUPANCY
                  </span>
                  <span
                    className={`font-mono text-title-lg tabular-nums ${
                      idx === 0 ? 'text-light-primary' : 'text-light-on-surface'
                    }`}
                  >
                    {branch.occupancy}
                  </span>
                </div>
              </div>
              <Link
                to="/owner/analytics"
                onClick={() => setActiveBranch(branch.name)}
                className="font-label text-label-lg text-light-primary hover:underline"
              >
                View Branch Analytics →
              </Link>
            </article>
          ))}
        </section>
      </div>
    </PortalShell>
  );
}
