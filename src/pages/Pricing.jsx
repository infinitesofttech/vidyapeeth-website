import React, { useState } from 'react';
import { Check, X, ShieldAlert } from 'lucide-react';

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState('annual'); // monthly, annual

  const plans = [
    {
      name: 'Starter Plan',
      desc: 'Ideal for preschools and localized learning academies.',
      studentsLimit: 'Up to 300 Students',
      price: { monthly: 1111, annual: 1001 },
      badge: 'Basic Onboarding',
      color: 'var(--text-primary)',
      features: [
        'Admissions Registration',
        'Basic Student Directory',
        'Daily Class Attendance',
        'Online Fee receipts',
        'Transactional SMS Gateway',
        'Standard Android/iOS Apps'
      ],
      notIncluded: [
        'Multi-Branch Consolidated Dashboards',
        'AI Academic grade prediction forecasts',
        'Biometric Smart RFID Gate syncing',
        'Asset depreciation sheets & vendors POs'
      ]
    },
    {
      name: 'Professional Plan',
      desc: 'Best for standard secondary and high schools.',
      studentsLimit: 'Up to 1000 Students',
      price: { monthly: 2222, annual: 2002 },
      badge: 'Most Popular',
      color: 'var(--primary)',
      popular: true,
      features: [
        'Admissions Registration',
        'Basic Student Directory',
        'Daily Class Attendance',
        'Online Fee receipts',
        'Transactional SMS Gateway',
        'Standard Android/iOS Apps',
        'Timetable Substitution Planners',
        'LMS digital lectures archives',
        'HR Payroll salary processors'
      ],
      notIncluded: [
        'Multi-Branch Consolidated Dashboards',
        'AI Academic grade prediction forecasts',
        'Biometric Smart RFID Gate syncing'
      ]
    },
    {
      name: 'Enterprise Plan',
      desc: 'Configured for university networks and multi-campuses.',
      studentsLimit: 'Unlimited Students',
      price: { monthly: 3333, annual: 3003 },
      badge: 'Ultimate Scale',
      color: 'var(--accent)',
      features: [
        'Admissions Registration',
        'Basic Student Directory',
        'Daily Class Attendance',
        'Online Fee receipts',
        'Transactional SMS Gateway',
        'Standard Android/iOS Apps',
        'Timetable Substitution Planners',
        'LMS digital lectures archives',
        'HR Payroll salary processors',
        'Multi-Branch Consolidated Dashboards',
        'AI Academic grade prediction forecasts',
        'Biometric Smart RFID Gate syncing',
        'Asset depreciation sheets & vendors POs',
        'Dedicated 24/7 Account Manager SLA'
      ],
      notIncluded: []
    }
  ];

  const comparisonRows = [
    { module: 'Student Profiles Limit', starter: '300 Students', professional: '1000 Students', enterprise: 'Unlimited' },
    { module: 'Biometric & RFID Sync', starter: false, professional: false, enterprise: true },
    { module: 'WhatsApp API integration', starter: false, professional: true, enterprise: true },
    { module: 'Online Fee gateway config', starter: true, professional: true, enterprise: true },
    { module: 'Staff Payroll process', starter: false, professional: true, enterprise: true },
    { module: 'Multi-Branch controls', starter: false, professional: false, enterprise: true },
    { module: 'AI-Powered report generation', starter: false, professional: false, enterprise: true },
    { module: 'Cloud Uptime SLA', starter: '99.0%', professional: '99.9%', enterprise: '99.99%' },
    { module: 'Support Channels', starter: 'Email', professional: 'Email + Phone', enterprise: 'Dedicated SLA' }
  ];

  return (
    <div className="animate-fade-in container" style={{ padding: '6rem 2rem' }}>

      {/* Header */}
      <div className="section-title-wrapper" style={{ marginBottom: '3rem' }}>
        <span className="badge">Subscriptions</span>
        <h1 className="section-title">Transparent, Student-Tiered Pricing</h1>
        <p className="section-subtitle">
          Select the ideal scale for your campus. Save up to 20% by subscribing to annual invoicing cycles.
        </p>
      </div>

      {/* Switcher */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '1rem',
        marginBottom: '4rem'
      }}>
        <span style={{ fontSize: '0.95rem', fontWeight: billingCycle === 'monthly' ? 'bold' : 'normal', color: 'var(--text-secondary)' }}>Monthly billing</span>
        <div
          onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'annual' : 'monthly')}
          style={{
            width: '60px',
            height: '32px',
            background: 'var(--primary)',
            borderRadius: '50px',
            padding: '4px',
            cursor: 'pointer',
            position: 'relative'
          }}
        >
          <div style={{
            width: '24px',
            height: '24px',
            borderRadius: '50%',
            backgroundColor: 'white',
            transition: 'transform var(--transition-normal)',
            transform: billingCycle === 'annual' ? 'translateX(28px)' : 'none'
          }} />
        </div>
        <span style={{ fontSize: '0.95rem', fontWeight: billingCycle === 'annual' ? 'bold' : 'normal', color: 'var(--text-primary)' }}>
          Annual billing <span style={{ color: 'var(--success)', background: 'rgba(16, 185, 129, 0.1)', padding: '2px 8px', borderRadius: '20px', fontSize: '0.75rem', marginLeft: '6px', fontWeight: 'bold' }}>Save 20%</span>
        </span>
      </div>

      {/* Cards */}
      <div className="grid-3" style={{ gap: '2.5rem', marginBottom: '6rem', alignItems: 'stretch' }} id="pricing-cards">
        {plans.map((p, idx) => (
          <div key={idx} className="glass-panel" style={{
            padding: '2.5rem',
            background: 'var(--bg-secondary)',
            border: p.popular ? '2px solid var(--primary)' : '1px solid var(--border-color)',
            borderRadius: 'var(--border-radius-lg)',
            boxShadow: p.popular ? 'var(--shadow-lg)' : 'var(--shadow-sm)',
            display: 'flex',
            flexDirection: 'column',
            textAlign: 'left',
            position: 'relative'
          }}>
            {p.popular && (
              <span style={{
                position: 'absolute',
                top: '-15px',
                left: '50%',
                transform: 'translateX(-50%)',
                background: 'var(--primary)',
                color: 'white',
                padding: '4px 16px',
                borderRadius: '50px',
                fontSize: '0.75rem',
                fontWeight: 'bold',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}>
                Best Value
              </span>
            )}

            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>{p.badge}</span>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 800, margin: '0.5rem 0 0.25rem 0', fontFamily: 'var(--font-heading)' }}>{p.name}</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', minHeight: '38px' }}>{p.desc}</p>

            <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1.5rem', marginBottom: '1.5rem' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block' }}>Students Limit: <strong>{p.studentsLimit}</strong></span>
              <div style={{ display: 'flex', alignItems: 'baseline', marginTop: '0.5rem' }}>
                <span style={{ fontSize: '1.75rem', fontWeight: 'bold' }}>₹</span>
                <span style={{ fontSize: '2.75rem', fontWeight: 900, fontFamily: 'var(--font-heading)', color: p.popular ? 'var(--primary)' : 'var(--text-primary)' }}>
                  {billingCycle === 'annual' ? p.price.annual.toLocaleString() : p.price.monthly.toLocaleString()}
                </span>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginLeft: '4px' }}>/month</span>
              </div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                {billingCycle === 'annual' ? `Invoiced annually (₹${(p.price.annual * 12).toLocaleString()}/year)` : 'Invoiced monthly'}
              </span>
            </div>

            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2.5rem', flex: 1 }}>
              {p.features.map((f, fidx) => (
                <li key={fidx} style={{ fontSize: '0.85rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Check size={16} style={{ color: 'var(--success)', flexShrink: 0 }} />
                  <span>{f}</span>
                </li>
              ))}
              {p.notIncluded.map((fn, fidx) => (
                <li key={fidx} style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: 0.5 }}>
                  <X size={16} style={{ color: 'var(--danger)', flexShrink: 0 }} />
                  <span style={{ textDecoration: 'line-through' }}>{fn}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={() => {
                window.location.hash = '#demo';
                window.location.reload();
              }}
              className="btn btn-primary"
              style={{
                width: '100%',
                padding: '0.85rem',
                background: p.popular ? 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)' : 'transparent',
                color: p.popular ? 'white' : 'var(--text-primary)',
                border: p.popular ? 'none' : '1px solid var(--border-color)',
                boxShadow: p.popular ? '0 4px 14px 0 rgba(var(--secondary-rgb), 0.3)' : 'none'
              }}
            >
              Get Started Now
            </button>
          </div>
        ))}
      </div>

      {/* Comparison Table */}
      <div style={{ textAlign: 'center' }}>
        <h3 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '2rem', fontFamily: 'var(--font-heading)' }}>Plans Feature Comparison</h3>

        <div style={{
          overflowX: 'auto',
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--border-radius-md)',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <table style={{
            width: '100%',
            borderCollapse: 'collapse',
            textAlign: 'left',
            fontSize: '0.9rem'
          }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--border-color)', background: 'var(--bg-tertiary)' }}>
                <th style={{ padding: '1.25rem 1.5rem', fontWeight: 'bold' }}>Core Modules</th>
                <th style={{ padding: '1.25rem 1.5rem', fontWeight: 'bold' }}>Starter</th>
                <th style={{ padding: '1.25rem 1.5rem', fontWeight: 'bold' }}>Professional</th>
                <th style={{ padding: '1.25rem 1.5rem', fontWeight: 'bold' }}>Enterprise</th>
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row, idx) => (
                <tr key={idx} style={{ borderBottom: '1px solid var(--border-color)', transition: 'background-color var(--transition-fast)' }} className="table-row">
                  <td style={{ padding: '1.1rem 1.5rem', fontWeight: 600, color: 'var(--text-primary)' }}>{row.module}</td>
                  <td style={{ padding: '1.1rem 1.5rem', color: 'var(--text-secondary)' }}>
                    {typeof row.starter === 'boolean' ? (row.starter ? <Check size={18} style={{ color: 'var(--success)' }} /> : <X size={18} style={{ color: 'var(--danger)' }} />) : row.starter}
                  </td>
                  <td style={{ padding: '1.1rem 1.5rem', color: 'var(--text-secondary)' }}>
                    {typeof row.professional === 'boolean' ? (row.professional ? <Check size={18} style={{ color: 'var(--success)' }} /> : <X size={18} style={{ color: 'var(--danger)' }} />) : row.professional}
                  </td>
                  <td style={{ padding: '1.1rem 1.5rem', color: 'var(--text-secondary)' }}>
                    {typeof row.enterprise === 'boolean' ? (row.enterprise ? <Check size={18} style={{ color: 'var(--success)' }} /> : <X size={18} style={{ color: 'var(--danger)' }} />) : row.enterprise}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <style>{`
        .table-row:hover {
          background-color: var(--bg-tertiary);
        }
        @media (max-width: 992px) {
          #pricing-cards {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
        }
      `}</style>

    </div>
  );
}
