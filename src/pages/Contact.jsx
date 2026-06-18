import React, { useState } from 'react';
import { Mail, Phone, MapPin, MessageSquare, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      alert('Please fill out all fields.');
      return;
    }
    setSubmitted(true);
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent("Hello Vidyapeeth ERP Team! I would like to inquire about the school management system.");
    window.open(`https://wa.me/919876543210?text=${text}`, '_blank');
  };

  return (
    <div className="animate-fade-in container" style={{ padding: '6rem 2rem' }}>

      {/* Header */}
      <div className="section-title-wrapper" style={{ marginBottom: '5rem' }}>
        <span className="badge">Get in Touch</span>
        <h1 className="section-title">We'd Love to Hear From You</h1>
        <p className="section-subtitle">
          Contact our enterprise sales desk, submit a general inquiry, or consult our tech support team directly on WhatsApp.
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1.2fr 0.8fr',
        gap: '4rem',
        alignItems: 'stretch',
        marginBottom: '6rem'
      }} className="contact-grid">

        {/* Left Form */}
        <div className="glass-panel" style={{
          padding: '2.5rem',
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--border-radius-lg)',
          boxShadow: 'var(--shadow-md)'
        }}>
          {!submitted ? (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
              <h3 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '1.5rem', fontFamily: 'var(--font-heading)', textAlign: 'left' }}>
                Submit General Inquiry
              </h3>

              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Alok Kumar"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Email Address *</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="e.g. alok@school.com"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Subject *</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Multi-branch pricing proposal"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Your Message *</label>
                <textarea
                  className="form-control"
                  rows="5"
                  placeholder="Write details of your inquiry here..."
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  style={{ resize: 'vertical' }}
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem', width: '100%', padding: '0.95rem' }}>
                <Send size={16} /> Send Message
              </button>
            </form>
          ) : (
            <div className="animate-fade-in" style={{
              textAlign: 'center',
              padding: '4rem 2rem',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '1rem'
            }}>
              <CheckCircle size={56} style={{ color: 'var(--success)' }} />
              <h3 style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>Message Dispatched</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', maxWidth: '400px' }}>
                Thank you, <strong>{formData.name}</strong>! Your inquiry regarding "<strong>{formData.subject}</strong>" has been recorded. Our support team will respond to your email at <strong>{formData.email}</strong> shortly.
              </p>
              <button onClick={() => setSubmitted(false)} className="btn btn-secondary" style={{ marginTop: '1rem' }}>
                Send Another Message
              </button>
            </div>
          )}
        </div>

        {/* Right Info Details */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '2rem'
        }}>
          {/* Contacts */}
          <div className="glass-panel" style={{
            padding: '2.25rem',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--border-radius-md)',
            textAlign: 'left'
          }}>
            <h4 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '1.5rem', fontFamily: 'var(--font-heading)' }}>Corporate Info</h4>

            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1.5rem', fontSize: '0.9rem' }}>
              <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <MapPin size={20} style={{ color: 'var(--primary)', flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong>Registered Office</strong>
                  <span style={{ display: 'block', color: 'var(--text-secondary)', marginTop: '2px' }}>
                    205 Emerald Complex, Navrangpura, Ahmedabad, Gujarat, India-380009
                  </span>
                </div>
              </li>
              <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <Phone size={20} style={{ color: 'var(--primary)', flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong>Phone Lines</strong>
                  <a href="tel:+919876543210" style={{ display: 'block', color: 'var(--text-secondary)', marginTop: '2px' }}>
                    +91 8401230372 (Sales Desk)
                  </a>
                </div>
              </li>
              <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <Mail size={20} style={{ color: 'var(--primary)', flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong>Email Inquiries</strong>
                  <a href="mailto:sales@vidyapeetherp.com" style={{ display: 'block', color: 'var(--text-secondary)', marginTop: '2px' }}>
                    sales@vidyapeetherp.com
                  </a>
                </div>
              </li>
            </ul>
          </div>

          {/* WhatsApp Action Call */}
          <div className="glass-panel" style={{
            padding: '2.25rem',
            background: 'rgba(16, 185, 129, 0.05)',
            border: '1px solid rgba(16, 185, 129, 0.15)',
            borderRadius: 'var(--border-radius-md)',
            textAlign: 'left'
          }}>
            <h4 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '0.5rem', fontFamily: 'var(--font-heading)', color: 'var(--success)' }}>
              💬 Chat on WhatsApp
            </h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
              Want to skip forms? Connect instantly with a school coordinator on WhatsApp Web.
            </p>
            <button onClick={handleWhatsApp} className="btn btn-accent" style={{
              width: '100%',
              backgroundColor: '#10b981',
              color: 'white',
              boxShadow: '0 4px 14px 0 rgba(16, 185, 129, 0.3)'
            }}>
              <MessageSquare size={16} /> WhatsApp Chat Support
            </button>
          </div>
        </div>

      </div>

      {/* 3. Google Maps simulation */}
      <div style={{ textAlign: 'center' }}>
        <span className="badge">Office Location</span>
        <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>Interactive Map</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', maxWidth: '600px', margin: '0 auto 2.5rem auto' }}>
          Find our central regional office located in Gandhinagar Infocity Tech Zone.
        </p>

        <div style={{
          width: '100%',
          height: '380px',
          borderRadius: 'var(--border-radius-lg)',
          overflow: 'hidden',
          border: '1px solid var(--border-color)',
          boxShadow: 'var(--shadow-sm)',
          position: 'relative'
        }}>
          {/* Iframe fallback to a real Google Map embedded smoothly */}
          <iframe
            title="Vidyapeeth HQ Map"
            src="https://www.google.com/maps/place/Infinite+Soft+Tech/@23.035351,72.5616072,17z/data=!4m6!3m5!1s0x693f7745cf179733:0x209e5af92ef27df8!8m2!3d23.0352029!4d72.5618432!16s%2Fg%2F11ypqtw70w?entry=ttu&g_ep=EgoyMDI2MDYxMy4wIKXMDSoASAFQAw%3D%3D"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
        }
      `}</style>

    </div>
  );
}
