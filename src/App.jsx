import React from 'react';
import { Hero } from './components/Hero';
import { ValueProp } from './components/ValueProp';
import { Services } from './components/Services';
import { Contact } from './components/Contact';

function App() {
  return (
    <div style={globalLayoutStyles}>
      <Hero />
      <ValueProp />
      <Services />
      <Contact />
    </div>
  );
}

const globalLayoutStyles = {
  backgroundColor: '#020617',
  minHeight: '100vh',
  width: '100vw',
  overflowX: 'hidden',
  margin: 0,
  padding: 0,
  fontFamily: 'system-ui, sans-serif'
};

export default App;