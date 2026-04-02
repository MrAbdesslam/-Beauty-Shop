import { useState, useEffect, useRef } from 'react';
import { Search, Heart, ShoppingBag, User, Menu, X, Star, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';

// ─── Small reusable mini-product row ────────────────────────────────────────
function MiniProductRow({ product, onRemove, qty }) {
  return (
    <div className="flex items-center gap-3 py-2">
      <img
        src={product.image}
        alt={product.name}
        className="w-12 h-12 rounded-lg object-cover flex-shrink-0 border border-ui-border"
      />
      <div className="flex-1 min-w-0">
        <p className="font-body text-sm font-medium text-text-primary truncate">{product.name}</p>
        <p className="font-body text-xs text-text-secondary">{product.category}</p>
        <p className="font-body text-sm font-bold text-primary-dark">
          ${product.price.toFixed(2)}{qty > 1 && <span className="text-text-secondary font-normal"> ×{qty}</span>}
        </p>
      </div>
      {onRemove && (
        <button
          onClick={() => onRemove(product.id)}
          className="p-1.5 text-text-secondary hover:text-red-500 transition-colors flex-shrink-0"
          aria-label="Remove"
        >
          <Trash2 size={14} />
        </button>
      )}
    </div>
  );
}

// ─── Dropdown wrapper ────────────────────────────────────────────────────────
function Dropdown({ children, className = '' }) {
  return (
    <div className={`absolute right-0 top-full mt-3 bg-white border border-ui-border rounded-2xl shadow-xl z-50 ${className}`}>
      {children}
    </div>
  );
}

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // active panel: 'search' | 'wishlist' | 'cart' | 'profile' | null
  const [activePanel, setActivePanel] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const navRef = useRef(null);
  const { cartItems, cartCount, removeFromCart, wishlist, toggleWishlist } = useCart();

  // Wishlist products resolved from IDs
  const wishlistProducts = products.filter(p => wishlist.includes(p.id));

  // Live search results (max 5)
  const searchResults = searchQuery.trim().length >= 1
    ? products.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close panel when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setActivePanel(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggle = (panel) => {
    setActivePanel(prev => (prev === panel ? null : panel));
    if (panel !== 'search') setSearchQuery('');
  };

  const navLinks = [
    { label: 'Home',     id: 'home' },
    { label: 'Shop',     id: 'shop' },
    { label: 'Skin Care', id: 'skin-care' },
    { label: 'Makeup',   id: 'makeup' },
    { label: 'Hair Care', id: 'hair-care' },
    { label: 'About Us', id: 'about' },
    { label: 'Blogs',    id: 'blogs' },
  ];

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setIsMobileMenuOpen(false);
  };

  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <nav
      ref={navRef}
      className={`bg-white border-b border-ui-border sticky top-0 z-40 transition-shadow duration-300 ${isScrolled ? 'shadow-sm' : ''}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Mobile Menu Button */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-text-primary p-2"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Logo */}
          <div className="flex-shrink-0 flex items-center justify-center lg:justify-start flex-1 lg:flex-none">
            <a href="#" className="flex items-center gap-2">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary-dark">
                <path d="M12 22C12 22 20 16 20 9C20 4.58172 16.4183 1 12 1C7.58172 1 4 4.58172 4 9C4 16 12 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M12 22V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M12 12C12 12 15 10 15 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="font-body font-bold text-xl text-primary-dark tracking-tight">Beauty Shop.</span>
            </a>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex flex-1 justify-center space-x-8">
            {navLinks.map(({ label, id }) => (
              <button
                key={id}
                onClick={() => scrollToSection(id)}
                className={`font-body text-sm font-medium transition-colors hover:text-primary-light ${label === 'Shop' ? 'text-primary-dark border-b-2 border-primary-dark' : 'text-text-primary'}`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Right Icons */}
          <div className="flex items-center space-x-1 sm:space-x-2 relative">

            {/* ── Search ── */}
            <div className="relative">
              <button
                onClick={() => toggle('search')}
                className={`p-2 transition-colors rounded-lg ${activePanel === 'search' ? 'text-primary-dark bg-bg-cream' : 'text-text-primary hover:text-primary-light'}`}
                aria-label="Search"
              >
                <Search size={20} />
              </button>

              {activePanel === 'search' && (
                <Dropdown className="w-80">
                  <div className="p-3 border-b border-ui-border">
                    <div className="flex items-center gap-2 bg-bg-cream rounded-xl px-3 py-2">
                      <Search size={16} className="text-text-secondary flex-shrink-0" />
                      <input
                        autoFocus
                        type="text"
                        placeholder="Search products..."
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                        className="bg-transparent font-body text-sm text-text-primary placeholder-text-secondary outline-none flex-1"
                      />
                      {searchQuery && (
                        <button onClick={() => setSearchQuery('')} className="text-text-secondary hover:text-text-primary">
                          <X size={14} />
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="max-h-72 overflow-y-auto">
                    {searchQuery.trim().length === 0 ? (
                      <div className="px-4 py-6 text-center">
                        <Search size={28} className="mx-auto text-ui-border mb-2" />
                        <p className="font-body text-sm text-text-secondary">Start typing to search…</p>
                      </div>
                    ) : searchResults.length === 0 ? (
                      <div className="px-4 py-6 text-center">
                        <p className="font-body text-sm text-text-secondary">No products found for "<strong>{searchQuery}</strong>"</p>
                      </div>
                    ) : (
                      <div className="px-3 divide-y divide-ui-border/50">
                        {searchResults.map(p => (
                          <div key={p.id} className="flex items-center gap-3 py-2.5 hover:bg-bg-cream rounded-lg px-1 cursor-pointer transition-colors">
                            <img src={p.image} alt={p.name} className="w-10 h-10 rounded-lg object-cover border border-ui-border flex-shrink-0" />
                            <div className="flex-1 min-w-0">
                              <p className="font-body text-sm font-medium text-text-primary truncate">{p.name}</p>
                              <p className="font-body text-xs text-text-secondary">{p.category}</p>
                            </div>
                            <div className="text-right flex-shrink-0">
                              <p className="font-body text-sm font-bold text-primary-dark">${p.price.toFixed(2)}</p>
                              <div className="flex items-center gap-0.5 justify-end">
                                <Star size={10} className="fill-accent-gold text-accent-gold" />
                                <span className="font-body text-xs text-text-secondary">{p.rating}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </Dropdown>
              )}
            </div>

            {/* ── Wishlist ── */}
            <div className="relative">
              <button
                onClick={() => toggle('wishlist')}
                className={`p-2 transition-colors relative rounded-lg ${activePanel === 'wishlist' ? 'text-primary-dark bg-bg-cream' : 'text-text-primary hover:text-primary-light'}`}
                aria-label="Wishlist"
              >
                <Heart size={20} />
                {wishlist.length > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-accent-gold rounded-full" />
                )}
              </button>

              {activePanel === 'wishlist' && (
                <Dropdown className="w-80">
                  <div className="px-4 py-3 border-b border-ui-border flex items-center justify-between">
                    <h3 className="font-body font-bold text-sm text-text-primary">My Wishlist</h3>
                    <span className="font-body text-xs text-text-secondary bg-bg-cream px-2 py-0.5 rounded-full">{wishlist.length} items</span>
                  </div>
                  <div className="max-h-72 overflow-y-auto">
                    {wishlistProducts.length === 0 ? (
                      <div className="px-4 py-8 text-center">
                        <Heart size={28} className="mx-auto text-ui-border mb-2" />
                        <p className="font-body text-sm text-text-secondary">No liked products yet</p>
                      </div>
                    ) : (
                      <div className="px-3 divide-y divide-ui-border/50">
                        {wishlistProducts.map(p => (
                          <MiniProductRow
                            key={p.id}
                            product={p}
                            onRemove={(id) => toggleWishlist(id)}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </Dropdown>
              )}
            </div>

            {/* ── Cart ── */}
            <div className="relative">
              <button
                onClick={() => toggle('cart')}
                className={`p-2 transition-colors relative rounded-lg ${activePanel === 'cart' ? 'text-primary-dark bg-bg-cream' : 'text-text-primary hover:text-primary-light'}`}
                aria-label="Cart"
              >
                <ShoppingBag size={20} />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] font-bold leading-none text-white translate-x-1/4 -translate-y-1/4 bg-primary-dark rounded-full">
                    {cartCount}
                  </span>
                )}
              </button>

              {activePanel === 'cart' && (
                <Dropdown className="w-80">
                  <div className="px-4 py-3 border-b border-ui-border flex items-center justify-between">
                    <h3 className="font-body font-bold text-sm text-text-primary">My Cart</h3>
                    <span className="font-body text-xs text-text-secondary bg-bg-cream px-2 py-0.5 rounded-full">{cartCount} items</span>
                  </div>
                  <div className="max-h-64 overflow-y-auto">
                    {cartItems.length === 0 ? (
                      <div className="px-4 py-8 text-center">
                        <ShoppingBag size={28} className="mx-auto text-ui-border mb-2" />
                        <p className="font-body text-sm text-text-secondary">Your cart is empty</p>
                      </div>
                    ) : (
                      <div className="px-3 divide-y divide-ui-border/50">
                        {cartItems.map(item => (
                          <MiniProductRow
                            key={item.id}
                            product={item}
                            qty={item.quantity}
                            onRemove={removeFromCart}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                  {cartItems.length > 0 && (
                    <div className="px-4 py-3 border-t border-ui-border">
                      <div className="flex justify-between items-center mb-3">
                        <span className="font-body text-sm text-text-secondary">Total</span>
                        <span className="font-body text-base font-bold text-primary-dark">${cartTotal.toFixed(2)}</span>
                      </div>
                      <button className="w-full bg-primary-dark text-white font-body font-bold text-sm py-2.5 rounded-xl hover:bg-primary-medium transition-colors">
                        Checkout
                      </button>
                    </div>
                  )}
                </Dropdown>
              )}
            </div>

            {/* ── Profile ── */}
            <div className="relative hidden sm:block">
              <button
                onClick={() => toggle('profile')}
                className={`p-2 transition-colors rounded-lg ${activePanel === 'profile' ? 'text-primary-dark bg-bg-cream' : 'text-text-primary hover:text-primary-light'}`}
                aria-label="Account"
              >
                <User size={20} />
              </button>

              {activePanel === 'profile' && (
                <Dropdown className="w-64">
                  {/* Avatar + name */}
                  <div className="px-4 pt-4 pb-3 border-b border-ui-border text-center">
                    <div className="w-14 h-14 bg-bg-cream border-2 border-primary-light rounded-full flex items-center justify-center mx-auto mb-2">
                      <User size={26} className="text-primary-dark" />
                    </div>
                    <p className="font-body font-bold text-sm text-text-primary">Guest User</p>
                    <p className="font-body text-xs text-text-secondary mt-0.5">guest@beautyshop.com</p>
                  </div>
                  {/* Stats */}
                  <div className="grid grid-cols-2 divide-x divide-ui-border border-b border-ui-border">
                    <div className="py-3 text-center">
                      <p className="font-body font-bold text-base text-primary-dark">{wishlist.length}</p>
                      <p className="font-body text-xs text-text-secondary">Wishlist</p>
                    </div>
                    <div className="py-3 text-center">
                      <p className="font-body font-bold text-base text-primary-dark">{cartCount}</p>
                      <p className="font-body text-xs text-text-secondary">In Cart</p>
                    </div>
                  </div>
                  {/* Actions */}
                  <div className="p-3 space-y-1">
                    {['My Orders', 'My Profile', 'Settings'].map(item => (
                      <button key={item} className="w-full text-left px-3 py-2 font-body text-sm text-text-primary hover:bg-bg-cream hover:text-primary-dark rounded-lg transition-colors">
                        {item}
                      </button>
                    ))}
                    <div className="pt-1 border-t border-ui-border mt-1">
                      <button className="w-full text-left px-3 py-2 font-body text-sm text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                        Sign Out
                      </button>
                    </div>
                  </div>
                </Dropdown>
              )}
            </div>

          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-16 left-0 w-full bg-white border-b border-ui-border shadow-md z-50">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {navLinks.map(({ label, id }) => (
              <button
                key={id}
                onClick={() => scrollToSection(id)}
                className={`w-full text-left block px-3 py-3 rounded-md text-base font-medium ${label === 'Shop' ? 'text-primary-dark bg-bg-cream' : 'text-text-primary hover:bg-bg-cream hover:text-primary-dark'}`}
              >
                {label}
              </button>
            ))}
            <div className="mt-4 pt-4 border-t border-ui-border">
              <a href="#" className="flex items-center gap-3 px-3 py-2 text-base font-medium text-text-primary hover:text-primary-dark hover:bg-bg-cream rounded-md">
                <User size={20} />
                My Account
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
