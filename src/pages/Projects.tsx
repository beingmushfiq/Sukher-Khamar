import { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { projects } from '@/data/mockData';
import { Link } from 'react-router-dom';

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'Livestock', 'Crops', 'Tourism', 'Energy'];

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <div className="py-20 px-6 bg-forest-50/30 min-h-screen">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold text-forest-950">Investment Projects</h1>
            <p className="text-forest-600 max-w-xl">Explore our diverse portfolio of halal, high-yield agricultural opportunities. Choose a project that aligns with your values and goals.</p>
          </div>
          
          <div className="flex bg-white p-2 rounded-2xl shadow-sm border border-forest-100">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
                  activeCategory === cat 
                    ? 'bg-forest-600 text-white shadow-md' 
                    : 'text-forest-600 hover:bg-forest-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {filteredProjects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group bg-white rounded-[2.5rem] overflow-hidden border border-forest-100 hover:shadow-2xl transition-all"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute top-6 left-6 flex gap-2">
                  <span className="px-4 py-1.5 bg-white/90 backdrop-blur-md text-forest-900 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm">
                    {project.category}
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-forest-950/80 to-transparent">
                  <div className="flex items-center gap-3 text-white">
                    <div className="w-10 h-10 rounded-full bg-forest-500/30 backdrop-blur-md flex items-center justify-center">
                      <TrendingUp size={20} />
                    </div>
                    <span className="text-2xl font-bold">{project.roi} ROI</span>
                  </div>
                </div>
              </div>
              
              <div className="p-8 space-y-6">
                <h3 className="text-2xl font-bold text-forest-900 leading-tight group-hover:text-forest-600 transition-colors">
                  {project.title}
                </h3>
                
                <div className="grid grid-cols-2 gap-6 pb-6 border-b border-forest-50">
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase tracking-widest font-bold text-forest-400">Duration</p>
                    <p className="text-sm font-bold text-forest-800">{project.duration}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase tracking-widest font-bold text-forest-400">Min. Investment</p>
                    <p className="text-sm font-bold text-forest-800">{project.minInvestment}</p>
                  </div>
                </div>

                <div className="space-y-4">
                   <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-forest-500 uppercase">Funding Progress</span>
                      <span className="text-xs font-black text-forest-900">{project.progress}%</span>
                   </div>
                   <div className="h-3 bg-forest-50 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${project.progress}%` }}
                        className="h-full bg-forest-600 rounded-full shadow-[0_0_10px_rgba(45,105,70,0.3)]"
                      />
                   </div>
                </div>

                <Link to={`/projects/${project.id}`}>
                  <Button variant="premium" className="w-full py-7 rounded-2xl text-lg font-bold">
                    Invest in Project
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
