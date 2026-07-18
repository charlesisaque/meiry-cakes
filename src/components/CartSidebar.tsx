import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, ArrowRight, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { storeConfig } from '../config/storeConfig';
import { orderService } from '../services/orderService';
import { Button } from './ui/Button';
import { Input } from './ui/Input';

export const CartSidebar: React.FC = () => {
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    cartTotal,
    clearCart
  } = useCart();

  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'checkout'>('cart');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isCartOpen) return null;

  const validateForm = () => {
    const newErrors: { name?: string; phone?: string } = {};
    if (!customerName.trim()) newErrors.name = 'Nome é obrigatório';
    if (!customerPhone.trim()) newErrors.phone = 'Telefone é obrigatório';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      // Mapeia itens do carrinho para itens do pedido
      const orderItems = cartItems.map(item => ({
        productId: item.product.id,
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity
      }));

      // Salva o pedido no banco simulado (LocalStorage)
      const newOrder = await orderService.createOrder({
        customerName,
        customerPhone,
        items: orderItems,
        totalAmount: cartTotal
      });

      // Gera o link do WhatsApp
      const whatsappLink = orderService.getWhatsAppLink(newOrder, storeConfig.whatsappNumber);

      // Abre o WhatsApp
      window.open(whatsappLink, '_blank');

      // Limpa estado
      clearCart();
      setCustomerName('');
      setCustomerPhone('');
      setCheckoutStep('cart');
      setIsCartOpen(false);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex">
        <div className="w-screen max-w-md bg-brand-bg shadow-2xl flex flex-col">
          {/* Header */}
          <div className="px-6 py-5 bg-brand-secondary text-white flex items-center justify-between">
            <h2 className="text-lg font-serif font-semibold">
              {checkoutStep === 'cart' ? 'Seu Carrinho' : 'Finalizar Encomenda'}
            </h2>
            <button
              onClick={() => setIsCartOpen(false)}
              className="text-white/80 hover:text-white transition-colors duration-300 cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {checkoutStep === 'cart' ? (
              cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <span className="text-5xl mb-4">🛒</span>
                  <p className="text-brand-secondary/60 font-medium">Seu carrinho está vazio.</p>
                  <Button
                    variant="primary"
                    className="mt-6"
                    onClick={() => setIsCartOpen(false)}
                  >
                    Ver Delícias
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col gap-6">
                  {cartItems.map((item) => (
                    <div
                      key={item.key}
                      className="flex items-center gap-4 bg-white p-3 rounded-2xl border border-brand-secondary/5 shadow-xs"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-20 h-20 object-cover rounded-xl shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-brand-secondary text-sm truncate">
                          {item.product.name}
                        </h4>
                        <p className="text-brand-primary font-bold text-sm mt-1">
                          R$ {item.product.price.toFixed(2)} /kg
                        </p>
                        
                        {/* Extras */}
                        {item.extras && item.extras.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-2">
                            {item.extras.map(extra => (
                              <span key={extra.id} className="inline-flex items-center bg-brand-primary-light text-brand-primary text-[10px] font-bold px-2 py-0.5 rounded-full">
                                {extra.name} {extra.price > 0 && `+R$${extra.price.toFixed(2)}`}
                              </span>
                            ))}
                          </div>
                        )}
                        
                        {/* Quantity controls */}
                        <div className="flex items-center gap-2.5 mt-2">
                          <button
                            onClick={() => updateQuantity(item.key, item.quantity - 1)}
                            className="w-7 h-7 bg-brand-bg rounded-full flex items-center justify-center text-brand-secondary hover:bg-brand-primary-light transition-colors cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-sm font-semibold text-brand-secondary">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.key, item.quantity + 1)}
                            disabled={item.quantity >= item.product.stock}
                            className="w-7 h-7 bg-brand-bg rounded-full flex items-center justify-center text-brand-secondary hover:bg-brand-primary-light transition-colors disabled:opacity-30 cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                      
                      {/* Delete */}
                      <button
                        onClick={() => removeFromCart(item.key)}
                        className="text-gray-400 hover:text-red-500 transition-colors p-1 cursor-pointer"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  ))}
                </div>
              )
            ) : (
              /* Checkout Form */
              <form onSubmit={handleCheckoutSubmit} className="flex flex-col gap-6">
                <div className="bg-white p-4 rounded-2xl border border-brand-secondary/5 shadow-xs mb-2">
                  <h4 className="font-serif font-semibold text-brand-secondary mb-3 text-sm">Resumo da Encomenda</h4>
                  <div className="max-h-40 overflow-y-auto space-y-2 pr-1">
                    {cartItems.map(item => {
                      const itemExtrasTotal = item.extras?.reduce((sum, extra) => sum + extra.price, 0) ?? 0;
                      const itemTotal = (item.product.price + itemExtrasTotal) * item.quantity;
                      return (
                        <div key={item.key} className="text-xs">
                          <div className="flex justify-between text-brand-secondary/80">
                            <span>{item.quantity}x {item.product.name}</span>
                            <span>R$ {itemTotal.toFixed(2)}</span>
                          </div>
                          {item.extras && item.extras.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-1 ml-2">
                              {item.extras.map(extra => (
                                <span key={extra.id} className="inline-flex items-center bg-brand-primary-light text-brand-primary text-[9px] font-bold px-1.5 py-0.5 rounded">
                                  {extra.name} {extra.price > 0 && `+R$${extra.price.toFixed(2)}`}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                  <div className="border-t border-brand-secondary/5 mt-3 pt-3 flex justify-between font-bold text-brand-secondary text-sm">
                    <span>Total</span>
                    <span className="text-brand-primary">R$ {cartTotal.toFixed(2)}</span>
                  </div>
                </div>

                <Input
                  label="Seu Nome Completo"
                  placeholder="Ex: Mariana Silva"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  error={errors.name}
                  required
                />

                <Input
                  label="Telefone / WhatsApp"
                  placeholder="Ex: (11) 99999-9999"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  error={errors.phone}
                  type="tel"
                  required
                />

                <div className="bg-brand-primary-light p-3.5 rounded-xl border border-brand-primary/20 text-xs text-brand-secondary/85 leading-relaxed">
                  🧁 <strong>Quase lá!</strong> Seu pedido será enviado diretamente para nosso WhatsApp para combinarmos a entrega/retirada e o pagamento.
                </div>
              </form>
            )}
          </div>

          {/* Footer of Sidebar */}
          {cartItems.length > 0 && (
            <div className="p-6 bg-white border-t border-brand-secondary/5">
              {checkoutStep === 'cart' ? (
                <>
                  <div className="flex justify-between items-center mb-6">
                    <span className="font-medium text-brand-secondary">Subtotal</span>
                    <span className="text-xl font-bold text-brand-primary">R$ {cartTotal.toFixed(2)}</span>
                  </div>
                  <Button
                    variant="primary"
                    className="w-full flex items-center justify-center gap-2 group py-4.5"
                    onClick={() => setCheckoutStep('checkout')}
                  >
                    <span>Fazer Pedido</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </>
              ) : (
                <div className="flex gap-4">
                  <Button
                    variant="outline"
                    className="flex-1 flex items-center justify-center gap-1.5 py-4"
                    onClick={() => setCheckoutStep('cart')}
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Voltar</span>
                  </Button>
                  <Button
                    variant="secondary"
                    className="flex-[2] py-4 bg-[#25D366] hover:bg-[#20ba59] border-none text-white focus:ring-[#25D366]"
                    onClick={handleCheckoutSubmit}
                    isLoading={isSubmitting}
                  >
                    <span>Finalizar no Whats</span>
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartSidebar;
