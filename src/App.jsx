import React, { useState } from 'react';
import { ChevronDown, Phone, Globe, Cpu } from 'lucide-react';
import { qaData } from './data';
import riftLogo from './assets/rift-logo.jpg';
import zaloQr from './assets/zalo-qr.jpg';
import './App.css';

function App() {
  const [activeId, setActiveId] = useState(null);

  const toggleAccordion = (id) => {
    setActiveId(activeId === id ? null : id);
  };

  return (
    <div className="app-container">
      {/* Background glow effects */}
      <div className="bg-glow-1"></div>
      <div className="bg-glow-2"></div>

      {/* Header */}
      <header className="header">
        <div className="logo-container">
          <img src={riftLogo} alt="RIFT Logo" style={{ width: '40px', height: 'auto', borderRadius: '8px', objectFit: 'cover' }} />
          <span className="logo-text">RIFT AI</span>
        </div>
        
        <div className="header-contact">
          <a href="tel:0935635788" className="contact-button">
            <Phone size={16} />
            <span>0935 635 788</span>
          </a>
          <a href="https://dautucongngheai.vercel.app/" target="_blank" rel="noopener noreferrer" className="contact-button primary">
            <Globe size={16} />
            <span>Website</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <h1>Giải đáp thắc mắc về <br/><span className="hero-highlight">RIFT Protocol</span></h1>
        <p>Tìm hiểu cách siêu ứng dụng RIFT kết nối trí tuệ nhân tạo, khả năng thực thi tự động và quản trị rủi ro để bảo vệ và phát triển nguồn vốn của bạn.</p>
      </section>

      {/* Q&A Accordion Section */}
      <section className="qa-section">
        <div className="qa-container">
          {qaData.map((item) => (
            <div 
              key={item.id} 
              className={`qa-item ${activeId === item.id ? 'active' : ''}`}
            >
              <div 
                className="qa-question" 
                onClick={() => toggleAccordion(item.id)}
              >
                <h3>{item.id}. {item.question}</h3>
                <ChevronDown className="qa-icon" size={24} />
              </div>
              <div 
                className="qa-answer"
                style={{ 
                  maxHeight: activeId === item.id ? '1000px' : '0' 
                }}
              >
                <div className="qa-answer-inner">
                  {item.answer.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-logo">
            <img src={riftLogo} alt="RIFT Logo" style={{ width: '60px', height: 'auto', borderRadius: '12px', objectFit: 'cover' }} />
            <span className="footer-logo-text">RIFT AI TRADING</span>
          </div>
          
          <div className="footer-contact">
            <div className="footer-contact-item">
              <Phone size={24} color="var(--accent-blue)" />
              <span>Hotline tư vấn</span>
              <a href="tel:0935635788">0935 635 788</a>
            </div>
            
            <div className="footer-contact-item">
              <Globe size={24} color="var(--accent-purple)" />
              <span>Tìm hiểu thêm</span>
              <a href="https://dautucongngheai.vercel.app/" target="_blank" rel="noopener noreferrer">
                dautucongngheai.vercel.app
              </a>
            </div>

            <div className="footer-contact-item" style={{ marginTop: '-10px' }}>
              <img src={zaloQr} alt="Zalo QR Code" style={{ width: '100px', height: '100px', borderRadius: '12px', border: '2px solid var(--glass-border)', background: 'white', padding: '4px' }} />
              <span>Quét mã Zalo</span>
            </div>
          </div>

          <div className="footer-bottom">
            &copy; {new Date().getFullYear()} RIFT AI TRADING. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
