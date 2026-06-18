'use client';
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const KNOWLEDGE_BASE = {
  greetings: ["hello", "hi", "hey", "start", "greetings"],
  skills: ["skills", "technologies", "stack", "react", "node", "ai", "tech"],
  contact: ["contact", "email", "hire", "freelance", "reach"],
  experience: ["experience", "work", "job", "history"],
  projects: ["projects", "portfolio", "build", "work"],
};

export function AgentChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hello! I'm Sumukh's AI Agent. How can I assist you today?", isBot: true }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen, isTyping]);

  const getBotResponse = (input) => {
    const lowerInput = input.toLowerCase();
    
    if (KNOWLEDGE_BASE.skills.some(k => lowerInput.includes(k))) {
      return "Sumukh is highly skilled in React, Node.js, Express, MongoDB, Next.js, Three.js, and AI integrations. He specializes in full-stack cinematic web applications.";
    }
    if (KNOWLEDGE_BASE.contact.some(k => lowerInput.includes(k))) {
      return "You can reach Sumukh directly at sumukhms@example.com or via LinkedIn. He's always open to discussing cutting-edge opportunities!";
    }
    if (KNOWLEDGE_BASE.experience.some(k => lowerInput.includes(k))) {
      return "Sumukh has extensive experience building highly scalable MERN stack applications, advanced 3D interactive graphics, and working with complex system architectures.";
    }
    if (KNOWLEDGE_BASE.projects.some(k => lowerInput.includes(k))) {
      return "Check out the 3D nodes on the home page! You can explore 'QuickCart' (Full Stack Delivery), 'Edugram' (Learning Platform), and 'Echomood' (AI Mood Tracker).";
    }
    if (KNOWLEDGE_BASE.greetings.some(k => lowerInput.includes(k))) {
      return "Hi there! Feel free to ask about Sumukh's skills, experience, or how to contact him.";
    }
    
    return "That's an interesting question. I'm currently programmed to answer questions about Sumukh's skills, experience, and contact info. Try asking me 'What are your skills?'";
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage = { text: inputValue, isBot: false };
    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate AI thinking delay
    setTimeout(() => {
      const response = getBotResponse(userMessage.text);
      setMessages(prev => [...prev, { text: response, isBot: true }]);
      setIsTyping(false);
    }, 1200 + Math.random() * 1000);
  };

  return (
    <div style={{ position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 9999 }}>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: 20, scale: 0.9, filter: 'blur(10px)' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            style={{
              width: '350px',
              height: '450px',
              marginBottom: '1rem',
              backgroundColor: 'rgba(15, 20, 25, 0.85)',
              backdropFilter: 'blur(15px)',
              WebkitBackdropFilter: 'blur(15px)',
              borderRadius: '20px',
              border: '1px solid rgba(0, 229, 255, 0.2)',
              boxShadow: '0 20px 40px rgba(0,0,0,0.5), 0 0 20px rgba(0,229,255,0.1)',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              fontFamily: "'Inter', sans-serif"
            }}
          >
            {/* Header */}
            <div style={{ 
              padding: '1rem', 
              borderBottom: '1px solid rgba(255,255,255,0.1)',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              background: 'linear-gradient(to right, rgba(0,229,255,0.1), transparent)'
            }}>
              <div style={{
                width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#00e5ff',
                boxShadow: '0 0 10px #00e5ff'
              }} />
              <div style={{ color: '#fff', fontWeight: 600, fontSize: '0.9rem', letterSpacing: '1px' }}>
                SUMUKH_AI_AGENT
              </div>
            </div>

            {/* Messages Area */}
            <div style={{ flex: 1, padding: '1rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {messages.map((msg, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{
                    alignSelf: msg.isBot ? 'flex-start' : 'flex-end',
                    maxWidth: '80%',
                    padding: '10px 14px',
                    borderRadius: msg.isBot ? '4px 16px 16px 16px' : '16px 4px 16px 16px',
                    backgroundColor: msg.isBot ? 'rgba(255,255,255,0.05)' : 'rgba(0,229,255,0.2)',
                    border: msg.isBot ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,229,255,0.4)',
                    color: msg.isBot ? '#ccc' : '#fff',
                    fontSize: '0.85rem',
                    lineHeight: '1.5'
                  }}
                >
                  {msg.text}
                </motion.div>
              ))}
              {isTyping && (
                <motion.div 
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  style={{
                    alignSelf: 'flex-start',
                    padding: '10px 14px',
                    borderRadius: '4px 16px 16px 16px',
                    backgroundColor: 'rgba(255,255,255,0.05)',
                    color: '#00e5ff',
                    fontSize: '0.8rem',
                    fontStyle: 'italic'
                  }}
                >
                  Analyzing data...
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <form onSubmit={handleSend} style={{ padding: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)', display: 'flex', gap: '8px' }}>
              <input 
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about my skills..."
                style={{
                  flex: 1,
                  background: 'rgba(0,0,0,0.5)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px',
                  padding: '10px 14px',
                  color: '#fff',
                  fontSize: '0.85rem',
                  outline: 'none',
                }}
              />
              <button 
                type="submit"
                style={{
                  background: 'rgba(0,229,255,0.2)',
                  border: '1px solid rgba(0,229,255,0.5)',
                  borderRadius: '8px',
                  color: '#00e5ff',
                  padding: '0 16px',
                  cursor: 'pointer',
                  fontWeight: 600
                }}
              >
                Send
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          backgroundColor: isOpen ? 'rgba(255,0,110,0.2)' : 'rgba(0,229,255,0.2)',
          border: isOpen ? '1px solid rgba(255,0,110,0.5)' : '1px solid rgba(0,229,255,0.5)',
          backdropFilter: 'blur(10px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          boxShadow: isOpen ? '0 0 20px rgba(255,0,110,0.2)' : '0 0 20px rgba(0,229,255,0.2)',
          color: isOpen ? '#ff006e' : '#00e5ff',
          float: 'right'
        }}
      >
        {isOpen ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          </svg>
        )}
      </motion.button>
    </div>
  );
}
