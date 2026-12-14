import { useState, type FormEvent } from 'react';
import { PortalShell } from '../../components/PortalShell';
import { Icon } from '../../components/Icon';
import { useApp } from '../../context/AppContext';

export function OwnerStaffRolesPage() {
  const { staff, toggleStaffRefund, addStaffMember } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [role, setRole] = useState('BARISTA');
  const [branch, setBranch] = useState('Jaipur · Main Branch');

  const handleInvite = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const parts = name.trim().split(' ');
    const shortName = parts.length > 1 ? `${parts[0]} ${parts[1][0]}.` : parts[0];
    addStaffMember({
      id: `s-${Date.now()}`,
      name: name.trim(),
      shortName,
      role: role.toUpperCase(),
      branch,
      refundsAllowed: false,
      status: 'ACTIVE',
    });
    setName('');
    setModalOpen(false);
  };

  return (
    <PortalShell portal="owner">
      <div className="p-gutter-lg xl:p-gutter-xl flex flex-col gap-gutter-lg">
        <header className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div>
            <span className="font-label text-label-sm uppercase text-light-primary">
              TEAM ACCESS &amp; SHIFT PINS
            </span>
            <h1 className="font-headline text-headline-lg text-light-on-surface">
              Staff &amp; Roles
            </h1>
          </div>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-dark-teal"
          >
            <Icon name="person_add" className="text-title-md" />
            <span>Invite Team Member</span>
          </button>
        </header>

        <section className="rounded-md bg-light-surface-container-low border border-light-outline-variant shadow-sm overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead className="border-b border-light-outline-variant bg-light-surface-container">
              <tr>
                <th className="px-gutter-lg py-gutter-md font-label text-label-sm uppercase text-light-on-surface-variant">
                  Team Member
                </th>
                <th className="px-gutter-lg py-gutter-md font-label text-label-sm uppercase text-light-on-surface-variant">
                  Role
                </th>
                <th className="px-gutter-lg py-gutter-md font-label text-label-sm uppercase text-light-on-surface-variant">
                  Branch
                </th>
                <th className="px-gutter-lg py-gutter-md font-label text-label-sm uppercase text-light-on-surface-variant">
                  POS Refunds
                </th>
                <th className="px-gutter-lg py-gutter-md font-label text-label-sm uppercase text-light-on-surface-variant text-right">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant">
              {staff.map((m) => (
                <tr key={m.id}>
                  <td className="px-gutter-lg py-gutter-md font-title text-title-md text-light-on-surface">
                    {m.name}
                  </td>
                  <td className="px-gutter-lg py-gutter-md font-mono text-mono-md text-light-on-surface-variant">
                    {m.role}
                  </td>
                  <td className="px-gutter-lg py-gutter-md font-body text-body-md text-light-on-surface-variant">
                    {m.branch}
                  </td>
                  <td className="px-gutter-lg py-gutter-md">
                    <input
                      type="checkbox"
                      checked={m.refundsAllowed}
                      onChange={() => toggleStaffRefund(m.id)}
                      aria-label={`Allow POS Refunds for ${m.name}`}
                      className="rounded text-light-primary focus:ring-light-primary"
                    />
                  </td>
                  <td
                    className={`px-gutter-lg py-gutter-md text-right font-mono text-mono-md uppercase ${
                      m.status === 'KDS ONLY' ? 'text-light-on-surface-variant' : 'text-success'
                    }`}
                  >
                    {m.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-dark-espresso/40 p-gutter-md">
            <form
              onSubmit={handleInvite}
              className="w-full max-w-md rounded-md bg-light-surface border border-light-outline-variant shadow-lg p-gutter-lg flex flex-col gap-gutter-md"
            >
              <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-sm">
                <h2 className="font-headline text-headline-md">Invite Team Member</h2>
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
                  Full Name
                </label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Kabir Verma"
                  className="rounded border border-light-outline-variant bg-light-surface-container-low px-gutter-md py-gutter-sm font-body text-body-md"
                />
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <label className="font-label text-label-sm uppercase text-light-on-surface-variant">
                  Role
                </label>
                <input
                  required
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="rounded border border-light-outline-variant bg-light-surface-container-low px-gutter-md py-gutter-sm font-body text-body-md"
                />
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <label className="font-label text-label-sm uppercase text-light-on-surface-variant">
                  Branch
                </label>
                <select
                  value={branch}
                  onChange={(e) => setBranch(e.target.value)}
                  className="rounded border border-light-outline-variant bg-light-surface-container-low px-gutter-md py-gutter-sm font-body text-body-md"
                >
                  <option>Jaipur · Main Branch</option>
                  <option>Jaipur · Johari Bazaar</option>
                  <option>Udaipur · Lakeview</option>
                </select>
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
                  Send Invite
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </PortalShell>
  );
}
