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
    <div className="bg-white rounded-2xl border border-brand-primary-light overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
      <div className="relative overflow-hidden aspect-square bg-brand-primary-light/10">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
        <div className="absolute top-3 left-3">
          <Badge variant="secondary">{categoryLabel}</Badge>
        </div>
        {product.badge && (
          <div className="absolute top-3 right-3">
            <span className="bg-yellow-400 text-white text-[11px] font-bold uppercase px-3 py-1 rounded-full shadow">{product.badge}</span>
          </div>
        )}
      </div>

      <div className="p-4 flex flex-col gap-3">
        <div>
          <h3 className="font-serif font-bold text-sm text-brand-secondary truncate">{product.name}</h3>
          <p className="text-xs text-brand-text/70 mt-1 line-clamp-2">{product.description}</p>
        </div>

        <div className="flex items-center justify-between mt-2">
          <div>
            <div className="text-xxs text-brand-secondary/50 uppercase tracking-wider">Preço</div>
            <div className="text-lg font-bold text-brand-primary">R$ {product.price.toFixed(2)} /kg</div>
          </div>

          <div className="flex flex-col items-end gap-2">
            <QuantitySelector value={qty} onChange={setQty} min={1} max={product.stock || 999} />
            <div className="flex gap-2">
              <Button size="sm" variant="primary" onClick={() => onAddToCart(product, qty)}>
                <ShoppingCart className="w-4 h-4 mr-1.5" /> Adicionar
              </Button>
              <Button size="sm" variant="outline" onClick={() => onView && onView(product)}>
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
