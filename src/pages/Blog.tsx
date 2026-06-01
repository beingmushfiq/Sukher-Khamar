import { motion } from 'framer-motion';
import { ArrowRight, Search, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const Blog = () => {
  const posts = [
    {
      title: 'The Future of Halal Agro-Fintech in Bangladesh',
      category: 'Finance',
      date: 'May 10, 2026',
      author: 'Ahmedullah Quader',
      image: 'https://images.unsplash.com/photo-1599408080693-575798939626?q=80&w=800&auto=format&fit=crop',
      excerpt: 'Exploring how technology and ethical finance are reshaping the agricultural landscape...'
    },
    {
      title: '5 Reasons to Invest in Organic Dairy Farming',
      category: 'Agriculture',
      date: 'May 05, 2026',
      author: 'Dr. Sarah Islam',
      image: 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?q=80&w=800&auto=format&fit=crop',
      excerpt: 'Organic dairy is seeing a massive surge in demand. Learn why it\'s a stable long-term investment...'
    },
    {
      title: 'Sustainable Tourism: A New Era for Rural Economy',
      category: 'Tourism',
      date: 'April 28, 2026',
      author: 'Karim Ahmed',
      image: 'https://images.unsplash.com/photo-1510797215324-95aa89f297a6?q=80&w=800&auto=format&fit=crop',
      excerpt: 'Eco-resorts are not just for luxury; they are vital for local community empowerment...'
    }
  ];

  return (
    <div className="py-20 px-6 bg-forest-50/30">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold text-forest-950">Insights & Updates</h1>
            <p className="text-forest-600 max-w-xl">Deep dives into sustainable farming, ethical investment, and the Sukher Khamar journey.</p>
          </div>
          
          <div className="relative w-full md:w-96">
            <input 
              type="text" 
              placeholder="Search articles..." 
              className="w-full bg-white border border-forest-100 rounded-2xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-forest-600 transition-all shadow-sm"
            />
            <Search className="absolute right-6 top-1/2 -translate-y-1/2 text-forest-400" size={20} />
          </div>
        </div>

        {/* Featured Post */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative rounded-[3rem] overflow-hidden group h-[500px] flex items-end cursor-pointer"
        >
          <img 
            src="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?q=80&w=1500&auto=format&fit=crop" 
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
            alt="Featured Post"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/20 to-transparent" />
          <div className="relative z-10 p-12 space-y-4 max-w-3xl">
            <span className="px-4 py-1 bg-accent text-forest-950 rounded-full text-xs font-bold uppercase tracking-widest">Featured Article</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">Implementing AI in Organic Soil Health Management</h2>
            <p className="text-forest-200 text-lg line-clamp-2">How our new integrated sensors are helping us maximize yield while preserving natural soil biodiversity across all project sites.</p>
            <Button variant="premium" className="rounded-full px-8 group">
              Read Article
              <ChevronRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </motion.div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {posts.map((post, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-[2.5rem] overflow-hidden border border-forest-100 hover:shadow-2xl transition-all group"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="p-8 space-y-6">
                <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest text-forest-400">
                  <span>{post.category}</span>
                  <span>{post.date}</span>
                </div>
                <h3 className="text-2xl font-bold text-forest-900 group-hover:text-forest-600 transition-colors leading-tight">
                  {post.title}
                </h3>
                <p className="text-forest-600 text-sm line-clamp-3 leading-relaxed">
                  {post.excerpt}
                </p>
                <div className="pt-4 flex items-center justify-between border-t border-forest-50">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-forest-100" />
                    <span className="text-xs font-bold text-forest-800">{post.author}</span>
                  </div>
                  <button className="text-forest-600 font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                    Read More <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
