import React, { useState, useRef } from 'react'

// ─────────────────────────────────────────────────────────────────
//  PDF.js loaded from CDN — no install needed, zero cost
//  Uses the legacy build which exposes window.pdfjsLib
// ─────────────────────────────────────────────────────────────────
const PDFJS_CDN   = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js'
const PDFJS_WORKER = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'

let pdfJsLoaded = false

function loadPdfJs() {
  if (pdfJsLoaded || window.pdfjsLib) { pdfJsLoaded = true; return Promise.resolve() }
  return new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = PDFJS_CDN
    script.onload = () => {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER
      pdfJsLoaded = true
      resolve()
    }
    script.onerror = () => reject(new Error('Failed to load PDF.js'))
    document.head.appendChild(script)
  })
}

// ─────────────────────────────────────────────────────────────────
//  Extract all text from a PDF file using PDF.js
// ─────────────────────────────────────────────────────────────────
async function extractTextFromPDF(file) {
  await loadPdfJs()
  const arrayBuffer = await file.arrayBuffer()
  const pdf = await window.pdfjsLib.getDocument({ data: arrayBuffer }).promise
  const pages = []
  for (let i = 1; i <= pdf.numPages; i++) {
    const page    = await pdf.getPage(i)
    const content = await page.getTextContent()
    const pageText = content.items.map(item => item.str).join(' ')
    pages.push(pageText)
  }
  return pages.join('\n')
}

// ─────────────────────────────────────────────────────────────────
//  Extract text from TXT file
// ─────────────────────────────────────────────────────────────────
function extractTextFromTXT(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload  = e => resolve(e.target.result)
    reader.onerror = () => reject(new Error('Could not read file'))
    reader.readAsText(file)
  })
}

// ─────────────────────────────────────────────────────────────────
//  Smart regex parser — no API needed
// ─────────────────────────────────────────────────────────────────

// Common job titles for role detection
const ROLE_KEYWORDS = [
  'software engineer', 'software developer', 'frontend developer', 'front-end developer',
  'backend developer', 'back-end developer', 'full stack developer', 'fullstack developer',
  'full-stack developer', 'web developer', 'mobile developer', 'ios developer',
  'android developer', 'react developer', 'react native developer', 'ui developer',
  'ux engineer', 'devops engineer', 'cloud engineer', 'data engineer', 'data scientist',
  'machine learning engineer', 'ml engineer', 'ai engineer', 'product manager',
  'project manager', 'ui/ux designer', 'ux designer', 'graphic designer',
  'system administrator', 'network engineer', 'security engineer', 'qa engineer',
  'test engineer', 'automation engineer', 'solutions architect', 'tech lead',
  'engineering manager', 'cto', 'vp of engineering', 'senior engineer', 'junior developer',
  'intern', 'trainee', 'associate developer', 'principal engineer', 'staff engineer',
]

