import React from 'react';
import type { Product } from '../services/productService';
import ProductCard from './ProductCard';

interface Props {
  products: Product[];
  onAddToCart: (product: Product, qty: number) => void;
  onView: (product: Product) => void;
}

export const ProductGrid: React.FC<Props> = ({ products, onAddToCart, onView }) => {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4 xl:gap-8">
      {products.map(product => (
        <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} onView={onView} />
      ))}
    </div>
  );
};

export default ProductGrid;
