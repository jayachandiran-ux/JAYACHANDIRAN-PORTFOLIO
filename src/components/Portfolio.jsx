import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import profilePhoto from '../../images/JAYACHANDIRAN_PROFILE.png'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  BrainCircuit,
  Braces,
  BriefcaseBusiness,
  ContactRound as Linkedin,
  Database,
  ExternalLink,
  FolderOpen,
  GitBranch as Github,
  Globe2,
  GraduationCap,
  Mail,
  Menu,
  Network,
  Presentation,
  Sparkles,
  Trophy,
  Wrench,
  X,
} from 'lucide-react'

const profile = {
  github: 'https://github.com/jayachandiran-ux',
  linkedin: 'https://www.linkedin.com/in/jayachandiran-ai-ds/',
  leetcode: 'https://leetcode.com/u/Jayachandiran007/',
  email: 'your.email@example.com',
  resume: 'https://drive.google.com/file/d/1bxiHRdscHkgP5Oc7sSJDq91DHNnwnTrS/view?usp=sharing',
}

const contactDetails = {
  linkedin: 'https://www.linkedin.com/in/jayachandiran-ai-ds/',
  github: 'https://github.com/jayachandiran-ux',
  email: 'jayachandiran068@gmail.com',
}

const gmailComposeUrl = 'https://mail.google.com/mail/?view=cm&fs=1&to=jayachandiran068@gmail.com&su=Portfolio%20Contact%20-%20Collaboration%20Opportunity'

const navigation = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  ['Certifications', 'certifications'],
  ['Achievements', 'achievements'],
  ['Internship', 'internship'],
  ['Contact', 'contact'],
]

