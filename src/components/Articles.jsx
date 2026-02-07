import React from 'react';

const Articles = () => {
  const articles = [
    {
      title: 'PAIN.FEAR.LIFE',
      url: 'https://medium.com/illumination/pain-fear-life-c9d3ddda0ef3'
    },
    {
      title: "The World's Greatest LIE!",
      url: 'https://medium.com/illumination/the-worlds-greatest-lie-15a7ff158cb1'
    }
  ];

  return (
    <section className="section">
      <h2>Latest Articles</h2>
      <ul className="articles">
        {articles.map((article, index) => (
          <li key={index}>
            <a 
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {article.title}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Articles;
