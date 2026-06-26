import React from 'react'

const Icons = {
  resume: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
      <polyline points="14 2 14 8 20 8"/>
      <line x1="16" y1="13" x2="8" y2="13"/>
      <line x1="16" y1="17" x2="8" y2="17"/>
    </svg>
  ),
  cover: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
      <polyline points="22,6 12,13 2,6"/>
    </svg>
  ),
  ats: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8"/>
      <line x1="21" y1="21" x2="16.65" y2="16.65"/>
    </svg>
  ),
  interview: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  ),
}

const TABS = [
  { id: 'resume',    label: 'Resume'    },   // shortened for mobile
  { id: 'cover',     label: 'Cover'     },
  { id: 'ats',       label: 'ATS'       },
  { id: 'interview', label: 'Interview' },
]

// Full labels for desktop
const FULL_LABELS = {
  resume:    'Resume Summary',
  cover:     'Cover Letter',
  ats:       'ATS Checker',
  interview: 'Interview Intro',
}

export default function TabNav({ activeTab, setActiveTab, darkMode }) {
  const borderColor   = darkMode ? 'rgba(255,255,255,0.1)' : '#e4e4e7'
  const inactiveColor = darkMode ? '#52525b' : '#a1a1aa'
  const hoverColor    = darkMode ? '#a1a1aa' : '#3f3f46'

  return (
    <>
      {/* Inject responsive label swap via a style tag */}
      <style>{`
        .tab-label-short { display: none; }
        .tab-label-full  { display: inline; }
        @media (max-width: 480px) {
          .tab-label-short { display: inline; }
          .tab-label-full  { display: none; }
        }
      `}</style>

      <nav
        aria-label="Tool navigation"
        style={{
          borderBottom: `1px solid ${borderColor}`,
          display: 'flex',
          width: '100%',
        }}
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              id={`tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              aria-current={isActive ? 'page' : undefined}
              className="relative transition-colors duration-150"
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                padding: '11px 4px',
                color: isActive ? '#6366f1' : inactiveColor,
                fontWeight: isActive ? 600 : 400,
                fontSize: '0.8rem',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                minWidth: 0,
                overflow: 'hidden',
              }}
              onMouseEnter={e => { if (!isActive) e.currentTarget.style.color = hoverColor }}
              onMouseLeave={e => { if (!isActive) e.currentTarget.style.color = inactiveColor }}
            >
              <span style={{ flexShrink: 0, display: 'flex', alignItems: 'center' }}>
                {Icons[tab.id]}
              </span>
              {/* Show full label on wide screens, short on mobile */}
              <span className="tab-label-full"  style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {FULL_LABELS[tab.id]}
              </span>
              <span className="tab-label-short" style={{ whiteSpace: 'nowrap' }}>
                {tab.label}
              </span>

              {isActive && (
                <span style={{
                  position: 'absolute',
                  bottom: -1, left: 0, right: 0,
                  height: 2,
                  background: '#6366f1',
                }} />
              )}
            </button>
          )
        })}
      </nav>
    </>
  )
}
