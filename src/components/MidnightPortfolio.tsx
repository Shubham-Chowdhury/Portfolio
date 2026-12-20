import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import './midnight.css';

const GH = 'https://github.com/Shubham-Chowdhury';
const raw = 'https://raw.githubusercontent.com/Shubham-Chowdhury';
const projects = [
  {
    title: 'CallForRescue', type: 'AI · Geospatial systems', color: 'rescue',
    headline: 'When every minute matters.',
    description: 'A research prototype for auditable evacuation planning. Gemini proposes bounded plans; deterministic engines calculate feasible routes, deadlines and shelter allocations before independent verification.',
    metric: '36.0% → 85.6%', metricLabel: 'Feasible assignments in a repository simulation benchmark',
    qualifier: 'Identical post-disruption inputs; not field validation or lives saved.',
    image: raw + '/CallForRescue/main/docs/assets/screenshots/02-operational-map.png',
    alt: 'CallForRescue operational map interface',
    repo: 'CallForRescue', stack: ['Python', 'FastAPI', 'React', 'Gemini', 'MapLibre'],
    detail: 'Time-dependent routing · Capacity-constrained allocation · Independent safety gate · Human approval',
  },
  {
    title: 'Hydra', type: 'Explainable AI · Multi-agent systems', color: 'hydra',
    headline: 'Intelligence with a reason.',
    description: 'An academic decision-support and admissions planning prototype that combines deterministic eligibility rules, specialised agents, semantic matching and auditable reasoning.',
    metric: '6 specialised agents', metricLabel: 'Coordinated by a central referee',
    qualifier: 'Research prototype; demonstration programme catalogues are synthetic.',
    image: raw + '/Hydra/main/docs/screenshots/02_referee_synthesis.png',
    alt: 'Hydra central referee synthesis interface',
    repo: 'Hydra', stack: ['Python', 'FastAPI', 'React', 'NetworkX', 'ONNX'],
    detail: 'Three-state eligibility · A* pathway search · Monte Carlo simulation · Rule supremacy',
  },
  {
    title: 'SpeedSense AI', type: 'Edge AI · Computer vision', color: 'speed',
    headline: 'Vision meets hardware.',
    description: 'A traffic speed-sign detection prototype using YOLOv8, OpenCV and ESP32 communication to recognise and display speed limits.',
    metric: 'Camera → ESP32', metricLabel: 'A vision-to-hardware pipeline',
    qualifier: 'Prototype; automatic vehicle-speed control is listed as future scope in the public README.',
    image: '/projects/speedsense-ai.jpg', alt: 'SpeedSense AI project preview',
    repo: 'SpeedSense-EV', stack: ['Python', 'YOLOv8', 'OpenCV', 'ESP32'],
    detail: 'Live sign detection · Python processing · Microcontroller communication · OLED output',
  },
];

const capabilities = [
  { title: 'Applied intelligence', summary: 'Model outputs grounded in rules, verified inputs and explicit uncertainty.', tools: 'Gemini · YOLOv8 · ONNX · OpenCV', project: 'Hydra', focus: 'Reasoning and perception' },
  { title: 'Systems engineering', summary: 'APIs, domain boundaries, deterministic engines and reliable state.', tools: 'Python · FastAPI · Pydantic · SQLite', project: 'CallForRescue', focus: 'Infrastructure and correctness' },
  { title: 'Product engineering', summary: 'Interfaces that make complex systems understandable and usable.', tools: 'React · TypeScript · Vite · MapLibre', project: 'CallForRescue', focus: 'Experience and interaction' },
  { title: 'Algorithms & edge', summary: 'First-principles problem solving, graph traversal and hardware interfaces.', tools: 'C++ · STL · NetworkX · ESP32', project: 'SpeedSense-EV', focus: 'Computation and hardware' },
];

const credentials = [
  { title: 'Top 30 — CodeXtreme 4.0', issuer: 'iamneo / LPU · April 2026', image: '/certificates/codextreme-c.png' },
  { title: 'C++ Programming', issuer: 'GeeksforGeeks', image: '/certificates/gfg-cpp.png' },
  { title: 'Programming Fundamentals using Python — Part 1', issuer: 'Infosys Springboard · June 2026', image: '/certificates/python-part-1.png' },
  { title: 'Programming Fundamentals using Python — Part 2', issuer: 'Infosys Springboard · July 2026', image: '/certificates/python-part-2.png' },
];

function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.classList.add('in-view');
        observer.disconnect();
      }
    }, { threshold: 0.12 });
    el.classList.add('reveal-ready');
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={'reveal ' + className}>{children}</div>;
}

