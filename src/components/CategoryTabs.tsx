import React from 'react';
import { storeConfig } from '../config/storeConfig';

interface Props {
  activeCategory: string;
  onChange: (category: string) => void;
}

export const CategoryTabs: React.FC<Props> = ({ activeCategory, onChange }) => {
  return (
    <div className="flex flex-wrap gap-3">
      {storeConfig.categories.map(category => (
        <button
          key={category.id}
          onClick={() => onChange(category.id)}
          className={`px-5 py-2 rounded-full text-sm font-semibold transition ${activeCategory === category.id ? 'bg-brand-primary text-white shadow-lg' : 'bg-white text-brand-secondary border border-brand-secondary/10 hover:bg-brand-primary-light hover:text-brand-primary'}`}
        >
          {category.label}
        </button>
      ))}
    </div>
  );
};

export default CategoryTabs;
