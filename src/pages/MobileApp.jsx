import React, { useState } from 'react';
import MobileMockup from '../components/MobileMockup';
import { Smartphone, Shield, BookOpen, Clock, Heart, Users, DollarSign, Activity } from 'lucide-react';

export default function MobileApp() {
  const [activeApp, setActiveApp] = useState('student'); // student, parent, teacher, management

  const appsData = {
    student: {
      name: 'Student App',
      tagline: 'Stay top of your schedules, classes, and exams',
      badge: 'Academic Portal',
      features: [
        { title: 'Attendance Logs', desc: 'Track your monthly class attendance ratios and mark reviews.' },
        { title: 'Homework Planners', desc: 'Read homework instructions, download documents, and submit checklists.' },
        { title: 'Schedules & Timetables', desc: 'Check today\'s periods, substitute educators, and exam dates.' },
        { title: 'Exam Reports', desc: 'View cumulative grades, board marks, and download official report cards.' }
      ],
      screen: (
        <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '1rem', color: 'var(--text-primary)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
            <div>
              <strong style={{ display: 'block', fontSize: '14px' }}>Hi, Rahul!</strong>
              <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>Grade 10-A</span>
            </div>
            <span style={{ fontSize: '1.25rem' }}>👦</span>
          </div>

          <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '1rem' }}>
            <span style={{ fontSize: '10px', color: 'var(--text-muted)', display: 'block' }}>Attendance Status</span>
            <strong style={{ fontSize: '18px', color: 'var(--success)' }}>96.4% Present</strong>
            <p style={{ fontSize: '9px', color: 'var(--text-muted)', marginTop: '2px' }}>2 days absent this term</p>
          </div>

          <div>
            <strong style={{ fontSize: '12px', display: 'block', marginBottom: '0.5rem' }}>Today's Assignments</strong>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div style={{ display: 'flex', gap: '0.5rem', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', padding: '0.5rem', borderRadius: '8px', fontSize: '10px', alignItems: 'center' }}>
                <input type="checkbox" checked={false} readOnly />
                <div>
                  <strong>Math Assignment</strong>
                  <span style={{ display: 'block', fontSize: '8px', color: 'var(--accent)' }}>Due by 4 PM</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', padding: '0.5rem', borderRadius: '8px', fontSize: '10px', alignItems: 'center' }}>
                <input type="checkbox" checked={true} readOnly />
                <div>
                  <strong style={{ textDecoration: 'line-through', color: 'var(--text-muted)' }}>Science Report</strong>
                  <span style={{ display: 'block', fontSize: '8px', color: 'var(--text-muted)' }}>Completed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    parent: {
      name: 'Parent App',
      tagline: 'Track child transits, invoice structures, and announcements',
      badge: 'Family Portal',
      features: [
        { title: 'GPS Child Tracking', desc: 'Monitor the live school bus coordinate track on maps in real time.' },
        { title: 'Payment Desk', desc: 'Securely transfer tuition, hostel, or exam fees and download receipts.' },
        { title: 'Direct Messages', desc: 'Exchange chat lines with class teachers and administrative offices.' },
        { title: 'Operational Bulletins', desc: 'Get instant notifications regarding school closures, events, and reports.' }
      ],
      screen: (
        <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '1rem', color: 'var(--text-primary)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
            <div>
              <strong style={{ display: 'block', fontSize: '14px' }}>Parent Dashboard</strong>
              <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>Amit Patel (Father)</span>
            </div>
            <span style={{ fontSize: '1.25rem' }}>👨</span>
          </div>

          <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '1rem' }}>
            <span style={{ fontSize: '9px', color: 'var(--danger)', fontWeight: 'bold' }}>⚠️ Outstanding Invoice</span>
            <strong style={{ display: 'block', fontSize: '16px', margin: '2px 0' }}>₹12,500 due</strong>
            <button style={{ width: '100%', padding: '0.35rem', background: 'var(--primary)', border: 'none', color: 'white', borderRadius: '6px', fontSize: '10px', fontWeight: 'bold', cursor: 'pointer', marginTop: '6px' }}>
              Pay Invoice Online
            </button>
          </div>

          <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '1rem' }}>
            <strong style={{ fontSize: '11px', display: 'block', marginBottom: '0.5rem' }}>🚌 School Bus Route 14</strong>
            <div style={{ height: '6px', background: 'var(--border-color)', borderRadius: '3px', position: 'relative', margin: '0.75rem 0' }}>
              <div style={{ width: '60%', height: '100%', background: 'var(--primary)', borderRadius: '3px' }} />
              <div style={{ position: 'absolute', top: '-6px', left: '60%', width: '18px', height: '18px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifySelf: 'center', fontSize: '10px', color: 'white' }}>🚌</div>
            </div>
            <span style={{ fontSize: '8px', color: 'var(--text-muted)' }}>Current Stop: Sector 4 Junction (2 Min ETA)</span>
          </div>
        </div>
      )
    },
    teacher: {
      name: 'Teacher App',
      tagline: 'Log attendance registers, grade books, and plan schedules',
      badge: 'Educator Console',
      features: [
        { title: 'List Attendance', desc: 'Mark student present/absent states on smart grids in 3 taps.' },
        { title: 'Homework Publisher', desc: 'Type study materials, upload documents, and broadcast to classes.' },
        { title: 'Marks Entry', desc: 'Log unit tests and main terms grade books directly into databases.' },
        { title: 'Lesson Timetables', desc: 'Monitor personal timetables, substitution classes, and library cards.' }
      ],
      screen: (
        <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '1rem', color: 'var(--text-primary)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
            <div>
              <strong style={{ display: 'block', fontSize: '14px' }}>Mrs. Sharma</strong>
              <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>Class Teacher, 10-A</span>
            </div>
            <span style={{ fontSize: '1.25rem' }}>👩‍🏫</span>
          </div>

          <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '1rem' }}>
            <span style={{ fontSize: '10px', color: 'var(--text-muted)', display: 'block' }}>Class Registry</span>
            <strong style={{ fontSize: '14px' }}>Mark Today Attendance</strong>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '0.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 6px', background: 'var(--bg-tertiary)', borderRadius: '4px', fontSize: '9px' }}>
                <span>Amit Patel</span>
                <span style={{ color: 'var(--success)', fontWeight: 'bold' }}>P</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 6px', background: 'var(--bg-tertiary)', borderRadius: '4px', fontSize: '9px' }}>
                <span>Sneha Reddy</span>
                <span style={{ color: 'var(--success)', fontWeight: 'bold' }}>P</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 6px', background: 'var(--bg-tertiary)', borderRadius: '4px', fontSize: '9px' }}>
                <span>Rohan Joshi</span>
                <span style={{ color: 'var(--danger)', fontWeight: 'bold' }}>A</span>
              </div>
            </div>
          </div>
        </div>
      )
    },
    management: {
      name: 'Management App',
      tagline: 'Central office auditing reports, collections, and strength summaries',
      badge: 'Executive Console',
      features: [
        { title: 'Unified Statistics', desc: 'Audit cumulative multi-branch strengths, student counts, and logs.' },
        { title: 'Ledger Analytics', desc: 'Verify collected fees, due balances, and school expenses trends.' },
        { title: 'Campus Audits', desc: 'Monitor staff attendance registers and class coverage metrics.' },
        { title: 'Push Announcements', desc: 'Publish major announcements or circular messages campus-wide.' }
      ],
      screen: (
        <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '1rem', color: 'var(--text-primary)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
            <div>
              <strong style={{ display: 'block', fontSize: '14px' }}>Executive Dashboard</strong>
              <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>All Branches Admin</span>
            </div>
            <span style={{ fontSize: '1.25rem' }}>💼</span>
          </div>

          <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '1rem' }}>
            <span style={{ fontSize: '9px', color: 'var(--text-muted)' }}>Global Strength</span>
            <strong style={{ fontSize: '18px', color: 'var(--primary)' }}>1,248 Students</strong>
            <span style={{ fontSize: '8px', color: 'var(--text-muted)', display: 'block' }}>Across 8 main branches</span>
          </div>

          <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '1rem' }}>
            <span style={{ fontSize: '9px', color: 'var(--text-muted)' }}>Collection Status</span>
            <strong style={{ fontSize: '16px', color: 'var(--success)' }}>₹4,85,900 Collected</strong>
            <div style={{ display: 'flex', height: '6px', background: 'var(--border-color)', borderRadius: '3px', marginTop: '6px', overflow: 'hidden' }}>
              <div style={{ width: '92%', height: '100%', background: 'var(--success)' }} />
            </div>
            <span style={{ fontSize: '8px', color: 'var(--text-muted)', display: 'block', marginTop: '4px' }}>92% of quarterly target achieved</span>
          </div>
        </div>
      )
    }
  };

  return (
    <div className="animate-fade-in container" style={{ padding: '6rem 2rem' }}>

      {/* Header */}
      <div className="section-title-wrapper" style={{ marginBottom: '4rem' }}>
        <span className="badge">Native Mobile Apps</span>
        <h1 className="section-title">Branded Android & iOS Software</h1>
        <p className="section-subtitle">
          Dedicated, secure mobile applications keeping school communities connected on-the-go.
        </p>
      </div>

      {/* Select buttons */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '0.5rem',
        marginBottom: '1.5rem',
        flexWrap: 'wrap'
      }}>
        {Object.keys(appsData).map((appKey) => (
          <button
            key={appKey}
            onClick={() => setActiveApp(appKey)}
            style={{
              border: 'none',
              padding: '0.65rem 1.5rem',
              borderRadius: '50px',
              fontSize: '0.9rem',
              fontWeight: 700,
              cursor: 'pointer',
              transition: 'all var(--transition-fast)',
              backgroundColor: activeApp === appKey ? 'var(--primary)' : 'var(--bg-secondary)',
              color: activeApp === appKey ? 'white' : 'var(--text-secondary)',
              border: `1px solid ${activeApp === appKey ? 'var(--primary)' : 'var(--border-color)'}`
            }}
          >
            {appsData[appKey].name}
          </button>
        ))}
      </div>

      {/* Grid container */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1.1fr 0.9fr',
        gap: '4rem'
      }} className="mobile-app-grid">

        {/* Left features details */}
        <div style={{ textAlign: 'left', paddingTop: '1.5rem' }} className="mobile-app-left">
          <span className="badge" style={{ backgroundColor: 'rgba(var(--secondary-rgb), 0.08)', color: 'var(--primary)', border: 'none' }}>
            {appsData[activeApp].badge}
          </span>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, marginTop: '0.5rem', marginBottom: '0.5rem', fontFamily: 'var(--font-heading)' }}>
            {appsData[activeApp].name}
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', marginBottom: '2.5rem' }}>
            {appsData[activeApp].tagline}
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {appsData[activeApp].features.map((feat, idx) => (
              <div key={idx} style={{
                display: 'grid',
                gridTemplateColumns: '24px 1fr',
                gap: '1rem',
                alignItems: 'flex-start'
              }}>
                <span style={{ fontSize: '1.25rem', lineHeight: '1', color: 'var(--primary)', marginTop: '2px' }}>✓</span>
                <div>
                  <strong style={{ fontSize: '0.95rem', display: 'block', color: 'var(--text-primary)', marginBottom: '0.25rem' }}>{feat.title}</strong>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>{feat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Phone Mockup */}
        <div className="mobile-app-right">
          <MobileMockup platform="ios" >
            {appsData[activeApp].screen}
          </MobileMockup>
        </div>

      </div>

      {/* Styled Responsive overrides */}
      <style>{`
        @media (max-width: 992px) {
          .mobile-app-grid {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
          .mobile-app-left {
            text-align: center !important;
          }
          .mobile-app-left div {
            text-align: left !important;
          }
        }
      `}</style>

    </div>
  );
}
