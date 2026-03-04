import React from 'react';

const LoadingOverlay = ({ loadingMsg }) => {
    return (
        <div style={{ position: "fixed", inset: 0, zIndex: 50, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(8,11,18,0.92)", backdropFilter: "blur(12px)" }}>
            <div style={{ textAlign: "center", maxWidth: 280 }}>
                <div style={{ position: "relative", width: 70, height: 70, margin: "0 auto 20px" }}>
                    <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: "2px solid rgba(52,211,153,0.1)", borderTopColor: "#34d399", animation: "spin 1s linear infinite" }} />
                    <div style={{ position: "absolute", inset: 8, borderRadius: "50%", border: "2px solid rgba(52,211,153,0.07)", borderBottomColor: "#059669", animation: "spin 1.4s linear infinite reverse" }} />
                    <div style={{ position: "absolute", inset: 16, borderRadius: "50%", background: "rgba(52,211,153,0.08)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🔬</div>
                </div>
                <p style={{ color: "#34d399", fontFamily: "'DM Mono',monospace", fontSize: 11, letterSpacing: 2, marginBottom: 8 }}>ADVANCED HEALTH SCAN</p>
                <p style={{ color: "#475569", fontSize: 12, lineHeight: 1.6, transition: "all 0.4s" }}>{loadingMsg}</p>
            </div>
        </div>
    );
};

export default LoadingOverlay;
