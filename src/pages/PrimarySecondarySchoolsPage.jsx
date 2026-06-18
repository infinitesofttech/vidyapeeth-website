import React, { useState } from 'react';
import { BookOpen, Users, Bell, Clipboard, Settings, ChevronDown, Check, ArrowRight, Award } from 'lucide-react';

export default function PrimarySecondarySchoolsPage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [marks, setMarks] = useState({
    maths: 85,
    science: 90,
    english: 78
  });

  const handleMarkChange = (subject, val) => {
    const parsed = Math.min(100, Math.max(0, parseInt(val) || 0));
    setMarks(prev => ({ ...prev, [subject]: parsed }));
  };

  // Auto calculate average and CGPA (marks out of 100, CGPA = average / 10)
  const average = Math.round((marks.maths + marks.science + marks.english) / 3);
  const cgpa = (average / 10).toFixed(1);

  const getGrade = (score) => {
    if (score >= 90) return 'A+';
    if (score >= 80) return 'A';
    if (score >= 70) return 'B';
    return 'C';
  };

  const capabilities = [
    {
      icon: <BookOpen size={24} />,
      title: 'Structured curriculum & worksheets',
      desc: 'Easily distribute syllabus guidelines, chapter checklists, home assignments, and PDF worksheets directly to student profiles.'
    },
    {
      icon: <Users size={24} />,
      title: 'Student profiles & documents vault',
      desc: 'Digital repository of admission forms, birth certificates, parent credentials, and multi-year academic transcripts.'
    },
    {
      icon: <Bell size={24} />,
      title: 'Vernacular SMS & WhatsApp triggers',
      desc: 'Broadcast holiday updates, fee dues, absenteeism notifications, and exam reminders in English, Gujarati, or Hindi.'
    },
    {
      icon: <Clipboard size={24} />,
      title: 'Biometric gate logs sync',
      desc: 'Seamlessly link standard RFID turnstiles and biometric check-ins to record daily student and employee presence ratios.'
    }
  ];

  const faqs = [
    {
      q: 'Does it support customized report cards for midterm and final exams?',
      a: 'Yes, Vidyapeeth supports dynamic PDF report card generators. You can design print-ready marksheets with school branding, logos, class teacher remarks, signature slots, and custom grading legends.'
    },
    {
      q: 'Can we manage multiple branches from a single dashboard?',
      a: 'Absolutely. Vidyapeeth features a Multi-School Controller built inside. Admins can toggle between different schools, franchises, or campuses from a single master logins vault.'
    },
    {
      q: 'How are fees collections handled?',
      a: 'Vidyapeeth integrates directly with leading payment gateways (Razorpay, Paytm, UPI, Cards) to accept fee payments online. Receipts are auto-generated and sent instantly to parent mobile apps, matching the correct collection log.'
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
          <span className="badge" style={{ alignSelf: 'flex-start' }}>Standard K-12 ERP</span>
          <h1 style={{
            fontSize: '3rem',
            fontWeight: 900,
            lineHeight: 1.15,
            color: 'var(--text-primary)',
            fontFamily: 'var(--font-heading)'
          }}>
            Streamline K-12 Campuses with <span style={{
              background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>Vidyapeeth School ERP</span>
          </h1>
          <p style={{
            fontSize: '1.05rem',
            lineHeight: '1.6',
            color: 'var(--text-secondary)'
          }}>
            A complete administrative framework designed specifically for primary and secondary schools. Automate teacher routines, publish homework sheets, accept digital fee portals, and streamline student report cards instantly.
          </p>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
            <button 
              className="btn btn-primary"
              onClick={() => { window.location.hash = '#demo'; window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            >
              Get Demo Account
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
              src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600&auto=format&fit=crop&q=80" 
              alt="School Illustration" 
              style={{
                width: '100%',
                height: '220px',
                objectFit: 'cover',
                borderRadius: '16px',
                marginBottom: '1rem'
              }}
            />
            <div style={{ textAlign: 'center' }}>
              <span style={{ fontSize: '1.15rem' }}>🏫 📝 🚌 🍎</span>
              <strong style={{ display: 'block', fontSize: '0.95rem', marginTop: '0.5rem', color: 'var(--text-primary)' }}>Standard K-12 Portal</strong>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Stats Highlights */}
      <div className="glass-panel" style={{
        padding: '2.5rem 3rem',
        marginBottom: '6rem',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '2.5rem',
        textAlign: 'center'
      }}>
        {[
          { label: 'Time saved for teachers', value: '10+ Hours/wk' },
          { label: 'Fee collection leakage', value: '0%' },
          { label: 'Student data accuracy', value: '100%' }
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
          <span className="badge">School Capabilities</span>
          <h2 className="section-title">Everything Needed to Run Modern K-12 Campuses</h2>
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
          <span className="badge">Live Simulator</span>
          <h2 className="section-title">Test Drive: Live Grade-Book & GPA Calculator</h2>
          <p className="section-subtitle">
            Edit the student marks below (0-100) to see how Vidyapeeth auto-calculates cumulative averages, grades, and CGPA scores instantly.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.1fr 0.9fr',
          gap: '4rem',
          alignItems: 'center'
        }} className="hero-grid">
          
          {/* Left Mark entries */}
          <div className="glass-panel" style={{ padding: '2.5rem', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>Teacher Grade-Book Sheet</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {['maths', 'science', 'english'].map((subject) => (
                <div key={subject} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)', textTransform: 'capitalize' }}>
                    {subject} Marks:
                  </label>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <input 
                      type="number"
                      value={marks[subject]}
                      onChange={(e) => handleMarkChange(subject, e.target.value)}
                      style={{
                        width: '80px',
                        padding: '0.5rem',
                        borderRadius: '6px',
                        border: '1px solid var(--border-color)',
                        background: 'var(--bg-primary)',
                        color: 'var(--text-primary)',
                        textAlign: 'center',
                        fontSize: '0.9rem',
                        fontWeight: 'bold'
                      }}
                    />
                    <span style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 'bold' }}>
                      Grade: {getGrade(marks[subject])}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Mock Report Card Visual */}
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
              gap: '1.25rem',
              position: 'relative'
            }}>
              <div style={{ borderBottom: '2px solid var(--primary)', paddingBottom: '0.75rem', textAlign: 'center' }}>
                <strong style={{ fontSize: '16px', color: 'var(--text-primary)', display: 'block' }}>Vidyapeeth High School</strong>
                <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>Progress Report Card Log</span>
              </div>

              <div style={{ fontSize: '11px', display: 'flex', flexDirection: 'column', gap: '0.35rem', color: 'var(--text-secondary)' }}>
                <span><strong>Student Name:</strong> Rahul Sharma</span>
                <span><strong>Roll Number:</strong> VHS-1025</span>
                <span><strong>Class Section:</strong> Grade 10-B</span>
              </div>

              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '11px' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)' }}>
                    <th style={{ textAlign: 'left', paddingBottom: '4px' }}>Subject</th>
                    <th style={{ textAlign: 'center', paddingBottom: '4px' }}>Marks</th>
                    <th style={{ textAlign: 'right', paddingBottom: '4px' }}>Grade</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.keys(marks).map((subject) => (
                    <tr key={subject} style={{ borderBottom: '1px dotted var(--border-color)', color: 'var(--text-primary)' }}>
                      <td style={{ padding: '6px 0', textTransform: 'capitalize' }}>{subject}</td>
                      <td style={{ textAlign: 'center', padding: '6px 0' }}>{marks[subject]}</td>
                      <td style={{ textAlign: 'right', padding: '6px 0', fontWeight: 'bold' }}>{getGrade(marks[subject])}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div style={{
                marginTop: '0.5rem',
                borderTop: '1px solid var(--border-color)',
                paddingTop: '0.75rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div>
                  <span style={{ fontSize: '9px', color: 'var(--text-muted)', display: 'block' }}>AVERAGE SCORE</span>
                  <strong style={{ fontSize: '16px', color: 'var(--text-primary)' }}>{average}%</strong>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '9px', color: 'var(--text-muted)', display: 'block' }}>CUMULATIVE CGPA</span>
                  <strong style={{ fontSize: '16px', color: 'var(--primary)' }}>{cgpa} / 10</strong>
                </div>
              </div>

              <div style={{
                position: 'absolute',
                top: '10px',
                right: '10px',
                background: 'rgba(34, 197, 94, 0.1)',
                color: 'var(--success)',
                fontSize: '9px',
                fontWeight: 'bold',
                padding: '2px 8px',
                borderRadius: '50px'
              }}>
                Passed
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* 5. FAQs Accordion */}
      <div style={{ marginBottom: '6rem' }}>
        <div className="section-title-wrapper" style={{ marginBottom: '3.5rem' }}>
          <span className="badge">K-12 FAQs</span>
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
          Ready to Modernize Your School System?
        </h2>
        <p style={{ color: 'rgba(255, 255, 255, 0.8)', maxWidth: '600px', margin: '0 auto 2rem auto', fontSize: '0.95rem', lineHeight: '1.5' }}>
          Experience a fully unified cloud-based ERP setup configured to match your school curriculum and board regulations.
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
          Request Live K-12 Demo
        </button>
      </section>

    </div>
  );
}
