"use client";

import { projects, Project } from "@/data/portfolioData";
import { FolderGit2, ExternalLink, Sparkles, CheckCircle } from "lucide-react";
import { useState } from "react";

export default function Projects() {
  const [activeProjectModal, setActiveProjectModal] = useState<Project | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("Todos");

  const categories = ["Todos", "Frontend & UX", "Frontend & Analytics", "IA & Arquivos", "DevOps & Cloud"];

  const filteredProjects = selectedCategory === "Todos"
    ? projects
    : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-24 relative bg-slate-950/90 border-t border-white/5">
      {/* Background Ambient Glow */}
      <div className="absolute bottom-1/3 right-0 w-[500px] h-[500px] bg-glow-purple opacity-40 pointer-events-none rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill border border-blue-500/20 text-blue-400 text-xs font-mono uppercase tracking-wider mb-4">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Portfólio em Destaque</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Projetos & <span className="text-gradient">Soluções Reais</span>
          </h2>
          <p className="mt-4 text-gray-400 text-base sm:text-lg">
            Confira alguns dos principais sistemas desenvolvidos com foco em performance, IA e experiência do usuário.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
                selectedCategory === cat
                  ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-600/30 border border-blue-400/30"
                  : "glass-pill text-gray-400 hover:text-white hover:bg-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Cards Grid (2x2) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="glass-card rounded-3xl border border-white/10 overflow-hidden hover:border-blue-500/40 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group shadow-lg"
            >
              <div>
                {/* Visual Banner Header (Image or Gradient) */}
                <div
                  className={`h-52 bg-gradient-to-br ${project.imageGradient} p-6 relative flex flex-col justify-between overflow-hidden group`}
                >
                  {project.imageUrl && (
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-black/30 group-hover:opacity-80 transition-opacity" />
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full glass-pill text-xs font-semibold text-white border border-white/20 shadow-md">
                      {project.category}
                    </span>
                    <Sparkles className="w-5 h-5 text-white/80 group-hover:rotate-12 transition-transform" />
                  </div>
                  <div className="relative z-10">
                    <h3 className="text-2xl font-extrabold text-white tracking-tight drop-shadow-md group-hover:text-blue-200 transition-colors">
                      {project.title}
                    </h3>
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="p-6 space-y-4">
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {project.description}
                  </p>

                  {/* Problem / Solution Highlight Box */}
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1.5">
                    <div className="text-xs font-mono font-semibold text-blue-400 uppercase tracking-wider flex items-center gap-1.5">
                      <CheckCircle className="w-3.5 h-3.5" /> Impacto & Resultado
                    </div>
                    <p className="text-xs text-gray-300 leading-normal">
                      {project.problemSolution}
                    </p>
                  </div>

                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-mono"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer CTAs */}
              <div className="px-6 pb-6 pt-2 flex items-center gap-3">
                <button
                  onClick={() => setActiveProjectModal(project)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 shadow-md shadow-blue-600/20 transition-all"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Ver Demo</span>
                </button>
                <a
                  href={project.codeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-gray-300 glass-card hover:bg-white/10 hover:text-white border border-white/15 transition-all"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z"/>
                  </svg>
                  <span>Código Fonte</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Demo Modal */}
      {activeProjectModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="glass-card max-w-lg w-full rounded-3xl border border-white/20 p-6 space-y-5 relative text-left">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h3 className="text-xl font-bold text-white">
                {activeProjectModal.title}
              </h3>
              <button
                onClick={() => setActiveProjectModal(null)}
                className="text-gray-400 hover:text-white p-1 rounded-lg hover:bg-white/10"
              >
                ✕
              </button>
            </div>
            <p className="text-sm text-gray-300">
              {activeProjectModal.description}
            </p>
            {activeProjectModal.imageUrl && (
              <div className="rounded-2xl overflow-hidden border border-white/10 shadow-lg">
                <img
                  src={activeProjectModal.imageUrl}
                  alt={activeProjectModal.title}
                  className="w-full h-48 object-cover"
                />
              </div>
            )}
            <div className="p-4 rounded-xl bg-blue-950/40 border border-blue-500/30 text-xs text-blue-200">
              💡 <strong>Demonstração Interativa:</strong> Este projeto é um protótipo totalmente funcional com integração de IA e APIs REST.
            </div>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setActiveProjectModal(null)}
                className="px-4 py-2 rounded-xl text-xs text-gray-300 hover:bg-white/10"
              >
                Fechar
              </button>
              <a
                href={activeProjectModal.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500"
              >
                Abrir Aplicação Demo
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
