import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Send,
  Radio,
  MapPin,
  Mail,
  CheckCircle2,
  Globe,
  ChevronUp,
} from 'lucide-react';
import confetti from 'canvas-confetti';

// Inline Crisp Sci-Fi SVG Icons for Social Networks
const InstagramIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const LinkedinIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const YoutubeIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
    <polygon points="10 15 15 12 10 9 10 15" />
  </svg>
);

const TwitterIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
    <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
  </svg>
);
const FacebookIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

export function ContactDockingOverlay({ onReturnToTop, onHoverChirp, onClickSound }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    institute: '',
    category: 'General Inquiry',
    message: '',
  });

  const [transmissionStatus, setTransmissionStatus] = useState('idle'); // 'idle' | 'transmitting' | 'sent'

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    onClickSound?.();
    setTransmissionStatus('transmitting');

    setTimeout(() => {
      setTransmissionStatus('sent');
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.7 },
        colors: ['#00f2fe', '#7928ca', '#ff007a', '#10b981'],
      });
    }, 1200);
  };

  return (
    <section className="relative min-h-screen w-full flex flex-col justify-between px-4 pt-24 pb-12 pointer-events-none">
      <div className="max-w-6xl w-full mx-auto space-y-12 pointer-events-auto my-auto">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-3"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-dim border border-cyan-neon/40 text-cyan-neon text-xs font-mono font-bold uppercase tracking-wider">
            <Radio className="w-3.5 h-3.5" />
            <span>SECTOR 05 // COMMAND TERMINAL & DOCKING DECK</span>
          </div>

          <h2 className="font-orbitron font-black text-3xl md:text-5xl text-white uppercase tracking-tight">
            ORBITAL{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-neon via-violet-400 to-magenta-neon">
              DOCKING & TRANSMISSION
            </span>
          </h2>

          <p className="text-sm font-rajdhani text-slate-300 max-w-xl mx-auto">
            You have successfully navigated through the Techfest universe. Establish sub-space transmission with the IIT Bombay Organising Committee.
          </p>
        </motion.div>

        {/* Two-Column Command Center: Terminal Form & Hangar Telemetry */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Transmission Terminal Form (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 cyber-glass p-6 md:p-8 rounded-3xl border border-cyan-neon/30 shadow-neon-cyan relative"
          >
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
              <div className="flex items-center gap-2 text-xs font-orbitron font-bold text-cyan-neon uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-cyan-neon animate-ping" />
                <span>COMM-LINK ENCRYPTION: SECURE</span>
              </div>
              <span className="text-[10px] font-mono text-slate-500">NODE ID: IITB-TF-2026</span>
            </div>

            {transmissionStatus === 'sent' ? (
              <div className="py-12 flex flex-col items-center text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center text-emerald-400">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-orbitron font-black text-xl text-white uppercase">
                  TRANSMISSION RECEIVED
                </h3>
                <p className="text-sm font-rajdhani text-slate-300 max-w-md">
                  Your payload packet has been routed to the Techfest IIT Bombay Command Deck. Our coordinators will initiate contact via your frequency shortly.
                </p>
                <button
                  onClick={() => {
                    onClickSound?.();
                    setTransmissionStatus('idle');
                    setFormData({ name: '', email: '', institute: '', category: 'General Inquiry', message: '' });
                  }}
                  className="mt-4 px-6 py-2.5 rounded-xl cyber-glass border border-cyan-neon text-cyan-neon font-orbitron text-xs uppercase tracking-wider hover:bg-cyan-dim cursor-pointer"
                >
                  Send Another Transmission
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-mono text-slate-300 uppercase tracking-wider">Pilot / Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Commander Aryan"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-space-950/80 border border-slate-700 focus:border-cyan-neon text-white text-xs font-mono outline-none transition-all"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono text-slate-300 uppercase tracking-wider">Frequency / Email</label>
                    <input
                      type="email"
                      required
                      placeholder="aryan@institute.edu"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-space-950/80 border border-slate-700 focus:border-cyan-neon text-white text-xs font-mono outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-mono text-slate-300 uppercase tracking-wider">Institute / Affiliation</label>
                    <input
                      type="text"
                      placeholder="e.g. IIT Bombay / MIT"
                      value={formData.institute}
                      onChange={(e) => setFormData({ ...formData, institute: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-space-950/80 border border-slate-700 focus:border-cyan-neon text-white text-xs font-mono outline-none transition-all"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono text-slate-300 uppercase tracking-wider">Transmission Channel</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-space-950/80 border border-slate-700 focus:border-cyan-neon text-white text-xs font-mono outline-none transition-all"
                    >
                      <option value="General Inquiry">General Inquiries</option>
                      <option value="Competitions & Robowars">Competitions & Robowars</option>
                      <option value="Sponsorship & Partnership">Sponsorship & Alliances</option>
                      <option value="Campus Ambassador">Campus Ambassador Program</option>
                      <option value="Media & Press">Media & Press Passes</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-mono text-slate-300 uppercase tracking-wider">Encrypted Payload / Message</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Enter your message or inquiry for the Techfest team..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-space-950/80 border border-slate-700 focus:border-cyan-neon text-white text-xs font-mono outline-none transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={transmissionStatus === 'transmitting'}
                  onMouseEnter={onHoverChirp}
                  className="w-full py-3.5 rounded-xl font-orbitron font-bold text-xs tracking-wider uppercase text-space-950 bg-gradient-to-r from-cyan-neon via-blue-400 to-magenta-neon shadow-neon-cyan hover:shadow-neon-magenta transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer transform hover:scale-101"
                >
                  {transmissionStatus === 'transmitting' ? (
                    <>
                      <Radio className="w-4 h-4 animate-spin text-space-950" />
                      <span>BEAMING ENCRYPTED PAYLOAD...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>TRANSMIT TO TECHFEST HQ</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>

          {/* Contact Dossier & Social Relays (5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 space-y-4"
          >
            {/* Headquarters Location Card */}
            <div className="p-6 rounded-3xl cyber-glass border border-slate-800 space-y-4">
              <h3 className="font-orbitron font-bold text-sm text-white uppercase tracking-wider flex items-center gap-2">
                <MapPin className="w-4 h-4 text-cyan-neon" />
                <span>Orbital Ground Station</span>
              </h3>

              <p className="text-xs font-rajdhani text-slate-300 leading-relaxed">
                Techfest Office, Students Activity Centre (SAC),<br />
                Indian Institute of Technology Bombay,<br />
                Powai, Mumbai, Maharashtra 400076, India
              </p>

              <div className="pt-2 border-t border-slate-800 space-y-2 text-xs font-mono text-slate-300">
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-cyan-neon" />
                  <a href="mailto:techfest@iitb.ac.in" className="hover:text-cyan-neon transition-colors">
                    techfest@iitb.ac.in
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="w-3.5 h-3.5 text-magenta-neon" />
                  <a href="https://techfest.org/" target="_blank" rel="noopener noreferrer" className="hover:text-magenta-neon transition-colors">
                    techfest.org
                  </a>
                </div>
              </div>
            </div>

            {/* Social Signal Transceivers */}
            <div className="p-6 rounded-3xl cyber-glass border border-slate-800 space-y-4">
              <h3 className="font-orbitron font-bold text-sm text-white uppercase tracking-wider">
                Sub-Space Social Networks
              </h3>

              <div className="grid grid-cols-2 gap-2">
                {[
                  { name: 'Instagram', handle: '@techfest_iitbombay', icon: <InstagramIcon />, url: 'https://www.instagram.com/techfest_iitbombay/' },
                  { name: 'LinkedIn', handle: 'Techfest, IIT Bombay', icon: <LinkedinIcon />, url: 'https://in.linkedin.com/company/techfest' },
                  { name: 'Facebook', handle: 'Techfest, IIT Bombay', icon: <FacebookIcon />, url: 'https://www.facebook.com/iitbombaytechfest/' },
                  { name: 'Official Web', handle: 'techfest.org', icon: <Globe className="w-4 h-4" />, url: 'https://techfest.org/' },
                  { name: 'YouTube', handle: 'Techfest IITB', icon: <YoutubeIcon />, url: 'https://www.youtube.com/@techfestiitbombay_official' },
                  { name: 'X / Twitter', handle: '@Techfest_IITB', icon: <TwitterIcon />, url: 'https://twitter.com/Techfest_IITB' },
                ].map((s, idx) => (
                  <a
                    key={idx}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={onHoverChirp}
                    title={`${s.name}: ${s.handle}`}
                    className="p-2.5 rounded-xl bg-space-950/80 border border-slate-800 hover:border-cyan-neon transition-all flex items-center gap-2 text-slate-300 hover:text-cyan-neon text-xs font-mono group"
                  >
                    <span className="text-cyan-400 group-hover:scale-110 transition-transform">{s.icon}</span>
                    <span className="truncate">{s.name}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Return to Genesis Orbit Button */}
            <button
              onClick={() => {
                onClickSound?.();
                onReturnToTop();
              }}
              onMouseEnter={onHoverChirp}
              className="w-full py-3.5 px-4 rounded-2xl cyber-glass border border-magenta-neon/40 text-magenta-neon hover:bg-magenta-dim hover:border-magenta-neon font-orbitron font-bold text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(255,0,122,0.2)]"
            >
              <ChevronUp className="w-4 h-4 animate-bounce" />
              <span>ENGAGE WARP THRUSTERS // RETURN TO ORBIT</span>
            </button>

          </motion.div>
        </div>

        {/* Footer Bar */}
        <footer className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-400">
          <div>
            © 2026 Techfest, IIT Bombay. All Rights Reserved.
          </div>
          <div className="flex items-center gap-4 text-slate-500">
            <span>LAT 19.1334° N, 72.9133° E</span>
            <span>•</span>
            <span className="text-cyan-neon">VOYAGE THROUGH INNOVATION</span>
          </div>
        </footer>

      </div>
    </section>
  );
}
