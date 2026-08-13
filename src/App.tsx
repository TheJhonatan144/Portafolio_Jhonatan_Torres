
import { useEffect, useMemo, useState } from "react";
import academyLogo from "./assets/torres-academy-logo.png";
import academyBootcamp from "./assets/torres-academy-bootcamp.png";

type Lang = "es" | "en";
type Filter = "all" | "web" | "database" | "ai" | "education";

const copy = {
  es: {
    nav: { home: "Inicio", about: "Sobre mí", stack: "Tecnologías", projects: "Proyectos", contact: "Contacto" },
    hero: {
      badge: "SOFTWARE ENGINEER",
      hello: "Hola, soy",
      name: "Jhonatan Torres",
      line1: "Construyo software.",
      line2: "Creo soluciones.",
      text: "Estudiante de Ingeniería de Software en la Escuela Politécnica Nacional, desarrollador y creador de Torres Academy. Transformo ideas, conocimientos técnicos y necesidades reales en productos digitales funcionales.",
      projects: "Ver proyectos",
      contact: "Hablemos"
    },
    about: {
      badge: "SOBRE MÍ",
      title: "Código, educación y productos digitales.",
      text1: "Soy Jhonatan Torres, estudiante de Ingeniería de Software en la Escuela Politécnica Nacional. Me enfoco en desarrollo de software, tecnología y construcción de soluciones digitales.",
      text2: "He trabajado en desarrollo web, bases de datos, inteligencia artificial, arquitectura y diseño de software, aplicando conocimientos académicos en proyectos reales.",
      text3: "También soy creador de Torres Academy, una iniciativa educativa donde diseño e imparto cursos de programación y creo contenido sobre tecnología, productividad y vida universitaria."
    },
    stack: {
      badge: "STACK TECNOLÓGICO",
      title: "Tecnologías con las que trabajo",
      subtitle: "Herramientas, lenguajes y conceptos que utilizo para desarrollar soluciones modernas.",
      groups: [
        ["Lenguajes", ["Java", "C++", "JavaScript", "SQL", "HTML5", "CSS3"]],
        ["Frontend", ["React", "Responsive UI", "HTML / CSS / JS", "APIs"]],
        ["Backend & Datos", ["Node.js", "SQL Server", "T-SQL", "Pandas", "Bases distribuidas"]],
        ["Herramientas", ["Git", "GitHub", "Docker", "VS Code", "Linux", "Bash"]],
        ["Ingeniería", ["POO", "Algoritmos", "Estructuras de datos", "Arquitectura", "Requisitos", "Testing"]],
        ["IA", ["Machine Learning", "NLP", "BERT", "BETO", "Procesamiento de texto"]]
      ]
    },
    projects: {
      badge: "MI TRABAJO",
      titleA: "Proyectos ",
      titleB: "Destacados",
      subtitle: "Una selección de proyectos que reflejan mis habilidades, aprendizaje y pasión por crear soluciones tecnológicas que generan impacto.",
      filters: { all: "Todos", web: "Desarrollo Web", database: "Bases de Datos", ai: "Inteligencia Artificial", education: "Educación" },
      view: "Ver proyecto",
      learn: "Conocer más"
    },
    academy: {
      badge: "TORRES ACADEMY",
      title: "Aprende. Crea. Construye.",
      text: "Torres Academy es una iniciativa educativa enfocada en enseñar programación desde fundamentos hasta Programación Orientada a Objetos, combinando teoría, práctica, proyectos reales y control de versiones.",
      bootcampTitle: "Bootcamp Fundamentos de Programación",
      bootcampText: "Programa formativo que recorre lógica, algoritmos, diagramas de flujo, PSeInt, C++, Git/GitHub y Java POO.",
      cta: "Explorar iniciativa"
    },
    contact: {
      title: "¿Tienes un proyecto en mente?",
      text: "Estoy abierto a oportunidades, colaboraciones tecnológicas y proyectos interesantes.",
      button: "Hablemos",
      connect: "Conecta conmigo",
      connectText: "Hablemos de tecnología, proyectos o simplemente compartamos ideas."
    }
  },
  en: {
    nav: { home: "Home", about: "About", stack: "Technologies", projects: "Projects", contact: "Contact" },
    hero: {
      badge: "SOFTWARE ENGINEER",
      hello: "Hi, I'm",
      name: "Jhonatan Torres",
      line1: "I build software.",
      line2: "I create solutions.",
      text: "Software Engineering student at Escuela Politécnica Nacional, developer and creator of Torres Academy. I turn ideas, technical knowledge and real needs into functional digital products.",
      projects: "View projects",
      contact: "Let's talk"
    },
    about: {
      badge: "ABOUT ME",
      title: "Code, education and digital products.",
      text1: "I'm Jhonatan Torres, a Software Engineering student at Escuela Politécnica Nacional. I focus on software development, technology and building digital solutions.",
      text2: "I've worked on web development, databases, artificial intelligence, software architecture and design, applying academic knowledge to real projects.",
      text3: "I'm also the creator of Torres Academy, an educational initiative where I design and teach programming courses and create content about technology, productivity and university life."
    },
    stack: {
      badge: "TECH STACK",
      title: "Technologies I work with",
      subtitle: "Tools, languages and concepts I use to build modern solutions.",
      groups: [
        ["Languages", ["Java", "C++", "JavaScript", "SQL", "HTML5", "CSS3"]],
        ["Frontend", ["React", "Responsive UI", "HTML / CSS / JS", "APIs"]],
        ["Backend & Data", ["Node.js", "SQL Server", "T-SQL", "Pandas", "Distributed DBs"]],
        ["Tools", ["Git", "GitHub", "Docker", "VS Code", "Linux", "Bash"]],
        ["Engineering", ["OOP", "Algorithms", "Data structures", "Architecture", "Requirements", "Testing"]],
        ["AI", ["Machine Learning", "NLP", "BERT", "BETO", "Text processing"]]
      ]
    },
    projects: {
      badge: "MY WORK",
      titleA: "Featured ",
      titleB: "Projects",
      subtitle: "A selection of projects that reflect my skills, learning and passion for building technology solutions with real impact.",
      filters: { all: "All", web: "Web Development", database: "Databases", ai: "Artificial Intelligence", education: "Education" },
      view: "View project",
      learn: "Learn more"
    },
    academy: {
      badge: "TORRES ACADEMY",
      title: "Learn. Create. Build.",
      text: "Torres Academy is an educational initiative focused on teaching programming from fundamentals to Object-Oriented Programming, combining theory, practice, real projects and version control.",
      bootcampTitle: "Programming Fundamentals Bootcamp",
      bootcampText: "A training program covering logic, algorithms, flowcharts, PSeInt, C++, Git/GitHub and Java OOP.",
      cta: "Explore initiative"
    },
    contact: {
      title: "Have a project in mind?",
      text: "I'm open to opportunities, technology collaborations and interesting projects.",
      button: "Let's talk",
      connect: "Connect with me",
      connectText: "Let's talk about technology, projects or simply share ideas."
    }
  }
};

