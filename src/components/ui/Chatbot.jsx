import React, { useState, useEffect, useRef } from 'react';
import Groq from "groq-sdk";
import { SYSTEM_PROMPT } from '../../data/chatbotConfig';
import './Chatbot.css';

const groq = new Groq({
  apiKey: import.meta.env.VITE_GROQ_API_KEY, 
  dangerouslyAllowBrowser: true 
});

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', text: "Welcome to AURELIAN. How may I assist your collection journey?" }
  ]);

  const chatEndRef = useRef(null);
  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  // --- NEW: Function to format the response with spacing ---
  const formatResponse = (text) => {
    return text.split('\n').map((line, i) => (
      <React.Fragment key={i}>
        {line}
        <br />
        {/* Agar line number se start ho rahi hai (e.g. 1. 2.), toh extra space add karo */}
        {/^\d+\./.test(line) && <div style={{ height: '8px' }} />} 
      </React.Fragment>
    ));
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    const updatedMessages = [...messages, { role: 'user', text: userMsg }];
    setMessages(updatedMessages);
    setInput("");
    setIsLoading(true);

    try {
      const chatCompletion = await groq.chat.completions.create({
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...updatedMessages.map(m => ({ role: m.role, content: m.text }))
        ],
        model: "llama-3.1-8b-instant",
      });

      const botResponse = chatCompletion.choices[0]?.message?.content;
      setMessages(prev => [...prev, { role: 'assistant', text: botResponse }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', text: "Connection lost. Please try again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="chatbot-wrapper">
      {isOpen && (
        <div className="chat-window">
          <div className="chat-header">
            <span>AURELIAN AI</span>
            <button className="close-chat-btn" onClick={() => setIsOpen(false)}>✕</button>
          </div>
          
          <div className="chat-body">
            {messages.map((m, i) => (
              <div key={i} className={`chat-msg ${m.role === 'assistant' ? 'bot' : 'user'}`}>
                {/* Use the format function here */}
                {m.role === 'assistant' ? formatResponse(m.text) : m.text}
              </div>
            ))}
            {isLoading && <div className="chat-msg bot">Formulating response...</div>}
            <div ref={chatEndRef} />
          </div>

          <div className="chat-footer">
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Inquire about art..."
              disabled={isLoading}
            />
            <button className="send-inner-btn" onClick={handleSend} disabled={!input.trim() || isLoading}>→</button>
          </div>
        </div>
      )}

      {!isOpen && (
        <button className="chat-btn" onClick={() => setIsOpen(true)}>
          CONCIERGE
        </button>
      )}
    </div>
  );
};

export default Chatbot;