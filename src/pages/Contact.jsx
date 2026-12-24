
import './Contact.css';
import { motion } from 'framer-motion';
import { Mail, Sparkles } from 'lucide-react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faGithub,
  faLinkedin,
} from '@fortawesome/free-brands-svg-icons';

const ease = [0.22, 1, 0.36, 1];

function Contact() {
  return (
    <main className="contact-page container">

      <motion.div
        className="contact-eyebrow"
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease }}
      >
        <span className="contact-edition">LET'S CONNECT</span>
      </motion.div>

      <section className="contact-layout">

        <motion.div
          className="contact-left"
          initial={{ opacity: 0, x: -45 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.15 }}
        >
          <motion.h1
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.13, delayChildren: 0.25 }
              }
            }}
          >
            {['LET’S', 'MAKE'].map((word) => (
              <motion.span
                key={word}
                className="contact-heading-line"
                variants={{
                  hidden: { opacity: 0, y: 45 },
                  visible: { opacity: 1, y: 0 }
                }}
                transition={{ duration: 0.75, ease }}
              >
                {word}
              </motion.span>
            ))}

            <motion.span
              className="contact-heading-line"
              variants={{
                hidden: { opacity: 0, y: 45 },
                visible: { opacity: 1, y: 0 }
              }}
              transition={{ duration: 0.75, ease }}
            >
              <span className="contact-outline">IT</span>{' '}
              <span className="contact-purple">HAPPEN.</span>
            </motion.span>
          </motion.h1>

          <motion.div
            className="contact-left-bottom"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.85 }}
          >
            <motion.div
              animate={{ rotate: [0, 12, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Sparkles size={18} />
            </motion.div>

            <p>
              Open to new ideas, interesting conversations
              and opportunities to create something meaningful.
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          className="contact-right"
          initial={{ opacity: 0, x: 40, scale: 0.97 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.85, ease, delay: 0.3 }}
        >
          <div className="contact-panel-heading">
            <span>GET IN TOUCH</span>
            <span className="contact-panel-line"></span>
          </div>

          <h2>
            Every good idea
            <br />
            starts with a <span>hello.</span>
          </h2>

          <p className="contact-panel-description">
            Have a project in mind, want to collaborate,
            or simply want to connect? My inbox is open.
          </p>

          <motion.a
            href="mailto:jiyaaggarwal0607@gmail.com"
            className="contact-main-link"
            whileHover={{ y: -5, scale: 1.015 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.25 }}
          >
            <span className="contact-link-icon">
              <Mail size={20} />
            </span>

            <span className="contact-link-text">
              <small>DROP ME AN EMAIL</small>
              <strong>Say Hello</strong>
            </span>
          </motion.a>

          <div className="contact-divider"></div>

          <p className="contact-social-heading">FIND ME ELSEWHERE</p>

          <motion.div
            className="contact-social-links"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.15, delayChildren: 0.9 }
              }
            }}
          >
            <motion.a
              href="https://github.com/jiyaaggarwal0607"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              variants={{
                hidden: { opacity: 0, y: 15 },
                visible: { opacity: 1, y: 0 }
              }}
              whileHover={{ y: -4 }}
            >
              <FontAwesomeIcon icon={faGithub} />
              GitHub
            </motion.a>

            <motion.a
              href="https://www.linkedin.com/in/jiya-aggarwal-83450037a/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              variants={{
                hidden: { opacity: 0, y: 15 },
                visible: { opacity: 1, y: 0 }
              }}
              whileHover={{ y: -4 }}
            >
              <FontAwesomeIcon icon={faLinkedin} />
              LinkedIn
            </motion.a>
          </motion.div>
        </motion.div>

      </section>
    </main>
  );
}

export default Contact;
