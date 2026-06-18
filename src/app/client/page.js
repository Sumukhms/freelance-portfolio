'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { DARK_LUXURY, VIBRANT_GRADIENT } from '@/lib/designTokens';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function ClientPortal() {
  const router = useRouter();
  const [activeView, setActiveView] = useState('hub'); // 'hub', 'intake', 'login', 'dashboard'
  
  // Intake Form State
  const [formData, setFormData] = useState({ name: '', email: '', budget: '', timeline: '', description: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Login State
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const handleIntakeSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      const result = await response.json();
      if (result.success) {
        setSubmitSuccess(true);
      } else {
        alert('Failed to send inquiry. Please try again.');
      }
    } catch (error) {
      console.error(error);
      alert('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'admin123' || password.toLowerCase() === 'quickcart') {
      setActiveView('dashboard');
    } else {
      setLoginError('Invalid access code. Please check your client documentation.');
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#030303',
      backgroundImage: `radial-gradient(circle at 50% 0%, rgba(0, 229, 255, 0.1) 0%, transparent 50%)`,
      padding: '10vh 5vw',
      fontFamily: "var(--font-inter), sans-serif",
      color: '#fff',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }}>
      
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ width: '100%', maxWidth: '800px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4rem' }}
      >
        <div style={{ fontFamily: "var(--font-space), sans-serif", fontSize: '1.5rem', fontWeight: 700, letterSpacing: '1px' }}>
          SUMUKH<span style={{ color: '#00e5ff' }}>.OS</span>
        </div>
        <button 
          onClick={() => activeView === 'hub' ? router.push('/') : setActiveView('hub')}
          style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer', fontFamily: "var(--font-code)", fontSize: '0.9rem' }}
        >
          {activeView === 'hub' ? '← Back to Site' : '← Back to Hub'}
        </button>
      </motion.div>

      <AnimatePresence mode="wait">
        
        {/* VIEW: MAIN HUB */}
        {activeView === 'hub' && (
          <motion.div 
            key="hub"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
            style={{ width: '100%', maxWidth: '800px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}
          >
            {/* Start Project Card */}
            <Card theme={DARK_LUXURY} style={{ padding: '3rem 2rem', textAlign: 'center', cursor: 'pointer' }} onClick={() => setActiveView('intake')}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🚀</div>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', fontFamily: "var(--font-space)" }}>Start a Project</h2>
              <p style={{ color: '#888', marginBottom: '2rem', lineHeight: 1.6 }}>Submit a project inquiry, scope details, and budget requirements to get a custom quote.</p>
              <Button theme={DARK_LUXURY} variant="primary" style={{ width: '100%' }}>Begin Intake →</Button>
            </Card>

            {/* Client Portal Card */}
            <Card theme={VIBRANT_GRADIENT} style={{ padding: '3rem 2rem', textAlign: 'center', cursor: 'pointer' }} onClick={() => setActiveView('login')}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔐</div>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', fontFamily: "var(--font-space)" }}>Client Portal</h2>
              <p style={{ color: '#888', marginBottom: '2rem', lineHeight: 1.6 }}>Secure access for existing clients to view project milestones, deliverables, and invoices.</p>
              <Button theme={VIBRANT_GRADIENT} variant="secondary" style={{ width: '100%' }}>Access Portal</Button>
            </Card>
          </motion.div>
        )}

        {/* VIEW: INTAKE FORM */}
        {activeView === 'intake' && (
          <motion.div
            key="intake"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            style={{ width: '100%', maxWidth: '600px' }}
          >
            <h1 style={{ fontSize: '2.5rem', fontFamily: "var(--font-space)", marginBottom: '0.5rem' }}>Project Inquiry</h1>
            <p style={{ color: '#888', marginBottom: '2rem' }}>Fill out the details below. I typically respond within 24 hours.</p>

            {submitSuccess ? (
              <Card theme={DARK_LUXURY} style={{ textAlign: 'center', padding: '4rem 2rem' }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>✅</div>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Inquiry Received!</h2>
                <p style={{ color: '#888', marginBottom: '2rem' }}>Your project details have been securely transmitted to my inbox. I will review them and get back to you shortly.</p>
                <Button theme={DARK_LUXURY} onClick={() => setActiveView('hub')}>Return to Hub</Button>
              </Card>
            ) : (
              <form onSubmit={handleIntakeSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#ccc' }}>Full Name</label>
                    <input required type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff', outline: 'none' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#ccc' }}>Email Address</label>
                    <input required type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff', outline: 'none' }} />
                  </div>
                </div>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#ccc' }}>Estimated Budget</label>
                    <select required value={formData.budget} onChange={(e) => setFormData({...formData, budget: e.target.value})} style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff', outline: 'none', appearance: 'none' }}>
                      <option value="" disabled>Select a budget</option>
                      <option value="under5k">&lt; $5,000</option>
                      <option value="5k-10k">$5,000 - $10,000</option>
                      <option value="10k+">$10,000+</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#ccc' }}>Timeline</label>
                    <select required value={formData.timeline} onChange={(e) => setFormData({...formData, timeline: e.target.value})} style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff', outline: 'none', appearance: 'none' }}>
                      <option value="" disabled>Select a timeline</option>
                      <option value="urgent">ASAP / Urgent</option>
                      <option value="1month">1 Month</option>
                      <option value="flexible">Flexible</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#ccc' }}>Project Scope & Description</label>
                  <textarea required value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} rows={5} style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff', outline: 'none', resize: 'vertical' }} placeholder="Tell me about what we are building..." />
                </div>

                <Button theme={DARK_LUXURY} variant="primary" style={{ marginTop: '1rem', padding: '1rem' }} disabled={isSubmitting}>
                  {isSubmitting ? 'Encrypting & Sending...' : 'Submit Inquiry'}
                </Button>
              </form>
            )}
          </motion.div>
        )}

        {/* VIEW: SECURE LOGIN */}
        {activeView === 'login' && (
          <motion.div
            key="login"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            style={{ width: '100%', maxWidth: '400px', marginTop: '10vh' }}
          >
            <Card theme={VIBRANT_GRADIENT} style={{ padding: '3rem 2rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(255, 0, 110, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                <span style={{ fontSize: '1.5rem' }}>🔒</span>
              </div>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', fontFamily: "var(--font-space)" }}>Secure Access</h2>
              <p style={{ color: '#888', marginBottom: '2rem', textAlign: 'center', fontSize: '0.9rem' }}>Enter your project access code to view timelines and deliverables.</p>
              
              <form onSubmit={handleLogin} style={{ width: '100%' }}>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter Access Code"
                  style={{ width: '100%', padding: '12px', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255, 0, 110, 0.3)', borderRadius: '8px', color: '#fff', outline: 'none', textAlign: 'center', letterSpacing: '2px', marginBottom: '1rem' }} 
                />
                {loginError && <div style={{ color: '#ff006e', fontSize: '0.8rem', textAlign: 'center', marginBottom: '1rem' }}>{loginError}</div>}
                <Button theme={VIBRANT_GRADIENT} variant="primary" style={{ width: '100%' }}>Decrypt & Enter</Button>
              </form>
              <div style={{ marginTop: '1.5rem', fontSize: '0.8rem', color: '#555', fontFamily: "var(--font-code)" }}>Hint: Try 'admin123'</div>
            </Card>
          </motion.div>
        )}

        {/* VIEW: SECURE DASHBOARD (MOCK) */}
        {activeView === 'dashboard' && (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ width: '100%', maxWidth: '900px' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem' }}>
              <div>
                <div style={{ color: '#00e5ff', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '0.5rem' }}>Active Project</div>
                <h1 style={{ fontSize: '2.5rem', fontFamily: "var(--font-space)", margin: 0 }}>QuickCart Architecture</h1>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ color: '#888', fontSize: '0.9rem' }}>Status</div>
                <div style={{ color: '#33ff66', fontWeight: 600 }}>🟢 In Progress</div>
              </div>
            </div>

            <Card theme={DARK_LUXURY} style={{ padding: '2rem', marginBottom: '2rem' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem' }}>Development Timeline</h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: '#33ff66', boxShadow: '0 0 10px #33ff66' }} />
                  <div>
                    <div style={{ fontWeight: 600 }}>Phase 1: Database Schema & Auth</div>
                    <div style={{ color: '#888', fontSize: '0.9rem' }}>Completed on June 15</div>
                  </div>
                </div>
                
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: '2px solid #00e5ff', background: 'rgba(0, 229, 255, 0.2)' }} />
                  <div>
                    <div style={{ fontWeight: 600, color: '#00e5ff' }}>Phase 2: Socket.IO Integration</div>
                    <div style={{ color: '#888', fontSize: '0.9rem' }}>In Progress — ETA: June 20</div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: '2px solid #555' }} />
                  <div>
                    <div style={{ fontWeight: 600, color: '#555' }}>Phase 3: Stripe Checkout</div>
                    <div style={{ color: '#555', fontSize: '0.9rem' }}>Upcoming</div>
                  </div>
                </div>
              </div>
            </Card>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
               <Card theme={DARK_LUXURY} style={{ padding: '2rem' }}>
                 <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Latest Deliverables</h3>
                 <ul style={{ listStyleType: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                   <li><a href="#" style={{ color: '#00e5ff', textDecoration: 'none' }}>📄 API_Documentation_v2.pdf</a></li>
                   <li><a href="#" style={{ color: '#00e5ff', textDecoration: 'none' }}>🎨 Figma_Design_System.fig</a></li>
                 </ul>
               </Card>
               <Card theme={DARK_LUXURY} style={{ padding: '2rem' }}>
                 <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Invoices</h3>
                 <ul style={{ listStyleType: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                   <li style={{ display: 'flex', justifyContent: 'space-between' }}>
                     <span style={{ color: '#888' }}>INV-001 (Deposit)</span>
                     <span style={{ color: '#33ff66' }}>Paid</span>
                   </li>
                   <li style={{ display: 'flex', justifyContent: 'space-between' }}>
                     <span style={{ color: '#888' }}>INV-002 (Milestone 1)</span>
                     <span style={{ color: '#ffbd2e' }}>Pending</span>
                   </li>
                 </ul>
               </Card>
            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
