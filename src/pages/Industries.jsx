import React, { useState } from 'react';
import { ShieldAlert, BookOpen, GraduationCap, School, Milestone, Award, Users, ChevronDown } from 'lucide-react';

const categoryModules = {
  core: [
    {
      title: 'Admission Management',
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=500&auto=format&fit=crop&q=60',
      bullets: [
        'Online admissions portal for parents',
        'Inquiry tracking & status pipelines',
        'Automated document verification',
        'Bulk upload of student files',
        'Admission receipt generation',
        'Centralized merit list builder'
      ]
    },
    {
      title: 'Student Management',
      image: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=500&auto=format&fit=crop&q=60',
      bullets: [
        'Complete profile with photographs',
        'Family and guardian detail',
        'Facility for uploading documents',
        'Data import & Bulk upload facility',
        'Auto roll number generation',
        'Inbuilt ID card template builder',
        'Well designed & Custom search reports'
      ]
    },
    {
      title: 'Attendance Management',
      image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=500&auto=format&fit=crop&q=60',
      bullets: [
        'Daily class attendance registry',
        'RFID gate & biometric log sync',
        'Real-time absent alert dispatches',
        'Monthly percentage trackers',
        'Custom calendar holiday planners',
        'Detailed term reports export'
      ]
    },
    {
      title: 'Fees Management',
      image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=500&auto=format&fit=crop&q=60',
      bullets: [
        'Customized fee structures setup',
        'Online credit card & UPI gateway',
        'Scheduled notification reminders',
        'Fee concessions & waiver register',
        'Immediate digital receipts dispatches',
        'Defaulters tracking spreadsheet'
      ]
    },
    {
      title: 'Student Assessment',
      image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=500&auto=format&fit=crop&q=60',
      bullets: [
        'Continuous evaluation grade sheets',
        'Class-wise exam schedule planners',
        'Online marks entries for teachers',
        'Auto cumulative grade calculations',
        'Dynamic report card printing templates',
        'Student performance analytics'
      ]
    },
    {
      title: 'Human Resource',
      image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=500&auto=format&fit=crop&q=60',
      bullets: [
        'Detailed employee directories',
        'Role definitions & qualifications',
        'Statutory compliance registers',
        'Document vaults for contracts',
        'Performance review logs',
        'Custom staffing planning modules'
      ]
    },
    {
      title: 'Employee Leave Management',
      image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=500&auto=format&fit=crop&q=60',
      bullets: [
        'Leave allocation ledgers setup',
        'Online leave application & approvals',
        'Substitutes allocation schedules',
        'Half-day & sick leave counters',
        'Live leave balances summary',
        'Monthly staff leave logs'
      ]
    },
    {
      title: 'Payroll Management',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=500&auto=format&fit=crop&q=60',
      bullets: [
        'Biometric attendance linked payouts',
        'Custom salary structure components',
        'TDS & PF auto-deductions ledger',
        'Immediate digital slips dispatches',
        'Bank transfer sheet templates',
        'Financial audit payroll trials'
      ]
    },
    {
      title: 'Certificates',
      image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=500&auto=format&fit=crop&q=60',
      bullets: [
        'School leaving certificate builder',
        'Transfer certificate template',
        'Character certificate print files',
        'Bonafide certificate dispatch tool',
        'Custom academic certificates',
        'Digital signature verification'
      ]
    },
    {
      title: 'Scholarship',
      image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=500&auto=format&fit=crop&q=60',
      bullets: [
        'Student merit database matrices',
        'Scholarship scheme qualifiers',
        'Fee discount auto-adjustments',
        'Sponsor tracking directories',
        'Government subsidy logs',
        'Annual allocation budgets'
      ]
    },
    {
      title: 'Timetable Management',
      image: 'https://images.unsplash.com/photo-1506784365847-bbad939e9335?w=500&auto=format&fit=crop&q=60',
      bullets: [
        'Conflict-free period matrices',
        'Teacher timetable directories',
        'Classroom availability lists',
        'Automatic substitution advisor',
        'Weekly lab & sports slot maps',
        'Mobile app calendar syncer'
      ]
    },
    {
      title: 'Academic',
      image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=500&auto=format&fit=crop&q=60',
      bullets: [
        'Syllabus coverage trackers',
        'Lesson plans submission panels',
        'Class assignments broadcasts',
        'Study material sharing directory',
        'Teacher review dashboards',
        'Parent lesson status summaries'
      ]
    },
    {
      title: 'Front Office',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&auto=format&fit=crop&q=60',
      bullets: [
        'Visitor badge digital printing',
        'Gate pass authorization codes',
        'Reception query status logs',
        'Courier dispatch inventories',
        'Inward/outward post registers',
        'Security gate logs overview'
      ]
    },
    {
      title: 'MIS',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&auto=format&fit=crop&q=60',
      bullets: [
        'Consolidated executive graphs',
        'Real-time collection reports',
        'Branch-wise strengths tables',
        'Student drop-out analytics',
        'Financial audit statements',
        'Principals executive dashboard'
      ]
    },
    {
      title: 'Health',
      image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=500&auto=format&fit=crop&q=60',
      bullets: [
        'Student medical profiles log',
        'Daily infirmary visit records',
        'Vaccination calendar checkers',
        'Emergency contact list vault',
        'Medical checkup records',
        'Direct parent medical alerts'
      ]
    },
    {
      title: 'Event & Activity Management',
      image: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=500&auto=format&fit=crop&q=60',
      bullets: [
        'Annual function coordinator tool',
        'Sports competition planners',
        'Interschool event registration',
        'Ticket & seating coordinators',
        'Expense budget statements',
        'Digital media event gallery'
      ]
    }
  ],
  resource: [
    {
      title: 'Hostel Management',
      image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=500&auto=format&fit=crop&q=60',
      bullets: [
        'Room allocation & availability logs',
        'Warden gate pass registries',
        'Hostel fee payment ledgers',
        'Mess menu & billing registries',
        'Dorm student directories',
        'Asset inventory checksheets'
      ]
    },
    {
      title: 'Library Management',
      image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=500&auto=format&fit=crop&q=60',
      bullets: [
        'ISBN cataloging search lists',
        'Barcode scanner checkouts',
        'Student library card links',
        'Overdue fine calculations',
        'Outstanding book summaries',
        'Digital book reserve advisor'
      ]
    },
    {
      title: 'Inventory Management',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=500&auto=format&fit=crop&q=60',
      bullets: [
        'Stationery & textbook stocks',
        'Uniform stock size registries',
        'Low stock automatic triggers',
        'Vendor purchase histories',
        'Distribution receipt logs',
        'Multi-store storage audits'
      ]
    },
    {
      title: 'Asset Management',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=500&auto=format&fit=crop&q=60',
      bullets: [
        'Physical school assets listings',
        'Granular depreciation schedules',
        'Maintenance schedules logs',
        'Branch asset valuations',
        'Asset assignees directory',
        'Disposal audits registers'
      ]
    }
  ],
  communication: [
    {
      title: 'SMS Alerts & Bulk Dispatch',
      image: 'https://images.unsplash.com/photo-1557200134-90327ee9fafa?w=500&auto=format&fit=crop&q=60',
      bullets: [
        'Instant bulk SMS broadcasts',
        'Transactional notification alerts',
        'Vernacular SMS script supports',
        'Dynamic tag content templates',
        'Delivery log success audits',
        'Regional SMS gateway API integrations'
      ]
    },
    {
      title: 'Email Newsletters',
      image: 'https://images.unsplash.com/photo-1557200134-90327ee9fafa?w=500&auto=format&fit=crop&q=60',
      bullets: [
        'HTML newsletter designer',
        'Parent list filter groupings',
        'Event brochures broadcasting',
        'Auto progress reports cards dispatches',
        'Open rate analytics reports',
        'Safe-sender email server settings'
      ]
    },
    {
      title: 'App Push Notifications',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500&auto=format&fit=crop&q=60',
      bullets: [
        'Instant mobile phone alerts',
        'Fee dues payment clicks',
        'Emergency school alerts dispatches',
        'Parent dashboard message indicators',
        'Silent background app syncing',
        'Device token registers'
      ]
    },
    {
      title: 'WhatsApp Automation',
      image: 'https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?w=500&auto=format&fit=crop&q=60',
      bullets: [
        'Auto payment receipts dispatches',
        'Absent student notices triggers',
        'Weekly progress report charts',
        'Interactive menu navigation responses',
        'Official WhatsApp Business API verified API',
        'Manual chat query assignments'
      ]
    }
  ],
  data: [
    {
      title: 'Database Backups & Restore',
      image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=500&auto=format&fit=crop&q=60',
      bullets: [
        'Automated database cloud backups',
        'Manual restore point checkpoints',
        'Encrypted SQL file outputs',
        'Multi-region failover instances',
        'Loss-prevention logs monitors',
        '256-bit AES database encryption'
      ]
    },
    {
      title: 'Granular Role Permissions',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=500&auto=format&fit=crop&q=60',
      bullets: [
        'Staff custom roles configurations',
        'Specific module view block settings',
        'Read/Write query permissions validation',
        'IP access restriction rules',
        'Teacher subject locks directories',
        'Single Sign-On SSO compatibility'
      ]
    },
    {
      title: 'Activity Audit Logs',
      image: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?w=500&auto=format&fit=crop&q=60',
      bullets: [
        'Comprehensive user logs history',
        'Data modification trails',
        'Login IP and browser records',
        'Unauthorized access alarm alerts',
        'GDPR compliant data logs',
        'Exportable audit Excel sheets'
      ]
    }
  ],
  integrations: [
    {
      title: 'Payment Gateway Integration',
      image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=500&auto=format&fit=crop&q=60',
      bullets: [
        'UPI, NetBanking, Card Gateways',
        'Auto fee-due balance settlements',
        'Settlements reconciliation logs',
        'Multi-vendor split pay structures',
        'Instant tax-ready receipts creation',
        'Top secure SSL encrypted checkouts'
      ]
    },
    {
      title: 'Biometric & RFID Gates',
      image: 'https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?w=500&auto=format&fit=crop&q=60',
      bullets: [
        'Biometric finger registry syncs',
        'RFID smartcard scanning gates',
        'Auto student check-in notices',
        'Visitor query logging integrations',
        'Real-time network sync checks',
        'On-premise controller bridges'
      ]
    },
    {
      title: 'GPS Tracking Integration',
      image: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=500&auto=format&fit=crop&q=60',
      bullets: [
        'Real-time school bus GPS points',
        'Geofencing notification triggers',
        'Average speed metrics panels',
        'ETA update dispatches to parents',
        'Offline coordinates cache records',
        'Google Maps API links'
      ]
    }
  ]
};

