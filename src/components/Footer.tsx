import { Mail, MapPin, Facebook, Linkedin, Twitter, Instagram, Youtube, ArrowUpRight } from "lucide-react";

interface FooterProps {
  onEnquireClick: () => void;
}

export default function Footer({ onEnquireClick }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: "LinkedIn", href: "https://linkedin.com", icon: Linkedin },
    { name: "Twitter", href: "https://twitter.com", icon: Twitter },
    { name: "Facebook", href: "https://facebook.com", icon: Facebook },
    { name: "Instagram", href: "https://instagram.com", icon: Instagram },
    { name: "YouTube", href: "https://youtube.com", icon: Youtube },
  ];

  const quickLinks = [
    { name: "About Us", href: "#" },
    { name: "Resource Blog", href: "#" },
    { name: "Why Accredian", href: "#" },
    { name: "Enterprise Programs", href: "#accredianEdge" },
    { name: "CAT Framework", href: "#cat" },
  ];

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-900">
      {/* Upper Advisor Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-b border-slate-900">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-gradient-to-r from-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-8 sm:p-10">
          <div className="space-y-2 text-center md:text-left">
            <h4 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Speak with our Enterprise Advisor
            </h4>
            <p className="text-sm text-slate-400 max-w-md">
              Get customized corporate curriculum and execution roadmaps designed specifically for your organization's goals.
            </p>
          </div>
          <button
            onClick={onEnquireClick}
            className="inline-flex items-center justify-center px-6 py-3.5 rounded-full text-base font-semibold text-slate-950 bg-white hover:bg-slate-100 shadow-md active:scale-95 transition-all duration-200 cursor-pointer"
          >
            Enquire Now
            <ArrowUpRight className="ml-1 w-4.5 h-4.5" />
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <span className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
                Accredian
              </span>
              <span className="text-[10px] font-semibold text-slate-500 border border-slate-800 px-1.5 py-0.5 rounded uppercase tracking-wider">
                Enterprise
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Empowering global organizations with highly tailored digital training and expert learning solutions to foster innovation and leadership elevation.
            </p>
            {/* Social icons */}
            <div className="flex items-center space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-full bg-slate-900 border border-slate-800 hover:bg-brand-blue hover:text-white hover:border-brand-blue transition-all duration-200"
                    aria-label={social.name}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h5 className="text-sm font-semibold text-white uppercase tracking-wider">
              Quick Links
            </h5>
            <ul className="space-y-3.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-white transition-colors flex items-center group"
                  >
                    <span className="w-0 group-hover:w-2 opacity-0 group-hover:opacity-100 mr-0 group-hover:mr-1.5 transition-all duration-200 text-brand-blue">
                      ›
                    </span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-6 lg:col-span-2">
            <h5 className="text-sm font-semibold text-white uppercase tracking-wider">
              Contact Us
            </h5>
            <div className="space-y-4">
              <div className="flex items-start space-x-3 group">
                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition-colors duration-300">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Email Inquiry</p>
                  <a
                    href="mailto:enterprise@accredian.com"
                    className="text-sm text-slate-300 hover:text-white transition-colors"
                  >
                    enterprise@accredian.com
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-3 group">
                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition-colors duration-300">
                  <MapPin className="w-4.5 h-4.5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Our Location</p>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    4th Floor, 250, Phase IV, Udyog Vihar,<br />
                    Sector 18, Gurugram, Haryana, India.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-slate-950 border-t border-slate-900 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500 text-center sm:text-left">
            &copy; {currentYear} Accredian. All rights reserved.
          </p>
          <div className="flex space-x-6 text-xs text-slate-500">
            <a href="#" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
