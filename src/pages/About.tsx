import { motion } from 'framer-motion';
import { Leaf, Users, Globe, Award, Heart, Shield } from 'lucide-react';

const About = () => {
  return (
    <div className="pt-10">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center text-center px-6">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2000&auto=format&fit=crop" 
            className="w-full h-full object-cover"
            alt="About Sukher Khamar"
          />
          <div className="absolute inset-0 bg-forest-950/70" />
        </div>
        <div className="relative z-10 max-w-4xl space-y-6">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold text-white"
          >
            Our Mission & Vision
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-forest-100/80"
          >
            Pioneering the future of ethical agriculture through community-driven investment and sustainable farming practices.
          </motion.p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-block px-4 py-2 bg-forest-50 text-forest-600 rounded-full text-sm font-bold uppercase tracking-widest">
              The Founder's Story
            </div>
            <h2 className="text-4xl font-bold text-forest-900 leading-tight">
              Rooted in Integrity, Growing with Purpose.
            </h2>
            <div className="space-y-4 text-forest-600 leading-relaxed">
              <p>
                Sukher Khamar was born from a simple yet powerful realization: that the backbone of our nation—agriculture—needed a modern, ethical transformation. Our founders envisioned a bridge between urban investors and rural abundance, built on the solid ground of Islamic ethical principles.
              </p>
              <p>
                Today, we stand as a beacon of sustainable growth, managing hundreds of acres of fertile land and empowering thousands of farmers. We don't just grow crops; we grow livelihoods and trust.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-8 pt-6">
              <div className="space-y-2">
                <p className="text-4xl font-bold text-forest-900">500+</p>
                <p className="text-sm font-medium text-forest-500 uppercase tracking-wider">Farmers Supported</p>
              </div>
              <div className="space-y-2">
                <p className="text-4xl font-bold text-forest-900">12+</p>
                <p className="text-sm font-medium text-forest-500 uppercase tracking-wider">Project Sites</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1595113316349-9fa4ee24f884?q=80&w=1000&auto=format&fit=crop" 
              className="rounded-[3rem] shadow-2xl"
              alt="Sustainable Farming"
            />
            <div className="absolute -bottom-10 -left-10 bg-accent p-10 rounded-[2rem] shadow-xl max-w-xs hidden md:block">
              <p className="text-forest-950 font-bold text-xl italic">"We are returning the soul to agriculture."</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 px-6 bg-forest-950 text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center space-y-4 mb-20">
            <h2 className="text-4xl font-bold">Our Core Values</h2>
            <p className="text-forest-400 max-w-2xl mx-auto">The guiding principles behind every seed planted and every investment made.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {[
              { icon: Shield, title: 'Transparency', desc: 'Real-time updates and open-book accounting for every project.' },
              { icon: Heart, title: 'Halal Ethical', desc: 'Strict adherence to Islamic finance principles in all transactions.' },
              { icon: Leaf, title: 'Eco-Living', desc: 'Promoting a lifestyle that respects and rejuvenates nature.' },
              { icon: Users, title: 'Empowerment', desc: 'Providing rural communities with the tools and capital to thrive.' },
              { icon: Award, title: 'Quality', desc: 'Setting the gold standard for organic and premium agro-products.' },
              { icon: Globe, title: 'Sustainability', desc: 'Aligning our operations with Global Sustainable Development Goals.' },
            ].map((value, i) => (
              <div key={i} className="space-y-4 p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                <div className="w-12 h-12 bg-forest-600 rounded-xl flex items-center justify-center">
                  <value.icon size={24} />
                </div>
                <h3 className="text-xl font-bold">{value.title}</h3>
                <p className="text-forest-400 text-sm leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
