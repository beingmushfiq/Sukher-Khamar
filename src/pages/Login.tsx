import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Leaf, Mail, Lock, ArrowRight, Globe } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const Login = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-forest-50 p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white p-12 rounded-[3rem] shadow-2xl shadow-forest-900/10 space-y-10"
      >
        <div className="text-center space-y-4">
          <Link to="/" className="inline-flex items-center gap-2 group">
             <div className="w-12 h-12 bg-forest-600 rounded-2xl flex items-center justify-center text-white">
               <Leaf size={28} />
             </div>
          </Link>
          <div className="space-y-1">
            <h1 className="text-3xl font-bold text-forest-950">Welcome Back</h1>
            <p className="text-forest-400 font-medium">Continue your investment journey.</p>
          </div>
        </div>

        <form className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-black uppercase text-forest-400 tracking-widest ml-1">Email Address</label>
              <div className="relative">
                <input type="email" placeholder="tanvir@example.com" className="w-full bg-forest-50 border-none rounded-2xl py-4 px-12 focus:ring-2 focus:ring-forest-600 transition-all" />
                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-forest-300" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black uppercase text-forest-400 tracking-widest ml-1">Password</label>
              <div className="relative">
                <input type="password" placeholder="••••••••" className="w-full bg-forest-50 border-none rounded-2xl py-4 px-12 focus:ring-2 focus:ring-forest-600 transition-all" />
                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-forest-300" />
              </div>
            </div>
            <div className="text-right">
              <a href="#" className="text-xs font-bold text-forest-600 hover:underline">Forgot password?</a>
            </div>
          </div>

          <Link to="/dashboard" className="block w-full">
            <Button variant="premium" className="w-full py-8 rounded-2xl text-lg font-bold group">
              Login to Dashboard
              <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>

          <div className="relative py-4">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-forest-50" /></div>
            <div className="relative flex justify-center text-xs uppercase tracking-widest font-black text-forest-300"><span className="bg-white px-4">Or continue with</span></div>
          </div>

          <Button variant="outline" className="w-full py-7 rounded-2xl border-forest-100 text-forest-900 font-bold gap-3">
             <Globe size={20} />
             GitHub Account
          </Button>
        </form>

        <p className="text-center text-sm font-medium text-forest-400">
          New to Sukher Khamar? <Link to="/register" className="text-forest-600 font-bold hover:underline">Create an account</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
