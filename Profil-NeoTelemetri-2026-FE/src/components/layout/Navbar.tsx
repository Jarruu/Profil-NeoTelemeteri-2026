import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './Navbar.css';
import logoNeo from '../../assets/Neo-Telemetri-removebg-PUTIH 1.png';
import marketingBox from '../../assets/Frame 2121453331.png';
import homeBox from '../../assets/Frame 2121453332.png';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Jika ada hash link (misal /#division), coba scroll ke elemennya
  useEffect(() => {
    if (location.pathname === '/' && location.hash) {
      setTimeout(() => {
        const id = location.hash.replace('#', '');
        const elem = document.getElementById(id);
        if (elem) {
          elem.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, [location]);

  const isMarketingView = location.pathname.startsWith('/marketing') || location.pathname.includes('-products');

  const navLinks = isMarketingView ? [
    { label: 'Home', hash: '/marketing' },
    { label: 'Programming', hash: '/programming-products' },
    { label: 'Multimedia & Design', hash: '/multimedia-products' },
    { label: 'Sistem Komputer & Jaringan', hash: '/skj-products' },
  ] : [
    { label: 'Home', hash: '' },
    { label: 'About', hash: '#about' },
    { label: 'Division', hash: '#division' },
    { label: 'Portofolio', hash: '#portfolio' },
  ];

  const handleNavClick = (hash: string) => {
    setMenuOpen(false);

    // Kasus khusus untuk rute luar selain section beranda
    if (hash.startsWith('/')) {
      navigate(hash);
      window.scrollTo(0, 0);
      return;
    }
    
    if (location.pathname !== '/') {
      // Jika sedang berada di halaman divisi / lain, rutekan ulang ke beranda + hash
      navigate(`/${hash}`);
    } else {
      // Jika sudah di beranda
      if (hash === '') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const id = hash.replace('#', '');
        const elem = document.getElementById(id);
        if (elem) {
          elem.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  };

  const goHome = (e: React.MouseEvent) => {
    e.preventDefault();
    if (location.pathname !== '/') navigate('/');
    setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 50);
  };

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isMarketingView) {
      if (location.pathname !== '/marketing') navigate('/marketing');
      setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 50);
    } else {
      goHome(e);
    }
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">

        {/* LEFT: Logo ditekan akan ke beranda yg sesuai */}
        <a href={isMarketingView ? "/marketing" : "/"} onClick={handleLogoClick} className="navbar__logo">
          <img src={logoNeo} alt="Neo Telemetri" className="navbar__logo-img" />
        </a>

        {/* CENTER: pill nav */}
        <div className="navbar__pill">
          {navLinks.map(link => (
            <button 
                key={link.label} 
                onClick={() => handleNavClick(link.hash)} 
                className="navbar__pill-link"
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* RIGHT: Dynamic right-side button */}
        {!isMarketingView ? (
          <div className="navbar__right">
            <button 
              type="button" 
              className="navbar__marketing-btn" 
              onClick={() => handleNavClick('/marketing')}
              style={{ background: 'transparent', border: 'none', padding: 0, cursor: 'pointer' }}
            >
              <img src={marketingBox} alt="Contact" className="navbar__marketing-img" />
            </button>
          </div>
        ) : (
          <div className="navbar__right">
            <button 
              type="button" 
              className="navbar__marketing-btn" 
              onClick={goHome}
              style={{ background: 'transparent', border: 'none', padding: 0, cursor: 'pointer' }}
            >
              <img src={homeBox} alt="Back to Main" className="navbar__marketing-img" />
            </button>
          </div>
        )}

        {/* Mobile hamburger */}
        <button
          className={`navbar__hamburger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile dropdown */}
      <div className={`navbar__mobile ${menuOpen ? 'navbar__mobile--open' : ''}`}>
        {navLinks.map(link => (
          <button
            key={link.label}
            onClick={() => handleNavClick(link.hash)}
            className="navbar__mobile-link"
          >
            {link.label}
          </button>
        ))}
        {/* Switch button: marketing ↔ home */}
        {!isMarketingView ? (
          <button
            className="navbar__mobile-switch-btn"
            onClick={() => handleNavClick('/marketing')}
          >
            Ke Halaman Marketing →
          </button>
        ) : (
          <button
            className="navbar__mobile-switch-btn"
            onClick={goHome}
          >
            ← Ke Halaman Utama
          </button>
        )}
      </div>

    </nav>
  );
};

export default Navbar;
