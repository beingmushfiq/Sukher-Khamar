import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, MessageSquare, Send, Globe } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const Contact = () => {
  return (
    <div className="py-20 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          {/* Info Side */}
          <div className="space-y-12">
            <div className="space-y-6">
              <span className="text-forest-600 font-bold uppercase tracking-[0.3em] text-sm">Get in Touch</span>
              <h1 className="text-5xl md:text-7xl font-bold text-forest-950 leading-tight">Connect with Our <br/><span className="text-forest-500 italic">Ecosystem</span></h1>
              <p className="text-forest-600 text-lg leading-relaxed max-w-md">
                Whether you're looking to invest, visit our farms, or learn more about sustainable agriculture, our team is ready to assist.
              </p>
            </div>

            <div className="space-y-8">
              {[
                { icon: MapPin, title: 'Main Office', content: 'Level 4, House 12, Road 7, Banani, Dhaka' },
                { icon: Phone, title: 'Call Center', content: '+880 1234 567890 (Sat-Thu, 10am-6pm)' },
                { icon: Mail, title: 'Email Support', content: 'hello@sukherkhamar.com' },
                { icon: Globe, title: 'Farm Locations', content: 'Sylhet, Rajshahi, Gazipur, & Satkhira' },
              ].map((item, i) => (
                <div key={i} className="flex gap-6 group">
                  <div className="w-14 h-14 bg-forest-50 text-forest-600 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-forest-600 group-hover:text-white transition-all">
                    <item.icon size={24} />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold text-forest-900">{item.title}</h3>
                    <p className="text-forest-500">{item.content}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-8 bg-forest-50 rounded-[2.5rem] border border-forest-100 flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm font-bold text-forest-400 uppercase tracking-widest">Chat with an Expert</p>
                <p className="text-xl font-bold text-forest-900">WhatsApp Support</p>
              </div>
              <Button className="bg-[#25D366] hover:bg-[#128C7E] text-white rounded-2xl px-6 h-14">
                <MessageSquare className="mr-2" />
                Open WhatsApp
              </Button>
            </div>
          </div>

          {/* Form Side */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-12 rounded-[3rem] shadow-2xl shadow-forest-900/5 border border-forest-100 space-y-8 relative"
          >
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-accent/10 blur-[80px] rounded-full -z-0" />
            
            <div className="space-y-2">
              <h2 className="text-3xl font-bold text-forest-900">Send us a Message</h2>
              <p className="text-forest-500 text-sm">We typically respond within 24 hours.</p>
            </div>

            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase text-forest-400 tracking-widest ml-1">Full Name</label>
                  <input type="text" placeholder="John Doe" className="w-full bg-forest-50 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-forest-600 transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase text-forest-400 tracking-widest ml-1">Email Address</label>
                  <input type="email" placeholder="john@example.com" className="w-full bg-forest-50 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-forest-600 transition-all" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase text-forest-400 tracking-widest ml-1">Subject</label>
                <select className="w-full bg-forest-50 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-forest-600 transition-all">
                  <option>Investment Inquiry</option>
                  <option>Agro Resort Booking</option>
                  <option>Partnership Proposal</option>
                  <option>General Support</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase text-forest-400 tracking-widest ml-1">Your Message</label>
                <textarea rows={4} placeholder="How can we help you today?" className="w-full bg-forest-50 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-forest-600 transition-all resize-none" />
              </div>
              <Button variant="premium" className="w-full py-8 rounded-2xl text-lg font-bold group">
                Send Message
                <Send size={20} className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
