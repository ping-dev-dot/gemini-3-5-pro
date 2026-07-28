import React from 'react';
import { Sparkles, Brain, Cpu, Users, Layers, Sliders, Globe, ShieldCheck } from 'lucide-react';

export default function Header({ activeTab, setActiveTab, lang, setLang, reasoningMode, setReasoningMode }) {
  return (
    <header className="glass-panel" style={{ position: 'sticky', top: 0, zIndex: 50, borderBottom: '1px solid rgba(255,255,255,0.08)', padding: '12px 24px' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        
        {/* Logo & Model Branding */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #4285F4 0%, #9B51E0 50%, #D9657B 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 20px rgba(155, 81, 224, 0.4)',
            position: 'relative'
          }}>
            <Sparkles size={24} color="#ffffff" style={{ animation: 'geminiGlowPulse 3s infinite' }} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: '800', letterSpacing: '-0.5px' }} className="gemini-gradient-text">
                Gemini 3.5 Pro
              </h1>
              <span style={{
                background: 'rgba(66, 133, 244, 0.15)',
                color: '#7CA8FF',
                border: '1px solid rgba(66, 133, 244, 0.3)',
                fontSize: '11px',
                padding: '2px 8px',
                borderRadius: '99px',
                fontWeight: '600',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px'
              }}>
                <ShieldCheck size={12} />
                DEEP REASONING 2026
              </span>
            </div>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
              {lang === 'de' ? 'Ultra-Leistungsfähiges KI-Modell mit Multi-Agenten Orchestrierung' : 'Ultra-capable AI model with multi-agent orchestration'}
            </p>
          </div>
        </div>

        {/* Tab Navigation */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(0, 0, 0, 0.3)', padding: '4px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.06)' }}>
          <button
            onClick={() => setActiveTab('chat')}
            style={{
              background: activeTab === 'chat' ? 'linear-gradient(135deg, rgba(66,133,244,0.3) 0%, rgba(155,81,224,0.3) 100%)' : 'transparent',
              color: activeTab === 'chat' ? '#fff' : 'var(--text-secondary)',
              border: activeTab === 'chat' ? '1px solid rgba(124, 168, 255, 0.4)' : '1px solid transparent',
              padding: '8px 16px',
              borderRadius: '10px',
              fontSize: '13px',
              fontWeight: '600',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.2s ease'
            }}
          >
            <Brain size={16} />
            {lang === 'de' ? 'Chat & Reasoning' : 'Chat & Reasoning'}
          </button>

          <button
            onClick={() => setActiveTab('teamwork')}
            style={{
              background: activeTab === 'teamwork' ? 'linear-gradient(135deg, rgba(155,81,224,0.3) 0%, rgba(217,101,123,0.3) 100%)' : 'transparent',
              color: activeTab === 'teamwork' ? '#fff' : 'var(--text-secondary)',
              border: activeTab === 'teamwork' ? '1px solid rgba(192, 132, 252, 0.4)' : '1px solid transparent',
              padding: '8px 16px',
              borderRadius: '10px',
              fontSize: '13px',
              fontWeight: '600',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.2s ease'
            }}
          >
            <Users size={16} color={activeTab === 'teamwork' ? '#C084FC' : 'var(--text-secondary)'} />
            {lang === 'de' ? 'Teamwork Swarm' : 'Teamwork Swarm'}
            <span style={{ fontSize: '10px', background: '#9B51E0', color: '#fff', padding: '1px 5px', borderRadius: '4px' }}>/teamwork</span>
          </button>

          <button
            onClick={() => setActiveTab('artifacts')}
            style={{
              background: activeTab === 'artifacts' ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
              color: activeTab === 'artifacts' ? '#fff' : 'var(--text-secondary)',
              border: activeTab === 'artifacts' ? '1px solid rgba(255, 255, 255, 0.2)' : '1px solid transparent',
              padding: '8px 16px',
              borderRadius: '10px',
              fontSize: '13px',
              fontWeight: '600',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.2s ease'
            }}
          >
            <Layers size={16} />
            {lang === 'de' ? 'Live Canvas & Code' : 'Live Canvas & Code'}
          </button>
        </nav>

        {/* Right Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {/* Deep Reasoning Switcher */}
          <button
            onClick={() => setReasoningMode(!reasoningMode)}
            style={{
              background: reasoningMode ? 'rgba(155, 81, 224, 0.2)' : 'rgba(255, 255, 255, 0.05)',
              border: reasoningMode ? '1px solid rgba(155, 81, 224, 0.5)' : '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '10px',
              padding: '6px 12px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              cursor: 'pointer',
              color: reasoningMode ? '#D8B4FE' : 'var(--text-secondary)',
              fontSize: '12px',
              fontWeight: '600',
              transition: 'all 0.2s ease'
            }}
            title={lang === 'de' ? '64k Thinking Token Modus umschalten' : 'Toggle 64k Thinking Token mode'}
          >
            <Cpu size={14} color={reasoningMode ? '#C084FC' : '#94A3B8'} />
            {reasoningMode ? (lang === 'de' ? 'Deep Thinking (64k)' : 'Deep Thinking (64k)') : (lang === 'de' ? 'Standard 3.5' : 'Standard 3.5')}
          </button>

          {/* Language Toggle */}
          <button
            onClick={() => setLang(lang === 'de' ? 'en' : 'de')}
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '10px',
              padding: '6px 12px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              cursor: 'pointer',
              color: '#F1F5F9',
              fontSize: '12px',
              fontWeight: '600'
            }}
          >
            <Globe size={14} />
            {lang === 'de' ? '🇩🇪 DE' : '🇬🇧 EN'}
          </button>
        </div>

      </div>
    </header>
  );
}
