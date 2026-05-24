import React, { useState, useEffect } from 'react';

export const Hero = () => {
    const [hovered, setHovered] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth <= 768);
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <section style={styles.section}>
            <div style={styles.blurGlow} />
            <div style={styles.content}>
                <div style={styles.badge}>
                    <span style={styles.pulseDot}></span> 
                    POCKETSCULPT V5 ACTIVE
                </div>
                
                {/* 🚀 FIXED: Dynamic template evaluations handled flawlessly via variable lookups */}
                <h1 style={{
                    ...styles.title,
                    fontSize: isMobile ? '2.4rem' : '4rem',
                    letterSpacing: isMobile ? '-0.5px' : '-1.5px',
                }}>
                    We Sculpt High-Performance <br />
                    <span style={styles.gradientText}>3D Property Architectural Engines</span>
                </h1>
                
                <p style={{
                    ...styles.description,
                    fontSize: isMobile ? '1rem' : '1.2rem',
                }}>
                    Engineering hardware-accelerated, serverless virtual tours that launch under a second on mobile viewports. Captivate high-value global buyers with absolute spatial reality, zero subscription fees, and zero hosting overhead.
                </p>
                
                <div style={styles.btnContainer}>
                    <a 
                        href="https://360-viewer-tree-js.vercel.app/" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        onMouseEnter={() => setHovered(true)}
                        onMouseLeave={() => setHovered(false)}
                        style={{
                            ...styles.primaryBtn,
                            background: hovered ? '#2563eb' : '#3b82f6',
                            transform: hovered ? 'translateY(-3px)' : 'translateY(0)',
                            boxShadow: hovered ? '0 12px 40px rgba(59, 130, 246, 0.45)' : '0 4px 20px rgba(0,0,0,0.3)',
                        }}
                    >
                        🥽 Launch Live 360° Engine Demo
                    </a>
                </div>
            </div>
        </section>
    );
};

const styles = {
    section: { position: 'relative', minHeight: '90vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '100px 24px', boxSizing: 'border-box', overflow: 'hidden' },
    blurGlow: { position: 'absolute', width: '500px', height: '500px', top: '-10%', right: '-10%', background: 'radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, transparent 70%)', filter: 'blur(60px)', zIndex: 0 },
    content: { position: 'relative', maxWidth: '900px', textAlign: 'center', zIndex: 1 },
    badge: { display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '30px', fontSize: '0.7rem', color: '#94a3b8', letterSpacing: '1.5px', fontWeight: '700', marginBottom: '24px' },
    pulseDot: { width: '6px', height: '6px', backgroundColor: '#22c55e', borderRadius: '50%', boxShadow: '0 0 8px #22c55e' },
    // 🚀 FIXED: Removed the broken string quote layout parameter!
    title: { fontWeight: '900', color: '#fff', margin: '0 0 24px 0', lineHeight: '1.15' },
    gradientText: { background: 'linear-gradient(135deg, #93c5fd 0%, #3b82f6 50%, #1d4ed8 100%)', webkitBackgroundClip: 'text', webkitTextFillColor: 'transparent' },
    description: { color: '#94a3b8', lineHeight: '1.6', margin: '0 auto 48px auto', maxWidth: '680px', fontWeight: '400', letterSpacing: '-0.1px' },
    btnContainer: { display: 'flex', justifyContent: 'center' },
    primaryBtn: { display: 'inline-block', padding: '18px 40px', color: '#fff', fontWeight: '700', fontSize: '0.95rem', borderRadius: '16px', textDecoration: 'none', transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)', border: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer' }
};