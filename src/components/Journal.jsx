import React, { useState, useEffect } from 'react';

const questions = [
  "What fear is quietly holding you back right now?",
  "What made you feel most alive when you were younger?",
  "One sentence your future self needs to hear today:",
];

const Journal = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    // Load saved answers from localStorage
    const saved = JSON.parse(localStorage.getItem('knowThyself3') || '[]');
    if (saved.length === 3) {
      setIsCompleted(true);
      setAnswers(saved);
    } else {
      setAnswers(saved);
      setCurrentQuestion(saved.length);
      setCurrentAnswer(saved[saved.length] || '');
    }
  }, []);

  const handleNext = () => {
    const answer = currentAnswer.trim();
    
    if (!answer && currentQuestion === 0) {
      alert('Please write something before continuing.');
      return;
    }

    const newAnswers = [...answers];
    newAnswers[currentQuestion] = answer;
    setAnswers(newAnswers);

    if (currentQuestion === 2) {
      // Save and complete
      localStorage.setItem('knowThyself3', JSON.stringify(newAnswers));
      setIsCompleted(true);
    } else {
      // Move to next question
      setCurrentQuestion(currentQuestion + 1);
      setCurrentAnswer(newAnswers[currentQuestion + 1] || '');
    }
  };

  const handleReset = () => {
    localStorage.removeItem('knowThyself3');
    setCurrentQuestion(0);
    setAnswers([]);
    setCurrentAnswer('');
    setIsCompleted(false);
  };

  if (isCompleted) {
    return (
      <section className="section" id="journal">
        <h2 style={{ textAlign: 'center', marginBottom: '3rem' }}>
          Know Thyself in 3 Questions
        </h2>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <div className="journal-complete">
            <h3>Thanks for taking time to explore your inner self ✨</h3>
            <p>Your answers are saved forever in this browser.</p>
            <button onClick={handleReset} className="btn">
              What's Next
            </button>
          </div>
        </div>
      </section>
    );
  }

  const progress = ((currentQuestion + 1) / 3) * 100;

  return (
    <section className="section" id="journal">
      <h2 style={{ textAlign: 'center', marginBottom: '3rem' }}>
        Know Thyself in 3 Questions
      </h2>
      <div style={{ maxWidth: '700px', margin: '0 auto' }}>
        <div className="journal-card">
          <div className="progress-section">
            <p className="progress-text">Question {currentQuestion + 1} of 3</p>
            <div className="progress-bar-container">
              <div 
                className="progress-bar-fill" 
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <p className="question-text">
            {questions[currentQuestion]}
          </p>

          <textarea
            value={currentAnswer}
            onChange={(e) => setCurrentAnswer(e.target.value)}
            placeholder="Your honest answer…"
            className="answer-textarea"
            rows="6"
          />

          <div className="button-container">
            <button onClick={handleNext} className="btn">
              {currentQuestion === 2 ? 'Finish & Reveal' : 'Next →'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Journal;
