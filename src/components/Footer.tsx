import { Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-12 bg-canyon-night border-t border-deep-stone/50">
      <div className="max-w-6xl mx-auto px-6 md:px-12 flex flex-col sm:flex-row items-center justify-between gap-6">
        <p className="text-body text-sandstone/40 font-light">
          Aagam Prakash
        </p>

        <div className="flex items-center gap-6">
          <a
            href="https://www.linkedin.com/in/aagam-prakash/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sandstone/40 hover:text-mesa-gold transition-colors duration-200"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
          <a
            href="mailto:aagam.ap.prakash@gmail.com"
            className="text-sandstone/40 hover:text-mesa-gold transition-colors duration-200"
            aria-label="Email"
          >
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
