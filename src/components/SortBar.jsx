export default function SortBar({ totalResults, sortBy, setSortBy, startResult, endResult }) {
  const sortOptions = [
    "Default Sorting",
    "Price: Low to High",
    "Price: High to Low",
    "Newest First",
    "Best Rating"
  ];

  return (
    <div className="flex flex-col sm:flex-row justify-between items-center bg-white p-4 rounded-xl border border-ui-border mb-6 gap-4 sm:gap-0">
      <p className="font-body text-sm text-text-secondary">
        Showing {startResult}–{endResult} of {totalResults} results
      </p>
      
      <div className="flex items-center gap-3">
        <label htmlFor="sortBy" className="font-body text-sm font-medium text-text-primary hidden sm:block">
          Sort by:
        </label>
        <div className="relative">
          <select
            id="sortBy"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="appearance-none bg-bg-cream border border-ui-border text-text-primary font-body text-sm rounded-lg pl-4 pr-10 py-2 focus:outline-none focus:ring-2 focus:ring-primary-light focus:border-transparent cursor-pointer"
          >
            {sortOptions.map(option => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
          {/* Custom Select Arrow */}
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-text-secondary">
            <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
              <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" fillRule="evenodd"></path>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