const projects = [
  {
    id: "paulito",
    category: "web" as Filter,
    title: "Paulito Shoes Store",
    subtitleEs: "E-commerce de calzado",
    subtitleEn: "Footwear e-commerce",
    descEs: "Plataforma de comercio electrónico para un negocio familiar de calzado. Catálogo de productos, experiencia responsive y una navegación clara orientada a conversión.",
    descEn: "E-commerce platform for a family footwear business. Product catalog, responsive experience and clear conversion-oriented navigation.",
    tags: ["React", "Node.js", "JavaScript", "CSS3"],
    icon: "🛒",
    visual: "shoe"
  },
  {
    id: "library",
    category: "database" as Filter,
    title: "Sistema de Biblioteca Distribuida",
    subtitleEs: "Bases de datos distribuidas",
    subtitleEn: "Distributed databases",
    descEs: "Gestión de estudiantes, libros y préstamos entre sedes. Implementa fragmentación, replicación, vistas particionadas y comunicación entre nodos.",
    descEn: "Student, book and loan management across multiple branches, implementing fragmentation, replication, partitioned views and node communication.",
    tags: ["SQL Server", "T-SQL", "BD Distribuidas"],
    icon: "◉",
    visual: "database"
  },
  {
    id: "mail",
    category: "ai" as Filter,
    title: "Clasificador Inteligente de Correos",
    subtitleEs: "Inteligencia Artificial y NLP",
    subtitleEn: "Artificial Intelligence & NLP",
    descEs: "Clasificación automática de correos usando modelos BERT/BETO, una API y una interfaz para explorar NLP aplicado a procesos empresariales.",
    descEn: "Automatic email classification using BERT/BETO models, an API and a user interface to explore NLP applied to business processes.",
    tags: ["Python", "BERT", "APIs", "Pandas"],
    icon: "◌",
    visual: "ai"
  },
  {
    id: "academy",
    category: "education" as Filter,
    title: "Torres Academy",
    subtitleEs: "Educación tecnológica y emprendimiento",
    subtitleEn: "Tech education & entrepreneurship",
    descEs: "Iniciativa educativa para enseñar programación desde fundamentos hasta POO. Cursos de C++, Java, algoritmos, POO, Git y GitHub.",
    descEn: "Educational initiative teaching programming from fundamentals to OOP through C++, Java, algorithms, OOP, Git and GitHub.",
    tags: ["Educación", "C++", "Java", "Git/GitHub"],
    icon: "⌁",
    visual: "academy"
  }
];

