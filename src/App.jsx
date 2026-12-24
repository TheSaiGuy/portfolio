import React, { useState, useEffect, useRef } from 'react';
import { HashRouter as Router, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom';
import LightPillar from './components/LightPillar';
import GlassTabNav from './components/GlassTabNav';
import BorderGlow from './components/BorderGlow';
import GradientText from './components/GradientText';
import { LiquidMetalButton } from './shaders/liquid-metal-button/LiquidMetalButton';
import ProfileCard from './components/ProfileCard';
import LineSidebar from './components/LineSidebar';
import profileImg from './assets/profile.png';
import resumePdf from './assets/SaiResumeSep2026_Gen_.pdf';
import './App.css';
import './shaders/threeui.css';

const projects = [
  {
    id: 'cold-spray',
    title: 'Cold Spray Development',
    description: 'Inert gas shrouding system to minimize oxygen contamination.',
  },
  {
    id: 'pca-cfd',
    title: 'Engines & Nozzles',
    description: 'Thermodynamic analysis script and plug nozzle design for a jet engine.',
  },
  {
    id: 'grounds-fluids',
    title: 'Grounds Fluids System',
    description: 'P&ID for high-pressure gaseous nitrogen handling for rocket testing.',
  },
  {
    id: 'launch-lugs',
    title: 'Launch Lugs Design',
    description: 'Dual-pin rail departure mechanism and clearance analysis.',
  },
  {
    id: 'project-5',
    title: 'Project 5',
    description: 'Details coming soon.',
  }
];

const NAV_TABS = [
  { id: 'about', label: 'About Me' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' }
];

function Home() {
  const [activeSection, setActiveSection] = useState('about');
  const navLockRef = useRef(0);

  const sections = ['about', 'projects', 'contact'];

  useEffect(() => {
    const handleScroll = () => {
      if (Date.now() < navLockRef.current) return;
      let current = 'about';
      // Find the last section whose top is at or above the middle of the viewport
      for (const sec of sections) {
        const element = document.getElementById(sec);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= window.innerHeight / 3) {
            current = sec;
          }
        }
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = 'contact';
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    // Trigger once on mount
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSelectSection = (id) => {
    setActiveSection(id);
    navLockRef.current = Date.now() + 800;
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1, pointerEvents: 'none', backgroundColor: '#09090b' }}>
        <LightPillar
          topColor="#ebad0f"
          bottomColor="#2b89cb"
          intensity={1.0}
          rotationSpeed={0.4}
          glowAmount={0.002}
          pillarWidth={3.0}
          pillarHeight={0.5}
          noiseIntensity={0.5}
          pillarRotation={43}
          interactive={false}
          mixBlendMode="normal"
          quality="medium"
        />
      </div>

      <GlassTabNav
        tabs={NAV_TABS}
        activeId={activeSection}
        onSelect={handleSelectSection}
      />

      <div className="portfolio-container" style={{ position: 'relative', zIndex: 1 }}>
        
        {/* About Me Section */}
        <section id="about" className="section-container">
          <div className="hero-content">
            <div className="hero-text">
              <p className="hero-greeting">Hi I am</p>
              <h1>Saipranav<br/>Telidevarapalli</h1>
              <h2 className="hero-subtitle">Aerospace Engineering</h2>
              
              <div className="hero-buttons">
                <a href="https://www.linkedin.com/in/sai-telidevarapalli" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ textDecoration: 'none' }}>
                  LinkedIn
                </a>
                <a href={resumePdf} target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ textDecoration: 'none' }}>
                  Resume
                </a>
              </div>
            </div>
            <div className="hero-image-placeholder">
              <ProfileCard
                name=""
                title=""
                handle="saipranav"
                status="Open to Work"
                contactText="Email Me"
                avatarUrl={profileImg}
                showUserInfo={false}
                enableTilt={true}
                enableMobileTilt={false}
                onContactClick={() => window.open('mailto:sai.telidev@gmail.com')}
                behindGlowEnabled={true}
                backContent={
                  <div className="pc-back-content">
                    <div className="pc-back-header">
                      <span className="pc-back-eyebrow">EXPERIENCE</span>
                      <span className="pc-back-edu">Georgia Tech · BS/MS AE</span>
                    </div>
                    <div className="pc-back-accent" />
                    <div className="pc-exp-list">
                      <div className="pc-exp-item">
                        <div className="pc-exp-top">
                          <span className="pc-exp-org">Relativity Space</span>
                          <span className="pc-exp-date">2026</span>
                        </div>
                        <div className="pc-exp-role">Mechanical Engineer Intern</div>
                        <div className="pc-exp-desc">Cold spray AM &amp; nozzle CFD; cut oxygen pickup by 70%.</div>
                      </div>
                      <div className="pc-exp-item">
                        <div className="pc-exp-top">
                          <span className="pc-exp-org">Aerospace Robotics Lab</span>
                          <span className="pc-exp-date">2025–Present</span>
                        </div>
                        <div className="pc-exp-role">GNC Engineer</div>
                        <div className="pc-exp-desc">Lunar rover ROS2 control &amp; neural-network EKF estimation.</div>
                      </div>
                      <div className="pc-exp-item">
                        <div className="pc-exp-top">
                          <span className="pc-exp-org">Airbus</span>
                          <span className="pc-exp-date">2025</span>
                        </div>
                        <div className="pc-exp-role">Systems Engineering Intern</div>
                        <div className="pc-exp-desc">Cabin certification traceability &amp; seat lifecycle modeling.</div>
                      </div>
                      <div className="pc-exp-item">
                        <div className="pc-exp-top">
                          <span className="pc-exp-org">GT Supersonics Club</span>
                          <span className="pc-exp-date">2024–Present</span>
                        </div>
                        <div className="pc-exp-role">GNC &amp; Propulsion Engineer</div>
                        <div className="pc-exp-desc">6DOF Simulink FDM, EKF &amp; supersonic plug-nozzle CFD.</div>
                      </div>
                      <div className="pc-exp-item">
                        <div className="pc-exp-top">
                          <span className="pc-exp-org">Yellow Jacket Space Program</span>
                          <span className="pc-exp-date">2023–Present</span>
                        </div>
                        <div className="pc-exp-role">Propulsion &amp; Structures</div>
                        <div className="pc-exp-desc">Elytra structures, launch lugs &amp; GSE nitrogen P&amp;ID.</div>
                      </div>
                      <div className="pc-exp-item">
                        <div className="pc-exp-top">
                          <span className="pc-exp-org">Computational Combustion Lab</span>
                          <span className="pc-exp-date">2024–2025</span>
                        </div>
                        <div className="pc-exp-role">CFD Software Developer</div>
                        <div className="pc-exp-desc">Parallelized exascale Python CFD solver (CuPy, mpi4py).</div>
                      </div>
                    </div>
                    <div className="pc-back-footer">Click to flip back ↺</div>
                  </div>
                }
              />
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="section-container">
          <h2 className="section-title">Some "Things" I've enjoyed doing...</h2>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <Link key={project.id} to={`/project/${project.id}`} className="project-card">
                <BorderGlow
                  edgeSensitivity={30}
                  glowColor="30 100 50"
                  backgroundColor="#000000"
                  borderRadius={28}
                  glowRadius={40}
                  glowIntensity={1.0}
                  coneSpread={25}
                  animated={true}
                  colors={['#ff7b00', '#ffb700', '#ff3300']}
                  style={{ width: '100%', height: '100%', display: 'flex' }}
                >
                  <div className="project-content">
                    <h2>Project {index + 1}</h2>
                  </div>
                </BorderGlow>
              </Link>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="section-container">
          <div className="contact-wrapper">
            <div className="contact-header">
              <p className="contact-eyebrow">GET IN TOUCH</p>
              <h2 className="contact-title">Contact Me</h2>
              <div className="contact-divider-accent" />
            </div>

            <div className="contact-list">
              <a href="mailto:sai.telidev@gmail.com" className="contact-row">
                <span className="contact-label">EMAIL</span>
                <span className="contact-value">sai.telidev@gmail.com</span>
                <span className="contact-arrow" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17L17 7" />
                    <path d="M8 7h9v9" />
                  </svg>
                </span>
              </a>

              <a
                href="https://github.com/TheSaiGuy"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-row"
              >
                <span className="contact-label">GITHUB</span>
                <span className="contact-value">TheSaiGuy@github</span>
                <span className="contact-arrow" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17L17 7" />
                    <path d="M8 7h9v9" />
                  </svg>
                </span>
              </a>
            </div>
          </div>
        </section>

      </div>
    </>
  );
}

function ProjectPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projects.find(p => p.id === id);

  if (!project) return <div>Project not found</div>;

  return (
    <div style={{ minHeight: '100vh', width: '100vw', backgroundColor: '#000', padding: '4rem 2rem', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '-65px', left: '-65px', width: '360px', height: '230px', zIndex: 10, WebkitTapHighlightColor: 'transparent' }}>
        <LiquidMetalButton
          variant="pill"
          text="Home"
          onClick={() => navigate('/')}
        />
      </div>

      <div style={{ position: 'fixed', left: '80px', top: '50%', transform: 'translateY(-50%)', zIndex: 10 }}>
        <LineSidebar
          items={['Overview', 'Components', 'Animations', 'Backgrounds', 'Showcase']}
          accentColor="#ebad0f"
          textColor="#c4c4c4"
          markerColor="#6c6c6c"
          showIndex={true}
          showMarker={true}
          proximityRadius={100}
          maxShift={30}
          falloff="smooth"
          markerLength={60}
          markerGap={0}
          tickScale={0.5}
          scaleTick={true}
          itemGap={20}
          fontSize={1.1}
          smoothing={100}
          defaultActive={0}
          onItemClick={(index, label) => console.log(index, label)}
        />
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '4rem' }}>
        <GradientText
          colors={["#ebad0f", "#2b89cb", "#000000"]}
          animationSpeed={3}
          showBorder={false}
          yoyo={false}
          className="project-title-gradient"
        >
          <h1 style={{ fontSize: '3rem', margin: 0, textAlign: 'center' }}>{project.title}</h1>
        </GradientText>
      </div>
      
      <div style={{ maxWidth: '800px', margin: '4rem auto', color: '#d4d4d8', textAlign: 'center' }}>
        <p style={{ fontSize: '1.2rem', lineHeight: '1.8' }}>{project.description}</p>
        {/* Placeholder for future content */}
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/project/:id" element={<ProjectPage />} />
      </Routes>
    </Router>
  );
}

export default App;
