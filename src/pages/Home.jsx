import React, { useState } from 'react';
import { 
  Shield, Sparkles, Zap, Laptop, ArrowRight, ArrowDown, Users, Check, Server, Eye,
  UserCheck, Bell, Calendar, Megaphone, Image, BookOpen, CreditCard, Video, PenTool, Award, Activity, UserPlus,
  Globe, HelpCircle, FolderOpen, Gift, User, AlertTriangle, Archive, Mail, Smartphone,
  PieChart, BarChart2, Settings, Key, Clipboard, Heart, DollarSign, MapPin, Sliders, Database,
  Inbox, MessageSquare, Mic, Send, Printer, Download, Share2, Wrench, Truck, Grid, FileSpreadsheet, Layers, FileText
} from 'lucide-react';
import MobileMockup from '../components/MobileMockup';

const iconMap = {
  Shield, Sparkles, Zap, Laptop, ArrowRight, ArrowDown, Users, Check, Server, Eye,
  UserCheck, Bell, Calendar, Megaphone, Image, BookOpen, CreditCard, Video, PenTool, Award, Activity, UserPlus,
  Globe, HelpCircle, FolderOpen, Gift, User, AlertTriangle, Archive, Mail, Smartphone,
  PieChart, BarChart2, Settings, Key, Clipboard, Heart, DollarSign, MapPin, Sliders, Database,
  Inbox, MessageSquare, Mic, Send, Printer, Download, Share2, Wrench, Truck, Grid, FileSpreadsheet, Layers, FileText
};

