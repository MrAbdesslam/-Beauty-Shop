export default function Footer() {
  return (
    <footer className="bg-primary-dark text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <h2 className="font-display text-2xl font-bold tracking-tight text-white hover:text-accent-gold transition-colors cursor-pointer w-fit">Beauty Shop.</h2>
            <p className="font-body text-sm text-cream-warm opacity-80 leading-relaxed max-w-xs">
              Natural, organic, and botanical beauty products for your daily skincare routine.
            </p>
            <div className="flex gap-4">
              <a href="#" aria-label="Facebook" className="w-9 h-9 rounded-full border border-cream-warm/20 flex items-center justify-center hover:bg-primary-light hover:border-transparent transition-all duration-300">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#" aria-label="Twitter" className="w-9 h-9 rounded-full border border-cream-warm/20 flex items-center justify-center hover:bg-primary-light hover:border-transparent transition-all duration-300">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l11.733 16h4.267l-11.733 -16z"/><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"/></svg>
              </a>
              <a href="#" aria-label="Instagram" className="w-9 h-9 rounded-full border border-cream-warm/20 flex items-center justify-center hover:bg-primary-light hover:border-transparent transition-all duration-300">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
              <a href="#" aria-label="YouTube" className="w-9 h-9 rounded-full border border-cream-warm/20 flex items-center justify-center hover:bg-primary-light hover:border-transparent transition-all duration-300">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-lg mb-6 border-b border-white/10 pb-2 inline-block">Quick Links</h3>
            <ul className="space-y-4 font-body text-sm text-cream-warm opacity-80">
              <li><a href="#" className="hover:text-accent-gold transition-colors hover:pl-2 duration-300 flex items-center before:content-[''] before:w-1 before:h-1 before:bg-accent-gold before:rounded-full before:opacity-0 hover:before:opacity-100 before:mr-2 before:-ml-3 before:transition-all">About Us</a></li>
              <li><a href="#" className="hover:text-accent-gold transition-colors hover:pl-2 duration-300 flex items-center before:content-[''] before:w-1 before:h-1 before:bg-accent-gold before:rounded-full before:opacity-0 hover:before:opacity-100 before:mr-2 before:-ml-3 before:transition-all">Contact Us</a></li>
              <li><a href="#" className="hover:text-accent-gold transition-colors hover:pl-2 duration-300 flex items-center before:content-[''] before:w-1 before:h-1 before:bg-accent-gold before:rounded-full before:opacity-0 hover:before:opacity-100 before:mr-2 before:-ml-3 before:transition-all">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-accent-gold transition-colors hover:pl-2 duration-300 flex items-center before:content-[''] before:w-1 before:h-1 before:bg-accent-gold before:rounded-full before:opacity-0 hover:before:opacity-100 before:mr-2 before:-ml-3 before:transition-all">Terms & Conditions</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-display text-lg mb-6 border-b border-white/10 pb-2 inline-block">Categories</h3>
            <ul className="space-y-4 font-body text-sm text-cream-warm opacity-80">
              <li><a href="#" className="hover:text-accent-gold transition-colors hover:pl-2 duration-300 flex items-center before:content-[''] before:w-1 before:h-1 before:bg-accent-gold before:rounded-full before:opacity-0 hover:before:opacity-100 before:mr-2 before:-ml-3 before:transition-all">Skin Care</a></li>
              <li><a href="#" className="hover:text-accent-gold transition-colors hover:pl-2 duration-300 flex items-center before:content-[''] before:w-1 before:h-1 before:bg-accent-gold before:rounded-full before:opacity-0 hover:before:opacity-100 before:mr-2 before:-ml-3 before:transition-all">Hair Care</a></li>
              <li><a href="#" className="hover:text-accent-gold transition-colors hover:pl-2 duration-300 flex items-center before:content-[''] before:w-1 before:h-1 before:bg-accent-gold before:rounded-full before:opacity-0 hover:before:opacity-100 before:mr-2 before:-ml-3 before:transition-all">Body Care</a></li>
              <li><a href="#" className="hover:text-accent-gold transition-colors hover:pl-2 duration-300 flex items-center before:content-[''] before:w-1 before:h-1 before:bg-accent-gold before:rounded-full before:opacity-0 hover:before:opacity-100 before:mr-2 before:-ml-3 before:transition-all">Makeup</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-lg mb-6 border-b border-white/10 pb-2 inline-block">Contact</h3>
            <ul className="space-y-4 font-body text-sm text-cream-warm opacity-80">
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 mt-0.5 text-accent-gold opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                <span>123 Botanical Avenue<br/>Green City, NY 10012</span>
              </li>
              <li className="flex items-center gap-3 mt-4">
                <svg className="w-4 h-4 text-accent-gold opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                <a href="mailto:support@beautyshop.com" className="hover:text-accent-gold transition-colors">support@beautyshop.com</a>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-4 h-4 text-accent-gold opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                <span>+1 (234) 567-890</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-cream-warm/10 text-center font-body text-xs text-cream-warm opacity-60">
          <p>&copy; {new Date().getFullYear()} Beauty Shop. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
