import React, { useEffect } from 'react';
import { 
  ArrowRight, 
  ChevronRight,
  Globe,
  Phone,
  Mail,
  Zap,
  Target,
  Maximize,
  ArrowUpRight,
  CreditCard,
  Monitor,
  ShoppingCart,
  Share2,
  TrendingUp,
  Layout
} from 'lucide-react';
import './index.css';

function App() {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.15,
      rootMargin: '0px 0px -10% 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>

      {/* Navbar */}
      <nav className="nav">
        <div className="container nav-inner">
          <a href="/" className="logo">
            ABCON<span>.</span> Labs
          </a>
          <div className="nav-links">
            <a href="#services" className="nav-link">Services</a>
            <a href="#pos" className="nav-link">POS System</a>
            <a href="#contact" className="btn btn-primary">Book Demo</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-content reveal">
            <span className="hero-tagline">Business, Simplified.</span>
            <h1>Smart Digital Systems for Modern Businesses</h1>
            <p>
              We build digital systems that help businesses operate smarter and grow faster.
            </p>
            <div className="hero-actions">
              <a href="#contact" className="btn btn-primary">
                Book Demo <ArrowRight size={18} style={{ marginLeft: '8px' }} />
              </a>
              <a href="#services" className="btn btn-secondary">
                View Services
              </a>
            </div>
          </div>
          <div className="hero-visual reveal">
            <div style={{
              width: '100%',
              aspectRatio: '4/5',
              background: 'linear-gradient(135deg, #EEF2FF 0%, #E0E7FF 100%)',
              borderRadius: 'var(--radius-lg)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid var(--border)',
              boxShadow: 'var(--shadow-premium)',
              position: 'relative'
            }}>
              {/* Abstract Visual Shape */}
              <div style={{
                width: '70%',
                height: '60%',
                background: 'rgba(255,255,255,0.8)',
                backdropFilter: 'blur(10px)',
                borderRadius: '16px',
                boxShadow: '0 30px 60px rgba(0,0,0,0.05)',
                display: 'flex',
                flexDirection: 'column',
                padding: '24px',
                gap: '16px',
                border: '1px solid rgba(255,255,255,0.5)'
              }}>
                <div style={{ height: '12px', width: '40%', background: '#E2E8F0', borderRadius: '6px' }}></div>
                <div style={{ height: '32px', width: '90%', background: '#F1F5F9', borderRadius: '8px' }}></div>
                <div style={{ flex: 1, background: '#F8FAFC', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Zap size={40} color="var(--primary)" opacity={0.2} />
                </div>
              </div>
              {/* Floating element */}
              <div style={{
                position: 'absolute',
                bottom: '10%',
                right: '5%',
                width: '100px',
                height: '100px',
                background: 'white',
                borderRadius: '24px',
                boxShadow: '0 20px 40px rgba(0,0,0,0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px solid var(--border)'
              }}>
                <Target size={32} color="var(--primary)" />
              </div>
               {/* Small floating pulse */}
               <div style={{
                position: 'absolute',
                top: '15%',
                left: '10%',
                width: '60px',
                height: '60px',
                background: 'white',
                borderRadius: '16px',
                boxShadow: '0 10px 20px rgba(0,0,0,0.04)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px solid var(--border)'
              }}>
                <Maximize size={24} color="var(--primary)" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="value-props">
        <div className="container props-grid">
          <div className="prop-card reveal">
            <div className="prop-pill" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Zap size={20} color="var(--primary)" />
            </div>
            <h3>Simple</h3>
            <p>Designed to be easy and intuitive for everyone.</p>
          </div>
          <div className="prop-card reveal">
             <div className="prop-pill" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Maximize size={20} color="var(--primary)" />
            </div>
            <h3>Fast</h3>
            <p>Built for speed and efficiency in every operation.</p>
          </div>
          <div className="prop-card reveal">
             <div className="prop-pill" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Target size={20} color="var(--primary)" />
            </div>
            <h3>Scalable</h3>
            <p>Grows with your business as your needs evolve.</p>
          </div>
        </div>
      </section>

      {/* Services Section Strips */}
      <section id="services" style={{ padding: '0' }}>
        <div className="service-strip">
          <div className="container">
            <div className="service-strip-inner">
              <div className="service-content reveal">
                <span className="hero-tagline">Solutions</span>
                <h2>POS Billing Systems</h2>
                <p>Fast, reliable billing designed for real businesses to manage sales and inventory seamlessly.</p>
                <a href="#pos" className="btn btn-secondary" style={{ marginTop: '24px', padding: '10px 20px' }}>
                  Learn More <ArrowUpRight size={16} />
                </a>
              </div>
              <div className="service-visual reveal">
                <div style={{ 
                  width: '100%', 
                  aspectRatio: '16/10', 
                  background: 'linear-gradient(135deg, #F8FAFF 0%, #EEF2FF 100%)', 
                  borderRadius: '24px', 
                  border: '1px solid var(--border)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  boxShadow: 'var(--shadow-premium)'
                }}>
                  <div style={{
                    width: '80px',
                    height: '80px',
                    background: 'rgba(0, 82, 255, 0.05)',
                    borderRadius: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid rgba(0, 82, 255, 0.1)'
                  }}>
                    <CreditCard size={40} color="var(--primary)" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="service-strip" style={{ background: '#FFFFFF' }}>
          <div className="container">
            <div className="service-strip-inner" style={{ flexDirection: 'row-reverse' }}>
              <div className="service-content reveal">
                <span className="hero-tagline">Presence</span>
                <h2>Website Development</h2>
                <p>Modern websites that represent your brand and convert visitors into loyal customers.</p>
              </div>
              <div className="service-visual reveal">
                <div style={{ 
                  width: '100%', 
                  aspectRatio: '16/10', 
                  background: 'linear-gradient(135deg, #F8FAFF 0%, #EEF2FF 100%)', 
                  borderRadius: '24px', 
                  border: '1px solid var(--border)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  boxShadow: 'var(--shadow-premium)'
                }}>
                  <div style={{
                    width: '80px',
                    height: '80px',
                    background: 'rgba(0, 82, 255, 0.05)',
                    borderRadius: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid rgba(0, 82, 255, 0.1)'
                  }}>
                    <Layout size={40} color="var(--primary)" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="service-strip">
          <div className="container">
            <div className="service-strip-inner">
              <div className="service-content reveal">
                <span className="hero-tagline">Growth</span>
                <h2>E-commerce</h2>
                <p>Sell online with powerful, scalable systems designed to handle modern retail demands.</p>
              </div>
              <div className="service-visual reveal">
                 <div style={{ 
                  width: '100%', 
                  aspectRatio: '16/10', 
                  background: 'linear-gradient(135deg, #F8FAFF 0%, #EEF2FF 100%)', 
                  borderRadius: '24px', 
                  border: '1px solid var(--border)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  boxShadow: 'var(--shadow-premium)'
                }}>
                  <div style={{
                    width: '80px',
                    height: '80px',
                    background: 'rgba(0, 82, 255, 0.05)',
                    borderRadius: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid rgba(0, 82, 255, 0.1)'
                  }}>
                    <ShoppingCart size={40} color="var(--primary)" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="service-strip" style={{ background: '#FFFFFF' }}>
          <div className="container">
            <div className="service-strip-inner" style={{ flexDirection: 'row-reverse' }}>
              <div className="service-content reveal">
                <span className="hero-tagline">Engagement</span>
                <h2>Social Media</h2>
                <p>Build and manage your digital presence with professional content and strategic management.</p>
              </div>
              <div className="service-visual reveal">
                <div style={{ 
                  width: '100%', 
                  aspectRatio: '16/10', 
                  background: 'linear-gradient(135deg, #F8FAFF 0%, #EEF2FF 100%)', 
                  borderRadius: '24px', 
                  border: '1px solid var(--border)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  boxShadow: 'var(--shadow-premium)'
                }}>
                  <div style={{
                    width: '80px',
                    height: '80px',
                    background: 'rgba(0, 82, 255, 0.05)',
                    borderRadius: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid rgba(0, 82, 255, 0.1)'
                  }}>
                    <TrendingUp size={40} color="var(--primary)" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Highlight */}
      <section id="pos" className="product-highlight">
        <div className="container reveal">
          <span className="hero-tagline">Flagship</span>
          <h2>Smart POS Billing</h2>
          <p>Simple, fast, and reliable billing for modern businesses. Remove the friction from your checkout process.</p>
          <div className="product-visual-large" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'white' }}>
            <div style={{
              width: '120px',
              height: '120px',
              background: 'rgba(0, 82, 255, 0.05)',
              borderRadius: '32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid rgba(0, 82, 255, 0.1)'
            }}>
              <CreditCard size={60} color="var(--primary)" />
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="philosophy">
        <div className="container reveal">
          <div className="philosophy-text">
            We believe business technology should be simple, fast, and effective. We design systems that remove complexity and improve how businesses operate.
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="cta">
        <div className="container reveal">
          <div className="cta-inner">
            <h2>Start Building Smarter</h2>
            <button className="btn btn-secondary" style={{ padding: '16px 32px', fontSize: '1.1rem' }}>
              Book Free Demo
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-inner">
            <div className="footer-brand">
              <div className="logo">
                ABCON<span>.</span> Labs
              </div>
              <p>Business, Simplified.</p>
              <div style={{ marginTop: '32px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                  <Globe size={16} /> www.abconlabs.in
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                  <Phone size={16} /> +91 96268 42020
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                  <Mail size={16} /> hello@abconlabs.in
                </div>
              </div>
            </div>
            <div className="footer-links">
              <div className="footer-group">
                <h4>Services</h4>
                <ul>
                  <li><a href="#services">POS Billing</a></li>
                  <li><a href="#services">Websites</a></li>
                  <li><a href="#services">E-commerce</a></li>
                  <li><a href="#services">Social Media</a></li>
                </ul>
              </div>
              <div className="footer-group">
                <h4>Company</h4>
                <ul>
                  <li><a href="/">About</a></li>
                  <li><a href="/">Privacy</a></li>
                  <li><a href="/">Terms</a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <div>© {new Date().getFullYear()} ABCON Labs. All rights reserved.</div>
            <div style={{ display: 'flex', gap: '24px' }}>
              <a href="#" className="nav-link" style={{ fontSize: '0.85rem' }}>Instagram</a>
              <a href="#" className="nav-link" style={{ fontSize: '0.85rem' }}>LinkedIn</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
