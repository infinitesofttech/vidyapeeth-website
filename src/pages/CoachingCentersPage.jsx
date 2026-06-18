import React, { useState } from 'react';
import { BookOpen, Users, BarChart2, Calendar, Check, ArrowRight, ChevronDown } from 'lucide-react';

export default function CoachingCentersPage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [selectedOption, setSelectedOption] = useState(null);
  const [examSubmitted, setExamSubmitted] = useState(false);

  const question = {
    q: 'Which of the following data structures operates on a Last In, First Out (LIFO) model?',
    options: [
      { id: 'a', text: 'Queue' },
      { id: 'b', text: 'Stack' },
      { id: 'c', text: 'Linked List' },
      { id: 'd', text: 'Binary Tree' }
    ],
    correctId: 'b',
    explanation: 'A stack is a LIFO (Last In, First Out) structure because the last element added is the first one to be removed. In contrast, queues are FIFO (First In, First Out).'
  };

  const handleSelectOption = (id) => {
    if (examSubmitted) return;
    setSelectedOption(id);
  };

  const handleSubmit = () => {
    if (selectedOption) {
      setExamSubmitted(true);
    }
  };

  const handleReset = () => {
    setSelectedOption(null);
    setExamSubmitted(false);
  };

  const capabilities = [
    {
      icon: <Calendar size={24} />,
      title: 'Batch timetable & planners',
      desc: 'Seamlessly schedule daily lectures, faculty allocations, and substitute classes. Distribute class planners instantly to student apps.'
    },
    {
      icon: <Users size={24} />,
      title: 'Enquiry funnel & lead tracker',
      desc: 'Manage prospective student inquiries, follow-up logs, and trial class bookings to maximize admissions conversions.'
    },
    {
      icon: <BookOpen size={24} />,
      title: 'Mock test & study logs manager',
      desc: 'Run online objective tests (MCQ mock exams) and share PDF files, lesson notes, and digital recordings.'
    },
    {
      icon: <BarChart2 size={24} />,
      title: 'Recurring fee installment desks',
      desc: 'Set up split payment cycles, installment triggers, auto-reminders, and accept UPI collections cleanly.'
    }
  ];

  const faqs = [
    {
      q: 'Does it support barcode or RFID scans for coaching check-ins?',
      a: 'Yes, student ID cards can be scanned via standard barcode devices or RFID cards at entry gates to log batch attendance.'
    },
    {
      q: 'Can we manage multiple branches and franchises?',
      a: 'Yes, the master control panel lets coaching center chains audit enrollments, collections, and schedules across all branches.'
    },
    {
      q: 'Can teachers run live online classroom lectures?',
      a: 'Yes, Vidyapeeth has built-in integration support for Zoom, MS Teams, and Google Meet APIs to schedule and run online classes.'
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
          <span className="badge" style={{ alignSelf: 'flex-start' }}>Coaching Academies ERP</span>
          <h1 style={{
            fontSize: '3rem',
            fontWeight: 900,
            lineHeight: 1.15,
            color: 'var(--text-primary)',
            fontFamily: 'var(--font-heading)'
          }}>
            Accelerate Test-Prep Growth with <span style={{
              background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>Vidyapeeth Coaching ERP</span>
          </h1>
          <p style={{
            fontSize: '1.05rem',
            lineHeight: '1.6',
            color: 'var(--text-secondary)'
          }}>
            Accelerate test coaching administration. Monitor batch rosters, map inquiry lead lists, schedule online mock examinations, coordinate study files folders, and manage installment dues.
          </p>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
            <button 
              className="btn btn-primary"
              onClick={() => { window.location.hash = '#demo'; window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            >
              Get Coaching Trial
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
              src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&auto=format&fit=crop&q=80" 
              alt="Coaching Illustration" 
              style={{
                width: '100%',
                height: '220px',
                objectFit: 'cover',
                borderRadius: '16px',
                marginBottom: '1rem'
              }}
            />
            <div style={{ textAlign: 'center' }}>
              <span style={{ fontSize: '1.15rem' }}>✍️ 📚 🏆 🗓️</span>
              <strong style={{ display: 'block', fontSize: '0.95rem', marginTop: '0.5rem', color: 'var(--text-primary)' }}>Coaching & Test-Prep Portal</strong>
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
          { label: 'Enquiry lead conversions', value: '+40% Growth' },
          { label: 'MCQ Mock test evaluations', value: 'Instant' },
          { label: 'Installment reminder response', value: '88% Prompt' }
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
          <span className="badge">Coaching Capabilities</span>
          <h2 className="section-title">Engineered to Drive Academic Performance</h2>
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
          <span className="badge">Online Assessment</span>
          <h2 className="section-title">Test Drive: Online MCQ Test Simulator</h2>
          <p className="section-subtitle">
            Interact with the test question below. Choose an option and click submit to preview the instant grading and feedback mechanisms.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.1fr 0.9fr',
          gap: '4rem',
          alignItems: 'center'
        }} className="hero-grid">
          {/* Left MCQ Question Card */}
          <div className="glass-panel" style={{ padding: '2.5rem', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <span style={{ fontSize: '9px', background: 'rgba(var(--secondary-rgb), 0.1)', color: 'var(--primary)', padding: '2px 8px', borderRadius: '50px', fontWeight: 'bold', alignSelf: 'flex-start' }}>
              GATE Mock Prep Unit
            </span>
            <strong style={{ fontSize: '1.05rem', color: 'var(--text-primary)', fontFamily: 'var(--font-heading)', lineHeight: '1.4' }}>
              {question.q}
            </strong>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.5rem' }}>
              {question.options.map((opt) => (
                <div 
                  key={opt.id} 
                  onClick={() => handleSelectOption(opt.id)}
                  style={{
                    padding: '0.85rem 1.25rem',
                    border: '1px solid var(--border-color)',
                    borderRadius: '8px',
                    cursor: examSubmitted ? 'default' : 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    backgroundColor: selectedOption === opt.id 
                      ? 'rgba(59, 130, 246, 0.05)' 
                      : 'transparent',
                    borderColor: selectedOption === opt.id 
                      ? 'var(--primary)' 
                      : 'var(--border-color)',
                    transition: 'all var(--transition-fast)'
                  }}
                >
                  <span style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    border: '1px solid var(--border-color)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '10px',
                    fontWeight: 'bold',
                    background: selectedOption === opt.id ? 'var(--primary)' : 'var(--bg-primary)',
                    color: selectedOption === opt.id ? 'white' : 'var(--text-secondary)'
                  }}>
                    {opt.id.toUpperCase()}
                  </span>
                  <span style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>{opt.text}</span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
              {!examSubmitted ? (
                <button 
                  onClick={handleSubmit} 
                  disabled={!selectedOption}
                  className="btn btn-primary"
                  style={{ padding: '0.75rem 2rem', opacity: selectedOption ? 1 : 0.6 }}
                >
                  Submit Answer
                </button>
              ) : (
                <button onClick={handleReset} className="btn btn-secondary" style={{ padding: '0.75rem 2rem' }}>
                  Reset simulator
                </button>
              )}
            </div>
          </div>

          {/* Right Instant Result Screen */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div className="glass-panel animate-float" style={{
              width: '100%',
              maxWidth: '300px',
              padding: '2rem 1.5rem',
              border: '1px solid var(--border-color)',
              background: 'var(--glass-bg)',
              boxShadow: 'var(--shadow-lg)',
              textAlign: 'left',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem'
            }}>
              <span style={{ fontSize: '10px', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', textAlign: 'center' }}>Result Analytics Desk</span>
              
              {!examSubmitted ? (
                <div style={{ textAlign: 'center', padding: '2rem 0', color: 'var(--text-secondary)' }}>
                  <span style={{ fontSize: '2.5rem', display: 'block', marginBottom: '0.5rem' }}>⏳</span>
                  <span style={{ fontSize: '11px' }}>Waiting for option submission...</span>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {selectedOption === question.correctId ? (
                    <div style={{
                      padding: '0.75rem',
                      borderRadius: '8px',
                      background: 'rgba(34, 197, 94, 0.1)',
                      color: 'var(--success)',
                      fontSize: '11px',
                      fontWeight: 'bold',
                      textAlign: 'center'
                    }}>
                      🎉 Correct Answer (+1.0 Marks)
                    </div>
                  ) : (
                    <div style={{
                      padding: '0.75rem',
                      borderRadius: '8px',
                      background: 'rgba(239, 68, 68, 0.1)',
                      color: 'var(--danger)',
                      fontSize: '11px',
                      fontWeight: 'bold',
                      textAlign: 'center'
                    }}>
                      ❌ Incorrect Answer (0.0 Marks)
                    </div>
                  )}

                  <div style={{ fontSize: '11px', lineHeight: '1.4', color: 'var(--text-secondary)' }}>
                    <strong>Explanation:</strong> {question.explanation}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 5. FAQs Accordion */}
      <div style={{ marginBottom: '6rem' }}>
        <div className="section-title-wrapper" style={{ marginBottom: '3.5rem' }}>
          <span className="badge">Coaching FAQs</span>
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
          Grow Your Coaching Academy Business
        </h2>
        <p style={{ color: 'rgba(255, 255, 255, 0.8)', maxWidth: '600px', margin: '0 auto 2rem auto', fontSize: '0.95rem', lineHeight: '1.5' }}>
          Bring batch schedulers, lead collections funnels, mock tests, and split installment desks under one secure mobile app.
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
          Book Coaching Trial Demo
        </button>
      </section>

    </div>
  );
}
