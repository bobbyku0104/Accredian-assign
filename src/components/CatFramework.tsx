import { Library, Hammer, Award, ShieldCheck } from "lucide-react";

export default function CatFramework() {
  const frameworkSteps = [
    {
      letter: "C",
      title: "Core Foundations",
      subtitle: "Acquire Deep Knowledge",
      description: "Establish strong theoretical baselines. Focuses on syntax, software architecture standards, modern cloud principles, and standard mathematical frameworks.",
      icon: Library,
      color: "from-blue-600 to-blue-400",
      accent: "text-blue-500 bg-blue-50",
    },
    {
      letter: "A",
      title: "Applied Practice",
      subtitle: "Build in Sandbox Labs",
      description: "Put code to work. Teams build functional products, configure real pipelines, write automated test suites, and deploy containers in sandboxed environments.",
      icon: Hammer,
      color: "from-indigo-600 to-indigo-400",
      accent: "text-indigo-500 bg-indigo-50",
    },
    {
      letter: "T",
      title: "Transformative Leadership",
      subtitle: "Execute at Scale",
      description: "Drive architectural initiatives. Graduating teams learn how to design scaling roadmaps, review systems security, and mentor junior colleagues successfully.",
      icon: Award,
      color: "from-violet-600 to-violet-400",
      accent: "text-violet-500 bg-violet-50",
    },
  ];

  return (
    <section id="cat" className="py-24 bg-white relative overflow-hidden">
      {/* Visual background lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f8fafc_1px,transparent_1px),linear-gradient(to_bottom,#f8fafc_1px,transparent_1px)] [background-size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-24 space-y-4">
          <h2 className="text-xs font-bold text-brand-blue uppercase tracking-widest flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-4.5 h-4.5" />
            <span>The CAT Framework</span>
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Our Proven Approach to Learning Excellence
          </p>
          <div className="w-12 h-1 bg-brand-blue mx-auto rounded-full" />
          <p className="text-slate-500 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            The CAT framework is a structured pedagogical model that systematically bridges the gap between raw theory and mature engineering deployment.
          </p>
        </div>

        {/* 3 Step Visual Board */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative">
          
          {/* Connecting line for desktop */}
          <div className="hidden lg:block absolute top-[110px] left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-blue-200 via-indigo-200 to-violet-200 -z-10" />

          {frameworkSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className="group relative bg-white border border-slate-100/80 rounded-3xl p-8 hover:shadow-xl hover:border-slate-200 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Huge Watermark Letter */}
                  <span className="absolute top-4 right-8 text-8xl font-black text-slate-50 select-none group-hover:text-slate-100/80 transition-colors duration-300">
                    {step.letter}
                  </span>

                  {/* Icon Node */}
                  <div className={`relative inline-flex p-4 rounded-full bg-gradient-to-tr ${step.color} text-white mb-8 shadow-lg shadow-blue-500/10 transition-transform duration-300 group-hover:scale-115`}>
                    <Icon className="w-6.5 h-6.5" />
                    {/* Step badge */}
                    <span className="absolute -top-1 -right-1 w-5.5 h-5.5 rounded-full bg-white text-slate-900 border border-slate-100 flex items-center justify-center text-xs font-bold shadow-sm">
                      {index + 1}
                    </span>
                  </div>

                  <div className="space-y-3 relative z-10">
                    <span className="block text-xs font-bold text-brand-blue uppercase tracking-wider">
                      {step.subtitle}
                    </span>
                    <h3 className="text-xl font-extrabold text-slate-800 tracking-tight">
                      {step.title}
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed pt-2">
                      {step.description}
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-50 flex items-center text-xs font-bold text-slate-400 group-hover:text-brand-blue transition-all">
                  <span>Explore Modules</span>
                  <span className="ml-1.5 transform group-hover:translate-x-1.5 transition-transform duration-300">→</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
