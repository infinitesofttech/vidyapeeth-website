import React, { useState } from 'react';
import { Shield, Sparkles, Clock, Heart, Users, Calendar, ArrowRight, MessageSquare, Image, Check, ChevronDown } from 'lucide-react';

export default function PreSchoolsPage() {
  const [activeActivity, setActiveActivity] = useState('meal');
  const [openFaq, setOpenFaq] = useState(null);

  const activitiesData = {
    meal: {
      title: 'Nutrition Update',
      desc: 'Log meal times, quantities, and food preferences instantly for parents.',
      previewText: 'Aarav ate 1 bowl of fruit salad at 10:30 AM. (Healthy diet 🍎)',
      icon: '🍎'
    },
    nap: {
      title: 'Nap Timeline',
      desc: 'Record sleep and wake times to help parents maintain consistent routines at home.',
      previewText: 'Aarav fell asleep at 12:45 PM and woke up fresh at 2:15 PM. 💤',
      icon: '💤'
    },
    play: {
      title: 'Creative Play logs',
      desc: 'Share learning milestones, art projects, and social behavior progress.',
      previewText: 'Aarav completed a colorful finger-painting activity today! 🎨',
      icon: '🎨'
    },
    check: {
      title: 'Gate Pass Check-In',
      desc: 'Verify guardian photos and generate secure check-in/out gate logs.',
      previewText: 'Checked in by Mother (Neha Patel) at 8:45 AM. SecurPass verified. ✅',
      icon: '✅'
    }
  };

  const capabilities = [
    {
      icon: <Clock size={24} />,
      title: 'Instant check-in notifications',
      desc: 'Real-time push alerts with guardian photos sent directly to parent apps during pick and drop.'
    },
    {
      icon: <Image size={24} />,
      title: 'Live photo & video diary',
      desc: 'Allow teachers to capture and broadcast cute learning moments securely without public social exposure.'
    },
    {
      icon: <MessageSquare size={24} />,
      title: 'Direct parent-teacher chat',
      desc: 'Instant message lines to coordinate early release, diaper schedules, or special food guidelines.'
    },
    {
      icon: <Heart size={24} />,
      title: 'Vaccination & medical alert logs',
      desc: 'Keep exhaustive pediatric vaccination schedules, drug allergies, and campus clinic logs safe.'
    }
  ];

  const faqs = [
    {
      q: 'How secure is the parent photo sharing utility?',
      a: 'Extremely secure. Unlike WhatsApp or public media, all photographs and diary logs are encrypted and accessible only to verified guardians mapped to the student ID. No third party can access or crawl the media directory.'
    },
    {
      q: 'Does it support customized worksheets for junior/senior KG?',
      a: 'Yes! Teachers can distribute worksheets, printable booklets, activity sheets, and daily thoughts directly to the parent app for home revision.'
    },
    {
      q: 'Can we configure split fee collection schedules?',
      a: 'Yes, preschools can configure flexible billing cycles (monthly, term-wise, quarterly) and offer auto-calculated discounts for siblings or advance seat allocations.'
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
          <span className="badge" style={{ alignSelf: 'flex-start' }}>Specialized Early Ed ERP</span>
          <h1 style={{
            fontSize: '3rem',
            fontWeight: 900,
            lineHeight: 1.15,
            color: 'var(--text-primary)',
            fontFamily: 'var(--font-heading)'
          }}>
            Nurture Early Learning with <span style={{
              background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>Vidyapeeth Pre-School ERP</span>
          </h1>
          <p style={{
            fontSize: '1.05rem',
            lineHeight: '1.6',
            color: 'var(--text-secondary)'
          }}>
            Keep parents delighted and child management frictionless. From quick QR gate checks to real-time daily diaries (meals, napping, diaper alerts), Vidyapeeth bridges early childhood educators and parents.
          </p>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
            <button 
              className="btn btn-primary"
              onClick={() => { window.location.hash = '#demo'; window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            >
              Request Preschool Trial
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* Right mockup visual */}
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
              src="https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=600&auto=format&fit=crop&q=80" 
              alt="Preschool Illustration" 
              style={{
                width: '100%',
                height: '220px',
                objectFit: 'cover',
                borderRadius: '16px',
                marginBottom: '1rem'
              }}
            />
            <div style={{ textAlign: 'center' }}>
              <span style={{ fontSize: '1.15rem' }}>🧸 🍼 🎨 📚</span>
              <strong style={{ display: 'block', fontSize: '0.95rem', marginTop: '0.5rem', color: 'var(--text-primary)' }}>Interactive Child Diary</strong>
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
          { label: 'Parent Engagement Increase', value: '85%' },
          { label: 'Check-In Verification', value: '< 3 seconds' },
          { label: 'Paperwork Reduction', value: '100% Digital' }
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
          <span className="badge">Preschool Capabilities</span>
          <h2 className="section-title">Designed for Toddler Care & Early Learning</h2>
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
          <h2 className="section-title">Test Drive: Live Child Activity Feed</h2>
          <p className="section-subtitle">
            Toggle activities below to see how teachers register child updates and how parents receive them in their app feed.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '4rem',
          alignItems: 'center'
        }} className="hero-grid">
          {/* Left Controls */}
          <div style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 800, fontFamily: 'var(--font-heading)', marginBottom: '1rem' }}>Teacher Log Console</h3>
            {Object.keys(activitiesData).map((key) => (
              <button
                key={key}
                onClick={() => setActiveActivity(key)}
                style={{
                  border: 'none',
                  padding: '1.25rem 1.5rem',
                  borderRadius: '12px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.3s ease',
                  backgroundColor: activeActivity === key ? 'var(--primary)' : 'var(--bg-secondary)',
                  color: activeActivity === key ? 'white' : 'var(--text-primary)',
                  border: `1px solid ${activeActivity === key ? 'var(--primary)' : 'var(--border-color)'}`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem'
                }}
              >
                <span style={{ fontSize: '1.5rem' }}>{activitiesData[key].icon}</span>
                <div>
                  <strong style={{ display: 'block', fontSize: '0.95rem' }}>{activitiesData[key].title}</strong>
                  <span style={{ fontSize: '0.75rem', opacity: activeActivity === key ? 0.9 : 0.7 }}>{activitiesData[key].desc}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Right Mock Phone Screen */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{
              width: '300px',
              height: '500px',
              borderRadius: '40px',
              border: '12px solid #1e293b',
              background: 'var(--bg-primary)',
              position: 'relative',
              boxShadow: 'var(--shadow-lg), 0 0 0 4px #475569',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden'
            }}>
              {/* Notch */}
              <div style={{
                width: '120px',
                height: '20px',
                background: '#1e293b',
                borderRadius: '0 0 12px 12px',
                position: 'absolute',
                top: 0,
                left: '50%',
                transform: 'translateX(-50%)',
                zIndex: 10,
                display: 'flex',
                justifyContent: 'space-between',
                padding: '2px 10px 0 10px',
                color: 'white',
                fontSize: '8px'
              }}>
                <span style={{ fontWeight: 'bold' }}>9:41</span>
                <span>📶 🔋</span>
              </div>

              {/* Viewport */}
              <div style={{ flex: 1, marginTop: '20px', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem', overflowY: 'auto' }}>
                <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem', textAlign: 'left' }}>
                  <strong style={{ fontSize: '14px', color: 'var(--text-primary)' }}>Aarav's Daily Log</strong>
                  <span style={{ fontSize: '10px', color: 'var(--text-muted)', display: 'block' }}>Play school Junior KG</span>
                </div>

                {/* Animated status block */}
                <div style={{
                  padding: '1.25rem',
                  borderRadius: '12px',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-color)',
                  textAlign: 'left',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.5rem'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ fontSize: '1.5rem' }}>{activitiesData[activeActivity].icon}</span>
                    <strong style={{ fontSize: '13px', color: 'var(--text-primary)' }}>{activitiesData[activeActivity].title}</strong>
                  </div>
                  <p style={{ fontSize: '11px', color: 'var(--text-secondary)', lineHeight: '1.4', margin: 0 }}>
                    {activitiesData[activeActivity].previewText}
                  </p>
                  <span style={{ fontSize: '8px', color: 'var(--text-muted)', alignSelf: 'flex-end' }}>Just now via Vidyapeeth Feed</span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', textAlign: 'left' }}>
                  <span style={{ fontSize: '10px', fontWeight: 'bold', color: 'var(--text-muted)' }}>PREVIOUS DIARY ENTRIES</span>
                  <div style={{ fontSize: '9px', padding: '0.5rem', border: '1px solid var(--border-color)', borderRadius: '6px', color: 'var(--text-secondary)' }}>
                    🥣 Ate snack: Half apple slices at 9:15 AM
                  </div>
                  <div style={{ fontSize: '9px', padding: '0.5rem', border: '1px solid var(--border-color)', borderRadius: '6px', color: 'var(--text-secondary)' }}>
                    💧 Diaper alert log: Checked clean at 8:50 AM
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5. FAQs Accordion */}
      <div style={{ marginBottom: '6rem' }}>
        <div className="section-title-wrapper" style={{ marginBottom: '3.5rem' }}>
          <span className="badge">Got Questions?</span>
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
          Transform Your Pre-School Operations Today
        </h2>
        <p style={{ color: 'rgba(255, 255, 255, 0.8)', maxWidth: '600px', margin: '0 auto 2rem auto', fontSize: '0.95rem', lineHeight: '1.5' }}>
          Bring parents closer, keep children secure, and assist teachers with automated daily diary logging.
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
          Book Free Preschool Demo
        </button>
      </section>

    </div>
  );
}
