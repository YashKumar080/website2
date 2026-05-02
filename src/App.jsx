import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Logos from './components/Logos';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Testimonial from './components/Testimonial';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-teal selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Logos />
        <Features />
        <Pricing />
        <Testimonial />
      </main>
      <Footer />
    </div>
  );
}

export default App;
