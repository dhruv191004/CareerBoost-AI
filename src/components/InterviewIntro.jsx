import React, { useState, useEffect, useRef } from 'react'

function FieldLabel({ htmlFor, darkMode, optional, children }) {
  return (
    <label htmlFor={htmlFor} style={{
      display: 'flex', alignItems: 'center', gap: 8,
      fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.1em',
      textTransform: 'uppercase', color: darkMode ? '#52525b' : '#a1a1aa', marginBottom: 8,
    }}>
      {children}
      {optional && (
        <span style={{
          textTransform: 'none', fontSize: '0.7rem', fontWeight: 400,
          padding: '1px 7px', borderRadius: 4,
          background: darkMode ? 'rgba(255,255,255,0.06)' : '#f4f4f5',
          border: `1px solid ${darkMode ? 'rgba(255,255,255,0.08)' : '#e4e4e7'}`,
          color: darkMode ? '#3f3f46' : '#a1a1aa', letterSpacing: 0,
        }}>optional</span>
      )}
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
        width: '100%', padding: '11px 14px', borderRadius: 8,
        border: `1px solid ${focused ? '#6366f1' : darkMode ? 'rgba(255,255,255,0.1)' : '#d4d4d8'}`,
        boxShadow: focused ? '0 0 0 3px rgba(99,102,241,0.12)' : 'none',
        background: darkMode ? '#09090b' : '#f4f4f5',
        color: darkMode ? '#e4e4e7' : '#18181b',
        fontSize: '0.875rem', outline: 'none',
        transition: 'border-color 150ms ease, box-shadow 150ms ease',
      }}
    />
  )
}

