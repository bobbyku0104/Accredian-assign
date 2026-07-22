import { BarChart2, CalendarRange, Laptop } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      step: "01",
      title: "Skill Gap Analysis",
      description: "We conduct interactive developer surveys and structural reviews to assess current team capabilities and target engineering skill gaps.",
      icon: BarChart2,
      color: "from-blue-500 to-indigo-500",
    },
    {
      step: "02",
      title: "Customized Training Plan",
      description: "Our advisors create a tailored curriculum roadmap mapping modules, projects, and live coaching sessions directly to your release targets.",
      icon: CalendarRange,
      color: "from-indigo-500 to-violet-500",
    },
    {
      step: "03",
      title: "Flexible Program Delivery",
      description: "Cohorts attend weekly live lab sessions and complete industry projects, supported by 1:1 expert code reviews and dashboard analytics.",
      icon: Laptop,
      color: "from-violet-500 to-purple-500",
    },
  ];

  return (
    <section id="howItWorks" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <h2 className="text-xs font-bold text-brand-blue uppercase tracking-widest">
            Execution Strategy
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            How We Deliver Results That Matter
          </p>
          <div className="w-12 h-1 bg-brand-blue mx-auto rounded-full" />
          <p className="text-slate-500 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            Our structured three-step onboarding and execution framework ensures high learner engagement and immediate returns on your training investment.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative">
          {steps.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="group relative bg-white border border-slate-100/80 rounded-3xl p-8 hover:shadow-xl hover:border-slate-200 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    {/* Icon Box */}
                    <div className={`p-3 rounded-2xl bg-gradient-to-tr ${item.color} text-white transition-transform duration-300 group-hover:scale-110 shadow-md`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    {/* Big Step Number */}
                    <span className="text-5xl font-black text-slate-100 tracking-tight select-none group-hover:text-blue-50 transition-colors duration-300">
                      {item.step}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-lg font-bold text-slate-800 group-hover:text-brand-blue transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed pt-1.5">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Arrow indicator between cards on desktop */}
                {index < 2 && (
                  <div className="hidden lg:block absolute top-[45px] -right-[24px] z-10 text-slate-300 font-black text-xl translate-x-1/2">
                    →
                  </div>
                )}

                <div className="absolute bottom-0 left-8 right-8 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-t-full scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center" />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
