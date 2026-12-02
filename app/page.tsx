 "use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  Sparkles, BrainCircuit, Code2, Database, Cloud, MapPin, ExternalLink,
  ChevronDown, Download, Send, Terminal, Layers3, Cpu
} from "lucide-react";

const projects = [
  {
    number: "01", name: "AutoCare AI", type: "AI · AUTOMOTIVE",
    year: "2025", accent: "violet",
    description: "An intelligent automotive care experience designed around the BMW India ownership journey.",
    details: "Built AI-powered diagnostics, maintenance recommendations and customer support using retrieval-augmented generation and LangChain.",
    stack: ["Python", "RAG", "Ollama", "React.js", "LangChain"],
    mark: "AUTO / INTELLIGENCE", icon: "◈"
  },
  {
    number: "02", name: "Shop Near U", type: "FULL STACK · HYPERLOCAL",
    year: "2025", accent: "pink",
    description: "Bringing neighbourhood commerce closer by connecting customers with local stores.",
    details: "Created customer and vendor portals with nearby shop discovery, location-based recommendations, live inventory and stock updates.",
    stack: ["FastAPI", "Next.js", "Tailwind CSS", "Google Maps API"],
    mark: "LOCAL / CONNECTED", icon: "⌖"
  },
  {
    number: "03", name: "911", type: "AI · EMERGENCY RESPONSE",
    year: "2026", accent: "orange",
    description: "A smarter emergency response system that prioritizes urgency, not just call order.",
    details: "Designed AI-assisted incident analysis to extract actionable insights, prioritize crisis severity and coordinate dispatch through real-time mapping.",
    stack: ["FastAPI", "Next.js", "Google Maps API"],
    mark: "RESPONSE / PRIORITY", icon: "✳"
  },
  {
    number: "04", name: "OptiPilot", type: "CLOUD · INTELLIGENT SYSTEMS",
    year: "2026", accent: "cyan",
    description: "Predictive autoscaling for cloud-native workloads and Kubernetes environments.",
    details: "Combined traffic forecasting, monitoring and operational controls to support more efficient workload management and resource scaling.",
    stack: ["Python", "Go", "Next.js", "Kubernetes", "Docker"],
    mark: "CLOUD / OPTIMIZED", icon: "⌘"
  }
];

