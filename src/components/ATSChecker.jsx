import React, { useState, useEffect, useRef } from 'react'

function FieldLabel({ htmlFor, darkMode, children }) {
  return (
    <label htmlFor={htmlFor} style={{
      display: 'block', fontSize: '0.7rem', fontWeight: 600,
      letterSpacing: '0.1em', textTransform: 'uppercase',
      color: darkMode ? '#52525b' : '#a1a1aa', marginBottom: 8,
    }}>
      {children}
    </label>
  )
}

function getInputStyle(focused, darkMode, highlighted) {
  return {
    width: '100%', padding: '11px 14px', borderRadius: 8,
    border: `1px solid ${focused ? '#6366f1' : darkMode ? 'rgba(255,255,255,0.1)' : '#d4d4d8'}`,
    boxShadow: focused ? '0 0 0 3px rgba(99,102,241,0.12)' : 'none',
    background: darkMode ? '#09090b' : '#f4f4f5',
    color: darkMode ? '#e4e4e7' : '#18181b',
    fontSize: '0.875rem', outline: 'none',
    transition: 'border-color 150ms ease, box-shadow 150ms ease',
  }
}

function ActionBtn({ id, onClick, darkMode, active, children }) {
  const [hovered, setHovered] = useState(false)
  return (
    <button id={id} onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 6,
        padding: '7px 16px', borderRadius: 8,
        fontSize: '0.75rem', fontWeight: 500, cursor: 'pointer',
        transition: 'all 150ms ease',
        background: darkMode ? '#18181b' : '#f4f4f5',
        border: `1px solid ${active ? '#6366f1' : hovered ? '#6366f1' : darkMode ? 'rgba(255,255,255,0.1)' : '#d4d4d8'}`,
        color: active ? '#10b981' : hovered ? '#6366f1' : darkMode ? '#71717a' : '#71717a',
      }}
    >
      {children}
    </button>
  )
}

