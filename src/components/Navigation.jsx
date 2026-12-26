import { useEffect, useRef } from 'react';
import logo from '../assets/images/k-logo.svg';
import textLogo from '../assets/images/landing-logo.svg';
function Navigation({ scrollToSection, homeRef, aiRef, casesRef, serviceRef, faqRef, historyRef }) {
  const navRef = useRef(null);

  // The buttons wrap on narrow screens, so sections read the real height for their scroll-margin-top.
  useEffect(() => {
    const nav = navRef.current;
    const observer = new ResizeObserver(() => {
      document.documentElement.style.setProperty('--nav-height', `${Math.ceil(nav.getBoundingClientRect().height)}px`);
    });
    observer.observe(nav, { box: 'border-box' });
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      ref={navRef}
      style={{
        position: 'fixed',
        top: 0,
        zIndex: 100,
        // width: '80%',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '10px 20px',
        width: 'calc(100% - 4rem)',
        maxWidth: '1280px',
        backgroundColor: '#fff', // Add background color as needed
        margin: '0 auto',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)', // Optional shadow for better appearance
      }}
    >
      <div className="logo-container">
        <img
          className="mobile-logo"
          src={logo}
          alt="Company Logo"
          style={{ height: '40px', marginRight: '10px' }}
        />
        <img
          className="desktop-logo"
          src={textLogo}
          alt="Company Logo"
          style={{ height: '20px', marginRight: '10px' }}
        />
      </div>

      <div className="nav-buttons">
        <button
          onClick={() => scrollToSection(homeRef)}
          style={{
            color: '#1edda0',
            border: 'none',
            background: 'none',
            cursor: 'pointer',
            outline: 'none',
          }}
        >
          首頁
        </button>
        <button
          onClick={() => scrollToSection(aiRef)}
          style={{
            color: '#1edda0',
            border: 'none',
            background: 'none',
            cursor: 'pointer',
            outline: 'none',
          }}
        >
          AI 落地
        </button>
        <button
          onClick={() => scrollToSection(casesRef)}
          style={{
            color: '#1edda0',
            border: 'none',
            background: 'none',
            cursor: 'pointer',
            outline: 'none',
          }}
        >
          案例
        </button>
        <button
          onClick={() => scrollToSection(serviceRef)}
          style={{
            color: '#1edda0',
            border: 'none',
            background: 'none',
            cursor: 'pointer',
            outline: 'none',
          }}
        >
          服務
        </button>
        <button
          onClick={() => scrollToSection(faqRef)}
          style={{
            color: '#1edda0',
            border: 'none',
            background: 'none',
            cursor: 'pointer',
            outline: 'none',
          }}
        >
          FAQ
        </button>
        <button
          onClick={() => scrollToSection(historyRef)}
          style={{
            color: '#1edda0',
            border: 'none',
            background: 'none',
            cursor: 'pointer',
            outline: 'none',
          }}
        >
          經歷
        </button>
      </div>
    </nav>
  );
}

export default Navigation;
