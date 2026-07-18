import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, Cake, ShoppingCart, Phone } from 'lucide-react';
import { storeConfig } from '../config/storeConfig';
import { useCart } from '../context/CartContext';

const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const { setIsCartOpen, cartCount } = useCart();

  return (
    <>
      <nav className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-white/95 backdrop-blur-md rounded-3xl shadow-xl px-6 py-3 flex items-center gap-8 z-50">
        <button onClick={() => navigate('/')} className="flex flex-col items-center text-sm text-neutral-700 hover:text-[#8B5E3C]">
          <Home className="w-6 h-6" />
          <span className="text-[10px] mt-1">Início</span>
        </button>

        <button onClick={() => navigate('/produtos')} className="flex flex-col items-center text-sm text-neutral-700 hover:text-[#8B5E3C]">
          <Cake className="w-6 h-6" />
          <span className="text-[10px] mt-1">Produtos</span>
        </button>

        <button onClick={() => setIsCartOpen(true)} className="relative flex flex-col items-center text-sm text-neutral-700 hover:text-[#8B5E3C]">
          <ShoppingCart className="w-6 h-6" />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-3 inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] bg-red-500 text-white rounded-full">{cartCount}</span>
          )}
          <span className="text-[10px] mt-1">Carrinho</span>
        </button>
      </nav>

      {/* WhatsApp floating button */}
      <a
        href={`https://wa.me/${storeConfig.whatsappNumber}`}
        target="_blank"
        rel="noreferrer"
        className="fixed right-5 bottom-20 z-50 bg-[#25D366] hover:bg-[#1ebe57] text-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg"
        aria-label="WhatsApp"
      >
        <Phone className="w-6 h-6 text-white" />
      </a>
    </>
  );
};

export default BottomNav;
