import React, { useState, useMemo } from 'react';
import { TrendingUp, Info } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

interface CalculatorProps {
  baseRoi: number;
  minInvestment: number;
}

const InvestmentCalculator: React.FC<CalculatorProps> = ({ baseRoi, minInvestment }) => {
  const [amount, setAmount] = useState(minInvestment);
  const [years, setYears] = useState(2);

  const data = useMemo(() => {
    const newData = [];
    let currentBalance = amount;
    for (let i = 0; i <= years; i++) {
      newData.push({
        year: `Year ${i}`,
        balance: Math.round(currentBalance),
        profit: Math.round(currentBalance - amount),
      });
      currentBalance += currentBalance * (baseRoi / 100);
    }
    return newData;
  }, [amount, years, baseRoi]);

  const totalProfit = Math.round(data[data.length - 1]?.profit || 0);
  const totalBalance = Math.round(data[data.length - 1]?.balance || 0);

  return (
    <div className="bg-white rounded-[3rem] p-10 border border-forest-100 shadow-2xl shadow-forest-900/5 space-y-10">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-forest-600 text-white rounded-2xl flex items-center justify-center">
          <TrendingUp size={24} />
        </div>
        <div className="space-y-1">
          <h3 className="text-2xl font-bold text-forest-900">ROI Simulator</h3>
          <p className="text-xs font-bold text-forest-400 uppercase tracking-widest">Projected Halal Returns</p>
        </div>
      </div>

      <div className="space-y-8">
        {/* Amount Slider */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <label className="text-sm font-bold text-forest-800">Investment Amount (৳)</label>
            <span className="text-2xl font-black text-forest-600">৳{amount.toLocaleString()}</span>
          </div>
          <input 
            type="range" 
            min={minInvestment} 
            max={minInvestment * 100} 
            step={1000}
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="w-full h-2 bg-forest-50 rounded-full appearance-none cursor-pointer accent-forest-600"
          />
        </div>

        {/* Years Slider */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <label className="text-sm font-bold text-forest-800">Duration (Years)</label>
            <span className="text-2xl font-black text-forest-600">{years} Years</span>
          </div>
          <input 
            type="range" 
            min={1} 
            max={10} 
            step={1}
            value={years}
            onChange={(e) => setYears(Number(e.target.value))}
            className="w-full h-2 bg-forest-50 rounded-full appearance-none cursor-pointer accent-forest-600"
          />
        </div>
      </div>

      {/* Chart */}
      <div className="h-[250px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2D6946" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#2D6946" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
            <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 'bold', fill: '#90c1a1'}} />
            <YAxis hide />
            <Tooltip 
              contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
              labelStyle={{ fontWeight: 'bold', color: '#1e3828' }}
            />
            <Area type="monotone" dataKey="balance" stroke="#2D6946" strokeWidth={3} fillOpacity={1} fill="url(#colorBalance)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-forest-50 p-6 rounded-3xl border border-forest-100">
          <p className="text-[10px] font-black text-forest-400 uppercase tracking-[0.2em] mb-1">Total Returns</p>
          <p className="text-2xl font-black text-forest-900">৳{totalBalance.toLocaleString()}</p>
        </div>
        <div className="bg-accent/10 p-6 rounded-3xl border border-accent/20">
          <p className="text-[10px] font-black text-accent-foreground uppercase tracking-[0.2em] mb-1">Net Profit</p>
          <p className="text-2xl font-black text-forest-900">৳{totalProfit.toLocaleString()}</p>
        </div>
      </div>

      <div className="flex items-start gap-3 p-4 bg-amber-50 rounded-2xl text-[11px] text-amber-800 leading-relaxed italic border border-amber-100">
        <Info size={16} className="shrink-0" />
        <p>This is a simulation based on historical data. Actual profits are distributed based on farm yield and market prices in accordance with Shariah profit-sharing principles.</p>
      </div>

      <Button variant="premium" className="w-full py-8 rounded-2xl text-xl font-bold shadow-xl shadow-forest-900/10">
        Invest Now
      </Button>
    </div>
  );
};

export default InvestmentCalculator;
