import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Monogram } from '../../components/Monogram';
import { useApp } from '../../context/AppContext';

const STAFF_OPTIONS = ['Aarav S.', 'Priya K.', 'Vikram R.'];

export function StaffPinLoginPage() {
  const { activeStaff, setActiveStaff, activeBranch, brand, showToast } = useApp();
  const navigate = useNavigate();
  const [digits, setDigits] = useState('');

  const handleKey = (d: string) => {
    if (digits.length < 4) setDigits((prev) => prev + d);
  };

  const handleEnter = () => {
    showToast(`Signed in as ${activeStaff}`);
    navigate('/staff/pos');
  };

  const display =
    digits.length > 0
      ? Array.from({ length: digits.length }).map(() => '●').join(' ') +
        (digits.length < 4 ? ' ' + Array.from({ length: 4 - digits.length }).map(() => '○').join(' ') : '')
      : '• • • •';

  return (
    <div className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-12 bg-light-surface">
      {/* Left: Branded Shift Context */}
      <section className="lg:col-span-5 lg:min-h-screen bg-light-primary text-light-on-primary p-gutter-xl flex flex-col justify-between gap-gutter-xl">
        <div className="flex items-center gap-gutter-sm">
          <Monogram size={32} variant="inverted" />
          <span className="font-display text-title-lg text-pure-white">{brand.name}</span>
        </div>

        <div className="flex flex-col gap-gutter-md">
          <span className="font-mono text-mono-md text-golden-amber uppercase">
            {activeBranch} · TERMINAL 01
          </span>
          <h1 className="font-headline text-display-lg text-pure-white text-balance">
            Morning Service Shift
          </h1>
          <p className="font-body text-body-lg text-pale-mint max-w-prose">
            Select your staff profile and enter your 4-digit PIN to access POS, Table Floor, and
            Kitchen controls.
          </p>
        </div>

        <span className="font-mono text-mono-md text-pale-mint uppercase">
          Platform · NEVER PLAIN
        </span>
      </section>

      {/* Right: Staff Selector & PIN Pad */}
      <main className="lg:col-span-7 min-h-[60vh] lg:min-h-screen p-gutter-xl flex flex-col items-center justify-center">
        <div className="w-full max-w-sm flex flex-col gap-gutter-lg">
          {/* Staff Member Picker */}
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase text-light-primary">
              SELECT STAFF MEMBER
            </span>
            <div className="grid grid-cols-3 gap-gutter-xs">
              {STAFF_OPTIONS.map((name) => {
                const active = activeStaff === name;
                return (
                  <button
                    key={name}
                    type="button"
                    onClick={() => setActiveStaff(name)}
                    className={`py-gutter-sm px-gutter-xs rounded font-label text-label-lg shadow-sm transition-colors duration-state-change ${
                      active
                        ? 'bg-light-primary text-light-on-primary'
                        : 'border border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container'
                    }`}
                  >
                    {name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* PIN Dots Display */}
          <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant shadow-sm p-gutter-md flex items-center justify-between">
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
              SHIFT PIN
            </span>
            <span className="font-mono text-headline-md text-light-on-surface tracking-widest">
              {display}
            </span>
          </div>

          {/* Numeric Keypad */}
          <div className="grid grid-cols-3 gap-gutter-sm">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => handleKey(num)}
                className="py-gutter-md rounded border border-light-outline-variant bg-light-surface-container-low shadow-sm font-mono text-title-lg text-light-on-surface hover:bg-light-surface-container"
              >
                {num}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setDigits('')}
              className="py-gutter-md rounded border border-light-outline-variant bg-light-surface font-label text-label-lg text-light-on-surface-variant hover:bg-light-surface-container"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => handleKey('0')}
              className="py-gutter-md rounded border border-light-outline-variant bg-light-surface-container-low shadow-sm font-mono text-title-lg text-light-on-surface hover:bg-light-surface-container"
            >
              0
            </button>
            <button
              type="button"
              onClick={handleEnter}
              className="py-gutter-md rounded bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm inline-flex items-center justify-center hover:bg-dark-teal active:bg-dark-teal"
            >
              Enter
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
