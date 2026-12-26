import logo from '../assets/images/deco-logo.svg';
import logoDecoration from '../assets/images/deco-logo-group.svg';
import featureInterfaceDesignText from '../assets/images/feature-interface-design-text.svg';
import featureSoftwareDevelopmentText from '../assets/images/feature-software-development-text.svg';
import '../assets/css/global.css';

const Home = () => {
  return (
    <div
      className="section"
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        display: 'flex',
        flexDirection: 'column',
        padding: '20px',
      }}
    >
      <h1 className="visually-hidden">Ms.300K 工作室 | AI 企業落地・自動化・系統客製化</h1>
      <div style={{ position: 'relative', width: 'fit-content' }}>
        <img style={{ width: '30vw' }} src={logo} alt="logo" />
        <img
          src={logoDecoration}
          alt="logo decoration"
          style={{
            width: '20vw',
            position: 'absolute',
            top: 0,
            left: 0,
            transition: 'max-width .5s, margin-top .5s, opacity .5s',
          }}
        />
        <img
          src={featureInterfaceDesignText}
          alt="interface design"
          className="home-feature home-feature-design"
          style={{ width: '20vw', position: 'absolute' }}
        />
        <img
          src={featureSoftwareDevelopmentText}
          alt="software development"
          className="home-feature home-feature-dev"
          style={{ width: '20vw', position: 'absolute' }}
        />
      </div>
    </div>
  );
};

export default Home;
