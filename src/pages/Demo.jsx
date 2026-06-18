import React, { useState } from 'react';
import LiveDemo from '../components/LiveDemo';
import { Calendar, Play, CheckCircle } from 'lucide-react';

export default function Demo() {
  const [formData, setFormData] = useState({
    schoolName: '',
    contactPerson: '',
    mobile: '',
    email: '',
    strength: 'Up to 300 Students',
    city: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Validate fields
    if (!formData.schoolName || !formData.contactPerson || !formData.mobile || !formData.email || !formData.city) {
      alert('Please fill out all required fields.');
      return;
    }
    setSubmitted(true);
  };

  return (
    <div className="animate-fade-in container" style={{ padding: '6rem 2rem' }}>
      
      {/* Header */}
      <div className="section-title-wrapper" style={{ marginBottom: '4rem' }}>
        <span className="badge">Interactive Demo</span>
        <h1 className="section-title">Experience Vidyapeeth in Action</h1>
        <p className="section-subtitle">
          Submit the form below to book a structured tour with an account manager, or jump directly into the Sandbox Simulator below.
        </p>
      </div>

      {/* Form and info grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1.1fr 0.9fr',
        gap: '4rem',
        alignItems: 'stretch',
        marginBottom: '6rem'
      }} className="demo-grid">
        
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
                Schedule a Tailored Demonstration
              </h3>

              <div className="form-group">
                <label className="form-label">School Name *</label>
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="e.g. Vidyapeeth International Academy" 
                  required
                  value={formData.schoolName}
                  onChange={(e) => setFormData({ ...formData, schoolName: e.target.value })}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="form-row">
                <div className="form-group">
                  <label className="form-label">Contact Person *</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    placeholder="e.g. Alok Kumar" 
                    required
                    value={formData.contactPerson}
                    onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Mobile Number *</label>
                  <input 
                    type="tel" 
                    className="form-control" 
                    placeholder="e.g. +91 98765 43210" 
                    required
                    value={formData.mobile}
                    onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Email Address *</label>
                <input 
                  type="email" 
                  className="form-control" 
                  placeholder="e.g. principal@school.com" 
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="form-row">
                <div className="form-group">
                  <label className="form-label">Student Strength</label>
                  <select 
                    className="form-control"
                    value={formData.strength}
                    onChange={(e) => setFormData({ ...formData, strength: e.target.value })}
                  >
                    <option>Up to 300 Students</option>
                    <option>Up to 1000 Students</option>
                    <option>Unlimited Students (Enterprise)</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">City *</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    placeholder="e.g. Gandhinagar" 
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  />
                </div>
              </div>

              <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem', width: '100%', padding: '0.95rem' }}>
                <Calendar size={18} /> Schedule Free Demo
              </button>
            </form>
          ) : (
            <div className="animate-fade-in" style={{
              textAlign: 'center',
              padding: '3rem 1.5rem',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '1rem'
            }}>
              <CheckCircle size={56} style={{ color: 'var(--success)' }} />
              <h3 style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>Demo Request Submitted</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: '400px' }}>
                Thank you, <strong>{formData.contactPerson}</strong>! We have received your request for <strong>{formData.schoolName}</strong>. Our enterprise team will contact you at <strong>{formData.mobile}</strong> within 12 hours.
              </p>
              <button onClick={() => setSubmitted(false)} className="btn btn-secondary" style={{ marginTop: '1rem' }}>
                Submit Another Request
              </button>
            </div>
          )}
        </div>

        {/* Right Info Teaser */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '2.5rem',
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--border-radius-lg)',
          boxShadow: 'var(--shadow-sm)',
          textAlign: 'left'
        }} className="demo-info">
          <div>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '1.25rem', fontFamily: 'var(--font-heading)' }}>
              What happens next?
            </h3>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', listStyle: 'none' }}>
              <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <span style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(59, 130, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', fontWeight: 'bold', fontSize: '0.8rem', flexShrink: 0 }}>1</span>
                <div>
                  <strong style={{ fontSize: '0.95rem', display: 'block', color: 'var(--text-primary)' }}>Account Discovery</strong>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>A school automation engineer reviews your student count, boards, and payment gates.</p>
                </div>
              </li>
              <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <span style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(59, 130, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', fontWeight: 'bold', fontSize: '0.8rem', flexShrink: 0 }}>2</span>
                <div>
                  <strong style={{ fontSize: '0.95rem', display: 'block', color: 'var(--text-primary)' }}>Tailored Presentation</strong>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>We coordinate a 15-minute screen share highlighting only the modules relevant to your administrators.</p>
                </div>
              </li>
              <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <span style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(59, 130, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', fontWeight: 'bold', fontSize: '0.8rem', flexShrink: 0 }}>3</span>
                <div>
                  <strong style={{ fontSize: '0.95rem', display: 'block', color: 'var(--text-primary)' }}>Trial Keys Dispatch</strong>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Get sandbox credentials to test biometric portals and parent notifications with mock devices.</p>
                </div>
              </li>
            </ul>
          </div>

          <div style={{
            borderTop: '1px solid var(--border-color)',
            paddingTop: '1.5rem',
            marginTop: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem'
          }}>
            <span style={{ fontSize: '2rem' }}>📞</span>
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Call Sales Representative</span>
              <strong style={{ display: 'block', color: 'var(--text-primary)' }}>+91 98765 43210</strong>
            </div>
          </div>
        </div>

      </div>

      {/* Styled Responsive overrides */}
      <style>{`
        @media (max-width: 992px) {
          .demo-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          .form-row {
            grid-template-columns: 1fr !important;
            gap: 0px !important;
          }
        }
      `}</style>

      {/* The Live Dashboard simulator embedded */}
      <div style={{ textAlign: 'center' }}>
        <span className="badge">Platform Sandbox</span>
        <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem', fontFamily: 'var(--font-heading)' }}>
          Interact with Live Platform Dashboards
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', maxWidth: '600px', margin: '0 auto 2.5rem auto' }}>
          Select any tab on the simulator console below to view functional screens and verify real-time calculations.
        </p>
        <LiveDemo />
      </div>

    </div>
  );
}
