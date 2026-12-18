import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, ChevronDown, ArrowLeft } from 'lucide-react';
import { addRegistration } from '@/lib/firestore';
import { isConfigured } from '@/lib/firebase';

const SHIRT_SIZES = ['S', 'M', 'L', 'XL', 'XXL'] as const;
const EVENT_ID = 'sac-2027';

export default function SignUp() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [shirtSize, setShirtSize] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    if (!name.trim() || !email.trim() || !phone.trim() || !shirtSize) {
      setError('Please fill out all fields.');
      return;
    }

    if (!isConfigured) {
      setError('Registration is not available right now.');
      return;
    }

    setSubmitting(true);
    try {
      await addRegistration({
        eventId: EVENT_ID,
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        shirtSize,
      });
      setSubmitted(true);
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-cream flex flex-col">
        <header className="bg-navy text-white px-4 py-3 flex items-center gap-2 shadow-lg">
          <Link to="/" className="flex items-center gap-2">
            <img src="/sac-cup-logo.png" alt="SAC Cup" className="w-9 h-9 rounded-full object-cover" />
            <span className="font-display font-bold text-sm tracking-widest uppercase">SAC Cup</span>
          </Link>
        </header>
        <div className="flex-1 flex items-center justify-center px-4 py-12">
          <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
            <div className="w-16 h-16 rounded-full bg-green/10 flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-light" />
            </div>
            <h2 className="font-display text-2xl font-bold text-navy mb-2">You're In!</h2>
            <p className="text-sac-text-light text-sm mb-6">
              Thanks, {name}! You're registered for the 2027 SAC Cup. We'll be in touch with more details soon.
            </p>
            <div className="bg-cream rounded-xl p-4 text-left text-sm space-y-1.5 mb-6">
              <p><span className="text-sac-text-light">Name:</span> <span className="font-semibold">{name}</span></p>
              <p><span className="text-sac-text-light">Email:</span> <span className="font-semibold">{email}</span></p>
              <p><span className="text-sac-text-light">Phone:</span> <span className="font-semibold">{phone}</span></p>
              <p><span className="text-sac-text-light">Polo Size:</span> <span className="font-semibold">{shirtSize}</span></p>
            </div>
            <Link
              to="/"
              className="inline-flex items-center gap-1 text-sm text-gold hover:text-gold-light font-semibold transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream flex flex-col">
      <header className="bg-navy text-white px-4 py-3 flex items-center gap-2 shadow-lg">
        <Link to="/" className="flex items-center gap-2">
          <img src="/sac-cup-logo.png" alt="SAC Cup" className="w-9 h-9 rounded-full object-cover" />
          <span className="font-display font-bold text-sm tracking-widest uppercase">SAC Cup</span>
        </Link>
      </header>

      {/* Hero banner */}
      <section className="bg-gradient-to-br from-navy via-navy-light to-green text-white px-4 py-8 text-center">
        <h1 className="font-display text-3xl font-black tracking-wide mb-1">SAC Cup 2027</h1>
        <p className="text-gold text-xs tracking-[4px] uppercase font-medium mb-3">Registration</p>
        <div className="flex justify-center gap-6 text-sm">
          <p className="text-white/60 text-xs">September 16–19, 2027</p>
        </div>
      </section>

      {/* Form */}
      <div className="flex-1 px-4 -mt-4 relative z-10 pb-12">
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-xl p-6 max-w-md mx-auto"
        >
          <h2 className="font-display text-lg font-bold text-navy mb-1">Sign Up</h2>
          <p className="text-sac-text-light text-xs mb-6">
            Fill out the form below to reserve your spot.
          </p>

          {error && (
            <div className="bg-usa/10 text-usa text-sm rounded-lg px-4 py-2.5 mb-4 font-medium">
              {error}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-navy mb-1.5 tracking-wider uppercase">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="John Smith"
                className="w-full px-4 py-3 rounded-xl border border-cream-dark bg-cream/50 text-sm
                           focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold
                           placeholder:text-sac-text-light/40 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-navy mb-1.5 tracking-wider uppercase">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="john@example.com"
                className="w-full px-4 py-3 rounded-xl border border-cream-dark bg-cream/50 text-sm
                           focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold
                           placeholder:text-sac-text-light/40 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-navy mb-1.5 tracking-wider uppercase">
                Phone Number
              </label>
              <input
                type="tel"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                placeholder="(555) 123-4567"
                className="w-full px-4 py-3 rounded-xl border border-cream-dark bg-cream/50 text-sm
                           focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold
                           placeholder:text-sac-text-light/40 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-navy mb-1.5 tracking-wider uppercase">
                Golf Polo Size
              </label>
              <div className="relative">
                <select
                  value={shirtSize}
                  onChange={e => setShirtSize(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-cream-dark bg-cream/50 text-sm
                             focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold
                             appearance-none transition-colors"
                >
                  <option value="">Select a size</option>
                  {SHIRT_SIZES.map(size => (
                    <option key={size} value={size}>{size}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-sac-text-light pointer-events-none" />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full mt-6 bg-gold text-navy font-bold text-sm py-3.5 rounded-xl
                       hover:bg-gold-light transition-colors shadow-md
                       disabled:opacity-50 disabled:cursor-not-allowed
                       tracking-wider uppercase"
          >
            {submitting ? 'Submitting...' : 'Register'}
          </button>
        </form>
      </div>
    </div>
  );
}
