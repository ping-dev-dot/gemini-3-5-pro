import React, { useState, useEffect, useRef } from 'react';
import { Play, Code, Copy, Check, ExternalLink, Download, Layers, RefreshCw, Eye, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ArtifactViewer({ lang = 'de' }) {
  const [activeTab, setActiveTab] = useState('live'); // 'live' | 'code' | 'architecture'
  const [copied, setCopied] = useState(false);

  // Canvas simulation parameters
  const canvasRef = useRef(null);
  const [particleCount, setParticleCount] = useState(120);
  const [gravity, setGravity] = useState(0.05);
  const [colorScheme, setColorScheme] = useState('gemini'); // 'gemini' | 'neon' | 'cyan'

  // Code content
  const sampleCode = `// Gemini 3.5 Pro Generated Code Artifact
// App: Quantum Physics Particle Field Simulator
import React, { useEffect, useRef } from 'react';

export default function QuantumSimulator({ count = 150, speed = 1.2 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationId;

    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * speed,
      vy: (Math.random() - 0.5) * speed,
      radius: Math.random() * 3 + 1,
      color: ['#4285F4', '#9B51E0', '#D9657B', '#7CA8FF'][Math.floor(Math.random() * 4)]
    }));

    const render = () => {
      ctx.fillStyle = 'rgba(9, 11, 16, 0.2)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;
        ctx.fill();
      });

      animationId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationId);
  }, [count, speed]);

  return <canvas ref={canvasRef} width={800} height={450} />;
}`;

  // Interactive Live Canvas Loop
  useEffect(() => {
    if (activeTab !== 'live') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;

    let width = (canvas.width = canvas.parentElement.clientWidth || 700);
    let height = (canvas.height = 420);

    const colors = colorScheme === 'gemini' 
      ? ['#4285F4', '#9B51E0', '#D9657B', '#7CA8FF', '#F472B6']
      : colorScheme === 'neon'
      ? ['#10B981', '#F59E0B', '#EC4899', '#3B82F6']
      : ['#06B6D4', '#3B82F6', '#6366F1', '#60A5FA'];

    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 2,
      vy: (Math.random() - 0.5) * 2,
      radius: Math.random() * 3.5 + 1.5,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));

    let angle = 0;

    const render = () => {
      ctx.fillStyle = 'rgba(9, 11, 16, 0.25)';
      ctx.fillRect(0, 0, width, height);

      angle += 0.01;
      const centerX = width / 2;
      const centerY = height / 2;

      // Draw connections between close particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(155, 81, 224, ${0.2 - dist / 500})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      // Update and draw particles with orbital gravitational pull
      particles.forEach(p => {
        const dx = centerX - p.x;
        const dy = centerY - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist > 10) {
          p.vx += (dx / dist) * gravity;
          p.vy += (dy / dist) * gravity;
        }

        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.99;
        p.vy *= 0.99;

        // Bounce walls
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 12;
        ctx.shadowColor = p.color;
        ctx.fill();
      });

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animationId);
  }, [activeTab, particleCount, gravity, colorScheme]);

  const handleCopy = () => {
    navigator.clipboard.writeText(sampleCode);
    setCopied(true);
    confetti({ particleCount: 40, spread: 60, origin: { y: 0.8 } });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="glass-panel" style={{ borderRadius: '16px', border: '1px solid rgba(255, 255, 255, 0.1)', overflow: 'hidden' }}>
      
      {/* Artifact Header Toolbar */}
      <div style={{
        padding: '12px 18px',
        background: 'rgba(0, 0, 0, 0.4)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ background: 'rgba(66,133,244,0.2)', padding: '6px', borderRadius: '8px' }}>
            <Layers size={16} color="#7CA8FF" />
          </div>
          <div>
            <h3 style={{ fontSize: '14px', fontWeight: '700', color: '#F1F5F9' }}>
              Artifact: Quantum Physics Particle Field
            </h3>
            <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
              {lang === 'de' ? 'Live erzeugte React/Canvas App' : 'Live generated React/Canvas App'}
            </span>
          </div>
        </div>

        {/* View Switcher Tabs */}
        <div style={{ display: 'flex', gap: '6px', background: 'rgba(255,255,255,0.05)', padding: '3px', borderRadius: '8px' }}>
          <button
            onClick={() => setActiveTab('live')}
            style={{
              background: activeTab === 'live' ? 'rgba(66, 133, 244, 0.3)' : 'transparent',
              color: activeTab === 'live' ? '#fff' : 'var(--text-secondary)',
              border: 'none',
              padding: '6px 12px',
              borderRadius: '6px',
              fontSize: '12px',
              fontWeight: '600',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Eye size={14} />
            {lang === 'de' ? 'Live Vorschau' : 'Live Preview'}
          </button>

          <button
            onClick={() => setActiveTab('code')}
            style={{
              background: activeTab === 'code' ? 'rgba(155, 81, 224, 0.3)' : 'transparent',
              color: activeTab === 'code' ? '#fff' : 'var(--text-secondary)',
              border: 'none',
              padding: '6px 12px',
              borderRadius: '6px',
              fontSize: '12px',
              fontWeight: '600',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Code size={14} />
            {lang === 'de' ? 'Quellcode' : 'Source Code'}
          </button>
        </div>
      </div>

      {/* Main Content Body */}
      <div style={{ padding: '20px' }}>
        
        {/* Tab 1: Live Interactive Canvas App */}
        {activeTab === 'live' && (
          <div>
            {/* Controls Bar for Live Demo */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
              marginBottom: '14px',
              padding: '10px 14px',
              background: 'rgba(255,255,255,0.03)',
              borderRadius: '10px',
              flexWrap: 'wrap',
              fontSize: '12px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)' }}>
                  <span>{lang === 'de' ? 'Partikel' : 'Particles'}:</span>
                  <input 
                    type="range" 
                    min="40" 
                    max="300" 
                    value={particleCount} 
                    onChange={(e) => setParticleCount(Number(e.target.value))} 
                    style={{ accentColor: '#9B51E0' }}
                  />
                  <span style={{ color: '#fff', fontWeight: '600' }}>{particleCount}</span>
                </label>

                <label style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)' }}>
                  <span>{lang === 'de' ? 'Gravitation' : 'Gravity'}:</span>
                  <input 
                    type="range" 
                    min="0" 
                    max="0.2" 
                    step="0.01"
                    value={gravity} 
                    onChange={(e) => setGravity(Number(e.target.value))} 
                    style={{ accentColor: '#4285F4' }}
                  />
                  <span style={{ color: '#fff', fontWeight: '600' }}>{gravity}</span>
                </label>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ color: 'var(--text-secondary)' }}>{lang === 'de' ? 'Farbschema' : 'Colors'}:</span>
                {['gemini', 'neon', 'cyan'].map(scheme => (
                  <button
                    key={scheme}
                    onClick={() => setColorScheme(scheme)}
                    style={{
                      background: colorScheme === scheme ? 'rgba(255,255,255,0.2)' : 'transparent',
                      border: '1px solid rgba(255,255,255,0.1)',
                      color: colorScheme === scheme ? '#fff' : 'var(--text-muted)',
                      padding: '3px 8px',
                      borderRadius: '4px',
                      fontSize: '11px',
                      cursor: 'pointer',
                      textTransform: 'capitalize'
                    }}
                  >
                    {scheme}
                  </button>
                ))}
              </div>
            </div>

            {/* Canvas Container */}
            <div style={{
              width: '100%',
              borderRadius: '12px',
              overflow: 'hidden',
              background: '#090B10',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              position: 'relative'
            }}>
              <canvas ref={canvasRef} style={{ width: '100%', height: '420px', display: 'block' }} />
              
              <div style={{
                position: 'absolute',
                bottom: '12px',
                right: '12px',
                background: 'rgba(0,0,0,0.6)',
                backdropFilter: 'blur(8px)',
                padding: '4px 10px',
                borderRadius: '6px',
                fontSize: '11px',
                color: '#7CA8FF',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}>
                <Sparkles size={12} />
                Rendered at 60 FPS • Gemini 3.5 Pro Interactive Sandbox
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Code Editor */}
        {activeTab === 'code' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginBottom: '10px' }}>
              <button onClick={handleCopy} className="btn-secondary" style={{ fontSize: '12px', padding: '6px 12px' }}>
                {copied ? <Check size={14} color="#10B981" /> : <Copy size={14} />}
                {copied ? (lang === 'de' ? 'Kopiert!' : 'Copied!') : (lang === 'de' ? 'Code Kopieren' : 'Copy Code')}
              </button>
            </div>
            
            <pre style={{
              background: '#07090E',
              padding: '16px',
              borderRadius: '12px',
              border: '1px solid rgba(255,255,255,0.08)',
              fontFamily: 'var(--font-mono)',
              fontSize: '12.5px',
              color: '#CBD5E1',
              overflowX: 'auto',
              maxHeight: '420px',
              lineHeight: '1.6'
            }}>
              <code>{sampleCode}</code>
            </pre>
          </div>
        )}

      </div>
    </div>
  );
}
