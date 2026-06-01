import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Briefcase, 
  TrendingUp, 
  History, 
  Settings, 
  LogOut, 
  Bell, 
  Search,
  Menu,
  X,
  Leaf
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';

const sidebarLinks = [
  { name: 'Overview', icon: LayoutDashboard, href: '/dashboard' },
  { name: 'My Portfolio', icon: Briefcase, href: '/dashboard/portfolio' },
  { name: 'Investment Hub', icon: TrendingUp, href: '/projects' },
  { name: 'Transaction History', icon: History, href: '/dashboard/transactions' },
  { name: 'Settings', icon: Settings, href: '/dashboard/settings' },
];

const DashboardLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside 
        className={cn(
          "bg-white border-r border-slate-200 transition-all duration-300 fixed h-full z-40",
          isSidebarOpen ? "w-72" : "w-20"
        )}
      >
        <div className="p-6 flex items-center justify-between">
          <Link to="/" className={cn("flex items-center gap-2", !isSidebarOpen && "hidden")}>
             <div className="w-8 h-8 bg-forest-600 rounded-lg flex items-center justify-center text-white shrink-0">
               <Leaf size={18} />
             </div>
             <span className="font-bold text-forest-950 text-lg whitespace-nowrap">Sukher Khamar</span>
          </Link>
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 hover:bg-slate-50 rounded-xl text-slate-400 transition-colors"
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="p-4 space-y-2">
          {sidebarLinks.map((link) => {
            const isActive = location.pathname === link.href;
            return (
              <Link
                key={link.name}
                to={link.href}
                className={cn(
                  "flex items-center gap-4 p-4 rounded-2xl transition-all group relative",
                  isActive 
                    ? "bg-forest-600 text-white shadow-lg shadow-forest-900/20" 
                    : "text-slate-500 hover:bg-slate-50 hover:text-forest-600"
                )}
              >
                <link.icon size={22} className={cn("shrink-0", isActive ? "text-white" : "group-hover:scale-110 transition-transform")} />
                {isSidebarOpen && <span className="font-bold text-sm">{link.name}</span>}
                {isActive && (
                  <motion.div 
                    layoutId="active-nav"
                    className="absolute inset-0 bg-forest-600 rounded-2xl -z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-4 left-0 right-0 p-4">
          <Button variant="ghost" className={cn("w-full justify-start gap-4 p-4 h-14 text-red-500 hover:bg-red-50 hover:text-red-600 rounded-2xl", !isSidebarOpen && "px-3")}>
            <LogOut size={22} />
            {isSidebarOpen && <span className="font-bold">Logout</span>}
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className={cn(
        "flex-1 transition-all duration-300 min-h-screen pb-12",
        isSidebarOpen ? "ml-72" : "ml-20"
      )}>
        {/* Header */}
        <header className="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-4 bg-slate-50 px-4 py-2 rounded-2xl border border-slate-100 w-96">
            <Search size={18} className="text-slate-400" />
            <input type="text" placeholder="Search portfolio..." className="bg-transparent border-none focus:ring-0 text-sm w-full" />
          </div>

          <div className="flex items-center gap-6">
            <button className="relative p-2 text-slate-400 hover:text-forest-600 transition-colors">
              <Bell size={22} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            </button>
            <div className="h-8 w-[1px] bg-slate-200" />
            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-900 leading-none">Tanvir Ahmed</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Diamond Investor</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-forest-100 flex items-center justify-center text-forest-600 font-bold group-hover:scale-105 transition-transform">
                TA
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-8">
           <Outlet />
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
