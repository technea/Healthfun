import React from 'react';
import { getBadge, buildTwitterShareUrl } from '../../constants/badges';

const BadgeCard = ({ score }) => {
    const badge = getBadge(score);
    const twitterUrl = buildTwitterShareUrl(score, badge);

    return (
        <div style={{
            background: "rgba(255,255,255,0.025)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 16,
            padding: "20px",
            marginBottom: 14,
            position: "relative",
            overflow: "hidden"
        }}>
            {/* Glow background */}
            <div style={{
                position: "absolute",
                top: -40,
                right: -40,
                width: 160,
                height: 160,
                borderRadius: "50%",
                background: `radial-gradient(circle, ${badge.color}22 0%, transparent 70%)`,
                pointerEvents: "none"
            }} />

            <div style={{ position: "relative", zIndex: 1 }}>
                {/* Badge Header */}
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", marginBottom: 20 }}>
                    <div style={{
                        position: "relative",
                        width: 90,
                        height: 90,
                        borderRadius: "24px",
                        background: badge.gradient,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 48,
                        boxShadow: `0 12px 30px ${badge.color}66`,
                        animation: "float 3s ease-in-out infinite",
                        marginBottom: 16,
                        border: "3px solid rgba(255,255,255,0.2)"
                    }}>
                        {badge.emoji}
                        <div style={{
                            position: "absolute",
                            bottom: -10,
                            background: "#fff",
                            color: "#000",
                            fontSize: 10,
                            fontWeight: 800,
                            padding: "2px 8px",
                            borderRadius: 20,
                            boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
                            textTransform: "uppercase"
                        }}>
                            Certified Vibe
                        </div>
                    </div>
                    <div>
                        <div style={{
                            fontSize: 13,
                            color: "#34d399",
                            letterSpacing: 4,
                            textTransform: "uppercase",
                            fontFamily: "'DM Mono',monospace",
                            marginBottom: 8,
                            fontWeight: 800
                        }}>
                            Achievement Unlocked
                        </div>
                        <div style={{
                            fontSize: 32,
                            fontWeight: 900,
                            color: "#fff",
                            lineHeight: 1.2,
                            textShadow: "0 4px 15px rgba(0,0,0,0.4)"
                        }}>
                            {badge.title}
                        </div>
                        <div style={{
                            fontSize: 18,
                            color: "#e2e8f0",
                            marginTop: 10,
                            fontWeight: 600
                        }}>
                            Your Health Vibe is <span style={{ color: badge.color, fontWeight: 900 }}>{score}%</span>
                        </div>
                    </div>
                </div>

                {/* Share Section */}
                <div style={{
                    display: "flex",
                    gap: 8,
                    paddingTop: 14,
                    borderTop: "1px solid rgba(255,255,255,0.06)"
                }}>
                    <a
                        href={twitterUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                            flex: 1,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: 6,
                            padding: "10px 14px",
                            borderRadius: 10,
                            border: "none",
                            background: "rgba(29,155,240,0.12)",
                            color: "#1d9bf0",
                            cursor: "pointer",
                            fontSize: 12,
                            fontWeight: 600,
                            textDecoration: "none",
                            outline: "1px solid rgba(29,155,240,0.25)",
                            transition: "all 0.2s"
                        }}
                        onMouseEnter={e => {
                            e.currentTarget.style.background = "rgba(29,155,240,0.22)";
                            e.currentTarget.style.transform = "translateY(-1px)";
                        }}
                        onMouseLeave={e => {
                            e.currentTarget.style.background = "rgba(29,155,240,0.12)";
                            e.currentTarget.style.transform = "translateY(0)";
                        }}
                    >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                        </svg>
                        Share on X
                    </a>
                    <button
                        onClick={() => {
                            const text = `🏥 Health Vibe Score: ${score}/100 🏆 ${badge.title} #HealthVibes`;
                            navigator.clipboard?.writeText(text);
                        }}
                        style={{
                            padding: "10px 14px",
                            borderRadius: 10,
                            border: "none",
                            background: "rgba(255,255,255,0.05)",
                            color: "#94a3b8",
                            cursor: "pointer",
                            fontSize: 12,
                            fontWeight: 500,
                            outline: "1px solid rgba(255,255,255,0.08)",
                            transition: "all 0.2s"
                        }}
                        onMouseEnter={e => {
                            e.currentTarget.style.background = "rgba(255,255,255,0.1)";
                            e.currentTarget.style.color = "#e2e8f0";
                        }}
                        onMouseLeave={e => {
                            e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                            e.currentTarget.style.color = "#94a3b8";
                        }}
                    >
                        📋 Copy
                    </button>
                </div>
            </div>
        </div>
    );
};

export default BadgeCard;
