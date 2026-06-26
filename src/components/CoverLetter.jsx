import React, { useState, useEffect, useRef } from 'react'

function FieldLabel({ htmlFor, darkMode, children }) {
  return (
    <label
      htmlFor={htmlFor}
      style={{
        display: 'block',
        fontSize: '0.7rem',
        fontWeight: 600,
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        color: darkMode ? '#52525b' : '#a1a1aa',
        marginBottom: 8,
      }}
    >
      {children}
    </label>
  )
}

function TextInput({ id, placeholder, value, onChange, darkMode, highlighted }) {
  const [focused, setFocused] = useState(false)
  return (
    <input
      id={id}
      type="text"
      placeholder={placeholder}
      value={value}
      onChange={e => onChange(e.target.value)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      className={highlighted ? 'field-filled' : ''}
      style={{
        width: '100%',
        padding: '11px 14px',
        borderRadius: 8,
        border: `1px solid ${focused ? '#6366f1' : darkMode ? 'rgba(255,255,255,0.1)' : '#d4d4d8'}`,
        boxShadow: focused ? '0 0 0 3px rgba(99,102,241,0.12)' : 'none',
        background: darkMode ? '#09090b' : '#f4f4f5',
        color: darkMode ? '#e4e4e7' : '#18181b',
        fontSize: '0.875rem',
        outline: 'none',
        transition: 'border-color 150ms ease, box-shadow 150ms ease',
      }}
    />
  )
}

function GenButton({ id, loading, onClick, label }) {
  const [hovered, setHovered] = useState(false)
  return (
    <button
      id={id}
      onClick={onClick}
      disabled={loading}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: '100%',
        padding: '14px 24px',
        borderRadius: 10,
        background: hovered && !loading ? '#4f46e5' : '#6366f1',
        border: 'none',
        color: '#fff',
        fontSize: '0.9375rem',
        fontWeight: 600,
        cursor: loading ? 'not-allowed' : 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        transition: 'background 150ms ease, transform 150ms ease, box-shadow 150ms ease',
        transform: hovered && !loading ? 'translateY(-1px)' : 'none',
        boxShadow: hovered && !loading ? '0 4px 20px rgba(99,102,241,0.35)' : 'none',
      }}
    >
      {loading
        ? <><span className="spinner" /><span>Generating...</span></>
        : <><svg style={{flexShrink:0}} width="15" height="15" viewBox="0 0 24 24" fill="white" stroke="none"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg><span>{label}</span></>
      }
    </button>
  )
}

