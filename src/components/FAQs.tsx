"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle, ArrowRight } from "lucide-react";

interface FAQsProps {
  onEnquireClick: () => void;
}

export default function FAQs({ onEnquireClick }: FAQsProps) {
  const [activeTab, setActiveTab] = useState("course");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const tabs = [
    { id: "course", label: "About the Course" },
    { id: "delivery", label: "About the Delivery" },
    { id: "misc", label: "Miscellaneous" },
  ];

  const faqsData: Record<string, { q: string; a: string }[]> = {
    course: [
      {
        q: "What types of corporate training programs does Accredian offer?",
        a: "Accredian offers a comprehensive suite of customized corporate training programs spanning Product Management, Generative AI Mastery, Leadership Elevation, Tech & Data Insights, Operations Excellence, Digital Enterprise, and Fintech Innovation.",
      },
      {
        q: "What domain specializations are available?",
        a: "Our specializations cover cutting-edge technologies and frameworks including LLMs, prompt engineering, agile transformation, big data pipelines, microservices cloud architectures, cybersecurity compliance, and blockchain technologies.",
      },
      {
        q: "Can the curriculum be customized for our specific technology stack?",
        a: "Absolutely. We conduct a thorough Skill Gap Analysis prior to onboarding and co-develop course content with your tech leads to align with your proprietary workflows, frameworks, and deployment guidelines.",
      },
    ],
    delivery: [
      {
        q: "How are the training programs delivered?",
        a: "We use a high-engagement blended learning model. This includes asynchronous foundational lectures, weekly live interactive webinars, sandbox browser-based coding labs, and 1:1 project review checkpoints.",
      },
      {
        q: "Can the schedules be customized for global teams?",
        a: "Yes, we run concurrent cohorts in different time zones (EST, GMT, IST) to ensure your distributed teams can collaborate and attend live sessions without disrupting daily business hours.",
      },
      {
        q: "What is the duration of a typical corporate cohort?",
        a: "Depending on program scope, programs range from 4-week deep-dive intensives to comprehensive 12-week core transformations. We structure the duration based on your training timeline.",
      },
    ],
    misc: [
      {
        q: "Do graduates receive digital certifications?",
        a: "Yes. All successful graduates receive secure, cryptographically verifiable digital credentials shareable on LinkedIn, verifying their practical engineering or management competencies.",
      },
      {
        q: "How is employee progress and engagement tracked?",
        a: "HR leads and engineering managers get dedicated access to our Enterprise Analytics Dashboard. You can monitor course progress, concept test scores, coding speed metrics, and upskilling velocity in real-time.",
      },
      {
        q: "Is there support provided post-training?",
        a: "Yes, we offer 30 days of post-training slack/email support where developers can consult our mentors regarding real-world execution challenges in their projects.",
      },
    ],
  };

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faqs" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-bold text-brand-blue uppercase tracking-widest flex items-center justify-center gap-1.5">
            <HelpCircle className="w-4.5 h-4.5" />
            <span>Support Center</span>
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Frequently Asked Questions
          </p>
          <div className="w-12 h-1 bg-brand-blue mx-auto rounded-full" />
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center justify-center border-b border-slate-200/80 mb-10 overflow-x-auto pb-px">
          <div className="flex space-x-6 sm:space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setOpenIndex(0); // auto open first FAQ of active tab
                }}
                className={`pb-4 text-sm font-semibold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === tab.id
                    ? "border-brand-blue text-brand-blue"
                    : "border-transparent text-slate-500 hover:text-slate-800"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Accordions */}
        <div className="space-y-4 bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm">
          {faqsData[activeTab].map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`border-b border-slate-100 last:border-0 pb-4 last:pb-0 pt-4 first:pt-0 transition-all ${
                  isOpen ? "space-y-3" : ""
                }`}
              >
                <button
                  onClick={() => handleToggle(index)}
                  className="w-full flex items-center justify-between text-left focus:outline-none group cursor-pointer"
                >
                  <span className="text-base font-bold text-slate-800 group-hover:text-brand-blue transition-colors pr-4">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 group-hover:text-brand-blue transition-transform duration-300 flex-shrink-0 ${
                      isOpen ? "transform rotate-180 text-brand-blue" : ""
                    }`}
                  />
                </button>
                
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? "max-h-[300px] opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="text-sm text-slate-500 leading-relaxed bg-slate-50/50 p-4 rounded-2xl border border-slate-100/50">
                    {faq.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom advisor call to action */}
        <div className="mt-12 text-center p-6 border border-dashed border-slate-200 rounded-3xl bg-white/50">
          <p className="text-sm text-slate-500 font-medium">
            Still have questions regarding program structure or onboarding?
          </p>
          <button
            onClick={onEnquireClick}
            className="mt-3 inline-flex items-center text-sm font-bold text-brand-blue hover:text-brand-blue-hover group cursor-pointer"
          >
            Connect with our advisor
            <ArrowRight className="ml-1.5 w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
}
