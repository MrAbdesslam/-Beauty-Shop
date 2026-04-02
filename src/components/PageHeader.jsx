export default function PageHeader() {
  return (
    <div className="bg-bg-cream border-b border-ui-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between py-12 md:py-20 gap-8">
          
          {/* Text Content */}
          <div className="flex-1 text-center md:text-left z-10">
            <h1 className="font-display text-4xl md:text-5xl lg:text-[56px] font-medium text-primary-dark mb-4 tracking-tight drop-shadow-sm leading-tight">
              Botanical <br className="hidden md:block"/> Collection
            </h1>
            <p className="font-body text-text-secondary text-base md:text-lg mb-8 max-w-md mx-auto md:mx-0">
              Discover nature's finest ingredients tailored for your daily beauty and skincare routine.
            </p>
            <div className="flex items-center justify-center md:justify-start gap-2.5 text-[13px] uppercase tracking-[0.15em] font-body text-text-primary font-bold">
              <a href="#" className="opacity-60 hover:opacity-100 hover:text-primary-dark transition-all">Home</a>
              <span className="opacity-40 select-none">/</span>
              <span className="text-primary-medium">Shop</span>
            </div>
          </div>

          {/* Hero Image */}
          <div className="flex-1 w-full relative">
            <div className="relative w-full aspect-[4/3] sm:aspect-[16/9] md:aspect-square lg:aspect-[4/3] max-w-lg mx-auto md:mr-0 z-10 overflow-hidden rounded-[2rem] shadow-xl border border-ui-border">
              <img 
                src="/images/img1.jpg" 
                alt="Botanical Beauty Collection" 
                className="w-full h-full object-cover object-center scale-105 hover:scale-100 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-dark/20 to-transparent pointer-events-none" />
            </div>
            
            {/* Decorative background circle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] aspect-square bg-white rounded-full opacity-40 blur-3xl -z-0" />
          </div>

        </div>
      </div>
    </div>
  );
}
