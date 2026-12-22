import About from '@/components/About';
import Contact from '@/components/Contact';
import Education from '@/components/Education';
import Experience from '@/components/Experience';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import OpenSource from '@/components/OpenSource';
import Projects from '@/components/Projects';

export default function Home() {
  return (
    <div className='min-h-screen bg-bg text-heading'>
      <Header />
      <main aria-label='Portfolio Content'>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <OpenSource />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
