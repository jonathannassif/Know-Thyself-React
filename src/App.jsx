import React from 'react';
import Hero from './components/Hero';
import Journal from './components/Journal';
import Offers from './components/Offers';
import Articles from './components/Articles';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="App">
      <Hero />
      <Journal />
      <Offers />
      <Articles />
      <Footer />
    </div>
  );
}

export default App;
