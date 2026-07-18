import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Phone, MapPin, Clock, Send, Award, Heart, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import { storeConfig } from '../../config/storeConfig';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';

import bolo1 from '../../images/bolo1.png';
import bolo2 from '../../images/bolo2.png';
import bolo3 from '../../images/bolo3.png';
import meiryImg from '../../images/meiry.jpg';

const carouselImages = [
  { src: bolo1, alt: 'Bolo artesanal decorado - Meiry Cakes' },
  { src: bolo2, alt: 'Bolo personalizado - Meiry Cakes' },
  { src: bolo3, alt: 'Bolo especial para festas - Meiry Cakes' },
];

const HeroCarousel: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const resetTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % carouselImages.length);
    }, 4000);
  }, []);

  const goTo = useCallback((index: number) => {
    setCurrent(index);
    resetTimer();
  }, [resetTimer]);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % carouselImages.length);
    resetTimer();
  }, [resetTimer]);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);
    resetTimer();
  }, [resetTimer]);

  // Auto-play on mount
  useEffect(() => {
    resetTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [resetTimer]);

  return (
    <div className="relative group p-3 bg-white rounded-[2.5rem] shadow-2xl shadow-brand-secondary/5 border border-brand-primary-light w-full max-w-[506px]">
      {/* Image container */}
      <div className="relative w-full h-[350px] sm:h-[450px] rounded-[2rem] overflow-hidden">
        {carouselImages.map((img, idx) => (
          <img
            key={idx}
            src={img.src}
            alt={img.alt}
            className={`absolute inset-0 w-full h-full object-cover rounded-[2rem] transition-all duration-700 ease-in-out ${
              idx === current
                ? 'opacity-100 scale-100'
                : 'opacity-0 scale-[1.05]'
            }`}
          />
        ))}
      </div>

      {/* Prev / Next Buttons */}
      <button
        onClick={prev}
        aria-label="Imagem anterior"
        className="absolute top-1/2 left-5 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm shadow-lg flex items-center justify-center text-brand-secondary hover:bg-brand-primary hover:text-white transition-all duration-300 opacity-0 group-hover:opacity-100 z-10"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={next}
        aria-label="Próxima imagem"
        className="absolute top-1/2 right-5 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm shadow-lg flex items-center justify-center text-brand-secondary hover:bg-brand-primary hover:text-white transition-all duration-300 opacity-0 group-hover:opacity-100 z-10"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10">
        {carouselImages.map((_, idx) => (
          <button
            key={idx}
            onClick={() => goTo(idx)}
            aria-label={`Ir para imagem ${idx + 1}`}
            className={`rounded-full transition-all duration-300 ${
              idx === current
                ? 'w-8 h-3 bg-brand-primary shadow-md'
                : 'w-3 h-3 bg-white/70 hover:bg-white'
            }`}
          />
        ))}
      </div>

      {/* Floating badge removed from here; rendered below carousel in page layout */}
    </div>
  );
};


