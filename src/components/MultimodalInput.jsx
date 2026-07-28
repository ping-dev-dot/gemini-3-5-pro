import React, { useState } from 'react';
import { Send, Image, Paperclip, Mic, Sparkles, Cpu, Zap, Code, Users, Play, SlidersHorizontal } from 'lucide-react';

export default function MultimodalInput({ onSendMessage, isThinking, reasoningMode, setReasoningMode, lang = 'de' }) {
  const [input, setInput] = useState('');
  const [attachments, setAttachments] = useState([]);
  const [showSettings, setShowSettings] = useState(false);
  const [thinkingBudget, setThinkingBudget] = useState(32768);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() && attachments.length === 0) return;
    onSendMessage(input, attachments);
    setInput('');
    setAttachments([]);
  };

  const handlePresetPrompt = (text) => {
    setInput(text);
  };

  const handleSimulatedUpload = () => {
    const sampleFiles = [
      { name: 'architecture_diagram.png', type: 'image', size: '1.4 MB' },
      { name: 'benchmark_dataset.csv', type: 'data', size: '4.8 MB' },
      { name: 'neural_network.py', type: 'code', size: '24 KB' }
    ];
    const randomFile = sampleFiles[Math.floor(Math.random() * sampleFiles.length)];
    setAttachments(prev => [...prev, randomFile]);
  };

  return (
    <div style={{ width: '100%', maxWidth: '1000px', margin: '0 auto' }}>
      
      {/* Sample Prompt Preset Chips */}
      <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '10px', marginBottom: '4px' }}>
        <button
          type="button"
          onClick={() => handlePresetPrompt(lang === 'de' ? '🧠 Erkläre die Quanten-Verschränkung mit mathematischem Denkprozess' : '🧠 Explain quantum entanglement with mathematical reasoning trace')}
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '99px',
            padding: '6px 14px',
            fontSize: '12px',
            color: 'var(--text-secondary)',
            cursor: 'pointer',
            whiteSpace: 'nowrap',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            transition: 'all 0.2s ease'
          }}
        >
          <Sparkles size={12} color="#C084FC" />
          {lang === 'de' ? 'Quanten-Denkprozess' : 'Quantum Reasoning'}
        </button>

        <button
          type="button"
          onClick={() => handlePresetPrompt('/teamwork-preview Erstelle eine vollfunktionale 3D Physics Canvas Web-App mit 4 Subagenten')}
          style={{
            background: 'rgba(155, 81, 224, 0.1)',
            border: '1px solid rgba(155, 81, 224, 0.3)',
            borderRadius: '99px',
            padding: '6px 14px',
            fontSize: '12px',
            color: '#D8B4FE',
            cursor: 'pointer',
            whiteSpace: 'nowrap',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}
        >
          <Users size={12} color="#C084FC" />
          /teamwork-preview Subagent Swarm
        </button>

        <button
          type="button"
          onClick={() => handlePresetPrompt(lang === 'de' ? '🎨 Baue eine interaktive Visualisierung für Gemini 3.5 Pro Benchmark-Daten' : '🎨 Build an interactive visualization for Gemini 3.5 Pro benchmark data')}
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '99px',
            padding: '6px 14px',
            fontSize: '12px',
            color: 'var(--text-secondary)',
            cursor: 'pointer',
            whiteSpace: 'nowrap',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}
        >
          <Code size={12} color="#7CA8FF" />
          {lang === 'de' ? 'Code & Canvas App' : 'Code & Canvas App'}
        </button>
      </div>

      {/* Main Input Card */}
      <form 
        onSubmit={handleSubmit}
        className="glass-panel gemini-border-glow"
        style={{
          borderRadius: '20px',
          padding: '14px 18px',
          boxShadow: '0 10px 40px rgba(0, 0, 0, 0.4)',
          position: 'relative'
        }}
      >
        {/* Attachment Chips */}
        {attachments.length > 0 && (
          <div style={{ display: 'flex', gap: '8px', marginBottom: '10px', flexWrap: 'wrap' }}>
            {attachments.map((file, idx) => (
              <span key={idx} style={{
                background: 'rgba(66, 133, 244, 0.15)',
                border: '1px solid rgba(66, 133, 244, 0.3)',
                color: '#7CA8FF',
                padding: '4px 10px',
                borderRadius: '8px',
                fontSize: '11px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px'
              }}>
                <Paperclip size={12} />
                {file.name} ({file.size})
              </span>
            ))}
          </div>
        )}

        {/* Text Area */}
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSubmit(e);
            }
          }}
          placeholder={lang === 'de' ? 'Frage Gemini 3.5 Pro alles... nutze /goal oder /teamwork-preview...' : 'Ask Gemini 3.5 Pro anything... use /goal or /teamwork-preview...'}
          rows={3}
          style={{
            width: '100%',
            background: 'transparent',
            border: 'none',
            outline: 'none',
            color: '#F1F5F9',
            fontFamily: 'var(--font-main)',
            fontSize: '14.5px',
            resize: 'none',
            lineHeight: '1.5'
          }}
        />

        {/* Bottom Action Bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '10px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {/* Attachment buttons */}
            <button
              type="button"
              onClick={handleSimulatedUpload}
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: 'none',
                color: 'var(--text-secondary)',
                padding: '8px',
                borderRadius: '10px',
                cursor: 'pointer'
              }}
              title={lang === 'de' ? 'Datei oder Bild anhängen' : 'Attach file or image'}
            >
              <Image size={18} />
            </button>

            <button
              type="button"
              onClick={handleSimulatedUpload}
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: 'none',
                color: 'var(--text-secondary)',
                padding: '8px',
                borderRadius: '10px',
                cursor: 'pointer'
              }}
              title={lang === 'de' ? 'Code oder Datensatz einbetten' : 'Embed code or dataset'}
            >
              <Paperclip size={18} />
            </button>

            {/* Toggle Reasoning Settings */}
            <button
              type="button"
              onClick={() => setShowSettings(!showSettings)}
              style={{
                background: showSettings ? 'rgba(155, 81, 224, 0.2)' : 'rgba(255,255,255,0.05)',
                border: 'none',
                color: showSettings ? '#C084FC' : 'var(--text-secondary)',
                padding: '8px',
                borderRadius: '10px',
                cursor: 'pointer'
              }}
              title={lang === 'de' ? 'Modell-Parameter anpassen' : 'Adjust model parameters'}
            >
              <SlidersHorizontal size={18} />
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
              Shift + Enter for new line
            </span>

            <button
              type="submit"
              disabled={isThinking}
              className="btn-primary"
              style={{ padding: '10px 20px', fontSize: '13.5px' }}
            >
              <Send size={15} />
              {lang === 'de' ? 'Senden' : 'Send'}
            </button>
          </div>
        </div>

        {/* Collapsible Model Settings Box */}
        {showSettings && (
          <div style={{
            marginTop: '12px',
            padding: '12px 14px',
            background: 'rgba(0,0,0,0.3)',
            borderRadius: '12px',
            border: '1px solid rgba(255,255,255,0.08)',
            fontSize: '12px'
          }}>
            <div style={{ fontWeight: '600', color: '#E2E8F0', marginBottom: '8px' }}>
              Gemini 3.5 Pro Engine Options
            </div>
            <div style={{ display: 'flex', gap: '20px', alignItems: 'center', flexWrap: 'wrap' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)' }}>
                <span>Thinking Budget ({thinkingBudget.toLocaleString()} tokens):</span>
                <input
                  type="range"
                  min="4096"
                  max="65536"
                  step="4096"
                  value={thinkingBudget}
                  onChange={(e) => setThinkingBudget(Number(e.target.value))}
                  style={{ accentColor: '#9B51E0' }}
                />
              </label>

              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', color: '#F1F5F9' }}>
                <input 
                  type="checkbox" 
                  checked={reasoningMode} 
                  onChange={(e) => setReasoningMode(e.target.checked)} 
                  style={{ accentColor: '#4285F4' }}
                />
                <span>Deep Reasoning Trace</span>
              </label>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
