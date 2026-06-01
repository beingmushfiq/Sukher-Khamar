
import React from 'react';
import { motion } from 'framer-motion';
import { Home, Map, Sun, Wind, Droplets, Leaf, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const AgroVillage = () => {
  return (
    <div className="bg-white">
      {/* Cinematic Hero */}
      <section className="relative h-screen flex items-center px-6">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2000&auto=format&fit=crop" 
            className="w-full h-full object-cover"
            alt="Agro Village"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-forest-950/40 via-forest-950/20 to-white" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl space-y-8"
          >
            <span className="inline-block px-4 py-2 bg-white/20 backdrop-blur-md text-white border border-white/30 rounded-full text-xs font-black uppercase tracking-widest">
              Live the Future of Farming
            </span>
            <h1 className="text-6xl md:text-8xl font-bold text-white leading-tight">
              Agro Village <span className="text-forest-400 font-serif italic">Concept</span>
            </h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Experience a unique blend of luxury eco-living and sustainable integrated farming. Own a piece of paradise where nature and technology coexist.
            </p>
            <div className="flex gap-4">
              <Button variant="premium" size="lg">Explore Sitemap</Button>
              <Button variant="outline" size="lg" className="text-white border-white hover:bg-white hover:text-forest-900">Watch Tour</Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Ecosystem Interactive Section */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-10">
              <div className="space-y-4">
                <h2 className="text-4xl md:text-5xl font-bold text-forest-950 leading-tight">A Fully Integrated <br/>Farm Ecosystem</h2>
                <p className="text-forest-600 leading-relaxed italic text-lg">Our village isn't just a place to stay; it's a living, breathing laboratory for sustainable agriculture.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                  { icon: Sun, title: 'Solar Energy', desc: 'Powering the entire village with 100% clean, renewable energy.' },
                  { icon: Droplets, title: 'Water Recycling', desc: 'Advanced irrigation and gray-water systems to minimize waste.' },
                  { icon: Wind, title: 'Organic Poultry', desc: 'Free-range poultry integrated with our crop cycle.' },
                  { icon: Leaf, title: 'Bio-Gas Plant', desc: 'Converting farm waste into clean fuel for the community.' },
                ].map((item, i) => (
                  <div key={i} className="space-y-3 p-6 rounded-3xl bg-forest-50 border border-forest-100 hover:bg-forest-100 transition-colors">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-forest-600 shadow-sm">
                      <item.icon size={24} />
                    </div>
                    <h3 className="text-lg font-bold text-forest-900">{item.title}</h3>
                    <p className="text-sm text-forest-600">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10 rounded-[4rem] overflow-hidden shadow-2xl">
                 <img src="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?q=80&w=1000&auto=format&fit=crop" alt="Integrated Farming" className="w-full" />
              </div>
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-accent/20 blur-[100px] rounded-full -z-0" />
              <div className="absolute -bottom-10 -left-10 w-80 h-80 bg-forest-500/20 blur-[120px] rounded-full -z-0" />
            </div>
          </div>
        </div>
      </section>

      {/* Ownership Section */}
      <section className="py-24 px-6 bg-forest-950 text-white rounded-[4rem] mx-6 mb-24">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl md:text-6xl font-bold">Become a <br/><span className="text-accent">Farm Owner</span></h2>
            <p className="text-forest-400 text-lg leading-relaxed">
              We offer exclusive opportunities to own managed farmland within the Agro Village. Enjoy the benefits of agricultural returns without the hassle of daily management.
            </p>
            <ul className="space-y-4">
              {[
                'Permanent Land Ownership Deeds',
                'Professional Farm Management',
                'Free Access to Eco-Resort Facilities',
                'Annual Profit from Produce Sales',
                'Sustainable Community Living'
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-forest-200">
                  <div className="w-6 h-6 rounded-full bg-forest-600 flex items-center justify-center shrink-0">
                    <Leaf size={14} className="text-white" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
            <Button variant="premium" size="lg" className="px-12 py-8 rounded-2xl text-xl">
              Apply for Ownership
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1533630675585-888493774617?q=80&w=500&auto=format&fit=crop" className="rounded-3xl h-64 w-full object-cover mt-12" />
            <img src="https://images.unsplash.com/photo-1599408080693-575798939626?q=80&w=500&auto=format&fit=crop" className="rounded-3xl h-64 w-full object-cover" />
            <img src="https://images.unsplash.com/photo-1589923188900-85dae523342b?q=80&w=500&auto=format&fit=crop" className="rounded-3xl h-64 w-full object-cover -mt-12" />
            <img src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=500&auto=format&fit=crop" className="rounded-3xl h-64 w-full object-cover" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default AgroVillage;
