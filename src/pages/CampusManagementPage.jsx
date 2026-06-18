import React, { useState } from 'react';
import { Truck, Archive, Shield, Bell, Check, ArrowRight, ChevronDown } from 'lucide-react';

export default function CampusManagementPage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [transitStep, setTransitStep] = useState(0);

  const stops = [
    { name: 'Depot Start', eta: '08:00 AM', progress: 0 },
    { name: 'Sector 21 Crossing', eta: '08:15 AM', progress: 33 },
    { name: 'Emerald Society Main Gate', eta: '08:30 AM', progress: 66 },
    { name: 'School Campus Arrival', eta: '08:45 AM', progress: 100 }
  ];

  const handleNextStep = () => {
    setTransitStep(prev => (prev + 1) % stops.length);
  };

  const capabilities = [
    {
      icon: <Truck size={24} />,
      title: 'Real-time vehicle GPS points',
      desc: 'Map fleet coordinates, schedule route configurations, geofence stops, and dispatch live ETA updates to parent apps.'
    },
    {
      icon: <Archive size={24} />,
      title: 'Classroom assets & inventory',
      desc: 'Track stationery stocks, uniform inventories, asset depreciations, and configure low-stock automatic purchase notifications.'
    },
    {
      icon: <Shield size={24} />,
      title: 'Visitor pass gate cards',
      desc: 'Print web-cam registration badges, track courier deliveries, verify gatekeeper authorizations, and record visitor queries.'
    },
    {
      icon: <Bell size={24} />,
      title: 'Urgent announcements dispatch',
      desc: 'Send high-priority emergency alerts, closures announcements, datesheet reminders, and general newsletters instantly.'
    }
  ];

  const faqs = [
    {
      q: 'Does it require external hardware GPS devices in the school buses?',
      a: 'Vidyapeeth supports both. You can use standard hardware GPS trackers wired in the vehicles or use our mobile driver app which transmits coordinates directly without hardware cost.'
    },
    {
      q: 'Can we manage multiple campuses inventory separately?',
      a: 'Yes, inventory audits, purchase orders, and stock levels are mapped to separate branch locations, while allowing consolidated director sheets.'
    },
    {
      q: 'How are visitor pass photos stored?',
      a: 'Photos captured at the gates by gatekeepers are encrypted and stored in secure cloud directories linked to the visitor entry log, retaining history for security audits.'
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
          <span className="badge" style={{ alignSelf: 'flex-start' }}>Operations & Infrastructure Suite</span>
          <h1 style={{
            fontSize: '3rem',
            fontWeight: 900,
            lineHeight: 1.15,
            color: 'var(--text-primary)',
            fontFamily: 'var(--font-heading)'
          }}>
            Secure Campus Logistics with <span style={{
              background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>Vidyapeeth Operations ERP</span>
          </h1>
          <p style={{
            fontSize: '1.05rem',
            lineHeight: '1.6',
            color: 'var(--text-secondary)'
          }}>
            Ensure student security and streamline physical assets. Monitor school bus tracks in real time, print visitor passes, manage stationery inventories, and coordinate push alerts from one master operations board.
          </p>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
            <button 
              className="btn btn-primary"
              onClick={() => { window.location.hash = '#demo'; window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            >
              Get Logistics Demo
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
              src="https://images.unsplash.com/photo-1557223562-6c77ef16210f?w=600&auto=format&fit=crop&q=80" 
              alt="Campus Logistics Illustration" 
              style={{
                width: '100%',
                height: '220px',
                objectFit: 'cover',
                borderRadius: '16px',
                marginBottom: '1rem'
              }}
            />
            <div style={{ textAlign: 'center' }}>
              <span style={{ fontSize: '1.15rem' }}>🚌 🛡️ 📦 🔐</span>
              <strong style={{ display: 'block', fontSize: '0.95rem', marginTop: '0.5rem', color: 'var(--text-primary)' }}>Operations & Fleet Portal</strong>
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
          { label: 'GPS Tracking Accuracy', value: '< 10 meters' },
          { label: 'Asset audit speed increase', value: '4x Faster' },
          { label: 'Gate Visitor log setup time', value: '15 seconds' }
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
          <span className="badge">Logistics Capabilities</span>
          <h2 className="section-title">Engineered to Support Campus Operations & Security</h2>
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
          <span className="badge">GPS Simulator</span>
          <h2 className="section-title">Test Drive: Live Bus Tracker Simulator</h2>
          <p className="section-subtitle">
            Click the transit trigger below to simulate the GPS updates along Route 12, mapping stopping milestones and live ETA estimates.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '4rem',
          alignItems: 'center'
        }} className="hero-grid">
          {/* Left GPS Controller */}
          <div className="glass-panel" style={{ padding: '2.5rem', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>GPS Driver Console</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Click to trigger transit increments on the simulated route:</p>
            
            <button
              onClick={handleNextStep}
              className="btn btn-primary"
              style={{
                width: '100%',
                padding: '1rem',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: 'bold',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              <span>🚚</span>
              Simulate Next stop (Stop: {stops[transitStep].name})
            </button>
          </div>

          {/* Right Live Map Visual */}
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
              <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem', textAlign: 'center' }}>
                <strong style={{ fontSize: '14px', color: 'var(--text-primary)' }}>Live Transit Tracker</strong>
                <span style={{ fontSize: '10px', color: 'var(--text-muted)', display: 'block' }}>Route 12 - GPS Signal High</span>
              </div>

              {/* simulated progress bar */}
              <div style={{ position: 'relative', height: '140px', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '1rem', display: 'flex', flexDirection: 'column', justifySelf: 'center', justifyContent: 'space-between' }}>
                <div style={{ height: '6px', width: '100%', background: 'var(--border-color)', borderRadius: '3px', position: 'relative', marginTop: '2.5rem' }}>
                  <div style={{
                    width: `${stops[transitStep].progress}%`,
                    height: '100%',
                    background: 'var(--primary)',
                    borderRadius: '3px',
                    transition: 'width 0.5s ease'
                  }} />
                  <div style={{
                    position: 'absolute',
                    top: '-10px',
                    left: `calc(${stops[transitStep].progress}% - 12px)`,
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    background: 'var(--primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '11px',
                    color: 'white',
                    boxShadow: 'var(--shadow-md)',
                    transition: 'left 0.5s ease'
                  }}>
                    🚌
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '9px', color: 'var(--text-secondary)' }}>
                  <span>{stops[0].name}</span>
                  <span>{stops[3].name}</span>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '11px' }}>
                <span><strong>Current Milestone:</strong> {stops[transitStep].name}</span>
                <span><strong>Estimated Arrival:</strong> {stops[transitStep].eta}</span>
                <span><strong>Status:</strong> {transitStep === 3 ? <span style={{ color: 'var(--success)', fontWeight: 'bold' }}>Arrived at Destination</span> : <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>In Transit</span>}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5. FAQs Accordion */}
      <div style={{ marginBottom: '6rem' }}>
        <div className="section-title-wrapper" style={{ marginBottom: '3.5rem' }}>
          <span className="badge">Logistics FAQs</span>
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
          Secure and Monitor Your Campus Setup
        </h2>
        <p style={{ color: 'rgba(255, 255, 255, 0.8)', maxWidth: '600px', margin: '0 auto 2rem auto', fontSize: '0.95rem', lineHeight: '1.5' }}>
          Optimize transit operations, print webcam visitor cards, and audit classroom inventory levels dynamically.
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
          Book Logistics ERP Trial
        </button>
      </section>

    </div>
  );
}
