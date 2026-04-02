import { products } from '../data/products';

const CATEGORIES = [
  {
    id: 'skin-care',
    label: 'Skin Care',
    image: '/images/pexels-cottonbro-3997391.jpg',
  },
  {
    id: 'makeup',
    label: 'Makeup',
    image: '/images/pexels-karola-g-5238084.jpg',
  },
  {
    id: 'hair-care',
    label: 'Hair Care',
    image: '/images/pexels-valeriya-1961784.jpg',
  },
  {
    id: 'fragrances',
    label: 'Fragrances',
    image: '/images/pexels-laurachouette-21308532.jpg',
  },
  {
    id: 'nail-care',
    label: 'Nail Care',
    image: '/images/pexels-alesiakozik-7796745.jpg',
  },
  {
    id: 'body-care',
    label: 'Body Care',
    image: '/images/pexels-polina-kovaleva-8100790.jpg',
  },
];

export default function CategoriesSection({ onSelect }) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
      <h2 className="font-display text-2xl md:text-3xl font-bold text-text-primary mb-8 text-center">
        Shop by Category
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {CATEGORIES.map(({ id, label, image }, i) => {
          const count = products.filter(
            p => p.category.toLowerCase().replace(' ', '-') === id
          ).length;

          return (
            <div
              key={id}
              id={id}
              onClick={() => onSelect?.(label)}
              className="group bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 ease-out hover:-translate-y-1 flex flex-col h-full opacity-0 animate-[fade-in_0.5s_ease-out_forwards] cursor-pointer active:scale-95"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              {/* Image */}
              <div className="relative aspect-square overflow-hidden rounded-t-2xl bg-bg-cream">
                <img
                  src={image}
                  alt={label}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                {/* Product count badge */}
                {count > 0 && (
                  <div className="absolute top-3 left-3">
                    <span className="bg-primary-dark text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                      {count} items
                    </span>
                  </div>
                )}
              </div>

              {/* Info — same style as ProductCard */}
              <div className="p-4 flex flex-col flex-grow">
                <span className="text-[11px] font-body text-text-secondary uppercase tracking-widest mb-1">
                  Category
                </span>
                <h3 className="font-body font-semibold text-[15px] text-text-primary leading-tight flex-grow">
                  {label}
                </h3>
                <div className="mt-auto pt-2">
                  <span className="font-body text-sm font-bold text-primary-dark group-hover:underline underline-offset-2 transition-all">
                    Shop Now →
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