const skillGroups = [
  { title: 'Programming Languages', icon: Braces, skills: ['Python', 'Java', 'C'] },
  {
    title: 'AI & Machine Learning',
    icon: BrainCircuit,
    skills: ['Machine Learning', 'Deep Learning', 'Natural Language Processing', 'Generative AI', 'RAG', 'Computer Vision'],
  },
  { title: 'Web Development', icon: Globe2, skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js'] },
  { title: 'Data & Databases', icon: Database, skills: ['SQL', 'MongoDB', 'Power BI'] },
  { title: 'Tools & MLOps', icon: Wrench, skills: ['Git', 'GitHub', 'Docker', 'MLflow', 'DVC', 'ONNX'] },
]

const projects = [
  {
    name: 'Uzhavan AI',
    number: '01',
    category: 'AI / Agriculture',
    description: 'An AI-focused agricultural project providing a practical web experience for farming-related use cases.',
    technologies: [],
    tone: 'green',
    github: '',
    demo: 'https://uzhavan-ai-2ppt.onrender.com/',
  },
  {
    name: 'BrandGuard AI',
    number: '02',
    category: 'Artificial Intelligence',
    description: 'A brand governance workspace focused on creating and managing consistent, on-brand content.',
    technologies: [],
    tone: 'violet',
    github: '',
    demo: 'https://brandguard-ai-1-kry3.onrender.com/',
  },
  {
    name: 'Crop Weed Detection',
    number: '03',
    category: 'Computer Vision / Deep Learning',
    description: 'A YOLOv8-based computer vision project for detecting crops and weeds in agricultural field images.',
    technologies: ['Python', 'YOLOv8', 'OpenCV', 'NumPy'],
    tone: 'green',
    github: 'https://github.com/jayachandiran-ux/Crop_Weed_Detection',
    demo: '',
  },
  {
    name: 'To-Do List',
    number: '04',
    category: 'Full-Stack Web Development',
    description: 'GoalGrid is a spreadsheet-style task tracker with daily, monthly and yearly productivity views.',
    technologies: ['React', 'Vite', 'Node.js', 'Express', 'MongoDB'],
    tone: 'blue',
    github: 'https://github.com/jayachandiran-ux/TO-DO-LIST',
    demo: 'https://jayachandiran-ux.github.io/TO-DO-LIST/',
  },
  {
    name: 'Predictive Maintenance of Gearbox',
    number: '05',
    category: 'Machine Learning / Industrial AI',
    description: 'An end-to-end machine learning workflow that analyzes gearbox vibration signals to classify healthy and faulty conditions.',
    technologies: ['Python', 'Scikit-learn', 'Random Forest', 'Pandas'],
    tone: 'blue',
    github: 'https://github.com/jayachandiran-ux/Predictive-maintenance-of-Gearbox-using-vibration-sensors',
    demo: '',
  },
  {
    name: 'Predicting Smartphone Addiction',
    number: '06',
    category: 'Machine Learning / Data Science',
    description: 'A machine learning solution that predicts smartphone addiction probability from demographic and behavioral features.',
    technologies: ['Python', 'CatBoost', 'Pandas', 'Scikit-learn'],
    tone: 'violet',
    github: 'https://github.com/jayachandiran-ux/Predicting-Smartphone-Addiction',
    demo: '',
  },
]

const certificationFolders = [
  {
    title: 'Coursera Certificates',
    description: 'Browse certificates from online courses completed through Coursera.',
    link: 'https://drive.google.com/drive/folders/1kTx4jniyuR85cdghlUvyTPZHyVwuHJjL?usp=sharing',
    icon: GraduationCap,
  },
  {
    title: 'NPTEL Certificates',
    description: 'View course certificates and learning records from NPTEL.',
    link: 'https://drive.google.com/drive/folders/1aHOVDCYVvr3ehEvdNik8Sp3vrwEX22dZ?usp=sharing',
    icon: Award,
  },
]

function Reveal({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.62, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

function SectionHeading({ index, eyebrow, title, copy }) {
  return (
    <Reveal className="section-heading">
      <div className="section-heading__meta">
        <span className="section-index">{index}</span>
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <div className="section-heading__content">
        <h2>{title}</h2>
        {copy && <p>{copy}</p>}
      </div>
    </Reveal>
  )
}

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="site-header">
      <nav className="nav shell" aria-label="Main navigation">
        <a className="wordmark" href="#home" onClick={() => setIsOpen(false)}>
          <span className="wordmark__symbol">J</span>
          <span>Jayachandiran</span>
        </a>
        <button
          className="nav__toggle icon-button"
          type="button"
          aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <div className={`nav__links${isOpen ? ' nav__links--open' : ''}`}>
          {navigation.map(([label, target]) => (
            <a key={target} href={`#${target}`} onClick={() => setIsOpen(false)}>{label}</a>
          ))}
          <a className="nav__contact" href="#contact" onClick={() => setIsOpen(false)}>
            Let&apos;s talk <ArrowUpRight size={14} />
          </a>
        </div>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero shell" id="home">
      <div className="hero__copy">
        <motion.div className="eyebrow hero__eyebrow" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <span className="status-mark" /> B.TECH AI &amp; DATA SCIENCE <span className="eyebrow-separator">/</span> 2028
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.72, delay: 0.08, ease: 'easeOut' }}>
          Turning ideas into <span>intelligent</span> solutions.
        </motion.h1>
        <motion.p className="hero__intro" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.2 }}>
          I&apos;m <strong>Jayachandiran</strong>, an AI &amp; Data Science student and aspiring AI/ML engineer, exploring how thoughtful engineering can make AI useful in the real world.
        </motion.p>
        <motion.div className="hero__actions" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}>
          <a className="button button--primary" href={profile.resume} target="_blank" rel="noopener noreferrer"><FolderOpen size={16} /> View Resume <ArrowUpRight size={15} /></a>
          <a className="button button--quiet" href="#projects">Explore projects <ArrowDown size={15} /></a>
        </motion.div>
        <div className="hero__socials" aria-label="Social profiles">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="Open Jayachandiran's GitHub profile in a new tab"><Github size={17} /> GitHub <ArrowUpRight size={13} /></a>
          <span />
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Open Jayachandiran's LinkedIn profile in a new tab"><Linkedin size={17} /> LinkedIn <ArrowUpRight size={13} /></a>
          <span />
          <a href={profile.leetcode} target="_blank" rel="noopener noreferrer" aria-label="Open Jayachandiran's LeetCode profile in a new tab"><Braces size={17} /> LeetCode <ArrowUpRight size={13} /></a>
        </div>
      </div>
      <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.96, x: 16 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}>
        <div className="hero-visual__grid" />
        <div className="hero-visual__label"><span>PROFILE / 001</span><span>COIMBATORE, IN</span></div>
        <div className="portrait-mark">
          <div className="portrait-mark__halo" />
          <img className="portrait-mark__image" src={profilePhoto} alt="Jayachandiran" />
          <div className="portrait-mark__caption">JAYACHANDIRAN</div>
        </div>
        <div className="visual-readout visual-readout--top"><span>01</span><span>AI / DS</span></div>
        <div className="visual-readout visual-readout--bottom"><Sparkles size={14} /><span>LEARNING IN PUBLIC</span></div>
        <div className="hero-visual__corner hero-visual__corner--tl" />
        <div className="hero-visual__corner hero-visual__corner--br" />
      </motion.div>
      <a className="hero__scroll" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
    </section>
  )
}

