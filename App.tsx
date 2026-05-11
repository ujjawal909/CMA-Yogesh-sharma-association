import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, X, Phone, Mail, MapPin, CheckCircle2, ArrowRight, 
  MessageSquare, ChevronRight, Star, Shield, FileText, Zap, Award,
  Instagram
} from 'lucide-react';
import { SERVICE_CATEGORIES, ICON_MAP } from './constants';
import { Service, ServiceCategory } from './types';

const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Services', href: '#services' },
    { name: 'Process', href: '#process' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-4 md:px-8 flex justify-between items-center text-sans">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="w-10 h-10 bg-brand-600 rounded-lg flex items-center justify-center text-white font-display font-bold text-2xl shadow-sm">Y</div>
          <span className={`font-display font-bold text-xl tracking-tight transition-colors ${scrolled ? 'text-brand-900' : 'text-brand-900 md:text-white'}`}>
            CMA YOGESH SHARMA &<span className="text-accent-gold">ASSOCIATES</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-semibold tracking-wide uppercase">
          {navLinks.map(link => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`transition-colors hover:text-accent-gold ${scrolled ? 'text-brand-700' : 'text-brand-700 md:text-white'}`}
            >
              {link.name}
            </a>
          ))}
          <a href="#contact" className="px-6 py-2.5 bg-accent-gold text-white rounded-full hover:bg-brand-700 transition-all shadow-lg hover:scale-105">
            Get Quote
          </a>
        </div>

        <button className="md:hidden text-brand-900" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="fixed inset-0 bg-white flex flex-col items-center justify-center gap-8 z-40 text-2xl font-display font-semibold text-brand-900"
          >
            {navLinks.map(link => (
              <a key={link.name} href={link.href} onClick={() => setIsOpen(false)} className="hover:text-accent-gold transition-colors">
                {link.name}
              </a>
            ))}
            <a href="#contact" onClick={() => setIsOpen(false)} className="px-8 py-3 bg-brand-600 text-white rounded-full shadow-xl">
              Consult Now
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const ServiceCard = ({ service }: { service: Service }) => {
  const Icon = (ICON_MAP as any)[service.icon] || CheckCircle2;
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="p-6 bg-white rounded-2xl border border-brand-100 shadow-sm hover:shadow-xl transition-all duration-300 group"
    >
      <div className="w-12 h-12 bg-brand-50 rounded-xl flex items-center justify-center text-brand-600 mb-4 group-hover:bg-brand-600 group-hover:text-white transition-colors">
        <Icon size={24} />
      </div>
      <h3 className="font-display font-bold text-lg text-brand-900 mb-2">{service.title}</h3>
      <p className="text-sm text-brand-600/80 leading-relaxed">{service.description}</p>
    </motion.div>
  );
};

