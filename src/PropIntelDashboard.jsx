import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

// --- MOCK INTELLIGENCE DATA FOR PORTFOLIO SHOWCASE ---
const MARKET_TRENDS = [
    { month: 'Jan', avgPricePerSqFt: 210, activeListings: 120, buyerDemand: 65 },
    { month: 'Feb', avgPricePerSqFt: 218, activeListings: 115, buyerDemand: 70 },
    { month: 'Mar', avgPricePerSqFt: 225, activeListings: 108, buyerDemand: 82 },
    { month: 'Apr', avgPricePerSqFt: 222, activeListings: 122, buyerDemand: 78 },
    { month: 'May', avgPricePerSqFt: 235, activeListings: 110, buyerDemand: 90 },
    { month: 'Jun', avgPricePerSqFt: 242, activeListings: 95,  buyerDemand: 95 },
];

export const PropIntelDashboard = () => {
    const [propertySize, setPropertySize] = useState(1500);
    const [zoneRate, setZoneRate] = useState(235); // Price per SqFt baseline
    const [leads, setLeads] = useState([
        { id: 1, source: "Public Listing Portal", status: "Undervalued Asset", address: "Sector 4, High-Rise Penthouse", variance: "-12% Below Market" },
        { id: 2, source: "Social Ads Tracker", status: "High Intent Buyer", address: "Duplex Villa, Lakeview District", variance: "Score: 94/100" },
    ]);

    const estimatedValue = propertySize * zoneRate;

    return (
        <div style={styles.container}>
            {/* --- TOP ARCHITECTURAL HEADER --- */}
            <div style={styles.header}>
                <div>
                    <h1 style={styles.mainTitle}>PROPINTEL // ALPHA</h1>
                    <p style={styles.subTitle}>Automated Market Intelligence & Lead Acquisition Deck</p>
                </div>
                <div style={styles.badge}>🛰️ ENGINE ONLINE</div>
            </div>

            {/* --- GRID LAYOUT PANEL --- */}
            <div style={styles.grid}>
                
                {/* 📊 1. LIVE VALUATION INTERACTIVE CALCULATOR */}
                <div style={styles.card}>
                    <h3 style={styles.cardHeader}>📊 Automated Valuation Predictive Machine</h3>
                    <div style={styles.divider} />
                    
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Property Area Size (Sq Ft)</label>
                        <input 
                            type="number" 
                            value={propertySize} 
                            onChange={(e) => setPropertySize(Number(e.target.value))}
                            style={styles.input}
                        />
                    </div>

                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Regional Baseline Rate ($/Sq Ft)</label>
                        <select value={zoneRate} onChange={(e) => setZoneRate(Number(e.target.value))} style={styles.input}>
                            <option value={210}>Premium Commercial Zone ($210/sf)</option>
                            <option value={235}>Luxury High-Rise Sector ($235/sf)</option>
                            <option value={310}>Waterfront Residential Grid ($310/sf)</option>
                        </select>
                    </div>

                    <div style={styles.valuationOutput}>
                        <p style={styles.outputLabel}>ESTIMATED MARKET ASSET VALUE</p>
                        <h2 style={styles.outputValue}>${estimatedValue.toLocaleString()}</h2>
                    </div>
                </div>

                {/* 📈 2. VISUAL GRAPH CHART OVERLAY (Using Recharts) */}
                <div style={styles.card}>
                    <h3 style={styles.cardHeader}>📈 Regional Pricing Curve & Buyer Velocity</h3>
                    <div style={styles.divider} />
                    <div style={{ width: '100%', height: '220px', marginTop: '10px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={MARKET_TRENDS}>
                                <defs>
                                    <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                                <XAxis dataKey="month" stroke="#64748b" fontSize={11} />
                                <YAxis stroke="#64748b" fontSize={11} />
                                <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', color: '#fff' }} />
                                <Area type="monotone" dataKey="avgPricePerSqFt" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorPrice)" name="Avg Price/SqFt" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* 🎯 3. AUTOMATED COMPETITOR LEADS TRACKER */}
                <div style={{ ...styles.card, gridColumn: window.innerWidth > 1024 ? 'span 2' : 'auto' }}>
                    <h3 style={styles.cardHeader}>🎯 Intelligent Live Sourced Lead Feed (Scraper Pipeline)</h3>
                    <div style={styles.divider} />
                    
                    <div style={styles.leadList}>
                        {leads.map(lead => (
                            <div key={lead.id} style={styles.leadRow}>
                                <div>
                                    <span style={styles.leadSource}>{lead.source}</span>
                                    <h4 style={styles.leadAddress}>{lead.address}</h4>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <span style={styles.leadStatus}>{lead.status}</span>
                                    <p style={styles.leadVariance}>{lead.variance}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};

// --- ✨ PREMIUM GLASSMORPHISM SYSTEM STYLE MATRIX ---
const styles = {
    container: { minHeight: '100vh', backgroundColor: '#020617', color: '#f8fafc', padding: '40px 24px', fontFamily: 'system-ui, sans-serif', boxSizing: 'border-box' },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1100px', margin: '0 auto 32px auto' },
    mainTitle: { margin: 0, fontSize: '1.6rem', fontWeight: '900', letterSpacing: '2px', color: '#fff' },
    subTitle: { margin: '4px 0 0 0', fontSize: '0.88rem', color: '#64748b', fontWeight: '500' },
    badge: { padding: '6px 14px', background: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.3)', color: '#60a5fa', borderRadius: '20px', fontSize: '0.72rem', fontWeight: '800', letterSpacing: '1px' },
    grid: { display: 'grid', gridTemplateColumns: window.innerWidth > 1024 ? '1fr 1fr' : '1fr', gap: '24px', maxWidth: '1100px', margin: '0 auto' },
    card: { background: 'rgba(15, 23, 42, 0.45)', backdropFilter: 'blur(20px)', webkitBackdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.06)', padding: '24px', borderRadius: '20px', boxShadow: '0 20px 40px rgba(0,0,0,0.3)', boxSizing: 'border-box' },
    cardHeader: { margin: 0, fontSize: '0.95rem', fontWeight: '700', color: '#fff', letterSpacing: '0.5px' },
    divider: { height: '1px', background: 'linear-gradient(90deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0) 100%)', margin: '16px 0', border: 'none' },
    inputGroup: { marginBottom: '16px' },
    label: { display: 'block', fontSize: '0.78rem', color: '#94a3b8', marginBottom: '6px', fontWeight: '600', letterSpacing: '0.3px' },
    input: { width: '100%', padding: '12px 14px', backgroundColor: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', color: '#fff', fontSize: '0.88rem', outline: 'none', boxSizing: 'border-box' },
    valuationOutput: { marginTop: '20px', padding: '16px', background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.12) 0%, rgba(37, 99, 235, 0.03) 100%)', border: '1px solid rgba(59, 130, 246, 0.2)', borderRadius: '12px' },
    outputLabel: { margin: 0, fontSize: '0.68rem', color: '#60a5fa', fontWeight: '800', letterSpacing: '1px' },
    outputValue: { margin: '4px 0 0 0', fontSize: '1.8rem', fontWeight: '900', color: '#fff' },
    leadList: { display: 'flex', flexDirection: 'column', gap: '12px' },
    leadRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 18px', background: 'rgba(255,255,255,0.015)', border: '1px solid rgba(255,255,255,0.04)', borderRadius: '12px' },
    leadSource: { fontSize: '0.7rem', color: '#94a3b8', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' },
    leadAddress: { margin: '2px 0 0 0', fontSize: '0.9rem', fontWeight: '600', color: '#fff' },
    leadStatus: { fontSize: '0.72rem', padding: '4px 8px', borderRadius: '6px', backgroundColor: 'rgba(239, 68, 68, 0.1)', color: '#f87171', fontWeight: '700' },
    leadVariance: { margin: '4px 0 0 0', fontSize: '0.78rem', color: '#64748b', fontWeight: '500' }
};