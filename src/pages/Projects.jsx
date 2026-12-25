
import './Projects.css';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub } from '@fortawesome/free-brands-svg-icons';

import chapterlyImg from '../assets/chapterly.png';
import portfolioImg from '../assets/portfolio.png';
import spamcheckImg from '../assets/spamcheck.png';
import safevoiceImg from '../assets/safevoice.png';

const projects = [
  {
    number: '01',
    name: 'Chapterly',
    image: chapterlyImg,
    category: 'WEB DEVELOPMENT',
    description:
      'A book discovery platform designed to make exploring and discovering books a more engaging experience.',
    contribution:
      'Worked on the frontend, building the user interface and bringing the platform design to life.',
    technologies: ['React', 'JavaScript', 'CSS'],
    github: 'https://github.com/jiyaaggarwal0607/Chapterly',
    liveDemo: 'https://chapterly-indol.vercel.app/',
    type: 'FEATURED PROJECT',
  },
  {
    number: '02',
    name: 'Personal Portfolio',
    image: portfolioImg,
    category: 'PERSONAL PROJECT',
    description:
      'A personal website showcasing my journey, technical interests, projects and experience as a CSE student.',
    contribution:
      'Designed and developed the website using React, with responsive layouts and subtle animations.',
    technologies: ['React', 'Vite', 'CSS', 'Framer Motion'],
    github: 'https://github.com/jiyaaggarwal0607/portfolio',
    type: 'PORTFOLIO WEBSITE',
  },
  {
    number: '03',
    name: 'SpamCheck',
    image: spamcheckImg,
    category: 'MACHINE LEARNING',
    description:
      'An SMS spam detection application that classifies messages as spam or legitimate using natural language processing and machine learning.',
    contribution:
      'Built an end-to-end ML workflow involving text preprocessing, TF-IDF feature extraction, model training and a Streamlit web application.',
    technologies: [
      'Python',
      'Scikit-learn',
      'TF-IDF',
      'Naive Bayes',
      'Streamlit',
    ],
    github: 'https://github.com/jiyaaggarwal0607/sms-spam-detector',
    liveDemo: 'https://sms-spam-detector-0.streamlit.app/',
    type: 'ML PROJECT',
  },
  {
  number: '04',
  name: 'SafeVoice',
  image: safevoiceImg,
  category: 'HACKATHON PROJECT · INNOV8',
  description:
    'A supportive platform designed to help individuals document and organise their experiences through voice and text.',
  contribution:
    'Explored a user-centred solution with features for timeline organisation, evidence management and structured reports.',
  technologies: ['HTML', 'CSS', 'JavaScript'],
  github: 'https://github.com/jiyaaggarwal0607/innov8.git',
  type: 'FIRST HACKATHON',
},
];

function Projects() {
  return (
    <section className="projects-page container">

      <motion.div
        className="projects-header"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <p className="section-label">04 / SELECTED WORK</p>

        <h1>
          Things I've <span className="accent-text">Built.</span>
        </h1>

        <p className="projects-subtitle">
          Ideas, experiments and projects that represent my journey
          from learning concepts to building real things.
        </p>
      </motion.div>

      <div className="projects-list">

        {projects.map((project, index) => (
          <motion.article
            className="project-card"
            key={project.number}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: index * 0.12 }}
          >

            <div className="project-visual">

              <img
                src={project.image}
                alt={`${project.name} project preview`}
                className="project-cover"
                loading="lazy"
              />

              <span className="project-visual-number">
                / {project.number}
              </span>

              <span className="project-visual-type">
                {project.type}
              </span>

            </div>

            <div className="project-details">

              <div className="project-heading">
                <div>
                  <span className="project-category">
                    {project.category}
                  </span>

                  <h2>{project.name}</h2>
                </div>

                <span className="project-index">
                  {project.number}
                </span>
              </div>

              <p className="project-description">
                {project.description}
              </p>

              <div className="project-contribution">
                <span>MY ROLE</span>
                <p>{project.contribution}</p>
              </div>

              <div className="technology-list">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-links">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-github"
                  aria-label={`View ${project.name} on GitHub`}
                >
                  <FontAwesomeIcon icon={faGithub} />
                  GitHub
                </a>

                {project.liveDemo && (
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-github live-demo"
                  >
                    Live Demo
                  </a>
                )}

              </div>

            </div>

          </motion.article>
        ))}

      </div>
    </section>
  );
}

export default Projects;
