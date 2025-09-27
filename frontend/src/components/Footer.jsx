import React from 'react';
import { Mail, Phone, MapPin, Globe, Linkedin, Twitter, Facebook, ArrowUp } from 'lucide-react';
import { mockData } from '../mock';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-2xl">T</span>
              </div>
              <div>
                <div className="font-bold text-2xl text-white">Taarini Infotech LLP</div>
                <div className="text-slate-400">AI Data Services Excellence</div>
              </div>
            </div>
            <p className="text-slate-300 mb-6 leading-relaxed max-w-md">
              Empowering AI with precision data services since 2017. We provide comprehensive 
              AI-related data solutions across 70+ languages with 150+ trained professionals.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-slate-300">
                <MapPin className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <span className="text-sm">Dewas, Madhya Pradesh, India</span>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <Mail className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <span className="text-sm">{mockData.contact.email}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <Phone className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <span className="text-sm">{mockData.contact.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <Globe className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <span className="text-sm">{mockData.contact.website}</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-bold mb-6">Our Services</h3>
            <ul className="space-y-3">
              {[
                'AI Dataset Generation',
                'Data Annotation',
                'Translation Services',
                'Voice & Audio Services',
                'IT Solutions',
                'Quality Assurance'
              ].map((service, index) => (
                <li key={index}>
                  <a href="#services" className="text-slate-300 hover:text-emerald-400 transition-colors text-sm">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6">Company</h3>
            <ul className="space-y-3">
              {[
                { label: 'About Us', href: '#about' },
                { label: 'Our Team', href: '#about' },
                { label: 'Languages', href: '#languages' },
                { label: 'Contact', href: '#contact' },
                { label: 'Privacy Policy', href: '#' },
                { label: 'Terms of Service', href: '#' }
              ].map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href} 
                    className="text-slate-300 hover:text-emerald-400 transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Language Stats */}
        <div className="mt-16 pt-8 border-t border-slate-700">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {mockData.stats.map((stat, index) => (
              <div key={index}>
                <div className="text-3xl font-bold text-emerald-400 mb-2">{stat.value}</div>
                <div className="text-slate-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-slate-700">
        <div className="container mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-slate-400 text-sm">
              © 2024 Taarini Infotech LLP. All rights reserved. | Registered under ROC Gwalior
            </div>
            
            {/* Social Links */}
            <div className="flex items-center gap-4">
              <span className="text-slate-400 text-sm mr-2">Follow us:</span>
              {[
                { icon: Linkedin, href: '#' },
                { icon: Twitter, href: '#' },
                { icon: Facebook, href: '#' }
              ].map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    className="w-9 h-9 bg-slate-700 hover:bg-emerald-600 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
                  >
                    <IconComponent className="w-4 h-4 text-white" />
                  </a>
                );
              })}
              
              {/* Back to Top */}
              <button
                onClick={scrollToTop}
                className="ml-4 w-9 h-9 bg-emerald-600 hover:bg-emerald-700 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="Back to top"
              >
                <ArrowUp className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;