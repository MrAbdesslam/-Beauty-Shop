import { Package, CreditCard, Headphones } from 'lucide-react';

export default function TrustBar() {
  const features = [
    {
      icon: Package,
      title: "Free Shipping",
      description: "Free shipping for order above $50"
    },
    {
      icon: CreditCard,
      title: "Flexible Payment",
      description: "Multiple secure payment options"
    },
    {
      icon: Headphones,
      title: "24×7 Support",
      description: "We support online all days."
    }
  ];

  return (
    <div className="bg-white border-t border-b border-ui-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 divide-y md:divide-y-0 md:divide-x divide-ui-border">
          {features.map((item, index) => (
            <div key={index} className="flex flex-col items-center text-center px-4 pt-8 md:pt-0 first:pt-0">
              <div className="w-12 h-12 bg-bg-header rounded-full flex items-center justify-center text-primary-medium mb-4">
                <item.icon size={24} strokeWidth={1.5} />
              </div>
              <h3 className="font-display font-medium text-lg text-text-primary mb-2">{item.title}</h3>
              <p className="font-body text-sm text-text-secondary">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
