import { useEffect, useState } from "react";
import {
  Activity, ChevronDown, ChevronRight, Code2, FileCode2, FileJson,
  FileText, Folder, FolderOpen, Mail, Menu, Search,
  Settings, Terminal, X, PanelBottom, UserRound, BriefcaseBusiness,
  GraduationCap, Wrench, ExternalLink, Copy, Check
} from "lucide-react";

const github = "https://github.com/chokshidhruv10";
const linkedin = "https://www.linkedin.com/in/dhruv-chokshi-b226b5332/";
const email = "mpdhruvchokshi000692@gmail.com";

const projects = [
  {
    number: "01",
    title: "E-Commerce Website",
    description: "An e-commerce application for browsing products and shopping online.",
    tech: ["React", "JavaScript", "CSS"],
    github: "https://github.com/chokshidhruv10/dhruv-ecommerce",
    file: "ecommerce.jsx",
  },
  {
    number: "02",
    title: "Student Management System",
    description: "A student management application built with Flask to manage student records and information.",
    tech: ["Python", "Flask", "HTML", "CSS"],
    github: "https://github.com/chokshidhruv10/student-management-flask",
    file: "student-management.py",
  },
  {
    number: "03",
    title: "Restaurant Website",
    description: "A website project for a restaurant, showcasing its information and offerings.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/chokshidhruv10/myrestaurant.com",
    file: "restaurant.html",
  },
];

const skillGroups = [
  { title: "Frontend Development", skills: ["HTML", "CSS", "JavaScript", "React.js", "Tailwind CSS"] },
  { title: "Backend Development", skills: ["Node.js", "Express.js", "Python", "Flask"] },
  { title: "Database", skills: ["MongoDB", "MySQL"] },
  { title: "Programming & Tools", skills: ["Java", "Git", "GitHub", "Data Structures & Algorithms"] },
];

const files = [
  { id: "welcome", name: "welcome.jsx", type: "react", group: "portfolio" },
  { id: "about", name: "about.md", type: "markdown", group: "portfolio" },
  { id: "skills", name: "skills.json", type: "json", group: "portfolio" },
  { id: "experience", name: "journey.md", type: "markdown", group: "portfolio" },
  ...projects.map((project) => ({ id: project.file, name: project.file, type: project.file.endsWith(".py") ? "python" : project.file.endsWith(".html") ? "html" : "react", group: "projects" })),
  { id: "contact", name: "contact.jsx", type: "react", group: "portfolio" },
];

function FileIcon({ type, size = 15 }) {
  if (type === "json") return <FileJson size={size} className="file-json" />;
  if (type === "markdown") return <FileText size={size} className="file-md" />;
  if (type === "python") return <Code2 size={size} className="file-python" />;
  if (type === "html") return <Code2 size={size} className="file-html" />;
  return <FileCode2 size={size} className="file-react" />;
}

