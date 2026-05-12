import { useEffect, useState } from 'react';
import { Film, Music, BookOpen } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface Favorite {
  id: string;
  category: string;
  title: string;
  creator: string;
  year: string;
  note: string;
}

const categories = [
  { key: 'movie', label: 'Film', icon: Film },
  { key: 'music', label: 'Music', icon: Music },
  { key: 'book', label: 'Books', icon: BookOpen },
] as const;

export default function Favorites() {
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [active, setActive] = useState<string>('movie');

  useEffect(() => {
    supabase
      .from('favorites')
      .select('id, category, title, creator, year, note')
      .order('display_order', { ascending: true })
      .then(({ data }) => {
        if (data) setFavorites(data);
      });
  }, []);

  const filtered = favorites.filter((f) => f.category === active);

  return (
    <section id="favorites" className="py-30 bg-canyon-night grain">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <p className="text-eyebrow uppercase font-sans font-medium text-mesa-gold mb-4">
          Favorites
        </p>
        <h2 className="font-serif font-semibold text-heading text-desert-cream mb-10">
          What I keep coming back to.
        </h2>

        <div className="flex gap-6 mb-12">
          {categories.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActive(key)}
              className={`btn-press relative flex items-center gap-2 text-eyebrow uppercase font-medium transition-colors duration-200 ${
                active === key
                  ? 'text-terracotta'
                  : 'text-sandstone/50 hover:text-sandstone'
              }`}
            >
              <Icon size={14} />
              {label}
              {active === key && (
                <span className="absolute -bottom-2 left-0 right-0 h-px bg-terracotta" />
              )}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item, i) => (
            <div
              key={item.id}
              className="card-hover p-6 bg-deep-stone/50 border border-sandstone/10 hover:border-mesa-gold/30"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <h3 className="font-serif font-semibold text-lg text-desert-cream leading-tight mb-1">
                {item.title}
              </h3>
              <p className="text-body text-sandstone font-light">
                {item.creator}
                {item.year && <span className="text-sandstone/50"> — {item.year}</span>}
              </p>
              {item.note && (
                <p className="mt-3 text-body text-sandstone/60 font-light italic">
                  {item.note}
                </p>
              )}
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-body text-sandstone/40 font-light text-center py-12">
            Loading...
          </p>
        )}
      </div>
    </section>
  );
}
