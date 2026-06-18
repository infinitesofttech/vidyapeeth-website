import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, MessageSquare, Quote } from 'lucide-react';

export default function Clients() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      quote: "Vidyapeeth ERP completely transformed our administrative offices. Reconciling Term tuition fees used to take our accounting team 10 business days. With the automated online gateways and scheduled WhatsApp notifications, it now takes less than 3 hours.",
      author: "Dr. R. K. Sharma",
      role: "Trustee, Greenvalley Group of Schools",
      stars: 5,
      avatar: "👨‍🏫"
    },
    {
      quote: "Our teachers are finally free from taking manual registries and calculating GPA grades on spreadsheets. The RFID gate syncs student attendances on entry, and report cards compile automatically. Our teacher satisfaction scores have doubled.",
      author: "Mrs. Sneha Reddy",
      role: "Principal, Springdales International School",
      stars: 5,
      avatar: "👩‍🏫"
    },
    {
      quote: "The live GPS bus tracker gives our parent community absolute peace of mind. They no longer wait blindly at corners. The parent application fee payments are highly secure, and payment success receipts generate instantly.",
      author: "Mr. Vikram Joshi",
      role: "Director of IT, Millennium Global Academy",
      stars: 5,
      avatar: "👨‍💻"
    }
  ];

  const clientLogos = [
    'Oxford Prep School', 'Stanford Tech College', 'Vanguard Academy', 
    'Pinecrest High', 'Apex Global University', 'Maplewood Pre-School',
    'Greenwood International', 'Beacon High School', 'Heritage Public School'
  ];

  const handleNext = () => {
    setActiveTestimonial((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setActiveTestimonial((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  return (
    <div className="animate-fade-in container" style={{ padding: '6rem 2rem' }}>
      
      {/* Header */}
      <div className="section-title-wrapper" style={{ marginBottom: '5rem' }}>
        <span className="badge">Success Stories</span>
        <h1 className="section-title">Trusted by Leading Educators</h1>
        <p className="section-subtitle">
          Discover how Vidyapeeth School ERP optimizes daily administrative workloads for trustees, principals, and IT directors.
        </p>
      </div>

      {/* Marquee Logo Banner */}
      <div style={{ marginBottom: '6rem' }}>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', marginBottom: '1.5rem', textAlign: 'center' }}>
          Onboarded Institutions & Multi-Branch Networks
        </p>
        <div className="marquee-container">
          <div className="marquee-content">
            {/* Double the logos list to make continuous scroll loop seamless */}
            {clientLogos.concat(clientLogos).map((logo, idx) => (
              <div key={idx} className="marquee-logo">
                <span>🏫</span>
                {logo}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials Slider */}
      <div style={{
        maxWidth: '800px',
        margin: '0 auto 6rem auto',
        position: 'relative'
      }}>
        <div className="glass-panel" style={{
          padding: '4rem 3.5rem',
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--border-radius-lg)',
          boxShadow: 'var(--shadow-lg)',
          textAlign: 'left',
          position: 'relative'
        }}>
          {/* Quote Icon watermark */}
          <Quote size={80} style={{
            position: 'absolute',
            top: '20px',
            right: '40px',
            opacity: 0.04,
            color: 'var(--primary)'
          }} />

          {/* Stars */}
          <div style={{ display: 'flex', gap: '4px', marginBottom: '1.5rem' }}>
            {Array.from({ length: testimonials[activeTestimonial].stars }).map((_, i) => (
              <Star key={i} size={18} fill="var(--accent)" color="var(--accent)" />
            ))}
          </div>

          <p style={{
            fontSize: '1.15rem',
            lineHeight: '1.75',
            fontStyle: 'italic',
            color: 'var(--text-secondary)',
            marginBottom: '2rem'
          }}>
            "{testimonials[activeTestimonial].quote}"
          </p>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            borderTop: '1px solid var(--border-color)',
            paddingTop: '1.5rem'
          }}>
            <div style={{
              width: '52px',
              height: '52px',
              borderRadius: '50%',
              background: 'var(--bg-tertiary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.75rem'
            }}>
              {testimonials[activeTestimonial].avatar}
            </div>
            <div>
              <strong style={{ display: 'block', fontSize: '1rem', color: 'var(--text-primary)' }}>
                {testimonials[activeTestimonial].author}
              </strong>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                {testimonials[activeTestimonial].role}
              </span>
            </div>
          </div>
        </div>

        {/* Buttons slider controls */}
        <div style={{
          display: 'flex',
          gap: '1rem',
          justifyContent: 'center',
          marginTop: '2.5rem'
        }}>
          <button 
            onClick={handlePrev}
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              background: 'var(--slider-btn-bg)',
              border: '1px solid var(--border-color)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-primary)',
              transition: 'all var(--transition-fast)'
            }}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--primary)'; e.currentTarget.style.color = 'white'; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'var(--slider-btn-bg)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
          >
            <ChevronLeft size={20} />
          </button>
          <button 
            onClick={handleNext}
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              background: 'var(--slider-btn-bg)',
              border: '1px solid var(--border-color)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-primary)',
              transition: 'all var(--transition-fast)'
            }}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--primary)'; e.currentTarget.style.color = 'white'; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'var(--slider-btn-bg)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Trust Banner Stats */}
      <div className="glass-panel" style={{
        padding: '3rem',
        background: 'var(--bg-secondary)',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--border-radius-lg)',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: '2.5rem',
        textAlign: 'center'
      }}>
        {[
          { label: 'Parent Satisfaction Score', val: '4.8 / 5', desc: 'Google Play & App Store reviews' },
          { label: 'Revenue Collections Saved', val: '14% Increase', desc: 'Plugging collection fee leaks' },
          { label: 'Annual Uptime Score', val: '99.99%', desc: 'Hosted on enterprise cloud clusters' }
        ].map((item, idx) => (
          <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>{item.label}</span>
            <strong style={{ fontSize: '1.75rem', color: 'var(--primary)', fontFamily: 'var(--font-heading)' }}>{item.val}</strong>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{item.desc}</span>
          </div>
        ))}
      </div>

    </div>
  );
}