function App() {
  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return undefined;

    const interactive = "a, button, .hero-code-card, .markdown-card, .project-code-block, .journey-list article, .json-tags span";
    const move = (event) => {
      document.documentElement.style.setProperty("--pointer-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--pointer-y", `${event.clientY}px`);
    };
    const enter = (event) => {
      if (event.target.closest(interactive)) document.body.classList.add("pointer-over-interactive");
    };
    const leave = (event) => {
      if (event.target.closest(interactive) && !event.relatedTarget?.closest?.(interactive)) {
        document.body.classList.remove("pointer-over-interactive");
      }
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", enter);
    document.addEventListener("pointerout", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", enter);
      document.removeEventListener("pointerout", leave);
      document.body.classList.remove("pointer-over-interactive");
    };
  }, []);
  const [activeFile, setActiveFile] = useState("welcome");
  const [openFiles, setOpenFiles] = useState(["welcome"]);
  const [activeRail, setActiveRail] = useState("explorer");
  const [terminalOpen, setTerminalOpen] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState({ portfolio: true, projects: true });

  const currentFile = files.find((file) => file.id === activeFile) || files[0];
  const openFile = (id) => {
    setActiveFile(id);
    setOpenFiles((current) => current.includes(id) ? current : [...current, id]);
    setMobileMenu(false);
  };
  const closeFile = (event, id) => {
    event.stopPropagation();
    const remaining = openFiles.filter((file) => file !== id);
    setOpenFiles(remaining.length ? remaining : ["welcome"]);
    if (activeFile === id) setActiveFile(remaining.at(-1) || "welcome");
  };

  const renderEditor = () => {
    if (activeFile === "welcome") return <WelcomeEditor onOpen={openFile} />;
    if (activeFile === "about") return <AboutEditor />;
    if (activeFile === "skills") return <SkillsEditor />;
    if (activeFile === "experience") return <JourneyEditor />;
    if (activeFile === "contact") return <ContactEditor onCopy={() => { navigator.clipboard?.writeText(email); setCopied(true); setTimeout(() => setCopied(false), 1600); }} copied={copied} />;
    const project = projects.find((item) => item.file === activeFile);
    return project ? <ProjectEditor project={project} /> : <WelcomeEditor onOpen={openFile} />;
  };

  return (
    <div className="ide-shell">
      <div className="custom-pointer" aria-hidden="true"><span /></div>
      <header className="titlebar">
        <div className="titlebar-left"><span className="app-mark"><Code2 size={15} /></span><span className="app-title">Visual Studio Code</span><nav className="top-menu"><span>File</span><span>Edit</span><span>Selection</span><span>View</span><span>Go</span><span>Run</span><span>Terminal</span><span>Help</span></nav></div>
        <div className="window-title">dhruv-portfolio — Visual Studio Code</div>
        <div className="titlebar-right"><span className="window-dot red"/><span className="window-dot yellow"/><span className="window-dot green"/></div>
      </header>

      <div className="workspace">
        <aside className="activity-bar">
          <button className={activeRail === "explorer" ? "rail-button selected" : "rail-button"} onClick={() => { setActiveRail("explorer"); setSidebarOpen(!sidebarOpen); }} aria-label="Explorer"><FilesGlyph /></button>
          <button className={activeRail === "search" ? "rail-button selected" : "rail-button"} onClick={() => { setActiveRail("search"); setSidebarOpen(true); }} aria-label="Search"><Search /></button>
          <button className={activeRail === "source" ? "rail-button selected" : "rail-button"} onClick={() => { setActiveRail("source"); setSidebarOpen(true); }} aria-label="Source control"><Activity /></button>
          <div className="rail-spacer" />
          <a className="rail-button" href={github} target="_blank" rel="noreferrer" aria-label="GitHub"><Code2 /></a>
          <button className="rail-button" onClick={() => setActiveRail("settings")} aria-label="Settings"><Settings /></button>
        </aside>

        {sidebarOpen && <aside className="explorer-sidebar">
          <div className="sidebar-heading"><span>{activeRail === "search" ? "SEARCH" : activeRail === "source" ? "SOURCE CONTROL" : activeRail === "settings" ? "SETTINGS" : "EXPLORER"}</span><button onClick={() => setSidebarOpen(false)} aria-label="Close sidebar"><X size={14}/></button></div>
          {activeRail === "explorer" ? <>
            <div className="tree-root"><ChevronDown size={14}/><span>DHruv-PORTFOLIO</span><span className="tree-actions">···</span></div>
            <div className="tree-group">
              <button className="tree-folder" onClick={() => setExpanded((s) => ({ ...s, portfolio: !s.portfolio }))}>{expanded.portfolio ? <ChevronDown/> : <ChevronRight/>}{expanded.portfolio ? <FolderOpen/> : <Folder/>}<span>portfolio</span></button>
              {expanded.portfolio && files.filter((file) => file.group === "portfolio").map((file) => <button key={file.id} className={`tree-file ${activeFile === file.id ? "active" : ""}`} onClick={() => openFile(file.id)}><FileIcon type={file.type}/><span>{file.name}</span></button>)}
              <button className="tree-folder" onClick={() => setExpanded((s) => ({ ...s, projects: !s.projects }))}>{expanded.projects ? <ChevronDown/> : <ChevronRight/>}{expanded.projects ? <FolderOpen/> : <Folder/>}<span>projects</span></button>
              {expanded.projects && files.filter((file) => file.group === "projects").map((file) => <button key={file.id} className={`tree-file nested ${activeFile === file.id ? "active" : ""}`} onClick={() => openFile(file.id)}><FileIcon type={file.type}/><span>{file.name}</span></button>)}
              <button className="tree-file root-file" onClick={() => openFile("contact")}><FileIcon type="react"/><span>contact.jsx</span></button>
            </div>
            <div className="sidebar-section"><span>OUTLINE</span><ChevronRight size={13}/></div>
            <div className="sidebar-section"><span>TIMELINE</span><ChevronRight size={13}/></div>
          </> : <div className="sidebar-message">{activeRail === "search" ? <><Search size={20}/><p>Search this portfolio</p><input placeholder="Search files" onChange={(e) => { const match = files.find((f) => f.name.toLowerCase().includes(e.target.value.toLowerCase())); if (match && e.target.value) openFile(match.id); }}/></> : activeRail === "source" ? <><Activity size={20}/><p>Portfolio source control</p><small>Explore the project files in the Explorer.</small></> : <><Settings size={20}/><p>Editor settings</p><small>A portfolio inspired by VS Code.</small></>}</div>}
        </aside>}

        <main className="editor-area">
          <div className="tabbar">
            <div className="tabs-scroll">{openFiles.map((id) => { const file = files.find((f) => f.id === id) || files[0]; return <button key={id} className={`editor-tab ${activeFile === id ? "active" : ""}`} onClick={() => setActiveFile(id)}><FileIcon type={file.type}/><span>{file.name}</span><span className="tab-close" onClick={(e) => closeFile(e, id)}><X size={13}/></span></button>; })}</div>
            <div className="tab-actions"><button onClick={() => setTerminalOpen(!terminalOpen)} title="Toggle terminal"><PanelBottom size={15}/></button><button onClick={() => setSidebarOpen(!sidebarOpen)} title="Toggle explorer"><Menu size={15}/></button></div>
          </div>
          <div className="breadcrumbs"><span>portfolio</span><ChevronRight size={12}/><FileIcon type={currentFile.type} size={13}/><span>{currentFile.name}</span><span className="crumb-right">{currentFile.type === "react" ? "JSX" : currentFile.type.toUpperCase()}</span></div>
          <section className="code-editor" key={activeFile}>
            <div className="line-numbers" aria-hidden="true">{Array.from({ length: activeFile === "welcome" ? 29 : activeFile.endsWith(".jsx") ? 18 : activeFile === "skills" ? 25 : 20 }, (_, i) => <span key={i}>{i + 1}</span>)}</div>
            <div className="editor-content">{renderEditor()}</div>
          </section>
          {terminalOpen && <section className="terminal-panel">
            <div className="terminal-tabs"><span className="active">TERMINAL</span><span>OUTPUT</span><span>DEBUG CONSOLE</span><span>PROBLEMS</span><button onClick={() => setTerminalOpen(false)} aria-label="Close terminal"><X size={14}/></button></div>
            <div className="terminal-content"><div><span className="terminal-prompt">dhruv@portfolio</span><span className="terminal-path"> ~/dhruv-portfolio</span><span className="terminal-dollar"> $</span> <span>npm run dev</span></div><p className="terminal-muted">VITE v8.3.5&nbsp; ready in 420 ms</p><p><span className="terminal-green">➜</span> <span className="terminal-label">Local:</span> <span>http://localhost:5173/</span></p><p className="terminal-muted">Ready to explore. Select a file from the Explorer.</p></div>
          </section>}
        </main>
      </div>
      <footer className="statusbar"><div className="status-left"><span><Code2 size={12}/> main*</span><span>⌁ 0</span><span>✓ 0</span><span className="status-live">● Available for opportunities</span></div><div className="status-right"><span>Ln 1, Col 1</span><span>Spaces: 2</span><span>UTF-8</span><span>{currentFile.type === "react" ? "JavaScript JSX" : currentFile.type === "json" ? "JSON" : currentFile.type === "python" ? "Python" : currentFile.type === "html" ? "HTML" : "Markdown"}</span><span>Prettier</span><span>🔔</span></div></footer>
    </div>
  );
}

