import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
    document.body.style.overflow = '';
  }, []);

  const toggleMenu = useCallback(() => {
    setIsOpen(prev => {
      const newState = !prev;
      document.body.style.overflow = newState ? 'hidden' : '';
      return newState;
    });
  }, []);

  const navLinks = [
    { name: 'Home', href: 'home' },
    { name: 'About', href: 'about' },
    { name: 'Skills', href: 'skills' },
    { name: 'Projects', href: 'projects' },
    { name: 'Contact', href: 'contact' },
  ];

  const handleNavClick = (targetId) => {
    const targetElement = document.getElementById(targetId);
    
    if (!targetElement) {
      return;
    }

    // Close menu and restore scroll
    setIsOpen(false);
    document.body.style.overflow = '';
    setActiveSection(targetId);

    // Scroll after menu closes
    setTimeout(() => {
      targetElement.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }, 300);
  };

  return (
    <>
      {/* Main navbar with logo and hamburger */}
      <motion.nav 
        className={`navbar ${scrolled ? 'scrolled' : ''}`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="container navbar-container">
          <a href="#home" className="logo" aria-label="Go to homepage">
            MH<span className="dot">.</span>
          </a>

          {/* Desktop nav links - inside navbar */}
          <div className="nav-links-desktop">
            {navLinks.map((link) => (
              <button
                key={link.name}
                type="button"
                onClick={() => handleNavClick(link.href)}
                className={`nav-btn ${activeSection === link.href ? 'active' : ''}`}
              >
                {link.name}
              </button>
            ))}
          </div>

          <button 
            className="hamburger" 
            onClick={toggleMenu}
            type="button"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
          >
            <span className={`bar ${isOpen ? 'open' : ''}`}></span>
            <span className={`bar ${isOpen ? 'open' : ''}`}></span>
            <span className={`bar ${isOpen ? 'open' : ''}`}></span>
          </button>
        </div>
      </motion.nav>

      {/* Mobile backdrop - OUTSIDE navbar */}
      {isOpen && (
        <div 
          className="nav-backdrop"
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}
      
      {/* Mobile nav menu - OUTSIDE navbar, same level as backdrop */}
      <div 
        className={`nav-links-mobile ${isOpen ? 'open' : ''}`}
        id="nav-links"
      >
        {navLinks.map((link) => (
          <button
            key={link.name}
            type="button"
            onClick={() => handleNavClick(link.href)}
            className={`nav-btn-mobile ${activeSection === link.href ? 'active' : ''}`}
          >
            {link.name}
          </button>
        ))}
      </div>
    </>
  );
};

export default Navbar;
