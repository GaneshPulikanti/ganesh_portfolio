"use client";

import React from "react";
import Image from "next/image";
import { Project } from "@/data/projects";
import { ArrowUpRight, CheckCircle2, Download, Laptop, Smartphone } from "lucide-react";

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect }) => {
  const previewImage = project.media?.poster ?? project.media?.screenshots?.[0]?.src;

  return (
    <div
      data-cursor-view
      onClick={() => onSelect(project)}
      className="group relative w-full bg-[#16080E] border border-[#C43859]/25 rounded-2xl sm:rounded-3xl p-5 sm:p-10 md:p-12 transition-all duration-500 hover:border-[#C43859]/60 hover:shadow-2xl hover:shadow-[#8B1E3F]/30 cursor-pointer overflow-hidden"
    >
      {/* Background Subtle Gradient Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#8B1E3F]/10 rounded-full blur-3xl pointer-events-none group-hover:bg-[#C43859]/20 transition-all duration-700" />

      {/* Top Header Grid */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 font-code text-[11px] sm:text-xs text-[#C43859] tracking-wider sm:tracking-widest uppercase mb-5 sm:mb-6 relative z-10">
        <div className="flex items-center justify-between sm:justify-start gap-3">
          <span className="text-xl font-display text-[#F5EBE6] leading-none">{project.number}</span>
          <div className="flex items-center gap-2 sm:hidden">
            {project.status && (
              <span className="px-2.5 py-0.5 rounded-full text-[10px] bg-[#200B14] border border-[#C43859]/40 text-[#F5EBE6] whitespace-nowrap">
                {project.status}
              </span>
            )}
            <span className="text-[#B8ADA8]">{project.year}</span>
          </div>
        </div>
        <span className="text-[10px] sm:text-xs">{project.category}</span>
        <div className="hidden sm:flex items-center gap-3 shrink-0">
          {project.status && (
            <span className="px-2.5 py-0.5 rounded-full text-[10px] bg-[#200B14] border border-[#C43859]/40 text-[#F5EBE6] whitespace-nowrap">
              {project.status}
            </span>
          )}
          <span>{project.year}</span>
        </div>
      </div>

      {/* Main Content + Optional Preview Thumbnail */}
      <div className={`relative z-10 mb-6 sm:mb-8 ${previewImage ? "grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center" : ""}`}>
        <div className={previewImage ? "lg:col-span-7" : ""}>
          {/* Title & Subtitle */}
          <div className="space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
            <h3 className="font-display text-3xl sm:text-6xl md:text-7xl text-[#F5EBE6] font-light group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#F5EBE6] group-hover:to-[#C43859] transition-all duration-300 leading-tight">
              {project.title}
            </h3>
            <p className="font-sans text-sm sm:text-lg text-[#C43859] font-medium">
              {project.subtitle}
            </p>
          </div>

          {/* Description */}
          <p className="font-sans text-sm sm:text-base text-[#B8ADA8] font-light leading-relaxed max-w-3xl">
            {project.description}
          </p>
        </div>

        {previewImage && (
          <div className="lg:col-span-5">
            <div className="relative aspect-video max-h-[180px] sm:max-h-none mx-auto w-full rounded-xl sm:rounded-2xl overflow-hidden border border-[#C43859]/25 bg-[#0A0406] shadow-xl shadow-[#8B1E3F]/20">
              <Image
                src={previewImage}
                alt={`${project.title} preview`}
                fill
                sizes="(max-width: 1024px) 92vw, 420px"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </div>
        )}
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 mb-5 sm:mb-8 relative z-10">
        {project.metrics.map((m, idx) => (
          <div
            key={idx}
            className="p-2.5 sm:p-3 rounded-lg sm:rounded-xl bg-[#200B14] border border-[#C43859]/15 flex items-center gap-2 text-[11px] sm:text-xs font-code text-[#F5EBE6]"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-[#C43859] shrink-0" />
            <span className="truncate">{m}</span>
          </div>
        ))}
      </div>

      {/* Footer: Tech Stack & CTA Buttons */}
      <div className="flex flex-col lg:flex-row lg:flex-wrap lg:items-center lg:justify-between gap-3 sm:gap-4 pt-4 sm:pt-6 border-t border-[#C43859]/15 relative z-10">
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {project.techStack.map((tech, idx) => (
            <span
              key={idx}
              className="px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[9.5px] sm:text-xs font-code bg-[#200B14] text-[#B8ADA8] border border-[#C43859]/20"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-nowrap sm:flex-wrap items-center gap-1.5 sm:gap-3 w-full lg:w-auto">
          {project.links.macDmgUrl && (
            <a
              href={project.links.macDmgUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              data-magnetic
              className="flex-1 sm:flex-none justify-center inline-flex items-center gap-1 sm:gap-2 px-2 sm:px-5 py-1.5 sm:py-2.5 rounded-full bg-[#C43859] text-[#F5EBE6] hover:bg-[#8B1E3F] transition-all duration-300 font-code text-[9.5px] sm:text-xs tracking-wider uppercase font-semibold shadow-md sm:shadow-lg shadow-[#8B1E3F]/30 whitespace-nowrap"
            >
              <Laptop className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
              <span className="sm:hidden">MAC</span>
              <span className="hidden sm:inline">MAC (.DMG)</span>
            </a>
          )}
          {project.links.androidApkUrl && (
            <a
              href={project.links.androidApkUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              data-magnetic
              className="flex-1 sm:flex-none justify-center inline-flex items-center gap-1 sm:gap-2 px-2 sm:px-5 py-1.5 sm:py-2.5 rounded-full bg-[#200B14] border border-[#C43859]/40 text-[#F5EBE6] hover:bg-[#8B1E3F] transition-all duration-300 font-code text-[9.5px] sm:text-xs tracking-wider uppercase font-semibold shadow-md sm:shadow-lg shadow-[#8B1E3F]/20 whitespace-nowrap"
            >
              <Smartphone className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
              <span className="sm:hidden">APK</span>
              <span className="hidden sm:inline">ANDROID (.APK)</span>
            </a>
          )}
          {project.links.apkUrl && (
            <a
              href={project.links.apkUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              data-magnetic
              className="flex-1 sm:flex-none justify-center inline-flex items-center gap-1 sm:gap-2 px-2.5 sm:px-5 py-1.5 sm:py-2.5 rounded-full bg-[#C43859] text-[#F5EBE6] hover:bg-[#8B1E3F] transition-all duration-300 font-code text-[9.5px] sm:text-xs tracking-wider uppercase font-semibold shadow-md sm:shadow-lg shadow-[#8B1E3F]/30 whitespace-nowrap"
            >
              <Download className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
              <span className="sm:hidden">APK</span>
              <span className="hidden sm:inline">DOWNLOAD APK</span>
            </a>
          )}
          <button
            data-magnetic
            className="flex-1 sm:flex-none justify-center inline-flex items-center gap-1 sm:gap-2 px-3 sm:px-6 py-1.5 sm:py-3 rounded-full bg-[#200B14] border border-[#C43859]/40 text-[#F5EBE6] group-hover:bg-[#C43859] group-hover:border-[#C43859] transition-all duration-300 font-code text-[9.5px] sm:text-xs tracking-wider uppercase font-semibold shadow-md sm:shadow-lg shadow-[#8B1E3F]/20 whitespace-nowrap"
          >
            <span className="sm:hidden">EXPLORE</span>
            <span className="hidden sm:inline">EXPLORE SPEC</span>
            <ArrowUpRight className="w-3 h-3 sm:w-4 sm:h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
};