export default function ATSChecker({ darkMode, prefilled }) {
  const [jobDescription, setJobDescription] = useState('')
  const [skillsInput, setSkillsInput]       = useState('')
  const [result, setResult]                 = useState(null)
  const [jdFocused, setJdFocused]           = useState(false)
  const [skFocused, setSkFocused]           = useState(false)
  const [btnHovered, setBtnHovered]         = useState(false)
  const [skHighlighted, setSkHighlighted]   = useState(false)
  const highlightTimer = useRef(null)

  // Auto-fill skills only
  useEffect(() => {
    if (prefilled.skills) {
      setSkillsInput(prefilled.skills)
      clearTimeout(highlightTimer.current)
      setSkHighlighted(true)
      highlightTimer.current = setTimeout(() => setSkHighlighted(false), 1500)
    }
  }, [prefilled])

  const handleCheck = () => {
    if (!jobDescription.trim() || !skillsInput.trim()) { alert('Please fill all fields.'); return }
    const skills = skillsInput.split(',').map(s => s.trim().toLowerCase()).filter(s => s.length > 0)
    if (!skills.length) { alert('Please enter at least one skill.'); return }
    const matched = skills.filter(s => jobDescription.toLowerCase().includes(s))
    const missing = skills.filter(s => !matched.includes(s))
    setResult({ matched, missing, percent: Math.round((matched.length / skills.length) * 100), total: skills.length })
  }

  const score = result ? (
    result.percent >= 70
      ? { color: '#10b981', bg: darkMode ? 'rgba(16,185,129,0.08)' : '#f0fdf4', bd: darkMode ? 'rgba(16,185,129,0.2)' : '#bbf7d0', pill: { bg: darkMode ? 'rgba(16,185,129,0.1)' : '#dcfce7', bd: darkMode ? 'rgba(16,185,129,0.25)' : '#86efac', text: '#10b981' }, label: 'Strong Match' }
      : result.percent >= 40
        ? { color: '#f59e0b', bg: darkMode ? 'rgba(245,158,11,0.08)' : '#fffbeb', bd: darkMode ? 'rgba(245,158,11,0.2)' : '#fde68a', pill: { bg: darkMode ? 'rgba(245,158,11,0.1)' : '#fef9c3', bd: darkMode ? 'rgba(245,158,11,0.25)' : '#fcd34d', text: '#f59e0b' }, label: 'Moderate Match' }
        : { color: '#ef4444', bg: darkMode ? 'rgba(239,68,68,0.08)' : '#fff1f2', bd: darkMode ? 'rgba(239,68,68,0.2)' : '#fecaca', pill: { bg: darkMode ? 'rgba(239,68,68,0.1)' : '#fee2e2', bd: darkMode ? 'rgba(239,68,68,0.25)' : '#fca5a5', text: '#ef4444' }, label: 'Weak Match' }
  ) : null

  const missPill = { bg: darkMode ? 'rgba(239,68,68,0.1)' : '#fee2e2', bd: darkMode ? 'rgba(239,68,68,0.25)' : '#fca5a5', text: '#ef4444' }

  const cardBg       = darkMode ? '#18181b' : '#ffffff'
  const cardBorder   = darkMode ? 'rgba(255,255,255,0.08)' : '#e4e4e7'
  const dividerColor = darkMode ? 'rgba(255,255,255,0.07)' : '#f0f0f0'
  const titleColor   = darkMode ? '#ffffff' : '#18181b'
  const subtitleColor = darkMode ? '#71717a' : '#71717a'
  const iconBg       = darkMode ? '#27272a' : '#f4f4f5'
  const secLabel     = darkMode ? '#52525b' : '#a1a1aa'

  return (
    <section style={{ background: cardBg, border: `1px solid ${cardBorder}`, borderRadius: 16, overflow: 'hidden' }}>
      <div style={{ padding: 'clamp(16px,4vw,24px) clamp(16px,5vw,28px) 20px' }}>
        <div className="flex items-center gap-3">
          <div style={{ width: 40, height: 40, borderRadius: 10, background: iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/>
              <line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
          </div>
          <div>
            <h2 style={{ fontSize: '1.0625rem', fontWeight: 700, color: titleColor, lineHeight: 1.2 }}>ATS Keyword Checker</h2>
            <p style={{ fontSize: '0.8125rem', color: subtitleColor, marginTop: 2 }}>See how well your skills match the job description</p>
          </div>
        </div>
      </div>
      <div style={{ height: 1, background: dividerColor }} />
      <div style={{ padding: 'clamp(16px,4vw,24px) clamp(16px,5vw,28px) clamp(20px,4vw,28px)', display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* Job Description */}
        <div>
          <FieldLabel htmlFor="ats-jd" darkMode={darkMode}>Job Description</FieldLabel>
          <textarea
            id="ats-jd"
            rows={5}
            placeholder="Paste the full job description here..."
            value={jobDescription}
            onChange={e => setJobDescription(e.target.value)}
            onFocus={() => setJdFocused(true)}
            onBlur={() => setJdFocused(false)}
            style={{ ...getInputStyle(jdFocused, darkMode), resize: 'vertical', fontFamily: 'inherit' }}
          />
        </div>

        {/* Skills */}
        <div>
          <FieldLabel htmlFor="ats-skills" darkMode={darkMode}>Your Skills</FieldLabel>
          <input
            id="ats-skills"
            type="text"
            placeholder="React, Node.js, TypeScript, REST APIs..."
            value={skillsInput}
            onChange={e => setSkillsInput(e.target.value)}
            onFocus={() => setSkFocused(true)}
            onBlur={() => setSkFocused(false)}
            className={skHighlighted ? 'field-filled' : ''}
            style={getInputStyle(skFocused, darkMode)}
          />
          <p style={{ fontSize: '0.72rem', color: secLabel, marginTop: 6 }}>Separate each skill with a comma</p>
        </div>

        {/* Analyse button */}
        <button
          id="ats-check-btn"
          onClick={handleCheck}
          onMouseEnter={() => setBtnHovered(true)}
          onMouseLeave={() => setBtnHovered(false)}
          style={{
            width: '100%', padding: '14px 24px', borderRadius: 10,
            background: btnHovered ? '#4f46e5' : '#6366f1',
            border: 'none', color: '#fff', fontSize: '0.9375rem', fontWeight: 600,
            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
            gap: 8, transition: 'all 150ms ease',
            transform: btnHovered ? 'translateY(-1px)' : 'none',
            boxShadow: btnHovered ? '0 4px 20px rgba(99,102,241,0.35)' : 'none',
          }}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <span>Analyse ATS Score</span>
        </button>

        {/* Results */}
        {result && score && (
          <div className="animate-fadeSlideUp" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* Score card */}
            <div style={{ background: score.bg, border: `1px solid ${score.bd}`, borderRadius: 12, padding: '20px 24px', display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, lineHeight: 1 }}>
                  <span style={{ fontSize: '3rem', fontWeight: 700, color: score.color, lineHeight: 1 }}>{result.percent}</span>
                  <span style={{ fontSize: '1.125rem', color: darkMode ? '#71717a' : '#71717a', marginBottom: 4 }}>% Match</span>
                </div>
                <p style={{ fontSize: '0.875rem', fontWeight: 600, color: score.color, marginTop: 6 }}>{score.label}</p>
                <p style={{ fontSize: '0.75rem', color: darkMode ? '#52525b' : '#a1a1aa', marginTop: 2 }}>{result.matched.length} of {result.total} skills found</p>
              </div>
            </div>

            {/* Matched */}
            <div>
              <p style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: secLabel, marginBottom: 10 }}>Matched Keywords</p>
              {result.matched.length > 0
                ? <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {result.matched.map(s => (
                      <span key={s} style={{ padding: '4px 12px', borderRadius: 99, fontSize: '0.75rem', fontWeight: 500, background: score.pill.bg, border: `1px solid ${score.pill.bd}`, color: score.pill.text }}>{s}</span>
                    ))}
                  </div>
                : <p style={{ fontSize: '0.875rem', color: subtitleColor }}>None matched</p>
              }
            </div>

            {/* Missing */}
            <div>
              <p style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: secLabel, marginBottom: 10 }}>Missing Keywords</p>
              {result.missing.length > 0
                ? <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {result.missing.map(s => (
                      <span key={s} style={{ padding: '4px 12px', borderRadius: 99, fontSize: '0.75rem', fontWeight: 500, background: missPill.bg, border: `1px solid ${missPill.bd}`, color: missPill.text }}>{s}</span>
                    ))}
                  </div>
                : <p style={{ fontSize: '0.875rem', color: subtitleColor }}>None missing 🎉</p>
              }
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
