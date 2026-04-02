import { Star, Check, SlidersHorizontal, X } from 'lucide-react';
import React, { useState, useRef, useEffect } from 'react';

const CATEGORIES = [
  { label: "Skin Care", image: "/images/pexels-cottonbro-3997391.jpg" },
  { label: "Makeup", image: "/images/pexels-karola-g-5238084.jpg" },
  { label: "Hair Care", image: "/images/pexels-valeriya-1961784.jpg" },
  { label: "Fragrances", image: "/images/pexels-laurachouette-21308532.jpg" },
  { label: "Nail Care", image: "/images/pexels-alesiakozik-7796745.jpg" },
  { label: "Body Care", image: "/images/pexels-polina-kovaleva-8100790.jpg" }
];
const SKIN_TYPES = ["Normal", "Oily", "Dry", "Combination", "Sensitive"];
const PROMOTIONS = ["New Arrivals", "Best Sellers", "On Sale"];

function PriceSlider({ min, max, value, onChange }) {
  const [minVal, setMinVal] = useState(value[0]);
  const [maxVal, setMaxVal] = useState(value[1]);
  const minValRef = useRef(value[0]);
  const maxValRef = useRef(value[1]);
  const range = useRef(null);

  // Update internal state when external value changes
  useEffect(() => {
    setMinVal(value[0]);
    setMaxVal(value[1]);
  }, [value]);

  const handleMinChange = (event) => {
    const value = Math.min(Number(event.target.value), maxVal - 1);
    setMinVal(value);
    minValRef.current = value;
    onChange([value, maxVal]);
  };

  const handleMaxChange = (event) => {
    const value = Math.max(Number(event.target.value), minVal + 1);
    setMaxVal(value);
    maxValRef.current = value;
    onChange([minVal, value]);
  };

  // Convert to percentage
  const getPercent = (value) => Math.round(((value - min) / (max - min)) * 100);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    const minPercent = getPercent(minVal);
    const maxPercent = getPercent(maxValRef.current);
    if (range.current) {
      range.current.style.left = `${minPercent}%`;
      range.current.style.width = `${maxPercent - minPercent}%`;
    }
  }, [minVal, maxVal, min, max]);

  return (
    <div className="pt-2 pb-6">
      <div className="relative h-1 w-full flex items-center bg-ui-border rounded-full mb-6">
        <div ref={range} className="absolute h-1 bg-primary-medium rounded-full" />
        <input
          type="range"
          min={min}
          max={max}
          value={minVal}
          onChange={handleMinChange}
          className="absolute w-full h-1 -top-1 pointer-events-none appearance-none bg-transparent opacity-0 cursor-pointer [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 z-30"
          style={{ zIndex: minVal > max - 100 ? "5" : "3" }} // overlap fix
        />
        <input
          type="range"
          min={min}
          max={max}
          value={maxVal}
          onChange={handleMaxChange}
          className="absolute w-full h-1 -top-1 pointer-events-none appearance-none bg-transparent opacity-0 cursor-pointer [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 z-40"
        />
        
        {/* Custom thumbs */}
        <div 
          className="w-4 h-4 bg-white border-2 border-primary-medium rounded-full absolute -ml-2 top-1/2 -translate-y-1/2 pointer-events-none shadow"
          style={{ left: `${getPercent(minVal)}%` }}
        />
        <div 
          className="w-4 h-4 bg-white border-2 border-primary-medium rounded-full absolute -ml-2 top-1/2 -translate-y-1/2 pointer-events-none shadow"
          style={{ left: `${getPercent(maxVal)}%` }}
        />
      </div>
      <div className="font-body text-sm font-medium text-text-primary text-center">
        Price: ${minVal.toFixed(2)} - ${maxVal.toFixed(2)}
      </div>
    </div>
  );
}


