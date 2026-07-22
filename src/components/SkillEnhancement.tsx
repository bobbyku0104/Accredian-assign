import { Code2, UserCircle, Rocket, ShieldAlert } from "lucide-react";

export default function SkillEnhancement() {
  const profiles = [
    {
      title: "Tech Professionals",
      description: "Software developers, engineers, and data analysts looking to build deep expertise in Gen-AI, DevSecOps, and advanced predictive frameworks.",
      icon: Code2,
      color: "border-blue-100 bg-blue-50/20 text-brand-blue",
      list: [
        "Master cutting-edge AI architectures",
        "Adopt advanced system design patterns",
        "Lead high-impact tech implementations",
      ],
    },
    {
      title: "Non-Tech Professionals",
      description: "Business analysts, operations managers, and marketers aiming to build data literacy, understand AI workflows, and collaborate on tech projects.",
      icon: UserCircle,
      color: "border-indigo-100 bg-indigo-50/20 text-indigo-600",
      list: [
        "Build rigorous data literacy",
        "Learn functional prompt engineering",
        "Bridge the tech-business gap fluently",
      ],
    },
    {
      title: "Emerging Professionals",
      description: "Freshers and junior team members aiming to fast-track their onboarding and master essential technical stacks demanded by the industry.",
      icon: Rocket,
      color: "border-cyan-100 bg-cyan-50/20 text-cyan-600",
      list: [
        "Accelerate core skill onboarding",
        "Build high-quality practical portfolios",
        "Learn standard engineering workflows",
      ],
    },
    {
      title: "Senior Professionals & Leaders",
      description: "Directors, architects, and product VPs focusing on strategic roadmap planning, scaling tech teams, and driving digital transformation projects.",
      icon: ShieldAlert,
      color: "border-purple-100 bg-purple-50/20 text-purple-600",
      list: [
        "Strengthen strategic tech alignment",
        "Enable organizational transformation",
        "Foster a culture of tech innovation",
      ],
    },
  ];

  return (
    <section id="skillEnhancement" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <h2 className="text-xs font-bold text-brand-blue uppercase tracking-widest">
            Strategic Skill Enhancement
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Who Should Join?
          </p>
          <div className="w-12 h-1 bg-brand-blue mx-auto rounded-full" />
          <p className="text-slate-500 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            Our corporate training programs are modularly architected to add direct value across all team hierarchies, from entry-level recruits to C-suite directors.
          </p>
        </div>

        {/* Profiles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {profiles.map((profile, index) => {
            const Icon = profile.icon;
            return (
              <div
                key={index}
                className="group relative bg-white border border-slate-100/80 rounded-3xl p-8 hover:shadow-xl hover:border-slate-200 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-6">
                  {/* Title and Icon */}
                  <div className="flex items-center space-x-3.5">
                    <div className={`p-3 rounded-2xl border ${profile.color.split(' ')[0]} ${profile.color.split(' ')[1]} ${profile.color.split(' ')[2]}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-800 tracking-tight">
                      {profile.title}
                    </h3>
                  </div>

                  <p className="text-sm text-slate-500 leading-relaxed">
                    {profile.description}
                  </p>

                  <div className="space-y-3.5 pt-4 border-t border-slate-50">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Key Benefits:</p>
                    <ul className="space-y-2.5">
                      {profile.list.map((item, idx) => (
                        <li key={idx} className="flex items-center text-sm text-slate-600">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-blue mr-2.5 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="absolute top-0 bottom-0 left-0 w-1 bg-brand-blue rounded-l-full scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-center" />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
