const Footer = () => {
    const columnTitleStyle = {
      color: '#0A0A0A',
      fontSize: '14px',
      fontWeight: '600',
      marginBottom: '16px',
      fontFamily: "'Inter', sans-serif"
    };
  
    const linkStyle = {
      color: '#717182',
      fontSize: '13px',
      textDecoration: 'none',
      display: 'block',
      marginBottom: '8px',
      fontFamily: "'Inter', sans-serif"
    };
  
    return (
      <footer style={{
        backgroundColor: '#ffffff',
        padding: '40px 80px 20px 80px',
        borderTop: '1px solid #F5F5F5',
        marginTop: 'auto'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.2fr 1fr 2fr', 
          gap: '20px',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          
          <div>
            <div style={columnTitleStyle}>About</div>
            <a href="#" style={linkStyle}>About Us</a>
            <a href="#" style={linkStyle}>Careers</a>
            <a href="#" style={linkStyle}>Press</a>
          </div>
  
          <div>
            <div style={columnTitleStyle}>Support</div>
            <a href="#" style={linkStyle}>Contact</a>
            <a href="#" style={linkStyle}>FAQ</a>
          </div>
  
          <div>
            <div style={columnTitleStyle}>Legal</div>
            <a href="#" style={linkStyle}>Privacy Policy</a>
            <a href="#" style={linkStyle}>Terms of Service</a>
            <a href="#" style={linkStyle}>Returns</a>
          </div>
  
          <div>
            <div style={columnTitleStyle}>Newsletter</div>
            <p style={{ color: '#717182', fontSize: '13px', marginBottom: '12px' }}>
              Subscribe for exclusive deals
            </p>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input 
                type="email" 
                placeholder="Email" 
                style={{ 
                  flex: 1,
                  padding: '10px 14px', 
                  borderRadius: '8px', 
                  border: 'none', 
                  backgroundColor: '#F3F4F6', 
                  fontSize: '14px'
                }} 
              />
              <button style={{ 
                padding: '10px 20px', 
                backgroundColor: '#0A0A0A', 
                color: '#fff', 
                border: 'none', 
                borderRadius: '8px', 
                fontSize: '14px',
                fontWeight: '500',
                cursor: 'pointer'
              }}>
                Subscribe
              </button>
            </div>
          </div>
        </div>
  
        <div style={{ 
          textAlign: 'center', 
          marginTop: '60px', 
          color: '#717182', 
          fontSize: '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '4px',
          fontFamily: "'Inter', sans-serif"
        }}>
          <span>©</span> 2026 TechStore. All rights reserved.
        </div>
      </footer>
    );
  };
  
  export default Footer;