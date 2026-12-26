import { useState } from "react";
import { Bot, RotateCcw, Send, Sparkles } from "lucide-react";
import { askAI } from "./api";

const suggestions = [
  "Summarize my documents",
  "What are the key points?",
  "Find important dates",
];

export default function AI() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const submit = async (e, suggestedQuestion) => {
    e?.preventDefault();
    const value = (suggestedQuestion || question).trim();
    if (!value || loading) return;

    setMessages((items) => [...items, { role: "user", text: value }]);
    setQuestion("");
    setLoading(true);
    try {
      const data = await askAI(value);
      setMessages((items) => [...items, { role: "ai", text: data?.answer || "No answer was returned." }]);
    } catch (error) {
      setMessages((items) => [...items, { role: "ai", text: error.message || "AI request failed." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="content-page">
      <header className="page-heading-row">
        <div>
          <p className="eyebrow">YOUR DOCUMENTS, UNDERSTOOD</p>
          <h1>AI Assistant</h1>
          <p className="page-description">Ask a question and get answers grounded in your uploaded PDFs.</p>
        </div>
        {messages.length > 0 && (
          <button type="button" className="secondary-button" onClick={() => setMessages([])} disabled={loading}>
            <RotateCcw size={16} /> Clear chat
          </button>
        )}
      </header>

      <div className="ai-container">
        <div className="chat-area" aria-live="polite">
          {messages.length === 0 ? (
            <div className="empty-chat">
              <span className="empty-art"><Sparkles size={24} /></span>
              <h2>What would you like to know?</h2>
              <p>Ask a question about the documents in your workspace.</p>
              <div className="suggestions">
                {suggestions.map((item) => (
                  <button key={item} type="button" onClick={(e) => submit(e, item)} disabled={loading}>{item}</button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((message, index) => (
              <div key={`${index}-${message.role}`} className={`chat-message ${message.role === "user" ? "user-message" : "ai-message"}`}>
                <span className="chat-avatar">{message.role === "user" ? "You" : <Bot size={16} />}</span>
                <p>{message.text}</p>
              </div>
            ))
          )}
          {loading && (
            <div className="chat-message ai-message">
              <span className="chat-avatar"><Bot size={16} /></span>
              <p className="thinking"><i /><i /><i /> Thinking</p>
            </div>
          )}
        </div>

        <form className="chat-form" onSubmit={submit}>
          <input value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="Ask about your documents..." aria-label="Ask the AI assistant" />
          <button className="primary-button action-button" type="submit" disabled={loading || !question.trim()}>
            <Send size={17} /> Send
          </button>
        </form>
        <p className="chat-disclaimer">AI responses can make mistakes. Check important information in your documents.</p>
      </div>
    </section>
  );
}
