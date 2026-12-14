import { useState } from 'react';
import { PortalShell } from '../../components/PortalShell';
import { useApp } from '../../context/AppContext';

export function OwnerExperiencePage() {
  const { experience, updateExperience, showToast } = useApp();
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    showToast('Wi-Fi, Gaming & Rewards settings saved');
    setTimeout(() => setSaved(false), 1800);
  };

  return (
    <PortalShell portal="owner">
      <div className="p-gutter-lg xl:p-gutter-xl flex flex-col gap-gutter-xl">
        <header className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div>
            <span className="font-label text-label-sm uppercase text-light-primary">
              GUEST ENGAGEMENT MODULES
            </span>
            <h1 className="font-headline text-headline-lg text-light-on-surface">
              Wi-Fi, Games &amp; Rewards
            </h1>
          </div>
          <button
            type="button"
            onClick={handleSave}
            className="px-gutter-lg py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-dark-teal"
          >
            {saved ? 'Configuration Saved' : 'Save Configuration'}
          </button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg">
          {/* Guest Wi-Fi Module */}
          <section className="rounded-md bg-light-surface-container-low border border-light-outline-variant shadow-sm p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-md text-light-on-surface">Guest Wi-Fi</h2>
              <span className="font-mono text-mono-md text-success uppercase">ACTIVE</span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="wifi-ssid"
                className="font-label text-label-sm uppercase text-light-on-surface-variant"
              >
                Network SSID
              </label>
              <input
                id="wifi-ssid"
                type="text"
                value={experience.wifiSsid}
                onChange={(e) => updateExperience({ wifiSsid: e.target.value })}
                className="rounded border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm font-mono text-mono-md text-light-on-surface"
              />
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="wifi-key"
                className="font-label text-label-sm uppercase text-light-on-surface-variant"
              >
                Passcode
              </label>
              <input
                id="wifi-key"
                type="text"
                value={experience.wifiPasscode}
                onChange={(e) => updateExperience({ wifiPasscode: e.target.value })}
                className="rounded border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm font-mono text-mono-md text-light-on-surface"
              />
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="wifi-dur"
                className="font-label text-label-sm uppercase text-light-on-surface-variant"
              >
                Session Limit
              </label>
              <select
                id="wifi-dur"
                value={experience.wifiLimit}
                onChange={(e) => updateExperience({ wifiLimit: e.target.value })}
                className="rounded border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface"
              >
                <option>4 Hours per Table Scan</option>
                <option>2 Hours per Table Scan</option>
                <option>Unlimited</option>
              </select>
            </div>
          </section>

          {/* Social Gaming Module */}
          <section className="rounded-md bg-light-surface-container-low border border-light-outline-variant shadow-sm p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Table Gaming
              </h2>
              <span className="font-mono text-mono-md text-success uppercase">ENABLED</span>
            </div>
            {[
              { key: 'enableImposter' as const, label: 'Espresso Imposter' },
              { key: 'enableTrivia' as const, label: 'Roast & Riddle Trivia' },
              { key: 'enableCrossTable' as const, label: 'Cross-Table Lobby' },
              { key: 'enableLeaderboard' as const, label: 'Live Table Leaderboard' },
            ].map((item) => (
              <label
                key={item.key}
                className="flex items-center justify-between p-gutter-sm rounded border border-light-outline-variant bg-light-surface cursor-pointer"
              >
                <span className="font-body text-body-md text-light-on-surface">{item.label}</span>
                <input
                  type="checkbox"
                  checked={experience[item.key]}
                  onChange={(e) => updateExperience({ [item.key]: e.target.checked })}
                  className="rounded text-light-primary focus:ring-light-primary"
                />
              </label>
            ))}
          </section>

          {/* Amber Rewards Module */}
          <section className="rounded-md bg-light-surface-container-low border border-light-outline-variant shadow-sm p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Amber Rewards
              </h2>
              <span className="font-mono text-mono-md text-light-primary uppercase">LOYALTY</span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="pts-rate"
                className="font-label text-label-sm uppercase text-light-on-surface-variant"
              >
                Earn Rate
              </label>
              <input
                id="pts-rate"
                type="text"
                value={experience.earnRate}
                onChange={(e) => updateExperience({ earnRate: e.target.value })}
                className="rounded border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface"
              />
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="game-bonus"
                className="font-label text-label-sm uppercase text-light-on-surface-variant"
              >
                Game Winner Bonus
              </label>
              <input
                id="game-bonus"
                type="text"
                value={experience.gameBonus}
                onChange={(e) => updateExperience({ gameBonus: e.target.value })}
                className="rounded border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm font-mono text-mono-md text-light-on-surface"
              />
            </div>
            <div className="p-gutter-sm rounded bg-light-surface border border-light-outline-variant">
              <span className="font-label text-label-sm uppercase text-light-primary block">
                TOP REDEMPTION
              </span>
              <span className="font-body text-body-md text-light-on-surface">
                250 Pts = Free Single-Origin Pour Over
              </span>
            </div>
          </section>
        </div>
      </div>
    </PortalShell>
  );
}
