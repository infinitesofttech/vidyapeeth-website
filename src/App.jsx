import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Modules from './pages/Modules';
import MobileApp from './pages/MobileApp';
import Industries from './pages/Industries';
import Demo from './pages/Demo';
import Pricing from './pages/Pricing';
import Clients from './pages/Clients';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import PitchDeck from './pages/PitchDeck';
import PreSchoolsPage from './pages/PreSchoolsPage';
import PrimarySecondarySchoolsPage from './pages/PrimarySecondarySchoolsPage';
import CbseIcsePage from './pages/CbseIcsePage';
import StateBoardPage from './pages/StateBoardPage';
import CollegesUniversitiesPage from './pages/CollegesUniversitiesPage';
import CoachingCentersPage from './pages/CoachingCentersPage';
import CampusManagementPage from './pages/CampusManagementPage';

import './App.css';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [theme, setTheme] = useState(() => {
    // Check local storage or defaults to light
    const savedTheme = localStorage.getItem('vidyapeeth-theme');
    return savedTheme || 'light';
  });

  // Handle Hash routing on load & hashchange events
  useEffect(() => {
    const handleHashChange = () => {
      const fullHash = window.location.hash.replace('#', '');
      const [hash, queryStr] = fullHash.split('?');
      const validTabs = [
        'home', 'about', 'modules', 'mobile-app', 'pricing', 'clients', 'blog', 'contact', 'pitch-deck', 'demo',
        'pre-schools', 'primary-secondary', 'cbse-icse', 'state-board', 'colleges-universities', 'coaching-centers', 'campus-management'
      ];
      if (hash && validTabs.includes(hash)) {
        setActiveTab(hash);
      } else {
        setActiveTab('home');
        window.location.hash = '#home';
      }
    };

    // Initialize routing on first mount
    handleHashChange();

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Update theme data attribute on root HTML tag
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('vidyapeeth-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const renderActivePage = () => {
    switch (activeTab) {
      case 'home':
        return <Home setActiveTab={setActiveTab} />;
      case 'about':
        return <About />;
      case 'modules': {
        const fullHash = window.location.hash.replace('#', '');
        const [_, queryStr] = fullHash.split('?');
        const urlParams = new URLSearchParams(queryStr || '');
        const search = urlParams.get('search') || '';
        const id = urlParams.get('id') || '';
        return <Modules initialSearch={search} initialSelectedModuleId={id} />;
      }
      case 'mobile-app':
        return <MobileApp />;
      case 'pricing':
        return <Pricing />;
      case 'clients':
        return <Clients />;
      case 'blog':
        return <Blog />;
      case 'contact':
        return <Contact />;
      case 'pitch-deck':
        return <PitchDeck />;
      case 'demo':
        return <Demo />;
      case 'pre-schools':
        return <PreSchoolsPage />;
      case 'primary-secondary':
        return <PrimarySecondarySchoolsPage />;
      case 'cbse-icse':
        return <CbseIcsePage />;
      case 'state-board':
        return <StateBoardPage />;
      case 'colleges-universities':
        return <CollegesUniversitiesPage />;
      case 'coaching-centers':
        return <CoachingCentersPage />;
      case 'campus-management':
        return <CampusManagementPage />;
      default:
        return <Home setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100vh',
      backgroundColor: 'var(--bg-primary)',
      color: 'var(--text-primary)',
      transition: 'background-color var(--transition-normal), color var(--transition-normal)'
    }}>
      {/* Dynamic Industry Highlight bar */}
      <div style={{
        background: 'linear-gradient(90deg, var(--primary) 0%, var(--secondary) 100%)',
        color: 'white',
        fontSize: '0.8rem',
        fontWeight: 600,
        padding: '0.45rem 1rem',
        textAlign: 'center',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '0.5rem',
        userSelect: 'none'
      }}>
        <span>📢</span>
        <span>Special Onboarding Offer: Up to 20% discount on multi-branch annual agreements!</span>
        <button 
          onClick={() => {
            setActiveTab('demo');
            window.location.hash = '#demo';
          }}
          style={{
            background: 'white',
            border: 'none',
            color: 'var(--primary)',
            padding: '2px 8px',
            borderRadius: '4px',
            fontSize: '0.7rem',
            fontWeight: 'bold',
            cursor: 'pointer',
            marginLeft: '0.5rem'
          }}
        >
          Book Now
        </button>
      </div>

      {/* Header Sticky Navbar */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        theme={theme} 
        toggleTheme={toggleTheme} 
      />

      {/* Page Content Viewport */}
      <main style={{ flex: '1 0 auto' }}>
        <div style={{ paddingBottom: '3rem' }}>
          {renderActivePage()}
        </div>
        
        {/* Render Industries mapping block as a standard sectional helper on non-industries pages */}
        {activeTab !== 'contact' && activeTab !== 'pitch-deck' && activeTab !== 'demo' && (
          <section style={{ borderTop: '1px solid var(--border-color)' }}>
            <Industries showModulesAndFaq={activeTab === 'home'} />
          </section>
        )}
      </main>

      {/* Shared Footer component */}
      <Footer setActiveTab={setActiveTab} theme={theme} />
    </div>
  );
}
