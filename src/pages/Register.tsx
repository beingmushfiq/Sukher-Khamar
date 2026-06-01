import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Leaf, Mail, Lock, User, Phone, ArrowRight, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const Register = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-forest-50 p-6 py-20">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl w-full bg-white p-12 rounded-[4rem] shadow-2xl shadow-forest-900/10 space-y-10 border border-white"
      >
        <div className="text-center space-y-4">
          <Link to="/" className="inline-flex items-center gap-2">
             <div className="w-12 h-12 bg-forest-600 rounded-2xl flex items-center justify-center text-white">
               <Leaf size={28} />
             </div>
          </Link>
          <div className="space-y-1">
            <h1 className="text-3xl font-bold text-forest-950">Join the Ecosystem</h1>
            <p className="text-forest-400 font-medium text-sm">Start your halal agricultural investment today.</p>
          </div>
        </div>

        <form className="space-y-8">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-forest-400 tracking-widest ml-1">Full Name</label>
              <div className="relative">
                <input type="text" placeholder="Tanvir Ahmed" className="w-full bg-forest-50 border-none rounded-2xl py-4 px-12 focus:ring-2 focus:ring-forest-600 transition-all text-sm" />
                <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-forest-300" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-forest-400 tracking-widest ml-1">Phone Number</label>
              <div className="relative">
                <input type="tel" placeholder="+880 1XXX XXXXXX" className="w-full bg-forest-50 border-none rounded-2xl py-4 px-12 focus:ring-2 focus:ring-forest-600 transition-all text-sm" />
                <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-forest-300" />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase text-forest-400 tracking-widest ml-1">Email Address</label>
            <div className="relative">
              <input type="email" placeholder="tanvir@example.com" className="w-full bg-forest-50 border-none rounded-2xl py-4 px-12 focus:ring-2 focus:ring-forest-600 transition-all text-sm" />
              <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-forest-300" />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-forest-400 tracking-widest ml-1">Create Password</label>
              <div className="relative">
                <input type="password" placeholder="••••••••" className="w-full bg-forest-50 border-none rounded-2xl py-4 px-12 focus:ring-2 focus:ring-forest-600 transition-all text-sm" />
                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-forest-300" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-forest-400 tracking-widest ml-1">Confirm Password</label>
              <div className="relative">
                <input type="password" placeholder="••••••••" className="w-full bg-forest-50 border-none rounded-2xl py-4 px-12 focus:ring-2 focus:ring-forest-600 transition-all text-sm" />
                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-forest-300" />
              </div>
            </div>
          </div>

          <div className="p-6 bg-forest-50 rounded-3xl border border-forest-100 flex items-start gap-4">
             <div className="mt-1"><ShieldCheck size={20} className="text-forest-600" /></div>
             <p className="text-[11px] text-forest-600 leading-relaxed">
               By clicking "Create Account", you agree to our <strong>Terms of Service</strong> and <strong>Investment Policy</strong>. We use biometric encryption to secure your portfolio data.
             </p>
          </div>

          <Link to="/dashboard" className="block w-full">
            <Button variant="premium" className="w-full py-8 rounded-2xl text-lg font-bold group">
              Initialize Account
              <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </form>

        <p className="text-center text-sm font-medium text-forest-400">
          Already have an account? <Link to="/login" className="text-forest-600 font-bold hover:underline">Sign in instead</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Register;
