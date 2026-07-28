import React, { useState } from 'react';
import Header from './components/Header';
import ChatView from './components/ChatView';
import TeamworkPreview from './components/TeamworkPreview';
import ArtifactViewer from './components/ArtifactViewer';
import MultimodalInput from './components/MultimodalInput';
import { Sparkles, Brain, Users, Code, ShieldCheck, Zap } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function App() {
  const [activeTab, setActiveTab] = useState('chat'); // 'chat' | 'teamwork' | 'artifacts'
  const [lang, setLang] = useState('de'); // 'de' | 'en'
  const [reasoningMode, setReasoningMode] = useState(true);
  const [isThinking, setIsThinking] = useState(false);

  // Initial greeting conversation
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      timestamp: '02:03',
      text: lang === 'de' 
        ? 'Willkommen bei Gemini 3.5 Pro. Ich bin das fortschrittlichste KI-Modell von Google mit 64k Deep Reasoning, autonomer Multi-Agenten Orchestrierung (/teamwork-preview) und Live Code/Canvas Ausführung. Wie kann ich dir heute helfen?'
        : 'Welcome to Gemini 3.5 Pro. I am Google\'s most advanced AI model featuring 64k Deep Reasoning, autonomous multi-agent orchestration (/teamwork-preview), and live Code/Canvas execution. How can I assist you today?',
      thinkingSteps: [
        { title: '1. Model Initialization', detail: 'Gemini 3.5 Pro Architecture loaded (1.8T MoE parameters with 64k reasoning budget)', status: 'completed' },
        { title: '2. Subagent Engine Check', detail: 'Multi-Agent Reactive Event Loop verified & ready for /teamwork-preview execution', status: 'completed' },
        { title: '3. Multimodal Sandbox Ready', detail: 'HTML/JS Live Web Canvas Renderer enabled with zero latency', status: 'completed' }
      ],
      reasoningTime: '0.12s',
      tokenCount: 2480,
      hasArtifact: true
    }
  ]);

  const [currentThinkingSteps, setCurrentThinkingSteps] = useState([]);

  // Send message handler with simulated Gemini 3.5 Pro Deep Thinking
  const handleSendMessage = (userText, attachments = []) => {
    const timeStr = new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
    
    // Check if prompt includes teamwork or goal
    const isTeamworkPrompt = userText.toLowerCase().includes('/teamwork') || userText.toLowerCase().includes('agent') || userText.toLowerCase().includes('swarm');
    
    const newMsg = {
      role: 'user',
      timestamp: timeStr,
      text: userText,
      attachments
    };

    setMessages(prev => [...prev, newMsg]);
    setIsThinking(true);

    // Dynamic Thinking Steps Simulation
    const steps = [
      { title: '1. Problem Framework & Logical Decomposition', detail: `Analyzing request "${userText.slice(0, 40)}..." across multi-hop reasoning nodes`, status: 'active' },
      { title: '2. Deep Reasoning & Edge Case Check', detail: 'Verifying mathematical & algorithmic correctness, evaluating non-blocking subagent delegation', status: 'active' },
      { title: '3. Code & Artifact Synthesis', detail: 'Constructing reactive canvas app and validating zero-vulnerability code execution', status: 'active' }
    ];
    setCurrentThinkingSteps(steps);

    setTimeout(() => {
      setCurrentThinkingSteps(prev => prev.map(s => ({ ...s, status: 'completed' })));
      
      let replyText = '';
      let hasArtifact = false;

      if (isTeamworkPrompt) {
        replyText = lang === 'de'
          ? `🚀 /teamwork-preview wurde für deine Anfrage aktiviert! Ich habe 4 autonome Subagenten (Lead Architect, Code Synthesizer, Vision QA und Security Auditor) im Swarm-Modus gestartet.\n\nDie Agenten arbeiten parallel in isolierten Threads und tauschen reaktiv Nachrichten aus.`
          : `🚀 /teamwork-preview was activated for your request! I launched 4 autonomous subagents (Lead Architect, Code Synthesizer, Vision QA, and Security Auditor) in swarm mode.`;
        setActiveTab('teamwork');
      } else {
        replyText = lang === 'de'
          ? `Gemini 3.5 Pro hat die Analyse abgeschlossen (Confidence: 99.85%).\n\nIch habe ein interaktives Live Web-Canvas Artifact in der Sandumgebung gerendert. Du kannst dir die Physik-Partikel-Simulation im Tab "Live Canvas & Code" ansehen oder im Chat anpassen.`
          : `Gemini 3.5 Pro has completed the deep reasoning process (Confidence: 99.85%).\n\nI rendered an interactive Live Web Canvas Artifact in the sandbox environment. You can preview the physics particle simulation in the "Live Canvas & Code" tab.`;
        hasArtifact = true;
      }

      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          timestamp: new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }),
          text: replyText,
          thinkingSteps: [
            { title: '1. Deconstructed User Intent', detail: 'Intent parsed with 100% precision. High-confidence path selected.', status: 'completed' },
            { title: '2. Formal Logic & Code Audit', detail: 'Passed formal logic verification. Zero memory leaks detected.', status: 'completed' },
            { title: '3. Execution Complete', detail: 'Artifact rendered successfully into workspace sandbox.', status: 'completed' }
          ],
          reasoningTime: '0.41s',
          tokenCount: 5120,
          hasArtifact
        }
      ]);

      setIsThinking(false);
      confetti({ particleCount: 30, spread: 50, origin: { y: 0.9 } });
    }, 1800);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      
      {/* Background Ambient Glow */}
      <div className="bg-ambient-glow" />

      {/* Sticky Header Bar */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        lang={lang} 
        setLang={setLang}
        reasoningMode={reasoningMode}
        setReasoningMode={setReasoningMode}
      />

      {/* Main View Area */}
      <main style={{ flex: 1, padding: '24px 16px', maxWidth: '1400px', margin: '0 auto', width: '100%', position: 'relative', zIndex: 1 }}>
        
        {/* Tab 1: Chat & Deep Reasoning */}
        {activeTab === 'chat' && (
          <div style={{ display: 'flex', flexDirection: 'column', minHeight: 'calc(100vh - 220px)', justifyContent: 'space-between' }}>
            <ChatView 
              messages={messages} 
              isThinking={isThinking} 
              currentThinkingSteps={currentThinkingSteps} 
              lang={lang}
              onOpenArtifact={() => setActiveTab('artifacts')}
            />
            
            <div style={{ position: 'sticky', bottom: '16px', paddingTop: '10px' }}>
              <MultimodalInput 
                onSendMessage={handleSendMessage} 
                isThinking={isThinking} 
                reasoningMode={reasoningMode}
                setReasoningMode={setReasoningMode}
                lang={lang}
              />
            </div>
          </div>
        )}

        {/* Tab 2: Teamwork Subagent Swarm Preview */}
        {activeTab === 'teamwork' && (
          <TeamworkPreview 
            lang={lang} 
            onLaunchTask={(task) => handleSendMessage(`/teamwork-preview ${task}`)} 
          />
        )}

        {/* Tab 3: Artifact Viewer & Live Canvas */}
        {activeTab === 'artifacts' && (
          <ArtifactViewer lang={lang} />
        )}

      </main>

      {/* Footer */}
      <footer style={{
        textAlign: 'center',
        padding: '14px',
        fontSize: '12px',
        color: 'var(--text-muted)',
        borderTop: '1px solid rgba(255, 255, 255, 0.05)',
        position: 'relative',
        zIndex: 1
      }}>
        Gemini 3.5 Pro • Google DeepMind Agentic Systems Architecture 2026 • Standalone Scratch Web Application
      </footer>

    </div>
  );
}
