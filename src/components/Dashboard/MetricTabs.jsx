import React from 'react';
import { getScoreColor } from '../../constants/theme';

const TABS = [
    ["vitals", "❤️ Vitals"],
    ["eyes", "👁 Eyes"],
    ["skin", "✨ Skin"],
    ["face", "🔬 Face"],
    ["posture", "🧍 Body"],
    ["mental", "🧠 Mental"],
    ["tips", "💡 Tips"]
];

const MetricTabs = ({ result, activeTab, setActiveTab }) => {
    const miniScores = [
        ["❤️", "Vitals", "vitals", Math.round((result.vitalSigns?.bloodPressureScore + result.vitalSigns?.heartRateScore + result.vitalSigns?.oxygenScore) / 3)],
        ["👁️", "Eyes", "eyes", result.eyeAnalysis?.overallEyeScore],
        ["✨", "Skin", "skin", result.skinAnalysis?.overallSkinScore],
        ["🧍", "Posture", "posture", result.bodyLanguage?.overallPostureScore],
        ["🧠", "Mental", "mental", result.mentalWellness?.overallMoodScore],
    ];

    return (
        <div style={{ marginBottom: 14 }}>
            {/* Mini score overview */}
            <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(65px, 1fr))",
                gap: 8,
                marginBottom: 14,
                padding: "16px",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: 20,
                background: "rgba(255,255,255,0.01)"
            }}>
                {miniScores.map(([icon, lbl, id, sc]) => {
                    const cc = getScoreColor(sc || 50);
                    const isActive = activeTab === id;
                    return (
                        <div
                            key={lbl}
                            onClick={() => setActiveTab(id)}
                            style={{
                                background: isActive ? cc.bg : "rgba(255,255,255,0.02)",
                                border: `1px solid ${isActive ? cc.border : "rgba(255,255,255,0.05)"}`,
                                borderRadius: 14,
                                padding: "10px 4px",
                                textAlign: "center",
                                cursor: "pointer",
                                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                transform: isActive ? "scale(1.02)" : "scale(1)",
                                boxShadow: isActive ? `0 4px 12px ${cc.border}20` : "none"
                            }}
                        >
                            <div style={{ fontSize: 24, marginBottom: 4 }}>{icon}</div>
                            <div style={{ fontSize: 13, color: isActive ? cc.text : "#e2e8f0", fontFamily: "'DM Mono',monospace", fontWeight: 800 }}>
                                {sc !== undefined ? sc : "--"}
                            </div>
                            <div style={{
                                fontSize: 10,
                                color: isActive ? cc.text : "#94a3b8",
                                marginTop: 2,
                                fontWeight: isActive ? 700 : 500,
                                textTransform: "uppercase",
                                letterSpacing: "0.5px"
                            }}>
                                {lbl}
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Tab Nav */}
            <div style={{ display: "flex", gap: 6, marginBottom: 16, overflowX: "auto", paddingBottom: 6 }}>
                {TABS.map(([id, label]) => (
                    <button
                        key={id}
                        className="tab-btn"
                        onClick={() => setActiveTab(id)}
                        style={{
                            padding: "10px 16px", borderRadius: 10, border: "none", cursor: "pointer", fontSize: 14, fontWeight: 600, whiteSpace: "nowrap",
                            background: activeTab === id ? "rgba(52,211,153,0.18)" : "rgba(255,255,255,0.03)",
                            color: activeTab === id ? "#34d399" : "#cbd5e1",
                            outline: activeTab === id ? "1px solid rgba(52,211,153,0.3)" : "none"
                        }}
                    >
                        {label}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default MetricTabs;
