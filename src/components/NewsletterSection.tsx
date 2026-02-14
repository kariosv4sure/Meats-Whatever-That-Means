import React, { useState } from 'react';
import { Mail, Send, Check, MessageCircle, Phone, MapPin, Clock } from 'lucide-react';

const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Please enter your email');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email');
      return;
    }
    setError('');
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setEmail('');
    }, 3000);
  };

  const openWhatsApp = () => {
    window.open('https://wa.me/2347050917238?text=Hi! I\'d like to make an inquiry about your products.', '_blank');
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-white dark:bg-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Newsletter */}
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 text-sm font-semibold mb-4">
              Stay Updated
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white mb-4">
              Get Fresh <span className="bg-gradient-to-r from-amber-700 to-orange-500 bg-clip-text text-transparent">Deals</span> Weekly
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mb-8 text-lg">
              Subscribe to our newsletter for exclusive offers, new arrivals, and cooking tips delivered straight to your inbox.
            </p>

            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={e => { setEmail(e.target.value); setError(''); }}
                  placeholder="Enter your email"
                  className={`w-full pl-12 pr-4 py-4 rounded-xl border ${error ? 'border-red-400' : 'border-gray-200 dark:border-zinc-700'} bg-gray-50 dark:bg-zinc-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all`}
                />
              </div>
              <button
                type="submit"
                disabled={subscribed}
                className={`px-8 py-4 rounded-xl font-bold text-white flex items-center justify-center gap-2 transition-all duration-300 ${
                  subscribed
                    ? 'bg-green-500 shadow-lg shadow-green-500/25'
                    : 'bg-gradient-to-r from-amber-700 to-orange-500 hover:from-amber-800 hover:to-orange-600 shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-105'
                }`}
              >
                {subscribed ? (
                  <>
                    <Check className="w-5 h-5" />
                    Subscribed!
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Subscribe
                  </>
                )}
              </button>
            </form>
            {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-3">
              No spam, unsubscribe anytime. We respect your privacy.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-sm font-semibold mb-4">
              Get in Touch
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white mb-4">
              Contact <span className="bg-gradient-to-r from-green-600 to-emerald-500 bg-clip-text text-transparent">Us</span>
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mb-8 text-lg">
              Have questions? We're just a message away. Reach out via WhatsApp for the fastest response.
            </p>

            <div className="space-y-4 mb-8">
              {[
                { icon: Phone, label: 'WhatsApp', value: '+234 705 091 7238', action: openWhatsApp },
                { icon: MapPin, label: 'Location', value: 'Lagos, Nigeria' },
                { icon: Clock, label: 'Hours', value: 'Mon-Sat: 7AM - 9PM' },
                { icon: Mail, label: 'Email', value: 'hello@sivameats.com' },
              ].map((item, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-4 p-4 rounded-xl bg-gray-50 dark:bg-zinc-800/50 border border-gray-100 dark:border-zinc-800 ${item.action ? 'cursor-pointer hover:border-green-300 dark:hover:border-green-700' : ''} transition-colors`}
                  onClick={item.action}
                >
                  <div className="w-10 h-10 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{item.label}</p>
                    <p className="font-semibold text-gray-900 dark:text-white text-sm">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={openWhatsApp}
              className="w-full py-4 rounded-xl bg-green-600 hover:bg-green-700 text-white font-bold flex items-center justify-center gap-3 shadow-lg shadow-green-600/25 hover:shadow-green-600/40 transition-all duration-300 hover:scale-[1.02]"
            >
              <MessageCircle className="w-6 h-6" />
              Chat on WhatsApp
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
