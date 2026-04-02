import React, { useState } from 'react';
import AnnouncementBar from './components/AnnouncementBar';
import Navbar from './components/Navbar';
import PageHeader from './components/PageHeader';
import FilterSidebar from './components/FilterSidebar';
import ActiveFilters from './components/ActiveFilters';
import SortBar from './components/SortBar';
import ProductGrid from './components/ProductGrid';
import Pagination from './components/Pagination';
import CategoriesSection from './components/CategoriesSection';
import TrustBar from './components/TrustBar';
import Footer from './components/Footer';
import { useFilters } from './hooks/useFilters';

function App() {
  const { state, actions, results } = useFilters();
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // Calculate items bounds for "Showing X-Y" string
  const startResult = results.totalResults === 0 ? 0 : (state.currentPage - 1) * state.ITEMS_PER_PAGE + 1;
  const endResult = Math.min(state.currentPage * state.ITEMS_PER_PAGE, results.totalResults);

  return (
    <div className="min-h-screen bg-bg-cream flex flex-col font-body text-text-primary">
      {/* Top Navigation & Header */}
      <AnnouncementBar />
      <Navbar />
      <section id="home"><PageHeader /></section>
      <CategoriesSection onSelect={actions.setSingleCategory} />

      {/* Main Content Area */}
      <main id="shop" className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-8 md:py-12">
        <div className="flex flex-col lg:flex-row gap-8 relative">
          
          {/* Left Column: Filters */}
          <div className="lg:w-[260px] flex-shrink-0">
            <FilterSidebar 
              state={state} 
              actions={actions} 
              isOpen={isMobileFiltersOpen}
              onClose={() => setIsMobileFiltersOpen(false)}
            />
          </div>

          {/* Right Column: Products */}
          <div className="flex-1 w-full min-w-0 flex flex-col">
            <SortBar 
              totalResults={results.totalResults} 
              sortBy={state.sortBy} 
              setSortBy={actions.setSortBy}
              startResult={startResult}
              endResult={endResult}
            />
            
            <ActiveFilters 
              filters={state} 
              onRemove={actions.handleRemovePill} 
              onClearAll={actions.clearAllFilters} 
            />

            <div className="flex-grow">
              <ProductGrid products={results.products} />
            </div>

            <Pagination 
              currentPage={state.currentPage} 
              totalPages={results.totalPages} 
              onPageChange={actions.setCurrentPage} 
            />
          </div>
        </div>
      </main>

      {/* Trust Elements & Footer */}
      <section id="about"><TrustBar /></section>
      <footer id="blogs"><Footer /></footer>

      {/* Mobile Sticky Filter Button */}
      <div className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-40">
        <button 
          onClick={() => setIsMobileFiltersOpen(true)}
          className="bg-primary-dark text-white px-6 py-3 rounded-full font-body font-bold text-sm shadow-xl flex items-center gap-2 hover:bg-primary-medium transition-colors border border-white/20"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
          </svg>
          Filters
        </button>
      </div>
    </div>
  );
}

export default App;
