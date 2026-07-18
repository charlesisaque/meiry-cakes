import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MapPin, Clock } from 'lucide-react';
import { storeConfig } from '../config/storeConfig';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-secondary text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 border-b border-white/10 pb-12">
          {/* Brand Info */}
          <div className="flex flex-col gap-4">
            <span className="font-serif text-3xl font-bold tracking-wide">
              {storeConfig.name}
            </span>
            <p className="text-white/70 text-sm leading-relaxed">
              {storeConfig.tagline}. Produtos artesanais confeccionados com ingredientes nobres e amor.
            </p>
            <div className="flex items-center space-x-4 mt-2">
              <a
                href={`https://instagram.com/${storeConfig.instagramUser}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-primary hover:text-white transition-all duration-300"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-5 font-serif text-brand-primary">Links Rápidos</h3>
            <ul className="space-y-3 text-sm text-white/75">
              <li>
                <Link to="/" className="hover:text-brand-primary transition-colors duration-300">Início</Link>
              </li>
              <li>
                <Link to="/produtos" className="hover:text-brand-primary transition-colors duration-300">Nossos Produtos</Link>
              </li>
              <li>
                <a href="/#sobre" className="hover:text-brand-primary transition-colors duration-300">História</a>
              </li>
              {/* Acesso Restrito escondido */}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-lg font-semibold mb-5 font-serif text-brand-primary">Contato</h3>
            <ul className="space-y-3 text-sm text-white/75">
              <li className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-brand-primary shrink-0" />
                <span>{storeConfig.phoneFormatted}</span>
              </li>
                  <li className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
                <span>
                  {storeConfig.address.street}, {storeConfig.address.number}<br />
                  {storeConfig.address.neighborhood} - {storeConfig.address.city}/{storeConfig.address.state}
                </span>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="text-lg font-semibold mb-5 font-serif text-brand-primary">Funcionamento</h3>
            <ul className="space-y-3 text-sm text-white/75">
              <li className="flex items-start space-x-3">
                <Clock className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Horário de Atendimento:</p>
                  <p className="mt-1">{storeConfig.workingHours.weekdays}</p>
                  <p>{storeConfig.workingHours.saturday}</p>
                  <p className="text-brand-primary/80">{storeConfig.workingHours.sunday}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-white/50">
          <p>© {currentYear} {storeConfig.name}. Todos os direitos reservados.</p>
          <p className="mt-2 md:mt-0 flex items-center gap-1">
            Desenvolvido com carinho pela 
            <a href="https://revotek.com.br" target="_blank" rel="noreferrer" className="text-brand-primary hover:underline font-semibold">
              REVOTEK Store
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
