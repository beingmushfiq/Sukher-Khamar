import { useParams, Link } from 'react-router-dom';
import { MapPin, Calendar, ShieldCheck, Download, Share2, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { projects } from '@/data/mockData';
import InvestmentCalculator from '@/components/investment/InvestmentCalculator';

const ProjectDetails = () => {
  const { id } = useParams();
  const project = projects.find(p => p.id === id) || projects[0];

  return (
    <div className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <Link to="/projects" className="inline-flex items-center gap-2 text-forest-600 font-bold mb-12 hover:gap-4 transition-all group">
          <ArrowLeft size={20} />
          Back to Projects
        </Link>

        <div className="grid lg:grid-cols-3 gap-16 items-start">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            <div className="space-y-6">
              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-1.5 bg-forest-50 text-forest-600 rounded-full text-xs font-black uppercase tracking-widest">{project.category}</span>
                <span className="px-4 py-1.5 bg-forest-950 text-white rounded-full text-xs font-black uppercase tracking-widest flex items-center gap-2">
                  <ShieldCheck size={14} className="text-forest-400" />
                  Shariah Compliant
                </span>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold text-forest-950 leading-tight">{project.title}</h1>
              <div className="flex flex-wrap gap-8 text-forest-500 font-medium border-y border-forest-50 py-6">
                <div className="flex items-center gap-2">
                  <MapPin size={20} className="text-forest-400" />
                  {project.location}
                </div>
                <div className="flex items-center gap-2">
                  <Calendar size={20} className="text-forest-400" />
                  {project.duration}
                </div>
                <div className="flex items-center gap-2 font-black text-forest-900">
                  <span className="w-2 h-2 rounded-full bg-forest-500 animate-pulse" />
                  Open for Investment
                </div>
              </div>
            </div>

            <div className="aspect-[21/9] rounded-[3rem] overflow-hidden shadow-2xl">
              <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
            </div>

            <div className="space-y-10">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold text-forest-900">Project Overview</h2>
                <p className="text-forest-600 text-lg leading-relaxed">{project.description}</p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-forest-50 p-10 rounded-[3rem] border border-forest-100 space-y-6">
                  <h3 className="text-xl font-bold text-forest-900">Key Features</h3>
                  <ul className="space-y-4">
                    {project.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3 text-forest-700 font-medium">
                        <CheckCircle2 size={18} className="text-forest-500" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-white p-10 rounded-[3rem] border border-forest-100 space-y-6 shadow-sm">
                  <h3 className="text-xl font-bold text-forest-900">Documents</h3>
                  <div className="space-y-4">
                    {['Project Prospectus', 'Legal Certification', 'Risk Disclosure'].map((doc, i) => (
                      <button key={i} className="w-full flex items-center justify-between p-4 bg-forest-50 rounded-2xl hover:bg-forest-100 transition-colors group">
                        <span className="text-sm font-bold text-forest-700">{doc}</span>
                        <Download size={18} className="text-forest-400 group-hover:text-forest-600" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar / Calculator */}
          <div className="sticky top-32 space-y-8">
            <InvestmentCalculator 
              baseRoi={parseInt(project.roi)} 
              minInvestment={parseInt(project.minInvestment.replace(/[^\d]/g, ''))} 
            />
            
            <div className="p-8 rounded-[2.5rem] bg-forest-950 text-white space-y-6">
              <div className="flex justify-between items-center">
                <h4 className="font-bold">Share this opportunity</h4>
                <Share2 size={20} className="text-forest-400" />
              </div>
              <p className="text-xs text-forest-400 leading-relaxed">Help your friends and family discover ethical investment opportunities in sustainable agriculture.</p>
              <div className="flex gap-4">
                <div className="w-full h-12 bg-white/5 rounded-xl border border-white/10 flex items-center px-4 text-[10px] text-forest-500 truncate">
                  sukherkhamar.com/p/{project.id}
                </div>
                <Button variant="outline" className="shrink-0 bg-white/5 border-white/10 text-white px-4">Copy</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;
