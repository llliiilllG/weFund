import { useMemo, useState } from 'react';

const FaqPage = () => {
  const knowledgeBase = useMemo(
    () => [
      {
        patterns: ['start', 'campaign', 'fundraiser', 'create'],
        answer:
          'Create an account, open Start a Campaign, and follow the steps to publish your story.',
      },
      {
        patterns: ['donation', 'donate', 'track', 'history'],
        answer:
          'Use your Dashboard or My Donations to see your contribution history and updates.',
      },
      {
        patterns: ['withdraw', 'payout', 'bank', 'receive'],
        answer: 'Campaign owners receive payouts after verification and review.',
      },
      {
        patterns: ['edit', 'update', 'story', 'change'],
        answer: 'You can edit your campaign story and updates from your dashboard.',
      },
      {
        patterns: ['deadline', 'time', 'duration', 'end'],
        answer: 'Most campaigns set a goal and a timeline; you can track progress anytime.',
      },
      {
        patterns: ['safe', 'security', 'trust', 'verify'],
        answer: 'We verify campaigns and encourage regular updates to build trust.',
      },
      {
        patterns: ['refund', 'refunds', 'cancel'],
        answer: 'Contact support and we will help review your request.',
      },
      {
        patterns: ['account', 'login', 'register', 'password'],
        answer: 'Use Login or Register from the navbar. Forgot password? Contact support.',
      },
      {
        patterns: ['contact', 'support', 'help'],
        answer: 'Reach us at hello@wefund.local or call 9869667433.',
      },
      {
        patterns: ['fees', 'charge', 'pricing'],
        answer: 'We keep fees minimal and transparent during checkout.',
      },
      {
        patterns: ['payment', 'methods', 'card', 'esewa', 'khalti'],
        answer:
          'You can donate via eSewa, Khalti, and card payments like Visa and Mastercard.',
      },
      {
        patterns: ['share', 'promote', 'social'],
        answer: 'Share your campaign link on social media and with your community.',
      },
      {
        patterns: ['about', 'wefund', 'mission'],
        answer: 'weFund helps communities rally around causes with clarity and trust.',
      },
    ],
    []
  );

  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Hi! Ask me anything about campaigns, donations, or accounts.' },
  ]);
  const [input, setInput] = useState('');

  const suggestedQuestions = [
    'How do I start a campaign?',
    'Can I track my donations?',
    'What payment methods are supported?',
    'How do payouts work?',
    'Is the platform safe?',
  ];

  const getAnswer = (question) => {
    const normalized = question.toLowerCase();
    const match = knowledgeBase.find((entry) =>
      entry.patterns.some((pattern) => normalized.includes(pattern))
    );
    return (
      match?.answer ||
      "I am not sure yet. Try asking about starting a campaign, donations, or support."
    );
  };

  const submitQuestion = (question) => {
    const trimmed = question.trim();
    if (!trimmed) return;
    const reply = getAnswer(trimmed);
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: trimmed },
      { role: 'bot', text: reply },
    ]);
    setInput('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    submitQuestion(input);
  };

  return (
    <div className="card">
      <span className="badge">Help</span>
      <h1>Help center</h1>
      <p>
        Have questions about campaigns, donations, or starting a fundraiser? We
        are here to help.
      </p>
      <h3>How do I start a campaign?</h3>
      <p>
        Create an account, visit the start campaign page, and follow the guided
        steps to publish your story.
      </p>
      <h3>Can I track my donations?</h3>
      <p>
        Yes. Your dashboard and donations page show your contribution history and
        updates from campaign creators.
      </p>
      <h3>How do payouts work?</h3>
      <p>
        Campaign owners receive payouts after a quick verification and review
        process.
      </p>
      <h3>Can I edit my campaign after publishing?</h3>
      <p>
        Yes. You can update your story, images, and progress from your dashboard.
      </p>
      <h3>What payment methods are supported?</h3>
      <p>
        We support eSewa, Khalti, and card payments like Visa and Mastercard.
      </p>
      <h3>Is the platform safe?</h3>
      <p>
        We verify campaigns and encourage updates to keep donors informed.
      </p>
      <h3>How can I share my campaign?</h3>
      <p>
        Share your campaign link on social media and with your community to grow
        support.
      </p>
      <div className="faq-chat">
        <div className="chat-suggestions" aria-label="Suggested questions">
          {suggestedQuestions.map((question) => (
            <button
              type="button"
              key={question}
              className="suggestion-chip"
              onClick={() => submitQuestion(question)}
            >
              {question}
            </button>
          ))}
        </div>
        <div className="chat-log" aria-live="polite">
          {messages.map((message, index) => (
            <div key={`${message.role}-${index}`} className={`chat-bubble ${message.role}`}>
              {message.text}
            </div>
          ))}
        </div>
        <form className="chat-input" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Ask a question..."
            value={input}
            onChange={(event) => setInput(event.target.value)}
            aria-label="Ask a question"
          />
          <button className="btn btn-primary chat-submit" type="submit">
            Ask
          </button>
        </form>
      </div>
    </div>
  );
};

export default FaqPage;
