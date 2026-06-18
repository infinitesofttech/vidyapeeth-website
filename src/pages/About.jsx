import React from 'react';
import { Target, Compass, Trophy, Users, Shield, Calendar } from 'lucide-react';

export default function About() {
  const timelineEvents = [
    { year: '2020', title: 'The Genesis', desc: 'Vidyapeeth founded by a team of educationists and software architects to build a secure cloud-first school management system.' },
    { year: '2022', title: 'Mobile Transformation', desc: 'Released native iOS & Android applications for parents and teachers, enabling instant WhatsApp notification triggers.' },
    { year: '2024', title: 'Enterprise Standard', desc: 'Launched multi-branch campus controls and automated payroll management modules, expanding to 150+ institutions.' },
    { year: '2026', title: 'AI Integration', desc: 'Pioneered AI-driven grading predictions and financial collection forecasting dashboard metrics.' }
  ];

  return (
    <div className="animate-fade-in container" style={{ padding: '6rem 2rem' }}>
      
      {/* 1. Header */}
      <div className="section-title-wrapper" style={{ marginBottom: '5rem' }}>
        <span className="badge">Our Identity</span>
        <h1 className="section-title">Bridging Administration & Modern Technology</h1>
        <p className="section-subtitle">
          Vidyapeeth is dedicated to replacing fragmented paper systems with unified, secure cloud automation.
        </p>
      </div>

      {/* 2. Overview Grid */}
      <div className="grid-2" style={{ alignItems: 'center', marginBottom: '6rem' }} id="about-overview-grid">
        <div style={{ textAlign: 'left' }} className="about-col">
          <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '1.25rem', fontFamily: 'var(--font-heading)' }}>
            Digitizing Education, Simplifying School Management
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem', fontSize: '0.95rem' }}>
            Traditional school management suffers from severe communication gaps and manual overheads. Administrators struggle to reconcile fee books, while teachers waste critical pedagogy hours recording attendance registers.
          </p>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
            Vidyapeeth School ERP solves these exact pain points by integrating admissions, grading, accounting, and parent notifications in one unified cloud system.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div style={{ padding: '1rem', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
              <strong style={{ color: 'var(--primary)', fontSize: '1.25rem', display: 'block' }}>250+</strong>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Schools & Colleges</span>
            </div>
            <div style={{ padding: '1rem', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
              <strong style={{ color: 'var(--primary)', fontSize: '1.25rem', display: 'block' }}>150k+</strong>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Active Student Profiles</span>
            </div>
          </div>
        </div>
        <div className="about-col">
          <div className="glass-panel" style={{
            padding: '2.5rem',
            textAlign: 'center',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-color)',
            boxShadow: 'var(--shadow-md)',
            position: 'relative'
          }}>
            <span style={{ fontSize: '3.5rem', display: 'block', marginBottom: '1rem' }}>🏆</span>
            <h4 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Award-Winning Solutions</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Recognized as one of the fastest-growing educational enterprise platforms for operational excellence.
            </p>
          </div>
        </div>
      </div>

      {styleInjection}

      {/* 3. Vision & Mission Cards */}
      <div className="grid-2" style={{ marginBottom: '6rem' }}>
        <div className="glass-card" style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '10px',
            background: 'rgba(59, 130, 246, 0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--primary)'
          }}>
            <Target size={24} />
          </div>
          <h3 style={{ fontSize: '1.35rem', fontFamily: 'var(--font-heading)', fontWeight: 800 }}>Our Vision</h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            To establish a frictionless, fully paperless learning environment where school trustees, teachers, and parents coordinate seamlessly using reliable cloud-centric systems.
          </p>
        </div>

        <div className="glass-card" style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '10px',
            background: 'rgba(245, 158, 11, 0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--accent)'
          }}>
            <Compass size={24} />
          </div>
          <h3 style={{ fontSize: '1.35rem', fontFamily: 'var(--font-heading)', fontWeight: 800 }}>Our Mission</h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            To design modern SaaS integrations that automate complex administrative processes like billing, biometric logs, scheduling, and progress sheets with complete transparency and compliance.
          </p>
        </div>
      </div>

      {/* 4. Founder Message */}
      <div className="glass-panel" style={{
        padding: '3rem',
        background: 'var(--bg-secondary)',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--border-radius-lg)',
        display: 'grid',
        gridTemplateColumns: '150px 1fr',
        gap: '2.5rem',
        alignItems: 'center',
        textAlign: 'left',
        marginBottom: '6rem'
      }} id="founder-panel">
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: '120px',
            height: '120px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
            margin: '0 auto 1rem auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '3.5rem',
            color: 'white',
            boxShadow: 'var(--shadow-sm)'
          }}>
            👨‍💼
          </div>
          <strong style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-primary)' }}>Alok Kumar</strong>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Founder & CEO</span>
        </div>
        <div>
          <span style={{ fontSize: '2.5rem', color: 'var(--primary)', lineHeight: 0, display: 'block', marginBottom: '0.5rem' }}>“</span>
          <p style={{ fontStyle: 'italic', color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '1rem' }}>
            "Education is transforming rapidly, yet school operations are often locked in legacy software patterns. We built Vidyapeeth to give school owners, trustees, and principals complete dashboard transparency and automation. Our goal is to reduce the administrative load of teachers to absolute zero, so that classrooms can be centers of innovation."
          </p>
        </div>
      </div>

      {/* 5. Corporate Journey Timeline */}
      <div style={{ textAlign: 'center' }}>
        <span className="badge" style={{ marginBottom: '1.5rem' }}>Timeline</span>
        <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '3.5rem', fontFamily: 'var(--font-heading)' }}>Our Journey</h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '2rem',
          position: 'relative'
        }} className="timeline-grid">
          {timelineEvents.map((evt, idx) => (
            <div key={idx} style={{
              padding: '1.5rem',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-color)',
              borderRadius: '12px',
              textAlign: 'left',
              position: 'relative'
            }}>
              <span style={{
                position: 'absolute',
                top: '-15px',
                left: '20px',
                background: 'var(--primary)',
                color: 'white',
                padding: '2px 12px',
                borderRadius: '20px',
                fontSize: '0.75rem',
                fontWeight: 'bold'
              }}>{evt.year}</span>
              <h4 style={{ fontSize: '1rem', fontWeight: 700, marginTop: '0.5rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>{evt.title}</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{evt.desc}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

const styleInjection = (
  <style>{`
    @media (max-width: 992px) {
      #about-overview-grid {
        grid-template-columns: 1fr !important;
        text-align: center !important;
      }
      .about-col {
        text-align: center !important;
      }
      .about-col div {
        justify-content: center !important;
      }
      #founder-panel {
        grid-template-columns: 1fr !important;
        text-align: center !important;
      }
    }
  `}</style>
);
