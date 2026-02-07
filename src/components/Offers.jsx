import React from 'react';

const Offers = () => {
  const offers = [
    {
      title: 'Premium Membership',
      description: 'Exclusive tools, weekly insights, private community.',
      buttonText: 'Join Now →',
      link: '#'
    },
    {
      title: 'Digital Course',
      description: '"Awaken Your Potential" — 6-week self-mastery guide.',
      buttonText: 'Buy $49 →',
      link: '#'
    },
    {
      title: 'Buy Me a Coffee ☕',
      description: 'Support my work & get a shoutout on X!',
      buttonText: 'Buy Coffee →',
      link: 'https://jonathannassiff.gumroad.com/coffee'
    }
  ];

  return (
    <section id="offers" className="section">
      <h2>My Offers</h2>
      <div className="cards">
        {offers.map((offer, index) => (
          <div key={index} className="card">
            <h3>{offer.title}</h3>
            <p>{offer.description}</p>
            <a 
              href={offer.link} 
              className="btn small"
              target={offer.link.startsWith('http') ? '_blank' : undefined}
              rel={offer.link.startsWith('http') ? 'noopener noreferrer' : undefined}
            >
              {offer.buttonText}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Offers;
