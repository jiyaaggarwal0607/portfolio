
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/home';
import About from './pages/about';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import Experience from './pages/Experience';
import Contact from './pages/Contact';

import './App.css';

const sections = [
  { id: 'home', Component: Home },
  { id: 'about', Component: About },
  { id: 'skills', Component: Skills },
  { id: 'projects', Component: Projects },
  { id: 'experience', Component: Experience },
  { id: 'contact', Component: Contact },
];

function App() {
  return (
    <>
      <div className="animated-bg">
        <div className="glow glow-one"></div>
        <div className="glow glow-two"></div>
        <div className="glow glow-three"></div>
      </div>

      <Navbar />
      <main>
        {sections.map(({ id, Component }) => (
          <section
            key={id}
            id={id}
            className="scroll-section"
          >
            <Component />
          </section>
        ))}
      </main>

      <Footer />
    </>
  );
}

export default App;
