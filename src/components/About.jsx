import { motion } from 'framer-motion'
import { ArrowRight, BrainCircuit, GraduationCap, Lightbulb, Microscope, Users } from 'lucide-react'

const highlights = [
  { icon: BrainCircuit, title: 'Continuous learning', text: 'Strengthening practical skills across AI, machine learning and data science.' },
  { icon: Lightbulb, title: 'Hands-on development', text: 'Turning data analysis and practical problem-solving into working technology solutions.' },
  { icon: Microscope, title: 'AI research interest', text: 'Exploring intelligent systems and using data-driven insights in practical AI applications.' },
  { icon: Users, title: 'Community learning', text: 'Growing through technical workshops, hackathons and collaborative challenges.' },
]

export default function About() {
  return (
    <section className="section about-section shell" id="about">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.16 }}
        transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="section-heading__meta">
          <span className="section-index">01</span>
          <span className="eyebrow">A little about me</span>
        </div>
        <div className="section-heading__content">
          <h2>Curiosity, shaped into <span>craft.</span></h2>
          <p>Building a strong foundation in intelligent systems through learning, experimentation and thoughtful projects.</p>
        </div>
      </motion.div>

      <div className="about-grid about-grid--premium">
        <motion.div
          className="about-copy"
          initial={{ opacity: 0, x: -18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.16 }}
          transition={{ duration: 0.62, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="about-copy__lead">
            I am <strong>Jayachandiran</strong>, an enthusiastic AI and Data Science student focused on Artificial Intelligence, Machine Learning, Data Science, Deep Learning and Generative AI.
          </p>
          <p>
            I enjoy exploring data, discovering meaningful patterns, understanding practical problems, and building intelligent solutions using the right technologies. My goal is to grow into an AI/ML Engineer and Data Scientist who transforms data and research ideas into reliable, real-world applications.
          </p>

          <div className="about-highlights">
            {highlights.map(({ icon: Icon, title, text }) => (
              <div className="about-highlight" key={title}>
                <span className="about-highlight__icon"><Icon size={17} /></span>
                <div><h3>{title}</h3><p>{text}</p></div>
              </div>
            ))}
          </div>

          <a className="text-link" href="#contact">Start a conversation <ArrowRight size={15} /></a>
        </motion.div>

        <motion.aside
          className="education-panel education-panel--premium"
          initial={{ opacity: 0, x: 18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.16 }}
          transition={{ duration: 0.62, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Education information"
        >
          <div className="education-panel__top"><GraduationCap size={19} /><span>EDUCATION</span><span className="education-panel__line" /></div>
          <div className="education-timeline">
            <span className="education-timeline__rail"><span /></span>
            <div>
              <p className="education-timeline__period">2024 - 2028</p>
              <h3>B.Tech Artificial Intelligence and Data Science</h3>
              <p>Nehru Institute of Engineering and Technology</p>
              <p className="muted">Coimbatore, Tamil Nadu</p>
            </div>
          </div>
          <div className="education-panel__stats">
            <div><span className="stat-value">8.34</span><span className="stat-label">CGPA</span></div>
            <div><span className="stat-value">2028</span><span className="stat-label">EXPECTED GRADUATION</span></div>
          </div>
          <div className="education-panel__goal">
            <span>CAREER DIRECTION</span>
            <strong>Aspiring AI/ML Engineer</strong>
          </div>
        </motion.aside>
      </div>
    </section>
  )
}
