import React from 'react'
import logoSvg from '../assets/logo.svg'

export default function Header({ darkMode, setDarkMode }) {
  const textMain  = darkMode ? '#ffffff' : '#18181b'
  const textMuted = darkMode ? '#71717a' : '#71717a'
  const textFaint = darkMode ? '#52525b' : '#a1a1aa'
  const badgeBg   = darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)'
  const badgeBd   = darkMode ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.12)'
  const statsBd   = darkMode ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.12)'
  const statsDivider = darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'

  return (
    <>
      <style>{`
        .header-title { font-size: 2.5rem; }
        .header-badge  { font-size: 0.6rem; }
        .stats-pad     { padding: 12px 24px; }
        @media (max-width: 480px) {
          .header-title { font-size: 1.75rem; }
          .header-badge  { font-size: 0.58rem; letter-spacing: 0.05em; }
          .stats-pad     { padding: 10px 14px; }
        }
      `}</style>

      <header
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          paddingTop: 36,
          paddingBottom: 28,
        }}
      >
        {/* Status badge */}
        <div
          className="header-badge inline-flex items-center gap-2 rounded-full font-medium tracking-widest uppercase"
          style={{
            background: badgeBg,
            border: `1px solid ${badgeBd}`,
            color: textMuted,
            marginBottom: 28,
            padding: '5px 12px',
            letterSpacing: '0.07em',
          }}
        >
          <span style={{ display: 'inline-block', width: 6, height: 6, borderRadius: '50%', background: '#22c55e', flexShrink: 0 }} />
          FREE · NO SIGNUP · 100% BROWSER
        </div>

        {/* App name */}
        <div className="flex items-center justify-center" style={{ gap: 12, marginBottom: 14 }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, overflow: 'hidden', flexShrink: 0 }}>
            <img src={logoSvg} alt="CareerBoost AI logo" style={{ width: '100%', height: '100%', display: 'block' }} />
          </div>
          <h1
            className="header-title"
            style={{ fontWeight: 800, lineHeight: 1, letterSpacing: '-0.03em', color: textMain }}
          >
            CareerBoost <span style={{ color: '#6366f1' }}>AI</span>
          </h1>
        </div>

        {/* Tagline */}
        <p style={{ color: textMuted, fontSize: '0.875rem', lineHeight: 1.55, marginBottom: 24, maxWidth: 300, padding: '0 8px' }}>
          Your all-in-one career toolkit — resume, cover letter, ATS &amp; interviews
        </p>

        {/* Stats box */}
        <div
          className="inline-flex"
          style={{ border: `1px solid ${statsBd}`, borderRadius: 10, overflow: 'hidden', marginBottom: 20 }}
        >
          {[
            { num: '4',  label: 'AI TOOLS' },
            { num: '₹0', label: 'COST'     },
            { num: '∞',  label: 'USES'     },
          ].map(({ num, label }, i) => (
            <div
              key={label}
              className="stats-pad flex flex-col items-center justify-center"
              style={{ borderLeft: i > 0 ? `1px solid ${statsDivider}` : 'none' }}
            >
              <span style={{ fontSize: '1.1rem', fontWeight: 700, color: textMain, lineHeight: 1, marginBottom: 3 }}>
                {num}
              </span>
              <span style={{ fontSize: '0.6rem', fontWeight: 600, color: textFaint, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* Dark mode toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="inline-flex items-center gap-2 rounded-full text-sm font-medium transition-all duration-150"
          style={{ background: badgeBg, border: `1px solid ${badgeBd}`, color: textMuted, padding: '7px 18px', cursor: 'pointer' }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = '#6366f1'; e.currentTarget.style.color = textMain }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = badgeBd;  e.currentTarget.style.color = textMuted }}
          aria-label="Toggle dark mode"
        >
          <span style={{ display: 'flex', alignItems: 'center' }}>
            {darkMode ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5"/>
                <line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
              </svg>
            ) : (
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
              </svg>
            )}
          </span>
          <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
        </button>
      </header>
    </>
  )
}
