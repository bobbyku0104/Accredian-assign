import { Target, Terminal, Compass, BarChart3, Clock, Milestone } from "lucide-react";

export default function Edge() {
  const features = [
    {
      title: "Tailored Curriculum",
      description: "We co-create the curriculum directly with your leadership team to address the exact skill gaps in your product and engineering teams.",
      icon: Target,
      color: "text-blue-600 bg-blue-50 border-blue-100",
    },
    {
      title: "Interactive Live Labs",
      description: "Learners run sandbox environments directly in their browser. Coding projects, cloud configurations, and testing environments run in real-time.",
      icon: Terminal,
      color: "text-indigo-600 bg-indigo-50 border-indigo-100",
    },
    {
      title: "Industry Mentorship",
      description: "Get 1:1 project reviews and consultation sessions led by verified senior developers and product managers working at top tech firms.",
      icon: Compass,
      color: "text-violet-600 bg-violet-50 border-violet-100",
    },
    {
      title: "Enterprise Analytics Dashboard",
      description: "HR leaders and managers track learning hours, project completion speeds, concept mastery scores, and overall team upskilling velocity.",
      icon: BarChart3,
      color: "text-cyan-600 bg-cyan-50 border-cyan-100",
    },
    {
      title: "Flexible Program Delivery",
      description: "Blended learning approach combining asynchronous self-paced lectures with interactive weekly live workshops fitting busy schedules.",
      icon: Clock,
      color: "text-emerald-600 bg-emerald-50 border-emerald-100",
    },
    {
      title: "Verified Certifications",
      description: "Graduates receive secure digital certifications shareable on professional networks, verifying hands-on project excellence.",
      icon: Milestone,
      color: "text-rose-600 bg-rose-50 border-rose-100",
    },
  ];

  return (
    <section id="accredianEdge" className="py-24 bg-white relative overflow-hidden">
      {/* Background radial accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-blue-50/50 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <h2 className="text-xs font-bold text-brand-blue uppercase tracking-widest">
            The Accredian Edge
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Key Aspects of Our Strategic Training
          </p>
          <div className="w-12 h-1 bg-brand-blue mx-auto rounded-full" />
          <p className="text-slate-500 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            Our strategic upskilling programs are built on interactive learning methodologies designed to align employee capabilities with corporate innovation targets.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group relative bg-white hover:bg-slate-50/50 rounded-3xl p-8 border border-slate-100/80 hover:border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                {/* Icon Box */}
                <div className={`inline-flex p-3 rounded-2xl border ${feature.color} mb-6 transition-all duration-300 group-hover:scale-110`}>
                  <Icon className="w-6.5 h-6.5" />
                </div>

                <h3 className="text-lg font-bold text-slate-800 mb-3 group-hover:text-brand-blue transition-colors">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {feature.description}
                </p>

                {/* Subtle side glow hover effect */}
                <div className="absolute top-0 bottom-0 left-0 w-1 bg-brand-blue rounded-l-full scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-center" />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
