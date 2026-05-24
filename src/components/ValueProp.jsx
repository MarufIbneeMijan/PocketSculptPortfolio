import React, { useState } from 'react';
import { motion } from 'framer-motion';
// 🚀 Import premium vector icons from Lucide
import { Zap, Ruler, ShieldCheck } from 'lucide-react'; 

export const ValueProp = () => {
    const [activeCard, setActiveCard] = useState(null);

    const values = [
        { 
            id: 1, 
            icon: <Zap size={28} strokeWidth={1.5} color="#60a5fa" />, 
            title: "Sub-Second Mobile Speeds", 
            desc: "Built with pure vanilla WebGL and compiled Three.js rendering pipelines. Our code initialises instantly even on standard cellular grids, capturing high-intent leads before they drop off." 
        },
        { 
            id: 2, 
            icon: <Ruler size={28} strokeWidth={1.5} color="#60a5fa" />, 
            title: "Native Spatial Valuation", 
            desc: "Empower potential investors to calculate physical spatial distances in real-world meters natively inside their touchscreen viewports. Zero heavy client software required." 
        },
        { 
            id: 3, 
            icon: <ShieldCheck size={28} strokeWidth={1.5} color="#60a5fa" />, 
            title: "Zero Subscription Overhead", 
            desc: "Traditional services lock you into high monthly per-property software fees. PocketSculpt delivers standalone, decentralized code packages that run serverless and free forever." 
        }
    ];

    // --- Framer Motion Animation Variants ---
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 } // Staggers the entry animation of cards beautifully
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
    };

    return (
        <section style={styles.section}>
            <div style={styles.container}>
                
                {/* Smooth Scroll-In Header */}
                <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    style={styles.textCenter}
                >
                    <span style={styles.sectionLabel}>CORE METRICS // VALUE STATEMENT</span>
                    <h2 style={styles.sectionTitle}>The Architecture of Speed</h2>
                </motion.div>

                {/* Animated Interactive Grid Container */}
                <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    style={styles.grid}
                >
                    {values.map((v) => (
                        <motion.div 
                            key={v.id}
                            variants={cardVariants}
                            whileHover={{ 
                                y: -6, 
                                backgroundColor: 'rgba(15, 23, 42, 0.65)',
                                borderColor: 'rgba(59, 130, 246, 0.25)',
                                boxShadow: '0 24px 48px -12px rgba(0,0,0,0.5)'
                            }}
                            onMouseEnter={() => setActiveCard(v.id)}
                            onMouseLeave={() => setActiveCard(null)}
                            style={styles.card}
                        >
                            {/* SVG Icon Deck Holder */}
                            <div style={{
                                ...styles.iconWrapper,
                                background: activeCard === v.id ? 'rgba(59, 130, 246, 0.12)' : 'rgba(255,255,255,0.02)',
                                borderColor: activeCard === v.id ? 'rgba(59, 130, 246, 0.3)' : 'rgba(255,255,255,0.05)'
                            }}>
                                {v.icon}
                            </div>
                            <h3 style={styles.cardTitle}>{v.title}</h3>
                            <p style={styles.cardDesc}>{v.desc}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

const styles = {
    section: { padding: '120px 24px', boxSizing: 'border-box', borderTop: '1px solid rgba(255,255,255,0.03)', background: 'linear-gradient(180deg, transparent 0%, rgba(15,23,42,0.2) 100%)' },
    container: { maxWidth: '1140px', margin: '0 auto' },
    textCenter: { textAlign: 'center', marginBottom: '64px' },
    sectionLabel: { fontSize: '0.68rem', fontWeight: '800', color: '#3b82f6', letterSpacing: '2px', textTransform: 'uppercase' },
    sectionTitle: { fontSize: '2.8rem', fontWeight: '900', color: '#fff', margin: '8px 0 0 0', letterSpacing: '-0.5px' },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' },
    card: { backdropFilter: 'blur(20px)', webkitBackdropFilter: 'blur(20px)', padding: '40px 32px', borderRadius: '24px', transition: 'background-color 0.3s, border-color 0.3s, box-shadow 0.3s', boxSizing: 'border-box', background: 'rgba(15, 23, 42, 0.3)', border: '1px solid rgba(255, 255, 255, 0.05)', cursor: 'default' },
    iconWrapper: { width: '56px', height: '56px', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px', border: '1px solid rgba(255,255,255,0.05)', transition: 'all 0.3s ease' },
    cardTitle: { fontSize: '1.25rem', fontWeight: '700', color: '#fff', margin: '0 0 12px 0' },
    cardDesc: { fontSize: '0.92rem', color: '#64748b', lineHeight: '1.6', margin: 0, fontWeight: '400' }
};