function ActionBtn({ id, onClick, darkMode, active, children }) {
  const [hovered, setHovered] = useState(false)
  return (
    <button
      id={id}
      onClick={onClick}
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

export default function CoverLetter({ darkMode, prefilled }) {
  const [company, setCompany]   = useState('')
  const [position, setPosition] = useState('')
  const [skills, setSkills]     = useState('')
  const [output, setOutput]     = useState('')
  const [loading, setLoading]   = useState(false)
  const [copied, setCopied]     = useState(false)

  const [highlighted, setHighlighted] = useState({ position: false, skills: false })
  const highlightTimer = useRef({})

  function flashField(field) {
    clearTimeout(highlightTimer.current[field])
    setHighlighted(prev => ({ ...prev, [field]: true }))
    highlightTimer.current[field] = setTimeout(() => {
      setHighlighted(prev => ({ ...prev, [field]: false }))
    }, 1500)
  }

  // Auto-fill: map prefilled.role → position, prefilled.skills → skills
  // company is not in resume data, leave blank for user to fill
  useEffect(() => {
    if (prefilled.role)   { setPosition(prefilled.role);   flashField('position') }
    if (prefilled.skills) { setSkills(prefilled.skills);   flashField('skills') }
  }, [prefilled])

  const handleGenerate = () => {
    if (!company.trim() || !position.trim() || !skills.trim()) {
      alert('Please fill all fields.')
      return
    }
    setLoading(true)
    setOutput('')
    setTimeout(() => {
      setOutput(
        `I am writing to express my strong interest in the ${position.trim()} role at ${company.trim()}. With hands-on experience in ${skills.trim()}, I am confident in my ability to contribute meaningfully to your team from day one. I am drawn to ${company.trim()}'s mission and believe my skills align well with what you are looking for. I would welcome the opportunity to discuss how I can add value to your organization.`
      )
      setLoading(false)
    }, 1000)
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(output).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  const handleDownload = () => {
    const blob = new Blob([output], { type: 'text/plain' })
    const url  = URL.createObjectURL(blob)
    const a    = document.createElement('a')
    a.href = url; a.download = 'cover-letter.txt'; a.click()
    URL.revokeObjectURL(url)
  }

  const cardBg       = darkMode ? '#18181b' : '#ffffff'
  const cardBorder   = darkMode ? 'rgba(255,255,255,0.08)' : '#e4e4e7'
  const dividerColor = darkMode ? 'rgba(255,255,255,0.07)' : '#f0f0f0'
  const titleColor   = darkMode ? '#ffffff' : '#18181b'
  const subtitleColor = darkMode ? '#71717a' : '#71717a'
  const iconBg       = darkMode ? '#27272a' : '#f4f4f5'

  return (
    <section style={{ background: cardBg, border: `1px solid ${cardBorder}`, borderRadius: 16, overflow: 'hidden' }}>
      <div style={{ padding: 'clamp(16px,4vw,24px) clamp(16px,5vw,28px) 20px' }}>
        <div className="flex items-center gap-3">
          <div style={{ width: 40, height: 40, borderRadius: 10, background: iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <polyline points="22,6 12,13 2,6"/>
            </svg>
          </div>
          <div>
            <h2 style={{ fontSize: '1.0625rem', fontWeight: 700, color: titleColor, lineHeight: 1.2 }}>Cover Letter Generator</h2>
            <p style={{ fontSize: '0.8125rem', color: subtitleColor, marginTop: 2 }}>Craft a compelling intro paragraph for any job</p>
          </div>
        </div>
      </div>
      <div style={{ height: 1, background: dividerColor }} />
      <div style={{ padding: 'clamp(16px,4vw,24px) clamp(16px,5vw,28px) clamp(20px,4vw,28px)', display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <FieldLabel htmlFor="cl-company" darkMode={darkMode}>Company Name</FieldLabel>
            <TextInput
              id="cl-company"
              placeholder="e.g. Google"
              value={company}
              onChange={setCompany}
              darkMode={darkMode}
              highlighted={false}
            />
          </div>
          <div>
            <FieldLabel htmlFor="cl-position" darkMode={darkMode}>Position</FieldLabel>
            <TextInput
              id="cl-position"
              placeholder="e.g. Frontend Developer"
              value={position}
              onChange={setPosition}
              darkMode={darkMode}
              highlighted={highlighted.position}
            />
          </div>
          <div>
            <FieldLabel htmlFor="cl-skills" darkMode={darkMode}>Key Skills</FieldLabel>
            <TextInput
              id="cl-skills"
              placeholder="e.g. React, TypeScript, REST APIs"
              value={skills}
              onChange={setSkills}
              darkMode={darkMode}
              highlighted={highlighted.skills}
            />
          </div>
        </div>

        <GenButton id="cl-generate-btn" loading={loading} onClick={handleGenerate} label="Generate Cover Letter" />

        {output && (
          <div className="animate-fadeSlideUp" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{
              background: darkMode ? '#09090b' : '#f4f4f5',
              border: `1px solid ${darkMode ? 'rgba(99,102,241,0.2)' : '#c7d2fe'}`,
              borderLeft: '3px solid #6366f1',
              borderRadius: 10,
              padding: '16px 18px',
              fontSize: '0.875rem',
              lineHeight: 1.7,
              color: darkMode ? '#d4d4d8' : '#3f3f46',
            }}>
              {output}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
              <span style={{ fontSize: '0.75rem', color: darkMode ? '#3f3f46' : '#a1a1aa' }}>
                {output.length} characters
              </span>
              <div style={{ display: 'flex', gap: 8 }}>
                <ActionBtn id="cl-copy-btn" onClick={handleCopy} darkMode={darkMode} active={copied}>
                  {copied
                    ? <><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg><span>Copied</span></>
                    : <><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg><span>Copy</span></>
                  }
                </ActionBtn>
                <ActionBtn id="cl-download-btn" onClick={handleDownload} darkMode={darkMode}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                  <span>Download</span>
                </ActionBtn>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
