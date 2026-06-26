import React, { useState, useEffect, useRef } from 'react'

/* ─── Shared primitives ─────────────────────────────────────── */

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
      placeholder-style={{ color: '#3f3f46' }}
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
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        padding: '7px 16px',
        borderRadius: 8,
        fontSize: '0.75rem',
        fontWeight: 500,
        cursor: 'pointer',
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

/* ─── Component ─────────────────────────────────────────────── */

export default function ResumeSummary({ darkMode, prefilled }) {
  const [name, setName]             = useState('')
  const [role, setRole]             = useState('')
  const [experience, setExperience] = useState('')
  const [skills, setSkills]         = useState('')
  const [output, setOutput]         = useState('')
  const [loading, setLoading]       = useState(false)
  const [copied, setCopied]         = useState(false)

  // Track which fields are highlighted after auto-fill
  const [highlighted, setHighlighted] = useState({ name: false, role: false, experience: false, skills: false })
  const highlightTimer = useRef({})

  function flashField(field) {
    // Clear any existing timer for this field
    clearTimeout(highlightTimer.current[field])
    setHighlighted(prev => ({ ...prev, [field]: true }))
    highlightTimer.current[field] = setTimeout(() => {
      setHighlighted(prev => ({ ...prev, [field]: false }))
    }, 1500)
  }

  // Auto-fill when prefilled changes
  useEffect(() => {
    if (prefilled.name)       { setName(prefilled.name);             flashField('name') }
    if (prefilled.role)       { setRole(prefilled.role);             flashField('role') }
    if (prefilled.experience) { setExperience(prefilled.experience); flashField('experience') }
    if (prefilled.skills)     { setSkills(prefilled.skills);         flashField('skills') }
  }, [prefilled])

  const handleGenerate = () => {
    if (!name.trim() || !role.trim() || !experience.trim() || !skills.trim()) {
      alert('Please fill all fields.')
      return
    }
    setLoading(true)
    setOutput('')
    setTimeout(() => {
      setOutput(
        `${name.trim()} is a results-driven ${role.trim()} with ${experience.trim()} of experience in building scalable and user-focused solutions. Proficient in ${skills.trim()}, they bring a strong foundation in problem-solving, collaboration, and delivering high-quality work. Passionate about continuous learning and making a measurable impact in every role.`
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
    a.href = url; a.download = 'resume-summary.txt'; a.click()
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
      <div style={{ padding: 'clamp(16px, 4vw, 24px) clamp(16px, 5vw, 28px) 20px' }}>
        <div className="flex items-center gap-3">
          <div style={{ width: 40, height: 40, borderRadius: 10, background: iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
              <line x1="16" y1="13" x2="8" y2="13"/>
              <line x1="16" y1="17" x2="8" y2="17"/>
              <polyline points="10 9 9 9 8 9"/>
            </svg>
          </div>
          <div>
            <h2 style={{ fontSize: '1.0625rem', fontWeight: 700, color: titleColor, lineHeight: 1.2 }}>
              Resume Summary Generator
            </h2>
            <p style={{ fontSize: '0.8125rem', color: subtitleColor, marginTop: 2 }}>
              Generate a professional summary in seconds
            </p>
          </div>
        </div>
      </div>

      <div style={{ height: 1, background: dividerColor }} />

      <div style={{ padding: 'clamp(16px, 4vw, 24px) clamp(16px, 5vw, 28px) clamp(20px, 4vw, 28px)', display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* Responsive 2-col → 1-col grid */}
        <div className="rs-grid">
          <style>{`.rs-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; } @media(max-width:480px){ .rs-grid { grid-template-columns: 1fr; } }`}</style>
          <div>
            <FieldLabel htmlFor="rs-name" darkMode={darkMode}>Full Name</FieldLabel>
            <TextInput id="rs-name" placeholder="e.g. Dhruv Thakkar" value={name} onChange={setName} darkMode={darkMode} highlighted={highlighted.name} />
          </div>
          <div>
            <FieldLabel htmlFor="rs-role" darkMode={darkMode}>Target Role</FieldLabel>
            <TextInput id="rs-role" placeholder="e.g. Frontend Developer" value={role} onChange={setRole} darkMode={darkMode} highlighted={highlighted.role} />
          </div>
          <div>
            <FieldLabel htmlFor="rs-experience" darkMode={darkMode}>Years of Experience</FieldLabel>
            <TextInput id="rs-experience" placeholder="e.g. 2 years" value={experience} onChange={setExperience} darkMode={darkMode} highlighted={highlighted.experience} />
          </div>
          <div>
            <FieldLabel htmlFor="rs-skills" darkMode={darkMode}>Key Skills</FieldLabel>
            <TextInput id="rs-skills" placeholder="e.g. React, Node.js, Tailwind" value={skills} onChange={setSkills} darkMode={darkMode} highlighted={highlighted.skills} />
          </div>
        </div>

        <GenButton id="rs-generate-btn" loading={loading} onClick={handleGenerate} label="Generate Summary" />

        {output && (
          <div className="animate-fadeSlideUp" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ background: darkMode ? '#09090b' : '#f4f4f5', border: `1px solid ${darkMode ? 'rgba(99,102,241,0.2)' : '#c7d2fe'}`, borderLeft: '3px solid #6366f1', borderRadius: 10, padding: '16px 18px', fontSize: '0.875rem', lineHeight: 1.7, color: darkMode ? '#d4d4d8' : '#3f3f46' }}>
              {output}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
              <span style={{ fontSize: '0.75rem', color: darkMode ? '#3f3f46' : '#a1a1aa' }}>
                {output.length} characters
              </span>
              <div style={{ display: 'flex', gap: 8 }}>
                <ActionBtn id="rs-copy-btn" onClick={handleCopy} darkMode={darkMode} active={copied}>
                  {copied
                    ? <><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg><span>Copied</span></>
                    : <><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg><span>Copy</span></>
                  }
                </ActionBtn>
                <ActionBtn id="rs-download-btn" onClick={handleDownload} darkMode={darkMode}>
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