export default function Home({ setActiveTab }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [activeScreen, setActiveScreen] = useState('default');
  const [homeActiveApp, setHomeActiveApp] = useState('student');
  const [showAllFeatures, setShowAllFeatures] = useState(false);

  const homeAppsData = {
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
          </div>
          <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '1rem' }}>
            <strong style={{ fontSize: '11px', display: 'block', marginBottom: '0.5rem' }}>🚌 School Bus Route 14</strong>
            <div style={{ height: '6px', background: 'var(--border-color)', borderRadius: '3px', position: 'relative', margin: '0.75rem 0' }}>
              <div style={{ width: '70%', height: '100%', background: 'var(--primary)', borderRadius: '3px' }} />
              <div style={{ position: 'absolute', top: '-6px', left: '70%', width: '18px', height: '18px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifySelf: 'center', fontSize: '10px', color: 'white' }}>🚌</div>
            </div>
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
          </div>
        </div>
      )
    }
  };
  const orbitFeatures = [
    { label: 'Attendance', icon: <UserCheck size={16} />, color: '#10b981', key: 'attendance' },
    { label: 'Circulars', icon: <Bell size={16} />, color: '#14b8a6', key: 'announcement' },
    { label: 'Calendar', icon: <Calendar size={16} />, color: '#8b5cf6', key: 'timetable' },
    { label: 'Events', icon: <Megaphone size={16} />, color: '#f59e0b', key: 'events' },
    { label: 'Gallery', icon: <Image size={16} />, color: '#ec4899', key: 'gallery' },
    { label: 'EdTech Blog', icon: <BookOpen size={16} />, color: '#3b82f6', key: 'blog' },
    { label: 'Fee Payments', icon: <CreditCard size={16} />, color: '#f43f5e', key: 'fees' },
    { label: 'Online Class', icon: <Video size={16} />, color: '#06b6d4', key: 'lms' },
    { label: 'Homework', icon: <PenTool size={16} />, color: '#059669', key: 'homework' },
    { label: 'Exam Results', icon: <Award size={16} />, color: '#ec4899', key: 'results' },
    { label: 'Behavior tracker', icon: <Activity size={16} />, color: '#6366f1', key: 'behavior' },
    { label: 'Admission desk', icon: <UserPlus size={16} />, color: '#0f766e', key: 'admission' }
  ];

  const renderPhoneScreen = () => {
    switch (activeScreen) {
      case 'attendance':
        return (
          <div style={{ padding: '8px', fontSize: '9px', textAlign: 'left', display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center' }}>
            <strong style={{ display: 'block', fontSize: '11px', marginBottom: '8px', color: 'var(--primary)' }}>📝 Attendance</strong>
            <div style={{ background: 'var(--bg-tertiary)', padding: '8px', borderRadius: '8px', marginBottom: '6px', textAlign: 'center' }}>
              <div style={{ fontSize: '16px', fontWeight: 'bold', color: 'var(--success)' }}>96.4%</div>
              <span style={{ fontSize: '7px', color: 'var(--text-muted)' }}>Term Attendance Ratio</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '2px' }}>
                <span>Amit Patel</span> <span style={{ color: 'var(--success)', fontWeight: 'bold' }}>Present</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Rohan Joshi</span> <span style={{ color: 'var(--danger)', fontWeight: 'bold' }}>Absent</span>
              </div>
            </div>
          </div>
        );
      case 'announcement':
        return (
          <div style={{ padding: '8px', fontSize: '9px', textAlign: 'left', display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center' }}>
            <strong style={{ display: 'block', fontSize: '11px', marginBottom: '8px', color: 'var(--primary)' }}>📢 Circulars</strong>
            <div style={{ background: 'var(--bg-tertiary)', padding: '8px', borderRadius: '8px', borderLeft: '3px solid var(--accent)' }}>
              <strong style={{ display: 'block', fontSize: '9px' }}>Final Exam Dates</strong>
              <p style={{ fontSize: '7px', color: 'var(--text-secondary)', marginTop: '2px' }}>Term schedules published for grades 8 to 12. Check timetable.</p>
            </div>
          </div>
        );
      case 'timetable':
        return (
          <div style={{ padding: '8px', fontSize: '9px', textAlign: 'left', display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center' }}>
            <strong style={{ display: 'block', fontSize: '11px', marginBottom: '8px', color: 'var(--primary)' }}>📅 Calendar</strong>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <div style={{ background: 'var(--bg-tertiary)', padding: '4px 8px', borderRadius: '4px' }}>
                <strong>June 20</strong>
                <span style={{ display: 'block', fontSize: '7px', color: 'var(--text-muted)' }}>Sports Meet Selection</span>
              </div>
              <div style={{ background: 'var(--bg-tertiary)', padding: '4px 8px', borderRadius: '4px' }}>
                <strong>June 25</strong>
                <span style={{ display: 'block', fontSize: '7px', color: 'var(--text-muted)' }}>Science Fair Exhibit</span>
              </div>
            </div>
          </div>
        );
      case 'events':
        return (
          <div style={{ padding: '8px', fontSize: '9px', textAlign: 'left', display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center' }}>
            <strong style={{ display: 'block', fontSize: '11px', marginBottom: '8px', color: 'var(--primary)' }}>📣 Events</strong>
            <div style={{ background: 'rgba(59, 130, 246, 0.05)', border: '1px dashed var(--secondary)', padding: '8px', borderRadius: '8px', textAlign: 'center' }}>
              <span style={{ fontSize: '12px' }}>🏆</span>
              <strong style={{ display: 'block', fontSize: '9px', marginTop: '2px' }}>Science Meet 2026</strong>
              <span style={{ fontSize: '7px', color: 'var(--text-muted)' }}>Register before June 18</span>
            </div>
          </div>
        );
      case 'gallery':
        return (
          <div style={{ padding: '8px', fontSize: '9px', textAlign: 'left', display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center' }}>
            <strong style={{ display: 'block', fontSize: '11px', marginBottom: '8px', color: 'var(--primary)' }}>🖼️ Gallery</strong>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px' }}>
              <div style={{ background: 'var(--bg-tertiary)', height: '24px', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px' }}>🧪</div>
              <div style={{ background: 'var(--bg-tertiary)', height: '24px', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px' }}>🏆</div>
              <div style={{ background: 'var(--bg-tertiary)', height: '24px', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px' }}>🚌</div>
              <div style={{ background: 'var(--bg-tertiary)', height: '24px', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px' }}>🎨</div>
            </div>
          </div>
        );
      case 'blog':
        return (
          <div style={{ padding: '8px', fontSize: '9px', textAlign: 'left', display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center' }}>
            <strong style={{ display: 'block', fontSize: '11px', marginBottom: '8px', color: 'var(--primary)' }}>✍️ Blog</strong>
            <strong style={{ display: 'block', fontSize: '9px' }}>The Digital Campus</strong>
            <p style={{ fontSize: '7px', color: 'var(--text-secondary)', marginTop: '2px', lineHeight: '1.4' }}>
              Unifying admissions, grading registers, and automated billing ledgers.
            </p>
          </div>
        );
      case 'fees':
        return (
          <div style={{ padding: '8px', fontSize: '9px', textAlign: 'left', display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center' }}>
            <strong style={{ display: 'block', fontSize: '11px', marginBottom: '8px', color: 'var(--primary)' }}>💳 Fee Portal</strong>
            <div style={{ background: 'var(--bg-tertiary)', padding: '6px 8px', borderRadius: '8px', marginBottom: '6px' }}>
              <span style={{ fontSize: '7px', color: 'var(--text-muted)' }}>Due Balance</span>
              <strong style={{ display: 'block', fontSize: '12px', color: 'var(--danger)' }}>₹12,500</strong>
            </div>
            <button style={{ width: '100%', padding: '4px', background: 'var(--primary)', border: 'none', color: 'white', borderRadius: '4px', fontSize: '8px', fontWeight: 'bold' }}>
              Pay Tuition Fees
            </button>
          </div>
        );
      case 'lms':
        return (
          <div style={{ padding: '8px', fontSize: '9px', textAlign: 'left', display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center' }}>
            <strong style={{ display: 'block', fontSize: '11px', marginBottom: '8px', color: 'var(--primary)' }}>💻 Online LMS</strong>
            <div style={{ background: '#000', height: '36px', borderRadius: '6px', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
              <span style={{ fontSize: '7px' }}>Live: Mrs. Sharma</span>
            </div>
            <span style={{ display: 'block', fontSize: '6px', color: 'var(--text-muted)', marginTop: '4px' }}>Class: Algebra</span>
          </div>
        );
      case 'homework':
        return (
          <div style={{ padding: '8px', fontSize: '9px', textAlign: 'left', display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center' }}>
            <strong style={{ display: 'block', fontSize: '11px', marginBottom: '8px', color: 'var(--primary)' }}>📝 Homework</strong>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                <span style={{ color: 'var(--success)' }}>✓</span> <span>Math: Chapter 4</span>
              </div>
              <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                <span style={{ color: 'var(--accent)' }}>●</span> <span>Science: reflection report</span>
              </div>
            </div>
          </div>
        );
      case 'results':
        return (
          <div style={{ padding: '8px', fontSize: '9px', textAlign: 'left', display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center' }}>
            <strong style={{ display: 'block', fontSize: '11px', marginBottom: '8px', color: 'var(--primary)' }}>🏆 Results</strong>
            <div style={{ display: 'flex', justifyContent: 'space-between', background: 'var(--bg-tertiary)', padding: '4px 6px', borderRadius: '6px', marginBottom: '4px' }}>
              <span>Maths:</span> <strong style={{ color: 'var(--success)' }}>A1 (95%)</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', background: 'var(--bg-tertiary)', padding: '4px 6px', borderRadius: '6px' }}>
              <span>Science:</span> <strong style={{ color: 'var(--success)' }}>A2 (88%)</strong>
            </div>
          </div>
        );
      case 'behavior':
        return (
          <div style={{ padding: '8px', fontSize: '9px', textAlign: 'left', display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center' }}>
            <strong style={{ display: 'block', fontSize: '11px', marginBottom: '8px', color: 'var(--primary)' }}>⚡ Behavior</strong>
            <div style={{ background: 'var(--bg-tertiary)', padding: '6px 8px', borderRadius: '8px', textAlign: 'center' }}>
              <div style={{ fontSize: '14px', fontWeight: 'bold', color: 'var(--primary)' }}>185 pts</div>
              <span style={{ fontSize: '7px', color: 'var(--text-muted)' }}>Merit Index</span>
            </div>
          </div>
        );
      case 'admission':
        return (
          <div style={{ padding: '8px', fontSize: '9px', textAlign: 'left', display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center' }}>
            <strong style={{ display: 'block', fontSize: '11px', marginBottom: '8px', color: 'var(--primary)' }}>🏢 Admissions</strong>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
              <span style={{ color: 'var(--text-muted)', fontSize: '6px' }}>Ref: VP-840</span>
              <strong style={{ fontSize: '8px' }}>Rohan Joshi (Grade 11)</strong>
              <span style={{ padding: '2px', background: 'rgba(245, 158, 11, 0.1)', color: 'var(--accent)', border: '1px solid rgba(245, 158, 11, 0.2)', borderRadius: '4px', display: 'inline-block', fontSize: '7px', textAlign: 'center', marginTop: '4px' }}>
                Document Verification
              </span>
            </div>
          </div>
        );
      default:
        return (
          <div style={{ padding: '8px', display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', color: 'var(--text-primary)', textAlign: 'center', alignItems: 'center' }}>
            <img
              src="/favicon.png"
              alt="Vidyapeeth"
              style={{
                height: '35px',
                width: '35px',
                marginBottom: '8px',
                objectFit: 'contain'
              }}
            />
            <strong style={{ display: 'block', fontSize: '11px' }}>Vidyapeeth ERP</strong>
            <span style={{ fontSize: '7px', color: 'var(--text-muted)', marginTop: '2px', lineHeight: '1.3' }}>Hover on outer features to see real-time app screens.</span>
            <div style={{ marginTop: '12px', width: '30px', height: '4px', background: 'var(--primary)', borderRadius: '2px', animation: 'pulseGlow 2s infinite' }} />
          </div>
        );
    }
  };

  const handleCTA = (tab) => {
    setActiveTab(tab);
    window.location.hash = `#${tab}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="animate-fade-in" style={{ overflow: 'hidden' }}>

      {/* 1. Hero Section */}
      <section className="section" style={{
        paddingTop: '4.5rem',
        paddingBottom: '5.5rem',
        background: 'var(--hero-glow), radial-gradient(ellipse at bottom, rgba(59, 130, 246, 0.05), transparent 70%)',
        position: 'relative'
      }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1.1fr 0.9fr',
            alignItems: 'center',
            gap: '4rem'
          }} className="hero-grid">

            {/* Left Hero Text */}
            <div style={{ textAlign: 'left' }} className="hero-left">
              <span className="badge" style={{ marginBottom: '0.75rem' }}>
                <Sparkles size={14} style={{ marginRight: '6px' }} />
                Empowering Next-Gen Campuses
              </span>
              <h1 style={{
                fontSize: '3.25rem',
                fontWeight: 900,
                letterSpacing: '-0.03em',
                lineHeight: '1.15',
                marginBottom: '1.5rem',
                fontFamily: 'var(--font-heading)'
              }}>
                Complete Campus ERP for <br />
                <span style={{
                  background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}>Modern Educational</span> Institutions
              </h1>
              <p className="section-subtitle" style={{
                fontSize: '1.2rem',
                lineHeight: '1.6',
                marginBottom: '2.5rem',
                maxWidth: '620px',
                color: 'var(--text-secondary)'
              }}>
                Manage Admissions, Academics, Attendance, Fees, Exams, Communication, Payroll, Transport, Library, and more from one unified, secure, enterprise cloud platform.
              </p>

              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '1rem'
              }}>
                <button className="btn btn-primary" onClick={() => handleCTA('demo')}>
                  Book Live Demo
                  <ArrowRight size={18} />
                </button>
                <button className="btn btn-secondary" onClick={() => handleCTA('pitch-deck')}>
                  <Eye size={18} />
                  View Pitch Deck
                </button>
              </div>

              {/* Trust badges */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '2rem',
                marginTop: '3.5rem',
                borderTop: '1px solid var(--border-color)',
                paddingTop: '2rem'
              }}>
                <div>
                  <strong style={{ display: 'block', fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>500+</strong>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>School Features</span>
                </div>
                <div style={{ width: '1px', height: '30px', backgroundColor: 'var(--border-color)' }} />
                <div>
                  <strong style={{ display: 'block', fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>50+</strong>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>ERP Modules</span>
                </div>
                <div style={{ width: '1px', height: '30px', backgroundColor: 'var(--border-color)' }} />
                <div>
                  <strong style={{ display: 'block', fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>99.9%</strong>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Cloud Uptime SLA</span>
                </div>
              </div>
            </div>

            {/* Right Hero Circular Rotating Animation */}
            <div className="hero-right" style={{
              position: 'relative',
              width: '100%',
              height: '480px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              userSelect: 'none'
            }}>

              {/* Inner Dotted Circle Line */}
              <div style={{
                position: 'absolute',
                width: '360px',
                height: '360px',
                borderRadius: '50%',
                border: '2px dashed rgba(var(--secondary-rgb), 0.25)',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                zIndex: 1,
                pointerEvents: 'none'
              }} />

              {/* Central Phone Mockup Container */}
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                zIndex: 3,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <div style={{
                  width: '140px',
                  height: '270px',
                  borderRadius: '24px',
                  border: '6px solid #1e293b',
                  background: '#090d16',
                  boxShadow: 'var(--shadow-lg), 0 0 15px rgba(var(--secondary-rgb), 0.2)',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  position: 'relative',
                  background: 'var(--bg-secondary)',
                  transition: 'background-color var(--transition-normal)'
                }}>
                  {/* Speaker/Camera Notch */}
                  <div style={{
                    height: '12px',
                    width: '60px',
                    background: '#1e293b',
                    margin: '0 auto 4px auto',
                    borderRadius: '0 0 8px 8px',
                    zIndex: 10,
                    position: 'absolute',
                    top: 0,
                    left: '50%',
                    transform: 'translateX(-50%)'
                  }} />
                  {/* Viewport */}
                  <div style={{
                    flex: 1,
                    background: 'var(--bg-secondary)',
                    borderRadius: '16px',
                    margin: '14px 4px 4px 4px',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'stretch'
                  }}>
                    {renderPhoneScreen()}
                  </div>
                </div>
              </div>

              {/* Orbiting Features Circle */}
              <div style={{
                position: 'absolute',
                width: '360px',
                height: '360px',
                borderRadius: '50%',
                top: '50%',
                left: '50%',
                marginLeft: '-180px',
                marginTop: '-180px',
                animation: 'orbit-spin 45s linear infinite',
                animationPlayState: hoveredIndex !== null ? 'paused' : 'running',
                zIndex: 2
              }}>
                {orbitFeatures.map((feat, i) => (
                  <div
                    key={i}
                    onMouseEnter={() => {
                      setHoveredIndex(i);
                      setActiveScreen(feat.key);
                    }}
                    onMouseLeave={() => {
                      setHoveredIndex(null);
                      setActiveScreen('default');
                    }}
                    style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      width: '42px',
                      height: '42px',
                      marginLeft: '-21px',
                      marginTop: '-21px',
                      transform: `rotate(${i * 30}deg) translate(180px) rotate(-${i * 30}deg)`,
                      pointerEvents: 'auto'
                    }}
                  >
                    {/* Inner circular icon button */}
                    <div style={{
                      width: '100%',
                      height: '100%',
                      borderRadius: '50%',
                      background: hoveredIndex === i ? `linear-gradient(135deg, ${feat.color} 0%, var(--secondary) 100%)` : 'var(--glass-bg)',
                      border: `2px solid ${hoveredIndex === i ? feat.color : 'var(--glass-border)'}`,
                      color: hoveredIndex === i ? 'white' : 'var(--text-secondary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      boxShadow: hoveredIndex === i ? `0 4px 15px ${feat.color}40` : 'var(--shadow-sm)',
                      transition: 'all 0.3s ease',
                      animation: 'orbit-counter-spin 45s linear infinite',
                      animationPlayState: hoveredIndex !== null ? 'paused' : 'running',
                      transform: hoveredIndex === i ? 'scale(1.25)' : 'scale(1)',
                      backdropFilter: 'blur(8px)',
                      WebkitBackdropFilter: 'blur(8px)'
                    }} title={feat.label}>
                      {feat.icon}
                    </div>

                    {/* Tooltip Label displaying text on hover */}
                    {hoveredIndex === i && (
                      <div className="glass-panel animate-fade-in" style={{
                        position: 'absolute',
                        bottom: '50px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        padding: '4px 10px',
                        borderRadius: '6px',
                        fontSize: '9px',
                        fontWeight: 'bold',
                        color: 'var(--text-primary)',
                        whiteSpace: 'nowrap',
                        background: 'var(--glass-bg)',
                        border: '1px solid var(--glass-border)',
                        boxShadow: 'var(--shadow-sm)',
                        zIndex: 20
                      }}>
                        {feat.label}
                      </div>
                    )}
                  </div>
                ))}
              </div>

            </div>

          </div>
        </div>
      </section>

      {styleInjection}

      {/* 2. Special highlight sections: Why Schools Choose Vidyapeeth */}
      <section className="section" style={{
        backgroundColor: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border-color)',
        borderBottom: '1px solid var(--border-color)',
        transition: 'background-color var(--transition-normal), border-color var(--transition-normal)'
      }}>
        <div className="container">
          <div className="section-title-wrapper">
            <span className="badge">Why Vidyapeeth ERP?</span>
            <h2 className="section-title">Designed for Next-Level Institutional Efficiency</h2>
            <p className="section-subtitle">A state-of-the-art software suite resolving the operational bottlenecks of school leaders.</p>
          </div>

          <div className="grid-3">
            {[
              {
                icon: '🛡️',
                title: 'High-Level Data Security',
                desc: 'AES-256 cloud encryption, automated database backups, and granular role-based user access controls keep school files private.'
              },
              {
                icon: '⚡',
                title: 'WhatsApp & SMS Integrations',
                desc: 'Trigger automatic attendance reports, homework cards, and billing collections reminders direct to parents via WhatsApp API.'
              },
              {
                icon: '🤖',
                title: 'AI-Powered Insights',
                desc: 'Generate executive spreadsheets on fee collections, multi-term results trends, student attrition, and staff utilization rates.'
              },
              {
                icon: '🏢',
                title: 'Multi-Branch Management',
                desc: 'Control centralized academics, fee structures, and payroll settings for multiple school campuses from a single admin panel.'
              },
              {
                icon: '🎒',
                title: 'Unified Digital Campus',
                desc: 'Bring admissions, timetables, biometric registries, hostels, libraries, transports, and accounting under one system.'
              },
              {
                icon: '☁️',
                title: 'Enterprise Cloud Infrastructure',
                desc: 'Hosted on top-tier server clusters ensuring fast load times, automated scaling, and zero on-premise hardware overheads.'
              }
            ].map((feature, idx) => (
              <div key={idx} className="glass-card" style={{
                textAlign: 'left',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem'
              }}>
                <div style={{
                  fontSize: '2.5rem',
                  lineHeight: '1',
                  marginBottom: '0.5rem'
                }}>{feature.icon}</div>
                <h3 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-heading)', fontWeight: 700 }}>{feature.title}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Interactive live dashboard highlight section */}
      <section className="section" style={{
        background: 'radial-gradient(ellipse at top, rgba(59, 130, 246, 0.03), transparent 70%)'
      }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: '0.9fr 1.1fr',
            gap: '4rem',
            alignItems: 'center'
          }} className="dashboard-promo-grid">

            <div style={{ textAlign: 'left' }} className="promo-left">
              <span className="badge">Instant Sandbox Play</span>
              <h2 className="section-title">Interactive Product Sandbox</h2>
              <p className="section-subtitle" style={{ marginBottom: '1.5rem' }}>
                Don't just take our word for it—test drive Vidyapeeth ERP right now. Select a role in our interactive sandbox to see how data synchronizes instantly between Admins, Teachers, Parents, and Students.
              </p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem', fontSize: '0.95rem', fontWeight: 500 }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Check size={18} style={{ color: 'var(--success)' }} /> See role-restricted dashboard widgets</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Check size={18} style={{ color: 'var(--success)' }} /> Test marking daily class attendance</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Check size={18} style={{ color: 'var(--success)' }} /> Simulate GPS bus route trackers</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Check size={18} style={{ color: 'var(--success)' }} /> Mock Term payment invoicing</li>
              </ul>
              <button className="btn btn-primary" onClick={() => handleCTA('demo')}>
                Launch Live Simulator
                <ArrowRight size={18} />
              </button>
            </div>

            <div className="promo-right" style={{ width: '100%' }}>
              <div className="glass-panel animate-float" style={{
                padding: '2.5rem',
                textAlign: 'center',
                background: 'var(--glass-bg)',
                border: '1px solid var(--border-color)',
                boxShadow: 'var(--shadow-lg)'
              }}>
                <span style={{ fontSize: '3rem', display: 'block', marginBottom: '1rem' }}>⚡</span>
                <h4 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.5rem', fontFamily: 'var(--font-heading)' }}>Live Simulator Active</h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                  Click below to head to the demo panel and try our simulated client dashboards.
                </p>
                <button className="btn btn-secondary" onClick={() => handleCTA('demo')}>
                  Open Demo Playroom
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 100+ Smart Features Section */}
      <section id="features-section" className="section" style={{
        backgroundColor: 'var(--bg-primary)',
        borderTop: '1px solid var(--border-color)',
        paddingTop: '5.5rem',
        paddingBottom: '5.5rem',
        transition: 'background-color var(--transition-normal), border-color var(--transition-normal)'
      }}>
        <div className="container">
          <div className="section-title-wrapper" style={{ marginBottom: '3.5rem' }}>
            <span className="badge">Platform Capabilities</span>
            <h2 className="section-title" style={{ fontSize: '2.5rem' }}>
              100+ Smart Features of Our <br />
              <span style={{
                background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>School ERP Software</span>
            </h2>
            <p className="section-subtitle" style={{ maxWidth: '750px', margin: '0 auto' }}>
              Explore the powerful modules that make Vidyapeeth the most complete School ERP Software — purpose-built for CBSE, ICSE, and State Board schools.
            </p>
          </div>

          {/* Features Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1.25rem',
            marginBottom: '3rem'
          }}>
            {erpFeatures.slice(0, showAllFeatures ? erpFeatures.length : 9).map((feature, idx) => {
              const IconComponent = iconMap[feature.iconName] || Grid;
              return (
                <div 
                  key={idx} 
                  className="glass-card" 
                  onClick={() => {
                    window.location.hash = `#modules?id=${feature.moduleId}`;
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  style={{
                    padding: '1.25rem 1.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    borderRadius: '12px',
                    border: '1px solid var(--border-color)',
                    background: 'var(--glass-bg)',
                    boxShadow: 'var(--shadow-sm)',
                    transition: 'all 0.3s ease',
                    textAlign: 'left',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-3px)';
                    e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                    e.currentTarget.style.borderColor = 'var(--primary)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                    e.currentTarget.style.borderColor = 'var(--border-color)';
                  }}
                >
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '42px',
                    height: '42px',
                    borderRadius: '10px',
                    background: 'rgba(var(--secondary-rgb), 0.1)',
                    color: 'var(--primary)',
                    flexShrink: 0
                  }}>
                    <IconComponent size={20} />
                  </div>
                  <strong style={{
                    fontSize: '0.95rem',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    fontFamily: 'var(--font-heading)'
                  }}>
                    {feature.name}
                  </strong>
                </div>
              );
            })}
          </div>

          {/* Toggle Button */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <button 
              className="btn btn-primary"
              onClick={() => setShowAllFeatures(!showAllFeatures)}
              style={{
                padding: '0.75rem 2rem',
                fontSize: '0.95rem',
                boxShadow: '0 4px 10px rgba(59, 130, 246, 0.2)'
              }}
            >
              {showAllFeatures ? 'Show Less Features' : 'View all Features'}
            </button>
          </div>
        </div>
      </section>

      {/* 4. Branded Android & iOS Software Section */}
      <section className="section" style={{
        backgroundColor: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border-color)',
        transition: 'background-color var(--transition-normal), border-color var(--transition-normal)'
      }}>
        <div className="container">
          <div className="section-title-wrapper">
            <span className="badge">Mobile Ecosystem</span>
            <h2 className="section-title">Branded Android & iOS Software</h2>
            <p className="section-subtitle">
              Seamless native experiences for parents, teachers, and students, keeping school communities unified.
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
            {Object.keys(homeAppsData).map((appKey) => (
              <button
                key={appKey}
                onClick={() => setHomeActiveApp(appKey)}
                style={{
                  border: 'none',
                  padding: '0.65rem 1.5rem',
                  borderRadius: '50px',
                  fontSize: '0.9rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'all var(--transition-fast)',
                  backgroundColor: homeActiveApp === appKey ? 'var(--primary)' : 'var(--bg-secondary)',
                  color: homeActiveApp === appKey ? 'white' : 'var(--text-secondary)',
                  border: `1px solid ${homeActiveApp === appKey ? 'var(--primary)' : 'var(--border-color)'}`
                }}
              >
                {homeAppsData[appKey].name}
              </button>
            ))}
          </div>

          {/* Grid layout */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1.1fr 0.9fr',
            gap: '4rem'
          }} className="mobile-app-grid">
            {/* Left Column info */}
            <div style={{ textAlign: 'left', paddingTop: '1.5rem' }} className="mobile-app-left">
              <span className="badge" style={{ backgroundColor: 'rgba(var(--secondary-rgb), 0.08)', color: 'var(--primary)', border: 'none' }}>
                {homeAppsData[homeActiveApp].badge}
              </span>
              <h2 style={{ fontSize: '2rem', fontWeight: 800, marginTop: '0.5rem', marginBottom: '0.5rem', fontFamily: 'var(--font-heading)' }}>
                {homeAppsData[homeActiveApp].name}
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', marginBottom: '2.5rem' }}>
                {homeAppsData[homeActiveApp].tagline}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {homeAppsData[homeActiveApp].features.map((feat, idx) => (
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

            {/* Right Column Mobile Mockup */}
            <div className="mobile-app-right">
              <MobileMockup platform="ios">
                {homeAppsData[homeActiveApp].screen}
              </MobileMockup>
            </div>
          </div>
        </div>
      </section>

      {/* 5. End-to-End Solutions Banner Section */}
      <section className="section" style={{
        paddingTop: '4rem',
        paddingBottom: '8rem',
        backgroundColor: 'var(--bg-primary)',
        position: 'relative',
        zIndex: 5
      }}>
        <div className="container">
          {/* Main Dark Banner */}
          <div className="solutions-banner" style={{
            background: 'linear-gradient(135deg, #0b0f19 0%, #172554 100%)',
            borderRadius: '24px',
            padding: '4rem 4rem 10rem 4rem',
            position: 'relative',
            boxShadow: 'var(--shadow-lg)',
            overflow: 'visible'
          }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1.2fr 0.8fr',
              gap: '3rem',
              alignItems: 'center',
              textAlign: 'left'
            }} className="solutions-header-grid">
              <div>
                <span style={{
                  textTransform: 'uppercase',
                  color: 'var(--accent)',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  letterSpacing: '0.1em',
                  display: 'inline-block',
                  marginBottom: '1rem'
                }}>
                  Easy to Use School App
                </span>
                <h2 style={{
                  fontSize: '2.5rem',
                  fontWeight: 800,
                  color: 'white',
                  lineHeight: '1.25',
                  fontFamily: 'var(--font-heading)'
                }}>
                  We Offer End-To-End Solutions For Every Phase Of School Management.
                </h2>
              </div>
              <div>
                <p style={{
                  color: 'rgba(255, 255, 255, 0.8)',
                  fontSize: '1rem',
                  lineHeight: '1.6',
                  marginBottom: '2rem'
                }}>
                  Experience a fully customized School mobile App ideal for managing school activities on the go. Comprehensive, Easy To Use School App Helps You To Move Faster, Save Money, Integrate On-Premises Data for better visibility.
                </p>
                <button className="btn" onClick={() => handleCTA('mobile-app')} style={{
                  background: 'white',
                  color: '#0f172a',
                  borderRadius: '50px',
                  padding: '0.75rem 2rem',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  border: 'none',
                  boxShadow: '0 4px 14px rgba(0,0,0,0.15)',
                  cursor: 'pointer'
                }}>
                  Explore more
                </button>
              </div>
            </div>
          </div>

          {/* 4 Overlapping Cards */}
          <div className="solutions-cards-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '1.5rem',
            marginTop: '-6rem',
            padding: '0 2rem',
            position: 'relative',
            zIndex: 10
          }}>
            {[
              {
                icon: <Users size={24} />,
                title: 'User Friendly',
                desc: 'Anyone can download and start using Vidyapeeth app within a short span of time without any prior experience.'
              },
              {
                icon: <Laptop size={24} />,
                title: 'Web Application',
                desc: 'We build a custom school mobile app as per your brand guidelines at a fraction of cost.'
              },
              {
                icon: <Server size={24} />,
                title: 'Seamless integration',
                desc: 'Vidyapeeth app offers seamless integration with any of the third party tools.'
              },
              {
                icon: <Sparkles size={24} />,
                title: 'Intuitive',
                desc: 'Vidyapeeth is a highly intuitive application, suitable for any kind of educational institution.'
              }
            ].map((card, idx) => (
              <div key={idx} className="solutions-card" style={{
                borderRadius: '16px',
                padding: '2.5rem 1.5rem 2rem 1.5rem',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                boxShadow: 'var(--shadow-lg)',
                backgroundColor: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease'
              }}>
                <div style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(59, 130, 246, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--primary)',
                  marginBottom: '1.5rem'
                }}>
                  {card.icon}
                </div>
                <h3 style={{
                  fontSize: '1.2rem',
                  fontWeight: 700,
                  fontFamily: 'var(--font-heading)',
                  marginBottom: '0.75rem',
                  color: 'var(--text-primary)'
                }}>
                  {card.title}
                </h3>
                <p style={{
                  fontSize: '0.85rem',
                  color: 'var(--text-secondary)',
                  lineHeight: '1.5'
                }}>
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}

const erpFeatures = [
  { name: 'Admission Management', iconName: 'UserPlus', moduleId: 'admission' },
  { name: 'Certificate Creator', iconName: 'Award', moduleId: 'academics' },
  { name: 'Attendance Manager', iconName: 'UserCheck', moduleId: 'attendance' },
  { name: 'Homework Manager', iconName: 'PenTool', moduleId: 'academics' },
  { name: 'Live Classes', iconName: 'Video', moduleId: 'lms' },
  { name: 'Smart Gatepass', iconName: 'Shield', moduleId: 'front-office' },
  { name: 'Institute Setup', iconName: 'Settings', moduleId: 'hr-payroll' },
  { name: 'Teacher Manager', iconName: 'Users', moduleId: 'teacher-mgt' },
  { name: 'Academic Portal', iconName: 'BookOpen', moduleId: 'student-info' },
  { name: 'Admission Manager', iconName: 'UserPlus', moduleId: 'admission' },
  { name: 'Student Manager', iconName: 'Users', moduleId: 'student-info' },
  { name: 'Driver Manager', iconName: 'Truck', moduleId: 'transport' },
  { name: 'Online Admissions', iconName: 'Globe', moduleId: 'admission' },
  { name: 'Enquiry Panel', iconName: 'HelpCircle', moduleId: 'admission' },
  { name: 'Daily Homework', iconName: 'Clipboard', moduleId: 'academics' },
  { name: 'Smart Visitor Pass', iconName: 'Key', moduleId: 'front-office' },
  { name: 'Online Fee Collection', iconName: 'CreditCard', moduleId: 'fees' },
  { name: 'Online Test Manager', iconName: 'FileText', moduleId: 'exams' },
  { name: 'Fee Management', iconName: 'DollarSign', moduleId: 'fees' },
  { name: 'E-Learning Content', iconName: 'BookOpen', moduleId: 'lms' },
  { name: 'Lesson Planner', iconName: 'Calendar', moduleId: 'academics' },
  { name: 'Examination Panel', iconName: 'FileText', moduleId: 'exams' },
  { name: 'Online Library', iconName: 'BookOpen', moduleId: 'library' },
  { name: 'Junior Worksheet', iconName: 'PenTool', moduleId: 'academics' },
  { name: 'School Study Material', iconName: 'FolderOpen', moduleId: 'academics' },
  { name: 'Library with Barcode', iconName: 'Grid', moduleId: 'library' },
  { name: 'Syllabus Manager', iconName: 'Layers', moduleId: 'academics' },
  { name: 'Daily Thoughts', iconName: 'MessageSquare', moduleId: 'communication' },
  { name: 'Gallery Manager', iconName: 'Image', moduleId: 'events' },
  { name: 'Birthday Manager', iconName: 'Gift', moduleId: 'events' },
  { name: 'Event Manager', iconName: 'Megaphone', moduleId: 'events' },
  { name: 'News Board', iconName: 'Bell', moduleId: 'events' },
  { name: 'PTM Reminder', iconName: 'Clock', moduleId: 'communication' },
  { name: 'Holiday Homework', iconName: 'PenTool', moduleId: 'academics' },
  { name: 'School Calendar', iconName: 'Calendar', moduleId: 'events' },
  { name: 'Birthday Card Creator', iconName: 'Image', moduleId: 'events' },
  { name: 'Report Card Creator', iconName: 'FileSpreadsheet', moduleId: 'exams' },
  { name: 'Festival Banner Creator', iconName: 'Image', moduleId: 'events' },
  { name: 'School ID Card Creator', iconName: 'User', moduleId: 'student-info' },
  { name: 'Fee Reminder Slip Creator', iconName: 'Send', moduleId: 'fees' },
  { name: 'Module Creator', iconName: 'Grid', moduleId: 'hr-payroll' },
  { name: 'Admit Card Creator', iconName: 'FileText', moduleId: 'exams' },
  { name: 'Urgent Notification', iconName: 'Bell', moduleId: 'communication' },
  { name: 'Complaint System', iconName: 'AlertTriangle', moduleId: 'front-office' },
  { name: 'Poll Manager', iconName: 'BarChart2', moduleId: 'communication' },
  { name: 'Voice Message', iconName: 'Mic', moduleId: 'communication' },
  { name: 'Publish Story', iconName: 'Share2', moduleId: 'events' },
  { name: 'Slider Banners', iconName: 'Image', moduleId: 'events' },
  { name: 'Pop-Up Manager', iconName: 'Inbox', moduleId: 'events' },
  { name: 'Information News Ticker', iconName: 'Megaphone', moduleId: 'events' },
  { name: 'Timetable Manager', iconName: 'Clock', moduleId: 'timetable' },
  { name: 'Device-Less Van Tracking', iconName: 'MapPin', moduleId: 'transport' },
  { name: 'Student Analyser', iconName: 'Activity', moduleId: 'mis-reports' },
  { name: 'Transport Manager', iconName: 'Truck', moduleId: 'transport' },
  { name: 'Inventory Manager', iconName: 'Archive', moduleId: 'inventory' },
  { name: 'Resume Manager', iconName: 'FileText', moduleId: 'hr-payroll' },
  { name: 'Class Test Result', iconName: 'Award', moduleId: 'exams' },
  { name: 'Web Login/ QR Login', iconName: 'Smartphone', moduleId: 'student-info' },
  { name: 'Multi Admin Controller', iconName: 'Sliders', moduleId: 'hr-payroll' },
  { name: 'Activity Log Records', iconName: 'Database', moduleId: 'hr-payroll' },
  { name: 'Data Import & Export', iconName: 'Download', moduleId: 'hr-payroll' },
  { name: 'Dashboard Analytic', iconName: 'PieChart', moduleId: 'mis-reports' },
  { name: 'Multi School Login', iconName: 'Grid', moduleId: 'mis-reports' },
  { name: 'Multiple Dashboards', iconName: 'Grid', moduleId: 'mis-reports' },
  { name: 'App Activity Checker', iconName: 'Activity', moduleId: 'mis-reports' },
  { name: 'Single Click Reporting', iconName: 'Printer', moduleId: 'mis-reports' },
  { name: 'Postal Manager', iconName: 'Mail', moduleId: 'front-office' },
  { name: 'Class ON Dictionary', iconName: 'BookOpen', moduleId: 'academics' },
  { name: 'SMS Manager', iconName: 'Send', moduleId: 'communication' },
  { name: 'Datesheet Manager', iconName: 'Calendar', moduleId: 'exams' },
  { name: 'Website Manager', iconName: 'Globe', moduleId: 'events' },
  { name: 'Festival Greeting', iconName: 'Heart', moduleId: 'events' },
  { name: 'Account Manager', iconName: 'DollarSign', moduleId: 'finance-acct' },
  { name: 'WhatsApp Sender', iconName: 'MessageSquare', moduleId: 'communication' },
  { name: 'Web Activities', iconName: 'Laptop', moduleId: 'mis-reports' },
  { name: 'One Click Settings', iconName: 'Settings', moduleId: 'hr-payroll' },
  { name: 'Vehicle Management', iconName: 'Truck', moduleId: 'transport' },
  { name: 'Ticket System', iconName: 'Sliders', moduleId: 'front-office' },
  { name: 'App & Web Controller', iconName: 'Laptop', moduleId: 'hr-payroll' },
  { name: 'Admission Creatives', iconName: 'Image', moduleId: 'admission' },
  { name: 'Multiple Customization', iconName: 'Sliders', moduleId: 'hr-payroll' },
  { name: 'Gatekeeper Portal', iconName: 'Shield', moduleId: 'front-office' }
];

const styleInjection = (
  <style>{`
    @keyframes orbit-spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    @keyframes orbit-counter-spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(-360deg); }
    }
     @media (min-width: 993px) {
      .hero-grid {
        align-items: center !important;
      }
      .hero-right {
        margin-top: 0 !important;
      }
    }
    .solutions-card {
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }
    .solutions-card:hover {
      transform: translateY(-5px) !important;
      box-shadow: var(--shadow-lg) !important;
      border-color: var(--primary) !important;
    }
    @media (max-width: 992px) {
      .hero-grid {
        grid-template-columns: 1fr !important;
        gap: 3rem !important;
        text-align: center !important;
      }
      .hero-left {
        text-align: center !important;
      }
      .hero-left p {
        margin-left: auto !important;
        margin-right: auto !important;
      }
      .hero-left div {
        justify-content: center !important;
      }
      .hero-left .trust-badges {
        justify-content: center !important;
      }
      .dashboard-promo-grid {
        grid-template-columns: 1fr !important;
        gap: 3rem !important;
      }
      .promo-left {
        text-align: center !important;
      }
      .promo-left ul {
        align-items: center !important;
        display: flex !important;
        flex-direction: column !important;
      }
      .solutions-header-grid {
        grid-template-columns: 1fr !important;
        text-align: center !important;
        gap: 1.5rem !important;
      }
      .solutions-banner {
        padding: 3rem 2rem 6rem 2rem !important;
      }
      .solutions-cards-grid {
        grid-template-columns: repeat(2, 1fr) !important;
        margin-top: -4rem !important;
        padding: 0 !important;
      }
    }
    @media (max-width: 576px) {
      .solutions-cards-grid {
        grid-template-columns: 1fr !important;
        margin-top: -3rem !important;
      }
      .solutions-banner {
        padding: 2.5rem 1.5rem 4rem 1.5rem !important;
      }
    }
    @media (max-width: 480px) {
      .hero-right {
        transform: scale(0.8);
        height: 380px !important;
      }
    }
  `}</style>
);
