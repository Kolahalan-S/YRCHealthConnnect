import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Heart, Menu, X, ChevronRight } from 'lucide-react';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/topics', label: 'Health Topics' },
  { to: '/learn', label: 'Learn & Quiz' },
  { to: '/lifestyle', label: 'Lifestyle' },
  { to: '/resources', label: 'Resources' },
  { to: '/about', label: 'About' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const isActive = (to: string) =>
    to === '/' ? location.pathname === '/' : location.pathname.startsWith(to);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-border'
            : 'bg-white/80 backdrop-blur-sm'
        }`}
        role="banner"
      >
        <div className="container-site">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-2.5 group"
              aria-label="YRCHealthConnect Home"
            >
              <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center shadow-sm group-hover:bg-primary-600 transition-colors duration-200">
                <Heart className="w-5 h-5 text-white fill-white" />
              </div>
              <div className="hidden sm:block">
                <span className="font-display font-bold text-primary text-lg leading-none block">
                  YRC
                </span>
                <span className="font-body text-xs text-text-muted leading-none block tracking-wide">
                  HealthConnect
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-150 ${
                    isActive(link.to)
                      ? 'bg-primary/10 text-primary font-semibold'
                      : 'text-text-muted hover:text-text-primary hover:bg-black/5'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* CTA + Burger */}
            <div className="flex items-center gap-3">
              <Link to="/learn" className="hidden sm:flex btn-primary btn-sm whitespace-nowrap">
                Start Quiz
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
              <button
                className="lg:hidden p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-black/5 transition-colors"
                onClick={() => setMenuOpen((o) => !o)}
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
              >
                {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile Drawer */}
      <div
        id="mobile-menu"
        className={`fixed top-0 right-0 bottom-0 z-50 w-72 bg-white shadow-modal transition-transform duration-300 ease-out lg:hidden flex flex-col ${
          menuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-hidden={!menuOpen}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between p-5 border-b border-border">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Heart className="w-4 h-4 text-white fill-white" />
            </div>
            <span className="font-display font-bold text-primary">YRCHealthConnect</span>
          </div>
          <button
            className="p-1.5 rounded-lg text-text-muted hover:bg-black/5"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Nav */}
        <nav className="flex-1 overflow-y-auto p-4" aria-label="Mobile navigation">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-150 ${
                  isActive(link.to)
                    ? 'bg-primary/10 text-primary font-semibold'
                    : 'text-text-primary hover:bg-black/5'
                }`}
              >
                {link.label}
                {isActive(link.to) && <ChevronRight className="w-4 h-4 ml-auto" />}
              </Link>
            ))}
          </div>
        </nav>

        {/* Drawer CTA */}
        <div className="p-4 border-t border-border">
          <Link to="/learn" className="btn-primary w-full justify-center">
            Start the Health Quiz
            <ChevronRight className="w-4 h-4" />
          </Link>
          <p className="text-center text-xs text-text-muted mt-3">
            Youth Red Cross Health Awareness Initiative
          </p>
        </div>
      </div>
    </>
  );
}
