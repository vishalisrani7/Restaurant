import { useState } from 'react';
import { PortalShell } from '../../components/PortalShell';
import { Monogram } from '../../components/Monogram';
import { useApp } from '../../context/AppContext';

export function OwnerBrandStudioPage() {
  const { brand, updateBrand, showToast } = useApp();
  const [saved, setSaved] = useState(false);

  const handlePublish = () => {
    setSaved(true);
    showToast('Brand changes published to Guest Portal');
    setTimeout(() => setSaved(false), 1800);
  };

  const isDarkPreview = brand.themeMode === 'dark';

  return (
    <PortalShell portal="owner">
      <div className="flex-1 grid grid-cols-1 xl:grid-cols-12 min-h-screen">
        {/* Left: Brand Identity Controls */}
        <section className="xl:col-span-7 p-gutter-lg xl:p-gutter-xl flex flex-col gap-gutter-lg xl:border-r border-light-outline-variant">
          <header className="flex flex-wrap items-center justify-between gap-gutter-md">
            <div>
              <span className="font-label text-label-sm uppercase text-light-primary">
                WHITE-LABEL IDENTITY ENGINE
              </span>
              <h1 className="font-headline text-headline-lg text-light-on-surface">Brand Studio</h1>
            </div>
            <button
              type="button"
              onClick={handlePublish}
              className="px-gutter-lg py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-dark-teal"
            >
              {saved ? 'Published!' : 'Publish Brand Changes'}
            </button>
          </header>

          {/* Cafe Identity Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="input-cafe-name"
                className="font-label text-label-sm uppercase text-light-on-surface-variant"
              >
                Café Display Name
              </label>
              <input
                id="input-cafe-name"
                type="text"
                value={brand.name}
                onChange={(e) => updateBrand({ name: e.target.value })}
                className="rounded border border-light-outline-variant bg-light-surface-container-low px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-light-primary"
              />
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="input-tagline"
                className="font-label text-label-sm uppercase text-light-on-surface-variant"
              >
                Brand Tagline
              </label>
              <input
                id="input-tagline"
                type="text"
                value={brand.tagline}
                onChange={(e) => updateBrand({ tagline: e.target.value })}
                className="rounded border border-light-outline-variant bg-light-surface-container-low px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-light-primary"
              />
            </div>
          </div>

          {/* Logo & Cover Hero */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant shadow-sm p-gutter-md flex items-center justify-between">
              <div className="flex items-center gap-gutter-sm">
                <Monogram size={32} />
                <div>
                  <p className="font-title text-title-md text-light-on-surface">Brand Monogram</p>
                  <span className="font-mono text-mono-md text-light-on-surface-variant">
                    SVG · VECTOR
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => showToast('Brand monogram upload ready')}
                className="px-gutter-sm py-gutter-xs rounded border border-light-outline-variant bg-light-surface font-label text-label-sm uppercase text-light-on-surface"
              >
                Replace
              </button>
            </div>

            <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant shadow-sm p-gutter-md flex items-center justify-between">
              <div className="flex items-center gap-gutter-sm">
                <img
                  src="/assets/01_guest_welcome_1_69d25d4ad0.jpg"
                  alt="Current hero cover"
                  className="w-10 h-10 rounded object-cover"
                />
                <div>
                  <p className="font-title text-title-md text-light-on-surface">Homepage Cover</p>
                  <span className="font-mono text-mono-md text-light-on-surface-variant">
                    4:3 · HERO PHOTO
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => showToast('Hero photo uploader opened')}
                className="px-gutter-sm py-gutter-xs rounded border border-light-outline-variant bg-light-surface font-label text-label-sm uppercase text-light-on-surface"
              >
                Upload
              </button>
            </div>
          </div>

          {/* Palette & Theme Mode */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant shadow-sm p-gutter-md flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                Colour System
              </span>
              <div className="grid grid-cols-2 gap-gutter-xs">
                {[
                  { label: 'Warm Ivory', cls: 'bg-warm-ivory border border-light-outline-variant' },
                  { label: 'Deep Teal', cls: 'bg-deep-teal' },
                  { label: 'Coral', cls: 'bg-coral' },
                  { label: 'Amber', cls: 'bg-golden-amber' },
                ].map((sw) => (
                  <div key={sw.label} className="flex items-center gap-gutter-xs">
                    <span className={`w-5 h-5 rounded shrink-0 ${sw.cls}`} />
                    <span className="font-mono text-mono-md text-light-on-surface">{sw.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant shadow-sm p-gutter-md flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                Customer Theme Polarity
              </span>
              <div className="grid grid-cols-2 gap-gutter-xs">
                <button
                  type="button"
                  onClick={() => updateBrand({ themeMode: 'light' })}
                  className={`py-gutter-xs rounded font-label text-label-lg ${
                    brand.themeMode === 'light'
                      ? 'bg-light-primary text-light-on-primary'
                      : 'border border-light-outline-variant bg-light-surface text-light-on-surface'
                  }`}
                >
                  Warm Ivory
                </button>
                <button
                  type="button"
                  onClick={() => updateBrand({ themeMode: 'dark' })}
                  className={`py-gutter-xs rounded font-label text-label-lg ${
                    brand.themeMode === 'dark'
                      ? 'bg-light-primary text-light-on-primary'
                      : 'border border-light-outline-variant bg-light-surface text-light-on-surface'
                  }`}
                >
                  Dark Espresso
                </button>
              </div>
            </div>
          </div>

          {/* Typography & Menu Layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="font-combo"
                className="font-label text-label-sm uppercase text-light-on-surface-variant"
              >
                Typography Pairing
              </label>
              <select
                id="font-combo"
                value={brand.fontPairing}
                onChange={(e) => updateBrand({ fontPairing: e.target.value })}
                className="rounded border border-light-outline-variant bg-light-surface-container-low px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface"
              >
                <option>Gelasio Serif + Lato Sans (Editorial)</option>
                <option>Noto Serif + Commissioner (Classic)</option>
                <option>Bitter + Poppins (Modern Bistro)</option>
              </select>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="menu-layout"
                className="font-label text-label-sm uppercase text-light-on-surface-variant"
              >
                Menu Presentation
              </label>
              <select
                id="menu-layout"
                value={brand.menuLayout}
                onChange={(e) => updateBrand({ menuLayout: e.target.value })}
                className="rounded border border-light-outline-variant bg-light-surface-container-low px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface"
              >
                <option>Editorial Signature + Curated List</option>
                <option>Minimalist Text-First Tasting Menu</option>
                <option>Visual Photography Showcase</option>
              </select>
            </div>
          </div>

          {/* Branch-Specific Details */}
          <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant shadow-sm p-gutter-md grid grid-cols-1 gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="branch-addr"
                className="font-label text-label-sm uppercase text-light-on-surface-variant"
              >
                Branch Address
              </label>
              <input
                id="branch-addr"
                type="text"
                value={brand.address}
                onChange={(e) => updateBrand({ address: e.target.value })}
                className="w-full rounded border border-light-outline-variant bg-light-surface px-gutter-sm py-gutter-xs font-body text-body-md text-light-on-surface"
              />
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="branch-contact"
                className="font-label text-label-sm uppercase text-light-on-surface-variant"
              >
                Contact &amp; Socials
              </label>
              <input
                id="branch-contact"
                type="text"
                value={brand.contact}
                onChange={(e) => updateBrand({ contact: e.target.value })}
                className="w-full rounded border border-light-outline-variant bg-light-surface px-gutter-sm py-gutter-xs font-body text-body-md text-light-on-surface"
              />
            </div>
          </div>
        </section>

        {/* Right: Live Customer Mobile Preview */}
        <aside className="xl:col-span-5 p-gutter-xl bg-light-surface-container flex flex-col items-center justify-center gap-gutter-md">
          <span className="font-label text-label-sm uppercase text-light-primary">
            LIVE CUSTOMER PREVIEW
          </span>
          <div
            className={`w-full max-w-[300px] rounded-xl border-2 p-gutter-md shadow-md flex flex-col gap-gutter-md transition-colors duration-200 ${
              isDarkPreview
                ? 'bg-[#1B2220] border-[#3D4A45] text-[#FFF8F0]'
                : 'bg-warm-ivory border-light-outline-variant text-light-on-surface'
            }`}
          >
            <div className="flex items-center justify-between border-b border-light-outline-variant/40 pb-gutter-xs">
              <Monogram size={22} variant={isDarkPreview ? 'inverted' : 'default'} />
              <span className="font-mono text-[10px] text-light-primary uppercase">TABLE 08</span>
            </div>
            <img
              src="/assets/01_guest_welcome_1_69d25d4ad0.jpg"
              alt="Preview cover"
              className="w-full aspect-[4/3] object-cover rounded border border-light-outline-variant/40"
            />
            <div className="flex flex-col gap-1">
              <span className="font-label text-[10px] uppercase text-light-primary">
                COFFEE · FOOD · GOOD COMPANY
              </span>
              <h2 className="font-display text-headline-md leading-tight">{brand.name}</h2>
              <p className="font-headline text-body-md italic text-light-primary">
                {brand.tagline}
              </p>
            </div>
            <div className="w-full py-gutter-xs rounded bg-light-primary text-light-on-primary font-label text-label-sm text-center uppercase">
              Explore Menu
            </div>
            <span className="text-center font-mono text-[9px] uppercase opacity-70">
              {brand.address}
            </span>
          </div>
        </aside>
      </div>
    </PortalShell>
  );
}
