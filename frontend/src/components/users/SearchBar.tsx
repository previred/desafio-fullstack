import { Search, X } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export const SearchBar = ({ value, onChange }: SearchBarProps) => {
  return (
    <div className="relative group">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)] group-focus-within:text-[var(--primary)] transition-colors" size={20} />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Buscar por nombre o correo..."
        aria-label="Buscar usuarios"
        className="w-full pl-12 pr-12 py-3.5 bg-[var(--bg-card)] border border-[var(--border)] rounded-xl
          text-[var(--text-primary)] text-sm placeholder:text-[var(--text-muted)]
          focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)]
          hover:border-[var(--text-muted)] transition-all duration-200"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          aria-label="Limpiar busqueda"
          className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-lg
            text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-main)]
            transition-colors"
        >
          <X size={18} />
        </button>
      )}
    </div>
  );
};
