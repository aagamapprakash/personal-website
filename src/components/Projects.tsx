import { useEffect, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface Project {
  id: string;
  title: string;
  description: string;
  image_url: string;
  external_link: string;
}

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    supabase
      .from('projects')
      .select('id, title, description, image_url, external_link')
      .order('display_order', { ascending: true })
      .then(({ data }) => {
        if (data) setProjects(data);
      });
  }, []);

  return (
    <section id="work" className="py-30 bg-canyon-night grain">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <p className="text-eyebrow uppercase font-sans font-medium text-mesa-gold mb-4">
          Work
        </p>
        <h2 className="font-serif font-semibold text-heading text-desert-cream mb-14">
          What I've been working on.
        </h2>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {projects.map((project, i) => (
            <article
              key={project.id}
              className="group card-hover bg-deep-stone/60 border border-sandstone/10 overflow-hidden"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              {project.image_url && (
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={project.image_url}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              )}
              <div className="p-6 md:p-8">
                <h3 className="font-serif font-semibold text-lg text-desert-cream mb-2 leading-tight">
                  {project.title}
                </h3>
                <p className="text-body text-sandstone font-light mb-5 line-clamp-3">
                  {project.description}
                </p>
                {project.external_link && (
                  <a
                    href={project.external_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-press inline-flex items-center gap-2 text-eyebrow uppercase font-medium text-terracotta hover:text-terracotta/80 transition-colors duration-200"
                  >
                    View Project <ExternalLink size={11} />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        {projects.length === 0 && (
          <p className="text-body text-sandstone/60 font-light text-center py-12">
            Projects loading...
          </p>
        )}
      </div>
    </section>
  );
}
