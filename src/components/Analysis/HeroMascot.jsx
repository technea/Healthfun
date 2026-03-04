import React from 'react';

const HeroMascot = () => {
    return (
        <div style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: 20,
            position: "relative"
        }}>
            <div style={{
                position: "relative",
                width: 220,
                height: 220,
                borderRadius: "40px",
                overflow: "hidden",
                border: "4px solid rgba(52,211,153,0.3)",
                background: "rgba(255,255,255,0.02)",
                boxShadow: "0 20px 50px rgba(52,211,153,0.2), 0 0 100px rgba(52,211,153,0.05)",
                animation: "float 4s ease-in-out infinite",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
            }}>
                <img
                    src="/mascot.png"
                    alt="Smart Health Mascot"
                    style={{
                        width: "110%",
                        height: "110%",
                        objectFit: "contain"
                    }}
                />
            </div>
            {/* Floating particles */}
            {["✨", "💚", "⚡"].map((emoji, i) => (
                <span key={i} style={{
                    position: "absolute",
                    fontSize: 16,
                    top: [10, 20, 60][i],
                    left: ["15%", "80%", "5%"][i],
                    animation: `pulse ${2 + i * 0.5}s infinite`,
                    opacity: 0.7
                }}>{emoji}</span>
            ))}
        </div>
    );
};

export default HeroMascot;