function App() {
  const [lang, setLang] = useState<Lang>("es");
  const [filter, setFilter] = useState<Filter>("all");
  const t = copy[lang];

  const filtered = useMemo(
    () => filter === "all" ? projects : projects.filter(p => p.category === filter),
    [filter]
  );

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <div className="site">
      <header className="topbar">
        <a href="#home" className="brand">
          <div className="brand-mark">JT</div>
          <div>
            <strong>JHONATAN TORRES</strong>
            <span>Software Engineer</span>
          </div>
        </a>

        <nav>
          <a href="#home">{t.nav.home}</a>
          <a href="#about">{t.nav.about}</a>
          <a href="#stack">{t.nav.stack}</a>
          <a className="active" href="#projects">{t.nav.projects}</a>
          <a href="#contact">{t.nav.contact}</a>
        </nav>

        <div className="nav-actions">
          <div className="lang">
            <button className={lang === "es" ? "on" : ""} onClick={() => setLang("es")}>ES</button>
            <button className={lang === "en" ? "on" : ""} onClick={() => setLang("en")}>EN</button>
          </div>
          <a className="github-btn" href="https://github.com/TheJhonatan144" target="_blank" rel="noreferrer">◉ GitHub ↗</a>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-glow" />
          <div className="hero-copy">
            <span className="eyebrow"><i /> {t.hero.badge}</span>
            <p className="intro">{t.hero.hello}</p>
            <h1>{t.hero.name}</h1>
            <h2>{t.hero.line1}<br/><span>{t.hero.line2}</span></h2>
            <p className="hero-text">{t.hero.text}</p>
            <div className="hero-actions">
              <a className="btn primary" href="#projects">{t.hero.projects} ↘</a>
              <a className="btn secondary" href="mailto:jhonatan_pts144@hotmail.com">{t.hero.contact} ↗</a>
            </div>
          </div>

          <div className="terminal-card">
            <div className="terminal-top"><span/><span/><span/></div>
            <pre>
              <code>
                <span className="muted">$ whoami</span>{"\n"}
                <span className="green">jhonatan_torres</span>{"\n\n"}
                <span className="muted">$ role</span>{"\n"}
                Software Engineer{"\n\n"}
                <span className="muted">$ focus</span>{"\n"}
                React · Node.js · SQL · AI{"\n\n"}
                <span className="muted">$ academy</span>{"\n"}
                <span className="green">Torres Academy ✓</span>
              </code>
            </pre>
          </div>
        </section>

        <section className="section" id="about">
          <span className="eyebrow"><i /> {t.about.badge}</span>
          <div className="split">
            <h2 className="section-title">{t.about.title}</h2>
            <div className="prose">
              <p>{t.about.text1}</p>
              <p>{t.about.text2}</p>
              <p>{t.about.text3}</p>
            </div>
          </div>
        </section>

        <section className="section" id="stack">
          <span className="eyebrow"><i /> {t.stack.badge}</span>
          <h2 className="section-title compact">{t.stack.title}</h2>
          <p className="section-subtitle">{t.stack.subtitle}</p>

          <div className="tech-grid">
            {t.stack.groups.map(([title, items]) => (
              <article className="tech-card" key={title as string}>
                <h3>{title as string}</h3>
                <div className="tags">
                  {(items as string[]).map(item => <span key={item}>{item}</span>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section projects" id="projects">
          <span className="eyebrow"><i /> {t.projects.badge}</span>
          <h2 className="projects-title">{t.projects.titleA}<span>{t.projects.titleB}</span></h2>
          <p className="section-subtitle">{t.projects.subtitle}</p>

          <div className="filters">
            {(Object.keys(t.projects.filters) as Filter[]).map(key => (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className={filter === key ? "selected" : ""}
              >
                {t.projects.filters[key]}
              </button>
            ))}
          </div>

          <div className="project-grid">
            {filtered.map(project => (
              <article className={`project-card ${project.id === "academy" ? "academy-card" : ""}`} key={project.id}>
                <div className={`project-visual ${project.visual}`}>
                  <div className="round-icon">{project.icon}</div>

                  {project.visual === "academy" ? (
                    <img src={academyLogo} alt="Torres Academy" />
                  ) : project.visual === "shoe" ? (
                    <div className="mock-window">
                      <div className="mock-nav" />
                      <div className="shoe-shape">PAULITO<br/><strong>SHOES</strong></div>
                    </div>
                  ) : project.visual === "database" ? (
                    <div className="db-map">
                      <div className="node n1">DB</div><div className="node n2">DB</div><div className="node n3">DB</div>
                      <span className="link l1"/><span className="link l2"/><span className="link l3"/>
                    </div>
                  ) : (
                    <div className="brain">AI</div>
                  )}
                </div>

                <div className="project-content">
                  <h3>{project.title}</h3>
                  <span className="project-subtitle">{lang === "es" ? project.subtitleEs : project.subtitleEn}</span>
                  <p>{lang === "es" ? project.descEs : project.descEn}</p>
                  <div className="tags">
                    {project.tags.map(tag => <span key={tag}>{tag}</span>)}
                  </div>
                  <a href={project.id === "academy" ? "#academy" : "#contact"}>
                    {project.id === "academy" ? t.projects.learn : t.projects.view} ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="academy-feature" id="academy">
          <div className="academy-text">
            <span className="eyebrow"><i /> {t.academy.badge}</span>
            <h2>{t.academy.title}</h2>
            <p>{t.academy.text}</p>
            <div className="academy-mini">
              <img src={academyLogo} alt="Torres Academy logo" />
            </div>
          </div>

          <div className="bootcamp-card">
            <img src={academyBootcamp} alt="Bootcamp Fundamentos de Programación - Torres Academy" />
            <div>
              <h3>{t.academy.bootcampTitle}</h3>
              <p>{t.academy.bootcampText}</p>
            </div>
          </div>
        </section>

        <section className="contact-card" id="contact">
          <div className="contact-left">
            <div className="contact-icon">⌁</div>
            <div>
              <h3>{t.contact.title}</h3>
              <p>{t.contact.text}</p>
              <a className="btn primary" href="mailto:jhonatan_pts144@hotmail.com">{t.contact.button} ↗</a>
            </div>
          </div>

          <div className="contact-right">
            <h3>{t.contact.connect}</h3>
            <p>{t.contact.connectText}</p>
            <div className="social-row">
              <a href="https://www.linkedin.com/in/jhonatan-torres-09b5112b3/" target="_blank" rel="noreferrer">LinkedIn</a>
              <a href="https://github.com/TheJhonatan144" target="_blank" rel="noreferrer">GitHub</a>
              <a href="https://www.tiktok.com/@thejhonatan144" target="_blank" rel="noreferrer">TikTok</a>
            </div>
            <a className="email" href="mailto:jhonatan_pts144@hotmail.com">✉ jhonatan_pts144@hotmail.com</a>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
