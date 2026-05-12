export default function About() {
  return (
    <section id="about" className="py-30 bg-desert-cream">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <p className="text-eyebrow uppercase font-sans font-medium text-mesa-gold mb-4">
          About
        </p>
        <h2 className="font-serif font-semibold text-heading text-canyon-night mb-12">
          A bit about me.
        </h2>

        <div className="grid md:grid-cols-2 gap-14 md:gap-18">
          <div className="space-y-6 text-body text-deep-stone font-light leading-relaxed">
            <p>
              I started my first company at sixteen — Scollab, an ed-tech platform that
              reached 5,000 students and placed second at a global entrepreneurship
              competition. At eighteen, I co-founded Sinopia, a digital marketing firm
              serving healthcare practices across the U.S.
            </p>
            <p>
              Today I'm studying finance and accounting at Emory's Goizueta Business School.
              This summer I'm joining Boston Consulting Group's Atlanta office, partly because
              I'm genuinely curious about how different industries work under the hood. Long
              term, I want to be in the early-stage space — building things, backing founders,
              or both.
            </p>
            <p>
              Outside of work, I'm usually painting, planning my next trip, watching too many
              films, or tinkering with side projects that may or may not go anywhere.
            </p>
          </div>

          <div className="space-y-8">
            <div>
              <p className="text-eyebrow uppercase font-sans font-medium text-terracotta mb-3">
                Education
              </p>
              <p className="text-body text-canyon-night font-medium">
                Emory University, Goizueta Business School
              </p>
              <p className="text-body text-deep-stone font-light">
                BBA Finance & Accounting | Quantitative Sciences Minor
              </p>
              <p className="text-body text-deep-stone/70 font-light">
                3.87 GPA | Dean's List | Class of 2027
              </p>
            </div>

            <div className="border-t border-sandstone/40 pt-8">
              <p className="text-eyebrow uppercase font-sans font-medium text-terracotta mb-3">
                Current Roles
              </p>
              <ul className="space-y-2 text-body text-canyon-night font-light">
                <li>Summer Associate, Boston Consulting Group (Atlanta)</li>
                <li>Co-Founder, Sinopia</li>
                <li>President, Goizueta Venture Capital</li>
                <li>Co-VP Project Management, Atlas Consulting</li>
                <li>Due Diligence Analyst, Emory Impact Investing</li>
              </ul>
            </div>

            <div className="border-t border-sandstone/40 pt-8">
              <p className="text-eyebrow uppercase font-sans font-medium text-terracotta mb-3">
                Skills
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  'Market Research',
                  'Financial Modeling',
                  'Product Development',
                  'Project Management',
                  'Excel',
                  'Hindi (Fluent)',
                  'Spanish (Biliteracy)',
                ].map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-eyebrow uppercase text-deep-stone bg-sandstone/20 border border-sandstone/30 transition-colors duration-200 hover:border-mesa-gold/50"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
