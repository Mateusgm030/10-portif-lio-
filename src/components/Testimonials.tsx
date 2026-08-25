"use client";

import { testimonialsData } from "@/data/portfolioData";
import { MessageSquareQuote, Star, Quote } from "lucide-react";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 relative bg-slate-950">
      {/* Ambient Glow */}
      <div className="absolute top-1/3 left-1/3 w-[600px] h-[400px] bg-glow-purple opacity-30 pointer-events-none rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill border border-purple-500/20 text-purple-400 text-xs font-mono uppercase tracking-wider mb-4">
            <MessageSquareQuote className="w-3.5 h-3.5" />
            <span>Depoimentos & Avaliações</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            O Que Dizem <span className="text-gradient-purple">Clientes & Parceiros</span>
          </h2>
          <p className="mt-4 text-gray-400 text-base sm:text-lg">
            Feedback de líderes de tecnologia e founders sobre projetos desenvolvidos.
          </p>
        </div>

        {/* Testimonials Grid (3 cols) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonialsData.map((item) => (
            <div
              key={item.id}
              className="glass-card p-8 rounded-3xl border border-white/10 hover:border-purple-500/30 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group shadow-lg"
            >
              <div className="space-y-4">
                {/* Rating Stars & Quote Icon */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-purple-400/40 group-hover:text-purple-400 transition-colors" />
                </div>

                <p className="text-gray-300 text-sm leading-relaxed italic">
                  "{item.content}"
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-6 mt-6 border-t border-white/10 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-600 to-blue-600 flex items-center justify-center font-bold text-white text-sm">
                  {item.name.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors">
                    {item.name}
                  </div>
                  <div className="text-xs text-gray-400">
                    {item.role} • <span className="text-purple-400">{item.company}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
