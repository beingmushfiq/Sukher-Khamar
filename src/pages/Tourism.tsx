
import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Coffee, Utensils, Bed, Trees, Cloud, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const Tourism = () => {
  return (
    <div className="bg-white">
      {/* Luxury Hero */}
      <section className="relative h-[85vh] flex items-center px-6">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1542332213-9b5a5a3fab35?q=80&w=2000&auto=format&fit=crop" 
            className="w-full h-full object-cover"
            alt="Eco Resort"
          />
          <div className="absolute inset-0 bg-forest-950/40" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto w-full text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-4"
          >
            <h1 className="text-6xl md:text-8xl font-bold text-white tracking-tight">
              Luxury <span className="text-accent italic font-serif">Escapade</span>
            </h1>
            <p className="text-2xl text-forest-50/90 font-light tracking-wide">Where Rural Charm Meets Modern Luxury.</p>
          </motion.div>
          <div className="flex justify-center gap-4">
            <Button variant="premium" size="lg" className="px-12 py-8 rounded-full text-xl shadow-2xl">Book Your Stay</Button>
            <Button variant="outline" size="lg" className="px-12 py-8 rounded-full text-xl text-white border-white hover:bg-white hover:text-forest-900">Virtual Tour</Button>
          </div>
        </div>
      </section>

      {/* Experience Grid */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-24 items-center mb-32">
            <div className="space-y-10">
              <div className="space-y-6">
                <span className="text-forest-600 font-bold uppercase tracking-[0.3em] text-sm">Authentic Living</span>
                <h2 className="text-5xl font-bold text-forest-950 leading-[1.1]">The Sukher Khamar Experience</h2>
                <p className="text-forest-600 text-lg leading-relaxed">
                  Reconnect with nature in our luxury cabins nestled within lush organic orchards. From farm-to-table dining to immersive agricultural activities, every moment is crafted to nourish your soul.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-x-12 gap-y-10">
                {[
                  { icon: Bed, title: 'Eco Cabins', desc: 'Sustainable luxury suites with panoramic farm views.' },
                  { icon: Utensils, title: 'Organic Dining', desc: 'Meals prepared with 100% farm-fresh, organic ingredients.' },
                  { icon: Coffee, title: 'Village Cafe', desc: 'Authentic flavors and freshly brewed local coffee.' },
                  { icon: Trees, title: 'Nature Walks', desc: 'Guided tours through our forests and integrated farms.' },
                ].map((item, i) => (
                  <div key={i} className="space-y-4">
                    <div className="w-12 h-12 bg-forest-50 text-forest-600 flex items-center justify-center rounded-2xl">
                      <item.icon size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-forest-900">{item.title}</h3>
                    <p className="text-sm text-forest-500 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 h-[600px]">
              <div className="space-y-4 mt-12">
                <img src="https://images.unsplash.com/photo-1510797215324-95aa89f297a6?q=80&w=1000&auto=format&fit=crop" className="h-full w-full object-cover rounded-[2rem] shadow-xl" />
              </div>
              <div className="space-y-4">
                <img src="https://images.unsplash.com/photo-1542332213-9b5a5a3fab35?q=80&w=1000&auto=format&fit=crop" className="h-[280px] w-full object-cover rounded-[2rem] shadow-xl" />
                <img src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?q=80&w=1000&auto=format&fit=crop" className="h-[280px] w-full object-cover rounded-[2rem] shadow-xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="bg-forest-50 py-32 px-6">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4">
             <h2 className="text-4xl md:text-5xl font-bold text-forest-950">A Glimpse of Paradise</h2>
             <p className="text-forest-600 max-w-2xl mx-auto italic">Explore the beauty of our eco-resort and village lifestyle through the lens of our visitors.</p>
          </div>
          
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {[
              "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
              "https://images.unsplash.com/photo-1500382017468-9049fed747ef",
              "https://images.unsplash.com/photo-1595113316349-9fa4ee24f884",
              "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2",
              "https://images.unsplash.com/photo-1510797215324-95aa89f297a6",
              "https://images.unsplash.com/photo-1500595046743-cd271d694d30"
            ].map((img, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.02 }}
                className="relative overflow-hidden rounded-[2rem] group cursor-pointer shadow-lg"
              >
                <img src={`${img}?q=80&w=800&auto=format&fit=crop`} className="w-full h-auto" />
                <div className="absolute inset-0 bg-forest-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Camera className="text-white" size={32} />
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Button variant="outline" className="px-10 py-6 rounded-2xl border-forest-200 text-forest-600 font-bold">
              View Instagram Gallery
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Tourism;
