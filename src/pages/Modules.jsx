import React, { useState, useEffect } from 'react';
import { Search, Book, CreditCard, Clock, Award, Compass, Calendar, Sliders, Users, Cpu, Truck, Home as HomeIcon, BookOpen, Layers, Settings, Gift, Megaphone, Heart, MessageSquare, DollarSign, UserPlus, FileText } from 'lucide-react';

export default function Modules({ initialSearch = '', initialSelectedModuleId = '' }) {
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedModule, setSelectedModule] = useState(null);

  useEffect(() => {
    setSearchTerm(initialSearch);
  }, [initialSearch]);

  const categories = [
    { id: 'all', label: 'All Modules' },
    { id: 'academic', label: 'Academics & LMS' },
    { id: 'financial', label: 'Finance & HR' },
    { id: 'admin', label: 'Administration' },
    { id: 'operational', label: 'Operations & Facilities' }
  ];

  const modulesList = [
    {
      id: 'admission',
      category: 'admin',
      icon: <UserPlus size={20} />,
      title: 'Admission Management',
      subFeatures: ['Online Admissions Portal', 'Inquiry Tracking & Lead Funnels', 'Automated Admission Workflows', 'Digital Document Verification', 'Detailed Admission Reports'],
      description: 'Automate your entire student enrollment pipeline. From online inquiry registration, lead tracking, automated communications to document verification and single-click admission approvals. Reduce manual paperwork by 90% and keep admissions running 24/7.',
      image: 'https://images.unsplash.com/photo-1571260899304-425ecc4c290f?w=600&auto=format&fit=crop&q=80'
    },
    {
      id: 'student-info',
      category: 'admin',
      icon: <Users size={20} />,
      title: 'Student Information Management',
      subFeatures: ['Comprehensive Student Profiles', 'Parent & Guardian Details', 'Document Repository Vault', 'Medical Records Log', 'Student Academic History'],
      description: 'A centralized secure database storing exhaustive records of all students. Manage personal profiles, parent contacts, documents repository vault, emergency medical history, and detailed multi-year academic trials from one clean dashboard.',
      image: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600&auto=format&fit=crop&q=80'
    },
    {
      id: 'attendance',
      category: 'academic',
      icon: <Clock size={20} />,
      title: 'Attendance Management',
      subFeatures: ['Daily Student Attendance Registry', 'Staff Attendance logs', 'RFID Gate integration', 'Biometric log compatibility', 'QR attendance scanner support', 'Absentee Reports'],
      description: 'Log daily class attendances in seconds. Features native support for RFID gate scanners, biometric logs, and QR code student checks. Instantly notify parents of absentees via automated WhatsApp alerts.',
      image: 'https://images.unsplash.com/photo-1506784365847-bbad939e9335?w=600&auto=format&fit=crop&q=80'
    },
    {
      id: 'fees',
      category: 'financial',
      icon: <CreditCard size={20} />,
      title: 'Fee Management',
      subFeatures: ['Online Fee Collections gateway', 'Scheduled Fee reminders', 'Fee concessions ledger', 'Receipt generators', 'Pending balance reports'],
      description: 'Optimize fee collection and prevent leakage. Generate customized branch fee structures, automate Razorpay/UPI/Credit Card online payments, trigger scheduled reminder notifications, and issue digital receipts immediately.',
      image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&auto=format&fit=crop&q=80'
    },
    {
      id: 'exams',
      category: 'academic',
      icon: <Award size={20} />,
      title: 'Examination Management',
      subFeatures: ['Exam setup & timetable planners', 'Subject-wise Marks entries', 'CBSE/ICSE/State Grade systems', 'PDF Report Card printing', 'Progress reports tracking'],
      description: 'Seamlessly schedule exams, publish datesheets, and manage mark entry. Auto-calculates cumulative GPAs and grades matching CBSE, ICSE, or State board templates. Print premium PDF report cards in one click.',
      image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&auto=format&fit=crop&q=80'
    },
    {
      id: 'academics',
      category: 'academic',
      icon: <Book size={20} />,
      title: 'Academic Management',
      subFeatures: ['Interactive Lesson planning', 'Homework assignments hub', 'Study notes sharing tool', 'Syllabus status trackers', 'Teacher substitutions list'],
      description: 'Help teachers submit lesson plans, schedule homework, share study material, and track curriculum status. Instantly keep parents updated on daily academic homework and chapter coverage.',
      image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&auto=format&fit=crop&q=80'
    },
    {
      id: 'timetable',
      category: 'academic',
      icon: <Calendar size={20} />,
      title: 'Timetable Management',
      subFeatures: ['Teacher timetable matrices', 'Class & Section timetables', 'Automatic Substitution planners'],
      description: 'Generate conflict-free timetables for multiple classes and teachers automatically. Includes a smart advisor module to assign substitute teachers immediately when someone goes on leave.',
      image: 'https://images.unsplash.com/photo-1506784365847-bbad939e9335?w=600&auto=format&fit=crop&q=80'
    },
    {
      id: 'lms',
      category: 'academic',
      icon: <BookOpen size={20} />,
      title: 'Learning Management System (LMS)',
      subFeatures: ['Online Live Classes wrapper', 'Recorded lecture archives', 'Digital content repository', 'Assignment builders', 'Mock quiz assessments'],
      description: 'Bridge the gap between physical and digital learning. Set up online live classroom meetings, host recorded lecture archives, manage interactive study files directories, and run online objective mock quizzes.',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&auto=format&fit=crop&q=80'
    },
    {
      id: 'teacher-mgt',
      category: 'admin',
      icon: <Sliders size={20} />,
      title: 'Teacher Management',
      subFeatures: ['Detailed Teacher profiles', 'Subject work allocations', 'Leave allocation ledgers', 'Class GPA ratings'],
      description: 'Empower your educators with dedicated toolkits. Manage detailed profiles, verify lecture workloads, log leaves, and monitor student performance ratings for continuous quality auditing.',
      image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&auto=format&fit=crop&q=80'
    },
    {
      id: 'hr-payroll',
      category: 'financial',
      icon: <Settings size={20} />,
      title: 'HR & Payroll Management',
      subFeatures: ['Structured Employee records', 'Automated Payroll calculation', 'Biometric salary processing', 'Statutory tax & PF reports'],
      description: 'Simplify staff directories and salary processing. Automatically links biometric attendance records to compute monthly payrolls, execute custom deduction structures, and generate payslips and government tax compliance forms.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&auto=format&fit=crop&q=80'
    },
    {
      id: 'transport',
      category: 'operational',
      icon: <Truck size={20} />,
      title: 'Transport Management',
      subFeatures: ['Real-time Vehicle Tracking', 'Live GPS status trackers', 'Route & stop managers', 'Driver license validations'],
      description: 'Ensure complete student safety during transit. Monitor live school bus coordinates, map geofenced route milestones, track speed limits, and broadcast real-time ETA alerts directly to parent apps.',
      image: 'https://images.unsplash.com/photo-1557223562-6c77ef16210f?w=600&auto=format&fit=crop&q=80'
    },
    {
      id: 'hostel',
      category: 'operational',
      icon: <HomeIcon size={20} />,
      title: 'Hostel Management',
      subFeatures: ['Room allocation logs', 'Warden attendance registry', 'Hostel fee collections'],
      description: 'Manage warden gate pass systems, hostel block/room allocations, mess schedules, daily hostel fee collections, visitor registries, and structural hostel inventories with ease.',
      image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=600&auto=format&fit=crop&q=80'
    },
    {
      id: 'library',
      category: 'operational',
      icon: <Layers size={20} />,
      title: 'Library Management',
      subFeatures: ['ISBN Book directories', 'Issue & Return barcode logging', 'Fine calculations', 'Outstanding book reports'],
      description: 'Digital cataloging with ISBN searches. Simplifies barcode scanner checkouts and returns, calculates overdue fine ledgers, and sends automated notifications to students with pending books.',
      image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=600&auto=format&fit=crop&q=80'
    },
    {
      id: 'inventory',
      category: 'operational',
      icon: <Cpu size={20} />,
      title: 'Inventory Management',
      subFeatures: ['Uniforms & Stationery stock lists', 'Purchase order triggers', 'Authorized vendor directory'],
      description: 'Track uniform size inventories, stationery stock balances, and classroom assets. Set automated low-stock threshold triggers, generate purchase invoice receipts, and audit distributor lists.',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&auto=format&fit=crop&q=80'
    },
    {
      id: 'asset',
      category: 'operational',
      icon: <FileText size={20} />,
      title: 'Asset Management',
      subFeatures: ['Physical Asset tracking', 'Annual Depreciation calculations', 'Branch-wise Allocations'],
      description: 'Maintain centralized registers for all physical school assets. Automatically apply annual depreciation rules, schedule hardware/facilities servicing, and audit branch allocation files.',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&auto=format&fit=crop&q=80'
    },
    {
      id: 'alumni',
      category: 'admin',
      icon: <Gift size={20} />,
      title: 'Alumni Management',
      subFeatures: ['Alumni contact directories', 'Reunion events planner', 'Donation collection ledger'],
      description: 'Maintain connections with past graduates. Host active directory contact cards, schedule annual reunion events, coordinate fundraising campaigns, and log alumni contribution ledgers.',
      image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&auto=format&fit=crop&q=80'
    },
    {
      id: 'events',
      category: 'admin',
      icon: <Megaphone size={20} />,
      title: 'Event Management',
      subFeatures: ['School event schedulers', 'Interschool competitions lists', 'Public announcements board'],
      description: 'Organize campus functions, inter-school sports championships, and cultural festivals. Track sub-event schedules, manage online ticket seat registries, and publish photo galleries instantly.',
      image: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=600&auto=format&fit=crop&q=80'
    },
    {
      id: 'health',
      category: 'operational',
      icon: <Heart size={20} />,
      title: 'Health Management',
      subFeatures: ['Student medical histories', 'Vaccination timelines', 'Infirmary treatment reports'],
      description: 'Record medical status cards for all students. Log clinical treatment summaries from campus infirmaries, track mandatory vaccination timelines, and trigger immediate medical emergency notifications.',
      image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&auto=format&fit=crop&q=80'
    },
    {
      id: 'communication',
      category: 'operational',
      icon: <MessageSquare size={20} />,
      title: 'Communication Management',
      subFeatures: ['Transactional SMS dispatches', 'Email newsletter pipelines', 'Instant App Push alerts', 'WhatsApp API triggers'],
      description: 'Unify school announcements under a single pipeline. Execute bulk SMS dispatches, custom email newsletter templates, instant app push indicators, and secure automated WhatsApp API triggers.',
      image: 'https://images.unsplash.com/photo-1557200134-90327ee9fafa?w=600&auto=format&fit=crop&q=80'
    },
    {
      id: 'finance-acct',
      category: 'financial',
      icon: <DollarSign size={20} />,
      title: 'Finance & Accounting',
      subFeatures: ['Daily Income tracking', 'Cash Expense ledgers', 'General double-entry journals', 'Balance sheets & P&L statements'],
      description: 'A comprehensive double-entry accounting ledger. Track miscellaneous school incomes, cash voucher expenditures, automatically sync tuition payment desks, and generate balance sheet trials.',
      image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=600&auto=format&fit=crop&q=80'
    },
    {
      id: 'front-office',
      category: 'admin',
      icon: <Users size={20} />,
      title: 'Front Office Management',
      subFeatures: ['Visitor logs & badge printers', 'Gate pass security registers', 'Reception query lists'],
      description: 'Secure your school gates. Print visitor pass badges with webcam photo registers, track courier deliveries inward/outward registers, and verify gatepass authorization codes dynamically.',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&auto=format&fit=crop&q=80'
    },
    {
      id: 'mis-reports',
      category: 'admin',
      icon: <FileText size={20} />,
      title: 'MIS Reports & Executive Dashboard',
      subFeatures: ['Consolidated student reports', 'Monthly attendance logs', 'Fee collection dashboards', 'Principal\'s executive summary'],
      description: 'Empower directors and principals with data. Generate high-level spreadsheets tracking quarterly fee collection trends, branch attendance metrics, student registration audits, and operational trials.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&auto=format&fit=crop&q=80'
    }
  ];

  useEffect(() => {
    if (initialSelectedModuleId) {
      const match = modulesList.find(m => m.id === initialSelectedModuleId);
      if (match) {
        setSelectedModule(match);
      } else {
        window.location.hash = '#home';
      }
    } else {
      window.location.hash = '#home';
    }
  }, [initialSelectedModuleId]);

  const filteredModules = modulesList.filter((m) => {
    const matchesSearch = m.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          m.subFeatures.some(sf => sf.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = activeCategory === 'all' || m.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  if (selectedModule) {
    return (
      <div className="animate-fade-in container" style={{ padding: '6rem 2rem' }}>
        {/* Back Button */}
        <button 
          onClick={() => {
            window.location.hash = '#home';
            setTimeout(() => {
              const el = document.getElementById('features-section');
              if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }, 100);
          }}
          style={{
            background: 'transparent',
            border: 'none',
            color: 'var(--primary)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            cursor: 'pointer',
            fontWeight: 600,
            fontSize: '0.95rem',
            marginBottom: '2.5rem',
            transition: 'transform var(--transition-fast)'
          }}
          onMouseEnter={(e) => e.target.style.transform = 'translateX(-4px)'}
          onMouseLeave={(e) => e.target.style.transform = 'translateX(0)'}
        >
          ← Back to Features
        </button>

        {/* 2-Column Detail View */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.1fr 0.9fr',
          gap: '4rem',
          alignItems: 'start',
          textAlign: 'left'
        }} className="module-details-grid">
          
          {/* Left Column: text */}
          <div>
            <span className="badge" style={{ backgroundColor: 'rgba(var(--secondary-rgb), 0.1)', color: 'var(--primary)', border: 'none', textTransform: 'uppercase' }}>
              {selectedModule.category} Module
            </span>
            <h1 style={{
              fontSize: '2.5rem',
              fontWeight: 900,
              marginBottom: '1.25rem',
              fontFamily: 'var(--font-heading)'
            }}>{selectedModule.title}</h1>
            <p style={{
              fontSize: '1.1rem',
              lineHeight: '1.6',
              color: 'var(--text-secondary)',
              marginBottom: '2rem'
            }}>
              {selectedModule.description}
            </p>

            <h3 style={{
              fontSize: '1.2rem',
              fontWeight: 700,
              marginBottom: '1rem',
              color: 'var(--text-primary)',
              fontFamily: 'var(--font-heading)'
            }}>Included Features & Systems:</h3>
            
            <ul style={{
              listStyle: 'none',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.85rem',
              marginBottom: '2.5rem'
            }}>
              {selectedModule.subFeatures.map((feat, idx) => (
                <li key={idx} style={{
                  fontSize: '0.95rem',
                  color: 'var(--text-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem'
                }}>
                  <span style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(var(--secondary-rgb), 0.08)',
                    color: 'var(--primary)',
                    fontSize: '0.75rem',
                    fontWeight: 'bold',
                    flexShrink: 0
                  }}>✓</span>
                  {feat}
                </li>
              ))}
            </ul>

            <button 
              className="btn btn-primary"
              onClick={() => {
                window.location.hash = '#demo';
                window.location.reload();
              }}
            >
              Book Live Demo of {selectedModule.title}
            </button>
          </div>

          {/* Right Column: Illustration/Image */}
          <div style={{ position: 'relative', width: '100%' }}>
            <div className="glass-panel animate-float" style={{
              padding: '0.75rem',
              borderRadius: '20px',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-lg)',
              border: '1px solid var(--border-color)',
              background: 'var(--glass-bg)'
            }}>
              <img 
                src={selectedModule.image} 
                alt={selectedModule.title} 
                style={{
                  width: '100%',
                  height: '380px',
                  borderRadius: '12px',
                  objectFit: 'cover'
                }}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
