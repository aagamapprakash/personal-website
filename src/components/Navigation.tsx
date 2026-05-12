import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const links = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Favorites', href: '#favorites' },
  { label: 'Contact', href: '#contact' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/login');
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,backdrop-filter] duration-300 ease-out ${
        scrolled ? 'bg-canyon-night/95 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12 flex items-center justify-between h-16">
        <a
          href="#"
          className="font-serif text-lg text-desert-cream tracking-wide transition-opacity duration-200 hover:opacity-70"
        >
          AP
        </a>

        <div className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-eyebrow uppercase font-sans font-medium text-sandstone/70 hover:text-mesa-gold transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
          {user && (
            <button
              onClick={handleSignOut}
              className="text-eyebrow uppercase font-sans font-medium text-sandstone/70 hover:text-mesa-gold transition-colors duration-200"
            >
              Sign out
            </button>
          )}
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="btn-press md:hidden text-desert-cream"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <div
        className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-out ${
          menuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-canyon-night/98 backdrop-blur-md border-t border-deep-stone/50">
          <div className="flex flex-col px-6 py-6 gap-5">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-eyebrow uppercase font-sans font-medium text-sandstone/70 hover:text-mesa-gold transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
            {user && (
              <button
                onClick={() => { setMenuOpen(false); handleSignOut(); }}
                className="text-left text-eyebrow uppercase font-sans font-medium text-sandstone/70 hover:text-mesa-gold transition-colors duration-200"
              >
                Sign out
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
