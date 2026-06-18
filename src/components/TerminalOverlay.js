'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { PROJECTS_DATA } from '@/data/projects';

export function TerminalOverlay() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    { type: 'system', text: 'SUMUKH OS v2.0.4 initialized.' },
    { type: 'system', text: 'Type "help" to see available commands.' }
  ]);
  const inputRef = useRef(null);
  const endOfHistoryRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      // Toggle terminal with backtick or Ctrl+K
      if (e.key === '`' || (e.ctrlKey && e.key === 'k') || (e.metaKey && e.key === 'k')) {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      
      // Close terminal with Escape
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // Auto-focus input when terminal opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current.focus(), 100);
    }
  }, [isOpen]);

  // Scroll to bottom when history changes
  useEffect(() => {
    if (endOfHistoryRef.current) {
      endOfHistoryRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [history]);

  const handleCommand = (e) => {
    if (e.key === 'Enter') {
      const cmd = input.trim().toLowerCase();
      
      const newHistory = [...history, { type: 'input', text: `guest@sumukh.dev:~$ ${input}` }];
      
      if (cmd === 'help') {
        newHistory.push({ type: 'output', text: 'Available commands:\n  whoami    - Display developer info\n  projects  - List all projects\n  cd <dir>  - Navigate to a project (e.g., cd quickcart)\n  hire      - Start a project inquiry\n  client    - Access client portal\n  fetch api/projects/<id> - Fetch project data via simulated API\n  devmode on/off - Toggle performance metrics\n  contact   - Display contact info\n  clear     - Clear terminal\n  exit      - Close terminal' });
      } else if (cmd === 'whoami') {
        newHistory.push({ type: 'output', text: 'Sumukh M S - Full Stack Developer. Currently building scalable systems and immersive web experiences.' });
      } else if (cmd === 'projects' || cmd === 'ls' || cmd === 'ls projects') {
        newHistory.push({ type: 'output', text: 'drwxr-xr-x  quickcart\ndrwxr-xr-x  edugram\ndrwxr-xr-x  echomood' });
      } else if (cmd.startsWith('cd ')) {
        const target = cmd.split(' ')[1];
        if (['quickcart', 'edugram', 'echomood'].includes(target)) {
          newHistory.push({ type: 'output', text: `Navigating to /showcase/${target}...` });
          setHistory(newHistory);
          setInput('');
          setTimeout(() => {
            setIsOpen(false);
            router.push(`/showcase/${target}`);
          }, 800);
          return;
        } else if (target === '..') {
          newHistory.push({ type: 'output', text: `Navigating to Home...` });
          setHistory(newHistory);
          setInput('');
          setTimeout(() => {
            setIsOpen(false);
            router.push(`/`);
          }, 800);
          return;
        } else {
          newHistory.push({ type: 'error', text: `cd: no such project: ${target}` });
        }
      } else if (cmd === 'hire' || cmd === 'client') {
        newHistory.push({ type: 'output', text: 'Redirecting to Client Management Suite...' });
        setTimeout(() => {
          router.push('/client');
          setIsOpen(false);
        }, 500);
      } else if (cmd.startsWith('fetch api/projects/')) {
        const target = cmd.split('fetch api/projects/')[1];
        if (PROJECTS_DATA[target]) {
          newHistory.push({ type: 'output', text: `HTTP/1.1 200 OK\nContent-Type: application/json\n\n${JSON.stringify(PROJECTS_DATA[target], null, 2)}` });
        } else {
          newHistory.push({ type: 'error', text: `HTTP/1.1 404 Not Found\n{"error": "Project ${target} not found"}` });
        }
      } else if (cmd === 'devmode on') {
        localStorage.setItem('devMode', 'true');
        window.dispatchEvent(new Event('devModeToggle'));
        newHistory.push({ type: 'output', text: 'Developer Mode ENABLED.\nLive WebGL performance metrics are now active.' });
      } else if (cmd === 'devmode off') {
        localStorage.setItem('devMode', 'false');
        window.dispatchEvent(new Event('devModeToggle'));
        newHistory.push({ type: 'output', text: 'Developer Mode DISABLED.' });
      } else if (cmd === 'contact') {
        newHistory.push({ type: 'output', text: 'GitHub: github.com/Sumukhms\nLinkedIn: linkedin.com/in/sumukh-m-s-04a1aa25b/\nEmail: contact@sumukh.dev' });
      } else if (cmd === 'clear') {
        setHistory([]);
        setInput('');
        return;
      } else if (cmd === 'exit') {
        setIsOpen(false);
        setInput('');
        return;
      } else if (cmd !== '') {
        newHistory.push({ type: 'error', text: `Command not found: ${cmd}` });
      }
      
      setHistory(newHistory);
      setInput('');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ y: '-100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 25 }}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '60vh',
            zIndex: 99999,
            background: 'rgba(5, 5, 10, 0.85)',
            backdropFilter: 'blur(20px)',
            borderBottom: '1px solid rgba(0, 229, 255, 0.3)',
            boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
            fontFamily: "'JetBrains Mono', monospace",
            color: '#00e5ff',
            padding: '2rem',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', borderBottom: '1px solid rgba(0, 229, 255, 0.2)', paddingBottom: '0.5rem' }}>
            <div style={{ fontSize: '0.9rem', color: '#888' }}>Terminal — bash — 80x24</div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <div style={{ fontSize: '0.8rem', color: '#888', marginRight: '16px' }}>Press ESC to close</div>
              <button 
                onClick={() => setIsOpen(false)}
                style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer', fontSize: '1rem' }}
              >
                ✕
              </button>
            </div>
          </div>
          
          <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {history.map((line, i) => (
              <div key={i} style={{ 
                color: line.type === 'error' ? '#ff006e' : line.type === 'input' ? '#fff' : '#00e5ff',
                whiteSpace: 'pre-wrap',
                lineHeight: 1.5,
                fontSize: '0.95rem'
              }}>
                {line.text}
              </div>
            ))}
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
              <span style={{ color: '#7c3aed', fontWeight: 'bold' }}>guest@sumukh.dev:~$</span>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleCommand}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#fff',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.95rem',
                  outline: 'none',
                  flex: 1,
                  caretColor: '#00e5ff'
                }}
                autoComplete="off"
                spellCheck="false"
              />
            </div>
            <div ref={endOfHistoryRef} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