const skills = [
  { label: "AI & LLM", items: ["RAG", "LangChain", "Ollama", "LLM workflows"], icon: BrainCircuit },
  { label: "DEVELOPMENT", items: ["Python", "FastAPI", "React.js", "Next.js"], icon: Code2 },
  { label: "DATA", items: ["SQL", "Pandas", "NumPy", "Matplotlib"], icon: Database },
  { label: "CLOUD & TOOLS", items: ["Docker", "Kubernetes", "Go", "GitHub Actions"], icon: Cloud }
];

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }
};

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState("01");

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <div className="noise" />
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <nav className="nav shell">
        <a className="brand" href="#home" onClick={closeMenu}>A<span>.</span></a>
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          {["About", "Work", "Skills", "Journey", "Contact"].map((item) =>
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
          )}
        </div>
        <a className="nav-cta" href="#contact">LET&apos;S TALK <ArrowUpRight size={14} /></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      <section className="hero shell" id="home">
        <div className="hero-copy">
          <motion.div className="eyebrow" initial={{ opacity: 0, x: -15 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .2 }}>
            <span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES <span className="eyebrow-line" />
          </motion.div>
          <motion.p className="hero-kicker" initial="hidden" animate="visible" variants={reveal}>HELLO, I&apos;M ANNET A</motion.p>
          <motion.h1 initial="hidden" animate="visible" variants={reveal} transition={{ delay: .1 }}>
            I turn <span className="serif-word">ideas</span><br />into <span className="gradient-word">intelligence.</span>
          </motion.h1>
          <motion.p className="hero-desc" initial="hidden" animate="visible" variants={reveal} transition={{ delay: .2 }}>
            AI & Data Science Engineer crafting thoughtful digital products, intelligent systems and experiences that solve real-world problems.
          </motion.p>
          <motion.div className="hero-actions" initial="hidden" animate="visible" variants={reveal} transition={{ delay: .3 }}>
            <a className="button button-primary" href="#work">EXPLORE MY WORK <ArrowUpRight size={16} /></a>
            <a className="button button-ghost" href="/annet-resume.pdf" target="_blank" rel="noreferrer"><Download size={15} /> VIEW RESUME</a>
          </motion.div>
          <motion.div className="hero-foot" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .8 }}>
            <span><MapPin size={13} /> CHENNAI, INDIA</span><span className="hero-foot-sep" /><span>AI / FULL-STACK / BUILDER</span>
          </motion.div>
        </div>
        <motion.div className="hero-art" initial={{ opacity: 0, scale: .88, rotate: -8 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1, delay: .25 }}>
          <div className="orbit orbit-a" /><div className="orbit orbit-b" /><div className="orbit orbit-c" />
          <div className="art-core">
            <div className="core-grid" />
            <div className="core-symbol"><span> A </span><i>✳</i></div>
            <div className="core-caption">CURIOSITY → CREATION</div>
          </div>
          <div className="floating-chip chip-ai"><Sparkles size={14} /> AI THINKING</div>
          <div className="floating-chip chip-code"><Terminal size={14} /> BUILDING</div>
          <div className="floating-chip chip-data"><Cpu size={14} /> DATA-DRIVEN</div>
          <div className="art-index">FIG. 001 — THE BUILDER</div>
        </motion.div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDownRight size={16} /></a>
      </section>

      <section className="intro-strip">
        <div className="shell strip-inner">
          <span>CURIOUS BY NATURE</span><b>✳</b><span>BUILDER BY CHOICE</span><b>✳</b><span>ENGINEERED TO EXPLORE</span>
        </div>
      </section>

      <section className="section shell about-section" id="about">
        <motion.div className="section-heading" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
          <span className="section-no">01 / ABOUT</span><span className="section-rule" /><span className="section-note">A LITTLE CONTEXT</span>
        </motion.div>
        <div className="about-grid">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
            More than code.<br /><span className="muted-serif">A way to make</span><br /><span className="gradient-word">things matter.</span>
          </motion.h2>
          <motion.div className="about-text" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
            <p className="lead">I&apos;m an Artificial Intelligence and Data Science undergraduate at <strong>SRM Valliammai Engineering College</strong>, driven by the challenge of turning complex ideas into useful technology.</p>
            <p>I enjoy working across AI, backend engineering and modern web development. From RAG-powered assistants to location-aware platforms and cloud-native systems, I love taking an idea from a rough sketch to a working product.</p>
            <div className="about-facts">
              <div><strong>8.55</strong><span>CGPA · UP TO 6TH SEM</span></div>
              <div><strong>100+</strong><span>LEETCODE PROBLEMS</span></div>
              <div><strong>2027</strong><span>GRADUATING</span></div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section work-section" id="work">
        <div className="shell">
          <motion.div className="section-heading" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
            <span className="section-no">02 / SELECTED WORK</span><span className="section-rule" /><span className="section-note">IDEAS MADE REAL</span>
          </motion.div>
          <div className="work-intro">
            <h2>Selected <span className="muted-serif">work</span><span className="gradient-word">.</span></h2>
            <p>A few experiments, challenges and ideas I&apos;ve shaped into working systems.</p>
          </div>
          <div className="project-list">
            {projects.map((project) => (
              <motion.article key={project.number} className={`project-row ${activeProject === project.number ? "active" : ""} ${project.accent}`}
                onMouseEnter={() => setActiveProject(project.number)} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
                <button className="project-main" onClick={() => setActiveProject(activeProject === project.number ? "" : project.number)}>
                  <span className="project-number">{project.number}</span>
                  <span className="project-title-wrap"><span className="project-type">{project.type}</span><span className="project-title">{project.name}</span></span>
                  <span className="project-year">{project.year}</span>
                  <span className="project-open"><ArrowUpRight size={21} /></span>
                </button>
                <div className="project-expand">
                  <div className="project-visual"><div className="visual-orb" /><span>{project.mark}</span><strong>{project.icon}</strong><small>ANNET / PROJECT {project.number}</small></div>
                  <div className="project-info"><p className="project-description">{project.description}</p><p className="project-details">{project.details}</p>
                    <div className="stack-list">{project.stack.map(s => <span key={s}>{s}</span>)}</div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
          <p className="project-footnote"><Sparkles size={14} /> PROJECT DETAILS REFLECT PERSONAL DEVELOPMENT WORK. SOURCE LINKS CAN BE ADDED WHEN REPOSITORIES ARE PUBLIC.</p>
        </div>
      </section>

      <section className="section shell skills-section" id="skills">
        <motion.div className="section-heading" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
          <span className="section-no">03 / TOOLKIT</span><span className="section-rule" /><span className="section-note">THINGS I WORK WITH</span>
        </motion.div>
        <div className="skills-header"><h2>My creative <span className="muted-serif">toolbox.</span></h2><p>Technology is a toolkit. The real skill is knowing what to build with it.</p></div>
        <div className="skills-grid">
          {skills.map((group, i) => {
            const Icon = group.icon;
            return <motion.div className="skill-card" key={group.label} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal} transition={{ delay: i * .08 }}>
              <div className="skill-card-top"><Icon size={20} /><span>0{i + 1}</span></div><h3>{group.label}</h3>
              <div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div>
            </motion.div>;
          })}
        </div>
      </section>

      <section className="section journey-section" id="journey">
        <div className="shell">
          <motion.div className="section-heading" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
            <span className="section-no">04 / THE JOURNEY</span><span className="section-rule" /><span className="section-note">ALWAYS IN PROGRESS</span>
          </motion.div>
          <div className="journey-grid">
            <h2>Learning.<br /><span className="muted-serif">Building.</span><br /><span className="gradient-word">Becoming.</span></h2>
            <div className="timeline">
              <div className="timeline-item"><span className="timeline-date">JUN — JUL 2026</span><div><h3>AI Integration & Intelligent Systems Intern</h3><p>SecForgTek Solutions · Salem, India</p><p className="timeline-detail">Worked on a cybersecurity career guidance platform and an AI-powered voice assistant using React, Next.js, FastAPI, MongoDB, Groq and LLaMA.</p></div></div>
              <div className="timeline-item"><span className="timeline-date">2023 — 2027</span><div><h3>B.Tech · Artificial Intelligence & Data Science</h3><p>SRM Valliammai Engineering College · Chennai</p><p className="timeline-detail">Building foundations in computing, data and intelligent systems while learning through hands-on projects.</p></div></div>
              <div className="timeline-item"><span className="timeline-date">ALWAYS</span><div><h3>Learning in public, building with purpose</h3><p>Problem solving · Hackathons · Technical events</p><p className="timeline-detail">100+ LeetCode problems, HackerRank Python and SQL badges, and inter-college technical event achievements.</p></div></div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="shell contact-inner">
          <div className="contact-orbit"><div /><div /><div /><span>LET&apos;S<br />CREATE</span></div>
          <div className="contact-copy"><span className="section-no">05 / YOUR TURN</span><h2>Have a good<br /><span className="muted-serif">idea?</span> Let&apos;s<br /><span className="gradient-word">make it real.</span></h2>
            <p>Open to opportunities, collaborations and conversations about building meaningful technology.</p>
            <a className="button button-primary" href="mailto:annetraj2005@gmail.com">SAY HELLO <Send size={15} /></a>
          </div>
          <div className="contact-bottom"><a href="mailto:annetraj2005@gmail.com"><Mail size={15} /> annetraj2005@gmail.com</a><div className="socials"><a href="https://linkedin.com/in/annetraj" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a><a href="https://github.com/annet2005" target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a></div><span>DESIGNED & BUILT BY ANNET A · 2026</span></div>
        </div>
      </section>
      <footer className="footer shell"><a className="brand" href="#home">A<span>.</span></a><span>MADE OF CURIOSITY, CODE & COFFEE.</span><a href="#home">BACK TO TOP ↑</a></footer>
    </main>
  );
}
