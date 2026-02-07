import React, { useEffect, useRef } from 'react';

const Hero = () => {
  const heroContentRef = useRef(null);
  const profileImgRef = useRef(null);

  useEffect(() => {
    // Hero entrance animation
    const hero = heroContentRef.current;
    if (hero) {
      hero.style.opacity = '0';
      hero.style.transform = 'translateY(40px)';
      hero.style.transition = 'all 1.2s ease-out';

      setTimeout(() => {
        hero.style.opacity = '1';
        hero.style.transform = 'translateY(0)';
      }, 300);
    }

    // Profile image animation
    const img = profileImgRef.current;
    if (img) {
      setTimeout(() => {
        img.style.transition = 'all 1s ease-out 0.6s';
        img.style.opacity = '0';
        img.style.transform = 'scale(0.8)';
        
        requestAnimationFrame(() => {
          img.style.opacity = '1';
          img.style.transform = 'scale(1)';
        });
      }, 500);
    }
  }, []);

  const scrollToJournal = (e) => {
    e.preventDefault();
    document.querySelector('#journal')?.scrollIntoView({
      behavior: 'smooth'
    });
  };

  return (
    <header className="hero">
      <div className="hero-content" ref={heroContentRef}>
        <img
          ref={profileImgRef}
          src="/assets/zeus.jpg"
          alt="Jonathan Nassif"
          className="profile-img"
        />
        <h1>Know Thyself</h1>
        <p>Master your mind. Shape your future.</p>
        <a href="#journal" className="btn" onClick={scrollToJournal}>
          Start the 3 Questions
        </a>
      </div>
    </header>
  );
};

export default Hero;
