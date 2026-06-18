import React from 'react';
import SlideDeck from '../components/SlideDeck';
import { Presentation, ShieldCheck, Share } from 'lucide-react';

export default function PitchDeck() {
  return (
    <div className="animate-fade-in container" style={{ padding: '6rem 2rem' }}>
      
      {/* Header */}
      <div className="section-title-wrapper" style={{ marginBottom: '4rem' }}>
        <span className="badge">Pitch Presentation</span>
        <h1 className="section-title">Institutional Boardroom Pitch</h1>
        <p className="section-subtitle">
          An interactive, 20-slide PowerPoint presentation built for school owners, principals, trustees, and educational boards.
        </p>
      </div>

      {/* Intro info bar */}
      <div className="glass-panel" style={{
        padding: '1.5rem 2rem',
        background: 'var(--bg-secondary)',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--border-radius-md)',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem',
        textAlign: 'left',
        marginBottom: '3rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Presentation size={24} style={{ color: 'var(--primary)' }} />
          <div>
            <strong>Interactive Presentation Player</strong>
            <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Use controls at the bottom, play autoplay, or toggle full screen mode.</span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <span style={{
            fontSize: '0.75rem',
            padding: '4px 10px',
            background: 'var(--bg-tertiary)',
            border: '1px solid var(--border-color)',
            borderRadius: '6px',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: '0.25rem'
          }}>
            <ShieldCheck size={12} style={{ color: 'var(--success)' }} /> SECURE PRESENTATION MODE
          </span>
        </div>
      </div>

      {/* The presentation component itself */}
      <div style={{ marginBottom: '4rem' }}>
        <SlideDeck />
      </div>

      {/* Extra info cards */}
      <div className="grid-3" style={{ gap: '2rem' }}>
        {[
          {
            title: 'Present in Fullscreen',
            desc: 'Click the expand button in the player footer to launch complete distraction-free presentation slides in browser.'
          },
          {
            title: 'Tailored for Boards',
            desc: 'Covering core problems, SaaS solutions, modules architecture, and clear integration paths.'
          },
          {
            title: 'Offline PPT Export',
            desc: 'Request a customized corporate PowerPoint file matching your local guidelines by contacting our sales desk.'
          }
        ].map((item, idx) => (
          <div key={idx} className="glass-card" style={{
            textAlign: 'left',
            padding: '1.75rem',
            border: '1px solid var(--border-color)',
            backgroundColor: 'var(--bg-secondary)'
          }}>
            <strong style={{ fontSize: '1rem', display: 'block', color: 'var(--primary)', marginBottom: '0.5rem' }}>
              {item.title}
            </strong>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              {item.desc}
            </p>
          </div>
        ))}
      </div>

    </div>
  );
}
