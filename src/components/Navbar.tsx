"use client";

import { useState, useEffect } from "react";
import { Menu, X, ChevronRight } from "lucide-react";

interface NavbarProps {
  onEnquireClick: () => void;
}

export default function Navbar({ onEnquireClick }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Stats", href: "#stats" },
    { name: "Clients", href: "#clients" },
    { name: "Edge", href: "#accredianEdge" },
    { name: "CAT", href: "#cat" },
    { name: "How It Works", href: "#howItWorks" },
    { name: "FAQs", href: "#faqs" },
    { name: "Testimonials", href: "#testimonials" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Section intersection observer logic
      const sections = navLinks.map((link) => {
        const el = document.querySelector(link.href);
        return { id: link.href.substring(1), el };
      });

      const current = sections.find((sec) => {
        if (!sec.el) return false;
        const rect = sec.el.getBoundingClientRect();
        return rect.top <= 120 && rect.bottom >= 120;
      });

      if (current) {
        setActiveSection(current.id);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const offset = 80; // height of sticky header
      const bodyRect = document.body.getBoundingClientRect().top;
      const targetRect = target.getBoundingClientRect().top;
      const targetPosition = targetRect - bodyRect;
      const offsetPosition = targetPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      setActiveSection(href.substring(1));
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-white/90 backdrop-blur-md shadow-sm border-b border-slate-100/80 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "#home")}
            className="flex items-center space-x-2 group"
          >
            <span className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-brand-blue to-blue-600 bg-clip-text text-transparent">
              Accredian
            </span>
            <span className="text-[10px] font-semibold text-slate-400 border border-slate-200 px-1.5 py-0.5 rounded uppercase tracking-wider group-hover:border-brand-blue group-hover:text-brand-blue transition-colors">
              Enterprise
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 ${
                  activeSection === link.href.substring(1)
                    ? "text-brand-blue bg-blue-50/60"
                    : "text-slate-600 hover:text-brand-blue hover:bg-slate-50"
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* CTA & Mobile Menu Button */}
          <div className="flex items-center space-x-4">
            <button
              onClick={onEnquireClick}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-brand-blue hover:bg-brand-blue-hover shadow-md hover:shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 active:scale-95 transition-all duration-200 cursor-pointer"
            >
              Enquire Now
              <ChevronRight className="ml-1 w-4 h-4" />
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:text-brand-blue hover:bg-slate-50 transition-colors focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`lg:hidden fixed inset-x-0 top-[72px] z-50 bg-white border-b border-slate-100 shadow-xl transition-all duration-300 origin-top ${
          isOpen ? "opacity-100 translate-y-0 scale-y-100" : "opacity-0 -translate-y-4 scale-y-0 pointer-events-none"
        }`}
      >
        <div className="px-4 py-6 space-y-3 max-h-[80vh] overflow-y-auto">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`block px-4 py-3 rounded-xl text-base font-medium transition-all ${
                activeSection === link.href.substring(1)
                  ? "text-brand-blue bg-blue-50/80 font-semibold"
                  : "text-slate-600 hover:text-brand-blue hover:bg-slate-50"
              }`}
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 border-t border-slate-100">
            <button
              onClick={() => {
                setIsOpen(false);
                onEnquireClick();
              }}
              className="w-full flex items-center justify-center px-5 py-3 rounded-xl text-base font-semibold text-white bg-brand-blue hover:bg-brand-blue-hover shadow-md transition-all cursor-pointer"
            >
              Enquire Now
              <ChevronRight className="ml-1 w-4.5 h-4.5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
