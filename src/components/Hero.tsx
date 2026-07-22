import Image from "next/image";
import { ArrowRight, CheckCircle2, Award, Sparkles, BookOpen } from "lucide-react";

interface HeroProps {
  onEnquireClick: () => void;
}

export default function Hero({ onEnquireClick }: HeroProps) {
  const highlights = [
    { text: "Tailored Solutions", desc: "Customized corporate curricula designed around your specific team challenges and goals.", icon: Sparkles },
    { text: "Industry Insights", desc: "Curricula updated weekly with real-world case studies and market trend analysis.", icon: Award },
    { text: "Expert Guidance", desc: "Learn directly from senior industry leaders and practitioners with decades of experience.", icon: BookOpen },
  ];

  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-slate-50/50">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-blue-100/30 blur-3xl -z-10 translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-indigo-100/40 blur-3xl -z-10 -translate-x-1/3 translate-y-1/3" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & CTA */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-brand-blue text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Next-Gen Enterprise Learning</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
                Next-Gen <span className="bg-gradient-to-r from-brand-blue to-blue-600 bg-clip-text text-transparent">Expertise</span> <br />
                for Your <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Enterprise</span>
              </h1>
              <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
                Cultivate high-performance teams through expert learning and hands-on strategic training.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={onEnquireClick}
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full text-base font-semibold text-white bg-brand-blue hover:bg-brand-blue-hover shadow-lg hover:shadow-xl shadow-blue-500/25 active:scale-95 transition-all duration-200 cursor-pointer"
              >
                Enquire Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </button>
              <a
                href="#accredianEdge"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full text-base font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200/80 shadow-sm transition-all"
              >
                Explore Methodology
              </a>
            </div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-slate-100">
              {highlights.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={index} className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-2 group">
                    <div className="p-2 rounded-xl bg-blue-50 border border-blue-100 text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition-colors duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-slate-800 text-sm">{item.text}</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Illustration */}
          <div className="lg:col-span-5 relative w-full max-w-lg lg:max-w-none mx-auto">
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-blue/10 to-indigo-500/10 rounded-3xl blur-2xl -z-10 transform scale-95" />
            <div className="bg-white border border-slate-100 rounded-3xl p-4 shadow-xl hover:shadow-2xl transition-all duration-300">
              <Image
                src="/hero-illustration.png"
                alt="Accredian Enterprise Learning Illustration"
                width={500}
                height={500}
                className="w-full h-auto rounded-2xl object-cover"
                priority
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
