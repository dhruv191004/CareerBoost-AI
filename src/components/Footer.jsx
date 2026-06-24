import React, { useState } from 'react'
import logoSvg from '../assets/logo.svg'

export default function Footer({ darkMode }) {
  const [btnHovered, setBtnHovered] = useState(false)

  const borderColor = darkMode ? 'rgba(255,255,255,0.07)' : '#e4e4e7'
  const nameColor   = darkMode ? '#ffffff' : '#18181b'
  const emailColor  = darkMode ? '#52525b'  : '#a1a1aa'
  const copyColor   = darkMode ? '#3f3f46'  : '#a1a1aa'

  return (
    <footer
      style={{
        borderTop: `1px solid ${borderColor}`,
        marginTop: 56,
        paddingTop: 40,
        paddingBottom: 40,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        gap: 0,
      }}
    >
      {/* Name */}
      <p style={{ fontSize: '1rem', fontWeight: 700, color: nameColor, marginBottom: 6 }}>
        Dhruv Thakkar
      </p>

      {/* Email */}
      <a
        href="mailto:thakkardhruv959@gmail.com"
        id="footer-email"
        style={{
          fontSize: '0.875rem',
          color: emailColor,
          textDecoration: 'none',
          marginBottom: 20,
          transition: 'color 150ms ease',
        }}
        onMouseEnter={e => e.currentTarget.style.color = '#6366f1'}
        onMouseLeave={e => e.currentTarget.style.color = emailColor}
      >
        thakkardhruv959@gmail.com
      </a>

      {/* Built for Digital Heroes button */}
      <a
        id="digital-heroes-btn"
        href="https://digitalheroesco.com"
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setBtnHovered(true)}
        onMouseLeave={() => setBtnHovered(false)}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          padding: '11px 28px',
          borderRadius: 99,
          background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
          color: '#ffffff',
          fontSize: '0.9375rem',
          fontWeight: 600,
          textDecoration: 'none',
          transition: 'all 150ms ease',
          opacity: btnHovered ? 0.92 : 1,
          transform: btnHovered ? 'scale(1.02)' : 'scale(1)',
          boxShadow: btnHovered ? '0 4px 20px rgba(99,102,241,0.4)' : 'none',
          marginBottom: 24,
        }}
      >
        <span style={{ display: 'flex', alignItems: 'center' }}>
          <img src={logoSvg} alt="" style={{ width: 20, height: 20, borderRadius: 5 }} />
        </span>
        <span>Built for Digital Heroes</span>
        <span style={{ fontSize: '0.875rem', opacity: 0.75 }}>→</span>
      </a>

      {/* Copyright */}
      <p style={{ fontSize: '0.75rem', color: copyColor }}>
        © {new Date().getFullYear()} CareerBoost AI · Made with{' '}
        <svg style={{ display: 'inline', verticalAlign: 'middle', marginBottom: 1 }} width="11" height="11" viewBox="0 0 24 24" fill="#ef4444" stroke="none">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
        </svg>
        {' '}· All rights reserved
      </p>
    </footer>
  )
}
