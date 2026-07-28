import React, { useState, useEffect } from 'react';
import { Users, Bot, Cpu, Zap, Activity, MessageSquare, Play, Pause, Plus, ShieldCheck, Code, CheckCircle } from 'lucide-react';

export default function TeamworkPreview({ lang = 'de', onLaunchTask }) {
  const [agents, setAgents] = useState([
    {
      id: 'lead-orchestrator',
      name: lang === 'de' ? 'Gemini 3.5 Lead Orchestrator' : 'Gemini 3.5 Lead Orchestrator',
      role: 'Main Planner & Coordinator',
      status: 'active',
      avatarColor: '#4285F4',
      model: 'Gemini 3.5 Pro (Deep Reasoning)',
      task: lang === 'de' ? 'Zielzerlegung & Agenten-Zuweisung' : 'Goal Decomposition & Agent Assignment',
      messagesCount: 14,
      load: 85
    },
    {
      id: 'code-synthesizer',
      name: 'Code Synthesizer Subagent',
      role: 'Frontend & Canvas Engineer',
      status: 'working',
      avatarColor: '#9B51E0',
      model: 'Gemini 3.5 Pro Code-Gen',
      task: lang === 'de' ? 'React Canvas & Web Sandbox Generierung' : 'React Canvas & Web Sandbox Generation',
      messagesCount: 28,
      load: 92
    },
    {
      id: 'vision-qa',
      name: 'Vision & Aesthetics Subagent',
      role: 'UI/UX Visual Quality Inspector',
      status: 'idle',
      avatarColor: '#D9657B',
      model: 'Gemini 3.5 Vision',
      task: lang === 'de' ? 'Wartet auf Web-App Component Render' : 'Waiting for Web App Component Render',
      messagesCount: 9,
      load: 12
    },
    {
      id: 'security-auditor',
      name: 'Security & Speed Auditor',
      role: 'Code & Vulnerability Scanner',
      status: 'completed',
      avatarColor: '#10B981',
      model: 'Gemini 3.5 Security Guard',
      task: lang === 'de' ? 'Zero-Vulnerability Security Check bestanden' : 'Passed Zero-Vulnerability Security Check',
      messagesCount: 17,
      load: 0
    }
  ]);

  const [logs, setLogs] = useState([
    { time: '02:03:10', sender: 'Gemini 3.5 Lead', text: lang === 'de' ? '🚀 /teamwork-preview gestartet: Initialisiere 3 spezialisierte Subagenten.' : '🚀 /teamwork-preview initialized: Spawning 3 specialized subagents.', type: 'system' },
    { time: '02:03:12', sender: 'Code Synthesizer', text: lang === 'de' ? '⚡ Generiere interaktives 3D Partikel Canvas Component in /scratch/src/Canvas.jsx' : '⚡ Generating interactive 3D particle canvas component in /scratch/src/Canvas.jsx', type: 'code' },
    { time: '02:03:14', sender: 'Security Auditor', text: lang === 'de' ? '🛡️ Überprüfe npm Pakete & Content Security Policy (CSP)... keine Schwachstellen.' : '🛡️ Checking npm packages & Content Security Policy (CSP)... zero vulnerabilities.', type: 'security' },
    { time: '02:03:16', sender: 'Vision QA', text: lang === 'de' ? '🎨 Farbpalette & Contrast Ratio nach Gemini 3.5 Standard validiert.' : '🎨 Color palette & contrast ratio validated against Gemini 3.5 standard.', type: 'ui' }
  ]);

  const [isRunning, setIsRunning] = useState(true);
  const [customTask, setCustomTask] = useState('');

  // Simulate live subagent activity pulse
  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      const timeStr = new Date().toLocaleTimeString('de-DE');
      const sampleEvents = [
        { sender: 'Code Synthesizer', text: lang === 'de' ? '🔄 Optimierte React State Re-Renders für 120 FPS Rendering.' : '🔄 Optimized React state re-renders for 120 FPS rendering.', type: 'code' },
        { sender: 'Gemini 3.5 Lead', text: lang === 'de' ? '🧠 Subagent Synchronisation durchgeführt. Fortlaufende Ziel-Überwachung active.' : '🧠 Subagent synchronization complete. Goal monitoring active.', type: 'system' },
        { sender: 'Vision QA', text: lang === 'de' ? '✨ Neon Glassmorphism Blur Filter Shader verifiziert.' : '✨ Neon glassmorphism blur filter shader verified.', type: 'ui' }
      ];
      const randomEv = sampleEvents[Math.floor(Math.random() * sampleEvents.length)];
      setLogs(prev => [{ time: timeStr, ...randomEv }, ...prev.slice(0, 15)]);
    }, 4000);

    return () => clearInterval(interval);
  }, [isRunning, lang]);

  const handleSendSwarmTask = (e) => {
    e.preventDefault();
    if (!customTask.trim()) return;

    const timeStr = new Date().toLocaleTimeString('de-DE');
    setLogs(prev => [
      { time: timeStr, sender: 'USER (Command)', text: `📌 /goal Swarm Task: "${customTask}"`, type: 'user' },
      { time: timeStr, sender: 'Gemini 3.5 Lead', text: lang === 'de' ? `🧠 Verteile Aufgabe an 3 Subagenten...` : `🧠 Distributing task to 3 subagents...`, type: 'system' },
      ...prev
    ]);
    if (onLaunchTask) onLaunchTask(customTask);
    setCustomTask('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Top Banner for Teamwork Preview */}
      <div className="glass-card gemini-border-glow" style={{ padding: '20px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Users size={22} color="#C084FC" />
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: '700' }}>
                {lang === 'de' ? 'Multi-Agenten Swarm Orchestrierung' : 'Multi-Agent Swarm Orchestration'}
              </h2>
              <span style={{ background: 'rgba(155, 81, 224, 0.2)', color: '#D8B4FE', border: '1px solid rgba(155, 81, 224, 0.4)', fontSize: '11px', padding: '2px 8px', borderRadius: '6px', fontWeight: '600' }}>
                /teamwork-preview ACTIVE
              </span>
            </div>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '6px', maxWidth: '700px' }}>
              {lang === 'de'
                ? 'Gemini 3.5 Pro führt autonome Subagenten aus, die parallel arbeiten, ohne den Haupt-Thread zu blockieren. Jeder Subagent hat spezialisierte Werkzeuge und eigenen Kontext.'
                : 'Gemini 3.5 Pro executes autonomous subagents working concurrently without blocking the main thread. Each subagent carries specialized tools and isolated context.'}
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button
              onClick={() => setIsRunning(!isRunning)}
              className="btn-secondary"
              style={{ fontSize: '13px' }}
            >
              {isRunning ? <Pause size={14} color="#F59E0B" /> : <Play size={14} color="#10B981" />}
              {isRunning ? (lang === 'de' ? 'Swarm Pausieren' : 'Pause Swarm') : (lang === 'de' ? 'Swarm Fortsetzen' : 'Resume Swarm')}
            </button>

            <button
              onClick={() => {
                const name = prompt(lang === 'de' ? 'Subagent Rolle eingeben (z.B. Data Analyst):' : 'Enter subagent role:');
                if (name) {
                  setAgents(prev => [
                    ...prev,
                    {
                      id: `subagent-${Date.now()}`,
                      name: `${name} Subagent`,
                      role: 'Specialized Task Worker',
                      status: 'active',
                      avatarColor: '#F59E0B',
                      model: 'Gemini 3.5 Flash Subagent',
                      task: 'Aktiv im Swarm',
                      messagesCount: 1,
                      load: 45
                    }
                  ]);
                }
              }}
              className="btn-primary"
              style={{ fontSize: '13px' }}
            >
              <Plus size={14} />
              {lang === 'de' ? 'Subagent Hinzufügen' : 'Spawn Subagent'}
            </button>
          </div>
        </div>
      </div>

      {/* Network Graph Visualizer & Agent Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
        {agents.map((agent) => (
          <div 
            key={agent.id}
            className="glass-card"
            style={{
              padding: '16px',
              position: 'relative',
              borderLeft: `4px solid ${agent.avatarColor}`,
              boxShadow: agent.status === 'working' ? `0 0 20px ${agent.avatarColor}33` : 'none'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  background: `${agent.avatarColor}22`,
                  border: `1px solid ${agent.avatarColor}55`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Bot size={20} color={agent.avatarColor} />
                </div>
                <div>
                  <h3 style={{ fontSize: '14px', fontWeight: '700', color: '#F1F5F9' }}>{agent.name}</h3>
                  <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>{agent.role}</span>
                </div>
              </div>

              {/* Status Badge */}
              <span style={{
                fontSize: '11px',
                padding: '2px 8px',
                borderRadius: '99px',
                fontWeight: '600',
                background: agent.status === 'working' ? 'rgba(155, 81, 224, 0.2)' : agent.status === 'active' ? 'rgba(66, 133, 244, 0.2)' : 'rgba(255, 255, 255, 0.05)',
                color: agent.status === 'working' ? '#C084FC' : agent.status === 'active' ? '#7CA8FF' : 'var(--text-muted)'
              }}>
                {agent.status.toUpperCase()}
              </span>
            </div>

            {/* Current Task Description */}
            <div style={{ marginTop: '12px', padding: '8px 10px', background: 'rgba(0, 0, 0, 0.2)', borderRadius: '8px', fontSize: '12px' }}>
              <div style={{ fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                {lang === 'de' ? 'Aktuelle Aufgabe' : 'Current Task'}
              </div>
              <div style={{ color: '#E2E8F0', marginTop: '2px', fontWeight: '500' }}>
                {agent.task}
              </div>
            </div>

            {/* Load bar & Stats */}
            <div style={{ marginTop: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                <span>{lang === 'de' ? 'Modell & Messages' : 'Model & Messages'}</span>
                <span>{agent.messagesCount} msgs | {agent.load}% CPU</span>
              </div>
              <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.08)', borderRadius: '2px', overflow: 'hidden' }}>
                <div style={{ width: `${agent.load}%`, height: '100%', background: agent.avatarColor, transition: 'width 0.5s ease' }} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Live Agent Communication Log */}
      <div className="glass-card" style={{ padding: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Activity size={18} color="#7CA8FF" />
            <h3 style={{ fontSize: '15px', fontWeight: '700' }}>
              {lang === 'de' ? 'Live Agent-to-Agent Kommunikations-Stream' : 'Live Agent-to-Agent Communication Stream'}
            </h3>
          </div>
          <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
            {lang === 'de' ? 'Reaktives Eventsystem (Non-Blocking)' : 'Reactive Event System (Non-Blocking)'}
          </span>
        </div>

        {/* Message Log Table */}
        <div style={{
          maxHeight: '240px',
          overflowY: 'auto',
          background: 'rgba(5, 7, 12, 0.6)',
          borderRadius: '10px',
          padding: '12px',
          fontFamily: 'var(--font-mono)',
          fontSize: '12px',
          border: '1px solid rgba(255, 255, 255, 0.05)'
        }}>
          {logs.map((log, index) => (
            <div key={index} style={{ padding: '6px 0', borderBottom: '1px solid rgba(255,255,255,0.03)', display: 'flex', gap: '12px' }}>
              <span style={{ color: 'var(--text-muted)', minWidth: '60px' }}>[{log.time}]</span>
              <span style={{ color: log.type === 'system' ? '#7CA8FF' : log.type === 'code' ? '#C084FC' : log.type === 'security' ? '#10B981' : '#F472B6', fontWeight: '600', minWidth: '130px' }}>
                {log.sender}:
              </span>
              <span style={{ color: '#E2E8F0', flex: 1 }}>{log.text}</span>
            </div>
          ))}
        </div>

        {/* Dispatch Custom Swarm Goal Form */}
        <form onSubmit={handleSendSwarmTask} style={{ marginTop: '16px', display: 'flex', gap: '10px' }}>
          <input
            type="text"
            value={customTask}
            onChange={(e) => setCustomTask(e.target.value)}
            placeholder={lang === 'de' ? 'Neues Ziel für den Swarm eingeben (z.B. /goal erstelle 3D Physik Engine UI)...' : 'Enter new swarm goal (e.g. /goal build 3D physics engine UI)...'}
            style={{
              flex: 1,
              background: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '10px',
              padding: '10px 14px',
              color: '#fff',
              fontSize: '13px',
              outline: 'none'
            }}
          />
          <button type="submit" className="btn-primary" style={{ fontSize: '13px' }}>
            <Zap size={14} />
            {lang === 'de' ? 'An Swarm Senden' : 'Dispatch to Swarm'}
          </button>
        </form>
      </div>

    </div>
  );
}
