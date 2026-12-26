/* global __BUILD_YEAR__ */
import { useRef, useSyncExternalStore } from 'react';
import Home from './components/Home';
import History from './components/History';
import Service from './components/Service';
import AIService from './components/AIService';
import Cases from './components/Cases';
import Faq from './components/Faq';
import Navigation from './components/Navigation';
import './App.css';

// 添加 Footer 組件
const subscribeNever = () => () => {};

function Footer() {
  // Hydrate with the build year, then show the visitor's current year.
  const year = useSyncExternalStore(
    subscribeNever,
    () => new Date().getFullYear(),
    () => __BUILD_YEAR__,
  );

  return (
    <footer
      style={{
        backgroundColor: '#333',
        color: 'white',
        padding: '20px 0',
        textAlign: 'center',
      }}
    >
      <div>
        {/* <h3>聯絡資訊</h3> */}
        <p>電話：0989187330</p>
        <p>電子郵件：ms300kstudio@gmail.com</p>
        {/* <p>地址：台北市某區某路123號</p> */}
      </div>
      <div style={{ marginTop: '20px' }}>
        <p>© {year} 柏康工作室 Ms.300K. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

function App() {
  const homeRef = useRef(null);
  const aiRef = useRef(null);
  const casesRef = useRef(null);
  const serviceRef = useRef(null);
  const faqRef = useRef(null);
  const historyRef = useRef(null);

  const scrollToSection = (ref) => {
    ref.current.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Navigation
        scrollToSection={scrollToSection}
        homeRef={homeRef}
        aiRef={aiRef}
        casesRef={casesRef}
        serviceRef={serviceRef}
        faqRef={faqRef}
        historyRef={historyRef}
      />

      <div id="home" ref={homeRef} style={{ minHeight: '100vh' }}>
        <Home />
      </div>

      <div id="ai" ref={aiRef} style={{ minHeight: '100vh' }}>
        <AIService />
      </div>

      <div id="cases" ref={casesRef} style={{ minHeight: '100vh' }}>
        <Cases />
      </div>

      <div id="service" ref={serviceRef} style={{ minHeight: '100vh' }}>
        <Service />
      </div>

      <div id="faq" ref={faqRef} style={{ minHeight: '100vh' }}>
        <Faq />
      </div>

      <div id="history" ref={historyRef} style={{ minHeight: '100vh' }}>
        <History />
      </div>

      <Footer />
    </>
  );
}

export default App;
