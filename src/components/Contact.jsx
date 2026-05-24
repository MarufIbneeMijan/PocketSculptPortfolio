import React, { useState, useEffect } from 'react';

export const Contact = () => {
    const [isMobile, setIsMobile] = useState(false);
    const [hovered, setHovered] = useState(false);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth <= 768);
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <section style={styles.section}>
            <div 
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                style={{
                    ...styles.luxuryCard,
                    padding: isMobile ? '40px 24px' : '64px 48px',
                    borderColor: hovered ? 'rgba(59, 130, 246, 0.3)' : 'rgba(255, 255, 255, 0.08)',
                    boxShadow: hovered ? '0 32px 80px -16px rgba(37, 99, 235, 0.15)' : '0 20px 50px rgba(0,0,0,0.5)'
                }}
            >
                <h2 style={{ ...styles.cardTitle, fontSize: isMobile ? '1.8rem' : '2.6rem' }}>Ready to Scale Your Visual Asset Library?</h2>
                <p style={styles.cardDesc}>Let’s deploy a tailor-built hardware-accelerated property walkthrough framework crafted completely for your corporate identity specifications.</p>
                
                <div style={styles.lineDivider} />
                
                <div style={{
                    ...styles.infoGrid,
                    flexDirection: isMobile ? 'column' : 'row',
                    gap: isMobile ? '32px' : '24px'
                }}>
                    <div style={styles.infoBlock}>
                        <span style={styles.infoLabel}>Email us on</span>
                        <p style={styles.infoValue}>pocketSculpt@gmail.com</p>
                    </div>
                    <div style={styles.infoBlock}>
                        <span style={styles.infoLabel}>LOCATION </span>
                        <p style={styles.infoValue}>Dhaka, Bangladesh</p>
                    </div>
                    <div style={styles.infoBlock}>
                        <span style={styles.infoLabel}>Call us </span>
                        <p style={styles.infoValue}>01617050445</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

const styles = {
    section: { padding: '120px 24px 160px 24px', boxSizing: 'border-box', background: 'radial-gradient(circle at 50% 100%, rgba(37, 99, 235, 0.05) 0%, transparent 60%)' },
    luxuryCard: { maxWidth: '900px', margin: '0 auto', background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.7) 0%, rgba(30, 41, 59, 0.2) 100%)', backdropFilter: 'blur(24px)', webkitBackdropFilter: 'blur(24px)', border: '1px solid', borderRadius: '32px', textAlign: 'center', transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)', boxSizing: 'border-box' },
    cardTitle: { fontWeight: '900', color: '#fff', margin: '0 0 16px 0', letterSpacing: '-0.8px', lineHeight: '1.2' },
    cardDesc: { fontSize: '1.05rem', color: '#94a3b8', margin: '0 auto', maxWidth: '600px', lineHeight: '1.6' },
    lineDivider: { height: '1px', background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.08) 50%, transparent 100%)', margin: '40px 0', border: 'none' },
    infoGrid: { display: 'flex', justifyContent: 'space-around' },
    infoBlock: { display: 'flex', flexDirection: 'column', gap: '4px' },
    infoLabel: { fontSize: '0.68rem', fontWeight: '800', color: '#3b82f6', letterSpacing: '1.5px' },
    infoValue: { margin: 0, fontSize: '1.1rem', fontWeight: '700', color: '#fff', letterSpacing: '-0.2px' }
};