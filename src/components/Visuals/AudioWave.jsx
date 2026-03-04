import React from 'react';

const AudioWave = ({ speaking, audioProgress }) => (
    <div style={{ display: "flex", alignItems: "center", gap: 2, height: 22 }}>
        {[...Array(32)].map((_, i) => {
            const filled = (i / 32) * 100 <= audioProgress;
            const wave = speaking ? Math.abs(Math.sin((Date.now() / 140) + i * 0.65)) : 0;
            const h = speaking && filled ? 5 + wave * 16 : filled ? 7 : 3;
            return <div key={i} style={{ width: 3, borderRadius: 2, height: `${h}px`, background: filled ? "#34d399" : "rgba(255,255,255,0.08)", transition: speaking ? "height 0.06s" : "height 0.3s,background 0.3s" }} />;
        })}
    </div>
);

export default AudioWave;
