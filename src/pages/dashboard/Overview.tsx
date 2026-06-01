
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Wallet, 
  PieChart as PieChartIcon, 
  ArrowUpRight, 
  ArrowDownRight,
  Clock,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

const performanceData = [
  { name: 'Jan', value: 4000, profit: 400 },
  { name: 'Feb', value: 4500, profit: 500 },
  { name: 'Mar', value: 4200, profit: 450 },
  { name: 'Apr', value: 5000, profit: 800 },
  { name: 'May', value: 5500, profit: 900 },
  { name: 'Jun', value: 6000, profit: 1100 },
];

const portfolioDistribution = [
  { name: 'Livestock', value: 45, color: '#2D6946' },
  { name: 'Crops', value: 25, color: '#90C1A1' },
  { name: 'Agro Village', value: 20, color: '#AF9373' },
  { name: 'Tourism', value: 10, color: '#C6B49C' },
];

const DashboardOverview = () => {
  return (
    <div className="space-y-8">
      {/* Top Welcome Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Welcome back, Tanvir! 👋</h1>
          <p className="text-slate-500 font-medium">Your agro-portfolio is growing steadily this month.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="rounded-xl border-slate-200">Generate Report</Button>
          <Button variant="forest" className="rounded-xl">Add Investment</Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Invested', value: '৳4,25,000', icon: Wallet, trend: '+12.5%', isUp: true },
          { label: 'Estimated Return', value: '৳1,05,000', icon: TrendingUp, trend: '+8.2%', isUp: true },
          { label: 'Active Projects', value: '04', icon: PieChartIcon, trend: 'Stable', isUp: true },
          { label: 'Next Payout', value: '15 June', icon: Clock, trend: 'In 12 Days', isUp: true },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4"
          >
            <div className="flex justify-between items-start">
              <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-forest-600">
                <stat.icon size={24} />
              </div>
              <div className={cn(
                "flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-full",
                stat.isUp ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"
              )}>
                {stat.isUp ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                {stat.trend}
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
              <p className="text-2xl font-black text-slate-900">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Growth Chart */}
        <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-8">
          <div className="flex justify-between items-center">
             <h3 className="text-xl font-bold text-slate-900">Portfolio Performance</h3>
             <select className="bg-slate-50 border-none rounded-xl py-2 px-4 text-xs font-bold text-slate-500">
               <option>Last 6 Months</option>
               <option>Last Year</option>
             </select>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performanceData}>
                <defs>
                  <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2D6946" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#2D6946" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fontSize: 12, fontWeight: 'bold', fill: '#94a3b8'}} 
                  dy={10}
                />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 50px rgba(0,0,0,0.1)' }}
                  labelStyle={{ fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="value" stroke="#2D6946" strokeWidth={4} fill="url(#chartGradient)" />
                <Area type="monotone" dataKey="profit" stroke="#AF9373" strokeWidth={2} strokeDasharray="5 5" fill="none" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Distribution Chart */}
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-8">
          <h3 className="text-xl font-bold text-slate-900">Asset Allocation</h3>
          <div className="h-[250px] flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={portfolioDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {portfolioDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3">
            {portfolioDistribution.map((item, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-sm font-medium text-slate-500">{item.name}</span>
                </div>
                <span className="text-sm font-bold text-slate-900">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Projects Table */}
      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-50 flex justify-between items-center">
          <h3 className="text-xl font-bold text-slate-900">Active Investments</h3>
          <Button variant="ghost" className="text-forest-600 font-bold gap-2">
            View All <ArrowRight size={16} />
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50">
                <th className="px-8 py-4">Project</th>
                <th className="px-8 py-4">Amount</th>
                <th className="px-8 py-4">Est. ROI</th>
                <th className="px-8 py-4">Status</th>
                <th className="px-8 py-4">Next Payout</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {[
                { name: 'Dairy Farm Phase II', amount: '৳1,50,000', roi: '22%', status: 'Active', payout: '15 June' },
                { name: 'Mango Orchard II', amount: '৳50,000', roi: '18%', status: 'Active', payout: '22 July' },
                { name: 'Fisheries Project', amount: '৳2,25,000', roi: '25%', status: 'Active', payout: '10 Aug' },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-8 py-6 font-bold text-slate-900">{row.name}</td>
                  <td className="px-8 py-6 text-slate-600 font-medium">{row.amount}</td>
                  <td className="px-8 py-6 text-forest-600 font-bold">{row.roi}</td>
                  <td className="px-8 py-6">
                    <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-black uppercase tracking-wider flex items-center w-fit gap-1">
                      <ShieldCheck size={12} />
                      {row.status}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-slate-600 font-medium">{row.payout}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;
