import { Heart, Maximize2, ShoppingBag, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product, index }) {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const wishlisted = isInWishlist(product.id);

  return (
    <div 
      className="group bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 ease-out hover:-translate-y-1 flex flex-col h-full opacity-0 animate-[fade-in_0.5s_ease-out_forwards]"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden rounded-t-2xl bg-bg-cream">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.discount && (
            <span className="bg-primary-dark text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
              {product.discount}% OFF
            </span>
          )}
          {product.isNew && (
            <span className="bg-text-secondary text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
              NEW
            </span>
          )}
        </div>

        {/* Out of Stock Overlay */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-white/60 flex items-center justify-center z-10 backdrop-blur-[1px]">
            <span className="bg-text-primary text-white text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full shadow-lg">
              Out of Stock
            </span>
          </div>
        )}

        {/* Hover Actions */}
        {product.inStock && (
          <div className="absolute right-3 top-3 bottom-0 flex flex-col justify-start gap-2 pt-1 translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none group-hover:pointer-events-auto z-20">
            <button 
              onClick={() => toggleWishlist(product.id)}
              className="w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center text-text-primary hover:text-accent-gold transition-colors hover:scale-110 active:scale-95 duration-200"
              aria-label="Wishlist"
            >
              <Heart size={18} className={wishlisted ? "fill-accent-gold text-accent-gold" : ""} />
            </button>
            <button 
              className="w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center text-text-primary hover:text-primary-medium transition-colors hover:scale-110 active:scale-95 duration-200"
              aria-label="Quick View"
            >
              <Maximize2 size={18} />
            </button>
            <button 
              onClick={() => addToCart(product)}
              className="w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center text-text-primary hover:text-primary-medium transition-colors hover:scale-110 active:scale-95 duration-200"
              aria-label="Add to Cart"
            >
              <ShoppingBag size={18} />
            </button>
          </div>
        )}
      </div>

      {/* Info Container */}
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-center mb-2">
          <span className="text-[11px] font-body text-text-secondary uppercase tracking-widest">
            {product.category}
          </span>
          <div className="flex items-center gap-1">
            <Star size={12} className="fill-accent-gold text-accent-gold" />
            <span className="text-xs font-body font-medium text-text-primary">{product.rating.toFixed(1)}</span>
          </div>
        </div>
        
        <h3 className="font-body font-semibold text-[15px] text-text-primary leading-tight mb-3 flex-grow line-clamp-2">
          {product.name}
        </h3>
        
        <div className="flex items-center gap-2 mt-auto">
          <span className="font-body font-bold text-lg text-primary-dark">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="font-body text-sm text-text-secondary line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
