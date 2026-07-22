"use client";

import { useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const testimonials = [
    {
      quote: "We would like to thank Accredian for the wonderful support and the beautiful journey. The team turned our vision into reality with unparalleled dedication, service, and expertise throughout the entire upskilling process.",
      author: "Sneha Sharma",
      role: "VP of Learning & Development",
      company: "TechNexus Technologies",
      rating: 5,
    },
    {
      quote: "Accredian's commitment to excellence is unmatched. They consistently go the extra mile to ensure our team upskilling targets are met and exceeded, providing reliable support and top-tier workshop curriculum every step of the way.",
      author: "Rajesh K. Mehta",
      role: "Head of Engineering Quality",
      company: "FinVerse Globals",
      rating: 5,
    },
    {
      quote: "Choosing Accredian for the learning & development of our employees was a highly beneficial decision. The business value derived from their practical coding labs is immense, and their expert mentors are always available to help.",
      author: "Arjun Viswanathan",
      role: "Chief Human Resources Officer",
      company: "Apex Healthcare Corp",
      rating: 5,
    },
  ];

  const handleNext = () => {
    setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setCurrent((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  return (
    <section id="testimonials" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative side shape */}
      <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-blue-50/60 blur-3xl -z-10" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-bold text-brand-blue uppercase tracking-widest">
            Partner Feedback
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            What Our Clients Are Saying
          </p>
          <div className="w-12 h-1 bg-brand-blue mx-auto rounded-full" />
        </div>

        {/* Carousel Frame */}
        <div className="relative bg-slate-50 border border-slate-100 rounded-3xl p-8 sm:p-14 shadow-sm">
          {/* Large Quote Icon */}
          <div className="absolute top-8 left-8 text-slate-200">
            <Quote className="w-12 h-12 rotate-180 fill-current opacity-30" />
          </div>

          <div className="relative z-10 space-y-8">
            {/* Stars */}
            <div className="flex items-center space-x-1 justify-center sm:justify-start">
              {[...Array(testimonials[current].rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
              ))}
            </div>

            {/* Testimonial Quote */}
            <blockquote className="text-lg sm:text-xl text-slate-700 font-medium leading-relaxed text-center sm:text-left">
              "{testimonials[current].quote}"
            </blockquote>

            {/* Author / Company */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-slate-200/60 pt-8">
              <div className="text-center sm:text-left space-y-1">
                <p className="font-extrabold text-slate-900 text-base">
                  {testimonials[current].author}
                </p>
                <p className="text-xs text-slate-500 font-medium">
                  {testimonials[current].role} at <span className="text-slate-700 font-bold">{testimonials[current].company}</span>
                </p>
              </div>

              {/* Slider Arrows */}
              <div className="flex items-center space-x-3.5">
                <button
                  onClick={handlePrev}
                  className="p-3 rounded-full bg-white border border-slate-200/80 hover:border-brand-blue hover:text-brand-blue text-slate-600 transition-all cursor-pointer shadow-sm active:scale-90"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-4.5 h-4.5" />
                </button>
                <button
                  onClick={handleNext}
                  className="p-3 rounded-full bg-white border border-slate-200/80 hover:border-brand-blue hover:text-brand-blue text-slate-600 transition-all cursor-pointer shadow-sm active:scale-90"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-4.5 h-4.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Indicators */}
        <div className="flex items-center justify-center space-x-2 mt-6">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                current === idx ? "bg-brand-blue w-6" : "bg-slate-200 hover:bg-slate-350"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
