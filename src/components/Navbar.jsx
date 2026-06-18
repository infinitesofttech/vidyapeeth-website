import React, { useState } from 'react';
import { Sun, Moon, Menu, X, Calendar, ChevronDown } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, theme, toggleTheme }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMobileDropdown, setActiveMobileDropdown] = useState(null);
  const [activeMobileSubDropdown, setActiveMobileSubDropdown] = useState(null);

  const navStructure = [
    { id: 'home', label: 'Home' },
    {
      id: 'product-service',
      label: 'Product & Service',
      dropdown: [
        { id: 'pre-schools', label: 'Pre School & Kindergarten' },
        { id: 'primary-secondary', label: 'Primary & Secondary Schools' },
        { id: 'cbse-icse', label: 'CBSE & ICSE Board Schools' },
        { id: 'state-board', label: 'State Board Schools' },
        { id: 'colleges-universities', label: 'Colleges & Universities' },
        { id: 'coaching-centers', label: 'Coaching & Test-Prep Centers' },
        { id: 'campus-management', label: 'Campus Management' },
        { id: 'mobile-app', label: 'Mobile App' }
      ]
    },
    { id: 'about', label: 'About Us' },
    { id: 'pricing', label: 'Pricing' },
    { id: 'contact', label: 'Contact' },
    {
      id: 'resources',
      label: 'Resources',
      dropdown: [
        { id: 'pitch-deck', label: 'Brochures' },
        { id: 'pitch-deck', label: 'Presentation' },
        { id: 'blog', label: 'Blog' }
      ]
    }
  ];

  const handleNavClick = (id, search = '') => {
    if (id === 'industries') {
      setActiveTab('home');
      window.location.hash = '#home';
      setTimeout(() => {
        const el = document.getElementById('target-verticals');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 150);
    } else if (id === 'modules' && search) {
      setActiveTab('modules');
      window.location.hash = `#modules?search=${encodeURIComponent(search)}`;
    } else {
      setActiveTab(id);
      window.location.hash = `#${id}`;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
    setActiveMobileDropdown(null);
    setActiveMobileSubDropdown(null);
  };

  const toggleMobileDropdown = (id) => {
    setActiveMobileDropdown(activeMobileDropdown === id ? null : id);
    setActiveMobileSubDropdown(null);
  };

  const toggleMobileSubDropdown = (id) => {
    setActiveMobileSubDropdown(activeMobileSubDropdown === id ? null : id);
  };

  return (
    <header className="glass-panel" style={{
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      borderRadius: '0 0 var(--border-radius-md) var(--border-radius-md)',
      borderTop: 'none',
      borderLeft: 'none',
      borderRight: 'none',
      backgroundColor: 'var(--glass-bg)',
      transition: 'background-color var(--transition-normal), border-color var(--transition-normal)'
    }}>
      <div className="container" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '80px'
      }}>
        {/* Logo */}
        <div
          onClick={() => handleNavClick('home')}
          style={{
            display: 'flex',
            alignItems: 'center',
            cursor: 'pointer'
          }}
        >
          <img
            src={theme === 'dark' ? '/logo-dark.png' : '/logo-light.png'}
            alt="Vidyapeeth"
            style={{
              height: '80px',
              maxWidth: '220px',
              objectFit: 'contain'
            }}
          />
        </div>

        {/* Desktop Navigation */}
        <nav style={{ display: 'none', gap: '0.5rem', alignItems: 'center' }} className="desktop-nav">
          {navStructure.map((item) => {
            if (item.isMegaMenu) {
              const hasActiveChild = item.megaMenu.some(group =>
                group.items.some(sub => activeTab === sub.id)
              );
              return (
                <div key={item.id} className="nav-dropdown-wrapper" style={{ position: 'relative' }}>
                  <button
                    style={{
                      background: 'transparent',
                      border: 'none',
                      padding: '0.5rem 0.85rem',
                      borderRadius: '6px',
                      fontSize: '0.95rem',
                      fontWeight: 500,
                      color: hasActiveChild ? 'var(--primary)' : 'var(--text-secondary)',
                      cursor: 'pointer',
                      transition: 'all var(--transition-fast)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.25rem',
                      backgroundColor: hasActiveChild ? 'rgba(var(--secondary-rgb), 0.08)' : 'transparent',
                    }}
                    className="nav-dropdown-trigger"
                  >
                    {item.label}
                    <ChevronDown size={14} />
                  </button>

                  {/* Mega Menu Dropdown */}
                  <div className="nav-mega-menu">
                    {item.megaMenu.map((group, groupIdx) => (
                      <div
                        key={groupIdx}
                        style={{
                          gridColumn: group.title === 'Core Modules' ? 'span 2' : 'span 1',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.85rem'
                        }}
                      >
                        <h5 style={{
                          fontSize: '0.8rem',
                          fontWeight: 800,
                          textTransform: 'uppercase',
                          color: 'var(--primary)',
                          letterSpacing: '0.05em',
                          borderBottom: '1px solid var(--border-color)',
                          paddingBottom: '0.5rem',
                          fontFamily: 'var(--font-heading)',
                          margin: 0
                        }}>
                          {group.title}
                        </h5>
                        <div style={{
                          display: 'grid',
                          gridTemplateColumns: group.title === 'Core Modules' ? 'repeat(2, 1fr)' : '1fr',
                          gap: '0.2rem 0.5rem'
                        }}>
                          {group.items.map((subItem, subIdx) => (
                            <button
                              key={subIdx}
                              onClick={() => handleNavClick(subItem.id, subItem.search)}
                              className="dropdown-item"
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.45rem',
                                background: 'transparent',
                                border: 'none',
                                padding: '0.4rem 0.5rem',
                                fontSize: '0.85rem',
                                fontWeight: 500,
                                textAlign: 'left',
                                color: 'var(--text-secondary)',
                                cursor: 'pointer',
                                transition: 'all var(--transition-fast)',
                                borderRadius: '6px',
                                width: '100%'
                              }}
                            >
                              <span style={{ color: 'var(--primary)', fontSize: '0.75rem', fontWeight: 'bold' }}>✦</span>
                              <span>{subItem.label}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            }

            if (item.dropdown) {
              const hasActiveChild = item.dropdown.some(sub => activeTab === sub.id);
              return (
                <div key={item.id} className="nav-dropdown-wrapper" style={{ position: 'relative' }}>
                  <button
                    style={{
                      background: 'transparent',
                      border: 'none',
                      padding: '0.5rem 0.85rem',
                      borderRadius: '6px',
                      fontSize: '0.95rem',
                      fontWeight: 500,
                      color: hasActiveChild ? 'var(--primary)' : 'var(--text-secondary)',
                      cursor: 'pointer',
                      transition: 'all var(--transition-fast)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.25rem',
                      backgroundColor: hasActiveChild ? 'rgba(var(--secondary-rgb), 0.08)' : 'transparent',
                    }}
                    className="nav-dropdown-trigger"
                  >
                    {item.label}
                    <ChevronDown size={14} />
                  </button>

                  {/* Normal Dropdown Menu */}
                  <div className="nav-dropdown-menu">
                    {item.dropdown.map((subItem, subIdx) => (
                      <button
                        key={subIdx}
                        onClick={() => handleNavClick(subItem.id, subItem.search)}
                        className="dropdown-item"
                        style={{
                          display: 'block',
                          width: '100%',
                          background: 'transparent',
                          border: 'none',
                          padding: '0.6rem 1.25rem',
                          fontSize: '0.9rem',
                          fontWeight: 500,
                          textAlign: 'left',
                          color: activeTab === subItem.id ? 'var(--primary)' : 'var(--text-secondary)',
                          cursor: 'pointer',
                          transition: 'all var(--transition-fast)',
                          borderRadius: '4px'
                        }}
                      >
                        {subItem.label}
                      </button>
                    ))}
                  </div>
                </div>
              );
            }

            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  padding: '0.5rem 0.85rem',
                  borderRadius: '6px',
                  fontSize: '0.95rem',
                  fontWeight: 500,
                  color: activeTab === item.id ? 'var(--primary)' : 'var(--text-secondary)',
                  cursor: 'pointer',
                  transition: 'all var(--transition-fast)',
                  backgroundColor: activeTab === item.id ? 'rgba(var(--secondary-rgb), 0.08)' : 'transparent',
                }}
                onMouseEnter={(e) => {
                  if (activeTab !== item.id) {
                    e.target.style.color = 'var(--primary)';
                    e.target.style.backgroundColor = 'rgba(var(--secondary-rgb), 0.03)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeTab !== item.id) {
                    e.target.style.color = 'var(--text-secondary)';
                    e.target.style.backgroundColor = 'transparent';
                  }
                }}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Theme and CTA */}
        <div style={{ display: 'none', alignItems: 'center', gap: '1.25rem' }} className="desktop-actions">
          {/* Single Icon Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
            style={{
              background: 'var(--bg-tertiary)',
              border: '1px solid var(--border-color)',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'var(--primary)',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              boxShadow: 'var(--shadow-sm)'
            }}
            className="theme-toggle-btn"
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          <button
            className="btn btn-primary"
            style={{ padding: '0.65rem 1.25rem', fontSize: '0.9rem' }}
            onClick={() => handleNavClick('demo')}
          >
            <Calendar size={16} />
            Book Live Demo
          </button>
        </div>

        {/* Mobile menu triggers */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }} className="mobile-actions">
          {/* Mobile Single-Icon Theme Toggle */}
          <button
            onClick={toggleTheme}
            title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
            style={{
              background: 'var(--bg-tertiary)',
              border: '1px solid var(--border-color)',
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'var(--primary)',
              transition: 'all 0.3s ease'
            }}
            className="theme-toggle-btn"
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              background: 'var(--bg-tertiary)',
              border: '1px solid var(--border-color)',
              width: '40px',
              height: '40px',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'var(--text-primary)'
            }}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* CSS injection for responsive classes */}
      <style>{`
        @media (min-width: 992px) {
          .desktop-nav { display: flex !important; }
          .desktop-actions { display: flex !important; }
          .mobile-actions button { display: none !important; }
        }
        .nav-dropdown-wrapper:hover .nav-dropdown-menu {
          opacity: 1 !important;
          visibility: visible !important;
          transform: translateX(-50%) translateY(0) !important;
        }
        .nav-dropdown-wrapper:hover .nav-mega-menu {
          opacity: 1 !important;
          visibility: visible !important;
          transform: translateX(-50%) translateY(0) !important;
        }
        .nav-dropdown-wrapper:hover .nav-dropdown-trigger {
          color: var(--primary) !important;
          background-color: rgba(var(--secondary-rgb), 0.03);
        }
        .nav-dropdown-menu {
          position: absolute;
          top: 100%;
          left: 50%;
          transform: translateX(-50%) translateY(10px);
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          border-top: 3px solid var(--primary);
          border-radius: 12px;
          padding: 0.75rem 0.5rem;
          min-width: 220px;
          box-shadow: var(--shadow-lg);
          opacity: 0;
          visibility: hidden;
          transition: opacity 0.25s ease, transform 0.25s ease, visibility 0.25s ease;
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
          z-index: 1001;
        }
        .nav-mega-menu {
          position: absolute;
          top: 100%;
          left: 50%;
          transform: translateX(-50%) translateY(10px);
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          border-top: 3px solid var(--primary);
          border-radius: 16px;
          padding: 1.75rem;
          width: 820px;
          box-shadow: var(--shadow-lg);
          opacity: 0;
          visibility: hidden;
          transition: opacity 0.25s ease, transform 0.25s ease, visibility 0.25s ease;
          display: grid;
          grid-template-columns: 2fr 1fr 1fr;
          gap: 2rem;
          z-index: 1001;
          text-align: left;
        }
        .dropdown-item {
          text-align: left;
        }
        .dropdown-item:hover {
          color: var(--primary) !important;
          background-color: rgba(var(--secondary-rgb), 0.05) !important;
          transform: translateX(3px);
        }
        .theme-toggle-btn:hover {
          transform: scale(1.1) rotate(15deg);
          border-color: var(--primary) !important;
          color: var(--primary) !important;
        }
        .theme-toggle-btn:active {
          transform: scale(0.95);
        }
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="glass-panel" style={{
          position: 'absolute',
          top: '85px',
          left: '10px',
          right: '10px',
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75rem',
          borderRadius: 'var(--border-radius-md)',
          boxShadow: 'var(--shadow-lg)',
          animation: 'slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards',
          maxHeight: '75vh',
          overflowY: 'auto'
        }}>
          {navStructure.map((item) => {
            if (item.isMegaMenu) {
              const isExpanded = activeMobileDropdown === item.id;
              return (
                <div key={item.id} style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
                  <button
                    onClick={() => toggleMobileDropdown(item.id)}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      padding: '0.75rem 1rem',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      fontWeight: 600,
                      textAlign: 'left',
                      color: 'var(--text-secondary)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      cursor: 'pointer',
                      width: '100%'
                    }}
                  >
                    <span>{item.label}</span>
                    <ChevronDown size={16} style={{ transform: isExpanded ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
                  </button>
                  {isExpanded && (
                    <div style={{
                      paddingLeft: '1.25rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.5rem',
                      marginTop: '0.25rem',
                      borderLeft: '2px solid var(--border-color)',
                      marginLeft: '1.5rem'
                    }}>
                      {item.megaMenu.map((group, groupIdx) => {
                        const isSubExpanded = activeMobileSubDropdown === `${item.id}-${groupIdx}`;
                        return (
                          <div key={groupIdx} style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
                            <button
                              onClick={() => toggleMobileSubDropdown(isSubExpanded ? null : `${item.id}-${groupIdx}`)}
                              style={{
                                background: 'transparent',
                                border: 'none',
                                padding: '0.5rem 0.75rem',
                                borderRadius: '6px',
                                fontSize: '0.9rem',
                                fontWeight: 700,
                                textAlign: 'left',
                                color: 'var(--text-primary)',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                cursor: 'pointer',
                                width: '100%'
                              }}
                            >
                              <span>{group.title}</span>
                              <ChevronDown size={14} style={{ transform: isSubExpanded ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
                            </button>
                            {isSubExpanded && (
                              <div style={{
                                paddingLeft: '1rem',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '0.35rem',
                                marginTop: '0.2rem',
                                borderLeft: '1px dashed var(--border-color)',
                                marginLeft: '1rem'
                              }}>
                                {group.items.map((subItem, subIdx) => (
                                  <button
                                    key={subIdx}
                                    onClick={() => handleNavClick(subItem.id, subItem.search)}
                                    style={{
                                      background: 'transparent',
                                      border: 'none',
                                      padding: '0.45rem 0.75rem',
                                      borderRadius: '6px',
                                      fontSize: '0.85rem',
                                      fontWeight: 500,
                                      textAlign: 'left',
                                      color: 'var(--text-secondary)',
                                      cursor: 'pointer'
                                    }}
                                  >
                                    ✦ {subItem.label}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }

            if (item.dropdown) {
              const isExpanded = activeMobileDropdown === item.id;
              return (
                <div key={item.id} style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
                  <button
                    onClick={() => toggleMobileDropdown(item.id)}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      padding: '0.75rem 1rem',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      fontWeight: 600,
                      textAlign: 'left',
                      color: 'var(--text-secondary)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      cursor: 'pointer',
                      width: '100%'
                    }}
                  >
                    <span>{item.label}</span>
                    <ChevronDown size={16} style={{ transform: isExpanded ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
                  </button>
                  {isExpanded && (
                    <div style={{
                      paddingLeft: '1.25rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.4rem',
                      marginTop: '0.25rem',
                      borderLeft: '2px solid var(--border-color)',
                      marginLeft: '1.5rem'
                    }}>
                      {item.dropdown.map((subItem, subIdx) => (
                        <button
                          key={subIdx}
                          onClick={() => handleNavClick(subItem.id)}
                          style={{
                            background: 'transparent',
                            border: 'none',
                            padding: '0.5rem 1rem',
                            borderRadius: '6px',
                            fontSize: '0.9rem',
                            fontWeight: 500,
                            textAlign: 'left',
                            color: activeTab === subItem.id ? 'var(--primary)' : 'var(--text-secondary)',
                            backgroundColor: activeTab === subItem.id ? 'rgba(var(--secondary-rgb), 0.08)' : 'transparent',
                            cursor: 'pointer'
                          }}
                        >
                          {subItem.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  padding: '0.75rem 1rem',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontWeight: 600,
                  textAlign: 'left',
                  color: activeTab === item.id ? 'var(--primary)' : 'var(--text-secondary)',
                  backgroundColor: activeTab === item.id ? 'rgba(var(--secondary-rgb), 0.08)' : 'transparent',
                  cursor: 'pointer'
                }}
              >
                {item.label}
              </button>
            );
          })}
          <div style={{ height: '1px', backgroundColor: 'var(--border-color)', margin: '0.5rem 0' }} />
          <button
            className="btn btn-primary"
            style={{ width: '100%', padding: '0.85rem' }}
            onClick={() => handleNavClick('demo')}
          >
            <Calendar size={18} />
            Book Live Demo
          </button>
        </div>
      )}
    </header>
  );
}

