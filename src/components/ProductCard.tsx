import React, { useState } from 'react';
import { ShoppingCart, Eye } from 'lucide-react';
import type { Product } from '../services/productService';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import QuantitySelector from './QuantitySelector';
import { storeConfig } from '../config/storeConfig';

interface Props {
  product: Product;
  onAddToCart: (product: Product, qty: number) => void;
  onView?: (product: Product) => void;
}

export const ProductCard: React.FC<Props> = ({ product, onAddToCart, onView }) => {
  const [qty, setQty] = useState(1);

  const categoryLabel = storeConfig.categories.find(c => c.id === product.category)?.label || product.category;

  return (
    <div className="bg-white rounded-xl sm:rounded-2xl border border-brand-primary-light overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex h-full flex-col">
      <div className="relative overflow-hidden aspect-square bg-brand-primary-light/10">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
        <div className="absolute top-2 left-2 sm:top-3 sm:left-3">
          <Badge variant="secondary">{categoryLabel}</Badge>
        </div>
        {product.badge && (
          <div className="absolute top-2 right-2 sm:top-3 sm:right-3">
            <span className="bg-yellow-400 text-white text-[10px] sm:text-[11px] font-bold uppercase px-2.5 py-1 rounded-full shadow">{product.badge}</span>
          </div>
        )}
      </div>

      <div className="p-3 sm:p-4 flex flex-1 flex-col gap-3">
        <div>
          <h3 className="font-serif font-bold text-xs sm:text-sm text-brand-secondary truncate">{product.name}</h3>
          <p className="text-[11px] sm:text-xs text-brand-text/70 mt-1 line-clamp-2">{product.description}</p>
        </div>

        <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="text-[10px] sm:text-xxs text-brand-secondary/50 uppercase tracking-wider">Preço</div>
            <div className="text-base sm:text-lg font-bold text-brand-primary">R$ {product.price.toFixed(2)} /kg</div>
          </div>

          <div className="flex flex-col items-stretch gap-2 sm:items-end">
            <div className="self-start sm:self-auto">
              <QuantitySelector value={qty} onChange={setQty} min={1} max={product.stock || 999} />
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Button size="sm" variant="primary" className="w-full justify-center sm:w-auto" onClick={() => onAddToCart(product, qty)}>
                <ShoppingCart className="w-4 h-4 mr-1.5" /> Adicionar
              </Button>
              <Button size="sm" variant="outline" className="w-full justify-center sm:w-auto" onClick={() => onView && onView(product)}>
                <Eye className="w-4 h-4 mr-1.5" /> Detalhes
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
