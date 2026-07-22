import { Bookmark, Building, Tags, Layers, Check } from "lucide-react";

export default function Segmentation() {
  const segments = [
    {
      title: "Program Specific",
      icon: Bookmark,
      description: "Tailor the depth of instruction and certification level for your workforce.",
      items: [
        "Professional Certificate Programs",
        "Executive Education Series",
        "Post Graduate Certificate Modules",
        "Foundational Bootcamp Tracks",
      ],
      color: "border-blue-100 bg-blue-50/10 text-blue-600",
    },
    {
      title: "Industry Specific",
      icon: Building,
      description: "Case studies and projects curated around sector-specific constraints.",
      items: [
        "Information Technology & SaaS",
        "Healthcare & Bio-pharma Analytics",
        "Retail, Logistics & Supply Chain",
        "Banking, Finance & Insurtech",
        "Education & EdTech Architectures",
        "Modern Smart Manufacturing",
      ],
      color: "border-indigo-100 bg-indigo-50/10 text-indigo-600",
    },
    {
      title: "Topic Specific",
      icon: Tags,
      description: "Deep dive technical cohorts targeting emerging computing trends.",
      items: [
        "Applied Machine Learning & Gen-AI",
        "Enterprise Architecture & Cloud Systems",
        "User Experience & Digital Product Design",
        "Big Data Analytics & Pipeline Engineering",
        "DevSecOps & Cybersecurity Frameworks",
      ],
      color: "border-cyan-100 bg-cyan-50/10 text-cyan-600",
    },
    {
      title: "Level Specific",
      icon: Layers,
      description: "Paced delivery matching prior expertise and organizational levels.",
      items: [
        "Executive & Senior Leadership (Strategic)",
        "Mid-Career Professionals (Execution & Scale)",
        "Graduate Trainees & Freshers (Foundational skills)",
      ],
      color: "border-purple-100 bg-purple-50/10 text-purple-600",
    },
  ];

  return (
    <section id="segmentation" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <h2 className="text-xs font-bold text-brand-blue uppercase tracking-widest">
            Tailored Course Segmentation
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Address Every Professional Focus
          </p>
          <div className="w-12 h-1 bg-brand-blue mx-auto rounded-full" />
          <p className="text-slate-500 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            We structure our learning pathways across four core segmentation pillars to ensure the absolute relevance of content to every participant tier.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {segments.map((segment, index) => {
            const Icon = segment.icon;
            return (
              <div
                key={index}
                className="group relative bg-white border border-slate-100 rounded-3xl p-8 hover:shadow-xl hover:border-slate-200/80 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center space-x-3 mb-6">
                    <div className={`p-2.5 rounded-xl border ${segment.color.split(' ')[0]} ${segment.color.split(' ')[1]} ${segment.color.split(' ')[2]}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-800 tracking-tight">
                      {segment.title}
                    </h3>
                  </div>

                  <p className="text-sm text-slate-500 mb-6 leading-relaxed">
                    {segment.description}
                  </p>

                  <ul className="space-y-3.5">
                    {segment.items.map((item, idx) => (
                      <li key={idx} className="flex items-start text-sm text-slate-600">
                        <span className="mr-2.5 mt-0.5 p-0.5 rounded-full bg-blue-50 text-brand-blue border border-blue-100 flex-shrink-0">
                          <Check className="w-3 h-3" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-blue-500 to-indigo-500 rounded-l-full scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-center" />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
