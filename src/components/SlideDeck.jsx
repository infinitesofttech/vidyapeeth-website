import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, ChevronLeft, ChevronRight, Maximize2, Minimize2, List, Shield, HelpCircle, Users, Activity, Layers, Terminal, BookOpen, AlertTriangle } from 'lucide-react';

export default function SlideDeck() {
  const [currentSlide, setCurrentSlide] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const deckRef = useRef(null);

  const totalSlides = 20;

  const slidesData = [
    {
      num: 1,
      title: 'Vidyapeeth School ERP',
      subtitle: 'Digitizing Education, Simplifying School Management',
      badge: 'Executive Briefing',
      content: (
        <div style={{ textAlign: 'center', padding: '2rem 0' }}>
          <img 
            src="/favicon.png" 
            alt="Vidyapeeth" 
            style={{
              height: '90px',
              width: '90px',
              display: 'block',
              margin: '0 auto 1.5rem auto',
              objectFit: 'contain'
            }} 
          />
          <h2 style={{ fontSize: '3rem', fontWeight: 900, marginBottom: '1rem', background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Vidyapeeth ERP
          </h2>
          <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 2.5rem auto' }}>
            The Premium Enterprise-Grade SaaS platform for Modern Educational Institutions, Colleges, and Universities.
          </p>
          <div style={{ display: 'inline-flex', gap: '2rem', padding: '1rem 2rem', background: 'var(--bg-tertiary)', borderRadius: '50px', border: '1px solid var(--border-color)', fontSize: '0.9rem', fontWeight: 600 }}>
            <span>🔒 AES-256 Encrypted</span>
            <span>⚡ 99.9% Uptime</span>
            <span>📱 iOS & Android Apps</span>
          </div>
        </div>
      )
    },
    {
      num: 2,
      title: 'Problems Faced By Schools',
      subtitle: 'Understanding the friction in traditional school administrative setups',
      badge: 'Market Reality',
      content: (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', padding: '1rem 0' }}>
          {[
            { title: 'Fragmented Systems', desc: 'Separate, isolated software packages for fees, grades, and timetables lead to duplicate entries and syncing errors.' },
            { title: 'Communication Breakdown', desc: 'Reliance on paper circulars or messy chat groups results in parents missing notices and tracking buses blindly.' },
            { title: 'Manual Workloads', desc: 'Teachers waste hours on manual attendance records and calculating grades instead of focusing on actual pedagogy.' },
            { title: 'Revenue Leakage', desc: 'Delayed fee notifications, lack of online options, and manual reconciliations cause significant collection delays.' }
          ].map((p, idx) => (
            <div key={idx} style={{ padding: '1.5rem', background: 'var(--bg-tertiary)', borderRadius: '12px', borderLeft: '4px solid var(--danger)' }}>
              <h4 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem', fontSize: '1.1rem' }}>⚠️ {p.title}</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{p.desc}</p>
            </div>
          ))}
        </div>
      )
    },
    {
      num: 3,
      title: 'Why Digital Transformation?',
      subtitle: 'The shifting paradigm of modern educational efficiency',
      badge: 'The Paradigm Shift',
      content: (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'center' }}>
          <div>
            <p style={{ fontSize: '1.1rem', marginBottom: '1.5rem', fontWeight: 500 }}>
              Adopting a digital-first ecosystem is no longer optional—it is a competitive necessity.
            </p>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', listStyle: 'none' }}>
              {[
                '🧠 AI-Driven administrative forecasting & insight reports',
                '⏳ 80% Reduction in billing and accounting manual hours',
                '💬 Instant push alerts to parents with WhatsApp integration',
                '📈 Unified database for multi-branch/school administration'
              ].map((item, idx) => (
                <li key={idx} style={{ fontSize: '0.9rem', fontWeight: 600 }}>{item}</li>
              ))}
            </ul>
          </div>
          <div style={{ padding: '2rem', background: 'rgba(59, 130, 246, 0.05)', border: '1px dashed var(--secondary)', borderRadius: '16px', textAlign: 'center' }}>
            <span style={{ fontSize: '3rem', display: 'block', marginBottom: '1rem' }}>📈</span>
            <h4 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--primary)' }}>75%</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Improvement in parent satisfaction scores within the first year of integration.</p>
          </div>
        </div>
      )
    },
    {
      num: 4,
      title: 'About Vidyapeeth ERP',
      subtitle: 'Next-generation SaaS designed by educational technology experts',
      badge: 'Core Identity',
      content: (
        <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: '2.5rem', alignItems: 'center' }}>
          <div>
            <p style={{ fontSize: '1.05rem', marginBottom: '1rem' }}>
              <strong>Vidyapeeth School ERP</strong> is an all-in-one cloud platform tailored for school administrators, educators, parents, and students.
            </p>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
              Built on a secure cloud cluster, Vidyapeeth brings military-grade encryption, real-time sync, and automated workflows to daily school operations.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div style={{ padding: '0.75rem', background: 'var(--bg-tertiary)', borderRadius: '8px' }}>
                <strong style={{ display: 'block', color: 'var(--primary)' }}>99.9% Uptime SLA</strong>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Multi-zone AWS hosting</span>
              </div>
              <div style={{ padding: '0.75rem', background: 'var(--bg-tertiary)', borderRadius: '8px' }}>
                <strong style={{ display: 'block', color: 'var(--primary)' }}>Multi-School</strong>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Single login switcher</span>
              </div>
            </div>
          </div>
          <div style={{ padding: '2rem', background: 'var(--bg-tertiary)', borderRadius: '16px', textAlign: 'center', border: '1px solid var(--border-color)' }}>
            <span style={{ fontSize: '1rem', display: 'block', color: 'var(--accent)', fontWeight: 800, textTransform: 'uppercase', marginBottom: '0.5rem' }}>Our Mission</span>
            <p style={{ fontSize: '1rem', fontStyle: 'italic', fontWeight: 600 }}>"Digitizing classrooms and automating campus workflows to empower educational leaders."</p>
          </div>
        </div>
      )
    },
    {
      num: 5,
      title: 'The Complete Ecosystem',
      subtitle: 'Unifying administration, academics, and communication channels',
      badge: 'System Architecture',
      content: (
        <div style={{ textAlign: 'center' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(5, 1fr)',
            gap: '1rem',
            margin: '1.5rem 0'
          }}>
            {[
              { title: 'Admins', icon: '💻', desc: 'Global Control & Ledger' },
              { title: 'Teachers', icon: '🧑‍🏫', desc: 'Grading & Homework' },
              { title: 'Students', icon: '🎒', desc: 'Syllabus & Exams' },
              { title: 'Parents', icon: '👪', desc: 'Fees & Tracking' },
              { title: 'System API', icon: '⚙️', desc: 'WhatsApp & SMS Gates' }
            ].map((node, idx) => (
              <div key={idx} style={{ padding: '1rem', background: 'var(--bg-tertiary)', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
                <span style={{ fontSize: '2rem', display: 'block', marginBottom: '0.5rem' }}>{node.icon}</span>
                <strong style={{ fontSize: '0.85rem', display: 'block', color: 'var(--text-primary)' }}>{node.title}</strong>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{node.desc}</span>
              </div>
            ))}
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', maxWidth: '650px', margin: '0 auto' }}>
            Data flows seamlessly between all channels instantly, ensuring a paperless, automated digital campus experience.
          </p>
        </div>
      )
    },
    {
      num: 6,
      title: 'Admin Dashboard',
      subtitle: 'Central operations console with executive business metrics',
      badge: 'Core Modules',
      content: (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'center' }}>
          <div>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '1rem' }}>Command & Control Hub</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', listStyle: 'none' }}>
              {[
                '📊 Live charts for student strength and attendance rates',
                '💼 Financial ledgers showing real-time ledger metrics',
                '👥 Multi-role management for administrative staff members',
                '🔑 Single Sign-On (SSO) for multi-branch campuses'
              ].map((item, idx) => (
                <li key={idx} style={{ fontSize: '0.9rem' }}>{item}</li>
              ))}
            </ul>
          </div>
          <div style={{ padding: '1.5rem', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '12px' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>MOCK PREVIEW</span>
            <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem', margin: '0.5rem 0', display: 'flex', justifyContent: 'space-between' }}>
              <strong>Total Collection: ₹42.8 Lakh</strong>
              <span style={{ color: 'var(--success)' }}>98.2%</span>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
              <div style={{ flex: 1, height: '8px', background: 'var(--primary)', borderRadius: '4px' }} />
              <div style={{ width: '40px', height: '8px', background: 'var(--border-color)', borderRadius: '4px' }} />
            </div>
          </div>
        </div>
      )
    },
    {
      num: 7,
      title: 'Teacher Dashboard',
      subtitle: 'Reducing administrative load so teachers can focus on teaching',
      badge: 'Core Modules',
      content: (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'center' }}>
          <div style={{ padding: '1.5rem', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '12px', fontSize: '0.85rem' }}>
            <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>Grade 10 Class Timetable</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.75rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.35rem', background: 'var(--bg-tertiary)', borderRadius: '4px' }}>
                <span>09:00 AM - Algebra</span>
                <strong>Active</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.35rem' }}>
                <span>10:00 AM - Physics Lab</span>
                <span style={{ color: 'var(--text-muted)' }}>Up next</span>
              </div>
            </div>
          </div>
          <div>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '1rem' }}>Simplified Classroom Management</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', listStyle: 'none' }}>
              {[
                '✓ 3-click attendance capture via QR, Biometric, or list',
                '📝 Fast exam marks logging with automatic GPA generators',
                '🗓️ Homework & Lesson Plan assignment broadcast tool',
                '📬 Leave application submission directly to admins'
              ].map((item, idx) => (
                <li key={idx} style={{ fontSize: '0.9rem' }}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      )
    },
    {
      num: 8,
      title: 'Student & Parent App',
      subtitle: 'Instant updates to keep families informed and engaged',
      badge: 'Mobile Apps',
      content: (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
          {[
            { role: 'For Students', list: ['📅 Digital Timetable & Exam Schedule', '✍️ Homework checklists & download briefs', '📓 Instant Progress report view'] },
            { role: 'For Parents', list: ['💳 Unified Payment Hub for tuition fee', '🚌 Real-time School Bus GPS locator', '💬 Instant notices & academic cards'] }
          ].map((item, idx) => (
            <div key={idx} style={{ padding: '1.5rem', background: 'var(--bg-tertiary)', borderRadius: '12px' }}>
              <h4 style={{ color: 'var(--primary)', marginBottom: '1rem', fontSize: '1.1rem' }}>{item.role}</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem' }}>
                {item.list.map((l, i) => <li key={i}>● {l}</li>)}
              </ul>
            </div>
          ))}
        </div>
      )
    },
    {
      num: 9,
      title: 'Admission Management',
      subtitle: 'Streamlining the inquiry-to-enrollment workflow',
      badge: 'Core Modules',
      content: (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
          <div>
            <p style={{ fontSize: '0.95rem', marginBottom: '1.5rem' }}>
              Say goodbye to messy spreadsheets and long physical lines. Build a paperless digital workflow.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem' }}>
              <div>🟢 <strong>Online Inquiries</strong>: Web form syncs details directly to CRM.</div>
              <div>🔵 <strong>Document Vault</strong>: Parents upload birth certificates & records safely.</div>
              <div>🟡 <strong>Approval Flows</strong>: Automated status alert emails to reviewers.</div>
            </div>
          </div>
          <div style={{ padding: '1.5rem', background: 'var(--bg-tertiary)', borderRadius: '12px', textAlign: 'center' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.5rem' }}>APPLICATION STAGES</span>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ padding: '0.35rem 0.6rem', background: 'var(--primary)', color: 'white', borderRadius: '4px', fontSize: '0.75rem' }}>Inquiry</span>
              <span>➔</span>
              <span style={{ padding: '0.35rem 0.6rem', background: 'var(--accent)', color: 'black', borderRadius: '4px', fontSize: '0.75rem' }}>Verify</span>
              <span>➔</span>
              <span style={{ padding: '0.35rem 0.6rem', background: 'var(--success)', color: 'white', borderRadius: '4px', fontSize: '0.75rem' }}>Enrolled</span>
            </div>
          </div>
        </div>
      )
    },
    {
      num: 10,
      title: 'Attendance Management',
      subtitle: 'Eliminate manual registers with smart biometric and RFID systems',
      badge: 'Academics',
      content: (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '2rem', alignItems: 'center' }}>
          <div>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', listStyle: 'none' }}>
              {[
                '📶 RFID Smart Gate syncs attendance on student entry',
                '🧬 Biometric logs for staff and high school levels',
                '📱 Teacher App class roll marker with list toggle',
                '🔔 Automatic absent SMS/WhatsApp alert to parents'
              ].map((item, idx) => (
                <li key={idx} style={{ fontSize: '0.9rem' }}>{item}</li>
              ))}
            </ul>
          </div>
          <div style={{ padding: '1.5rem', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '12px' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>MOCK NOTIFICATION</span>
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem', alignItems: 'flex-start' }}>
              <span style={{ fontSize: '1.25rem' }}>💬</span>
              <div>
                <strong>WhatsApp Message Sent</strong>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                  "Dear Parent, Rohan is absent from school today (15-Jun). Please log in to request leaves."
                </p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      num: 11,
      title: 'Fees Management',
      subtitle: 'Ensuring zero revenue leakage and frictionless collections',
      badge: 'Finance & Accounting',
      content: (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
          <div>
            <p style={{ fontSize: '0.95rem', marginBottom: '1.25rem' }}>
              Provide multi-channel online fee options with scheduled automatic payment reminders to reduce overdue fees.
            </p>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem', listStyle: 'none' }}>
              <li>💳 <strong>Integrated Gateways</strong>: Netbanking, UPI, and Card networks.</li>
              <li>⏰ <strong>Reminders</strong>: Automated push, SMS, and email reminders.</li>
              <li>🧾 <strong>Tax Ledger</strong>: Automated GST and discount concession records.</li>
            </ul>
          </div>
          <div style={{ padding: '1.5rem', background: 'var(--bg-tertiary)', borderRadius: '12px' }}>
            <h5 style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>Collected vs Pending</h5>
            <div style={{ display: 'flex', height: '20px', borderRadius: '10px', overflow: 'hidden' }}>
              <div style={{ width: '85%', background: 'var(--success)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '10px', fontWeight: 'bold' }}>85% Collected</div>
              <div style={{ width: '15%', background: 'var(--danger)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '10px', fontWeight: 'bold' }}>15%</div>
            </div>
          </div>
        </div>
      )
    },
    {
      num: 12,
      title: 'Exam & Result Management',
      subtitle: 'Dynamic report cards conforming to major board guidelines',
      badge: 'Academics',
      content: (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'center' }}>
          <div>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', listStyle: 'none' }}>
              {[
                '📝 CBSE, ICSE, and State Board grading structures preset',
                '📊 Term-wise exam setup, weightage rules, and exam schedulers',
                '🎖️ GPA, class ranks, and subject percentage tables',
                '📄 Instant export of high-fidelity PDF report cards'
              ].map((item, idx) => (
                <li key={idx} style={{ fontSize: '0.9rem' }}>{item}</li>
              ))}
            </ul>
          </div>
          <div style={{ padding: '1.5rem', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '12px', fontSize: '0.8rem' }}>
            <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem', fontWeight: 'bold' }}>Report Card Preview</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.35rem 0' }}>
              <span>Mathematics:</span>
              <strong>A1 (95%)</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.35rem 0' }}>
              <span>Science:</span>
              <strong>A2 (89%)</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.35rem 0' }}>
              <span>Attendance:</span>
              <strong>96.4%</strong>
            </div>
          </div>
        </div>
      )
    },
    {
      num: 13,
      title: 'Transport & GPS Monitoring',
      subtitle: 'Securing student transits with live vehicle trackers',
      badge: 'Operations',
      content: (
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '2rem', alignItems: 'center' }}>
          <div>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', listStyle: 'none' }}>
              {[
                '🛰️ Built-in GPS route mapping & vehicle speed alerts',
                '🚏 Custom bus stop allocations and boarding logs',
                '🛡️ Driver logs with license updates and emergency buttons',
                '📲 Parent App live map showing real-time ETA tags'
              ].map((item, idx) => (
                <li key={idx} style={{ fontSize: '0.9rem' }}>{item}</li>
              ))}
            </ul>
          </div>
          <div style={{ padding: '1.5rem', background: 'var(--bg-tertiary)', borderRadius: '12px', textAlign: 'center' }}>
            <span style={{ fontSize: '2.5rem', display: 'block', marginBottom: '0.5rem' }}>🗺️</span>
            <strong>Bus Route 14 Active</strong>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>ETA to school: 8 Mins</p>
          </div>
        </div>
      )
    },
    {
      num: 14,
      title: 'Library & Inventory',
      subtitle: 'Manage digital catalogs and stock allocation seamlessly',
      badge: 'Operations',
      content: (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
          <div style={{ padding: '1.25rem', background: 'var(--bg-tertiary)', borderRadius: '12px' }}>
            <h5 style={{ fontWeight: 'bold', color: 'var(--primary)', marginBottom: '0.5rem' }}>📚 Library Management</h5>
            <ul style={{ fontSize: '0.8rem', listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <li>● Barcode reader book issue/returns</li>
              <li>● Automated late return fine alerts</li>
              <li>● Catalog searching for students</li>
            </ul>
          </div>
          <div style={{ padding: '1.25rem', background: 'var(--bg-tertiary)', borderRadius: '12px' }}>
            <h5 style={{ fontWeight: 'bold', color: 'var(--primary)', marginBottom: '0.5rem' }}>📦 Inventory Control</h5>
            <ul style={{ fontSize: '0.8rem', listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <li>● Stock monitoring for uniforms & books</li>
              <li>● Multi-vendor purchase order pipelines</li>
              <li>● Internal asset asset allocations</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      num: 15,
      title: 'HR & Payroll Management',
      subtitle: 'Automating salary processing and teacher performance indices',
      badge: 'Finance & HR',
      content: (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '2rem', alignItems: 'center' }}>
          <div>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', listStyle: 'none' }}>
              {[
                '📇 Structured employee dossiers and digital contract vaults',
                '💵 One-click salary calculations using biometric inputs',
                '📊 Dynamic tax slabs, provident funds, and bonuses calculation',
                '📈 Teacher evaluations, class GPA ratings, and leave counts'
              ].map((item, idx) => (
                <li key={idx} style={{ fontSize: '0.9rem' }}>{item}</li>
              ))}
            </ul>
          </div>
          <div style={{ padding: '1.5rem', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '12px', fontSize: '0.8rem' }}>
            <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem', fontWeight: 'bold' }}>Salary Slip - Mrs. Sharma</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.35rem', margin: '0.5rem 0' }}>
              <span>Basic Pay:</span> <strong>₹45,000</strong>
              <span>Conveyance:</span> <strong>₹3,500</strong>
              <span>TDS Deducted:</span> <strong style={{ color: 'var(--danger)' }}>-₹1,200</strong>
            </div>
            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '0.5rem', display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
              <span>Net Paid:</span>
              <span style={{ color: 'var(--success)' }}>₹47,300</span>
            </div>
          </div>
        </div>
      )
    },
    {
      num: 16,
      title: 'Unified Communication Platform',
      subtitle: 'Bring staff, students, and parents under a single message stream',
      badge: 'Communication',
      content: (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'center' }}>
          <div>
            <p style={{ fontSize: '0.95rem', marginBottom: '1.25rem' }}>
              Vidyapeeth combines three major notification channels for instant, reliable communication.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.85rem' }}>
              <div>🟢 <strong>WhatsApp Messaging</strong>: High open-rates for warnings/fees.</div>
              <div>🔵 <strong>Push Notifications</strong>: In-app popups for daily schedules.</div>
              <div>⚪ <strong>Email Dispatch</strong>: Monthly newsletters & audit receipts.</div>
            </div>
          </div>
          <div style={{ padding: '1.5rem', background: 'var(--bg-tertiary)', borderRadius: '12px', textAlign: 'center' }}>
            <span style={{ fontSize: '3rem', display: 'block', marginBottom: '0.5rem' }}>💬</span>
            <strong>3.2 Million</strong>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Messages successfully sent last month.</p>
          </div>
        </div>
      )
    },
    {
      num: 17,
      title: 'Premium Mobile Apps',
      subtitle: 'Native apps optimized for iOS and Android environments',
      badge: 'Mobile Apps',
      content: (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'center' }}>
          <div>
            <p style={{ fontSize: '0.95rem', marginBottom: '1rem' }}>
              Fully branded mobile apps on the Google Play Store and Apple App Store.
            </p>
            <ul style={{ fontSize: '0.85rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', listStyle: 'none' }}>
              <li>📱 <strong>Parent App</strong>: Child academic analytics & ledger tools.</li>
              <li>🧑‍🏫 <strong>Teacher App</strong>: Fast attendance & grade sheet capture.</li>
              <li>🛡️ <strong>Student App</strong>: Homework checklists & progress trackers.</li>
            </ul>
          </div>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <div style={{ padding: '1rem', background: 'var(--bg-tertiary)', borderRadius: '12px', textAlign: 'center', width: '100px' }}>
              <span style={{ fontSize: '1.5rem' }}>🤖</span>
              <span style={{ fontSize: '0.7rem', display: 'block', fontWeight: 'bold', marginTop: '0.25rem' }}>Play Store</span>
            </div>
            <div style={{ padding: '1rem', background: 'var(--bg-tertiary)', borderRadius: '12px', textAlign: 'center', width: '100px' }}>
              <span style={{ fontSize: '1.5rem' }}>🍏</span>
              <span style={{ fontSize: '0.7rem', display: 'block', fontWeight: 'bold', marginTop: '0.25rem' }}>App Store</span>
            </div>
          </div>
        </div>
      )
    },
    {
      num: 18,
      title: 'Benefits For Schools',
      subtitle: 'How Vidyapeeth optimizes efficiency and satisfies stakeholders',
      badge: 'Value Proposition',
      content: (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', padding: '1rem 0' }}>
          {[
            { for: 'For Trustees', title: 'High ROI', desc: 'Plug leakages, streamline accounts, and lower paper overhead expenses.' },
            { for: 'For Principals', title: 'Clarity', desc: 'Central management of multi-branch academics and quick teacher evaluation metrics.' },
            { for: 'For Teachers', title: 'Less Admin', desc: 'Save up to 10 hours a week on grading and registry tasks.' }
          ].map((b, idx) => (
            <div key={idx} style={{ padding: '1rem', background: 'var(--bg-tertiary)', borderRadius: '8px', borderTop: '3px solid var(--primary)' }}>
              <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: 'var(--primary)', fontWeight: 'bold' }}>{b.for}</span>
              <h5 style={{ fontSize: '0.95rem', fontWeight: 700, margin: '0.25rem 0' }}>{b.title}</h5>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{b.desc}</p>
            </div>
          ))}
        </div>
      )
    },
    {
      num: 19,
      title: 'Implementation Process',
      subtitle: 'A systematic 4-step onboarding plan for zero downtime transitions',
      badge: 'Roadmap',
      content: (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', margin: '2rem 0' }}>
          {[
            { step: '01', title: 'Consultation', desc: 'Map your branches, schedules, and custom fee setups.' },
            { step: '02', title: 'Data Migration', desc: 'We migrate your student files securely with zero loss.' },
            { step: '03', title: 'Staff Training', desc: 'Interactive remote & offline training sessions for teachers.' },
            { step: '04', title: 'Go Live', desc: 'Unlock access keys for parents and students.' }
          ].map((s, idx) => (
            <div key={idx} style={{ padding: '1rem', background: 'var(--bg-tertiary)', borderRadius: '8px', position: 'relative' }}>
              <span style={{ fontSize: '1.75rem', fontWeight: 900, color: 'var(--primary)', opacity: 0.2, position: 'absolute', right: '10px', top: '10px' }}>{s.step}</span>
              <strong style={{ fontSize: '0.85rem', display: 'block', color: 'var(--text-primary)', marginBottom: '0.25rem' }}>{s.title}</strong>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{s.desc}</p>
            </div>
          ))}
        </div>
      )
    },
    {
      num: 20,
      title: 'Book Live Demo Today',
      subtitle: 'Empower your school with modern, enterprise cloud tech',
      badge: 'Action Call',
      content: (
        <div style={{ textAlign: 'center', padding: '2rem 0' }}>
          <h3 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.5rem' }}>Let's Build a Modern Digital Campus</h3>
          <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
            Get a tailored ERP strategy walkthrough for your school, college, or group of institutions.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <button 
              onClick={() => {
                window.location.hash = '#demo';
                window.location.reload();
              }}
              style={{
                background: 'var(--primary)',
                color: 'white',
                border: 'none',
                padding: '0.75rem 2rem',
                borderRadius: '8px',
                fontWeight: 'bold',
                cursor: 'pointer'
              }}
            >
              📅 Schedule Live Demo
            </button>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.85rem',
              color: 'var(--text-muted)'
            }}>
              <span>💬 WhatsApp Us:</span>
              <strong>+91 98765 43210</strong>
            </div>
          </div>
        </div>
      )
    }
  ];

  const handleNext = () => {
    if (currentSlide < totalSlides) setCurrentSlide(currentSlide + 1);
    else setCurrentSlide(1);
  };

  const handlePrev = () => {
    if (currentSlide > 1) setCurrentSlide(currentSlide - 1);
    else setCurrentSlide(totalSlides);
  };

  // Autoplay
  useEffect(() => {
    let timer;
    if (isPlaying) {
      timer = setInterval(() => {
        handleNext();
      }, 5000);
    }
    return () => clearInterval(timer);
  }, [isPlaying, currentSlide]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const toggleFullscreen = () => {
    if (!isFullscreen) {
      if (deckRef.current.requestFullscreen) {
        deckRef.current.requestFullscreen();
      }
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
      setIsFullscreen(false);
    }
  };

  // Listen for escape button exits
  useEffect(() => {
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement) {
        setIsFullscreen(false);
      }
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const selectSlide = (num) => {
    setCurrentSlide(num);
    setSidebarOpen(false);
  };

  return (
    <div 
      ref={deckRef} 
      style={{
        width: '100%',
        maxWidth: isFullscreen ? 'none' : '900px',
        height: isFullscreen ? '100vh' : '520px',
        margin: '0 auto',
        backgroundColor: 'var(--bg-secondary)',
        border: isFullscreen ? 'none' : '1px solid var(--border-color)',
        borderRadius: isFullscreen ? '0' : 'var(--border-radius-lg)',
        boxShadow: isFullscreen ? 'none' : 'var(--shadow-lg)',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        overflow: 'hidden',
        color: 'var(--text-primary)',
        transition: 'all 0.3s ease'
      }}
    >
      {/* PPT Header */}
      <div style={{
        padding: '1rem 2rem',
        borderBottom: '1px solid var(--border-color)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: 'var(--bg-tertiary)',
        userSelect: 'none'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ fontSize: '1.25rem' }}>📊</span>
          <div>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>Vidyapeeth Boardroom Pitch</h4>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Slide {currentSlide} of {totalSlides}</span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            style={{
              padding: '0.4rem 0.8rem',
              borderRadius: '6px',
              border: '1px solid var(--border-color)',
              background: 'var(--bg-primary)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.25rem',
              fontSize: '0.75rem',
              fontWeight: 600
            }}
          >
            <List size={12} /> Slides Index
          </button>
        </div>
      </div>

      {/* Presentation Screen Viewport */}
      <div style={{
        flex: 1,
        padding: isFullscreen ? '4rem 8rem' : '2.5rem 3.5rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        position: 'relative',
        background: 'radial-gradient(ellipse at bottom, rgba(59, 130, 246, 0.03), transparent 70%)'
      }}>
        {/* Slide contents wrapper */}
        {slidesData.map((slide) => (
          <div 
            key={slide.num}
            className={`ppt-slide ${currentSlide === slide.num ? 'active' : ''}`}
            style={{ width: '100%' }}
          >
            <span style={{
              display: 'inline-block',
              padding: '0.25rem 0.75rem',
              borderRadius: '50px',
              backgroundColor: 'rgba(var(--secondary-rgb), 0.1)',
              border: '1px solid rgba(var(--secondary-rgb), 0.2)',
              color: 'var(--primary)',
              fontSize: '0.7rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginBottom: '1rem'
            }}>
              {slide.badge}
            </span>
            <h3 style={{
              fontSize: isFullscreen ? '2.5rem' : '1.75rem',
              fontWeight: 800,
              marginBottom: '0.25rem',
              fontFamily: 'var(--font-heading)'
            }}>
              {slide.title}
            </h3>
            <p style={{
              fontSize: '0.9rem',
              color: 'var(--text-muted)',
              marginBottom: '2rem'
            }}>
              {slide.subtitle}
            </p>
            <div style={{ fontSize: isFullscreen ? '1.1rem' : '0.95rem' }}>
              {slide.content}
            </div>
          </div>
        ))}
      </div>

      {/* Index Sidebar Panel */}
      {sidebarOpen && (
        <div style={{
          position: 'absolute',
          top: '60px',
          right: 0,
          bottom: '50px',
          width: '280px',
          backgroundColor: 'var(--bg-secondary)',
          borderLeft: '1px solid var(--border-color)',
          zIndex: 100,
          padding: '1rem',
          overflowY: 'auto',
          boxShadow: '-10px 0 20px rgba(0,0,0,0.15)',
          animation: 'slideUp 0.3s ease'
        }}>
          <h5 style={{ fontSize: '0.85rem', textTransform: 'uppercase', fontWeight: 'bold', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem', marginBottom: '0.5rem' }}>Slide Outline</h5>
          {slidesData.map((s) => (
            <div 
              key={s.num} 
              onClick={() => selectSlide(s.num)}
              style={{
                padding: '0.45rem 0.75rem',
                fontSize: '0.8rem',
                cursor: 'pointer',
                borderRadius: '4px',
                backgroundColor: currentSlide === s.num ? 'rgba(var(--secondary-rgb), 0.1)' : 'transparent',
                color: currentSlide === s.num ? 'var(--primary)' : 'var(--text-secondary)',
                fontWeight: currentSlide === s.num ? 'bold' : 'normal',
                display: 'flex',
                justifyContent: 'space-between'
              }}
            >
              <span>{s.num}. {s.title}</span>
              {currentSlide === s.num && <span>●</span>}
            </div>
          ))}
        </div>
      )}

      {/* Play Controls Footer */}
      <div style={{
        padding: '0.75rem 2rem',
        borderTop: '1px solid var(--border-color)',
        background: 'var(--bg-tertiary)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        userSelect: 'none'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button 
            onClick={handlePrev}
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              border: '1px solid var(--border-color)',
              background: 'var(--bg-primary)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <ChevronLeft size={16} />
          </button>
          
          <button 
            onClick={togglePlay}
            style={{
              padding: '0.35rem 0.85rem',
              borderRadius: '20px',
              border: '1px solid var(--border-color)',
              background: 'var(--bg-primary)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              fontSize: '0.75rem',
              fontWeight: 'bold'
            }}
          >
            {isPlaying ? (
              <>
                <Pause size={12} /> Pause Autoplay
              </>
            ) : (
              <>
                <Play size={12} /> Play Slides
              </>
            )}
          </button>

          <button 
            onClick={handleNext}
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              border: '1px solid var(--border-color)',
              background: 'var(--bg-primary)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <ChevronRight size={16} />
          </button>
        </div>

        {/* Slide indicators dot list */}
        <div style={{ display: 'flex', gap: '4px', overflowX: 'auto', maxWidth: '300px' }} className="slide-dots">
          {Array.from({ length: totalSlides }).map((_, i) => (
            <span 
              key={i} 
              onClick={() => setCurrentSlide(i + 1)}
              style={{
                display: 'block',
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                backgroundColor: currentSlide === i + 1 ? 'var(--primary)' : 'var(--border-color)',
                cursor: 'pointer',
                transition: 'background-color 0.2s'
              }} 
            />
          ))}
        </div>

        {/* Fullscreen */}
        <button 
          onClick={toggleFullscreen}
          style={{
            width: '32px',
            height: '32px',
            borderRadius: '6px',
            border: '1px solid var(--border-color)',
            background: 'var(--bg-primary)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
          title="Toggle Fullscreen"
        >
          {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
        </button>
      </div>

      <style>{`
        .slide-dots::-webkit-scrollbar {
          height: 0px !important;
          background: transparent !important;
        }
      `}</style>
    </div>
  );
}