function Skills() {
  return (
    <section className="section section--lined skills-section shell" id="skills">
      <SectionHeading
        index="02"
        eyebrow="My toolkit"
        title="Technologies I work with."
        copy="Building practical skills across intelligent systems, software development and data-driven technologies."
      />
      <div className="skills-grid">
        {skillGroups.map(({ title, icon: Icon, skills }, index) => (
          <motion.article
            className="skill-group"
            key={title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.48, delay: index * 0.055, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="skill-group__heading">
              <span className="skill-group__icon"><Icon size={18} /></span>
              <h3>{title}</h3>
              <span className="skill-group__number">0{index + 1}</span>
            </div>
            <div className="skill-tags">
              {skills.map((skill) => <span className="skill-tag" key={skill}>{skill}</span>)}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section className="section shell" id="projects">
      <SectionHeading index="03" eyebrow="Selected work" title="Projects built with purpose." copy="A selection of AI, machine learning, computer vision and full-stack work." />
      <motion.div
        className="projects-grid"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.08 }}
        transition={{ staggerChildren: 0.07 }}
      >
        {projects.map((project, index) => (
          <motion.article
            className={`project-card project-card--${project.tone}`}
            key={project.name}
            variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -5 }}
          >
            <div className="project-card__top"><span>PROJECT / {project.number}</span><span className="project-card__icon"><Network size={17} /></span></div>
            <div className="project-art" aria-hidden="true">
              <div className="project-art__orbit project-art__orbit--one" />
              <div className="project-art__orbit project-art__orbit--two" />
              <div className="project-art__core"><Network size={26} /></div>
              <span className="project-art__node project-art__node--one" />
              <span className="project-art__node project-art__node--two" />
            </div>
            <div className="project-card__body">
              <span className="project-card__category">{project.category}</span>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              {project.technologies.length > 0 && (
                <div className="project-tech">
                  {project.technologies.map((technology) => <span className="project-tech__tag" key={technology}>{technology}</span>)}
                </div>
              )}
              <div className="project-card__footer">
                <div className="project-card__links">
                  {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.name} GitHub repository`}><Github size={14} /> GitHub</a>}
                  {project.demo && <a className="project-card__demo" href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.name} live demo`}><ExternalLink size={14} /> Live Demo</a>}
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  )
}

function Certifications() {
  return (
    <section className="section section--lined shell" id="certifications">
      <SectionHeading index="04" eyebrow="Learning, always" title="Certificates organized by platform." copy="Explore certificate collections from Coursera and NPTEL." />
      <div className="folder-grid folder-grid--certifications">
        {certificationFolders.map(({ title, description, link, icon: Icon }, index) => (
          <Reveal className="folder-card" key={title} delay={index * 0.08}>
            <div className="folder-card__top"><span className="folder-card__icon"><Icon size={20} /></span><span className="folder-card__number">0{index + 1}</span></div>
            <h3>{title}</h3>
            <p>{description}</p>
            <a className="folder-card__button" href={link} target="_blank" rel="noopener noreferrer">
              View Certificates <ExternalLink size={14} />
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Achievements() {
  const achievementFolders = [
    { title: 'Workshops', description: 'Explore documents and records from technical workshops.', link: 'https://drive.google.com/drive/folders/1vgfx0pONUxE70PVKETItd98aorEAe-7S?usp=sharing', icon: Presentation, button: 'View Workshops' },
    { title: 'Hackathons', description: 'View hackathon participation documents and project records.', link: 'https://drive.google.com/drive/folders/1d2NnMLRuGy7hGVv22gxul4RHavDF9kdS?usp=sharing', icon: Trophy, button: 'View Hackathons' },
    { title: 'Other Achievements', description: 'Browse additional achievements and recognition documents.', link: 'https://drive.google.com/drive/folders/19t7kqCDYN5ccw52WuLPKEZXa-C4lcOUC?usp=sharing', icon: Award, button: 'View Achievements' },
  ]

  return (
    <section className="section shell" id="achievements">
      <SectionHeading index="05" eyebrow="Beyond the classroom" title="Workshops, experiences and achievements." copy="Explore supporting documents and records from technical events and professional experiences." />
      <div className="folder-grid">
        {achievementFolders.map(({ title, description, link, icon: Icon, button }, index) => (
          <Reveal className="folder-card" key={title} delay={index * 0.06}>
            <div className="folder-card__top"><span className="folder-card__icon"><Icon size={20} /></span><span className="folder-card__number">0{index + 1}</span></div>
            <h3>{title}</h3>
            <p>{description}</p>
            <a className="folder-card__button" href={link} target="_blank" rel="noopener noreferrer">
              {button} <ExternalLink size={14} />
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Internship() {
  return (
    <section className="section section--lined shell internship-section" id="internship">
      <SectionHeading
        index="06"
        eyebrow="Professional experience"
        title="Internship Experience"
        copy="Explore my internship-related documents, experience and learning."
      />
      <Reveal className="internship-card">
        <div className="internship-card__icon"><BriefcaseBusiness size={24} /></div>
        <div className="internship-card__copy">
          <span>INTERNSHIP DOCUMENTS</span>
          <h3>Experience and learning, in detail.</h3>
          <p>View the supporting internship documents and experience records.</p>
        </div>
        <a
          className="internship-card__button"
          href="https://drive.google.com/drive/folders/1p_zmecg7jf3ge-ck4BAGKsCwl3BrFG5u?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
        >
          View Internship Details <ExternalLink size={15} />
        </a>
      </Reveal>
    </section>
  )
}

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-section__inner shell">
        <Reveal className="contact-copy">
          <div className="section-heading__meta"><span className="section-index">06</span><span className="eyebrow">Start a conversation</span></div>
          <h2>Have an idea worth <span>building?</span></h2>
          <p>I&apos;m always glad to connect with people working on thoughtful technology, AI, and meaningful projects.</p>
          <a className="button button--primary" href={gmailComposeUrl} target="_blank" rel="noopener noreferrer"><Mail size={16} /> Send me an email <ArrowUpRight size={15} /></a>
        </Reveal>
        <Reveal className="contact-links" delay={0.1}>
          <a href={contactDetails.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Open Jayachandiran's LinkedIn profile in a new tab"><span><FaLinkedin size={18} aria-hidden="true" /> LinkedIn</span><span className="contact-link__hint">VIEW LINKEDIN PROFILE <ArrowUpRight size={14} /></span></a>
          <a href={contactDetails.github} target="_blank" rel="noopener noreferrer" aria-label="Open Jayachandiran's GitHub profile in a new tab"><span><FaGithub size={18} aria-hidden="true" /> GitHub</span><span className="contact-link__hint">VIEW GITHUB PROFILE <ArrowUpRight size={14} /></span></a>
          <a href={gmailComposeUrl} target="_blank" rel="noopener noreferrer" aria-label={`Compose an email to Jayachandiran at ${contactDetails.email}`}><span><Mail size={18} /> Email</span><span className="contact-link__hint">OPEN GMAIL COMPOSE <ArrowUpRight size={14} /></span></a>
        </Reveal>
      </div>
      <footer className="footer shell"><span>DESIGNED TO KEEP EVOLVING <Sparkles size={13} /></span><a href="#home">BACK TO TOP <ArrowUpRight size={13} /></a></footer>
    </section>
  )
}

export default function Portfolio({ contentAfterHero }) {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        {contentAfterHero}
        <Skills />
        <Projects />
        <Certifications />
        <Achievements />
        <Internship />
        <Contact />
      </main>
    </>
  )
}