function Hero() {
  const video = useRef<HTMLVideoElement>(null);
  const [motion, setMotion] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setMotion(!query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);
  useEffect(() => {
    const el = video.current;
    if (!el) return;
    if (motion) void el.play().catch(() => setMotion(false));
    else el.pause();
  }, [motion]);
  return <section className="mc-hero" id="home" aria-label="Introduction">
    <div className="mc-film" aria-hidden="true">
      <img src="/hero-poster.png" alt="" fetchPriority="high" />
      {!failed && <video ref={video} muted loop playsInline preload="none" poster="/hero-poster.png" onError={() => setFailed(true)}><source src="/New-Hero.mp4" type="video/mp4" /></video>}
    </div>
    <div className="mc-hero-shade" />
    <div className="mc-hero-copy">
      <p className="mc-kicker">AI &amp; software engineering</p>
      <h1>Shubham<br/><span>Chowdhury.</span></h1>
      <p className="mc-hero-sub">I build intelligent systems that make complex problems worth solving.</p>
      <div className="mc-actions"><a className="mc-button primary" href="#projects">Explore my work <span aria-hidden="true">↘</span></a><a className="mc-button secondary" href="/Shubham-Chowdhury-CV.pdf" download>Download CV</a></div>
    </div>
    <div className="mc-hero-bottom"><a href="#about">Scroll to discover <span aria-hidden="true">↓</span></a>{!failed && <button onClick={() => setMotion(v => !v)} aria-pressed={motion}>{motion ? 'Pause film' : 'Play film'}</button>}</div>
  </section>;
}

function ProjectImage({ src, alt }: { src: string; alt: string }) {
  const [error, setError] = useState(false);
  return error ? <div className="mc-image-fallback">Project preview unavailable</div> : <img src={src} alt={alt} loading="lazy" decoding="async" onError={() => setError(true)} />;
}

function Portrait() {
  const [fallback, setFallback] = useState(false);
  return <figure className="mc-portrait"><img src={fallback ? '/shubham.png' : '/portrait-natural.webp'} alt="Portrait of Shubham Chowdhury" loading="lazy" onError={() => setFallback(true)} /><figcaption>Shubham Chowdhury · LPU</figcaption></figure>;
}

