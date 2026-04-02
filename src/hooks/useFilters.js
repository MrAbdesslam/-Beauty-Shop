import { useState, useMemo } from 'react';
import { products as allProducts } from '../data/products';

export function useFilters() {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedSkinTypes, setSelectedSkinTypes] = useState([]);
  const [priceRange, setPriceRange] = useState([10, 100]);
  const [minRating, setMinRating] = useState(0);
  const [selectedPromotions, setSelectedPromotions] = useState(["Best Sellers"]);
  const [inStockOnly, setInStockOnly] = useState(true);
  const [sortBy, setSortBy] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 12;

  // Change handlers that also reset pagination
  const updateFilter = (setter) => (val) => {
    setter(val);
    setCurrentPage(1);
  };

  const handleCategoryChange = (category) => {
    updateFilter(setSelectedCategories)(prev => 
      prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]
    );
  };

  const setSingleCategory = (category) => {
    setSelectedCategories([category]);
    setCurrentPage(1);
    // Smooth scroll to the shop section
    const shopEl = document.getElementById('shop');
    if (shopEl) shopEl.scrollIntoView({ behavior: 'smooth' });
  };

  const handlePromotionChange = (promo) => {
    updateFilter(setSelectedPromotions)(prev => 
      prev.includes(promo) ? prev.filter(p => p !== promo) : [...prev, promo]
    );
  };
  
  const handleRemovePill = (type, value) => {
    if (type === 'category') handleCategoryChange(value);
    if (type === 'skinType') updateFilter(setSelectedSkinTypes)([]);
    if (type === 'price') updateFilter(setPriceRange)([10, 100]);
    if (type === 'rating') updateFilter(setMinRating)(0);
    if (type === 'promotion') handlePromotionChange(value);
    if (type === 'inStock') updateFilter(setInStockOnly)(false);
  };

  const clearAllFilters = () => {
    setSelectedCategories([]);
    setSelectedSkinTypes([]);
    setPriceRange([10, 100]);
    setMinRating(0);
    setSelectedPromotions([]);
    setInStockOnly(false);
    setCurrentPage(1);
  };

  const filteredProducts = useMemo(() => {
    return allProducts.filter(product => {
      // Category Match
      if (selectedCategories.length > 0 && !selectedCategories.includes(product.category)) return false;
      
      // Skin Type Match (if product has skinTypes and it matches selected)
      if (selectedSkinTypes.length > 0 && Array.isArray(product.skinType)) {
        // If product has no specified skin types, it might not be relevant to skin type filtering... 
        // We'll require it to include at least one of the selected skin types.
        if (product.skinType.length === 0) return false;
        const matchesSkin = selectedSkinTypes.some(st => product.skinType.includes(st));
        if (!matchesSkin) return false;
      }

      // Price Range Match
      if (product.price < priceRange[0] || product.price > priceRange[1]) return false;

      // Rating Match
      if (product.rating < minRating) return false;

      // Promotions Match
      if (selectedPromotions.length > 0) {
        const matchesPromo = selectedPromotions.some(promo => product.tags.includes(promo));
        if (!matchesPromo) return false;
      }

      // Availability Match
      if (inStockOnly && !product.inStock) return false;

      return true;
    }).sort((a, b) => {
      switch (sortBy) {
        case 'Price: Low to High': return a.price - b.price;
        case 'Price: High to Low': return b.price - a.price;
        case 'Newest First': return (a.isNew === b.isNew) ? 0 : a.isNew ? -1 : 1;
        case 'Best Rating': return b.rating - a.rating;
        default: return a.id - b.id; // default sorting by ID
      }
    });
  }, [selectedCategories, selectedSkinTypes, priceRange, minRating, selectedPromotions, inStockOnly, sortBy]);

  const totalResults = filteredProducts.length;
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  const totalPages = Math.ceil(totalResults / ITEMS_PER_PAGE);

  return {
    state: {
      selectedCategories, selectedSkinTypes, priceRange, minRating, 
      selectedPromotions, inStockOnly, sortBy, currentPage, ITEMS_PER_PAGE
    },
    actions: {
      handleCategoryChange,
      setSingleCategory,
      setSelectedSkinTypes: updateFilter(setSelectedSkinTypes),
      setPriceRange: updateFilter(setPriceRange),
      setMinRating: updateFilter(setMinRating),
      handlePromotionChange,
      setInStockOnly: updateFilter(setInStockOnly),
      setSortBy: (val) => { setSortBy(val); setCurrentPage(1); },
      setCurrentPage,
      handleRemovePill,
      clearAllFilters
    },
    results: {
      products: paginatedProducts,
      totalResults,
      totalPages
    }
  };
}