export const Home: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [formName, setFormName] = useState('');
  const [formMessage, setFormMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Rolagem suave para seções específicas enviadas via navegação de outra página
  useEffect(() => {
    if (location.state && (location.state as any).scrollTo) {
      const sectionId = (location.state as any).scrollTo;
      const element = document.getElementById(sectionId);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
      // Limpar o estado para evitar re-rolagem indesejada
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formMessage.trim()) return;

    const message = `Olá Meiry Cakes! Meu nome é ${formName} e gostaria de enviar a seguinte mensagem:%0A%0A${encodeURIComponent(formMessage)}`;
    const whatsappUrl = `https://wa.me/${storeConfig.whatsappNumber}?text=${message}`;

    setIsSubmitted(true);
    window.open(whatsappUrl, '_blank');
    setTimeout(() => {
      setFormName('');
      setFormMessage('');
      setIsSubmitted(false);
    }, 500);
  };

  return (
    <div id="inicio" className="overflow-x-hidden">
      {/* 1. Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-brand-primary-light via-brand-bg to-brand-primary-light/50 pt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Hero Left Content */}
            <div className="flex flex-col gap-6 text-left max-w-xl">
              <span className="inline-block self-start bg-brand-primary/10 text-brand-primary-hover px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase">
                Confeitaria Artesanal
              </span>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-brand-secondary leading-[1.15]">
                {storeConfig.hero.title}
              </h1>
              <p className="text-base sm:text-lg text-brand-text/90 leading-relaxed font-sans">
                {storeConfig.hero.subtitle}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mt-2">
                <Button
                  variant="primary"
                  size="lg"
                  className="shadow-xl shadow-brand-primary/25"
                  onClick={() => navigate('/produtos')}
                >
                  {storeConfig.hero.ctaText}
                </Button>
                <a
                  href={`https://wa.me/${storeConfig.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center space-x-2 border-2 border-brand-secondary text-brand-secondary font-medium px-8 py-4 rounded-full hover:bg-brand-secondary hover:text-white transition-all duration-300 text-base"
                >
                  <Phone className="w-5 h-5 fill-current" />
                  <span>Encomendar pelo WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Hero Right Image - Carousel */}
            <div className="relative flex justify-center lg:justify-end">
              <div className="absolute inset-0 bg-brand-primary/20 rounded-full blur-3xl max-w-md mx-auto -z-10" />
              <HeroCarousel />
              {/* Badge removed from here; will render centered below the hero grid */}
            </div>
          </div>
          {/* Badge centered below the carousel/grid */}
          <div className="flex justify-center mt-6">
            <div className="bg-white p-4 rounded-2xl shadow-xl border border-brand-primary-light flex items-center space-x-3 max-w-xs">
              <div className="w-12 h-12 rounded-full bg-brand-primary/20 flex items-center justify-center text-brand-primary-hover font-bold text-xl">
                ❤️
              </div>
              <div>
                <p className="text-xs text-brand-secondary/60">Feito com</p>
                <p className="text-sm font-bold text-brand-secondary font-serif">Amor & Carinho</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Sobre Section */}
      <section id="sobre" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* About Image */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-brand-primary-light rounded-full -z-10 animate-pulse" />
              <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-brand-primary-light rounded-full -z-10" />
              <img
                src={meiryImg}
                alt={storeConfig.about.ownerName}
                className="w-full max-w-sm h-[480px] object-contain object-top rounded-[2.5rem] shadow-2xl border-4 border-brand-primary-light bg-white"
              />
              <div className="absolute bottom-6 bg-brand-secondary text-white px-6 py-3.5 rounded-2xl shadow-lg text-center max-w-[280px]">
                <h4 className="font-serif font-bold text-base text-brand-primary">{storeConfig.about.ownerName}</h4>
                <p className="text-xxs text-white/80 uppercase tracking-widest mt-0.5">{storeConfig.about.ownerRole}</p>
              </div>
            </div>

            {/* About Content */}
            <div className="lg:col-span-7 text-left flex flex-col gap-6">
              <span className="inline-block self-start text-brand-primary font-bold text-sm tracking-wider uppercase">
                Quem Faz
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-secondary">
                {storeConfig.about.title}
              </h2>
              <p className="text-sm sm:text-base text-brand-text leading-relaxed">
                {storeConfig.about.story}
              </p>

              {/* Mission & Values Box */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4 pt-6 border-t border-brand-secondary/5">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-brand-secondary">
                    <Heart className="w-5 h-5 text-brand-primary fill-current" />
                    <h3 className="font-serif font-bold text-base">Nossa Missão</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-brand-text leading-relaxed">
                    {storeConfig.about.mission}
                  </p>
                </div>

                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-brand-secondary">
                    <Award className="w-5 h-5 text-brand-primary" />
                    <h3 className="font-serif font-bold text-base">Nossos Valores</h3>
                  </div>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-brand-text">
                    {storeConfig.about.values.map((value, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-4.5 h-4.5 text-brand-primary shrink-0 mt-0.5" />
                        <span>{value}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Contato Section */}
      <section id="contato" className="py-24 bg-gradient-to-tr from-brand-bg to-brand-primary-light/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-brand-primary font-bold text-sm tracking-wider uppercase">Fale Conosco</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-secondary mt-2">
              Estamos prontos para lhe atender
            </h2>
            <p className="text-sm sm:text-base text-brand-text/80 mt-3">
              Entre em contato direto pelo WhatsApp ou envie uma mensagem através do nosso formulário abaixo.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Quick Contacts Panel */}
            <div className="lg:col-span-5 bg-white p-8 rounded-[2rem] shadow-xl border border-brand-primary-light flex flex-col gap-6 text-left">
              <h3 className="font-serif font-bold text-xl text-brand-secondary mb-2">Canais de Contato</h3>
              
              <a
                href={`https://wa.me/${storeConfig.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-4 p-4 rounded-2xl hover:bg-brand-primary-light/45 transition-colors duration-300 group"
              >
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 group-hover:scale-110 transition-transform">
                  <Phone className="w-6 h-6 fill-current" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-brand-secondary/60">WhatsApp</p>
                  <p className="text-sm font-bold text-brand-secondary mt-0.5">{storeConfig.phoneFormatted}</p>
                  <p className="text-xxs text-green-600 mt-0.5">Resposta rápida em horário comercial</p>
                </div>
              </a>

              <a
                href={`https://instagram.com/${storeConfig.instagramUser}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-4 p-4 rounded-2xl hover:bg-brand-primary-light/45 transition-colors duration-300 group"
              >
                <div className="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center text-pink-600 group-hover:scale-110 transition-transform">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold text-brand-secondary/60">Instagram</p>
                  <p className="text-sm font-bold text-brand-secondary mt-0.5">@{storeConfig.instagramUser}</p>
                  <p className="text-xxs text-pink-600 mt-0.5">Acompanhe nossa rotina e bastidores</p>
                </div>
              </a>

            </div>

            {/* Email Contact Form */}
            <div className="lg:col-span-7 bg-white p-8 rounded-[2rem] shadow-xl border border-brand-primary-light">
              <h3 className="font-serif font-bold text-xl text-brand-secondary mb-6 text-left">Envie uma Mensagem</h3>
              
              <form onSubmit={handleContactSubmit} className="flex flex-col gap-5 text-left">
                <Input
                  label="Seu Nome Completo"
                  placeholder="Ex: Ana Maria"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  required
                />
                
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-brand-secondary/80">Mensagem</label>
                  <textarea
                    rows={4}
                    placeholder="Escreva sua mensagem aqui (ex: gostaria de orçar um bolo de casamento)..."
                    value={formMessage}
                    onChange={(e) => setFormMessage(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-brand-secondary/20 focus:border-brand-primary focus:ring-1 focus:ring-brand-primary focus:outline-none bg-white text-sm resize-none transition-all duration-300"
                    required
                  />
                </div>

                <Button
                  variant="primary"
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-4"
                  isLoading={isSubmitted}
                >
                  <Send className="w-4 h-4" />
                  <span>Enviar Mensagem</span>
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Localizacao Section */}
      <section className="py-24 bg-white border-t border-brand-secondary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Info details */}
            <div className="lg:col-span-5 text-left flex flex-col gap-6">
              <span className="inline-block self-start text-brand-primary font-bold text-sm tracking-wider uppercase">
                Onde Estamos
              </span>
              <h2 className="font-serif text-3xl font-bold text-brand-secondary">
                Venha nos visitar ou retire sua encomenda
              </h2>
              
              <div className="space-y-5 mt-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-brand-primary-light flex items-center justify-center text-brand-primary-hover shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-brand-secondary text-sm">Endereço</h4>
                    <p className="text-xs sm:text-sm text-brand-text/90 mt-1 leading-relaxed">
                      {storeConfig.address.street}, {storeConfig.address.number}<br />
                      {storeConfig.address.neighborhood} - {storeConfig.address.city}/{storeConfig.address.state}<br />
                      CEP: {storeConfig.address.cep}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-brand-primary-light flex items-center justify-center text-brand-primary-hover shrink-0 mt-0.5">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-brand-secondary text-sm">Horários de Funcionamento</h4>
                    <div className="text-xs sm:text-sm text-brand-text/90 mt-1 space-y-1">
                      <p>{storeConfig.workingHours.weekdays}</p>
                      <p>{storeConfig.workingHours.saturday}</p>
                      <p className="text-brand-primary-hover font-semibold">{storeConfig.workingHours.sunday}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <a
                  href={storeConfig.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 bg-brand-secondary text-white px-6 py-3 rounded-full hover:bg-brand-secondary-hover shadow-md transition-all duration-300 text-sm font-semibold"
                >
                  <MapPin className="w-4 h-4 text-brand-primary" />
                  <span>Traçar Rota no Waze/Maps</span>
                </a>
              </div>
            </div>

            {/* Google Map iframe */}
            <div className="lg:col-span-7">
              <div className="w-full h-[380px] sm:h-[450px] rounded-[2rem] overflow-hidden shadow-2xl border border-brand-primary-light">
                <iframe
                  title="Mapa de Localização"
                  src={storeConfig.address.mapsIframeUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