function GenButton({ id, loading, onClick, label }) {
  const [hovered, setHovered] = useState(false)
  return (
    <button id={id} onClick={onClick} disabled={loading}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: '100%', padding: '14px 24px', borderRadius: 10,
        background: hovered && !loading ? '#4f46e5' : '#6366f1',
        border: 'none', color: '#fff', fontSize: '0.9375rem', fontWeight: 600,
        cursor: loading ? 'not-allowed' : 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        transition: 'all 150ms ease',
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

export default function InterviewIntro({ darkMode, prefilled }) {
  const [name, setName]             = useState('')
  const [role, setRole]             = useState('')
  const [experience, setExperience] = useState('')
  const [skills, setSkills]         = useState('')
  const [project, setProject]       = useState('')
  const [output, setOutput]         = useState('')
  const [loading, setLoading]       = useState(false)
  const [copied, setCopied]         = useState(false)

  const [highlighted, setHighlighted] = useState({
    name: false, role: false, experience: false, skills: false, project: false,
  })
  const highlightTimer = useRef({})

  function flashField(field) {
    clearTimeout(highlightTimer.current[field])
    setHighlighted(prev => ({ ...prev, [field]: true }))
    highlightTimer.current[field] = setTimeout(() => {
      setHighlighted(prev => ({ ...prev, [field]: false }))
    }, 1500)
  }

  // Auto-fill all fields including project
  useEffect(() => {
    if (prefilled.name)       { setName(prefilled.name);             flashField('name') }
    if (prefilled.role)       { setRole(prefilled.role);             flashField('role') }
    if (prefilled.experience) { setExperience(prefilled.experience); flashField('experience') }
    if (prefilled.skills)     { setSkills(prefilled.skills);         flashField('skills') }
    if (prefilled.project)    { setProject(prefilled.project);       flashField('project') }
  }, [prefilled])

  const handleGenerate = () => {
    if (!name.trim() || !role.trim() || !experience.trim() || !skills.trim()) {
      alert('Please fill all fields.')
      return
    }
    setLoading(true)
    setOutput('')
    setTimeout(() => {
      // ── Sanitize inputs ──────────────────────────────────────
      // Capitalize each word of name (e.g. "dhruv thakkar" → "Dhruv Thakkar")
      const cleanName = name.trim()
        .split(/\s+/)
        .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
        .join(' ')

      // Title-case the role (e.g. "frountend developer" → "Frountend Developer")
      const cleanRole = role.trim()
        .split(/\s+/)
        .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
        .join(' ')

      // Clean skills: normalize spaces around commas, title-case each
      const cleanSkills = skills.trim()
        .split(/\s*,\s*/)
        .filter(s => s.trim().length > 0)
        .map(s => s.trim()
          .split(/\s+/)
          .map(w => w.charAt(0).toUpperCase() + w.slice(1))
          .join(' ')
        )
        .join(', ')

      // Normalize experience: "6 month" → "6 months", "1 year" stays "1 year"
      let cleanExp = experience.trim()
      cleanExp = cleanExp.replace(/\b(\d+)\s+month\b(?!s)/i, '$1 months')
      cleanExp = cleanExp.replace(/\b(\d+)\s+year\b(?!s)/i, (m, n) => n === '1' ? '1 year' : `${n} years`)

      // ── Professional multi-paragraph template ─────────────────
      const projectSentence = project.trim()
        ? ` A recent project I am particularly proud of is ${project.trim()}, where I built and delivered a complete solution end-to-end — strengthening my ability to take ownership and drive results.`
        : ''

      const result =
        `Good ${getTimeOfDay()}, I'm ${cleanName} — a ${cleanRole} with ${cleanExp} of hands-on experience crafting responsive, user-focused web applications. ` +
        `My core expertise spans ${cleanSkills}, and I am passionate about writing clean, maintainable code that solves real problems at scale.` +
        `${projectSentence} ` +
        `Throughout my career, I have developed a strong foundation in translating complex requirements into intuitive products, collaborating closely with cross-functional teams, and continuously raising the bar on quality. ` +
        `I am genuinely excited about this opportunity — the role aligns closely with both my technical strengths and my long-term career goals, and I look forward to contributing meaningfully to your team from day one.`

      setOutput(result)
      setLoading(false)
    }, 1000)
  }

  function getTimeOfDay() {
    const h = new Date().getHours()
    if (h < 12) return 'morning'
    if (h < 17) return 'afternoon'
    return 'evening'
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
    a.href = url; a.download = 'interview-intro.txt'; a.click()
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
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
          </div>
          <div>
            <h2 style={{ fontSize: '1.0625rem', fontWeight: 700, color: titleColor, lineHeight: 1.2 }}>Interview Intro Builder</h2>
            <p style={{ fontSize: '0.8125rem', color: subtitleColor, marginTop: 2 }}>Nail your "Tell me about yourself" answer every time</p>
          </div>
        </div>
      </div>
      <div style={{ height: 1, background: dividerColor }} />
      <div style={{ padding: 'clamp(16px,4vw,24px) clamp(16px,5vw,28px) clamp(20px,4vw,28px)', display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div className="ii-grid">
          <style>{`.ii-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; } @media(max-width:480px){ .ii-grid { grid-template-columns: 1fr; } } .ii-full { grid-column: 1 / -1; } @media(max-width:480px){ .ii-full { grid-column: 1; } }`}</style>
          <div>
            <FieldLabel htmlFor="ii-name" darkMode={darkMode}>Full Name</FieldLabel>
            <TextInput id="ii-name" placeholder="e.g. Dhruv Thakkar" value={name} onChange={setName} darkMode={darkMode} highlighted={highlighted.name} />
          </div>
          <div>
            <FieldLabel htmlFor="ii-role" darkMode={darkMode}>Role</FieldLabel>
            <TextInput id="ii-role" placeholder="e.g. Frontend Developer" value={role} onChange={setRole} darkMode={darkMode} highlighted={highlighted.role} />
          </div>
          <div>
            <FieldLabel htmlFor="ii-experience" darkMode={darkMode}>Years of Experience</FieldLabel>
            <TextInput id="ii-experience" placeholder="e.g. 2 years" value={experience} onChange={setExperience} darkMode={darkMode} highlighted={highlighted.experience} />
          </div>
          <div>
            <FieldLabel htmlFor="ii-skills" darkMode={darkMode}>Key Skills</FieldLabel>
            <TextInput id="ii-skills" placeholder="e.g. React, JavaScript, CSS" value={skills} onChange={setSkills} darkMode={darkMode} highlighted={highlighted.skills} />
          </div>
          <div className="ii-full">
            <FieldLabel htmlFor="ii-project" darkMode={darkMode} optional>Notable Project</FieldLabel>
            <TextInput id="ii-project" placeholder="e.g. CareerBoost AI — a 4-in-1 career toolkit" value={project} onChange={setProject} darkMode={darkMode} highlighted={highlighted.project} />
          </div>
        </div>

        <GenButton id="ii-generate-btn" loading={loading} onClick={handleGenerate} label="Generate Intro" />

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
                <ActionBtn id="ii-copy-btn" onClick={handleCopy} darkMode={darkMode} active={copied}>
                  {copied
                    ? <><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg><span>Copied</span></>
                    : <><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg><span>Copy</span></>
                  }
                </ActionBtn>
                <ActionBtn id="ii-download-btn" onClick={handleDownload} darkMode={darkMode}>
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
