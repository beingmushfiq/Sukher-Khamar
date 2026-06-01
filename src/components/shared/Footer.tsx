import { Link } from 'react-router-dom';
import { Leaf, Mail, Phone, MapPin, Globe, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const Footer = () => {
  return (
    <footer className="bg-forest-950 text-white pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-forest-600 rounded-xl flex items-center justify-center text-white">
                <Leaf size={24} />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold leading-none text-white">
                  Sukher Khamar
                </span>
                <span className="text-[10px] uppercase tracking-widest text-forest-400 font-semibold">
                  Sustainable Agro Village
                </span>
              </div>
            </Link>
            <p className="text-forest-300 text-sm leading-relaxed">
              Leading the way in sustainable agriculture and halal investment. Join us in building a greener, more prosperous future for rural communities.
            </p>
            <div className="flex gap-4">
              {[Globe, Globe, Globe, Globe].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-forest-600 transition-colors">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About Us', 'Projects', 'Agro Village', 'Tourism', 'Impact'].map((item) => (
                <li key={item}>
                  <Link to={`/${item.toLowerCase().replace(' ', '-')}`} className="text-forest-400 hover:text-white transition-colors text-sm flex items-center gap-2 group">
                    <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm text-forest-400">
                <MapPin size={18} className="text-forest-500 shrink-0" />
                <span>Level 4, House 12, Road 7, Block C, Banani, Dhaka-1213</span>
              </li>
              <li className="flex gap-3 text-sm text-forest-400">
                <Phone size={18} className="text-forest-500 shrink-0" />
                <span>+880 1234 567890</span>
              </li>
              <li className="flex gap-3 text-sm text-forest-400">
                <Mail size={18} className="text-forest-500 shrink-0" />
                <span>info@sukherkhamar.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-bold mb-6">Newsletter</h4>
            <p className="text-sm text-forest-400 mb-4">Subscribe to get the latest investment updates and farm news.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-forest-500 transition-colors"
              />
              <Button variant="forest" size="sm" className="absolute right-1.5 top-1.5 h-8">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[12px] text-forest-500 font-medium">
          <p>© {new Date().getFullYear()} Sukher Khamar. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Halal Certification</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
