import React, { useState } from 'react';
import { FolderGit2, ArrowUpRight, ChevronDown, ChevronUp, Cpu, Brain, Map, Database } from 'lucide-react';
import {
  SiPython,
  SiCplusplus,
  SiRaspberrypi,
  SiPlatformio,
  SiGithub,
  SiFastapi,
  SiReact,
  SiTypescript,
  SiTailwindcss,
} from 'react-icons/si';

interface ProjectItem {
  id: number;
  title: string;
  category: string;
  summary: string;
  image: string;
  lines: string[];
  tags: { name: string; icon?: React.ComponentType<{ className?: string }> }[];
  github?: string;
  demo?: string;
}

const realProjects: ProjectItem[] = [
  {
    id: 1,
    title: 'SpeedSense AI',
    category: 'Embedded AI / Computer Vision',
    summary:
      'An AI-powered speed governance system that detects road speed-limit signs using YOLOv8 and computer vision to control vehicle speed in real-time.',
    image: '/projects/speedsense-ai.jpg',
    lines: [
      'Line 01 [System Goal]: Developed an AI-powered speed governance system detecting road speed-limit signs using YOLOv8 and computer vision.',
      'Line 02 [Hardware Control]: Integrated ESP32, GPS, and motor-control hardware to translate detected speed limits into real-time vehicle speed control.',
      'Line 03 [Fallback Mechanism]: Implemented a fallback mechanism using GPS-based speed-limit data for when traffic-sign detection is unavailable.',
      'Line 04 [OLED Display]: Built an ESP32-based dashboard with an OLED display showing real-time speed limit and system status information.',
      'Line 05 [Edge Inferencing]: Executed real-time YOLOv8 object detection inferencing on a Raspberry Pi single-board computer.',
      'Line 06 [Microcontroller Firmware]: Programmed ESP32 microcontroller logic via PlatformIO for rapid signal processing and hardware triggers.',
      'Line 07 [Motor Actuation]: Interfaced L298N motor driver modules to govern hardware motor response dynamically based on vision data.',
      'Line 08 [Vision Pipeline]: Optimized image frames for rapid low-latency detection under variable lighting and road conditions.',
      'Line 09 [Project Outcome]: Delivered a fully functional embedded prototype combining vision AI with hardware speed regulation.',
      'Line 10 [Key Learnings]: Gained hands-on experience in edge AI optimization, micro-controller interfacing, and real-time vision pipelines.',
    ],
    tags: [
      { name: 'Python', icon: SiPython },
      { name: 'C++', icon: SiCplusplus },
      { name: 'YOLOv8', icon: Brain },
      { name: 'Computer Vision', icon: Brain },
      { name: 'Raspberry Pi', icon: SiRaspberrypi },
      { name: 'ESP32', icon: Cpu },
      { name: 'PlatformIO', icon: SiPlatformio },
    ],
    github: 'https://github.com/Shubham-Chowdhury',
    demo: '',
  },
  {
    id: 2,
    title: 'CallForRescue',
    category: 'Agentic AI & Evacuation Intelligence',
    summary:
      'An evacuation decision-support platform combining deterministic time-to-safety routing engines, Gemini-powered risk reasoning, and non-overridable safety verification.',
    image: '/projects/callforrescue.png',
    lines: [
      'Line 01 [System Goal]: Built an auditable evacuation planning platform converting versioned disaster scenarios into closure-aware evacuation plans.',
      'Line 02 [Deterministic Engines]: Engineered four core engines for hazard modeling (ENG-01), time-dependent routing (ENG-02), Time-to-Safety (ENG-03), and shelter allocation (ENG-04).',
      'Line 03 [Gemini Orchestration]: Integrated Gemini structured JSON proposals via the CHIEF orchestrator to surface risks, divisions, and tool priorities.',
      'Line 04 [Safety Gate]: Enforced an independent safety verification gate (AGT-07) and authorized official approval before any public briefing is published.',
      'Line 05 [Backend & Contracts]: Implemented a FastAPI backend with Pydantic v2 shared contracts, SQLite persistence, and schema-validated REST/SSE endpoints.',
      'Line 06 [Frontend Surfaces]: Built React 19 + MapLibre geospatial interfaces covering Command Workbench, Citizen PWA, and Field Ops offline reporting.',
      'Line 07 [Voice & Alerts]: Added an Exotel voice adapter and structured briefing generator with automatic deterministic fallback on validation errors.',
      'Line 08 [Benchmark Results]: Improved feasible evacuation assignments from 36.0% to 85.6% (+49.6 pp) on the coastal-cyclone-demo-v3 scenario with zero closure violations.',
      'Line 09 [Verification Suite]: Validated across pytest, mypy, ruff, Vitest, TypeScript typechecks, and Playwright end-to-end integration tests.',
      'Line 10 [Key Learnings]: Mastered contract-first multi-track architecture, deterministic-plus-LLM hybrid guardrails, and geospatial evacuation optimization.',
    ],
    tags: [
      { name: 'Python', icon: SiPython },
      { name: 'FastAPI', icon: SiFastapi },
      { name: 'React 19', icon: SiReact },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'Gemini API', icon: Brain },
      { name: 'MapLibre', icon: Map },
      { name: 'SQLite', icon: Database },
    ],
    github: 'https://github.com/Shubham-Chowdhury/CallForRescue',
    demo: '',
  },
  {
    id: 3,
    title: 'Hydra',
    category: 'Explainable Multi-Agent AI',
    summary:
      'An explainable multi-agent academic decision-support and admissions planning platform combining symbolic rule cores, NetworkX semantic graphs, A* search, and local ONNX embeddings.',
    image: '/projects/hydra.png',
    lines: [
      'Line 01 [System Goal]: Built an auditable academic decision-support platform separating verified institutional facts from probabilistic estimates.',
      'Line 02 [Three-State Eligibility]: Designed strict eligible, ineligible, and needs_review classification using a Three-Valued Logic requirement AST so missing facts never silently pass.',
      'Line 03 [Multi-Agent Council]: Orchestrated six specialized agents (Twin, Franchise, Oracle, Heist Planner, Simulator, Boss-Fight) under a 9-tier Central Referee.',
      'Line 04 [Heist Planner]: Implemented A* state-space search with an admissible h_max lower-bound heuristic to bridge missing entrance exams and prerequisites.',
      'Line 05 [Adversarial Stress Test]: Built the Simulator and Boss-Fight agents to run bounded Monte Carlo sampling and 6-attack hostile perturbation batteries.',
      'Line 06 [Neural Interest Decoder]: Added offline semantic interest matching via local fastembed (all-MiniLM-L6-v2 ONNX, 384-D) with a 128-D lexical hashing fallback.',
      'Line 07 [Digital Twin]: Engineered immutable SHA-256 fingerprinted TwinSnapshots normalizing grading scales across 5 completeness dimensions.',
      'Line 08 [Backend Architecture]: Structured a 13-layer FastAPI + Pydantic v2 + NetworkX + NumPy backend enforcing strict inward-only compile-time dependencies.',
      'Line 09 [Frontend & Verification]: Built a React 19 + TypeScript + Tailwind CSS UI and verified the system with 251 passing pytest tests and zero-error Vite builds.',
      'Line 10 [Key Learnings]: Deepened expertise in neuro-symbolic AI, multi-agent conflict arbitration, admissible graph heuristics, and auditable software design.',
    ],
    tags: [
      { name: 'Python', icon: SiPython },
      { name: 'FastAPI', icon: SiFastapi },
      { name: 'React 19', icon: SiReact },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
      { name: 'NetworkX', icon: Brain },
      { name: 'ONNX Runtime', icon: Cpu },
    ],
    github: 'https://github.com/Shubham-Chowdhury/Hydra',
    demo: '',
  },
];

