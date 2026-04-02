import { X } from 'lucide-react';

export default function ActiveFilters({ filters, onRemove, onClearAll }) {
  const activePills = [];

  // Generate pills based on state
  filters.selectedCategories.forEach(cat => {
    activePills.push({ id: `cat-${cat}`, type: 'category', value: cat, label: cat });
  });

  // Price (only show if it's not the default 10-100)
  if (filters.priceRange[0] > 10 || filters.priceRange[1] < 100) {
    activePills.push({
      id: 'price',
      type: 'price',
      value: filters.priceRange,
      label: `Price: $${filters.priceRange[0].toFixed(2)} - $${filters.priceRange[1].toFixed(2)}`
    });
  }

  // Rating
  if (filters.minRating > 0) {
    activePills.push({
      id: 'rating',
      type: 'rating',
      value: filters.minRating,
      label: `Rating: ${filters.minRating}★ & Up`
    });
  }

  // Promotions
  filters.selectedPromotions.forEach(promo => {
    activePills.push({ id: `promo-${promo}`, type: 'promotion', value: promo, label: promo });
  });

  // Skin Type (combining since it's an array now vs original single radio, wait the prompt said "radio buttons" for Skin Type, so it's probably just 1 element, or we keep it as an array to be safe)
  filters.selectedSkinTypes.forEach(st => {
    activePills.push({ id: `skin-${st}`, type: 'skinType', value: st, label: st });
  });

  // In Stock
  if (filters.inStockOnly) {
    activePills.push({
      id: 'instock',
      type: 'inStock',
      value: true,
      label: 'In Stock'
    });
  }

  if (activePills.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2 mb-6">
      <span className="font-body text-sm font-medium text-text-primary mr-2">Active Filters:</span>
      
      {activePills.map(pill => (
        <span 
          key={pill.id} 
          className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary-dark text-white rounded-full font-body text-[13px] animate-[scale-in_0.2s_ease-out_forwards]"
        >
          {pill.label}
          <button 
            onClick={() => onRemove(pill.type, pill.value)}
            className="hover:text-accent-gold transition-colors focus:outline-none"
            aria-label={`Remove filter for ${pill.label}`}
          >
            <X size={14} className="stroke-[2.5px]" />
          </button>
        </span>
      ))}

      <button 
        onClick={onClearAll}
        className="ml-auto font-body text-sm text-primary-medium hover:text-primary-dark underline underline-offset-4 transition-colors font-medium decoration-primary-medium/30 hover:decoration-primary-dark"
      >
        Clear All
      </button>
    </div>
  );
}
