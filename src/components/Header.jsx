import React from 'react'

import logoSvg from '../assets/logo.svg'

export default function Header({ darkMode, setDarkMode }) {
  // Exact colors from image
  const pageBg    = darkMode ? '#09090b' : '#fafafa'
  const textMain  = darkMode ? '#ffffff' : '#18181b'
  const textMuted = darkMode ? '#71717a' : '#71717a'
  const textFaint = darkMode ? '#52525b' : '#a1a1aa'
  const badgeBg   = darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)'
  const badgeBd   = darkMode ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.12)'
  // Stats box border — visible rectangular border around all 3 stats
  const statsBd   = darkMode ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.12)'
  const statsDivider = darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'

  return (
    <header
      className="flex flex-col items-center text-center"
      style={{ paddingTop: 40, paddingBottom: 32 }}
    >
      {/* ── Status badge ── */}
      <div
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase"
        style={{
          background: badgeBg,
          border: `1px solid ${badgeBd}`,
          color: textMuted,
          marginBottom: 32,
          letterSpacing: '0.08em',
        }}
      >
        <span
          style={{
            display: 'inline-block',
            width: 7,
            height: 7,
            borderRadius: '50%',
            background: '#22c55e',
            flexShrink: 0,
          }}
        />
        FREE &nbsp;·&nbsp; NO SIGNUP &nbsp;·&nbsp; 100% BROWSER
      </div>

      {/* ── App name ── */}
      {/* Image shows: indigo square icon with ⚡, then "CareerBoost" white + "AI" indigo */}
      <div className="flex items-center justify-center gap-4" style={{ marginBottom: 16 }}>
        {/* Logo icon box */}
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: 14,
            overflow: 'hidden',
            flexShrink: 0,
          }}
        >
          <img src={logoSvg} alt="CareerBoost AI logo" style={{ width: '100%', height: '100%', display: 'block' }} />
        </div>
        <h1
          style={{
            fontSize: '2.75rem',
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: '-0.03em',
            color: textMain,
          }}
        >
          CareerBoost{' '}
          <span style={{ color: '#6366f1' }}>AI</span>
        </h1>
      </div>

      {/* ── Tagline ── */}
      <p
        style={{
          color: textMuted,
          fontSize: '0.9375rem',
          lineHeight: 1.55,
          marginBottom: 28,
          maxWidth: 340,
        }}
      >
        Your all-in-one career toolkit — resume, cover letter,
        <br />ATS &amp; interviews
      </p>

      {/* ── Stats box — single bordered container with 3 cells ── */}
      <div
        className="inline-flex"
        style={{
          border: `1px solid ${statsBd}`,
          borderRadius: 12,
          overflow: 'hidden',
          marginBottom: 24,
        }}
      >
        {[
          { num: '4',  label: 'AI TOOLS' },
          { num: '₹0', label: 'COST'     },
          { num: '∞',  label: 'USES'     },
        ].map(({ num, label }, i) => (
          <div
            key={label}
            className="flex flex-col items-center justify-center"
            style={{
              padding: '14px 32px',
              borderLeft: i > 0 ? `1px solid ${statsDivider}` : 'none',
            }}
          >
            <span
              style={{
                fontSize: '1.25rem',
                fontWeight: 700,
                color: textMain,
                lineHeight: 1,
                marginBottom: 4,
              }}
            >
              {num}
            </span>
            <span
              style={{
                fontSize: '0.65rem',
                fontWeight: 600,
                color: textFaint,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
              }}
            >
              {label}
            </span>
          </div>
        ))}
      </div>

      {/* ── Dark mode toggle ── */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="inline-flex items-center gap-2 rounded-full text-sm font-medium transition-all duration-150"
        style={{
          background: badgeBg,
          border: `1px solid ${badgeBd}`,
          color: textMuted,
          padding: '8px 20px',
          cursor: 'pointer',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.borderColor = '#6366f1'
          e.currentTarget.style.color = textMain
        }}
        onMouseLeave={e => {
          e.currentTarget.style.borderColor = badgeBd
          e.currentTarget.style.color = textMuted
        }}
        aria-label="Toggle dark mode"
      >
        <span style={{ display: 'flex', alignItems: 'center' }}>
          {darkMode ? (
            // Sun icon
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="5"/>
              <line x1="12" y1="1" x2="12" y2="3"/>
              <line x1="12" y1="21" x2="12" y2="23"/>
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
              <line x1="1" y1="12" x2="3" y2="12"/>
              <line x1="21" y1="12" x2="23" y2="12"/>
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
            </svg>
          ) : (
            // Moon icon
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
            </svg>
          )}
        </span>
        <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
      </button>
    </header>
  )
}
