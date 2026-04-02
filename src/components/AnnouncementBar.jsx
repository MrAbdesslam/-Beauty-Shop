export default function AnnouncementBar() {
  return (
    <div className="bg-primary-dark text-white text-[12px] h-[36px] flex items-center justify-center px-4 md:justify-between w-full z-50">
      {/* Left: Phone (Hidden on mobile) */}
      <div className="hidden md:block font-medium tracking-wide">
        Call Us: +123-456-789
      </div>

      {/* Center: Message */}
      <div className="text-center w-full md:w-auto overflow-hidden whitespace-nowrap">
        <span className="marquee-text inline-block tracking-wide">
          Sign up and GET 20% OFF for your first order.{" "}
          <a href="#" className="text-accent-gold underline underline-offset-4 ml-1 hover:text-white transition-colors">
            Sign up now
          </a>
        </span>
      </div>

      {/* Right: Socials (Hidden on mobile) */}
      <div className="hidden md:flex items-center gap-4">
        <a href="#" aria-label="Facebook" className="hover:text-accent-gold hover:scale-110 transition-all duration-200">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
        </a>
        <a href="#" aria-label="Twitter" className="hover:text-accent-gold hover:scale-110 transition-all duration-200">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l11.733 16h4.267l-11.733 -16z"/><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"/></svg>
        </a>
        <a href="#" aria-label="Pinterest" className="hover:text-accent-gold hover:scale-110 transition-all duration-200">
         <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="12" x2="12" y2="22"/><path d="M12 22s-3-2-3-6c0-3.5 2.5-6 6-6s6 2.5 6 6-4 9-9 9"/></svg>
        </a>
        <a href="#" aria-label="Instagram" className="hover:text-accent-gold hover:scale-110 transition-all duration-200">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
        </a>
        <a href="#" aria-label="YouTube" className="hover:text-accent-gold hover:scale-110 transition-all duration-200">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
        </a>
      </div>
    </div>
  );
}
