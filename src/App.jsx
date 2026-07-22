import './index.css';
import './style.css';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSkills from './components/AboutSkills';
import ServicesProjects from './components/ServicesProjects';
import TestimonialsFaqContact from './components/TestimonialsFaqContact';

function App() {
  return (
    <>
      <Loader />
      <Navbar />
      <Hero />
      <AboutSkills />
      <ServicesProjects />
      <TestimonialsFaqContact />
    </>
  );
}

export default App;