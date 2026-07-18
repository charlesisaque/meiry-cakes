import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X, Phone } from 'lucide-react';
import { storeConfig } from '../config/storeConfig';
import { useCart } from '../context/CartContext';
import logo from '../images/logo.jpg';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { setIsCartOpen, cartCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    setIsMobileMenuOpen(false);
    
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: sectionId } });
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const navLinks = [
    { label: 'Início', onClick: () => handleNavClick('inicio') },
    { label: 'Produtos', onClick: () => navigate('/produtos') },
    { label: 'Sobre Nós', onClick: () => handleNavClick('sobre') },
    { label: 'Contato', onClick: () => handleNavClick('contato') }
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-md py-3' 
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="font-serif text-2xl font-bold text-brand-secondary tracking-wide flex items-center gap-2">
              <img src={logo} alt="Meiry Cakes Logo" className="w-9 h-9 rounded-full object-cover border-2 border-brand-primary/30" /> {storeConfig.name}
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={link.onClick}
                className="text-brand-secondary hover:text-brand-primary font-medium text-sm transition-colors duration-300 cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Right Action Icons */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Cart Icon Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-brand-secondary hover:text-brand-primary transition-colors duration-300 cursor-pointer"
            >
              <ShoppingBag className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-brand-primary text-white text-xxs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>

            {/* WhatsApp CTA */}
            <a
              href={`https://wa.me/${storeConfig.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-brand-primary text-white px-5 py-2.5 rounded-full hover:bg-brand-primary-hover shadow-lg hover:shadow-brand-primary/20 transition-all duration-300 text-sm font-semibold"
            >
              <Phone className="w-4 h-4 fill-current" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Mobile Menu Buttons */}
          <div className="flex items-center space-x-4 md:hidden">
            {/* Cart Icon Button (Mobile) */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-brand-secondary hover:text-brand-primary transition-colors duration-300 cursor-pointer"
            >
              <ShoppingBag className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-brand-primary text-white text-xxs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Hamburger Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-brand-secondary hover:text-brand-primary transition-colors duration-300 focus:outline-none"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white/98 border-t border-brand-secondary/5 shadow-inner transition-all duration-300">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3 flex flex-col gap-2">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={link.onClick}
                className="w-full text-left px-4 py-3 text-brand-secondary hover:text-brand-primary hover:bg-brand-primary-light/50 font-medium text-base rounded-lg transition-colors duration-300"
              >
                {link.label}
              </button>
            ))}
            <div className="pt-4 pb-2 border-t border-brand-secondary/5 px-4 flex flex-col gap-3">
              <a
                href={`https://wa.me/${storeConfig.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center space-x-2 bg-brand-primary text-white py-3 rounded-full hover:bg-brand-primary-hover shadow-md font-semibold text-center"
              >
                <Phone className="w-4 h-4 fill-current" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
