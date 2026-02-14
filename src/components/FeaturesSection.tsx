import React from 'react';
import { Truck, Shield, Clock, Award, Leaf, ThermometerSun, Users, MapPin } from 'lucide-react';

const features = [
  {
    icon: Truck,
    title: 'Express Delivery',
    description: 'Same-day delivery across Lagos. Free shipping on orders above ₦50,000.',
    color: 'from-orange-500 to-amber-500',
  },
  {
    icon: Shield,
    title: 'Quality Guaranteed',
    description: 'Every cut inspected and certified. 100% money-back guarantee.',
    color: 'from-emerald-500 to-green-500',
  },
  {
    icon: ThermometerSun,
    title: 'Cold Chain Logistics',
    description: 'Temperature-controlled storage and delivery. Fresh from farm to your door.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Leaf,
    title: 'Ethically Sourced',
    description: 'Partnering with local farms practicing sustainable and humane methods.',
    color: 'from-green-600 to-emerald-500',
  },
  {
    icon: Award,
    title: 'NAFDAC Certified',
    description: 'All products meet the highest food safety and quality standards.',
    color: 'from-purple-500 to-indigo-500',
  },
  {
    icon: Clock,
    title: '24/7 Support',
    description: 'Our team is always available via WhatsApp for orders and inquiries.',
    color: 'from-rose-500 to-pink-500',
  },
];

const stats = [
  { value: '10,000+', label: 'Happy Customers', icon: Users },
  { value: '500+', label: 'Products Available', icon: Award },
  { value: '50+', label: 'Partner Farms', icon: MapPin },
  { value: '99.5%', label: 'Satisfaction Rate', icon: Shield },
];

const FeaturesSection: React.FC = () => {
  return (
    <section id="about" className="py-20 sm:py-28 bg-white dark:bg-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 text-sm font-semibold mb-4">
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 dark:text-white">
            The <span className="bg-gradient-to-r from-amber-700 to-orange-500 bg-clip-text text-transparent">SIVA</span> Difference
          </h2>
          <p className="mt-4 text-gray-500 dark:text-gray-400 max-w-2xl mx-auto text-lg">
            We don't just sell meat — we deliver an experience. From sourcing to your table, every step is crafted with care.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {features.map((feature, i) => (
            <div
              key={i}
              className="group p-6 rounded-2xl bg-gray-50 dark:bg-zinc-800/50 border border-gray-100 dark:border-zinc-800 hover:border-orange-200 dark:hover:border-orange-900/50 hover:shadow-xl hover:shadow-orange-500/5 transition-all duration-500 hover:-translate-y-1"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{feature.title}</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Stats Bar */}
        <div className="relative rounded-3xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-amber-800 via-amber-900 to-orange-900" />
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.4\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")'
          }} />
          <div className="relative grid grid-cols-2 lg:grid-cols-4 gap-8 p-8 sm:p-12">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <stat.icon className="w-8 h-8 text-orange-400 mx-auto mb-3" />
                <div className="text-3xl sm:text-4xl font-black text-white mb-1">{stat.value}</div>
                <div className="text-orange-200/60 text-sm font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
