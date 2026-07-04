import Nav from './sections/Nav.jsx';
import Hero from './sections/Hero.jsx';
import StatsBand from './components/StatsBand.jsx';
import Services from './sections/Services.jsx';
import Horizon from './components/Horizon.jsx';
import FeaturedProject from './sections/FeaturedProject.jsx';
import Process from './sections/Process.jsx';
import Contact from './sections/Contact.jsx';
import Footer from './sections/Footer.jsx';

export default function App() {
  return (
    <div>
      <Nav />
      <Hero />
      <StatsBand />
      <Services />
      <Horizon />
      <FeaturedProject />
      <Process />
      <Contact />
      <Footer />
    </div>
  );
}
