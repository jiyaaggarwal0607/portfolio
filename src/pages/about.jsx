
import './About.css';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faGithub,
  faLinkedin,
} from '@fortawesome/free-brands-svg-icons';

import jiyaPhoto from '../assets/jiya.jpg';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: 'easeOut',
    },
  },
};

function About() {
  return (
    <section className="about-page container">

      <motion.div
        className="about-profile"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >

        <motion.div
          className="about-photo"
          variants={itemVariants}
        >
          <img src={jiyaPhoto} alt="Jiya Aggarwal" />
        </motion.div>

        <motion.div
          className="about-content"
          variants={containerVariants}
        >

          <motion.p
            className="section-label"
            variants={itemVariants}
          >
            A LITTLE INTRODUCTION
          </motion.p>

          <motion.h1 variants={itemVariants}>
            ABOUT <span className="accent-text">ME.</span>
          </motion.h1>

          <motion.h3
            className="about-role"
            variants={itemVariants}
          >
            JIYA AGGARWAL — COMPUTER ENGINEERING STUDENT
            AT THAPAR INSTITUTE OF ENGINEERING AND TECHNOLOGY, PATIALA.
          </motion.h3>

          <motion.p
            className="about-description"
            variants={itemVariants}
          >
            Hey! I'm Jiya, a Computer Science Engineering student
            with a curiosity for technology and a passion for
            learning new things.
          </motion.p>

          <motion.p
            className="about-description"
            variants={itemVariants}
          >
            I enjoy exploring software development, solving
            problems and bringing creative ideas to life through
            technology. I'm currently strengthening my programming
            skills and exploring the world of AI and Machine Learning
            along with web development and DSA.
          </motion.p>

          <motion.p
            className="about-description"
            variants={itemVariants}
          >
            Beyond academics, I enjoy creative projects,
            collaborating with people and experiences that
            push me to grow.
          </motion.p>

          {/* SOCIAL LINKS */}

          <motion.div
            className="about-socials"
            variants={itemVariants}
          >

            <a
              href="https://github.com/jiyaaggarwal0607"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
            >
              <FontAwesomeIcon icon={faGithub} />
            </a>

            <a
              href="https://www.linkedin.com/in/jiya-aggarwal-83450037a/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <FontAwesomeIcon icon={faLinkedin} />
            </a>

            <a
              href="mailto:jiyaaggarwal0607@gmail.com"
              aria-label="Email"
              title="Email"
            >
              <Mail />
            </a>

          </motion.div>

        </motion.div>
      </motion.div>

    </section>
  );
}

export default About;
