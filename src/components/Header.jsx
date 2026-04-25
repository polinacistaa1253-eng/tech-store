const Header = () => {
    const navButtonStyle = (isActive) => ({
      border: 'none',
      background: 'none',
      fontSize: '13px',
      fontWeight: isActive ? '600' : '400',
      color: isActive ? '#0A0A0A' : '#717182',
      cursor: 'pointer',
      padding: '0 4px',
      fontFamily: "'Inter', sans-serif"
    });
  
    return (
      <header style={{
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        backgroundColor: '#ffffff',
        borderBottom: '1px solid #F5F5F5',
        padding: '0 80px',
        height: '60px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        boxSizing: 'border-box'
      }}>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <div style={{ 
            fontFamily: "'Inter', sans-serif",
            fontSize: '24px',
            fontWeight: '500',
            lineHeight: '32px',
            letterSpacing: '-0.6px',
            color: '#0A0A0A',
            cursor: 'pointer'
          }}>
            TechStore
          </div>
  
          <nav style={{ display: 'flex', gap: '12px', marginTop: '2px' }}>
            <button style={navButtonStyle(true)}>TV</button>
            <button style={navButtonStyle(false)}>Phone</button>
            <button style={navButtonStyle(false)}>Laptop</button>
          </nav>
        </div>
  
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <div style={{ cursor: 'pointer', display: 'flex' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0A0A0A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
          </div>
  
          <div style={{ cursor: 'pointer', display: 'flex' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0A0A0A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
          </div>
        </div>
  
      </header>
    );
  };
  
  export default Header;