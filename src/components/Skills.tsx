"use client";

import { skillCategories } from "@/data/portfolioData";
import { Bot, Layout, Database, Server, Cpu, Check } from "lucide-react";

export default function Skills() {
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case "Bot":
        return <Bot className="w-6 h-6 text-purple-400" />;
      case "Layout":
        return <Layout className="w-6 h-6 text-blue-400" />;
      case "Database":
        return <Database className="w-6 h-6 text-cyan-400" />;
      case "Server":
        return <Server className="w-6 h-6 text-emerald-400" />;
      default:
        return <Cpu className="w-6 h-6 text-blue-400" />;
    }
  };

  const getCategoryGradient = (id: string) => {
    switch (id) {
      case "ai":
        return "from-purple-500/20 via-indigo-500/10 to-transparent border-purple-500/30";
      case "frontend":
        return "from-blue-500/20 via-cyan-500/10 to-transparent border-blue-500/30";
      case "backend":
        return "from-cyan-500/20 via-teal-500/10 to-transparent border-cyan-500/30";
      case "devops":
        return "from-emerald-500/20 via-green-500/10 to-transparent border-emerald-500/30";
      default:
        return "from-blue-500/20 to-transparent border-blue-500/30";
    }
  };

  return (
    <section id="skills" className="py-24 relative bg-slate-950">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-glow-blue opacity-40 pointer-events-none rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill border border-purple-500/20 text-purple-400 text-xs font-mono uppercase tracking-wider mb-4">
            <Cpu className="w-3.5 h-3.5" />
            <span>Habilidades & Tecnologias</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Stack Tecnológica & <span className="text-gradient">Domínio Técnico</span>
          </h2>
          <p className="mt-4 text-gray-400 text-base sm:text-lg">
            Tecnologias de ponta utilizadas para construir aplicações robustas, escaláveis e eficientes.
          </p>
        </div>

        {/* Categories Grid (2x2 on Desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category) => (
            <div
              key={category.id}
              className={`glass-card p-8 rounded-3xl border bg-gradient-to-br ${getCategoryGradient(
                category.id
              )} hover:shadow-2xl transition-all duration-300 group`}
            >
              {/* Category Header */}
              <div className="flex items-center gap-4 mb-6 pb-4 border-b border-white/10">
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform duration-300">
                  {getCategoryIcon(category.iconName)}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors">
                    {category.title}
                  </h3>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {category.description}
                  </p>
                </div>
              </div>

              {/* Skills Item List */}
              <div className="space-y-3.5">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5 hover:border-white/15 hover:bg-white/10 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-blue-500/20 border border-blue-400/40 flex items-center justify-center">
                        <Check className="w-3 h-3 text-blue-400" />
                      </div>
                      <span className="text-sm font-medium text-gray-200">
                        {skill.name}
                      </span>
                    </div>
                    {skill.level && (
                      <span className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-md bg-white/10 text-gray-300 border border-white/10">
                        {skill.level}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
