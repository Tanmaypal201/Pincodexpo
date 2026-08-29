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
        setError('Wrong input! Please enter a correct pincode.');
        return;
      }

      setAreas(result);
    } catch (err) {
      setError(err.message || 'Wrong input! Please enter a correct pincode.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="page">
      {/* ambient garden-city background */}
      <div className="bg-layer">
        <div className="blob blob-a" />
        <div className="blob blob-b" />
        <div className="blob blob-c" />
        <div className="grain" />
      </div>

      <div className="content">
        <header className="hero">
          <span className="eyebrow">Bengaluru</span>
          <h1 className="title">
            Pin<em>Expo</em>
          </h1>
          <div className="rule" />
          <p className="subtitle">Find the area, district and locality behind any Bengaluru pincode.</p>
        </header>

        <section className="glass-panel">
          <form onSubmit={handleSearch} className="search-row">
            <div className={`search-bar ${loading ? 'is-loading' : ''}`}>
              <input
                type="text"
                inputMode="numeric"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                placeholder="Enter a 6-digit pincode"
                className="search-input"
                maxLength={6}
              />
              <button
                type="submit"
                className="search-btn"
                disabled={loading}
                aria-label="Search pincode"
              >
                {loading ? (
                  <span className="spinner" />
                ) : (
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <circle cx="11" cy="11" r="7" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                )}
              </button>
            </div>
          </form>

          <div className={`result-zone ${error || areas.length ? 'is-open' : ''}`}>
            {error && (
              <p className="error-note">{error}</p>
            )}

            {areas.length > 0 && (
              <div>
                <h2 className="result-heading">
                  {areas.length} area{areas.length > 1 ? 's' : ''} found
                </h2>
                <ul className="result-list">
                  {areas.map((item, index) => (
                    <li
                      key={`${item.Name}-${index}`}
                      className="result-card"
                      style={{ animationDelay: `${index * 60}ms` }}
                    >
                      <p className="result-name">{item.Name}</p>
                      <p className="result-meta">{item.District} · {item.State}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {!searched && (
            <p className="hint">Try 560001, 560034, or 560066 to get started.</p>
          )}
        </section>

        <footer className="foot">Garden City · Silicon Valley of India</footer>
      </div>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,500&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500&display=swap');

        :root {
          --forest: #0b3b2e;
          --teal: #0f4c3a;
          --dusk: #17233f;
          --gold: #d9ab3f;
          --coral: #ff6b57;
          --cream: #f6f3ea;
        }

        * {
          box-sizing: border-box;
        }
      `}</style>

      <style jsx>{`
        .page {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          overflow: hidden;
          background: linear-gradient(160deg, var(--forest) 0%, var(--teal) 45%, var(--dusk) 100%);
          font-family: 'Inter', sans-serif;
        }

        .bg-layer {
          position: absolute;
          inset: 0;
          overflow: hidden;
          z-index: 0;
        }

        .blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(70px);
          opacity: 0.55;
          animation: drift 22s ease-in-out infinite;
        }

        .blob-a {
          width: 480px;
          height: 480px;
          top: -160px;
          left: -120px;
          background: radial-gradient(circle at 30% 30%, #2f8f6a, transparent 70%);
          animation-duration: 26s;
        }

        .blob-b {
          width: 420px;
          height: 420px;
          bottom: -180px;
          right: -100px;
          background: radial-gradient(circle at 60% 40%, var(--gold), transparent 70%);
          opacity: 0.28;
          animation-duration: 30s;
          animation-delay: -6s;
        }

        .blob-c {
          width: 360px;
          height: 360px;
          top: 30%;
          right: 8%;
          background: radial-gradient(circle at 50% 50%, var(--coral), transparent 70%);
          opacity: 0.16;
          animation-duration: 20s;
          animation-delay: -3s;
        }

        .grain {
          position: absolute;
          inset: 0;
          background-image: radial-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px);
          background-size: 3px 3px;
          mix-blend-mode: overlay;
          opacity: 0.4;
        }

        @keyframes drift {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(30px, -30px) scale(1.08); }
        }

        .content {
          position: relative;
          z-index: 1;
          width: 100%;
          max-width: 560px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .hero {
          text-align: center;
          margin-bottom: 32px;
        }

        .eyebrow {
          display: inline-block;
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px;
          letter-spacing: 0.28em;
          text-transform: uppercase;
          color: var(--gold);
          margin-bottom: 10px;
        }

        .title {
          font-family: 'Fraunces', serif;
          font-weight: 600;
          font-size: clamp(2.6rem, 7vw, 3.6rem);
          color: var(--cream);
          margin: 0;
          letter-spacing: -0.01em;
        }

        .title em {
          font-style: italic;
          font-weight: 500;
          color: var(--coral);
        }

        .rule {
          width: 64px;
          height: 2px;
          margin: 18px auto 16px;
          background: linear-gradient(90deg, transparent, var(--gold), transparent);
        }

        .subtitle {
          color: rgba(246, 243, 234, 0.7);
          font-size: 15px;
          margin: 0;
        }

        .glass-panel {
          width: 100%;
          padding: 28px;
          border-radius: 28px;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.16);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.15);
        }

        .search-row {
          margin: 0;
        }

        .search-bar {
          position: relative;
          display: flex;
          align-items: center;
          background: rgba(255, 255, 255, 0.95);
          border-radius: 999px;
          padding: 6px;
          padding-right: 6px;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
          transition: box-shadow 0.35s ease, transform 0.35s ease;
        }

        .search-bar:focus-within {
          box-shadow: 0 0 0 4px rgba(217, 171, 63, 0.35), 0 8px 28px rgba(0, 0, 0, 0.3);
          transform: translateY(-1px);
        }

        .search-input {
          flex: 1;
          border: none;
          outline: none;
          background: transparent;
          padding: 14px 20px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 16px;
          letter-spacing: 0.04em;
          color: #1c1c1c;
        }

        .search-input::placeholder {
          font-family: 'Inter', sans-serif;
          color: #9a9a94;
          letter-spacing: normal;
        }

        .search-btn {
          flex-shrink: 0;
          width: 48px;
          height: 48px;
          border-radius: 50%;
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #1c1c1c;
          color: #fff;
          cursor: pointer;
          transition: background 0.25s ease, transform 0.25s ease;
        }

        .search-btn:hover:not(:disabled) {
          background: var(--coral);
          transform: scale(1.06);
        }

        .search-btn:active:not(:disabled) {
          transform: scale(0.94);
        }

        .search-btn:disabled {
          cursor: default;
          opacity: 0.85;
        }

        .spinner {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          border: 2px solid rgba(255, 255, 255, 0.35);
          border-top-color: #fff;
          animation: spin 0.7s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .result-zone {
          max-height: 0;
          overflow: hidden;
          opacity: 0;
          transition: max-height 0.5s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.4s ease, margin-top 0.4s ease;
        }

        .result-zone.is-open {
          max-height: 460px;
          opacity: 1;
          margin-top: 22px;
        }

        .error-note {
          margin: 0;
          padding: 14px 16px;
          border-radius: 14px;
          background: rgba(255, 107, 87, 0.14);
          border: 1px solid rgba(255, 107, 87, 0.35);
          color: #ffd9d2;
          font-size: 14px;
        }

        .result-heading {
          font-family: 'Inter', sans-serif;
          font-size: 12px;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: rgba(246, 243, 234, 0.55);
          margin: 0 0 12px;
        }

        .result-list {
          list-style: none;
          margin: 0;
          padding: 0 6px 4px 0;
          display: flex;
          flex-direction: column;
          gap: 10px;
          max-height: 360px;
          overflow-y: auto;
          scrollbar-width: thin;
          scrollbar-color: rgba(217, 171, 63, 0.5) transparent;
          mask-image: linear-gradient(to bottom, #000 calc(100% - 24px), transparent 100%);
          -webkit-mask-image: linear-gradient(to bottom, #000 calc(100% - 24px), transparent 100%);
        }

        .result-list::-webkit-scrollbar {
          width: 6px;
        }

        .result-list::-webkit-scrollbar-track {
          background: transparent;
        }

        .result-list::-webkit-scrollbar-thumb {
          background: rgba(217, 171, 63, 0.45);
          border-radius: 999px;
        }

        .result-list::-webkit-scrollbar-thumb:hover {
          background: rgba(217, 171, 63, 0.7);
        }

        .result-card {
          padding: 14px 18px;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.07);
          border: 1px solid rgba(255, 255, 255, 0.12);
          transition: background 0.25s ease, transform 0.25s ease;
          animation: rise 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .result-card:hover {
          background: rgba(255, 255, 255, 0.12);
          transform: translateX(3px);
        }

        @keyframes rise {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .result-name {
          margin: 0 0 4px;
          font-weight: 600;
          color: var(--cream);
          font-size: 15px;
        }

        .result-meta {
          margin: 0;
          font-size: 13px;
          color: rgba(246, 243, 234, 0.6);
        }

        .hint {
          margin: 18px 0 0;
          text-align: center;
          font-size: 13px;
          color: rgba(246, 243, 234, 0.4);
        }

        .foot {
          margin-top: 28px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: rgba(246, 243, 234, 0.35);
        }

        @media (prefers-reduced-motion: reduce) {
          .blob { animation: none; }
          .search-card, .result-card { animation: none; }
        }
      `}</style>
    </main>
  );
}