const CategorySection = ({ category, index }: { category: ServiceCategory, index: number }) => {
  return (
    <section className={`py-20 ${index % 2 === 0 ? 'bg-white' : 'bg-brand-50/50'}`}>
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="max-w-2xl">
            <span className="text-accent-gold font-bold text-sm tracking-widest uppercase mb-2 block">Category {index + 1}</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-900 mb-4">{category.title}</h2>
            <p className="text-brand-600 text-lg">{category.description}</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {category.services.map((service, idx) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
};

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-sans overflow-x-hidden">
      <Nav />
      
      {/* Hero Section */}
      <header className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-brand-900">
        <div className="absolute inset-0 z-0 opacity-10">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-accent-gold rounded-full blur-[120px]"></div>
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-brand-400 rounded-full blur-[120px]"></div>
        </div>

        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="max-w-4xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-800 text-accent-gold rounded-full text-xs font-bold tracking-widest uppercase mb-8 border border-brand-700"
            >
              <Shield size={14} /> Certified Business Partner
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-display text-5xl md:text-7xl font-bold text-white leading-[1.1] mb-8"
            >
              All-in-One Professional <br/>
              <span className="text-accent-gold italic">Business Solutions.</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-brand-100 text-lg md:text-xl leading-relaxed max-w-2xl mb-12"
            >
              Expert support for every stage of your business journey. From GST and Income Tax 
              to Firm Incorporation and global licenses—we handle the compliance, you drive the growth.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a href="#services" className="px-8 py-4 bg-accent-gold text-white rounded-xl font-bold text-lg hover:bg-brand-600 transition-all shadow-xl flex items-center justify-center gap-2">
                Explore Services <ArrowRight size={20} />
              </a>
              <a href="#contact" className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white rounded-xl font-bold text-lg backdrop-blur-md transition-all border border-white/10 flex items-center justify-center gap-2">
                Book Consultation
              </a>
            </motion.div>
          </div>
        </div>

        {/* Floating Trust Badge */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="hidden lg:block absolute bottom-20 right-8 bg-white p-6 rounded-2xl shadow-2xl max-w-[280px] border border-brand-100"
        >
          <div className="flex gap-1 text-accent-gold mb-2">
            {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="currentColor" />)}
          </div>
          <p className="text-brand-900 font-bold mb-1 italic">"Highly Professional!"</p>
          <p className="text-brand-600 text-xs">Simplified our NGO registration in 15 days. Expert support throughout.</p>
          <div className="mt-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-brand-100 flex items-center justify-center text-brand-600 font-bold text-[10px] border-2 border-brand-50 shadow-sm">
               YS
            </div>
            <div>
              <p className="text-xs font-bold text-brand-900">CMA Yogesh Sharma</p>
              <p className="text-[10px] text-brand-400 uppercase tracking-wider">Founder & Lead Consultant</p>
            </div>
          </div>
        </motion.div>
      </header>

      {/* Floating Buttons */}
      <div className="fixed bottom-8 right-8 flex flex-col gap-4 z-50">
        <a 
          href="https://www.instagram.com/completesolution0_/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center group"
        >
          <Instagram size={28} />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-3 transition-all duration-300 whitespace-nowrap font-bold text-sm">
            Follow on Instagram
          </span>
        </a>
        <a 
          href="https://wa.me/918741009775" 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center group"
        >
          <MessageSquare size={28} />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-3 transition-all duration-300 whitespace-nowrap font-bold text-sm">
            WhatsApp Us
          </span>
        </a>
      </div>

      {/* Stats Bar */}
      <div className="bg-brand-50 py-10 border-y border-brand-100">
        <div className="container mx-auto px-4 md:px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: 'Successful Clients', val: '5000+' },
            { label: 'Expert Services', val: '50+' },
            { label: 'Pan India Presence', val: '24/7' },
            { label: 'Years Experience', val: '12+' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <h4 className="font-display text-2xl md:text-3xl font-bold text-brand-900 mb-1">{stat.val}</h4>
              <p className="text-brand-500 text-xs uppercase tracking-widest font-bold">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <section id="about" className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-8">
           <div className="flex flex-col md:flex-row items-center gap-16">
              <div className="w-full md:w-1/3">
                 <div className="relative group">
                    <div className="bg-white p-4 rounded-[40px] shadow-2xl border border-brand-100">
                       <div className="aspect-[4/5] bg-brand-50 rounded-[30px] flex items-center justify-center relative mb-6">
                          <div className="text-brand-300 font-display font-bold text-6xl">YS</div>
                       </div>
                       <div className="px-4 pb-4">
                          <p className="font-display font-bold text-2xl text-brand-900 leading-none">CMA Yogesh Sharma</p>
                          <p className="text-accent-gold text-xs font-bold uppercase tracking-widest mt-2">Founder & Lead Consultant</p>
                       </div>
                    </div>
                    <div className="absolute -top-4 -right-4 w-20 h-20 bg-accent-gold rounded-full flex items-center justify-center text-white shadow-lg -rotate-12 group-hover:rotate-0 transition-transform">
                       <Award size={32} />
                    </div>
                 </div>
              </div>
              <div className="w-full md:w-2/3">
                 <span className="text-accent-gold font-bold text-sm tracking-widest uppercase mb-2 block">Meet the Founder</span>
                 <h2 className="font-display text-4xl md:text-5xl font-bold text-brand-900 mb-6 text-balance">Built on expertise, <br/> Led by passion.</h2>
                 <p className="text-brand-600 text-lg leading-relaxed mb-6">
                    <strong>CMA YOGESH SHARMA AND ASSOCIATES</strong> was founded by CMA Yogesh Sharma with a vision to simplify the complexities of Indian tax laws and business registrations for entrepreneurs. With years of experience in cost management and corporate compliance, Yogesh provides strategic advisory that goes beyond mere filing.
                 </p>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                    <div className="flex items-center gap-3 text-brand-800 font-semibold">
                       <Shield size={20} className="text-accent-gold" /> Licensed Cost & Mgmt Accountant
                    </div>
                    <div className="flex items-center gap-3 text-brand-800 font-semibold">
                       <Award size={20} className="text-accent-gold" /> Expert in NGO & Trust Laws
                    </div>
                    <div className="flex items-center gap-3 text-brand-800 font-semibold">
                       <Shield size={20} className="text-accent-gold" /> GST & Income Tax Specialist
                    </div>
                    <div className="flex items-center gap-3 text-brand-800 font-semibold">
                       <Award size={20} className="text-accent-gold" /> Startup India Consultant
                    </div>
                 </div>
                 <a href="#contact" className="inline-flex items-center gap-3 text-brand-900 font-bold hover:text-accent-gold transition-colors mb-8">
                    SCHEDULE A MEETING WITH THE FOUNDER <ArrowRight size={18}/>
                 </a>
              </div>
           </div>
        </div>
      </section>

      <main id="services">
        {/* Why Choose Us */}
        <section className="py-24">
          <div className="container mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <div className="aspect-square bg-brand-100 rounded-[40px] overflow-hidden relative">
                   <div className="absolute inset-0 bg-brand-900/10 mix-blend-overlay"></div>
                   <div className="absolute inset-6 border-2 border-accent-gold rounded-[30px] opacity-20"></div>
                </div>
                <div className="absolute -bottom-8 -right-8 bg-brand-900 p-8 rounded-3xl shadow-2xl text-white max-w-[240px]">
                  <MessageSquare size={40} className="text-accent-gold mb-4" />
                  <h4 className="font-display font-bold text-xl mb-2">Instant Response</h4>
                  <p className="text-brand-200 text-sm">We provide dedicated managers for your compliance needs.</p>
                </div>
              </div>
              <div>
                <span className="text-accent-gold font-bold text-sm tracking-widest uppercase mb-2 block">Our Advantage</span>
                <h2 className="font-display text-4xl md:text-5xl font-bold text-brand-900 mb-8">Why leading CEOs trust CMA YOGESH SHARMA AND ASSOCIATES.</h2>
                <div className="space-y-6">
                  {[
                    'End-to-End Compliance support from startup to growth.',
                    'Expert advisory for both Central & State govt licenses.',
                    'Transparent pricing with No hidden costs.',
                    'Fastest turnaround time in the industry.',
                    'Dedicated support for MSME debt & funding assistance.'
                  ].map((text, i) => (
                    <div key={i} className="flex items-start gap-4 p-4 rounded-xl hover:bg-brand-50 transition-colors">
                      <div className="w-6 h-6 bg-accent-gold rounded-full flex items-center justify-center text-white flex-shrink-0 mt-1">
                        <CheckCircle2 size={14} />
                      </div>
                      <p className="text-brand-700 font-medium">{text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* All Services Grid */}
        {SERVICE_CATEGORIES.map((cat, i) => (
          <CategorySection key={cat.id} category={cat} index={i} />
        ))}

        {/* Process Section */}
        <section id="process" className="py-24 bg-brand-900 text-white relative overflow-hidden">
          <div className="container mx-auto px-4 md:px-8 relative z-10 text-center mb-16">
            <span className="text-accent-gold font-bold text-sm tracking-widest uppercase mb-2 block">The Workflow</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">How we work for you.</h2>
            <p className="text-brand-200 max-w-2xl mx-auto">Getting your professional services sorted is easier than ever.</p>
          </div>
          
          <div className="container mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
            {[
              { t: 'Consultation', d: 'Discuss your business needs with our experts.', icon: <Phone size={32}/> },
              { t: 'Documentation', d: 'We collect and verify all necessary documents.', icon: <FileText size={32}/> },
              { t: 'Processing', d: 'Our team handles filings and follow-ups with authorities.', icon: <Zap size={32}/> },
              { t: 'Success', d: 'Get your certificates and start your operations.', icon: <Award size={32}/> },
            ].map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center group">
                <div className="w-20 h-20 bg-brand-800 rounded-full flex items-center justify-center text-accent-gold mb-6 border border-brand-700 transition-all group-hover:scale-110 group-hover:bg-accent-gold group-hover:text-white">
                  {step.icon}
                </div>
                <h4 className="font-display font-bold text-xl mb-3">{step.t}</h4>
                <p className="text-brand-300 text-sm leading-relaxed">{step.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Lead Form Section */}
        <section id="contact" className="py-24 bg-white">
          <div className="container mx-auto px-4 md:px-8">
            <div className="bg-brand-50 rounded-[40px] overflow-hidden grid grid-cols-1 lg:grid-cols-2 shadow-sm border border-brand-100">
               <div className="p-10 md:p-16">
                  <h2 className="font-display text-4xl font-bold text-brand-900 mb-6">Ready to scale? <br/> Let's talk.</h2>
                  <p className="text-brand-600 mb-10 text-lg">Leave your details and business inquiry, our executive will contact you in 1 hour.</p>
                  
                  <div className="space-y-8">
                    <div className="flex gap-6">
                       <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-brand-600">
                          <Phone size={24} />
                       </div>
                       <div>
                          <p className="text-brand-400 text-xs font-bold uppercase tracking-widest mb-1">Call Us Anywhere</p>
                          <p className="font-display font-bold text-lg text-brand-900">+91 87410 09775</p>
                       </div>
                    </div>
                    <div className="flex gap-6">
                       <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-brand-600">
                          <Mail size={24} />
                       </div>
                       <div>
                          <p className="text-brand-400 text-xs font-bold uppercase tracking-widest mb-1">Instant Email</p>
                          <p className="font-display font-bold text-lg text-brand-900">taxca2@gmail.com</p>
                       </div>
                    </div>
                    <div className="flex gap-6">
                       <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-brand-600">
                          <MapPin size={24} />
                       </div>
                       <div>
                          <p className="text-brand-400 text-xs font-bold uppercase tracking-widest mb-1">Headquarters</p>
                          <p className="font-display font-bold text-lg text-brand-900 leading-snug">C-2, Krishna Enclave, B-1, Kailash Nagar,<br/>Jhotwara, Jaipur, Rajasthan 302012</p>
                       </div>
                    </div>
                  </div>
               </div>

               <div className="bg-white p-10 md:p-16 border-l border-brand-100">
                  <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                       <div>
                          <label className="block text-xs font-bold text-brand-600 uppercase mb-2">FULL NAME</label>
                          <input type="text" className="w-full bg-brand-50 border border-brand-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent-gold transition-all" placeholder="John Doe" />
                       </div>
                       <div>
                          <label className="block text-xs font-bold text-brand-600 uppercase mb-2">PHONE NUMBER</label>
                          <input type="tel" className="w-full bg-brand-50 border border-brand-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent-gold transition-all" placeholder="+91 00000 00000" />
                       </div>
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-brand-600 uppercase mb-2">SELECT SERVICE</label>
                        <select className="w-full bg-brand-50 border border-brand-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent-gold transition-all appearance-none">
                            <option>Tax & Compliance</option>
                            <option>Company Registration</option>
                            <option>Licenses & Permits</option>
                            <option>Loan/Funding Assistance</option>
                            <option>Other Services</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-brand-600 uppercase mb-2">YOUR MESSAGE</label>
                        <textarea className="w-full bg-brand-50 border border-brand-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent-gold transition-all h-32" placeholder="Tell us more about your business needs..."></textarea>
                    </div>
                    <button className="w-full py-4 bg-brand-900 text-white rounded-xl font-bold text-lg hover:bg-brand-800 transition-all shadow-xl">
                        Send Inquiry Now
                    </button>
                  </form>
               </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-brand-950 text-brand-200 py-16 border-t border-brand-900">
        <div className="container mx-auto px-4 md:px-8">
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
              <div className="col-span-1 md:col-span-2 lg:col-span-1">
                 <div className="flex items-center gap-2 mb-6">
                    <div className="w-10 h-10 bg-brand-600 rounded-lg flex items-center justify-center text-white font-display font-bold text-2xl shadow-sm">Y</div>
                    <span className="font-display font-bold text-xl tracking-tight text-white">
                        CMA YOGESH SHARMA &<span className="text-accent-gold">ASSOCIATES</span>
                    </span>
                 </div>
                 <p className="text-sm leading-relaxed mb-6">
                    Led by CMA Yogesh Sharma, we provide comprehensive professional services to help you start, manage and grow your 
                    business with expert compliance support. Available Pan India.
                 </p>
                 <div className="flex gap-4">
                    <a 
                       href="https://www.instagram.com/completesolution0_/" 
                       target="_blank" 
                       rel="noopener noreferrer"
                       className="w-10 h-10 bg-brand-900 rounded-lg flex items-center justify-center text-brand-400 hover:text-[#E4405F] hover:bg-white transition-all shadow-lg"
                    >
                       <Instagram size={20} />
                    </a>
                 </div>
              </div>

              <div>
                 <h4 className="font-display font-bold text-white mb-6">Main Services</h4>
                 <ul className="space-y-4 text-sm">
                    <li><a href="#" className="hover:text-accent-gold transition-colors">GST Registration</a></li>
                    <li><a href="#" className="hover:text-accent-gold transition-colors">Company Incorporation</a></li>
                    <li><a href="#" className="hover:text-accent-gold transition-colors">Tax Filing (ITR)</a></li>
                    <li><a href="#" className="hover:text-accent-gold transition-colors">PF/ESI Filing</a></li>
                 </ul>
              </div>

              <div>
                 <h4 className="font-display font-bold text-white mb-6">Licenses</h4>
                 <ul className="space-y-4 text-sm">
                    <li><a href="#" className="hover:text-accent-gold transition-colors">FSSAI Registration</a></li>
                    <li><a href="#" className="hover:text-accent-gold transition-colors">ISO Certification</a></li>
                    <li><a href="#" className="hover:text-accent-gold transition-colors">Import Export Code</a></li>
                    <li><a href="#" className="hover:text-accent-gold transition-colors">Pollution License</a></li>
                 </ul>
              </div>

              <div>
                 <h4 className="font-display font-bold text-white mb-6">Newsletter</h4>
                 <p className="text-sm mb-4 font-light">Get compliance updates & business growth tips.</p>
                 <div className="flex gap-2">
                    <input type="email" placeholder="Email Address" className="bg-brand-900 border border-brand-800 rounded-lg px-3 py-2 text-sm focus:outline-none flex-grow" />
                    <button className="bg-accent-gold text-white p-2 rounded-lg"><ChevronRight size={18}/></button>
                 </div>
              </div>
           </div>

           <div className="pt-8 border-t border-brand-900 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-widest font-bold text-brand-500">
              <div className="flex flex-col gap-2">
                 <p>© 2024 CMA YOGESH SHARMA AND ASSOCIATES. All rights reserved.</p>
                 <p className="normal-case tracking-normal text-brand-600 flex items-center gap-1.5 font-medium">
                   Designed & Developed by <span className="text-accent-gold font-bold">UJJWAL GAHLOT</span> 
                   <span className="opacity-30">|</span> 
                   <a href="tel:9928276809" className="hover:text-white transition-colors flex items-center gap-1">
                     <Phone size={10} /> +91 99282 76809
                   </a>
                 </p>
              </div>
              <div className="flex gap-6">
                 <a href="#">Privacy Policy</a>
                 <a href="#">Terms of Service</a>
              </div>
           </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
