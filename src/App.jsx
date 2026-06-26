import React, { useState, useEffect } from 'react'
import Header         from './components/Header'
import Footer         from './components/Footer'
import TabNav         from './components/TabNav'
import ResumeUpload   from './components/ResumeUpload'
import ResumeSummary  from './components/ResumeSummary'
import CoverLetter    from './components/CoverLetter'
import ATSChecker     from './components/ATSChecker'
import InterviewIntro from './components/InterviewIntro'

export default function App() {
  const [activeTab, setActiveTab] = useState('resume')
  const [darkMode, setDarkMode]   = useState(true)
  const [prefilled, setPrefilled] = useState({
    name: '', role: '', experience: '', skills: '', project: '',
  })

  // Keep html+body background in sync so overscroll never shows white
  useEffect(() => {
    const bg = darkMode ? '#09090b' : '#fafafa'
    document.documentElement.style.background = bg
    document.body.style.background = bg
  }, [darkMode])

  function handleExtracted(data) {
    setPrefilled(data)
  }

  const renderTool = () => {
    switch (activeTab) {
      case 'resume':    return <ResumeSummary  darkMode={darkMode} prefilled={prefilled} />
      case 'cover':     return <CoverLetter    darkMode={darkMode} prefilled={prefilled} />
      case 'ats':       return <ATSChecker     darkMode={darkMode} prefilled={prefilled} />
      case 'interview': return <InterviewIntro darkMode={darkMode} prefilled={prefilled} />
      default:          return <ResumeSummary  darkMode={darkMode} prefilled={prefilled} />
    }
  }

  return (
    <div
      style={{ background: darkMode ? '#09090b' : '#fafafa', minHeight: '100vh' }}
      className="flex flex-col transition-colors duration-200"
      data-theme={darkMode ? 'dark' : 'light'}
    >
      <div
        style={{ maxWidth: 620, margin: '0 auto', width: '100%' }}
        className="px-4 flex flex-col"
      >
        <Header darkMode={darkMode} setDarkMode={setDarkMode} />

        <ResumeUpload onExtracted={handleExtracted} darkMode={darkMode} />

        <TabNav activeTab={activeTab} setActiveTab={setActiveTab} darkMode={darkMode} />

        <main style={{ marginTop: 24 }}>
          <div key={activeTab} className="animate-fadeIn">
            {renderTool()}
          </div>
        </main>

        <Footer darkMode={darkMode} />
      </div>
    </div>
  )
}
