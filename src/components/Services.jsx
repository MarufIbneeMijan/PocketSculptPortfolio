import React, { useState, useEffect } from 'react';

export const Services = () => {
    const [isMobile, setIsMobile] = useState(false);
    const [hoveredIdx, setHoveredIdx] = useState(null);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth <= 768);
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const suites = [
        { num: "01 /", title: "Live Interactive Web Hubs", desc: "A client-branded, canvas-driven immersive layer configured with smooth bird's-eye mapping view state controllers, info-tags, and optimized high-end typography frameworks built natively into your agency's domain domain." },
        { num: "02 /", title: "Standalone Native Executables (.EXE / iOS)", desc: "We compile the entire source logic package down to binary offline apps. Sales directors can carry them directly onto expo grounds on iPads or surface laptops with absolute frame fluidity and zero internet connectivity dependencies." },
        { num: "03 /", title: "Google Meta-Ready Spherical Auditing", desc: "Full coordinate baseline equirectangular XMP metadata tag injection on all raw panorama assets. Accelerate local organic traffic pipelines by deploying assets directly to Google Street View and Search console indexes." }
    ];

    return (
        <section style={styles.section}>
            <div style={styles.container}>
                <div style={styles.headerBlock}>
                    <span style={styles.sectionLabel}>AGENCY DELIVERABLES / SCOPE</span>
                    <h2 style={{ ...styles.sectionTitle, fontSize: isMobile ? '2rem' : '2.8rem' }}>The PropTech Media Suite</h2>
                </div>

                <div style={styles.listContainer}>
                    {suites.map((s, idx) => (
                        <div 
                            key={idx}
                            onMouseEnter={() => setHoveredIdx(idx)}
                            onMouseLeave={() => setHoveredIdx(null)}
                            style={{
                                ...styles.rowItem,
                                background: hoveredIdx === idx ? 'rgba(255,255,255,0.01)' : 'transparent',
                                borderLeft: hoveredIdx === idx ? '3px solid #3b82f6' : '3px solid rgba(255,255,255,0.04)',
                                paddingLeft: hoveredIdx === idx ? '28px' : '24px'
                            }}
                        >
                            <div style={{ ...styles.flexLayout, flexDirection: isMobile ? 'column' : 'row', alignItems: isMobile ? 'flex-start' : 'center' }}>
                                <div style={styles.titleArea}>
                                    <span style={styles.numText}>{s.num}</span>
                                    <h3 style={styles.serviceTitle}>{s.title}</h3>
                                </div>
                                <p style={{ ...styles.serviceDesc, marginTop: isMobile ? '12px' : '0', maxWidth: isMobile ? '100%' : '55%' }}>{s.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const styles = {
    section: { padding: '120px 24px', boxSizing: 'border-box' },
    container: { maxWidth: '1140px', margin: '0 auto' },
    headerBlock: { marginBottom: '48px' },
    sectionLabel: { fontSize: '0.68rem', fontWeight: '800', color: '#3b82f6', letterSpacing: '2px' },
    sectionTitle: { fontWeight: '900', color: '#fff', margin: '8px 0 0 0', letterSpacing: '-0.5px' },
    listContainer: { display: 'flex', flexDirection: 'column' },
    rowItem: { padding: '32px 0', borderBottom: '1px solid rgba(255,255,255,0.04)', transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)' },
    flexLayout: { display: 'flex', justifyContent: 'space-between', width: '100%' },
    titleArea: { display: 'flex', alignItems: 'center', gap: '16px' },
    numText: { fontSize: '0.85rem', fontWeight: '800', color: '#64748b', fontFamily: 'monospace' },
    serviceTitle: { fontSize: '1.3rem', fontWeight: '800', color: '#fff', margin: 0, letterSpacing: '-0.2px' },
    serviceDesc: { fontSize: '0.92rem', color: '#94a3b8', lineHeight: '1.6', margin: 0 }
};