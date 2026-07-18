import React from 'react';
import { Plus, Minus } from 'lucide-react';

interface Props {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
}

export const QuantitySelector: React.FC<Props> = ({ value, onChange, min = 1, max = 999 }) => {
  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => onChange(Math.max(min, value - 1))}
        className="w-8 h-8 rounded-full bg-brand-bg flex items-center justify-center hover:bg-brand-primary-light transition-colors"
        aria-label="Diminuir"
      >
        <Minus className="w-4 h-4" />
      </button>
      <div className="min-w-[36px] text-center font-semibold">{value}</div>
      <button
        onClick={() => onChange(Math.min(max, value + 1))}
        className="w-8 h-8 rounded-full bg-brand-bg flex items-center justify-center hover:bg-brand-primary-light transition-colors"
        aria-label="Aumentar"
      >
        <Plus className="w-4 h-4" />
      </button>
    </div>
  );
};

export default QuantitySelector;
