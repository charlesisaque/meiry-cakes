import React from 'react';
import { Search } from 'lucide-react';

interface Props {
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
}

const SearchBar: React.FC<Props> = ({ value, placeholder = 'Buscar...', onChange }) => {
  return (
    <div className="relative w-full md:w-80">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-secondary/40 w-4 h-4" />
      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full pl-11 pr-4 py-3 rounded-full border border-brand-secondary/15 bg-brand-bg/40 text-sm text-brand-secondary focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary"
      />
    </div>
  );
};

export default SearchBar;
