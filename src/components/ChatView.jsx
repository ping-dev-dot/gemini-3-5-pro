import React from 'react';
import { Sparkles, User, Bot, Copy, Check, Terminal, ExternalLink, ShieldCheck } from 'lucide-react';
import ThinkingProcess from './ThinkingProcess';

export default function ChatView({ messages, isThinking, currentThinkingSteps, lang = 'de', onOpenArtifact }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', maxWidth: '1000px', margin: '0 auto', paddingBottom: '30px' }}>
      
      {messages.map((msg, index) => (
        <div 
          key={index}
          style={{
            display: 'flex',
            gap: '16px',
            flexDirection: msg.role === 'user' ? 'row-reverse' : 'row',
            alignItems: 'flex-start'
          }}
        >
          {/* Avatar Icon */}
          <div style={{
            width: '38px',
            height: '38px',
            borderRadius: msg.role === 'user' ? '50%' : '12px',
            background: msg.role === 'user' ? 'rgba(255, 255, 255, 0.1)' : 'linear-gradient(135deg, #4285F4 0%, #9B51E0 50%, #D9657B 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: msg.role === 'user' ? '1px solid rgba(255,255,255,0.2)' : 'none',
            boxShadow: msg.role === 'assistant' ? '0 0 15px rgba(155, 81, 224, 0.3)' : 'none',
            flexShrink: 0
          }}>
            {msg.role === 'user' ? <User size={20} color="#fff" /> : <Sparkles size={20} color="#fff" />}
          </div>

          {/* Message Content Box */}
          <div style={{
            maxWidth: '82%',
            background: msg.role === 'user' ? 'rgba(66, 133, 244, 0.18)' : 'rgba(16, 20, 29, 0.75)',
            backdropFilter: 'blur(12px)',
            border: msg.role === 'user' ? '1px solid rgba(66, 133, 244, 0.35)' : '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: msg.role === 'user' ? '20px 20px 4px 20px' : '20px 20px 20px 4px',
            padding: '16px 20px',
            color: '#F1F5F9',
            fontSize: '14.5px',
            lineHeight: '1.65'
          }}>
            
            {/* Sender Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px', fontSize: '12px', color: 'var(--text-secondary)' }}>
              <span style={{ fontWeight: '700', color: msg.role === 'user' ? '#93C5FD' : '#C084FC' }}>
                {msg.role === 'user' ? 'User' : 'Gemini 3.5 Pro'}
              </span>
              <span>{msg.timestamp}</span>
            </div>

            {/* Embedded Deep Thinking Accordion */}
            {msg.thinkingSteps && (
              <ThinkingProcess 
                steps={msg.thinkingSteps} 
                reasoningTime={msg.reasoningTime || '0.34s'} 
                tokenCount={msg.tokenCount || 4120} 
                lang={lang} 
              />
            )}

            {/* Message Body Text */}
            <div style={{ whiteSpace: 'pre-wrap' }}>
              {msg.text}
            </div>

            {/* Embedded Interactive Artifact Button if present */}
            {msg.hasArtifact && (
              <div style={{ marginTop: '14px', paddingTop: '12px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                <button
                  onClick={onOpenArtifact}
                  className="btn-secondary"
                  style={{ fontSize: '12.5px', background: 'rgba(66, 133, 244, 0.15)', borderColor: 'rgba(66, 133, 244, 0.3)' }}
                >
                  <Terminal size={14} color="#7CA8FF" />
                  {lang === 'de' ? 'Interaktives Web Canvas / Code-Artifact öffnen' : 'Open Interactive Web Canvas / Code Artifact'}
                  <ExternalLink size={12} color="#7CA8FF" />
                </button>
              </div>
            )}

          </div>
        </div>
      ))}

      {/* Live Thinking Indicator Card when streaming */}
      {isThinking && (
        <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
          <div style={{
            width: '38px',
            height: '38px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #4285F4 0%, #9B51E0 50%, #D9657B 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 15px rgba(155, 81, 224, 0.3)',
            flexShrink: 0
          }}>
            <Sparkles size={20} color="#fff" style={{ animation: 'spin 3s linear infinite' }} />
          </div>

          <div style={{ flex: 1, maxWidth: '82%' }}>
            <ThinkingProcess 
              steps={currentThinkingSteps} 
              isThinking={true} 
              reasoningTime="Denkt..." 
              tokenCount={3800} 
              lang={lang} 
            />
          </div>
        </div>
      )}

    </div>
  );
}