export const Projects: React.FC = () => {
  const [expandedId, setExpandedId] = useState<number | null>(1);

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="projects" className="py-24 bg-black border-b border-zinc-800/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-400">
              <FolderGit2 className="w-3.5 h-3.5 text-zinc-300" />
              Featured Artifacts
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
              Featured Projects
            </h2>
          </div>

          <p className="text-xs text-zinc-400 max-w-xs leading-relaxed font-mono">
            * Real technical implementations with 10-line structured architecture breakdowns.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-8">
          {realProjects.map((project) => {
            const isExpanded = expandedId === project.id;
            return (
              <div
                key={project.id}
                className="p-6 sm:p-8 rounded-2xl bg-zinc-950 border border-zinc-800/90 hover:border-zinc-700 transition-all duration-300 flex flex-col justify-between space-y-6 group shadow-xl"
              >
                <div className="space-y-4">
                  
                  {/* Header Row */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider">
                      {project.category}
                    </span>
                    <span className="px-2.5 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[10px] text-zinc-400 font-mono">
                      Real Project
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl font-display font-bold text-white group-hover:text-zinc-200 transition-colors flex items-center justify-between gap-2">
                    <span>{project.title}</span>
                    <button
                      onClick={() => toggleExpand(project.id)}
                      className="p-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition-colors focus:outline-none text-xs flex items-center gap-1 font-mono font-normal"
                    >
                      {isExpanded ? (
                        <>
                          Hide Details <ChevronUp className="w-4 h-4" />
                        </>
                      ) : (
                        <>
                          Expand 10-Line Breakdown <ChevronDown className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </h3>

                  {/* Summary */}
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    {project.summary}
                  </p>

                  {/* Tech Stack Tags with Logos */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {project.tags.map((tag) => {
                      const TagIcon = tag.icon;
                      return (
                        <span
                          key={tag.name}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-[11px] font-mono text-zinc-300"
                        >
                          {TagIcon && <TagIcon className="w-3 h-3 text-zinc-400" />}
                          {tag.name}
                        </span>
                      );
                    })}
                  </div>

                  {/* Expanded 10-Line Technical Narrative */}
                  {isExpanded && (
                    <div className="mt-4 pt-4 border-t border-zinc-900/80 space-y-4 bg-zinc-900/40 p-4 rounded-xl border border-zinc-800/60 animate-in fade-in duration-200">
                      
                      {/* Project Screenshot */}
                      {project.image && (
                        <div className="relative w-full overflow-hidden rounded-xl border border-zinc-700/60 shadow-2xl group/img">
                          <img
                            src={project.image}
                            alt={`${project.title} dashboard screenshot`}
                            className="w-full h-auto object-cover transition-transform duration-500 group-hover/img:scale-[1.02]"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                          <div className="absolute bottom-3 left-3 flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded bg-black/70 backdrop-blur-sm border border-zinc-700/60 text-[10px] font-mono text-zinc-300">
                              📸 Project Preview
                            </span>
                          </div>
                        </div>
                      )}

                      <div className="text-xs font-mono text-zinc-300 font-semibold">
                        Technical Architecture & Implementation Story (10 Lines):
                      </div>
                      <div className="space-y-1.5 font-mono text-[11px] sm:text-xs text-zinc-300 leading-relaxed">
                        {project.lines.map((line, idx) => (
                          <div
                            key={idx}
                            className="p-2 rounded bg-black/60 border border-zinc-900 flex items-start gap-2"
                          >
                            <span className="text-zinc-500 shrink-0 font-bold">
                              {String(idx + 1).padStart(2, '0')}.
                            </span>
                            <span>{line}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                </div>

                {/* Card Footer Links */}
                <div className="pt-6 border-t border-zinc-900 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-400 hover:text-white transition-colors"
                      >
                        <SiGithub className="w-4 h-4" />
                        GitHub Repository
                      </a>
                    )}

                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-400 hover:text-white transition-colors"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                        Live Demo
                      </a>
                    )}
                  </div>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 group-hover:text-white group-hover:border-zinc-600 transition-all"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};


