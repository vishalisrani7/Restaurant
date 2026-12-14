import { useState, type FormEvent } from 'react';
import { PortalShell } from '../../components/PortalShell';
import { Icon } from '../../components/Icon';
import { useApp } from '../../context/AppContext';
import type { MenuCategory } from '../../data/seed';

export function OwnerMenuConfigPage() {
  const { menu, toggleMenuVisible, addMenuItem } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [category, setCategory] = useState<MenuCategory>('kitchen');
  const [price, setPrice] = useState('420');
  const [shortDesc, setShortDesc] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    addMenuItem({
      id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      name: name.trim(),
      shortName: name.trim(),
      category,
      categoryLabel: category === 'coffee' ? 'SLOW BAR' : category === 'pastry' ? 'PATISSERIE' : 'KITCHEN',
      price: parseInt(price, 10) || 350,
      description: shortDesc.trim() || 'Seasonal specialty crafted fresh at THE AMBER ROOM.',
      shortDesc: shortDesc.trim() || 'Seasonal specialty',
      prepTime: 'PREP ~08 MIN',
      image: '/assets/02_guest_menu_2_36dd2cedfc.jpg',
      available: true,
      visible: true,
      placement: 'STANDARD',
    });
    setName('');
    setShortDesc('');
    setModalOpen(false);
  };

  return (
    <PortalShell portal="owner">
      <div className="p-gutter-lg xl:p-gutter-xl flex flex-col gap-gutter-lg">
        <header className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div>
            <span className="font-label text-label-sm uppercase text-light-primary">
              CATALOG, PRICING &amp; PHOTOGRAPHY
            </span>
            <h1 className="font-headline text-headline-lg text-light-on-surface">
              Menu &amp; Media
            </h1>
          </div>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-dark-teal"
          >
            <Icon name="add" className="text-title-md" />
            <span>New Menu Item</span>
          </button>
        </header>

        {/* Editorial Menu Catalog Table */}
        <section className="rounded-md bg-light-surface-container-low border border-light-outline-variant shadow-sm overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead className="border-b border-light-outline-variant bg-light-surface-container">
              <tr>
                <th className="px-gutter-lg py-gutter-md font-label text-label-sm uppercase text-light-on-surface-variant">
                  Dish &amp; Photography
                </th>
                <th className="px-gutter-lg py-gutter-md font-label text-label-sm uppercase text-light-on-surface-variant">
                  Category
                </th>
                <th className="px-gutter-lg py-gutter-md font-label text-label-sm uppercase text-light-on-surface-variant">
                  Price
                </th>
                <th className="px-gutter-lg py-gutter-md font-label text-label-sm uppercase text-light-on-surface-variant">
                  Placement
                </th>
                <th className="px-gutter-lg py-gutter-md font-label text-label-sm uppercase text-light-on-surface-variant text-right">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant">
              {menu.map((item) => (
                <tr key={item.id}>
                  <td className="px-gutter-lg py-gutter-md flex items-center gap-gutter-md">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-12 rounded object-cover shrink-0"
                    />
                    <div>
                      <p className="font-title text-title-md text-light-on-surface">{item.name}</p>
                      <span className="font-body text-body-md text-light-on-surface-variant">
                        {item.shortDesc}
                      </span>
                    </div>
                  </td>
                  <td className="px-gutter-lg py-gutter-md font-mono text-mono-md text-light-on-surface-variant uppercase">
                    {item.category === 'coffee' ? 'SLOW BAR' : item.category.toUpperCase()}
                  </td>
                  <td className="px-gutter-lg py-gutter-md font-mono text-title-md text-light-primary tabular-nums">
                    ₹{item.price.toLocaleString('en-IN')}
                  </td>
                  <td className="px-gutter-lg py-gutter-md">
                    <span
                      className={`font-mono text-mono-md uppercase ${
                        item.placement === 'HERO FEATURED'
                          ? 'text-light-primary'
                          : 'text-light-on-surface-variant'
                      }`}
                    >
                      {item.placement}
                    </span>
                  </td>
                  <td className="px-gutter-lg py-gutter-md text-right">
                    <button
                      type="button"
                      onClick={() => toggleMenuVisible(item.id)}
                      className={`px-gutter-md py-gutter-xs rounded bg-light-surface border border-light-outline-variant font-mono text-mono-md uppercase ${
                        item.visible ? 'text-success' : 'text-light-on-surface-variant'
                      }`}
                    >
                      {item.visible ? 'LIVE' : 'HIDDEN'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* New Menu Item Modal */}
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-dark-espresso/40 p-gutter-md">
            <form
              onSubmit={handleSubmit}
              className="w-full max-w-md rounded-md bg-light-surface border border-light-outline-variant shadow-lg p-gutter-lg flex flex-col gap-gutter-md"
            >
              <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-sm">
                <h2 className="font-headline text-headline-md">New Menu Item</h2>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close modal"
                  className="text-light-on-surface-variant hover:text-light-on-surface"
                >
                  <Icon name="close" />
                </button>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <label className="font-label text-label-sm uppercase text-light-on-surface-variant">
                  Dish Name
                </label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Pistachio Rose Kouign-Amann"
                  className="rounded border border-light-outline-variant bg-light-surface-container-low px-gutter-md py-gutter-sm font-body text-body-md"
                />
              </div>
              <div className="grid grid-cols-2 gap-gutter-sm">
                <div className="flex flex-col gap-gutter-xs">
                  <label className="font-label text-label-sm uppercase text-light-on-surface-variant">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as MenuCategory)}
                    className="rounded border border-light-outline-variant bg-light-surface-container-low px-gutter-md py-gutter-sm font-body text-body-md"
                  >
                    <option value="coffee">Slow Bar</option>
                    <option value="kitchen">Kitchen</option>
                    <option value="pastry">Patisserie</option>
                  </select>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <label className="font-label text-label-sm uppercase text-light-on-surface-variant">
                    Price (₹)
                  </label>
                  <input
                    required
                    type="number"
                    min={1}
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="rounded border border-light-outline-variant bg-light-surface-container-low px-gutter-md py-gutter-sm font-mono text-mono-md"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <label className="font-label text-label-sm uppercase text-light-on-surface-variant">
                  Short Description
                </label>
                <input
                  type="text"
                  value={shortDesc}
                  onChange={(e) => setShortDesc(e.target.value)}
                  placeholder="Tasting notes or key ingredients"
                  className="rounded border border-light-outline-variant bg-light-surface-container-low px-gutter-md py-gutter-sm font-body text-body-md"
                />
              </div>
              <div className="flex justify-end gap-gutter-sm pt-gutter-sm">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-gutter-md py-gutter-xs rounded border border-light-outline-variant bg-light-surface font-label text-label-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-gutter-lg py-gutter-xs rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-dark-teal"
                >
                  Add Item
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </PortalShell>
  );
}
