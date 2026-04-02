'use client';

import { useState } from 'react';
import { LoaderCircle, WandSparkles, Briefcase, MessageCircle, Share2, Heart, Copy, CircleCheck } from 'lucide-react';

type ToneKey = 'professional' | 'casual' | 'social' | 'polite';
type Results  = Record<ToneKey, string>;

const BG = '#08071a';

const TONES: {
  id: ToneKey;
  label: string;
  sub: string;
  icon: React.ReactNode;
  from: string;
  to: string;
}[] = [
  { id: 'professional', label: 'Professional', sub: 'Formal & authoritative',   icon: <Briefcase   size={18} />, from: '#6366f1', to: '#4f46e5' },
  { id: 'casual',       label: 'Casual',       sub: 'Relaxed & conversational', icon: <MessageCircle size={18} />, from: '#a855f7', to: '#7c3aed' },
  { id: 'social',       label: 'Social',       sub: 'Engaging & shareable',     icon: <Share2      size={18} />, from: '#38bdf8', to: '#0ea5e9' },
  { id: 'polite',       label: 'Polite',       sub: 'Warm & considerate',       icon: <Heart       size={18} />, from: '#34d399', to: '#10b981' },
];

export default function Home() {
  const [inputText,  setInputText]  = useState('');
  const [loading,    setLoading]    = useState(false);
  const [error,      setError]      = useState<string | null>(null);
  const [results,    setResults]    = useState<Results | null>(null);
  const [copiedTone, setCopiedTone] = useState<string | null>(null);

  const handleConvert = async () => {
    if (!inputText.trim()) return;
    setLoading(true);
    setError(null);
    setResults(null);
    try {
      const res  = await fetch('/api/convert', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ text: inputText }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to convert text');
      setResults(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text: string, tone: string) => {
    navigator.clipboard.writeText(text);
    setCopiedTone(tone);
    setTimeout(() => setCopiedTone(null), 2000);
  };

  return (
    <div style={{ minHeight: '100vh', background: BG, position: 'relative', overflow: 'hidden' }}>

      {/* Ambient background orbs */}
      <div aria-hidden className="animate-float-slow" style={{
        position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0,
      }}>
        <div style={{
          position: 'absolute', width: 700, height: 700, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(99,102,241,0.18) 0%, transparent 65%)',
          top: -200, left: -150,
        }} />
        <div style={{
          position: 'absolute', width: 600, height: 600, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(139,92,246,0.14) 0%, transparent 65%)',
          top: '30%', right: -180,
        }} />
        <div style={{
          position: 'absolute', width: 500, height: 500, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(16,185,129,0.10) 0%, transparent 65%)',
          bottom: -100, left: '35%',
        }} />
      </div>

      {/* Dot grid overlay */}
      <div aria-hidden style={{
        position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0,
        backgroundImage: 'radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)',
        backgroundSize: '28px 28px',
      }} />

      {/* Page content */}
      <main style={{ position: 'relative', zIndex: 1, maxWidth: 860, margin: '0 auto', padding: '72px 24px 96px' }}>

        {/* ── Header ─────────────────────────────────────────────── */}
        <div className="animate-fade-up" style={{ textAlign: 'center', marginBottom: 56 }}>
          {/* Badge */}
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            padding: '5px 14px', borderRadius: 999,
            background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.35)',
            color: '#a5b4fc', fontSize: 12, fontWeight: 600, letterSpacing: '0.05em',
            marginBottom: 20,
          }}>
            <WandSparkles size={12} />
            Powered by Claude AI
          </span>

          <h1 style={{
            fontSize: 'clamp(2.4rem, 5vw, 3.6rem)',
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            marginBottom: 16,
          }}>
            <span style={{ color: '#f1f5f9' }}>Transform your&nbsp;</span>
            <span style={{
              background: 'linear-gradient(135deg, #818cf8 0%, #a78bfa 40%, #38bdf8 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              voice.
            </span>
          </h1>

          <p style={{ color: '#64748b', fontSize: 17, lineHeight: 1.6, maxWidth: 420, margin: '0 auto' }}>
            Paste any text and instantly get four professionally rewritten versions — each in a distinct tone.
          </p>
        </div>

        {/* ── Input card ──────────────────────────────────────────── */}
        <div className="animate-fade-up" style={{
          borderRadius: 20, marginBottom: 32,
          background: 'linear-gradient(#0e0c2a, #0e0c2a) padding-box, linear-gradient(135deg, rgba(99,102,241,0.5), rgba(139,92,246,0.3), rgba(56,189,248,0.3)) border-box',
          border: '1px solid transparent',
          boxShadow: '0 8px 40px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.04) inset',
        }}>
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) handleConvert(); }}
            placeholder="Type or paste your text here…"
            rows={6}
            style={{
              display: 'block', width: '100%',
              padding: '28px 28px 20px',
              background: 'transparent',
              resize: 'none',
              border: 'none',
              color: '#e2e8f0',
              fontSize: 16,
              lineHeight: 1.7,
              fontFamily: 'inherit',
            }}
          />
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '16px 28px 22px',
          }}>
            <span style={{ color: '#475569', fontSize: 13 }}>
              {inputText.length > 0 ? `${inputText.length} characters` : 'Ctrl + Enter to convert'}
            </span>
            <button
              onClick={handleConvert}
              disabled={loading || inputText.trim().length === 0}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                padding: '11px 24px', borderRadius: 12,
                background: loading || !inputText.trim()
                  ? 'rgba(99,102,241,0.3)'
                  : 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                border: 'none', cursor: loading || !inputText.trim() ? 'not-allowed' : 'pointer',
                color: '#fff', fontSize: 14, fontWeight: 700,
                letterSpacing: '0.01em',
                boxShadow: loading || !inputText.trim() ? 'none' : '0 4px 20px rgba(99,102,241,0.45)',
                transition: 'all 0.2s ease',
                opacity: loading || !inputText.trim() ? 0.5 : 1,
              }}
            >
              {loading
                ? <><LoaderCircle size={15} className="animate-spin" />Generating…</>
                : <><WandSparkles size={15} />Generate Tones</>
              }
            </button>
          </div>
        </div>

        {/* ── Error ───────────────────────────────────────────────── */}
        {error && (
          <div style={{
            marginBottom: 28, padding: '14px 20px', borderRadius: 14,
            background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)',
            color: '#fca5a5', fontSize: 14,
          }}>
            {error}
          </div>
        )}

        {/* ── Results grid ────────────────────────────────────────── */}
        {(loading || results) && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: 20 }}>
            {TONES.map(({ id, label, sub, icon, from, to }) => {
              const text     = results?.[id] ?? null;
              const isCopied = copiedTone === id;

              return (
                <div
                  key={id}
                  className="animate-fade-up"
                  style={{
                    borderRadius: 18,
                    background: `linear-gradient(#0d0b23, #0d0b23) padding-box, linear-gradient(135deg, ${from}55, ${to}33) border-box`,
                    border: '1px solid transparent',
                    boxShadow: `0 4px 32px rgba(0,0,0,0.35), 0 0 0 1px rgba(255,255,255,0.03) inset`,
                    padding: '22px 24px',
                    transition: 'box-shadow 0.2s',
                  }}
                >
                  {/* Card header */}
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <span style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        width: 38, height: 38, borderRadius: 10,
                        background: `linear-gradient(135deg, ${from}30, ${to}20)`,
                        border: `1px solid ${from}50`,
                        color: from,
                      }}>
                        {icon}
                      </span>
                      <div>
                        <div style={{ color: '#f1f5f9', fontWeight: 700, fontSize: 15, lineHeight: 1.2 }}>{label}</div>
                        <div style={{ color: '#475569', fontSize: 12, marginTop: 2 }}>{sub}</div>
                      </div>
                    </div>

                    {text && (
                      <button
                        onClick={() => handleCopy(text, id)}
                        style={{
                          display: 'flex', alignItems: 'center', gap: 5,
                          padding: '5px 12px', borderRadius: 8, border: 'none', cursor: 'pointer',
                          background: isCopied ? `${to}22` : 'rgba(255,255,255,0.06)',
                          color: isCopied ? to : '#64748b',
                          fontSize: 12, fontWeight: 600,
                          transition: 'all 0.2s',
                        }}
                      >
                        {isCopied ? <><CircleCheck size={13} />Copied</> : <><Copy size={13} />Copy</>}
                      </button>
                    )}
                  </div>

                  {/* Divider */}
                  <div style={{ height: 1, background: 'rgba(255,255,255,0.06)', marginBottom: 16 }} />

                  {/* Card body */}
                  <div style={{ minHeight: 72 }}>
                    {loading && !text ? (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                        {[1, 0.85, 0.65].map((w, i) => (
                          <div key={i} className="skeleton" style={{ height: 13, borderRadius: 6, width: `${w * 100}%` }} />
                        ))}
                      </div>
                    ) : (
                      <p style={{ color: '#94a3b8', fontSize: 14, lineHeight: 1.75, margin: 0 }}>
                        {text}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
