import React from 'react';
import Ring from '../Visuals/Ring';
import AudioWave from '../Visuals/AudioWave';
import { getScoreColor } from '../../constants/theme';

const OverallScore = ({ result, speaking, toggleAudio, audioProgress }) => {
    const statusColor = getScoreColor(result.overallScore).text;

    return (
        <div style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: "18px", marginBottom: 14 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
                <Ring score={result.overallScore} size={120} />
                <div style={{ flex: 1, minWidth: 200 }}>
                    <div style={{ fontSize: 13, color: "#94a3b8", letterSpacing: 2, textTransform: "uppercase", fontFamily: "'DM Mono',monospace", marginBottom: 6, fontWeight: 700 }}>Overall Wellness Score</div>
                    <div style={{ fontSize: 28, fontWeight: 800, marginBottom: 6, color: statusColor, textShadow: "0 2px 10px rgba(0,0,0,0.3)" }}>{result.overallStatus}</div>
                    <p style={{ margin: "0 0 16px", fontSize: 15, color: "#cbd5e1", lineHeight: 1.7 }}>{result.summary}</p>
                    {"speechSynthesis" in window && (
                        <div>
                            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                                <button
                                    onClick={toggleAudio}
                                    style={{
                                        display: "flex", alignItems: "center", gap: 8, padding: "10px 20px", borderRadius: 30, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 700, position: "relative", transition: "all 0.2s",
                                        background: speaking ? "rgba(248,113,113,0.15)" : "rgba(52,211,153,0.12)",
                                        color: speaking ? "#f87171" : "#34d399",
                                        outline: speaking ? "1px solid rgba(248,113,113,0.35)" : "1px solid rgba(52,211,153,0.25)"
                                    }}>
                                    {speaking && <span style={{ position: "absolute", inset: 0, borderRadius: 30, border: "2px solid rgba(52,211,153,0.4)", animation: "ripple 1.5s infinite" }} />}
                                    <span style={{ fontSize: 15 }}>{speaking ? "⏹" : "🔊"}</span>
                                    {speaking ? "Stop Report" : "▶ Play Audio Analysis"}
                                </button>
                                {audioProgress > 0 && audioProgress < 100 && <span style={{ fontSize: 13, color: "#94a3b8", fontFamily: "'DM Mono',monospace", fontWeight: 700 }}>{audioProgress}%</span>}
                            </div>
                            <AudioWave speaking={speaking} audioProgress={audioProgress} />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default OverallScore;
