import React from 'react';
import { X, Check } from 'lucide-react';
import type { Product } from '../services/productService';
import type { CartExtra } from '../context/CartContext';
import { Button } from './ui/Button';
import QuantitySelector from './QuantitySelector';

interface ExtraOption {
  id: string;
  name: string;
  price: number;
  description: string;
}

interface Props {
  product: Product | null;
  isOpen: boolean;
  quantity: number;
  extraOptions: ExtraOption[];
  selectedExtras: CartExtra[];
  onToggleExtra: (extra: CartExtra) => void;
  onClose: () => void;
  onQuantityChange: (qty: number) => void;
  onAddToCart: () => void;
}

export const ProductModal: React.FC<Props> = ({ product, isOpen, onClose, quantity, onQuantityChange, onAddToCart, extraOptions, selectedExtras, onToggleExtra }) => {
  if (!isOpen || !product) return null;

  const extrasTotal = selectedExtras.reduce((total, extra) => total + extra.price, 0);
  const totalPrice = product.price + extrasTotal;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-4xl rounded-[2rem] bg-white shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between px-6 py-4 border-b border-brand-secondary/10">
          <div>
            <h2 className="text-2xl font-serif font-bold text-brand-secondary">{product.name}</h2>
            <p className="text-sm text-brand-secondary/70">{product.category}</p>
          </div>
          <button className="text-brand-secondary hover:text-brand-primary" onClick={onClose}>
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="overflow-y-auto flex-1 p-6">
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-6">
            <div className="rounded-[1.75rem] overflow-hidden bg-brand-primary-light/10">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover min-h-[320px]" />
            </div>
            <div className="space-y-5">
              <div className="rounded-3xl bg-brand-bg p-5 border border-brand-secondary/10 shadow-sm">
                <div className="text-3xl font-bold text-brand-primary">R$ {product.price.toFixed(2)} /kg</div>
                <p className="mt-3 text-sm text-brand-secondary/80">{product.description || 'Delicioso bolo artesanal preparado com ingredientes selecionados.'}</p>
              </div>

              <div className="rounded-3xl bg-white border border-brand-secondary/10 p-5 shadow-sm space-y-5">
                <div>
                  <h3 className="font-semibold text-brand-secondary mb-3">Adicionais de Acabamento</h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {extraOptions.map(extra => {
                      const isSelected = selectedExtras.some(selected => selected.id === extra.id);
                      return (
                        <button
                          key={extra.id}
                          type="button"
                          onClick={() => onToggleExtra({ id: extra.id, name: extra.name, price: extra.price })}
                          className={`w-full rounded-2xl border-2 p-4 text-left transition-all ${isSelected ? 'border-brand-primary bg-brand-primary-light/20 shadow-md' : 'border-brand-secondary/10 bg-white hover:border-brand-primary/50'}`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-start gap-3 flex-1">
                              <div className={`w-5 h-5 rounded-lg border-2 flex items-center justify-center shrink-0 mt-0.5 transition ${isSelected ? 'bg-brand-primary border-brand-primary' : 'border-brand-secondary/20'}`}>
                                {isSelected && <Check className="w-3.5 h-3.5 text-white" />}
                              </div>
                              <div>
                                <p className="font-semibold text-brand-secondary">{extra.name}</p>
                                <p className="text-xs text-brand-secondary/70 mt-1">{extra.description}</p>
                              </div>
                            </div>
                            <span className={`text-sm font-bold shrink-0 ${isSelected ? 'text-brand-primary' : 'text-brand-secondary/60'}`}>
                              {extra.price > 0 ? `+R$ ${extra.price.toFixed(2)}` : '✓'}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {selectedExtras.length > 0 && (
                  <div className="bg-brand-primary/5 rounded-2xl p-4 border border-brand-primary/20">
                    <p className="text-xs font-semibold text-brand-primary mb-2">Selecionados:</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedExtras.map(extra => (
                        <span key={extra.id} className="inline-flex items-center gap-1 bg-brand-primary text-white text-xs font-semibold px-3 py-1 rounded-full">
                          {extra.name}
                          <button
                            type="button"
                            onClick={() => onToggleExtra(extra)}
                            className="ml-1 hover:opacity-70"
                          >
                            ✕
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="rounded-3xl bg-brand-bg p-5 border border-brand-secondary/10 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-brand-secondary/60 uppercase tracking-wide">Subtotal</p>
                      <p className="text-sm text-brand-secondary/80 mt-1">Produto: R$ {product.price.toFixed(2)}</p>
                      {selectedExtras.length > 0 && (
                        <p className="text-sm text-brand-secondary/80">Adicionais: R$ {extrasTotal.toFixed(2)}</p>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-brand-secondary/60 uppercase tracking-wide mb-1">Total</p>
                      <p className="text-2xl font-bold text-brand-primary">R$ {totalPrice.toFixed(2)}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-brand-secondary">Quantidade</h3>
                    <QuantitySelector value={quantity} onChange={onQuantityChange} min={1} max={product.stock || 999} />
                  </div>
                  <Button variant="primary" className="w-full" onClick={onAddToCart}>
                    Adicionar ao Carrinho
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
