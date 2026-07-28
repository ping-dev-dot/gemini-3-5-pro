import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Brain, Cpu, CheckCircle2, Clock, Zap, Sparkles } from 'lucide-react';

export default function ThinkingProcess({ steps, reasoningTime = '0.38s', tokenCount = 4280, isThinking = false, lang = 'de' }) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div style={{
      background: 'rgba(155, 81, 224, 0.05)',
      border: '1px solid rgba(155, 81, 224, 0.25)',
      borderRadius: '14px',
      margin: '12px 0',
      overflow: 'hidden',
      transition: 'all 0.3s ease'
    }}>
      {/* Header Bar */}
      <div 
        onClick={() => setIsOpen(!isOpen)}
        style={{
          padding: '10px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          cursor: 'pointer',
          background: 'rgba(155, 81, 224, 0.08)',
          userSelect: 'none'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Brain size={18} color="#C084FC" />
            {isThinking && (
              <span className="thinking-dot" style={{ position: 'absolute', top: -2, right: -4 }} />
            )}
          </div>
          <span style={{ fontSize: '13px', fontWeight: '600', color: '#E9D5FF', display: 'flex', alignItems: 'center', gap: '6px' }}>
            {isThinking 
              ? (lang === 'de' ? 'Gemini 3.5 Pro analysiert & reflektiert...' : 'Gemini 3.5 Pro analyzing & reasoning...') 
              : (lang === 'de' ? 'Gemini 3.5 Pro Denkprozess & Analyse' : 'Gemini 3.5 Pro Thinking Process & Analysis')}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontSize: '11px', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Clock size={12} /> {reasoningTime}
          </span>
          <span style={{ fontSize: '11px', color: '#C084FC', background: 'rgba(192, 132, 252, 0.15)', padding: '2px 6px', borderRadius: '4px', fontWeight: '500' }}>
            {tokenCount.toLocaleString()} {lang === 'de' ? 'Tokens gedacht' : 'Tokens thought'}
          </span>
          {isOpen ? <ChevronUp size={16} color="var(--text-secondary)" /> : <ChevronDown size={16} color="var(--text-secondary)" />}
        </div>
      </div>

      {/* Accordion Content */}
      {isOpen && (
        <div style={{ padding: '14px 16px', borderTop: '1px solid rgba(155, 81, 224, 0.15)', background: 'rgba(10, 12, 18, 0.4)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {steps && steps.length > 0 ? (
              steps.map((step, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '12px' }}>
                  <div style={{ marginTop: '2px' }}>
                    {step.status === 'completed' ? (
                      <CheckCircle2 size={14} color="#10B981" />
                    ) : step.status === 'active' ? (
                      <Sparkles size={14} color="#7CA8FF" style={{ animation: 'spin 2s linear infinite' }} />
                    ) : (
                      <div style={{ width: '14px', height: '14px', borderRadius: '50%', border: '2px solid rgba(255,255,255,0.2)' }} />
                    )}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: '600', color: step.status === 'completed' ? '#F1F5F9' : '#C084FC' }}>
                      {step.title}
                    </div>
                    <div style={{ color: 'var(--text-secondary)', marginTop: '2px', lineHeight: '1.4', fontFamily: step.isCode ? 'var(--font-mono)' : 'inherit' }}>
                      {step.detail}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                {lang === 'de' ? 'Kein detaillierter Denkprozess geladen.' : 'No detailed reasoning step loaded.'}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