// Large known-skills dictionary
const KNOWN_SKILLS = [
  // Languages
  'javascript', 'typescript', 'python', 'java', 'c++', 'c#', 'c', 'ruby', 'go', 'golang',
  'rust', 'swift', 'kotlin', 'php', 'scala', 'r', 'dart', 'perl', 'bash', 'shell',
  'powershell', 'matlab', 'sql', 'html', 'css', 'sass', 'scss', 'less', 'xml', 'json',
  // Frontend
  'react', 'react.js', 'reactjs', 'vue', 'vue.js', 'vuejs', 'angular', 'angularjs',
  'next.js', 'nextjs', 'nuxt', 'svelte', 'tailwind', 'tailwind css', 'bootstrap',
  'material ui', 'mui', 'chakra ui', 'styled components', 'redux', 'zustand', 'mobx',
  'webpack', 'vite', 'parcel', 'babel', 'jest', 'cypress', 'playwright', 'storybook',
  'jquery', 'three.js', 'gsap', 'd3.js', 'd3',
  // Backend
  'node.js', 'nodejs', 'express', 'express.js', 'fastapi', 'django', 'flask', 'spring',
  'spring boot', 'laravel', 'rails', 'ruby on rails', 'asp.net', '.net', 'graphql',
  'rest api', 'restful api', 'grpc', 'websockets', 'kafka', 'rabbitmq', 'celery',
  // Databases
  'postgresql', 'postgres', 'mysql', 'sqlite', 'mongodb', 'redis', 'elasticsearch',
  'cassandra', 'dynamodb', 'firebase', 'supabase', 'prisma', 'sequelize', 'mongoose',
  'oracle', 'ms sql', 'sql server', 'neo4j', 'influxdb',
  // Cloud & DevOps
  'aws', 'azure', 'gcp', 'google cloud', 'docker', 'kubernetes', 'k8s', 'terraform',
  'ansible', 'jenkins', 'github actions', 'gitlab ci', 'circleci', 'helm', 'nginx',
  'apache', 'linux', 'ubuntu', 'centos', 'ci/cd', 'microservices', 'serverless',
  'lambda', 'ec2', 's3', 'cloudformation', 'heroku', 'vercel', 'netlify',
  // Mobile
  'react native', 'flutter', 'ios', 'android', 'swift', 'xcode', 'android studio',
  'expo', 'capacitor', 'ionic',
  // Tools
  'git', 'github', 'gitlab', 'bitbucket', 'jira', 'confluence', 'notion', 'figma',
  'adobe xd', 'sketch', 'postman', 'insomnia', 'vs code', 'intellij', 'vim',
  'linux', 'macos', 'agile', 'scrum', 'kanban', 'tdd', 'bdd',
  // Data / AI
  'machine learning', 'deep learning', 'tensorflow', 'pytorch', 'keras', 'scikit-learn',
  'pandas', 'numpy', 'matplotlib', 'seaborn', 'opencv', 'nlp', 'computer vision',
  'hugging face', 'langchain', 'openai', 'data analysis', 'power bi', 'tableau',
]

