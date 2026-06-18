import React, { useState } from 'react';
import { Languages, Sliders, Server, Award, ChevronDown, Check, ArrowRight } from 'lucide-react';

export default function StateBoardPage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [lang, setLang] = useState('gujarati');

  const translations = {
    english: {
      title: 'State Board ERP Portal',
      desc: 'High performance school administration aligned with regional board laws.',
      badge: 'Board Compliant',
      lblStudent: 'Student Name',
      lblAttendance: 'Daily Attendance',
      lblFeeStatus: 'Fee Collection',
      lblAction: 'Status Report'
    },
    gujarati: {
      title: 'સ્ટેટ બોર્ડ ઈઆરપી પોર્ટલ',
      desc: 'પ્રાદેશિક બોર્ડ નિયમો અનુસાર ઉચ્ચ પ્રદર્શન શાળા વહીવટ.',
      badge: 'બોર્ડ સુસંગત',
      lblStudent: 'વિદ્યાર્થીનું નામ',
      lblAttendance: 'દૈનિક હાજરી',
      lblFeeStatus: 'ફી સંગ્રહ',
      lblAction: 'સ્થિતિ અહેવાલ'
    }
  };

  const currentText = translations[lang];

  const capabilities = [
    {
      icon: <Languages size={24} />,
      title: 'Multi-lingual interfaces',
      desc: 'Seamlessly translate parent apps, SMS dispatches, and reports into regional languages like Gujarati, Hindi, or Marathi.'
    },
    {
      icon: <Sliders size={24} />,
      title: 'Flexible localized grading',
      desc: 'Configure custom passing percentage limits, grace marks logic, and board rank generation tools dynamically.'
    },
    {
      icon: <Server size={24} />,
      title: 'Offline-sync database capabilities',
      desc: 'Optimized to sync attendance lists and fee ledger queues seamlessly even under weak cellular connections.'
    },
    {
      icon: <Award size={24} />,
      title: 'State scholarship directories',
      desc: 'Automate tracking of merit-based fee concessions, regional subsidies, and government incentive allocations.'
    }
  ];

  const faqs = [
    {
      q: 'Does Vidyapeeth support localized tax receipts and regional settings?',
      a: 'Yes, fee collection templates, payment slips, invoice receipts, and datesheets can be translated and formatted as per regional state guidelines and tax policies.'
    },
    {
      q: 'How does the offline check-in mode work?',
      a: 'If connection drops, the mobile app holds local records of attendance checks. Once cellular networks are back online, it auto-merges database rows with the server in the background.'
    },
    {
      q: 'Can we integrate regional SMS vendors?',
      a: 'Yes, Vidyapeeth has built-in integration support for all major state-approved telecom SMS gateways and WhatsApp Business APIs.'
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
          <span className="badge" style={{ alignSelf: 'flex-start' }}>State Board Support</span>
          <h1 style={{
            fontSize: '3rem',
            fontWeight: 900,
            lineHeight: 1.15,
            color: 'var(--text-primary)',
            fontFamily: 'var(--font-heading)'
          }}>
            Empower Local Education with <span style={{
              background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>Vidyapeeth State Board ERP</span>
          </h1>
          <p style={{
            fontSize: '1.05rem',
            lineHeight: '1.6',
            color: 'var(--text-secondary)'
          }}>
            Fully customizable grading structures, vernacular notifications, and offline data syncing. Vidyapeeth supports schools aligned with GSHEB, MSBSHSE, UPMSP, and other regional state boards, ensuring zero administration gap.
          </p>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
            <button 
              className="btn btn-primary"
              onClick={() => { window.location.hash = '#demo'; window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            >
              Get Localized Demo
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
              src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&auto=format&fit=crop&q=80" 
              alt="State Board Illustration" 
              style={{
                width: '100%',
                height: '220px',
                objectFit: 'cover',
                borderRadius: '16px',
                marginBottom: '1rem'
              }}
            />
            <div style={{ textAlign: 'center' }}>
              <span style={{ fontSize: '1.15rem' }}>📜 ✍️ 🏫 👪</span>
              <strong style={{ display: 'block', fontSize: '0.95rem', marginTop: '0.5rem', color: 'var(--text-primary)' }}>Regional Board Portal</strong>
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
          { label: 'Vernacular support languages', value: '12+ regional' },
          { label: 'Offline cache recovery rate', value: '100% Secure' },
          { label: 'Grace marks configuration rules', value: 'Fully Flexible' }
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
          <span className="badge">State Board Capabilities</span>
          <h2 className="section-title">Designed to Reach Every Regional Community</h2>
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
          <span className="badge">Vernacular Interface</span>
          <h2 className="section-title">Test Drive: Vernacular Language Switcher</h2>
          <p className="section-subtitle">
            Toggle between English and Gujarati languages below to see how parents and staff can dynamically translate layout titles and information metrics.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '4rem',
          alignItems: 'center'
        }} className="hero-grid">
          {/* Left Controls */}
          <div className="glass-panel" style={{ padding: '2.5rem', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>Language Settings</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Choose a translation layout to preview UI updates instantly:</p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button
                onClick={() => setLang('english')}
                style={{
                  flex: 1,
                  padding: '1rem',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  backgroundColor: lang === 'english' ? 'var(--primary)' : 'var(--bg-secondary)',
                  color: lang === 'english' ? 'white' : 'var(--text-primary)',
                  border: `1px solid ${lang === 'english' ? 'var(--primary)' : 'var(--border-color)'}`
                }}
              >
                English Layout
              </button>
              <button
                onClick={() => setLang('gujarati')}
                style={{
                  flex: 1,
                  padding: '1rem',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  backgroundColor: lang === 'gujarati' ? 'var(--primary)' : 'var(--bg-secondary)',
                  color: lang === 'gujarati' ? 'white' : 'var(--text-primary)',
                  border: `1px solid ${lang === 'gujarati' ? 'var(--primary)' : 'var(--border-color)'}`
                }}
              >
                ગુજરાતી લેઆઉટ
              </button>
            </div>
          </div>

          {/* Right Translate Card Visual */}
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
              <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <strong style={{ fontSize: '13px', color: 'var(--text-primary)' }}>{currentText.title}</strong>
                  <span style={{ fontSize: '9px', color: 'var(--text-muted)', display: 'block', marginTop: '2px' }}>{currentText.desc}</span>
                </div>
                <span style={{ fontSize: '1.25rem' }}>📱</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <div style={{ padding: '0.5rem', border: '1px solid var(--border-color)', borderRadius: '6px', fontSize: '11px', display: 'flex', justifyContent: 'space-between' }}>
                  <span><strong>{currentText.lblStudent}:</strong></span>
                  <span>મનન પટેલ (Manan Patel)</span>
                </div>
                <div style={{ padding: '0.5rem', border: '1px solid var(--border-color)', borderRadius: '6px', fontSize: '11px', display: 'flex', justifyContent: 'space-between' }}>
                  <span><strong>{currentText.lblAttendance}:</strong></span>
                  <span style={{ color: 'var(--success)', fontWeight: 'bold' }}>હાજર (Present)</span>
                </div>
                <div style={{ padding: '0.5rem', border: '1px solid var(--border-color)', borderRadius: '6px', fontSize: '11px', display: 'flex', justifyContent: 'space-between' }}>
                  <span><strong>{currentText.lblFeeStatus}:</strong></span>
                  <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>પૂર્ણ (Collected)</span>
                </div>
              </div>

              <button className="btn btn-primary" style={{ fontSize: '10px', padding: '0.5rem', width: '100%', textAlign: 'center' }}>
                {currentText.lblAction}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 5. FAQs Accordion */}
      <div style={{ marginBottom: '6rem' }}>
        <div className="section-title-wrapper" style={{ marginBottom: '3.5rem' }}>
          <span className="badge">Localized FAQs</span>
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
          Configure Vernacular Software for Your School
        </h2>
        <p style={{ color: 'rgba(255, 255, 255, 0.8)', maxWidth: '600px', margin: '0 auto 2rem auto', fontSize: '0.95rem', lineHeight: '1.5' }}>
          Schedule a custom demo to preview the Gujarati, Hindi, or vernacular mobile application setup.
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
          Request Localized Demo
        </button>
      </section>

    </div>
  );
}