function FilesGlyph() { return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3.5h10l5 5v12H4z"/><path d="M14 3.5v5h5M8 13h7M8 17h7"/></svg>; }

function WelcomeEditor({ onOpen }) {
  return <div className="welcome-editor">
    <div className="welcome-copy"><h1>Hey, I'm <span>Dhruv Chokshi</span><span className="cursor">_</span></h1><p className="hero-role">Computer Science Student <span className="role-divider">|</span> Aspiring Developer</p><p className="hero-intro">I enjoy building for the web, exploring new technologies, and solving problems one line of code at a time. I'm currently focused on MERN stack development and strengthening my DSA fundamentals with Java.</p><div className="editor-cta"><button className="solid-cta" onClick={() => onOpen("ecommerce.jsx")}> <Code2 size={15}/> Explore projects</button><button className="ghost-cta" onClick={() => onOpen("contact")}> <Mail size={15}/> Get in touch</button></div><div className="quick-links"><a href={github} target="_blank" rel="noreferrer"><Code2 size={15}/> GitHub <ExternalLink size={11}/></a><a href={linkedin} target="_blank" rel="noreferrer"><BriefcaseBusiness size={15}/> LinkedIn <ExternalLink size={11}/></a><a href={`mailto:${email}`}><Mail size={15}/> Email <ExternalLink size={11}/></a></div></div>
    <div className="hero-code-card"><div className="mini-window"><span/><span/><span/><small>developer.js</small></div><pre><span className="syntax-purple">const</span> <span className="syntax-blue">developer</span> = {'{'}{"\n"}<span className="syntax-cyan">  name</span>: <span className="syntax-orange">"Dhruv Chokshi"</span>,{"\n"}<span className="syntax-cyan">  role</span>: <span className="syntax-orange">"Aspiring Developer"</span>,{"\n"}<span className="syntax-cyan">  learning</span>: [<span className="syntax-orange">"MERN"</span>, <span className="syntax-orange">"DSA"</span>],{"\n"}<span className="syntax-cyan">  passion</span>: <span className="syntax-orange">"Building things"</span>,{"\n"}<span className="syntax-cyan">  available</span>: <span className="syntax-purple">true</span>{"\n"}{'}'};</pre><div className="code-card-foot"><span className="tiny-green-dot"/> Open to opportunities</div></div>
    <div className="welcome-bottom"><div><span className="bottom-label">CURRENT FOCUS</span><strong>MERN Stack + Java DSA</strong></div><div><span className="bottom-label">BASED ON</span><strong>Curiosity &amp; clean code</strong></div><div><span className="bottom-label">STATUS</span><strong><i className="tiny-green-dot"/> Always learning</strong></div></div>
  </div>;
}

function AboutEditor() { return <div className="document-editor"><h1><span className="md-hash">#</span> About Me</h1><p className="md-lead">Computer Science student with a passion for technology and development.</p><p>I'm currently pursuing my <strong>Computer Science Engineering</strong> degree and continuously improving my programming and development skills.</p><p>I enjoy web development, problem solving, and building practical projects that help me learn new technologies.</p><p>My current focus is on <strong className="inline-accent">MERN stack development</strong> and strengthening my <strong className="inline-accent">DSA fundamentals using Java</strong>.</p><div className="markdown-card"><div className="markdown-card-title"><GraduationCap size={16}/> EDUCATION</div><h3>Computer Science Engineering</h3><p>Bachelor's Degree · Currently Pursuing</p><span className="inline-status">● Currently studying</span></div></div>; }

function SkillsEditor() { return <div className="document-editor"><h1><span className="syntax-purple">const</span> skills = <span className="syntax-orange">{'{'}</span></h1>{skillGroups.map((group) => <div className="skill-json-group" key={group.title}><h3><span className="syntax-cyan">"{group.title}"</span><span className="syntax-muted">: [</span></h3><div className="json-tags">{group.skills.map((skill) => <span key={skill}><i>"</i>{skill}<i>"</i></span>)}</div><span className="syntax-muted">],</span></div>)}<div className="syntax-orange json-close">{'}'};</div><p className="doc-footer-note">// Always learning something new.</p></div>; }

function JourneyEditor() { return <div className="document-editor"><h1><span className="md-hash">#</span> My Journey</h1><div className="journey-list"><article><span className="journey-icon"><GraduationCap size={17}/></span><div><small>EDUCATION</small><h3>Computer Science Engineering</h3><p>Currently pursuing a Bachelor's degree in Computer Science Engineering.</p></div></article><article><span className="journey-icon"><Wrench size={17}/></span><div><small>WEB DEVELOPMENT</small><h3>MERN Stack Development</h3><p>Learning MongoDB, Express.js, React.js, and Node.js to build full-stack web applications.</p></div></article><article><span className="journey-icon"><Code2 size={17}/></span><div><small>PROBLEM SOLVING</small><h3>Data Structures &amp; Algorithms</h3><p>Practicing DSA using Java and improving problem-solving skills through coding challenges.</p></div></article></div></div>; }

function ProjectEditor({ project }) { return <div className="document-editor project-editor"><div className="project-index">PROJECT_{project.number}</div><h1>{project.title}</h1><p className="md-lead">{project.description}</p><div className="project-code-block"><div className="code-block-head"><span><Code2 size={14}/> project.config.js</span><span>JavaScript</span></div><pre><span className="syntax-purple">export default</span> {'{'}{"\n"}  <span className="syntax-cyan">name</span>: <span className="syntax-orange">"{project.title}"</span>,{"\n"}  <span className="syntax-cyan">technologies</span>: [{project.tech.map((tech) => `"${tech}"`).join(", ")}],{"\n"}  <span className="syntax-cyan">status</span>: <span className="syntax-orange">"Completed project"</span>{"\n"}{'}'};</pre></div><div className="project-tech-list">{project.tech.map((tech) => <span key={tech}>{tech}</span>)}</div><a className="solid-cta project-github" href={project.github} target="_blank" rel="noreferrer"><Code2 size={15}/> View on GitHub <ExternalLink size={13}/></a></div>; }

function ContactEditor({ onCopy, copied }) { return <div className="document-editor"><h1><span className="md-hash">#</span> Let's Connect</h1><p className="md-lead">I'm always open to discussing new projects, creative ideas, or opportunities.</p><div className="contact-code"><div><span className="syntax-purple">const</span> <span className="syntax-blue">contact</span> = {'{'}</div><p><span className="syntax-cyan">  email</span>: <a href={`mailto:${email}`}><span className="syntax-orange">"{email}"</span></a>,</p><p><span className="syntax-cyan">  github</span>: <a href={github} target="_blank" rel="noreferrer"><span className="syntax-orange">"github.com/chokshidhruv10"</span></a>,</p><p><span className="syntax-cyan">  linkedin</span>: <a href={linkedin} target="_blank" rel="noreferrer"><span className="syntax-orange">"Connect with me"</span></a></p><div>{'}'};</div></div><div className="contact-actions"><a className="solid-cta" href={`mailto:${email}`}><Mail size={15}/> Send an email</a><button className="ghost-cta" onClick={onCopy}>{copied ? <Check size={15}/> : <Copy size={15}/>} {copied ? "Copied!" : "Copy email"}</button></div></div>; }

export default App;
