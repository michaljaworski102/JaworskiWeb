import React from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Capabilities } from './components/Capabilities';
import { About } from './components/About';
import { Services } from './components/Services';
import { Contact } from './components/Contact';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-purple-500 selection:text-white">
      <Navigation />
      <main>
        <Hero />
        <Capabilities />
        <About />
        <Services />
      </main>
      <Contact />
    </div>
  );
};

export default App;