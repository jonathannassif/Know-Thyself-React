import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer>
      <p>
        © {currentYear} Jonathan Nassif |{' '}
        <a 
          href="https://x.com/jonathannassiff"
          target="_blank"
          rel="noopener noreferrer"
        >
          @jonathannassiff
        </a>
      </p>
    </footer>
  );
};

export default Footer;
