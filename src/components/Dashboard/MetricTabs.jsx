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
                display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 6, marginBottom: 14, padding: "14px",
                border: "1px solid rgba(255,255,255,0.06)", borderRadius: 16, background: "rgba(255,255,255,0.01)"
            }}>
                {miniScores.map(([icon, lbl, id, sc]) => {
                    const cc = getScoreColor(sc || 50);
                    return (
                        <div
                            key={lbl}
                            onClick={() => setActiveTab(id)}
                            style={{ background: cc.bg, border: `1px solid ${cc.border}`, borderRadius: 10, padding: "8px 4px", textAlign: "center", cursor: "pointer", transition: "all 0.2s" }}
                            className="mc"
                        >
                            <div style={{ fontSize: 22 }}>{icon}</div>
                            <div style={{ fontSize: 13, color: cc.text, fontFamily: "'DM Mono',monospace", fontWeight: 800, marginTop: 4 }}>{sc}</div>
                            <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 2, fontWeight: 500 }}>{lbl}</div>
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
