import { ArrowDown, Linkedin } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center grain overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/2559941/pexels-photo-2559941.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=2"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-canyon-night/80" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 md:px-12 w-full flex flex-col md:flex-row items-center gap-12 md:gap-16">
        <div className="flex-1 order-2 md:order-1">
          <p className="animate-fade-up text-eyebrow uppercase font-sans font-medium text-mesa-gold mb-6">
            Welcome
          </p>
          <h1 className="animate-fade-up animate-fade-up-delay-1 font-serif font-normal text-display text-desert-cream max-w-3xl">
            Aagam Prakash
          </h1>
          <p className="animate-fade-up animate-fade-up-delay-2 mt-6 text-body text-sandstone max-w-xl font-light leading-relaxed">
            I build companies, explore industries, and try to learn something new every week.
            Currently studying at Emory and joining BCG Atlanta this summer.
          </p>
          <div className="animate-fade-up animate-fade-up-delay-3 flex items-center gap-5 mt-10">
            <a
              href="#contact"
              className="btn-press inline-block px-6 py-3 bg-terracotta text-desert-cream text-eyebrow uppercase font-medium tracking-wider hover:bg-terracotta/85"
            >
              Get in touch
            </a>
            <a
              href="https://www.linkedin.com/in/aagam-prakash/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sandstone/60 hover:text-mesa-gold transition-colors duration-200"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
          </div>
        </div>

        <div className="animate-fade-up animate-fade-up-delay-2 shrink-0 order-1 md:order-2">
          <img
            src="/Headshot_2_copy.png"
            alt="Aagam Prakash"
            className="w-40 h-40 md:w-52 md:h-52 rounded-full object-cover object-top border-[3px] border-mesa-gold/25 shadow-[0_16px_48px_rgba(0,0,0,0.4)]"
          />
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <ArrowDown size={16} className="text-sandstone/40 animate-[fadeUp_1.5s_ease-in-out_infinite_alternate]" />
      </div>
    </section>
  );
}
