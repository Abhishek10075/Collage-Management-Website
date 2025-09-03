import React, { useState } from 'react';
import Navbar from './Components/Navbar/Navbar';
import Hero from './Components/Hero/Hero';
import Programs from './Components/Programs/Programs';
import Title from './Components/Title/Title';
import About from './Components/About/About';
import Campus from './Components/Campus/Campus';
import Testimonials from './Components/Testimonials/Testimonials';
import Contact from './Components/Contact/Contact';
import Footer from './Components/Footer/Footer';
import VideoPlayer from './Components/VideoPlayer/VideoPlayer';

const App = () => {
  const [playstate, setPlayState]=useState(false);


  return (
    <div>
      <Navbar />
      <Hero />
      <div className="container">
        <Title subTitle='OUR PROGRAM' title='What a Offer'></Title>
         <Programs />
         <About setPlayState={setPlayState}></About>
          <Campus></Campus>
          <Testimonials></Testimonials>
          <Title subTitle='Contact Us ' title='Get in touch'></Title>
          <Contact></Contact>
          <Footer></Footer>
          
      </div>
      <VideoPlayer  playstate={playstate} setPlayState={setPlayState} />
      
    </div>
  );
};

export default App;
