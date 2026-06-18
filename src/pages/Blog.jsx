import React, { useState } from 'react';
import { BookOpen, Search, X, Calendar, User, Clock } from 'lucide-react';

export default function Blog() {
  const [activeArticle, setActiveArticle] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const articles = [
    {
      id: 1,
      title: 'School Digital Transformation: A Strategy Guide',
      category: 'Transformation',
      date: 'June 10, 2026',
      readTime: '6 min read',
      summary: 'How modern educational leaders replace legacy desk registers with modular cloud environments without experiencing campus downtimes.',
      content: `
        Modern educational institutions are entering a new phase of digital integration. Many administrators recognize that relying on fragmented paper logs, desktop directories, and separate billing apps introduces major security and operational gaps. 

        In this comprehensive guide, we map out the 3 stages of digitizing your campus:
        
        1. Central Database Consolidation: Move student rosters, parent contacts, and fee invoicing registers into a single encrypted cloud database.
        
        2. Biometric and Portal Integrations: Deploy RFID access gates, biometric staff logs, and parent communication apps to capture data automatically on-site.
        
        3. Advanced Analytical Reporting: Utilize executive dashboards to forecast quarterly fee collection rates and student attrition curves.
        
        By following this structured roadmap, school trustees can reduce administrative workloads, minimize billing discrepancies, and provide parents with real-time transit and grading reports.
      `
    },
    {
      id: 2,
      title: '5 Crucial Benefits of School ERP Software',
      category: 'Benefits',
      date: 'May 28, 2026',
      readTime: '4 min read',
      summary: 'Exploring the immediate returns on investment when unifying student files, fee ledgers, and staff databases.',
      content: `
        Why are leading schools shifting to unified SaaS platforms? The answer is simple: efficiency.
        
        Here are the 5 immediate benefits of running Vidyapeeth School ERP:
        
        - Zero Fee Leakage: Automating online gateway reconciliations and sending automated WhatsApp fee alerts drastically reduces outstanding balances.
        
        - 10+ Hours Saved Weekly: Class teachers save significant administrative hours when grading exams and taking attendance registries online.
        
        - Secure Document Vaults: Uploading digital student profiles, medical certificates, and transcripts in an encrypted AWS cloud database eliminates desk paperwork.
        
        - Real-Time Fleet Tracking: Parents get live updates on school bus locations, eliminating blind bus-stop waits and reducing transit inquiries.
        
        - Consolidated Board Reports: Administrators generate CBSE/ICSE-compliant grade sheets and export tax-compliant payroll calculations with a single click.
      `
    },
    {
      id: 3,
      title: 'The Role of AI in Classroom Grading and Operations',
      category: 'AI in Education',
      date: 'May 14, 2026',
      readTime: '8 min read',
      summary: 'Understanding how machine learning dashboards help teachers predict student performance limits and target early academic interventions.',
      content: `
        Artificial intelligence is no longer restricted to laboratory research. In modern school ERP frameworks, AI algorithms act as administrative assistants to teachers and principals.
        
        Vidyapeeth ERP leverages analytical reporting to:
        
        - Predict Student GPA Curves: By auditing historical term-wise grades, the algorithm flags students who might require academic counseling or extra support.
        
        - Auto-Allocate Substitutions: If a teacher files a sick leave notice, the system automatically checks qualifications and schedules matching available educators.
        
        - Optimize Transport Routes: Analyze student densities to adjust bus stops, reduce average travel times, and minimize fuel costs.
        
        Adopting these smart integrations empowers school leaders to make proactive decisions instead of reactively handling crises.
      `
    },
    {
      id: 4,
      title: 'Eliminating Absences with Attendance Automation',
      category: 'Automation',
      date: 'April 26, 2026',
      readTime: '5 min read',
      summary: 'How smart RFID gates and biometric registers instantly alert parent smartphones regarding student arrivals.',
      content: `
        Daily attendance markers are a primary source of classroom disruption. Taking 10 minutes to call out rosters in every period wastes valuable instructional time.
        
        Vidyapeeth ERP introduces physical automation:
        
        - RFID Smart Gates: Students tap cards on entry, which registers their attendance state instantly in the main database.
        
        - Automated Push notifications: If a student does not check in by 09:00 AM, the parent receives a WhatsApp warning alert.
        
        - Biometric Integration: Staff and senior students log attendances via fingerprint scanners to verify check-ins.
        
        Automating this workflow ensures absolute record accuracy and enhances student security on campus.
      `
    },
    {
      id: 5,
      title: 'Rebuilding Parent Communication in the Digital Age',
      category: 'Communication',
      date: 'March 18, 2026',
      readTime: '5 min read',
      summary: 'Moving away from paper circulars and SMS alerts toward secure native push notifications and WhatsApp API triggers.',
      content: `
        Traditional parent communication methods—such as printed diaries, manual phone trees, or email newsletters—are outdated. Parents expect instant, accessible updates regarding their child\'s progress.
        
        A successful communication framework includes:
        
        - Secure Parent Portals: A single application where parents can view grades, invoices, GPS status, and timetables.
        
        - WhatsApp Integration: Deliver high-priority alerts directly to the parent\'s WhatsApp chat screen.
        
        - Dedicated Teacher Chat: A monitored gateway that allows parents to consult teachers without exposing personal contact numbers.
        
        This structural transparency improves parent satisfaction ratings and strengthens the parent-teacher-student loop.
      `
    }
  ];

  const filteredArticles = articles.filter(art => 
    art.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    art.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
    art.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="animate-fade-in container" style={{ padding: '6rem 2rem' }}>
      
      {/* Header */}
      <div className="section-title-wrapper" style={{ marginBottom: '4rem' }}>
        <span className="badge">EdTech Articles</span>
        <h1 className="section-title">Educational Technology Insights</h1>
        <p className="section-subtitle">
          Read articles on school digital transformation, automated parent-teacher loops, AI grading dashboards, and campus security.
        </p>
      </div>

      {/* Search */}
      <div style={{
        position: 'relative',
        width: '100%',
        maxWidth: '400px',
        margin: '0 auto 3.5rem auto'
      }}>
        <Search size={16} style={{
          position: 'absolute',
          left: '12px',
          top: '50%',
          transform: 'translateY(-50%)',
          color: 'var(--text-muted)'
        }} />
        <input
          type="text"
          placeholder="Search articles by title or keyword..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            width: '100%',
            padding: '0.75rem 1rem 0.75rem 2.25rem',
            borderRadius: '6px',
            border: '1px solid var(--border-color)',
            background: 'var(--bg-secondary)',
            color: 'var(--text-primary)',
            fontSize: '0.85rem'
          }}
        />
      </div>

      {/* Grid */}
      {filteredArticles.length > 0 ? (
        <div className="grid-3" style={{ gap: '2rem' }}>
          {filteredArticles.map((art) => (
            <div 
              key={art.id} 
              className="glass-card" 
              onClick={() => setActiveArticle(art)}
              style={{
                textAlign: 'left',
                display: 'flex',
                flexDirection: 'column',
                cursor: 'pointer',
                transition: 'all var(--transition-fast)'
              }}
            >
              <span style={{
                alignSelf: 'flex-start',
                padding: '2px 10px',
                borderRadius: '4px',
                backgroundColor: 'rgba(var(--secondary-rgb), 0.08)',
                color: 'var(--primary)',
                fontSize: '0.75rem',
                fontWeight: 'bold',
                marginBottom: '1rem',
                textTransform: 'uppercase'
              }}>{art.category}</span>
              
              <h3 style={{
                fontSize: '1.25rem',
                fontWeight: 800,
                fontFamily: 'var(--font-heading)',
                color: 'var(--text-primary)',
                marginBottom: '0.75rem',
                lineHeight: '1.3'
              }}>
                {art.title}
              </h3>
              
              <p style={{
                fontSize: '0.85rem',
                color: 'var(--text-secondary)',
                marginBottom: '1.5rem',
                flex: 1
              }}>
                {art.summary}
              </p>

              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '0.75rem',
                color: 'var(--text-muted)',
                borderTop: '1px solid var(--border-color)',
                paddingTop: '1rem'
              }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Calendar size={12} /> {art.date}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={12} /> {art.readTime}</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{
          textAlign: 'center',
          padding: '4rem',
          color: 'var(--text-secondary)',
          background: 'var(--bg-secondary)',
          border: '1px dashed var(--border-color)',
          borderRadius: '12px'
        }}>
          No articles found matching your search. Try another keyword.
        </div>
      )}

      {/* Article Modal Reader */}
      {activeArticle && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.6)',
          zIndex: 2000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem'
        }}>
          <div className="glass-panel animate-slide-up" style={{
            maxWidth: '700px',
            width: '100%',
            maxHeight: '85vh',
            overflowY: 'auto',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--border-radius-lg)',
            padding: '2.5rem',
            textAlign: 'left',
            boxShadow: 'var(--shadow-lg)',
            position: 'relative'
          }}>
            <button 
              onClick={() => setActiveArticle(null)}
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                background: 'var(--bg-tertiary)',
                border: '1px solid var(--border-color)',
                color: 'var(--text-primary)',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <X size={18} />
            </button>

            <span style={{
              display: 'inline-block',
              padding: '2px 10px',
              borderRadius: '4px',
              backgroundColor: 'rgba(var(--secondary-rgb), 0.08)',
              color: 'var(--primary)',
              fontSize: '0.75rem',
              fontWeight: 'bold',
              marginBottom: '1rem',
              textTransform: 'uppercase'
            }}>{activeArticle.category}</span>

            <h2 style={{
              fontSize: '1.8rem',
              fontWeight: 800,
              fontFamily: 'var(--font-heading)',
              color: 'var(--text-primary)',
              marginBottom: '0.5rem',
              lineHeight: '1.25'
            }}>
              {activeArticle.title}
            </h2>

            <div style={{
              display: 'flex',
              gap: '1.5rem',
              fontSize: '0.8rem',
              color: 'var(--text-muted)',
              marginBottom: '2rem',
              borderBottom: '1px solid var(--border-color)',
              paddingBottom: '1rem'
            }}>
              <span>📅 {activeArticle.date}</span>
              <span>⏱️ {activeArticle.readTime}</span>
              <span>✍️ EdTech Editorial</span>
            </div>

            <div style={{
              fontSize: '0.95rem',
              lineHeight: '1.75',
              color: 'var(--text-secondary)',
              whiteSpace: 'pre-line'
            }}>
              {activeArticle.content}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
