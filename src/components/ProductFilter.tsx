import React from 'react';
import { storeConfig } from '../config/storeConfig';
import { Button } from './ui/Button';

interface Props {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

export const ProductFilter: React.FC<Props> = ({ selectedCategory, onSelectCategory }) => {
  return (
    <div className="flex flex-wrap gap-2">
      {storeConfig.categories.map(category => (
        <Button
          key={category.id}
          variant={selectedCategory === category.id ? 'primary' : 'outline'}
          size="sm"
          onClick={() => onSelectCategory(category.id)}
        >
          {category.label}
        </Button>
      ))}
    </div>
  );
};

export default ProductFilter;
