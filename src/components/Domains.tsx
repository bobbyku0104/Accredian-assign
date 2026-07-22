import { Lightbulb, Cpu, UserCheck, Database, Sliders, Globe, Landmark } from "lucide-react";

export default function Domains() {
  const domains = [
    {
      title: "Product & Innovation Hub",
      description: "Equip teams to build world-class products. Curricula covers modern product management, design thinking, and rapid prototyping frameworks.",
      icon: Lightbulb,
      bg: "bg-blue-50/50 hover:bg-blue-50 border-blue-100/50 hover:border-blue-200 text-blue-600",
    },
    {
      title: "Gen-AI Mastery",
      description: "Harness LLMs and neural architectures. Focuses on prompt engineering, AI agent workflows, and vector databases to drive core product automation.",
      icon: Cpu,
      bg: "bg-purple-50/50 hover:bg-purple-50 border-purple-100/50 hover:border-purple-200 text-purple-600",
    },
    {
      title: "Leadership Elevation",
      description: "Scale your executive capabilities. Tailored modules covering strategic foresight, change management, and executive communication.",
      icon: UserCheck,
      bg: "bg-indigo-50/50 hover:bg-indigo-50 border-indigo-100/50 hover:border-indigo-200 text-indigo-600",
    },
    {
      title: "Tech & Data Insights",
      description: "Transform big data into strategy. Practical engineering courses on data architecture, analytics pipelines, and advanced predictive modelling.",
      icon: Database,
      bg: "bg-cyan-50/50 hover:bg-cyan-50 border-cyan-100/50 hover:border-cyan-200 text-cyan-600",
    },
    {
      title: "Operations Excellence",
      description: "Optimize organizational efficiency. Agile transformation, supply chain analytics, and business process automation strategies.",
      icon: Sliders,
      bg: "bg-emerald-50/50 hover:bg-emerald-50 border-emerald-100/50 hover:border-emerald-200 text-emerald-600",
    },
    {
      title: "Digital Enterprise",
      description: "Accelerate legacy system migrations. Strategies on enterprise cloud adoption, DevSecOps pipelines, and microservices architecture.",
      icon: Globe,
      bg: "bg-rose-50/50 hover:bg-rose-50 border-rose-100/50 hover:border-rose-200 text-rose-600",
    },
    {
      title: "Fintech Innovation Lab",
      description: "Navigate modern financial technology landscapes. Decentralized ledger systems, open banking architectures, and algorithmic risk profiling.",
      icon: Landmark,
      bg: "bg-amber-50/50 hover:bg-amber-50 border-amber-100/50 hover:border-amber-200 text-amber-600",
    },
  ];

  return (
    <section id="domains" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <h2 className="text-xs font-bold text-brand-blue uppercase tracking-widest">
            Our Domain Expertise
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Specialized Programs Designed to Fuel Innovation
          </p>
          <div className="w-12 h-1 bg-brand-blue mx-auto rounded-full" />
          <p className="text-slate-500 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            Our enterprise training spans multiple specialized technological and managerial divisions, ensuring comprehensive alignment with target capability maps.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {domains.map((domain, index) => {
            const Icon = domain.icon;
            return (
              <div
                key={index}
                className={`group flex flex-col justify-between p-8 rounded-3xl border shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 bg-white ${domain.bg.split(' ')[0]} ${domain.bg.split(' ')[2]}`}
              >
                <div>
                  {/* Icon */}
                  <div className={`inline-flex p-3 rounded-2xl border ${domain.bg.split(' ')[4]} ${domain.bg.split(' ')[0]} mb-6 transition-transform duration-300 group-hover:scale-110`}>
                    <Icon className="w-6.5 h-6.5" />
                  </div>

                  <h3 className="text-lg font-bold text-slate-800 mb-3 group-hover:text-brand-blue transition-colors">
                    {domain.title}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    {domain.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center text-xs font-bold text-slate-400 group-hover:text-brand-blue transition-colors tracking-wider uppercase">
                  <span>Learn More</span>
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
