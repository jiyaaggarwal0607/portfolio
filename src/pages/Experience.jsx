
import './Experience.css';
import { motion } from 'framer-motion';
import {
  CalendarDays,
  Trophy,
  Megaphone,
  Sparkles,
} from 'lucide-react';

const experiences = [
  {
    number: '01',
    label: 'BEHIND THE SCENES',
    title: 'Event',
    accent: 'Management.',
    description:
      'From planning and coordination to execution — experiences built around bringing people and ideas together.',
    keywords: ['Planning', 'Coordination', 'Execution'],
    icon: CalendarDays,
    className: 'event-card',
  },
  {
    number: '02',
    label: 'BUILD. COMPETE. LEARN.',
    title: 'Hackathons',
    accent: '& Competitions.',
    description:
      'Turning ideas into solutions, collaborating with teams and learning by building.',
    keywords: ['Innovation', 'Teamwork'],
    icon: Trophy,
    className: 'hack-card',
  },
  {
    number: '03',
    label: 'CREATIVITY MEETS STRATEGY',
    title: 'Societies',
    accent: '& Marketing.',
    description:
      'Exploring outreach, publicity, creative campaigns and the work that brings student communities together.',
    keywords: ['Marketing', 'Outreach', 'Publicity'],
    icon: Megaphone,
    className: 'marketing-card',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 45 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: 'easeOut' },
  },
};

function Experience() {
  return (
    <main className="experience-page container">
      <motion.section
        className="experience-hero"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="experience-hero-left">
          <h1>
            MORE THAN
            <br />
            JUST <span className="accent-text">CODE.</span>
          </h1>

          <p className="experience-intro">
            A little bit of organising, a lot of collaborating
            and plenty of learning. Here's where I explore
            everything beyond academics.
          </p>
        </div>

        <motion.div
          className="experience-hero-right"
          animate={{ y: [0, -9, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span className="hero-side-number"></span>
          <p>AREAS OF<br />EXPERIENCE</p>
          <Sparkles size={23} />
        </motion.div>
      </motion.section>

      <motion.section
        className="experience-grid"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.18 } },
        }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        {experiences.map((item) => {
          const Icon = item.icon;

          return (
            <motion.article
              className={`experience-card ${item.className}`}
              key={item.number}
              variants={cardVariants}
              whileHover={{ y: -9, scale: 1.015 }}
              transition={{ duration: 0.3 }}
            >
              <div className="card-watermark">{item.number}</div>

              <div className="card-top">
                <span className="card-number">{item.number} / 03</span>
                <motion.div
                  className="card-icon"
                  whileHover={{ rotate: 10, scale: 1.12 }}
                  transition={{ duration: 0.25 }}
                >
                  <Icon size={22} strokeWidth={1.6} />
                </motion.div>
              </div>

              <div className="card-content">
                <p className="card-label">{item.label}</p>

                <h2>
                  {item.title}
                  <br />
                  <span>{item.accent}</span>
                </h2>

                <p className="card-description">{item.description}</p>
              </div>

              <div className="card-bottom">
                <div className="card-tags">
                  {item.keywords.map((word, index) => (
                    <motion.span
                      key={word}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1, duration: 0.4 }}
                    >
                      {word}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.article>
          );
        })}
      </motion.section>

      <motion.div
        className="experience-bottom"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        <span className="bottom-line"></span>
        <p>AND THE JOURNEY CONTINUES...</p>
        <span className="bottom-line"></span>
      </motion.div>
    </main>
  );
}

export default Experience;
