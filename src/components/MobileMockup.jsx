import React from 'react';

export default function MobileMockup({ children, platform = 'ios' }) {
  return (
    <div style={{
      width: '300px',
      height: '550px',
      borderRadius: '40px',
      border: '12px solid #1e293b',
      background: '#090d16',
      position: 'relative',
      boxShadow: 'var(--shadow-lg), 0 0 0 4px #475569',
      margin: '0 auto',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      fontFamily: 'var(--font-sans)',
      userSelect: 'none'
    }}>
      {/* Notch */}
      {platform === 'ios' ? (
        <div style={{
          width: '140px',
          height: '24px',
          background: '#1e293b',
          borderRadius: '0 0 16px 16px',
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 10,
          display: 'flex',
          justifyContent: 'space-between',
          padding: '4px 12px 0 12px',
          color: 'white',
          fontSize: '10px'
        }}>
          <span style={{ fontSize: '9px', fontWeight: 'bold' }}>9:41</span>
          <div style={{ display: 'flex', gap: '4px' }}>
            <span style={{ fontSize: '8px' }}>📶</span>
            <span style={{ fontSize: '8px' }}>🔋</span>
          </div>
        </div>
      ) : (
        <div style={{
          height: '24px',
          background: '#0f172a',
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0 16px',
          color: '#94a3b8',
          fontSize: '10px',
          position: 'absolute',
          top: 0,
          left: 0,
          zIndex: 10
        }}>
          <span>10:30 AM</span>
          <div style={{ display: 'flex', gap: '6px' }}>
            <span>📶</span>
            <span>LTE</span>
            <span>🔋 85%</span>
          </div>
        </div>
      )}

      {/* Screen Viewport */}
      <div style={{
        flex: 1,
        marginTop: '24px',
        background: 'var(--bg-primary)',
        overflowY: 'auto',
        overflowX: 'hidden',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        paddingBottom: '20px'
      }} className="mobile-viewport">
        {children}
      </div>

      {/* Bottom Bar indicator for iOS */}
      {platform === 'ios' && (
        <div style={{
          width: '120px',
          height: '5px',
          borderRadius: '10px',
          backgroundColor: '#94a3b8',
          position: 'absolute',
          bottom: '8px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 10
        }} />
      )}

      {/* CSS adjustments to hide scrollbars inside phone screen */}
      <style>{`
        .mobile-viewport::-webkit-scrollbar {
          width: 0px !important;
          background: transparent !important;
        }
      `}</style>
    </div>
  );
}
