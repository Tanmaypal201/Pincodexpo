'use client';

import { useState } from 'react';

export default function HomePage() {
  const [pincode, setPincode] = useState('');
  const [areas, setAreas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();

    const trimmedPincode = pincode.trim();

    if (!trimmedPincode) {
      setError('Wrong input! Please enter a pincode.');
      setAreas([]);
      return;
    }

    if (!/^\d{6}$/.test(trimmedPincode)) {
      setError('Wrong input! Please enter a valid 6-digit pincode.');
      setAreas([]);
      return;
    }

    setLoading(true);
    setError('');
    setAreas([]);
    setSearched(true);

    try {
      const response = await fetch(`http://localhost:3000/api/pincode/${trimmedPincode}`);
      const contentType = response.headers.get('content-type') || '';

      if (!contentType.includes('application/json')) {
        throw new Error('Wrong input! Please enter a correct pincode.');
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Wrong input! Please enter a correct pincode.');
      }

      const result = data.area || [];

      if (!result.length) {
        setError('This is not a pincode of Bangalore!');
        return;
      }

      setAreas(result);
    } catch (err) {
      setError(err.message || 'Wrong input! Please enter a correct pincode.');
    } finally {
      setLoading(false);
    }
  };

  const handlePincodeChange = (e) => {
    const value = e.target.value;

    // simple check: only let digits through, cap at 6 characters
    if (/^\d{0,6}$/.test(value)) {
      setPincode(value);
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(47,143,106,0.7),_transparent_30%),linear-gradient(160deg,#0b3b2e_0%,#0f4c3a_45%,#17233f_100%)] p-6 text-white">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -left-20 top-[-160px] h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle_at_30%_30%,_#2f8f6a,_transparent_70%)] opacity-60 blur-[70px] animate-[float_26s_ease-in-out_infinite]" />
        <div className="absolute -right-24 bottom-[-180px] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle_at_60%_40%,_#d9ab3f,_transparent_70%)] opacity-30 blur-[70px] animate-[float_30s_ease-in-out_infinite_6s]" />
        <div className="absolute right-[8%] top-[30%] h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle_at_50%_50%,_#ff6b57,_transparent_70%)] opacity-20 blur-[70px] animate-[float_20s_ease-in-out_infinite_3s]" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:3px_3px] opacity-40 mix-blend-overlay" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-[560px] flex-col items-center justify-center">
        <header className="mb-8 text-center">
          <span className="mb-3 block text-[12px] font-medium uppercase tracking-[0.28em] text-[#d9ab3f]">
            Bengaluru
          </span>
          <h1 className="font-serif text-[clamp(2.6rem,7vw,3.6rem)] font-semibold tracking-[-0.01em] text-[#f6f3ea]">
            Pin<em className="italic text-[#ff6b57]">Expo</em>
          </h1>
          <div className="mx-auto my-4 h-[2px] w-16 bg-gradient-to-r from-transparent via-[#d9ab3f] to-transparent" />
          <p className="text-[15px] text-white/70">
            Find the area, district and locality behind any Bengaluru pincode.
          </p>
        </header>

        <section className="w-full rounded-[28px] border border-white/15 bg-white/8 p-7 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl">
          <form onSubmit={handleSearch} className="m-0">
            <div className={`flex items-center rounded-full bg-white/95 p-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.25)] transition-all duration-300 focus-within:shadow-[0_0_0_4px_rgba(217,171,63,0.35),0_8px_28px_rgba(0,0,0,0.3)] ${loading ? 'opacity-90' : ''}`}>
              <input
                type="text"
                inputMode="numeric"
                value={pincode}
                onChange={handlePincodeChange}
                placeholder="Enter a 6-digit pincode"
                className="flex-1 border-none bg-transparent px-5 py-[14px] font-mono text-base tracking-[0.04em] text-[#1c1c1c] outline-none placeholder:font-sans placeholder:text-[#9a9a94]"
                maxLength={6}
              />
              <button
                type="submit"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-none bg-[#1c1c1c] text-white transition-all duration-200 hover:scale-105 hover:bg-[#ff6b57] disabled:cursor-default disabled:opacity-80"
                disabled={loading}
                aria-label="Search pincode"
              >
                {loading ? (
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/35 border-t-white" />
                ) : (
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <circle cx="11" cy="11" r="7" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                )}
              </button>
            </div>
          </form>

          <div className={`overflow-hidden transition-all duration-500 ${error || areas.length ? 'mt-5 max-h-[460px] opacity-100' : 'max-h-0 opacity-0'}`}>
            {error && (
              <p className="mb-0 rounded-xl border border-[#ff6b57]/35 bg-[#ff6b57]/15 px-4 py-3 text-sm text-[#ffd9d2]">
                {error}
              </p>
            )}

            {areas.length > 0 && (
              <div className="mt-4">
                <h2 className="mb-3 text-[12px] font-medium uppercase tracking-[0.16em] text-white/55">
                  {areas.length} area{areas.length > 1 ? 's' : ''} found
                </h2>
                <ul className="max-h-[360px] list-none space-y-2.5 overflow-y-auto pr-1.5 [scrollbar-width:thin] [scrollbar-color:rgba(217,171,63,0.5)_transparent]">
                  {areas.map((item, index) => (
                    <li
                      key={`${item.Name}-${index}`}
                      className="rounded-2xl border border-white/10 bg-white/5 p-[14px_18px] transition-all duration-200 hover:translate-x-1 hover:bg-white/10"
                      style={{ animation: 'rise 0.45s ease both', animationDelay: `${index * 60}ms` }}
                    >
                      <p className="mb-1 text-[15px] font-semibold text-[#f6f3ea]">{item.Name}</p>
                      <p className="text-[13px] text-white/60">{item.District} · {item.State}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {!searched && (
            <p className="mt-4 text-center text-[13px] text-white/40">Try 560001, 560034, or 560066 to get started.</p>
          )}
        </section>

        <footer className="mt-7 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-white/35">
          Garden City · Silicon Valley of India
        </footer>
      </div>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,500&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500&display=swap');

        html {
          font-family: 'Inter', sans-serif;
        }

        @keyframes float {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(30px, -30px) scale(1.08); }
        }

        @keyframes rise {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-\[float_26s_ease-in-out_infinite\],
          .animate-\[float_30s_ease-in-out_infinite_6s\],
          .animate-\[float_20s_ease-in-out_infinite_3s\] {
            animation: none !important;
          }
        }
      `}</style>
    </main>
  );
}