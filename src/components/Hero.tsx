"use client";

import { personalInfo } from "@/data/portfolioData";
import { ArrowRight, MessageSquare, Bot, Code2, Cpu, Sparkles, Terminal } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden bg-slate-950"
    >
      {/* Glow Background Shapes */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-glow-blue opacity-70 pointer-events-none rounded-full blur-3xl" />
      <div className="absolute top-1/3 right-10 w-[450px] h-[450px] bg-glow-purple opacity-60 pointer-events-none rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-glow-cyan opacity-50 pointer-events-none rounded-full blur-3xl" />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293715_1px,transparent_1px),linear-gradient(to_bottom,#1f293715_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Availability Badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-pill border border-blue-500/20 text-blue-300 text-xs sm:text-sm font-medium mb-8 shadow-inner animate-pulse">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 -ml-5" />
          <span>{personalInfo.statusBadge}</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.15] max-w-4xl mx-auto mb-6">
          <span className="block">{personalInfo.name}</span>
          <span className="block mt-2 text-gradient">
            {personalInfo.title}
          </span>
        </h1>

        {/* Profile Avatar Image */}
        {personalInfo.avatarUrl && (
          <div className="my-10 flex items-center justify-center">
            <div className="relative group">
              <div className="absolute -inset-2 bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 rounded-full blur-xl opacity-80 group-hover:opacity-100 transition duration-500 group-hover:scale-105" />
              <div className="relative w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full p-2 bg-slate-950 border-2 border-white/20 shadow-2xl overflow-hidden">
                <img
                  src={personalInfo.avatarUrl}
                  alt={personalInfo.name}
                  className="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        )}

        {/* Short Impact Description */}
        <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
          {personalInfo.subtitle}
        </p>

        {/* Action CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a
            href="#projects"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl text-base font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 shadow-xl shadow-blue-600/30 hover:shadow-blue-600/50 transition-all duration-300 hover:-translate-y-1"
          >
            <span>Ver Projetos</span>
            <ArrowRight className="w-5 h-5" />
          </a>

          <a
            href="#contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl text-base font-semibold text-gray-200 glass-card hover:bg-white/10 hover:text-white border border-white/15 transition-all duration-300 hover:-translate-y-1"
          >
            <MessageSquare className="w-5 h-5 text-blue-400" />
            <span>Entrar em Contato</span>
          </a>
        </div>

        {/* Tech Highlights Badge Strip */}
        <div className="pt-8 border-t border-white/10 max-w-3xl mx-auto">
          <p className="text-xs font-mono uppercase tracking-widest text-gray-400 mb-6">
            Especialidades & Tecnologias Principais
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg glass-pill text-xs font-medium text-gray-300 border border-blue-500/20">
              <Bot className="w-3.5 h-3.5 text-blue-400" /> Google Gemini & Vertex AI
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg glass-pill text-xs font-medium text-gray-300 border border-cyan-500/20">
              <Code2 className="w-3.5 h-3.5 text-cyan-400" /> Next.js & React
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg glass-pill text-xs font-medium text-gray-300 border border-indigo-500/20">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" /> TypeScript & Tailwind
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg glass-pill text-xs font-medium text-gray-300 border border-purple-500/20">
              <Cpu className="w-3.5 h-3.5 text-purple-400" /> Python & Agentes Autônomos
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg glass-pill text-xs font-medium text-gray-300 border border-emerald-500/20">
              <Terminal className="w-3.5 h-3.5 text-emerald-400" /> Node.js & Supabase
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
