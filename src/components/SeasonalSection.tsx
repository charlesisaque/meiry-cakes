import React from 'react';
import type { Product } from '../services/productService';
import ProductCard from './ProductCard';

interface Props {
  title: string;
  products: Product[];
  onAddToCart: (product: Product, qty: number) => void;
  onView: (product: Product) => void;
}

export const SeasonalSection: React.FC<Props> = ({ title, products, onAddToCart, onView }) => (
  <section className="space-y-6">
    <div className="flex items-center justify-between gap-4">
      <div>
        <span className="inline-block text-sm font-semibold uppercase tracking-[0.2em] text-brand-primary">Especial</span>
        <h2 className="mt-3 text-3xl font-serif font-bold text-brand-secondary">{title}</h2>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {products.map(product => (
        <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} onView={onView} />
      ))}
    </div>
  </section>
);

export default SeasonalSection;
