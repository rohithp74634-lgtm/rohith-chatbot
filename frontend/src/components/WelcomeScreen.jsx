const prompts = [
  {
    title: "Explain a concept",
    text: "Explain LangChain in simple terms",
  },
  {
    title: "Write code",
    text: "Create a Python function to validate an email address",
  },
  {
    title: "Plan a project",
    text: "Plan a beginner-friendly AI chatbot project",
  },
  {
    title: "Debug an error",
    text: "How should I debug a FastAPI CORS error?",
  },
];

export default function WelcomeScreen({ onPrompt }) {
  return (
    <div className="welcome-screen">
      <div className="welcome-icon">R</div>
      <h1>What can I help you build?</h1>
      <p>Ask a question, explain an idea or start a project.</p>
      <div className="prompt-grid">
        {prompts.map((prompt) => (
          <button
            key={prompt.title}
            className="prompt-card"
            onClick={() => onPrompt(prompt.text)}
          >
            <strong>{prompt.title}</strong>
            <span>{prompt.text}</span>
          </button>
        ))}
      </div>
    </div>
  );
}