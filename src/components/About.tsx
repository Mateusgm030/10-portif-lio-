"use client";

import { personalInfo, metrics } from "@/data/portfolioData";
import { UserCheck, Award, Zap, ShieldCheck, CheckCircle2 } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 relative bg-slate-950/80 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill border border-blue-500/20 text-blue-400 text-xs font-mono uppercase tracking-wider mb-4">
            <UserCheck className="w-3.5 h-3.5" />
            <span>Sobre Mim</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Transformando Complexidade Técnica em{" "}
            <span className="text-gradient">Experiências Simples</span>
          </h2>
          <p className="mt-4 text-gray-400 text-base sm:text-lg">
            Conheça minha trajetória, visão de engenharia e diferenciais em desenvolvimento de software e IA.
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Bio Text & Highlights (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="glass-card p-8 rounded-2xl border border-white/10 space-y-5">
              <h3 className="text-2xl font-bold text-white flex items-center gap-3">
                <Award className="w-6 h-6 text-blue-400" />
                Engenharia de Software de Alto Impacto
              </h3>
              <p className="text-gray-300 leading-relaxed text-base">
                {personalInfo.bio}
              </p>
              <p className="text-gray-400 leading-relaxed text-sm">
                Especializado na construção de arquiteturas modernas baseadas em micro-frontends, microsserviços e integração contínua de inteligência artificial generativa (LLMs, RAG e busca vetorial) para gerar valor real a negócios e usuários.
              </p>

              {/* Key Differential Bullets */}
              <div className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex items-center gap-2 text-sm text-gray-300">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 flex-shrink-0" />
                  <span>Arquiteturas limpas e testáveis</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-300">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 flex-shrink-0" />
                  <span>Agentes de IA e RAG customizados</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-300">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  <span>Foco em performance & Web Vitals</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Segurança e alta disponibilidade</span>
                </div>
              </div>
            </div>
          </div>

          {/* Metrics Highlight Cards Grid (5 cols) */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {metrics.map((metric, index) => {
              const icons = [
                <Zap key="1" className="w-6 h-6 text-blue-400" />,
                <Award key="2" className="w-6 h-6 text-purple-400" />,
                <ShieldCheck key="3" className="w-6 h-6 text-cyan-400" />,
                <CheckCircle2 key="4" className="w-6 h-6 text-emerald-400" />
              ];

              return (
                <div
                  key={metric.label}
                  className="glass-card p-6 rounded-2xl border border-white/10 hover:border-blue-500/40 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="p-2.5 rounded-xl bg-white/5 border border-white/10 group-hover:bg-blue-600/20 group-hover:border-blue-500/30 transition-colors">
                      {icons[index % icons.length]}
                    </span>
                  </div>
                  <div>
                    <div className="text-3xl sm:text-4xl font-extrabold text-white group-hover:text-blue-400 transition-colors mb-1">
                      {metric.value}
                    </div>
                    <div className="text-sm font-semibold text-gray-200 mb-1">
                      {metric.label}
                    </div>
                    <div className="text-xs text-gray-400 line-clamp-2">
                      {metric.description}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
