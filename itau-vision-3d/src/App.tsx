import Header from './components/layout/Header';
import Hero from './components/sections/Hero';
import Experience from './components/sections/Experience';
import Technology from './components/sections/Technology';
import Security from './components/sections/Security';
import CardsShowcase from './components/sections/CardsShowcase';
import Footer from './components/layout/Footer';
import './styles/global.css';

function App() {
  return (
    <>
      <Header />
      <Hero />
      <Experience />
      <CardsShowcase />
      <Technology />
      <Security />
      <Footer />
    </>
  );
}

export default App;