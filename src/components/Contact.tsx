import { useState, type FormEvent } from 'react';
import { Calendar, Send } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus('sending');

    const { error } = await supabase.from('contact_messages').insert({
      name: form.name,
      email: form.email,
      message: form.message,
    });

    if (error) {
      setStatus('error');
    } else {
      setStatus('sent');
      setForm({ name: '', email: '', message: '' });
    }
  }

  return (
    <section id="contact" className="py-30 bg-deep-stone">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <p className="text-eyebrow uppercase font-sans font-medium text-mesa-gold mb-4">
          Contact
        </p>
        <h2 className="font-serif font-semibold text-heading text-desert-cream mb-3">
          Let's talk.
        </h2>
        <p className="text-body text-sandstone font-light mb-12 max-w-lg">
          Always happy to meet people building interesting things — or just to chat.
        </p>

        <div className="grid md:grid-cols-2 gap-14">
          <div>
            <a
              href="https://calendly.com/aagam-ap-prakash/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press inline-flex items-center gap-3 px-6 py-4 bg-terracotta text-desert-cream text-eyebrow uppercase font-medium tracking-wider hover:bg-terracotta/85"
            >
              <Calendar size={16} />
              Book 30 minutes
            </a>
            <p className="mt-6 text-body text-sandstone/60 font-light">
              Or leave a message below and I'll get back to you.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <input
              type="text"
              placeholder="Name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-4 py-3 bg-canyon-night/60 border border-sandstone/15 text-desert-cream text-body font-light placeholder:text-sandstone/35 focus:outline-none focus:border-mesa-gold/60 transition-border-color duration-200"
            />
            <input
              type="email"
              placeholder="Email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-4 py-3 bg-canyon-night/60 border border-sandstone/15 text-desert-cream text-body font-light placeholder:text-sandstone/35 focus:outline-none focus:border-mesa-gold/60 transition-border-color duration-200"
            />
            <textarea
              placeholder="Message"
              required
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full px-4 py-3 bg-canyon-night/60 border border-sandstone/15 text-desert-cream text-body font-light placeholder:text-sandstone/35 focus:outline-none focus:border-mesa-gold/60 transition-border-color duration-200 resize-none"
            />
            <button
              type="submit"
              disabled={status === 'sending'}
              className="btn-press inline-flex items-center gap-2 px-6 py-3 border border-mesa-gold/60 text-mesa-gold text-eyebrow uppercase font-medium hover:bg-mesa-gold/10 transition-colors duration-200 disabled:opacity-50"
            >
              <Send size={12} />
              {status === 'sending' ? 'Sending...' : 'Send message'}
            </button>

            {status === 'sent' && (
              <p className="text-body text-mesa-gold font-light">Message received. I'll be in touch.</p>
            )}
            {status === 'error' && (
              <p className="text-body text-terracotta font-light">Something went wrong. Try again.</p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