export default function MidnightPortfolio() {
  const [active, setActive] = useState(0);
  return <div className="mc">
    <a className="mc-skip" href="#about">Skip to content</a>
    <header className="mc-nav"><a className="mc-wordmark" href="#home" aria-label="Shubham Chowdhury home">SC<span>.</span></a><nav aria-label="Main navigation"><a href="#about">About</a><a href="#projects">Work</a><a href="#techstack">Expertise</a><a href="#education">Journey</a></nav><a className="mc-nav-contact" href="#contact">Contact <span aria-hidden="true">↗</span></a></header>
    <main>
      <Hero />
      <section id="about" className="mc-section mc-about">
        <Reveal className="mc-about-grid">
          <div className="mc-about-copy"><p className="mc-kicker">About me</p><h2>Curiosity.<br/>Then <em>engineering.</em></h2><p className="mc-lead">I'm Shubham, a B.Tech CSE student specialising in AI &amp; ML at Lovely Professional University.</p><p>I’m drawn to systems that have to do more than produce an answer. From explainable academic guidance with Hydra to evacuation simulation with CallForRescue and computer vision with SpeedSense AI, I explore how intelligence, algorithms and software can work together.</p><p>I want the things I make to have both character and substance: thoughtful interfaces, explainable decisions and engineering that holds up under scrutiny.</p><a className="mc-text-link" href="#projects">See the work behind the words <span aria-hidden="true">↘</span></a></div>
          <Portrait />
        </Reveal>
      </section>
      <section id="projects" className="mc-section mc-projects">
        <Reveal><div className="mc-section-head"><div><p className="mc-kicker">Selected work</p><h2>Ideas into<br/><em>systems.</em></h2></div><p>Three projects across applied intelligence, safety-focused simulation and embedded computer vision.</p></div></Reveal>
        {projects.map(project => <Reveal key={project.repo} className={'mc-project ' + project.color}><article><div className="mc-project-visual"><ProjectImage src={project.image} alt={project.alt} /></div><div className="mc-project-content"><p className="mc-kicker">{project.type}</p><h3>{project.title}</h3><p className="mc-project-headline">{project.headline}</p><p>{project.description}</p><div className="mc-evidence"><strong>{project.metric}</strong><span>{project.metricLabel}</span><small>{project.qualifier}</small></div><details><summary>Engineering details</summary><p>{project.detail}</p><p>{project.stack.join(' · ')}</p></details><a className="mc-text-link" href={GH + '/' + project.repo} target="_blank" rel="noreferrer">Explore repository <span aria-hidden="true">↗</span></a></div></article></Reveal>)}
        <a className="mc-text-link" href={GH + '?tab=repositories'} target="_blank" rel="noreferrer">Browse all public projects <span aria-hidden="true">↗</span></a>
      </section>
      <section id="techstack" className="mc-section mc-expertise">
        <Reveal><p className="mc-kicker">Expertise</p><h2>Not just tools.<br/><em>How I use them.</em></h2></Reveal>
        <Reveal className="mc-cap-grid"><div className="mc-cap-list" aria-label="Engineering capabilities">{capabilities.map((cap, i) => <button key={cap.title} className={i === active ? 'selected' : ''} aria-pressed={i === active} onClick={() => setActive(i)}><span>{cap.title}</span><span aria-hidden="true">↗</span></button>)}</div><div className="mc-cap-detail" aria-live="polite"><p className="mc-kicker">{capabilities[active].focus}</p><h3>{capabilities[active].title}</h3><p>{capabilities[active].summary}</p><div className="mc-toolset">{capabilities[active].tools.split(' · ').map(tool => <span key={tool}>{tool}</span>)}</div><a href={GH + '/' + capabilities[active].project} target="_blank" rel="noreferrer" className="mc-text-link">See it in practice <span aria-hidden="true">↗</span></a></div></Reveal>
      </section>
      <section id="education" className="mc-section mc-journey">
        <Reveal><p className="mc-kicker">Academic journey</p><h2>Built on<br/><em>fundamentals.</em></h2></Reveal>
        <Reveal className="mc-education-grid"><div className="mc-academic-stat"><strong>9.29</strong><span>CGPA · as listed on the previous portfolio</span></div><div className="mc-timeline"><div><time>2025 – Present</time><h3>Lovely Professional University</h3><p>B.Tech Computer Science &amp; Engineering · AI &amp; ML</p></div><div><time>2023 – 2024</time><h3>KV NFR Maligaon · Class XII</h3><p>85.7%</p></div><div><time>2021 – 2022</time><h3>KV NFR Maligaon · Class X</h3><p>92.2%</p></div></div></Reveal>
        <Reveal className="mc-learning" ><div id="dsajourney"><h3>Always learning.</h3><p>Data structures, algorithms, object-oriented programming, operating systems and databases.</p><a className="mc-text-link" href={GH + '/DSA_CPP'} target="_blank" rel="noreferrer">Explore C++ practice <span aria-hidden="true">↗</span></a></div><div><h3>Open-source activity</h3><p>Explore real repositories and their commit history, without relying on an unstable third-party activity image.</p><a className="mc-text-link" href={GH} target="_blank" rel="noreferrer">View GitHub contributions <span aria-hidden="true">↗</span></a></div></Reveal>
      </section>
      <section id="achievements" className="mc-section mc-credentials">
        <Reveal><div className="mc-section-head"><div><p className="mc-kicker">Recognition</p><h2>Milestones.</h2></div><p>Selected credentials from my existing portfolio.</p></div></Reveal>
        <Reveal className="mc-credential-list">{credentials.map(cert => <a key={cert.title} href={cert.image} target="_blank" rel="noreferrer"><span><strong>{cert.title}</strong><small>{cert.issuer}</small></span><span aria-hidden="true">↗</span></a>)}</Reveal>
      </section>
      <footer id="contact" className="mc-section mc-footer">
        <Reveal><p className="mc-kicker">Contact</p><h2>Let's build<br/><em>something real.</em></h2><p>Open to engineering opportunities, AI projects and technical collaborations.</p><div className="mc-actions"><a className="mc-button primary" href="mailto:laptop.sc.me@gmail.com">Say hello <span aria-hidden="true">↗</span></a><a className="mc-button secondary" href={GH} target="_blank" rel="noreferrer">GitHub</a><a className="mc-button secondary" href="https://linkedin.com/in/shubham-141013-chowdhury" target="_blank" rel="noreferrer">LinkedIn</a></div></Reveal><div className="mc-footer-bottom"><span>© {new Date().getFullYear()} Shubham Chowdhury</span><a href="#home">Back to top ↑</a></div>
      </footer>
    </main>
  </div>;
}