function parseResumeText(text) {
  const lines = text
    .split(/\n|\r/)
    .map(l => l.trim())
    .filter(l => l.length > 0)

  const fullText = lines.join(' ')
  const lowerText = fullText.toLowerCase()
  const lowerLines = lines.map(l => l.toLowerCase())

  // ── 1. NAME ─────────────────────────────────────────────────
  // Heuristic: first non-empty line that looks like a proper name
  // (2-4 words, each starting with capital, no numbers, not an email)
  let name = ''
  for (let i = 0; i < Math.min(8, lines.length); i++) {
    const line = lines[i].trim()
    if (!line) continue
    if (line.includes('@') || line.includes('http') || /\d/.test(line)) continue
    if (line.length > 50) continue
    // 2 to 4 words, each starting with uppercase
    const words = line.split(/\s+/)
    if (
      words.length >= 2 &&
      words.length <= 4 &&
      words.every(w => /^[A-Z][a-zA-Z'-]+$/.test(w))
    ) {
      name = line
      break
    }
  }

  // ── 2. ROLE / JOB TITLE ─────────────────────────────────────
  let role = ''

  // Strategy A: look for section header "Objective" / "Summary" / "Title" and grab next line
  const summaryHeaderIdx = lowerLines.findIndex(l =>
    /^(objective|summary|profile|about me|career objective|professional summary)$/i.test(l.trim())
  )
  if (summaryHeaderIdx !== -1 && lines[summaryHeaderIdx + 1]) {
    const candidate = lines[summaryHeaderIdx + 1].trim()
    if (candidate.length < 80 && candidate.length > 3) role = candidate
  }

  // Strategy B: match known role keywords anywhere in first 15 lines
  if (!role) {
    for (let i = 0; i < Math.min(15, lowerLines.length); i++) {
      for (const keyword of ROLE_KEYWORDS) {
        if (lowerLines[i].includes(keyword)) {
          // Extract just the matching part ± surrounding words
          const match = lines[i].trim()
          if (match.length < 80) { role = match; break }
        }
      }
      if (role) break
    }
  }

  // Strategy C: second line after name if it looks title-ish (< 50 chars, no @)
  if (!role && name) {
    const nameIdx = lines.findIndex(l => l.trim() === name)
    if (nameIdx !== -1) {
      for (let i = nameIdx + 1; i < Math.min(nameIdx + 4, lines.length); i++) {
        const candidate = lines[i].trim()
        if (
          candidate.length > 3 &&
          candidate.length < 60 &&
          !candidate.includes('@') &&
          !candidate.includes('|') &&
          !/^\d/.test(candidate)
        ) {
          role = candidate
          break
        }
      }
    }
  }

  // ── 3. EXPERIENCE ───────────────────────────────────────────
  let experience = ''

  // Pattern: "X years" / "X+ years" / "X yrs" anywhere in text
  const expPatterns = [
    /(\d+\.?\d*)\s*\+?\s*years?\s+of\s+experience/i,
    /(\d+\.?\d*)\s*\+?\s*years?\s+experience/i,
    /experience\s+of\s+(\d+\.?\d*)\s*\+?\s*years?/i,
    /(\d+\.?\d*)\s*\+?\s*yrs?\s+of\s+exp/i,
    /(\d+\.?\d*)\s*\+?\s*years?\s+in\s+/i,
    /over\s+(\d+\.?\d*)\s*years?/i,
    /(\d+\.?\d*)\+?\s*years?/i,
  ]
  for (const pattern of expPatterns) {
    const match = fullText.match(pattern)
    if (match) {
      const num = parseFloat(match[1])
      experience = num < 1 ? 'Less than 1 year' : `${Math.round(num)} year${Math.round(num) !== 1 ? 's' : ''}`
      break
    }
  }

  // Fallback: calculate from work history dates (e.g. "2019 – 2024")
  if (!experience) {
    const yearMatches = fullText.match(/\b(20\d{2}|19\d{2})\b/g)
    if (yearMatches && yearMatches.length >= 2) {
      const years = yearMatches.map(Number)
      const minYear = Math.min(...years)
      const maxYear = Math.max(...years)
      const currentYear = new Date().getFullYear()
      // Only use if max year is recent (within 2 years of today)
      if (maxYear >= currentYear - 2 && maxYear - minYear >= 1) {
        const span = maxYear - minYear
        experience = `${span} year${span !== 1 ? 's' : ''}`
      }
    }
  }

  // ── 4. SKILLS ───────────────────────────────────────────────
  let skills = ''

  // Strategy A: find "Skills" section and parse it
  const skillsSectionIdx = lowerLines.findIndex(l =>
    /^(skills|technical skills|core competencies|technologies|tech stack|key skills|tools|languages & technologies)$/i.test(l.trim())
  )

  if (skillsSectionIdx !== -1) {
    // Collect next several lines until a new section header
    const sectionLines = []
    for (let i = skillsSectionIdx + 1; i < Math.min(skillsSectionIdx + 12, lines.length); i++) {
      const l = lines[i].trim()
      if (!l) continue
      // Stop if we hit another section-like header (all caps or ends with ":")
      if (/^[A-Z\s]{4,}$/.test(l) || /^[A-Z][a-zA-Z\s]+:$/.test(l)) break
      sectionLines.push(l)
    }
    if (sectionLines.length) {
      // Split by common delimiters and clean up
      const raw = sectionLines.join(' | ')
      const items = raw
        .split(/[,|•·\-–/]/)
        .map(s => s.trim())
        .filter(s => s.length > 0 && s.length < 40)
      if (items.length >= 2) {
        skills = items.slice(0, 10).join(', ')
      }
    }
  }

  // Strategy B: scan entire text for known skill matches
  if (!skills) {
    const found = []
    for (const skill of KNOWN_SKILLS) {
      // Word-boundary aware: check for the skill as a standalone word/phrase
      const escaped = skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      const re = new RegExp(`(?<![a-zA-Z])${escaped}(?![a-zA-Z])`, 'i')
      if (re.test(lowerText) && !found.includes(skill)) {
        found.push(skill)
      }
    }
    // Deduplicate overlapping entries (e.g. "node" vs "node.js")
    const deduped = found.filter(s => {
      return !found.some(other => other !== s && other.includes(s) && other.length > s.length)
    })
    if (deduped.length) {
      skills = deduped
        .slice(0, 10)
        .map(s => s
          .split(' ')
          .map(w => w.charAt(0).toUpperCase() + w.slice(1))
          .join(' ')
        )
        .join(', ')
    }
  }

  // ── 5. PROJECT ──────────────────────────────────────────────
  let project = ''

  const projectSectionIdx = lowerLines.findIndex(l =>
    /^(projects?|personal projects?|notable projects?|key projects?|portfolio|selected projects?)$/i.test(l.trim())
  )

  if (projectSectionIdx !== -1) {
    // Grab first meaningful line after the header
    for (let i = projectSectionIdx + 1; i < Math.min(projectSectionIdx + 6, lines.length); i++) {
      const l = lines[i].trim()
      if (!l) continue
      if (/^(http|www)/i.test(l)) continue
      if (l.length > 5 && l.length < 100) {
        project = l
        break
      }
    }
  }

  // Fallback: look for "Project:" label
  if (!project) {
    for (const line of lines) {
      const m = line.match(/^project[:\s]+(.+)/i)
      if (m && m[1].trim().length > 3) {
        project = m[1].trim()
        break
      }
    }
  }

  return {
    name:       name.trim(),
    role:       role.trim(),
    experience: experience.trim(),
    skills:     skills.trim(),
    project:    project.trim(),
  }
}

// ─────────────────────────────────────────────────────────────────
//  Component
// ─────────────────────────────────────────────────────────────────
export default function ResumeUpload({ onExtracted, darkMode }) {
  const [status, setStatus]     = useState('idle') // 'idle'|'loading'|'success'|'error'
  const [errorMsg, setErrorMsg] = useState('')
  const [parsedFields, setParsedFields] = useState(null) // for success preview
  const [uploadHovered, setUploadHovered] = useState(false)
  const fileInputRef = useRef(null)

  async function handleFileChange(e) {
    const file = e.target.files[0]
    if (!file) return

    const isPDF = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')
    const isTXT = file.type === 'text/plain'      || file.name.toLowerCase().endsWith('.txt')

    if (!isPDF && !isTXT) {
      setErrorMsg('Please upload a PDF or TXT file.')
      setStatus('error')
      e.target.value = ''
      return
    }

    setStatus('loading')
    setErrorMsg('')

    try {
      const text = isPDF
        ? await extractTextFromPDF(file)
        : await extractTextFromTXT(file)

      if (!text || text.trim().length < 20) {
        throw new Error('Could not extract text from this file. Try a text-based PDF or a .txt file.')
      }

      const result = parseResumeText(text)
      setParsedFields(result)
      onExtracted(result)
      setStatus('success')
    } catch (err) {
      console.error(err)
      setErrorMsg(err.message || 'Could not read resume. Please try a different file.')
      setStatus('error')
    }

    e.target.value = ''
  }

  function resetUpload() {
    setStatus('idle')
    setErrorMsg('')
    setParsedFields(null)
  }

  // ── Theme ────────────────────────────────────────────────────
  const cardBg     = darkMode ? '#111118' : '#ffffff'
  const cardBorder = darkMode ? 'rgba(255,255,255,0.08)' : '#e4e4e7'
  const titleColor = darkMode ? '#f1f5f9' : '#18181b'
  const mutedColor = darkMode ? '#71717a'  : '#a1a1aa'

  // Fields that were actually extracted (for the success summary)
  const filledCount = parsedFields
    ? Object.values(parsedFields).filter(v => v && v.trim()).length
    : 0

  return (
    <div style={{ marginBottom: 24 }}>

      {/* ── Feature badge ── */}
      <div style={{ marginBottom: 10 }}>
        <span style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          padding: '3px 10px', borderRadius: 99,
          fontSize: '0.65rem', fontWeight: 700,
          letterSpacing: '0.1em', textTransform: 'uppercase',
          color: '#818cf8',
          background: darkMode ? 'rgba(99,102,241,0.08)' : '#eef2ff',
          border: `1px solid ${darkMode ? 'rgba(99,102,241,0.25)' : '#c7d2fe'}`,
        }}>
          <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z"/>
          </svg>
          Smart Auto-Fill
        </span>
      </div>

      {/* ── Card ── */}
      <div style={{
        background: cardBg,
        border: `1px solid ${cardBorder}`,
        borderRadius: 16,
        padding: 'clamp(16px,4vw,22px) clamp(16px,5vw,28px)',
      }}>

        {/* ── IDLE ── */}
        {status === 'idle' && (
          <>
            <style>{`.upload-row { display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; } .upload-btn { width: auto; } @media(max-width:480px){ .upload-row { flex-direction: column; align-items: flex-start; } .upload-btn { width: 100%; justify-content: center; } }`}</style>
            <div className="upload-row">
              <div style={{ flex: 1, minWidth: 180 }}>
                <p style={{ fontSize: '0.9375rem', fontWeight: 700, color: titleColor, lineHeight: 1.3 }}>
                  Upload your resume
                </p>
                <p style={{ fontSize: '0.8125rem', color: mutedColor, marginTop: 4, lineHeight: 1.5 }}>
                  Instantly auto-fills all fields — reads PDF &amp; TXT, no API, completely free.
                </p>
              </div>
              <div style={{ flexShrink: 0, width: '100%', maxWidth: 200 }}>
                <button
                  className="upload-btn"
                  onClick={() => fileInputRef.current?.click()}
                  onMouseEnter={() => setUploadHovered(true)}
                  onMouseLeave={() => setUploadHovered(false)}
                  style={{
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                    padding: '11px 20px', borderRadius: 12, width: '100%',
                    fontSize: '0.8125rem', fontWeight: 600,
                    color: uploadHovered ? '#a5b4fc' : '#818cf8',
                    background: uploadHovered
                      ? darkMode ? 'rgba(99,102,241,0.1)' : '#eef2ff'
                      : 'transparent',
                    border: `1.5px dashed ${uploadHovered ? '#6366f1' : 'rgba(99,102,241,0.35)'}`,
                    cursor: 'pointer', transition: 'all 150ms ease', whiteSpace: 'nowrap',
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                    <polyline points="17 8 12 3 7 8"/>
                    <line x1="12" y1="3" x2="12" y2="15"/>
                  </svg>
                  Choose PDF or TXT
                </button>
                <input ref={fileInputRef} type="file" accept=".pdf,.txt" onChange={handleFileChange} style={{ display: 'none' }} aria-label="Upload resume file" />
              </div>
            </div>
          </>
        )}

        {/* ── LOADING ── */}
        {status === 'loading' && (
          <div style={{ padding: '4px 0' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[60, 80, 45].map((w, i) => (
                <div key={i} className="animate-pulse" style={{
                  height: 10, width: `${w}%`, borderRadius: 6,
                  background: darkMode ? '#27272a' : '#e4e4e7',
                }} />
              ))}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 16 }}>
              <div className="spinner-upload" />
              <span style={{ fontSize: '0.8125rem', color: mutedColor }}>
                Parsing your resume...
              </span>
            </div>
          </div>
        )}

        {/* ── SUCCESS ── */}
        {status === 'success' && (
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            gap: 16, flexWrap: 'wrap',
            background: 'rgba(16,185,129,0.07)',
            border: '1px solid rgba(16,185,129,0.2)',
            borderRadius: 10, padding: '14px 18px', margin: '-2px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{
                width: 22, height: 22, borderRadius: '50%',
                background: 'rgba(16,185,129,0.15)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              </div>
              <div>
                <p style={{ fontSize: '0.875rem', fontWeight: 600, color: titleColor, lineHeight: 1.2 }}>
                  Resume parsed — {filledCount} of 5 fields filled
                </p>
                <p style={{ fontSize: '0.75rem', color: mutedColor, marginTop: 2 }}>
                  Review and edit any field before generating.
                </p>
              </div>
            </div>
            <button
              onClick={resetUpload}
              style={{
                fontSize: '0.75rem', fontWeight: 500, color: mutedColor,
                background: 'none', border: 'none', cursor: 'pointer',
                textDecoration: 'underline', textUnderlineOffset: 3,
                padding: 0, flexShrink: 0,
              }}
              onMouseEnter={e => e.currentTarget.style.color = titleColor}
              onMouseLeave={e => e.currentTarget.style.color = mutedColor}
            >
              Upload new
            </button>
          </div>
        )}

        {/* ── ERROR ── */}
        {status === 'error' && (
          <div style={{
            display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
            gap: 12,
            background: 'rgba(239,68,68,0.07)',
            border: '1px solid rgba(239,68,68,0.2)',
            borderRadius: 10, padding: '14px 18px', margin: '-2px',
          }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
              <div style={{
                width: 22, height: 22, borderRadius: '50%',
                background: 'rgba(239,68,68,0.12)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                marginTop: 1,
              }}>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </div>
              <p style={{ fontSize: '0.8125rem', color: darkMode ? '#fca5a5' : '#b91c1c', lineHeight: 1.5 }}>
                {errorMsg}
              </p>
            </div>
            <button
              onClick={resetUpload}
              aria-label="Dismiss error"
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                padding: '2px', color: mutedColor, flexShrink: 0, lineHeight: 1,
              }}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>
        )}

      </div>
    </div>
  )
}
