import { Users, Presentation, graduationCap, Milestone, TrendingUp, ShieldCheck } from "lucide-react";

export default function Stats() {
  const stats = [
    {
      value: "10K+",
      label: "Professionals Trained",
      description: "Equipped with advanced market skills for exceptional career success.",
      icon: Users,
      color: "from-blue-500 to-indigo-500",
    },
    {
      value: "200+",
      label: "Sessions Delivered",
      description: "Tailored educational events focused on unmatched learning excellence.",
      icon: Presentation,
      color: "from-indigo-500 to-violet-500",
    },
    {
      value: "5K+",
      label: "Active Learners",
      description: "Currently engaged in dynamic, industry-validated professional courses.",
      icon: TrendingUp,
      color: "from-blue-600 to-cyan-500",
    },
  ];

  return (
    <section id="stats" className="py-20 bg-white relative overflow-hidden">
      {/* Decorative dots grid pattern */}
      <div className="absolute top-1/2 left-0 w-24 h-48 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] -translate-y-1/2 -z-10 opacity-70" />
      <div className="absolute top-1/2 right-0 w-24 h-48 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] -translate-y-1/2 -z-10 opacity-70" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-bold text-brand-blue uppercase tracking-widest">
            Our Track Record
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            The Numbers Behind Our Success
          </p>
          <div className="w-12 h-1 bg-brand-blue mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="relative group bg-slate-50 hover:bg-white rounded-3xl p-8 border border-slate-100 hover:border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                {/* Icon Box */}
                <div className={`inline-flex p-3 rounded-2xl bg-gradient-to-tr ${stat.color} text-white mb-6 shadow-md shadow-blue-500/10`}>
                  <Icon className="w-6 h-6" />
                </div>

                <div className="space-y-3">
                  <span className="block text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
                    {stat.value}
                  </span>
                  <h3 className="text-lg font-bold text-slate-800">
                    {stat.label}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    {stat.description}
                  </p>
                </div>

                {/* Bottom line decor hover animation */}
                <div className="absolute bottom-0 left-8 right-8 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-t-full scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
