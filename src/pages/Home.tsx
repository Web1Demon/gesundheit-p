import Hero from '../components/Home/Hero';
import About from '../components/Home/About';
import HowItWorks from '../components/Home/HowItWorks';
import Opportunities from '../components/Home/Opportunities';
import Testimonials from '../components/Home/Testimonials';

const Home = () => {
  return (
    <div>
      <Hero />
      <About />
      <HowItWorks />
      <Opportunities />
      <Testimonials />
    </div>
  );
};

export default Home;
