import React, { useState } from 'react';
import { GraduationCap, BookOpen, Layers, ShieldAlert, Check, ArrowRight, ChevronDown } from 'lucide-react';

export default function CollegesUniversitiesPage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [selectedCourses, setSelectedCourses] = useState({
    ai: false,
    networking: false,
    databases: false,
    robotics: false
  });

  const courses = [
    { id: 'ai', name: 'Artificial Intelligence & ML', credits: 4, desc: 'Introductory deep learning models' },
    { id: 'networking', name: 'Advanced Computer Networks', credits: 3, desc: 'Internet routing & socket layers' },
    { id: 'databases', name: 'Database Management Systems', credits: 4, desc: 'SQL/NoSQL transactions and schemas' },
    { id: 'robotics', name: 'Introductory Robotics Systems', credits: 3, desc: 'Automation arms and controllers' }
  ];

  const handleToggleCourse = (id) => {
    setSelectedCourses(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const totalCredits = Object.keys(selectedCourses)
    .filter(key => selectedCourses[key])
    .reduce((sum, key) => {
      const course = courses.find(c => c.id === key);
      return sum + (course ? course.credits : 0);
    }, 0);

  const minCreditsRequired = 7;

  const capabilities = [
    {
      icon: <GraduationCap size={24} />,
      title: 'Electives & semester planners',
      desc: 'Let students select elective courses online. Configure credit systems, pre-requisite verification, and automatic section batches.'
    },
    {
      icon: <BookOpen size={24} />,
      title: 'Attendance threshold audits',
      desc: 'Keep track of college mandates (e.g. 75% attendance limits). Automatically flag students at risk of hall ticket suspension.'
    },
    {
      icon: <Layers size={24} />,
      title: 'Dormitories & hostels manager',
      desc: 'Maintain warden registers, room vacancies, mess fee collections, student exit gatepasses, and hostel visitor logs.'
    },
    {
      icon: <ShieldAlert size={24} />,
      title: 'Campus recruitment & placements',
      desc: 'Allow placement cells to build active resumes vaults, publish interview datesheets, and track hired ratio graphs.'
    }
  ];

  const faqs = [
    {
      q: 'Does it support fractional credits and dynamic CGPA calculations?',
      a: 'Yes, Vidyapeeth supports fractional credit points and dynamic semester-wise SGPA and cumulative CGPA formulas matching UGC guidelines.'
    },
    {
      q: 'Can we integrate student biometric attendance directly from hostel gates?',
      a: 'Yes, our on-premise hardware bridge integrates directly with dormitory and campus biometric turnstiles, updating registers instantly.'
    },
    {
      q: 'How are elective allocations handled when batches reach capacity?',
      a: 'Vidyapeeth includes a First-Come, First-Served auto-allocation rule. You can set seats limits on electives, after which students are queued for alternate courses.'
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
          <span className="badge" style={{ alignSelf: 'flex-start' }}>Collegiate ERP Suite</span>
          <h1 style={{
            fontSize: '3rem',
            fontWeight: 900,
            lineHeight: 1.15,
            color: 'var(--text-primary)',
            fontFamily: 'var(--font-heading)'
          }}>
            Optimize Campus Operations with <span style={{
              background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>Vidyapeeth College ERP</span>
          </h1>
          <p style={{
            fontSize: '1.05rem',
            lineHeight: '1.6',
            color: 'var(--text-secondary)'
          }}>
            Uplift academic standards with automated course registrations, semester planners, credit thresholds auditor, hostel allocation dashboards, and structured corporate placement cell records.
          </p>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
            <button 
              className="btn btn-primary"
              onClick={() => { window.location.hash = '#demo'; window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            >
              Get Collegiate Trial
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
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&auto=format&fit=crop&q=80" 
              alt="College Campus Illustration" 
              style={{
                width: '100%',
                height: '220px',
                objectFit: 'cover',
                borderRadius: '16px',
                marginBottom: '1rem'
              }}
            />
            <div style={{ textAlign: 'center' }}>
              <span style={{ fontSize: '1.15rem' }}>🎓 🏛️ 📊 🔬</span>
              <strong style={{ display: 'block', fontSize: '0.95rem', marginTop: '0.5rem', color: 'var(--text-primary)' }}>College & University Portal</strong>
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
          { label: 'Elective Allocation Speed', value: 'Instant' },
          { label: 'UGC Compliance standards', value: '100% Satisfied' },
          { label: 'Placement record accuracy', value: 'Audited' }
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
          <span className="badge">Campus Capabilities</span>
          <h2 className="section-title">Scale-Ready Systems for Collegiate Management</h2>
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
          <span className="badge">Interactive Dashboard</span>
          <h2 className="section-title">Test Drive: Semester Elective Course Registration</h2>
          <p className="section-subtitle">
            Toggle course selections below to see how credits accumulate dynamically and trigger validation reviews for minimum semester requirements.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.1fr 0.9fr',
          gap: '4rem',
          alignItems: 'center'
        }} className="hero-grid">
          {/* Left Course checklist */}
          <div className="glass-panel" style={{ padding: '2.5rem', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>Electives Catalogue</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {courses.map((course) => (
                <div 
                  key={course.id} 
                  onClick={() => handleToggleCourse(course.id)}
                  style={{
                    padding: '1rem',
                    border: '1px solid var(--border-color)',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    backgroundColor: selectedCourses[course.id] ? 'rgba(59, 130, 246, 0.05)' : 'transparent',
                    borderColor: selectedCourses[course.id] ? 'var(--primary)' : 'var(--border-color)',
                    transition: 'all var(--transition-fast)'
                  }}
                >
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.95rem', color: 'var(--text-primary)' }}>{course.name}</strong>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{course.desc}</span>
                  </div>
                  <div style={{ textAlign: 'right', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{course.credits} Credits</span>
                    <input 
                      type="checkbox" 
                      checked={selectedCourses[course.id]} 
                      onChange={() => {}} 
                      style={{ cursor: 'pointer' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Credit Review panel */}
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
              gap: '1.25rem'
            }}>
              <span style={{ fontSize: '10px', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>Academic Audit Desk</span>
              
              <div style={{ margin: '1rem 0' }}>
                <strong style={{ fontSize: '3.5rem', color: totalCredits >= minCreditsRequired ? 'var(--success)' : 'var(--danger)', fontFamily: 'var(--font-heading)', display: 'block', lineHeight: '1' }}>
                  {totalCredits}
                </strong>
                <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Total Registered Credits</span>
              </div>

              {totalCredits >= minCreditsRequired ? (
                <div style={{
                  padding: '0.75rem',
                  borderRadius: '8px',
                  background: 'rgba(34, 197, 94, 0.1)',
                  color: 'var(--success)',
                  fontSize: '11px',
                  fontWeight: 'bold'
                }}>
                  ✅ Minimum Requirement Met ({minCreditsRequired} Credits)
                </div>
              ) : (
                <div style={{
                  padding: '0.75rem',
                  borderRadius: '8px',
                  background: 'rgba(239, 68, 68, 0.1)',
                  color: 'var(--danger)',
                  fontSize: '11px',
                  fontWeight: 'bold'
                }}>
                  ⚠️ Under Minimum Threshold (Needs {minCreditsRequired - totalCredits} more credits)
                </div>
              )}

              <div style={{ fontSize: '9px', color: 'var(--text-muted)' }}>
                Min Elective Rule: 7 credits per semester
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5. FAQs Accordion */}
      <div style={{ marginBottom: '6rem' }}>
        <div className="section-title-wrapper" style={{ marginBottom: '3.5rem' }}>
          <span className="badge">Collegiate FAQs</span>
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
          Enhance Campus Governance with Vidyapeeth ERP
        </h2>
        <p style={{ color: 'rgba(255, 255, 255, 0.8)', maxWidth: '600px', margin: '0 auto 2rem auto', fontSize: '0.95rem', lineHeight: '1.5' }}>
          Integrate administrative, financial, academic, and operations layers under one secure cloud-based campus portal.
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
          Book Collegiate ERP Demo
        </button>
      </section>

    </div>
  );
}
