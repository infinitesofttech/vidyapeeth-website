import React, { useState } from 'react';
import { Award, ShieldCheck, FileText, BarChart2, Check, ArrowRight, ChevronDown } from 'lucide-react';

export default function CbseIcsePage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [scholasticScore, setScholasticScore] = useState(88);

  const getScholasticGrade = (score) => {
    if (score >= 91) return { grade: 'A1', gp: 10.0, desc: 'Outstanding' };
    if (score >= 81) return { grade: 'A2', gp: 9.0, desc: 'Very Good' };
    if (score >= 71) return { grade: 'B1', gp: 8.0, desc: 'Good' };
    if (score >= 61) return { grade: 'B2', gp: 7.0, desc: 'Above Average' };
    if (score >= 51) return { grade: 'C1', gp: 6.0, desc: 'Average' };
    return { grade: 'C2', gp: 5.0, desc: 'Fair' };
  };

  const currentResult = getScholasticGrade(scholasticScore);

  const capabilities = [
    {
      icon: <Award size={24} />,
      title: 'CCE & standard grading grids',
      desc: 'Configured with dynamic rules for Term-1, Term-2, internal assessments, and board exams matching CBSE and ICSE regulations.'
    },
    {
      icon: <FileText size={24} />,
      title: 'Auto admit card creator',
      desc: 'Generate, print, or share board examination admit cards with customized desk numbers, roll allocations, and datesheets.'
    },
    {
      icon: <ShieldCheck size={24} />,
      title: 'Continuous scholastic audits',
      desc: 'Verify subject weightages, co-scholastic grades, and student activity logs before compiling final board portfolios.'
    },
    {
      icon: <BarChart2 size={24} />,
      title: 'Comparative division graphs',
      desc: 'Plot class-wise mark distributions, subject comparisons, and historical passing ratios to support school boards.'
    }
  ];

  const faqs = [
    {
      q: 'Does it support ICSE standard 20-80 marks weightage splits?',
      a: 'Yes! You can configure custom weightage splits for internal projects/practicals (20%) and terminal external exam boards (80%) individually for each subject.'
    },
    {
      q: 'How are admit card roll distributions handled?',
      a: 'Once you upload the official board seat numbers, Vidyapeeth matches student files and issues admit cards with QR-verified verification sheets directly to parent profiles.'
    },
    {
      q: 'Can we configure co-scholastic grading scales (A to E)?',
      a: 'Yes, Vidyapeeth includes custom grading scales for work education, art education, health and physical activities, matching CBSE/ICSE co-scholastic guidelines.'
    }
  ];

  return (
    <div className="animate-fade-in container" style={{ padding: '6rem 2rem' }}>
      
      {/* 1. Hero Section */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1.2fr 0.8fr',
        gap: '4rem',
        alignItems: 'center',
        textAlign: 'left',
        marginBottom: '6rem'
      }} className="hero-grid">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <span className="badge" style={{ alignSelf: 'flex-start' }}>Board Compliant ERP</span>
          <h1 style={{
            fontSize: '3rem',
            fontWeight: 900,
            lineHeight: 1.15,
            color: 'var(--text-primary)',
            fontFamily: 'var(--font-heading)'
          }}>
            Achieve Board Compliance with <span style={{
              background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>Vidyapeeth Board ERP</span>
          </h1>
          <p style={{
            fontSize: '1.05rem',
            lineHeight: '1.6',
            color: 'var(--text-secondary)'
          }}>
            Simplify CBSE scholastic calculations and ICSE grading rules. Keep all grades, internal practical schedules, student assessments, admit cards, and report card matrices fully compliant with central board mandates.
          </p>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
            <button 
              className="btn btn-primary"
              onClick={() => { window.location.hash = '#demo'; window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            >
              Request Board Demo Account
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* Right mockup image */}
        <div className="animate-float" style={{ display: 'flex', justifyContent: 'center' }}>
          <div className="glass-panel" style={{
            width: '100%',
            maxWidth: '320px',
            borderRadius: '24px',
            padding: '1.25rem',
            border: '1px solid var(--border-color)',
            background: 'var(--glass-bg)',
            boxShadow: 'var(--shadow-lg)'
          }}>
            <img 
              src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=600&auto=format&fit=crop&q=80" 
              alt="Board Exam Illustration" 
              style={{
                width: '100%',
                height: '220px',
                objectFit: 'cover',
                borderRadius: '16px',
                marginBottom: '1rem'
              }}
            />
            <div style={{ textAlign: 'center' }}>
              <span style={{ fontSize: '1.15rem' }}>📜 🏅 📝 📐</span>
              <strong style={{ display: 'block', fontSize: '0.95rem', marginTop: '0.5rem', color: 'var(--text-primary)' }}>CBSE / ICSE Board Portal</strong>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Stats highlights */}
      <div className="glass-panel" style={{
        padding: '2.5rem 3rem',
        marginBottom: '6rem',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '2.5rem',
        textAlign: 'center'
      }}>
        {[
          { label: 'CBSE / ICSE compliance audit', value: '100% Guaranteed' },
          { label: 'Grade computation speed', value: 'Instant' },
          { label: 'Admit Card Generation time', value: '< 2 minutes' }
        ].map((stat, idx) => (
          <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>{stat.label}</span>
            <strong style={{ fontSize: '2rem', color: 'var(--primary)', fontFamily: 'var(--font-heading)' }}>{stat.value}</strong>
          </div>
        ))}
      </div>

      {/* 3. Capabilities list */}
      <div style={{ marginBottom: '6rem' }}>
        <div className="section-title-wrapper" style={{ marginBottom: '3.5rem' }}>
          <span className="badge">Board Capabilities</span>
          <h2 className="section-title">Engineered to Support CBSE & ICSE Class-Rooms</h2>
        </div>

        <div className="grid-4" style={{ gap: '1.5rem' }}>
          {capabilities.map((feat, idx) => (
            <div key={idx} className="glass-card" style={{
              textAlign: 'left',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
              padding: '2rem 1.75rem'
            }}>
              <div style={{
                color: 'var(--primary)',
                background: 'rgba(var(--secondary-rgb), 0.08)',
                width: '48px',
                height: '48px',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {feat.icon}
              </div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>{feat.title}</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>{feat.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Interactive Simulator */}
      <div style={{ marginBottom: '6rem' }}>
        <div className="section-title-wrapper" style={{ marginBottom: '3.5rem' }}>
          <span className="badge">Interactive Tool</span>
          <h2 className="section-title">Test Drive: CBSE Scholastic Grade Sheet Simulator</h2>
          <p className="section-subtitle">
            Adjust the numeric test percentage using the slider below to see how Vidyapeeth instantly maps the score to the standard CBSE A1-C2 scholastic grades.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '4rem',
          alignItems: 'center'
        }} className="hero-grid">
          {/* Left Control Slider */}
          <div className="glass-panel" style={{ padding: '2.5rem', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>Grade Calculation Simulator</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.95rem', fontWeight: 600 }}>Student Test Score:</span>
                <strong style={{ fontSize: '1.5rem', color: 'var(--primary)' }}>{scholasticScore}%</strong>
              </div>
              <input 
                type="range"
                min="45"
                max="100"
                value={scholasticScore}
                onChange={(e) => setScholasticScore(parseInt(e.target.value) || 45)}
                style={{
                  width: '100%',
                  height: '6px',
                  background: 'var(--border-color)',
                  borderRadius: '3px',
                  cursor: 'pointer',
                  outline: 'none'
                }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: 'var(--text-muted)' }}>
                <span>Min: 45%</span>
                <span>Max: 100%</span>
              </div>
            </div>
          </div>

          {/* Right Grade Visual Card */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div className="glass-panel animate-float" style={{
              width: '100%',
              maxWidth: '300px',
              padding: '2.5rem 2rem',
              border: '1px solid var(--border-color)',
              background: 'var(--glass-bg)',
              boxShadow: 'var(--shadow-lg)',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem'
            }}>
              <span style={{ fontSize: '10px', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>Mapped Scholastic Output</span>
              
              <div style={{
                width: '90px',
                height: '90px',
                borderRadius: '50%',
                background: 'rgba(59, 130, 246, 0.08)',
                color: 'var(--primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2.5rem',
                fontWeight: 900,
                margin: '1rem auto'
              }}>
                {currentResult.grade}
              </div>

              <div>
                <strong style={{ fontSize: '1.2rem', color: 'var(--text-primary)', display: 'block', marginBottom: '0.25rem' }}>
                  {currentResult.desc}
                </strong>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                  Grade Point: <strong>{currentResult.gp.toFixed(1)}</strong> out of 10.0
                </span>
              </div>

              <div style={{
                marginTop: '1rem',
                padding: '0.5rem',
                border: '1px solid var(--border-color)',
                borderRadius: '6px',
                background: 'var(--bg-secondary)',
                fontSize: '10px',
                color: 'var(--text-secondary)'
              }}>
                CBSE Board Rule 12.4 compliant
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5. FAQs Accordion */}
      <div style={{ marginBottom: '6rem' }}>
        <div className="section-title-wrapper" style={{ marginBottom: '3.5rem' }}>
          <span className="badge">Board Compliance FAQs</span>
          <h2 className="section-title">Frequently Asked Questions</h2>
        </div>

        <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {faqs.map((faq, idx) => (
            <div key={idx} className="glass-panel" style={{
              padding: '1.25rem 2rem',
              border: '1px solid var(--border-color)',
              background: 'var(--glass-bg)',
              textAlign: 'left',
              cursor: 'pointer'
            }} onClick={() => setOpenFaq(openFaq === idx ? null : idx)}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong style={{ fontSize: '1rem', color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>{faq.q}</strong>
                <ChevronDown size={20} style={{
                  color: 'var(--text-secondary)',
                  transform: openFaq === idx ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform var(--transition-fast)'
                }} />
              </div>
              {openFaq === idx && (
                <p style={{
                  marginTop: '1rem',
                  fontSize: '0.875rem',
                  lineHeight: '1.6',
                  color: 'var(--text-secondary)',
                  borderTop: '1px solid var(--border-color)',
                  paddingTop: '1rem'
                }}>
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 6. Conversion CTA */}
      <section className="glass-panel" style={{
        padding: '4rem',
        background: 'linear-gradient(135deg, #0b0f19 0%, #1e3a8a 100%)',
        color: 'white',
        textAlign: 'center',
        borderRadius: '24px'
      }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>
          Keep Your School 100% Board Compliant
        </h2>
        <p style={{ color: 'rgba(255, 255, 255, 0.8)', maxWidth: '600px', margin: '0 auto 2rem auto', fontSize: '0.95rem', lineHeight: '1.5' }}>
          Consult with our technical account managers to audit your current grade sheets and switch to auto-compiled board report cards.
        </p>
        <button 
          className="btn"
          onClick={() => { window.location.hash = '#demo'; window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          style={{
            background: 'white',
            color: '#0f172a',
            borderRadius: '50px',
            padding: '0.75rem 2rem',
            fontWeight: 700,
            fontSize: '0.9rem',
            border: 'none',
            cursor: 'pointer',
            boxShadow: 'var(--shadow-md)'
          }}
        >
          Book Free Board Audit
        </button>
      </section>

    </div>
  );
}