export default function FilterSidebar({ state, actions, isOpen, onClose }) {
  // Mobile overlay logic
  const sidebarClasses = `
    fixed inset-y-0 left-0 z-50 w-72 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out px-6 py-6 overflow-y-auto
    lg:relative lg:translate-x-0 lg:w-full lg:bg-transparent lg:shadow-none lg:p-0 lg:z-0
    ${isOpen ? 'translate-x-0' : '-translate-x-full'}
  `;

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/40 z-40 lg:hidden transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Sidebar Container */}
      <aside className={sidebarClasses}>
        <div className="flex justify-between items-center mb-6 lg:hidden">
          <h2 className="font-display text-xl font-bold flex items-center gap-2">
            <SlidersHorizontal size={20} />
            Filters
          </h2>
          <button onClick={onClose} className="p-2 text-text-secondary hover:text-primary-dark">
            <X size={24} />
          </button>
        </div>

        {/* Categories Section */}
        <div className="mb-8 border-b-2 border-ui-border/50 pb-6">
          <h3 className="font-body text-base font-bold text-text-primary mb-4">By Categories</h3>
          <div className="space-y-3">
            {CATEGORIES.map(cat => (
              <div 
                key={cat.label} 
                className="flex items-center gap-3 cursor-pointer group"
                onClick={() => actions.setSingleCategory(cat.label)}
              >
                <div 
                  onClick={(e) => {
                    e.stopPropagation();
                    actions.toggleCategory?.(cat.label) || actions.handleCategoryChange(cat.label);
                  }}
                  className={`w-5 h-5 rounded border ${state.selectedCategories.includes(cat.label) ? 'bg-primary-dark border-primary-dark' : 'border-ui-border bg-white'} group-hover:border-primary-medium flex items-center justify-center transition-colors flex-shrink-0`}
                >
                  {state.selectedCategories.includes(cat.label) && <Check size={14} className="text-white" strokeWidth={3} />}
                </div>
                {/* Category Thumbnail */}
                <div className="w-8 h-8 rounded-full overflow-hidden border border-ui-border flex-shrink-0 group-hover:border-primary-light transition-colors">
                  <img src={cat.image} alt={cat.label} className="w-full h-full object-cover" />
                </div>
                <span className={`font-body text-sm ${state.selectedCategories.includes(cat.label) ? 'text-primary-dark font-medium' : 'text-text-secondary group-hover:text-primary-medium'} transition-colors`}>
                  {cat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Skin Type (Radio Buttons visually) */}
        <div className="mb-8 border-b-2 border-ui-border/50 pb-6">
          <h3 className="font-body text-base font-bold text-text-primary mb-4">By Skin Type</h3>
          <div className="space-y-3">
            {SKIN_TYPES.map(type => (
              <label key={type} className="flex items-center gap-3 cursor-pointer group">
                <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${state.selectedSkinTypes.includes(type) ? 'border-primary-medium' : 'border-ui-border group-hover:border-primary-medium'} transition-colors`}>
                  <div className={`w-3 h-3 rounded-full bg-primary-dark transition-transform ${state.selectedSkinTypes.includes(type) ? 'scale-100' : 'scale-0'}`} />
                </div>
                {/* Notice that we use setSelectedSkinTypes arrays, but prompt said "radio button", so we can make it essentially single select by replacing the array */}
                <input 
                  type="radio" 
                  name="skinType" 
                  className="hidden" 
                  checked={state.selectedSkinTypes.includes(type)} 
                  onChange={() => actions.setSelectedSkinTypes([type])} 
                />
                <span className={`font-body text-sm ${state.selectedSkinTypes.includes(type) ? 'text-primary-dark font-medium' : 'text-text-secondary group-hover:text-primary-medium'} transition-colors`}>
                  {type}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div className="mb-8 border-b-2 border-ui-border/50 pb-6">
          <h3 className="font-body text-base font-bold text-text-primary mb-4">Price Range</h3>
          <PriceSlider min={10} max={100} value={state.priceRange} onChange={actions.setPriceRange} />
        </div>

        {/* Review / Rating Filter */}
        <div className="mb-8 border-b-2 border-ui-border/50 pb-6">
          <h3 className="font-body text-base font-bold text-text-primary mb-4">By Rating</h3>
          <div className="space-y-3">
            {[5, 4, 3, 2, 1].map(ratingValue => (
              <button 
                key={ratingValue}
                onClick={() => actions.setMinRating(ratingValue)}
                className={`flex items-center gap-2 group w-full ${state.minRating === ratingValue ? 'opacity-100' : 'opacity-60 hover:opacity-100'} transition-opacity`}
              >
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map(starIndex => (
                    <Star 
                      key={starIndex} 
                      size={16} 
                      className={starIndex <= ratingValue ? 'fill-accent-gold text-accent-gold' : 'fill-transparent text-ui-border'} 
                    />
                  ))}
                </div>
                <span className="font-body text-sm text-text-secondary group-hover:text-text-primary ml-1">
                  {ratingValue} Star{ratingValue !== 1 ? 's' : ''}
                </span>
                {state.minRating === ratingValue && (
                  <Check size={14} className="text-primary-medium ml-auto" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Promotions */}
        <div className="mb-8 border-b-2 border-ui-border/50 pb-6">
          <h3 className="font-body text-base font-bold text-text-primary mb-4">By Promotions</h3>
          <div className="space-y-3">
            {PROMOTIONS.map(promo => (
              <label key={promo} className="flex items-center gap-3 cursor-pointer group">
                <div className={`w-5 h-5 rounded border ${state.selectedPromotions.includes(promo) ? 'bg-primary-dark border-primary-dark' : 'border-ui-border bg-white'} group-hover:border-primary-medium flex items-center justify-center transition-colors`}>
                  {state.selectedPromotions.includes(promo) && <Check size={14} className="text-white" strokeWidth={3} />}
                </div>
                <span className={`font-body text-sm ${state.selectedPromotions.includes(promo) ? 'text-primary-dark font-medium' : 'text-text-secondary group-hover:text-primary-medium'} transition-colors`}>
                  {promo}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Availability */}
        <div className="mb-6">
          <h3 className="font-body text-base font-bold text-text-primary mb-4">Availability</h3>
          <div className="space-y-3">
            <label className="flex items-center gap-3 cursor-pointer group">
              <div className={`w-5 h-5 rounded border ${state.inStockOnly ? 'bg-primary-dark border-primary-dark' : 'border-ui-border bg-white'} group-hover:border-primary-medium flex items-center justify-center transition-colors`}>
                {state.inStockOnly && <Check size={14} className="text-white" strokeWidth={3} />}
              </div>
              <input 
                type="checkbox" 
                className="hidden" 
                checked={state.inStockOnly}
                onChange={() => actions.setInStockOnly(!state.inStockOnly)}
              />
              <span className={`font-body text-sm ${state.inStockOnly ? 'text-primary-dark font-medium' : 'text-text-secondary group-hover:text-primary-medium'} transition-colors`}>
                In Stock
              </span>
            </label>
            
            <label className="flex items-center gap-3 cursor-pointer group opacity-50 relative pointer-events-none">
              <div className="w-5 h-5 rounded border border-ui-border bg-white" />
              <span className="font-body text-sm text-text-secondary">Out of Stocks</span>
            </label>
          </div>
        </div>
      </aside>
    </>
  );
}
