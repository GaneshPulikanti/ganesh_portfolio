"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { Project } from "@/data/projects";
import {
  X,
  ExternalLink,
  CheckCircle2,
  Download,
  ChevronLeft,
  ChevronRight,
  Laptop,
  Smartphone,
  ShieldAlert,
  Tag,
} from "lucide-react";
import { gsap } from "gsap";
import { stopLenis, startLenis } from "@/hooks/useLenis";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

function renderNoteWithInlineCode(text: string) {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, idx) =>
    part.startsWith("`") && part.endsWith("`") ? (
      <code
        key={idx}
        className="px-1.5 py-0.5 rounded bg-[#0A0406] border border-[#C43859]/30 font-code text-[11px] text-[#F5EBE6]"
      >
        {part.slice(1, -1)}
      </code>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [slideState, setSlideState] = useState<{ projectId: string; index: number }>({
    projectId: "",
    index: 0,
  });

  useEffect(() => {
    if (!project) return;

    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    stopLenis();

    const preventBackgroundScroll = (e: WheelEvent | TouchEvent) => {
      const target = e.target as Node | null;
      if (target && contentRef.current?.contains(target)) {
        const el = contentRef.current;
        if (el.scrollHeight > el.clientHeight) return;
      }
      e.preventDefault();
    };

    const overlay = overlayRef.current;
    overlay?.addEventListener("wheel", preventBackgroundScroll, { passive: false });
    overlay?.addEventListener("touchmove", preventBackgroundScroll, { passive: false });

    const ctx = gsap.context(() => {
      gsap.fromTo(
        overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.4, ease: "power2.out" }
      );
      gsap.fromTo(
        modalRef.current,
        { y: 40, opacity: 0, scale: 0.96 },
        { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: "power3.out", delay: 0.1 }
      );
    });

    return () => {
      ctx.revert();
      overlay?.removeEventListener("wheel", preventBackgroundScroll);
      overlay?.removeEventListener("touchmove", preventBackgroundScroll);
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      startLenis();
    };
  }, [project]);

  if (!project || typeof document === "undefined") return null;

  const screenshots = project.media?.screenshots ?? [];
  const activeSlide = slideState.projectId === project.id ? slideState.index : 0;
  const currentScreenshot = screenshots[activeSlide] ?? screenshots[0];
  const footerButtonCount = [
    project.links.macDmgUrl,
    project.links.androidApkUrl,
    project.links.apkUrl,
    project.links.github,
    project.links.release,
    project.links.live,
  ].filter(Boolean).length;

  const handleClose = () => {
    gsap.to(modalRef.current, {
      y: 20,
      opacity: 0,
      duration: 0.3,
      ease: "power2.in",
    });
    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.3,
      ease: "power2.in",
      onComplete: onClose,
    });
  };

  const handlePrevSlide = () => {
    setSlideState({
      projectId: project.id,
      index: (activeSlide - 1 + screenshots.length) % screenshots.length,
    });
  };

  const handleNextSlide = () => {
    setSlideState({
      projectId: project.id,
      index: (activeSlide + 1) % screenshots.length,
    });
  };

  return createPortal(
    <div
      ref={overlayRef}
      data-lenis-prevent
      className="fixed inset-0 z-[9990] flex items-center justify-center p-2 sm:p-6 md:p-8 bg-[#0A0406]/90 backdrop-blur-md overscroll-contain"
      onClick={handleClose}
    >
      <div
        ref={modalRef}
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl max-h-[94dvh] sm:max-h-[85vh] flex flex-col justify-between bg-[#16080E] border border-[#C43859]/30 rounded-2xl sm:rounded-3xl p-3 sm:p-8 text-[#F5EBE6] shadow-2xl shadow-[#8B1E3F]/40 overflow-hidden"
      >
        {/* Fixed Top Header Bar */}
        <div className="flex items-start sm:items-center justify-between gap-2 pb-2.5 sm:pb-4 border-b border-[#C43859]/20 shrink-0">
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-0.5 sm:gap-3 min-w-0 flex-1 font-code text-[9.5px] sm:text-xs text-[#C43859] uppercase tracking-wider sm:tracking-widest">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="font-display text-base sm:text-lg text-[#F5EBE6] leading-none">{project.number}</span>
              <span className="text-[#B8ADA8] sm:hidden">{project.year}</span>
              {project.status && (
                <span className="px-1.5 py-0.5 rounded-full text-[8.5px] bg-[#200B14] border border-[#C43859]/40 text-[#F5EBE6] whitespace-nowrap sm:hidden leading-none">
                  {project.status}
                </span>
              )}
            </div>
            <span className="hidden sm:inline">•</span>
            <span className="break-words leading-snug truncate sm:whitespace-normal">{project.category}</span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline">{project.year}</span>
            {project.status && (
              <span className="hidden sm:inline-flex px-2 py-0.5 rounded-full text-[10px] bg-[#200B14] border border-[#C43859]/40 text-[#F5EBE6] whitespace-nowrap">
                {project.status}
              </span>
            )}
          </div>

          <button
            onClick={handleClose}
            data-magnetic
            className="p-1.5 sm:p-2.5 rounded-full bg-[#C43859] text-[#F5EBE6] hover:bg-[#8B1E3F] transition-all border border-[#F5EBE6]/30 shadow-lg shadow-[#8B1E3F]/40 shrink-0 cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Scrollable Main Content Body */}
        <div
          ref={contentRef}
          data-lenis-prevent
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain py-3 sm:py-4 space-y-4 sm:space-y-6 pr-1.5 sm:pr-2"
        >
          {/* Title & Subtitle */}
          <div>
            <h2 className="font-display text-2xl sm:text-5xl text-[#F5EBE6] mb-0.5 sm:mb-1 font-light leading-tight">
              {project.title}
            </h2>
            <p className="font-sans text-xs sm:text-lg text-[#C43859] font-medium leading-snug">
              {project.subtitle}
            </p>
          </div>

          {/* Screenshots Gallery (Shown immediately above the fold) */}
          {currentScreenshot && (
            <div>
              <div className="flex items-center justify-between gap-2 mb-2 sm:mb-3">
                <h3 className="font-code text-[10px] sm:text-xs uppercase tracking-widest text-[#B8ADA8]">
                  GALLERY ({activeSlide + 1}/{screenshots.length})
                </h3>
                {screenshots.length > 1 && (
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <button
                      type="button"
                      onClick={handlePrevSlide}
                      aria-label="Previous screenshot"
                      className="p-1 sm:p-1.5 rounded-full bg-[#200B14] border border-[#C43859]/30 text-[#F5EBE6] hover:bg-[#C43859] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextSlide}
                      aria-label="Next screenshot"
                      className="p-1 sm:p-1.5 rounded-full bg-[#200B14] border border-[#C43859]/30 text-[#F5EBE6] hover:bg-[#C43859] transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </button>
                  </div>
                )}
              </div>

              <div className="rounded-xl sm:rounded-2xl overflow-hidden border border-[#C43859]/25 bg-[#0A0406]">
                <div className="relative aspect-video w-full max-h-[185px] sm:max-h-none sm:max-w-xl mx-auto bg-[#0A0406]">
                  <Image
                    src={currentScreenshot.src}
                    alt={currentScreenshot.alt}
                    fill
                    sizes="(max-width: 768px) 92vw, 576px"
                    className="object-contain"
                  />
                </div>
                <p className="px-3 sm:px-4 py-1.5 sm:py-2 text-[10.5px] sm:text-xs text-[#B8ADA8] bg-[#200B14]/80 border-t border-[#C43859]/15 font-light text-center leading-snug">
                  {currentScreenshot.caption}
                </p>
              </div>

              {screenshots.length > 1 && (
                <div className="mt-2 sm:mt-2.5 flex overflow-x-auto sm:overflow-visible gap-1.5 sm:gap-2 pb-0.5 sm:pb-0 snap-x snap-mandatory no-scrollbar">
                  {screenshots.map((shot, idx) => (
                    <button
                      key={shot.src}
                      type="button"
                      onClick={() => setSlideState({ projectId: project.id, index: idx })}
                      aria-label={`View screenshot ${idx + 1}`}
                      className={`relative aspect-video w-[64px] shrink-0 snap-start sm:w-auto sm:shrink sm:flex-1 rounded-md sm:rounded-lg overflow-hidden border transition-all cursor-pointer ${
                        idx === activeSlide
                          ? "border-[#C43859] ring-1 ring-[#C43859]"
                          : "border-[#C43859]/20 opacity-60 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        fill
                        sizes="(max-width: 640px) 64px, 120px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Demo Video */}
          {project.media?.demoVideo && (
            <div>
              <h3 className="font-code text-[10px] sm:text-xs uppercase tracking-widest text-[#B8ADA8] mb-2 sm:mb-3">
                LAUNCH DEMO VIDEO
              </h3>
              <div className="relative aspect-video w-full max-h-[200px] sm:max-h-none rounded-xl sm:rounded-2xl overflow-hidden border border-[#C43859]/25 bg-[#0A0406]">
                <video
                  src={project.media.demoVideo}
                  poster={project.media.poster}
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-contain bg-[#0A0406]"
                />
              </div>
            </div>
          )}

          {/* Description */}
          <div className="text-xs sm:text-base text-[#B8ADA8] leading-relaxed border-b border-[#C43859]/15 pb-4 sm:pb-6 font-light">
            <p>{project.longDescription}</p>
          </div>

          {/* Key Metrics */}
          <div>
            <h3 className="font-code text-[10px] sm:text-xs uppercase tracking-widest text-[#B8ADA8] mb-2 sm:mb-3">
              VERIFIED IMPACT & METRICS
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3">
              {project.metrics.map((metric, i) => (
                <div
                  key={i}
                  className="p-2.5 sm:p-3.5 rounded-lg sm:rounded-xl bg-[#200B14] border border-[#C43859]/20 flex items-center gap-2 sm:gap-3"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C43859] shrink-0" />
                  <span className="font-code text-[11px] sm:text-xs font-semibold text-[#F5EBE6]">
                    {metric}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Feature Highlights */}
          {project.highlights && project.highlights.length > 0 && (
            <div>
              <h3 className="font-code text-[10px] sm:text-xs uppercase tracking-widest text-[#B8ADA8] mb-2 sm:mb-3">
                KEY HIGHLIGHTS
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                {project.highlights.map((item, i) => (
                  <div
                    key={i}
                    className="p-2.5 sm:p-3.5 rounded-lg sm:rounded-xl bg-[#200B14]/70 border border-[#C43859]/15 flex items-start gap-2 text-[11.5px] sm:text-sm text-[#F5EBE6]/90 font-light leading-snug sm:leading-relaxed"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C43859] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Install Notes */}
          {project.installNotes && project.installNotes.length > 0 && (
            <div>
              <h3 className="font-code text-[10px] sm:text-xs uppercase tracking-widest text-[#B8ADA8] mb-2 sm:mb-3 flex items-center gap-1.5 sm:gap-2">
                <ShieldAlert className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#C43859]" />
                <span>INSTALL NOTES</span>
              </h3>
              <div className="space-y-2 sm:space-y-2.5">
                {project.installNotes.map((note, i) => (
                  <div
                    key={i}
                    className="p-2.5 sm:p-3.5 rounded-lg sm:rounded-xl bg-[#200B14] border border-[#C43859]/20 space-y-1"
                  >
                    <div className="font-code text-[10px] sm:text-[11px] uppercase tracking-wider text-[#C43859] font-semibold">
                      {note.platform}
                    </div>
                    <p className="text-[11.5px] sm:text-sm text-[#B8ADA8] leading-snug sm:leading-relaxed font-light">
                      {renderNoteWithInlineCode(note.note)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tech Stack */}
          <div>
            <h3 className="font-code text-[10px] sm:text-xs uppercase tracking-widest text-[#B8ADA8] mb-2 sm:mb-3">
              TECHNOLOGY STACK
            </h3>
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {project.techStack.map((tech, i) => (
                <span
                  key={i}
                  className="px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-code bg-[#200B14] border border-[#C43859]/30 text-[#F5EBE6]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Fixed Always-Visible Bottom Actions Bar */}
        <div
          className={`pt-2.5 sm:pt-4 border-t border-[#C43859]/20 shrink-0 ${
            footerButtonCount >= 4 ? "grid grid-cols-2" : "flex flex-nowrap"
          } sm:flex sm:flex-wrap sm:items-center gap-1.5 sm:gap-3 sm:justify-between bg-[#16080E]`}
        >
          {project.links.macDmgUrl && (
            <a
              href={project.links.macDmgUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-magnetic
              className="flex-1 sm:flex-none justify-center inline-flex items-center gap-1 sm:gap-2 px-2 sm:px-5 py-1.5 sm:py-2.5 rounded-full bg-[#C43859] text-[#F5EBE6] hover:bg-[#8B1E3F] transition-colors font-code text-[9.5px] sm:text-xs tracking-wider uppercase font-semibold shadow-md sm:shadow-lg shadow-[#8B1E3F]/40 whitespace-nowrap"
            >
              <Laptop className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
              <span>MAC (.DMG)</span>
            </a>
          )}
          {project.links.androidApkUrl && (
            <a
              href={project.links.androidApkUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-magnetic
              className="flex-1 sm:flex-none justify-center inline-flex items-center gap-1 sm:gap-2 px-2 sm:px-5 py-1.5 sm:py-2.5 rounded-full bg-[#C43859] text-[#F5EBE6] hover:bg-[#8B1E3F] transition-colors font-code text-[9.5px] sm:text-xs tracking-wider uppercase font-semibold shadow-md sm:shadow-lg shadow-[#8B1E3F]/40 whitespace-nowrap"
            >
              <Smartphone className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
              <span>ANDROID (.APK)</span>
            </a>
          )}
          {project.links.apkUrl && (
            <a
              href={project.links.apkUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-magnetic
              className="flex-1 sm:flex-none justify-center inline-flex items-center gap-1 sm:gap-2 px-2 sm:px-5 py-1.5 sm:py-2.5 rounded-full bg-[#C43859] text-[#F5EBE6] hover:bg-[#8B1E3F] transition-colors font-code text-[9.5px] sm:text-xs tracking-wider uppercase font-semibold shadow-md sm:shadow-lg shadow-[#8B1E3F]/40 whitespace-nowrap"
            >
              <Download className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
              <span className="sm:hidden">APK</span>
              <span className="hidden sm:inline">DOWNLOAD APK</span>
            </a>
          )}
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              data-magnetic
              className="flex-1 sm:flex-none justify-center inline-flex items-center gap-1 sm:gap-2 px-2 sm:px-5 py-1.5 sm:py-2.5 rounded-full bg-[#200B14] border border-[#C43859]/40 text-[#F5EBE6] hover:bg-[#8B1E3F] transition-colors font-code text-[9.5px] sm:text-xs tracking-wider uppercase font-medium whitespace-nowrap"
            >
              <svg className="w-3 h-3 sm:w-4 sm:h-4 fill-current shrink-0" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
              <span className="sm:hidden">GITHUB</span>
              <span className="hidden sm:inline">GITHUB REPO</span>
            </a>
          )}
          {project.links.release && (
            <a
              href={project.links.release}
              target="_blank"
              rel="noopener noreferrer"
              data-magnetic
              className="flex-1 sm:flex-none justify-center inline-flex items-center gap-1 sm:gap-2 px-2 sm:px-5 py-1.5 sm:py-2.5 rounded-full bg-[#200B14] border border-[#C43859]/40 text-[#F5EBE6] hover:bg-[#8B1E3F] transition-colors font-code text-[9.5px] sm:text-xs tracking-wider uppercase font-semibold whitespace-nowrap"
            >
              <Tag className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
              <span>RELEASE PAGE</span>
            </a>
          )}
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              data-magnetic
              className="flex-1 sm:flex-none sm:ml-auto justify-center inline-flex items-center gap-1 sm:gap-2 px-2.5 sm:px-6 py-1.5 sm:py-2.5 rounded-full bg-[#C43859] text-[#F5EBE6] hover:bg-[#8B1E3F] transition-colors font-code text-[9.5px] sm:text-xs tracking-wider uppercase font-semibold shadow-md sm:shadow-lg shadow-[#8B1E3F]/40 whitespace-nowrap"
            >
              <span>VISIT SITE</span>
              <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
            </a>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};