export default function Industries({ showModulesAndFaq = false }) {
  const [activeTab, setActiveTab] = useState('core');
  const [openFaq, setOpenFaq] = useState(null);

  const faqList = [
    {
      q: 'What is Vidyapeeth School ERP and how does it benefit our institution?',
      a: 'Vidyapeeth is a unified, cloud-based school management system that digitizes academics, admissions, fees, exams, and communication. It helps automate manual administrative tasks, reduces paperwork, avoids fee leakages, and keeps parents actively engaged via real-time alerts.'
    },
    {
      q: 'Is my school data secure on your cloud servers?',
      a: 'Absolutely. Data security is our highest priority. Vidyapeeth features bank-grade AES-256 data encryption, automated hourly database backups, and granular role-based access permissions, ensuring your school records remain confidential and secure.'
    },
    {
      q: 'Does Vidyapeeth support integration with other third-party tools?',
      a: 'Yes! We offer seamless integrations with Biometric/RFID attendance systems, secure payment gateways (Razorpay, Paytm, Stripe, etc. for UPI/Cards/NetBanking), WhatsApp Business APIs, SMS gateways, and GPS vehicle tracking hardware.'
    },
    {
      q: 'Do you provide native mobile applications for parents and teachers?',
      a: 'Yes, we offer branded native Android and iOS mobile applications for Parents, Students, Teachers, and school Administrators/Trustees, ensuring seamless connectivity on the go.'
    },
    {
      q: 'How long does the implementation and onboarding process take?',
      a: 'A standard onboarding process takes about 7 to 10 working days. This includes database setup, historical data imports (students, staff, fees logs), setting up user roles, and providing training sessions to your staff.'
    },
    {
      q: 'Can we request custom reports or localized regional settings?',
      a: 'Yes, Vidyapeeth is highly flexible. We customize grading grids (CBSE, ICSE, State Boards), local tax receipts, split payment routing, and generate custom executive reports tailored to your board\'s requirement.'
    }
  ];

  const industriesList = [
    {
      id: 'pre-schools',
      icon: '🧸',
      title: 'Pre-Schools & Kindergarten',
      desc: 'Simplify child check-in and check-out logs. Keep parents updated with daily activities, meals, photos, and direct chat channels.'
    },
    {
      id: 'primary-secondary',
      icon: '🏫',
      title: 'Primary & Secondary Schools',
      desc: 'Streamline basic class attendances, homework planners, library cards, and report card dispatches for middle segments.'
    },
    {
      id: 'cbse-icse',
      icon: '📜',
      title: 'CBSE & ICSE Board Schools',
      desc: 'Automatic GPA structures and double-entry grading grids matching standard central board grading guidelines.'
    },
    {
      id: 'state-board',
      icon: '🎖️',
      title: 'State Board Schools',
      desc: 'Configure localized grading configurations, vernacular SMS triggers, and custom registration workflows.'
    },
    {
      id: 'colleges-universities',
      icon: '🎓',
      title: 'Colleges & Universities',
      desc: 'Manage semester course registrations, elective allocations, student dormitories/hostels, and complex HR payroll records.'
    },
    {
      id: 'coaching-centers',
      icon: '✍️',
      title: 'Coaching & Test-Prep Centers',
      desc: 'Track batch timetables, online mock exams, digital study files, inquiry leads, and recurring fee instalments.'
    }
  ];

  return (
    <div id="target-verticals" className="animate-fade-in container" style={{ padding: '6rem 2rem' }}>
      
      {/* Header */}
      <div className="section-title-wrapper" style={{ marginBottom: '5rem' }}>
        <span className="badge">Target Verticals</span>
        <h1 className="section-title">Built for All Educational Models</h1>
        <p className="section-subtitle">
          From early childhood centers to multi-branch universities, Vidyapeeth configures custom modules matching your exact academic workflows.
        </p>
      </div>

      {/* Grid */}
      <div className="grid-3" style={{ gap: '2rem' }}>
        {industriesList.map((ind, idx) => (
          <div 
            key={idx} 
            className="glass-card" 
            onClick={() => {
              window.location.hash = `#${ind.id}`;
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            style={{
              textAlign: 'left',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
              padding: '2.5rem 2rem',
              cursor: 'pointer',
              transition: 'transform var(--transition-normal), border-color var(--transition-normal)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.borderColor = 'var(--primary)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.borderColor = 'var(--border-color)';
            }}
          >
            <div style={{
              fontSize: '2.5rem',
              lineHeight: 1,
              marginBottom: '0.5rem'
            }}>
              {ind.icon}
            </div>
            <h3 style={{
              fontSize: '1.2rem',
              fontWeight: 800,
              fontFamily: 'var(--font-heading)',
              color: 'var(--text-primary)'
            }}>
              {ind.title}
            </h3>
            <p style={{
              fontSize: '0.85rem',
              color: 'var(--text-secondary)',
              lineHeight: '1.6'
            }}>
              {ind.desc}
            </p>
          </div>
        ))}
      </div>

      {showModulesAndFaq && (
        <>
          {/* 2. Listed Below Are The Modules Section */}
          <div style={{ marginTop: '7rem', marginBottom: '7rem', textAlign: 'center' }}>
        
        {/* Header */}
        <div style={{ marginBottom: '3rem' }}>
          <h2 style={{
            fontSize: '2.5rem',
            fontWeight: 800,
            lineHeight: '1.25',
            fontFamily: 'var(--font-heading)',
            color: 'var(--text-primary)',
            marginBottom: '1.5rem'
          }}>
            Listed Below Are The Modules & Integration Detail,<br />
            <span style={{
              background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>Vidyapeeth School Management System Offers</span>
          </h2>
          <p className="section-subtitle" style={{ maxWidth: '750px', margin: '0 auto' }}>
            Explore the comprehensive feature lists and modules tailored to meet the operational and administrative demands of modern educational organizations.
          </p>
        </div>

        {/* Tab Selection Buttons */}
        <div className="modules-tab-buttons" style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '1rem',
          flexWrap: 'wrap',
          marginBottom: '3.5rem'
        }}>
          {[
            { id: 'core', label: 'Core Modules' },
            { id: 'resource', label: 'Resource Management' },
            { id: 'communication', label: 'Communication Management' },
            { id: 'data', label: 'Data Management' },
            { id: 'integrations', label: 'Integrations' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                border: 'none',
                padding: '0.75rem 1.5rem',
                borderRadius: '8px',
                fontSize: '0.9rem',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.25s ease',
                fontFamily: 'var(--font-heading)',
                backgroundColor: activeTab === tab.id ? 'var(--primary)' : 'var(--bg-secondary)',
                color: activeTab === tab.id ? 'white' : 'var(--text-secondary)',
                border: `1px solid ${activeTab === tab.id ? 'var(--primary)' : 'var(--border-color)'}`,
                boxShadow: activeTab === tab.id ? '0 4px 15px rgba(var(--secondary-rgb), 0.25)' : 'none'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Grid of Cards */}
        <div className="modules-tab-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '1.5rem'
        }}>
          {categoryModules[activeTab].map((mod, idx) => (
            <div
              key={idx}
              className="module-card"
              style={{
                backgroundImage: `url(${mod.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            >
              {/* Bottom Gradient overlay */}
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: '60%',
                background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 60%, transparent 100%)',
                zIndex: 1
              }} />

              {/* Title overlay at the bottom */}
              <div style={{
                position: 'absolute',
                bottom: '1.25rem',
                left: 0,
                right: 0,
                textAlign: 'center',
                color: 'white',
                zIndex: 2,
                padding: '0 1rem'
              }}>
                <strong style={{
                  fontSize: '1.1rem',
                  fontWeight: 700,
                  fontFamily: 'var(--font-heading)',
                  textShadow: '0 2px 4px rgba(0,0,0,0.5)'
                }}>
                  {mod.title}
                </strong>
              </div>

              {/* Hover Details Panel */}
              <div className="module-card-hover-panel">
                <strong style={{
                  fontSize: '1.1rem',
                  fontWeight: 800,
                  fontFamily: 'var(--font-heading)',
                  marginBottom: '0.4rem',
                  display: 'block'
                }}>
                  {mod.title}
                </strong>
                <div style={{
                  width: '100%',
                  height: '1px',
                  background: 'rgba(255,255,255,0.35)',
                  marginBottom: '0.8rem'
                }} />
                <ul style={{
                  listStyle: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.4rem',
                  padding: 0,
                  margin: 0,
                  overflowY: 'auto'
                }}>
                  {mod.bullets.map((bullet, bidx) => (
                    <li key={bidx} style={{
                      fontSize: '0.75rem',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.4rem',
                      lineHeight: '1.4'
                    }}>
                      <span style={{ color: 'white', fontWeight: 'bold' }}>✦</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* 3. Frequently Asked Questions (FAQ) Section */}
      <div style={{ marginTop: '7rem', marginBottom: '7rem', textAlign: 'center' }}>
        
        {/* Header */}
        <div style={{ marginBottom: '3.5rem' }}>
          <span className="badge">FAQ</span>
          <h2 style={{
            fontSize: '2.5rem',
            fontWeight: 800,
            lineHeight: '1.25',
            fontFamily: 'var(--font-heading)',
            color: 'var(--text-primary)',
            marginBottom: '1rem'
          }}>
            Frequently Asked Questions
          </h2>
          <p className="section-subtitle" style={{ maxWidth: '650px', margin: '0 auto' }}>
            Clear answers to common questions about implementing Vidyapeeth School ERP in your institution.
          </p>
        </div>

        {/* Accordion Stack */}
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'left' }}>
          {faqList.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="faq-item"
                style={{
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '12px',
                  marginBottom: '1rem',
                  overflow: 'hidden',
                  transition: 'all 0.3s ease',
                  borderColor: isOpen ? 'var(--primary)' : 'var(--border-color)',
                  boxShadow: isOpen ? '0 4px 20px rgba(var(--secondary-rgb), 0.08)' : 'none'
                }}
              >
                {/* Header (Question) */}
                <div
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  style={{
                    padding: '1.25rem 1.5rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    cursor: 'pointer',
                    userSelect: 'none'
                  }}
                >
                  <strong style={{
                    fontSize: '1.05rem',
                    fontWeight: 700,
                    fontFamily: 'var(--font-heading)',
                    color: isOpen ? 'var(--primary)' : 'var(--text-primary)',
                    transition: 'color 0.2s ease',
                    paddingRight: '1rem'
                  }}>
                    {faq.q}
                  </strong>
                  <ChevronDown
                    size={20}
                    style={{
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                      color: isOpen ? 'var(--primary)' : 'var(--text-muted)',
                      flexShrink: 0
                    }}
                  />
                </div>

                {/* Body (Answer) */}
                <div
                  style={{
                    maxHeight: isOpen ? '300px' : '0',
                    opacity: isOpen ? 1 : 0,
                    padding: isOpen ? '0 1.5rem 1.5rem 1.5rem' : '0 1.5rem',
                    overflow: 'hidden',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                  }}
                >
                  <p style={{
                    fontSize: '0.9rem',
                    color: 'var(--text-secondary)',
                    lineHeight: '1.6',
                    margin: 0
                  }}>
                    {faq.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </>
  )}

      {/* Trust callout */}
      <div className="glass-panel" style={{
        marginTop: '6rem',
        padding: '3rem 2.5rem',
        background: 'radial-gradient(ellipse at bottom, rgba(59, 130, 246, 0.05), transparent 70%)',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--border-radius-lg)',
        display: 'grid',
        gridTemplateColumns: '1fr 250px',
        gap: '2.5rem',
        alignItems: 'center',
        textAlign: 'left'
      }} id="industries-callout">
        <div>
          <h4 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.5rem', fontFamily: 'var(--font-heading)' }}>
            Need a Custom Board setup or localized Module?
          </h4>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            Vidyapeeth supports custom database tables and localized regional integration extensions. Get in touch with our solutions engineer to draft a layout.
          </p>
        </div>
        <button 
          className="btn btn-primary" 
          onClick={() => {
            window.location.hash = '#demo';
            window.location.reload();
          }}
          style={{ width: '100%' }}
        >
          Talk to ERP Expert
        </button>
      </div>

      {/* Styled Responsive overrides */}
      <style>{`
        .module-card {
          position: relative;
          height: 260px;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: var(--shadow-md);
          cursor: pointer;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .module-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-lg);
        }
        .module-card-hover-panel {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
          color: white;
          padding: 1.5rem;
          text-align: left;
          z-index: 3;
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          transform: translateY(102%);
          opacity: 0;
          transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.2s ease;
        }
        .module-card:hover .module-card-hover-panel {
          transform: translateY(0);
          opacity: 1;
        }
        .faq-item {
          transition: border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease;
        }
        .faq-item:hover {
          border-color: var(--primary) !important;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(var(--secondary-rgb), 0.05) !important;
        }
        @media (max-width: 992px) {
          .modules-tab-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 1.25rem !important;
          }
        }
        @media (max-width: 576px) {
          .modules-tab-grid {
            grid-template-columns: 1fr !important;
          }
          .modules-tab-buttons {
            gap: 0.5rem !important;
          }
          .modules-tab-buttons button {
            padding: 0.6rem 1rem !important;
            font-size: 0.8rem !important;
          }
        }
        @media (max-width: 768px) {
          #industries-callout {
            grid-template-columns: 1fr !important;
            text-align: center !important;
          }
        }
      `}</style>

    </div>
  );
}
