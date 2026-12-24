
import './Home.css';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: 'easeOut' },
  },
};

function Home() {
  return (
    <section className="hero container">
      <motion.div
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.p className="hero-intro" variants={itemVariants}>
          HELLO, I'M
        </motion.p>

        <motion.h1 variants={itemVariants}>
          Jiya
          <span className="hero-name-accent"> Aggarwal.</span>
        </motion.h1>

        <motion.h2 variants={itemVariants}>
          Computer Engineering Student
          <br />
          & Aspiring <span className="accent-text">Developer.</span>
        </motion.h2>

        <motion.p className="hero-description" variants={itemVariants}>
          I love exploring technology, solving problems and
          turning creative ideas into meaningful digital experiences.
          Currently learning and building my way into the world of tech.
        </motion.p>

        <motion.div className="hero-buttons" variants={itemVariants}>
          <a href="#projects" className="primary-btn">
            Explore My Work 
          </a>
          <a href="#contact" className="secondary-btn">
            Let's Connect
          </a>
        </motion.div>

        <motion.div className="hero-socials" variants={itemVariants}>
          <span>AROUND THE WEB</span>
          <a href="https://github.com/jiyaaggarwal0607" target="_blank" rel="noreferrer">
            GitHub 
          </a>
          <a href="https://www.linkedin.com/in/jiya-aggarwal-83450037a/" target="_blank" rel="noreferrer">
            LinkedIn 
          </a>
        </motion.div>
      </motion.div>

      <motion.div className="hero-decoration" variants={itemVariants}>
        <span className="decoration-line"></span>
        <span>SCROLL TO EXPLORE</span>
      </motion.div>
    </section>
  );
}

export default Home;
