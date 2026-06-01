
import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Droplets, Leaf, BookOpen, Users, Heart, Globe, Zap } from 'lucide-react';

const Impact = () => {
  return (
    <div className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center space-y-6 mb-24">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-forest-600 font-bold uppercase tracking-[0.5em] text-sm"
          >
            Sustainable Future
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold text-forest-950 leading-tight"
          >
            Our <span className="text-forest-500 italic">Impact</span> on the World
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-forest-600 max-w-2xl mx-auto"
          >
            Aligning our growth with the UN Sustainable Development Goals to create a legacy of positive change.
          </motion.p>
        </div>

        {/* SDG Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { id: '01', title: 'Zero Hunger', icon: Heart, color: 'bg-[#E5243B]', desc: 'Providing organic, nutrient-rich food while supporting sustainable farming.' },
            { id: '07', title: 'Clean Energy', icon: Zap, color: 'bg-[#FCC30B]', desc: 'Transitioning all farm operations to solar and renewable bio-energy.' },
            { id: '08', title: 'Decent Work', icon: Users, color: 'bg-[#A21942]', desc: 'Empowering rural youth and women with fair wages and technical training.' },
            { id: '12', title: 'Responsible Production', icon: Leaf, color: 'bg-[#BF8B2E]', desc: 'Implementing circular waste management and organic crop rotation.' },
            { id: '13', title: 'Climate Action', icon: Globe, color: 'bg-[#3F7E44]', desc: 'Restoring forest cover and reducing carbon footprint through reforestation.' },
            { id: '06', title: 'Clean Water', icon: Droplets, color: 'bg-[#26BDE2]', desc: 'Implementing advanced water conservation and purification systems.' },
          ].map((sdg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group p-10 rounded-[3rem] bg-white border border-forest-100 hover:shadow-2xl transition-all overflow-hidden relative"
            >
              <div className={`absolute top-0 right-0 w-24 h-24 ${sdg.color} opacity-5 group-hover:opacity-10 transition-opacity rounded-bl-full`} />
              <div className="space-y-6 relative z-10">
                <div className={`w-16 h-16 ${sdg.color} text-white rounded-2xl flex items-center justify-center shadow-lg`}>
                  <sdg.icon size={32} />
                </div>
                <div className="space-y-2">
                  <span className="text-xs font-black text-forest-300 uppercase tracking-widest">Goal {sdg.id}</span>
                  <h3 className="text-2xl font-bold text-forest-900">{sdg.title}</h3>
                </div>
                <p className="text-forest-600 leading-relaxed text-sm">{sdg.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <section className="mt-32 p-16 rounded-[4rem] bg-forest-950 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-forest-600/10 blur-[150px] rounded-full" />
          <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-16 relative z-10 text-center">
            <div className="space-y-2">
              <p className="text-6xl font-bold text-accent">250k+</p>
              <p className="text-forest-400 font-bold uppercase tracking-widest text-xs">Tons of CO2 Saved</p>
            </div>
            <div className="space-y-2">
              <p className="text-6xl font-bold text-accent">5000+</p>
              <p className="text-forest-400 font-bold uppercase tracking-widest text-xs">Trees Planted</p>
            </div>
            <div className="space-y-2">
              <p className="text-6xl font-bold text-accent">1.2M+</p>
              <p className="text-forest-400 font-bold uppercase tracking-widest text-xs">Liters of Water Saved</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Impact;
