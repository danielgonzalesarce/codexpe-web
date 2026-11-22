"use client";

import { ProjectSiteThumbnail } from "@/components/projects/ProjectSiteThumbnail";
import type { Project } from "@/data/projects";

type ProjectDevicesProps = {
  project: Project;
  priority?: boolean;
  className?: string;
};

/** Laptop mostrando la web (primera sección). */
export function ProjectDevices({
  project,
  priority = false,
  className = "",
}: ProjectDevicesProps) {
  return (
    <div className={`relative w-full ${className}`}>
      <div className="relative mx-auto w-full max-w-[640px] overflow-hidden px-2 pb-1 pt-2 sm:overflow-visible sm:px-4 sm:pb-2 sm:pt-4">
        <div
          className="relative origin-bottom"
          style={{ perspective: 1400 }}
        >
          <div style={{ transform: "rotateX(3deg)" }}>
            <div className="overflow-hidden rounded-t-[14px] border border-[#b8c0ce] bg-gradient-to-b from-[#dfe4ec] to-[#c5ccd8] p-[7px] shadow-soft md:rounded-t-[18px] md:p-2.5">
              <div className="relative overflow-hidden rounded-[8px] bg-[#0b1220] md:rounded-[11px]">
                <div className="absolute left-1/2 top-0 z-10 h-[5px] w-16 -translate-x-1/2 rounded-b-md bg-[#1a2230] md:w-20" />
                <div className="aspect-[16/10] bg-white">
                  <ProjectSiteThumbnail
                    project={project}
                    variant="desktop"
                    priority={priority}
                  />
                </div>
              </div>
            </div>
            <div className="relative h-3 rounded-b-[4px] bg-gradient-to-b from-[#c8d0dc] to-[#aeb7c6] md:h-3.5">
              <div className="absolute left-1/2 top-0 h-1.5 w-20 -translate-x-1/2 rounded-b-md bg-[#9aa5b6] md:w-28" />
            </div>
            <div className="relative mx-auto h-2.5 w-full rounded-b-[18px] bg-gradient-to-b from-[#9aa5b8] to-[#8791a3] shadow-[0_22px_44px_rgba(11,18,32,0.28)] sm:w-[112%] sm:-translate-x-[5.5%] md:h-3.5">
              <div className="absolute left-1/2 top-1 h-0.5 w-10 -translate-x-1/2 rounded-full bg-[#6f7a8c] md:top-1.5" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
