import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PortalShell } from '../../components/PortalShell';

const RANGES = {
  today: {
    label: 'TODAY',
    rev: '₹48,920',
    revSub: '+14.2% VS LAST SAT',
    ticket: '₹1,140',
    covers: '43 COVERS SERVED',
    dwell: '54 min',
    games: '38% PLAYED GAMES',
    rating: '4.9 / 5',
    reviews: '19 REVIEWS TODAY',
    bars: [64, 112, 144, 80, 160, 128, 56],
  },
  week: {
    label: '7 DAYS',
    rev: '₹3,18,450',
    revSub: '+9.8% VS PREV WEEK',
    ticket: '₹1,095',
    covers: '291 COVERS SERVED',
    dwell: '51 min',
    games: '42% PLAYED GAMES',
    rating: '4.8 / 5',
    reviews: '112 REVIEWS',
    bars: [90, 128, 152, 110, 148, 164, 102],
  },
  month: {
    label: '30 DAYS',
    rev: '₹12,84,900',
    revSub: '+18.4% VS PREV MONTH',
    ticket: '₹1,120',
    covers: '1,147 COVERS SERVED',
    dwell: '56 min',
    games: '45% PLAYED GAMES',
    rating: '4.9 / 5',
    reviews: '438 REVIEWS',
    bars: [84, 120, 160, 104, 152, 140, 96],
  },
};

const HOURS = ['09h', '11h', '13h', '15h', '17h', '19h', '21h'];
const BAR_COLORS = [
  'bg-light-outline-variant',
  'bg-golden-amber',
  'bg-light-primary',
  'bg-light-outline-variant',
  'bg-light-primary',
  'bg-coral',
  'bg-light-outline-variant',
];

export function OwnerAnalyticsPage() {
  const [range, setRange] = useState<'today' | 'week' | 'month'>('today');
  const data = RANGES[range];

  return (
    <PortalShell portal="owner">
      <div className="p-gutter-lg xl:p-gutter-xl flex flex-col gap-gutter-xl">
        <header className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div>
            <span className="font-label text-label-sm uppercase text-light-primary">
              EXECUTIVE OVERVIEW · {data.label}
            </span>
            <h1 className="font-headline text-headline-lg text-light-on-surface">
              Performance &amp; Guest Insights
            </h1>
          </div>
          <div className="flex items-center gap-gutter-sm">
            {([
              { id: 'today', label: 'Today' },
              { id: 'week', label: '7 Days' },
              { id: 'month', label: '30 Days' },
            ] as const).map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setRange(r.id)}
                className={`px-gutter-md py-gutter-xs rounded font-label text-label-lg transition-colors duration-state-change ${
                  range === r.id
                    ? 'bg-light-primary text-light-on-primary'
                    : 'border border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </header>

        {/* KPI Strip */}
        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md">
          <article className="rounded-md bg-light-surface-container-low border border-light-outline-variant shadow-sm p-gutter-lg flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
              NET REVENUE
            </span>
            <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
              {data.rev}
            </span>
            <span className="font-mono text-mono-md text-success tabular-nums">{data.revSub}</span>
          </article>
          <article className="rounded-md bg-light-surface-container-low border border-light-outline-variant shadow-sm p-gutter-lg flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
              AVG TABLE TICKET
            </span>
            <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
              {data.ticket}
            </span>
            <span className="font-mono text-mono-md text-light-primary tabular-nums">
              {data.covers}
            </span>
          </article>
          <article className="rounded-md bg-light-surface-container-low border border-light-outline-variant shadow-sm p-gutter-lg flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
              AVG DWELL TIME
            </span>
            <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
              {data.dwell}
            </span>
            <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
              {data.games}
            </span>
          </article>
          <article className="rounded-md bg-light-surface-container-low border border-light-outline-variant shadow-sm p-gutter-lg flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
              GUEST RATING
            </span>
            <span className="font-headline text-headline-lg text-light-primary tabular-nums">
              {data.rating}
            </span>
            <span className="font-mono text-mono-md text-light-primary tabular-nums">
              {data.reviews}
            </span>
          </article>
        </section>

        {/* Editorial Split: Hourly Revenue & Top Signatures */}
        <section className="grid grid-cols-1 xl:grid-cols-12 gap-gutter-lg">
          <article className="xl:col-span-7 rounded-md bg-light-surface-container-low border border-light-outline-variant shadow-sm p-gutter-lg flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <div>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Service Rhythm by Hour
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Peak morning espresso &amp; late-afternoon tartine service.
                </p>
              </div>
              <span className="font-mono text-mono-md text-light-primary">08:00 – 22:00</span>
            </div>

            <div className="grid grid-cols-7 gap-gutter-sm sm:gap-gutter-md items-end h-52 pt-gutter-lg border-b border-light-outline-variant pb-gutter-sm">
              {data.bars.map((h, i) => (
                <div key={HOURS[i]} className="flex flex-col items-center gap-gutter-xs h-full justify-end">
                  <div
                    className={`w-full rounded-sm transition-all duration-300 ${BAR_COLORS[i]}`}
                    style={{ height: `${h}px` }}
                  />
                  <span
                    className={`font-mono text-mono-md ${
                      i === 2 || i === 4 ? 'text-light-on-surface' : 'text-light-on-surface-variant'
                    }`}
                  >
                    {HOURS[i]}
                  </span>
                </div>
              ))}
            </div>
          </article>

          <article className="xl:col-span-5 rounded-md bg-light-surface-container-low border border-light-outline-variant shadow-sm p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Top Signatures
              </h2>
              <Link to="/owner/menu" className="font-label text-label-lg text-light-primary">
                Manage →
              </Link>
            </div>
            <div className="flex flex-col divide-y divide-light-outline-variant">
              {[
                { name: 'Truffle Mushroom Tartine', orders: '28 ORDERS', rev: '₹17,920' },
                { name: 'Ethiopia Yirgacheffe V60', orders: '34 ORDERS', rev: '₹11,560' },
                { name: 'Uji Matcha Oat', orders: '24 ORDERS', rev: '₹9,360' },
                { name: 'Burrata & Fig Flatbread', orders: '14 ORDERS', rev: '₹10,080' },
              ].map((item) => (
                <div key={item.name} className="py-gutter-sm flex items-center justify-between">
                  <div>
                    <p className="font-title text-title-md text-light-on-surface">{item.name}</p>
                    <span className="font-mono text-mono-md text-light-on-surface-variant">
                      {item.orders}
                    </span>
                  </div>
                  <span className="font-mono text-title-md text-light-primary tabular-nums">
                    {item.rev}
                  </span>
                </div>
              ))}
            </div>
          </article>
        </section>
      </div>
    </PortalShell>
  );
}
