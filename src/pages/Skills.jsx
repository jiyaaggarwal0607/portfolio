
import { motion } from 'framer-motion';
import {
  Code2,
  PanelsTopLeft,
  Wrench,
  BrainCircuit,
} from 'lucide-react';
import './Skills.css';

const skillGroups = [
  {
    number: '01',
    label: 'CODE',
    title: 'Programming',
    description: 'Languages and problem-solving fundamentals.',
    skills: ['C', 'C++', 'Python', 'SQL'],
    icon: Code2,
  },
  {
    number: '02',
    label: 'BUILD',
    title: 'Web Development',
    description: 'Building interfaces and digital experiences.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Vite'],
    icon: PanelsTopLeft,
  },
  {
    number: '03',
    label: 'CREATE',
    title: 'Tools',
    description: 'Tools I use to build and collaborate.',
    skills: ['Git', 'GitHub', 'VS Code', 'Canva'],
    icon: Wrench,
  },
  {
    number: '04',
    label: 'DISCOVER',
    title: 'AI / ML',
    description: 'A field I am currently exploring and learning.',
    skills: ['Python Fundamentals', 'Machine Learning', 'Data Science'],
    icon: BrainCircuit,
  },
];

function Skills() {
  return (
    <section className="skills-section section-padding" id="skills">
      <div className="container">

        <motion.div
          className="skills-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-label">03 / MY TOOLKIT</span>
          <h2>
            What I work <span className="accent-text">with.</span>
          </h2>
          <p>
            The languages, tools and technologies I'm learning
            and using to turn ideas into reality.
          </p>
        </motion.div>

        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.div
                className={`skill-card skill-card-${index + 1}`}
                key={group.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.12 }}
                whileHover={{ y: -8 }}
              >
                <span className="skill-card-number">{group.number}</span>

                <div className="skill-card-top">
                  <span className="skill-card-label">{group.number} / {group.label}</span>
                  <div className="skill-card-icon">
                    <Icon size={21} strokeWidth={1.7} />
                  </div>
                </div>

                <div className="skill-card-content">
                  <h3>{group.title}</h3>
                  <p>{group.description}</p>
                </div>

                <div className="skill-card-tags">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>

                <div className="skill-card-bottom">
                  <span>{group.number} — 04</span>
                  
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          className="skills-note"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          
        </motion.div>

      </div>
    </section>
  );
}

export default Skills;
