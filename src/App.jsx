import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero3D from './sections/Hero3D';
import Roadmap from './sections/Roadmap';
import Skills from './sections/Skills';
import ProjectsV2 from './sections/ProjectsV2';
import Contact from './sections/Contact';
import CustomCursor from './components/CustomCursor';

function App() {
  return (
    <main className="app">
      <CustomCursor />
      <Navbar />
      <Hero3D />
      <Roadmap />
      <Skills />
      <ProjectsV2 />
      <Contact />
      <Footer />
    </main>
  );
}

export default App;
