import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp, ShieldCheck, Leaf, Map, Users, Play } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { statistics, projects } from '@/data/mockData';

const Home = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center px-6 overflow-hidden">
        {/* Background Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2000&auto=format&fit=crop" 
            className="w-full h-full object-cover"
            alt="Sukher Khamar Farmland"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-forest-950/90 via-forest-950/40 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
              <span className="w-2 h-2 rounded-full bg-forest-400 animate-pulse" />
              <span className="text-sm font-medium text-forest-50 uppercase tracking-widest">Islamic Ethical Investment</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-[1.1]">
              Invest in <span className="text-forest-400">Nature</span>,<br />
              Grow your <span className="text-accent italic">Prosperity</span>.
            </h1>
            
            <p className="text-xl text-forest-100/80 max-w-xl leading-relaxed">
              Join Bangladesh's premier halal agricultural investment platform. We combine traditional farming wisdom with modern technology to deliver sustainable returns.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <Button variant="premium" size="lg" className="group">
                Start Investing
                <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg" className="bg-white/5 border-white/20 text-white hover:bg-white/10">
                <Play size={20} className="mr-2 fill-current" />
                Watch Story
              </Button>
            </div>

            <div className="flex items-center gap-8 pt-8 border-t border-white/10">
              {statistics.slice(0, 3).map((stat, i) => (
                <div key={i} className="space-y-1">
                  <p className="text-3xl font-bold text-white">{stat.value}{stat.suffix}</p>
                  <p className="text-xs uppercase tracking-wider text-forest-400 font-bold">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Floating Organic Shapes */}
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-forest-500/20 blur-[100px] rounded-full" />
        <div className="absolute top-24 right-24 w-64 h-64 bg-accent/10 blur-[80px] rounded-full" />
      </section>

      {/* Highlights Section */}
      <section className="py-24 px-6 bg-forest-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl font-bold text-forest-900">Why Sukher Khamar?</h2>
            <p className="text-forest-600 max-w-2xl mx-auto italic">Transparent, Ethical, and Sustainable Growth for Everyone.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: ShieldCheck, title: 'Halal Certified', desc: '100% Shariah-compliant profit-sharing models without interest-based debt.' },
              { icon: TrendingUp, title: 'Consistent ROI', desc: 'Enjoy annual returns between 18-25% backed by real physical assets.' },
              { icon: Leaf, title: 'Sustainability', desc: 'We focus on organic farming, clean energy, and environmental restoration.' }
            ].map((feature, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white p-10 rounded-3xl shadow-sm border border-forest-100 space-y-6"
              >
                <div className="w-16 h-16 bg-forest-50 rounded-2xl flex items-center justify-center text-forest-600">
                  <feature.icon size={32} />
                </div>
                <h3 className="text-2xl font-bold text-forest-900">{feature.title}</h3>
                <p className="text-forest-600 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Showcase */}
      <section className="py-24 px-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
            <div className="space-y-4">
              <span className="text-forest-600 font-bold uppercase tracking-widest text-sm">Active Projects</span>
              <h2 className="text-4xl md:text-5xl font-bold text-forest-900">Opportunities for You</h2>
            </div>
            <Button variant="outline" className="rounded-full border-forest-200">
              View All Projects
            </Button>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {projects.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative bg-white rounded-[2rem] overflow-hidden border border-forest-100 hover:shadow-2xl hover:shadow-forest-900/5 transition-all"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="p-8 space-y-6">
                  <div className="flex justify-between items-center">
                    <span className="px-4 py-1.5 bg-forest-50 text-forest-600 rounded-full text-xs font-bold uppercase tracking-wider">{project.category}</span>
                    <span className="text-forest-900 font-bold text-lg">{project.roi} ROI</span>
                  </div>
                  <h3 className="text-2xl font-bold text-forest-900 leading-tight">{project.title}</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm font-medium text-forest-600">
                    <div className="flex items-center gap-2">
                      <Map size={16} className="text-forest-400" />
                      {project.location}
                    </div>
                    <div className="flex items-center gap-2">
                      <Users size={16} className="text-forest-400" />
                      {project.duration}
                    </div>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-bold uppercase text-forest-500">
                      <span>Funded</span>
                      <span>{project.progress}%</span>
                    </div>
                    <div className="h-2 bg-forest-50 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${project.progress}%` }}
                        viewport={{ once: true }}
                        className="h-full bg-forest-600 rounded-full"
                      />
                    </div>
                  </div>

                  <Button variant="forest" className="w-full py-6 rounded-2xl">
                    View Details
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
