import React from 'react';

const MiniRing = ({ score, size = 44 }) => {
    const r = (size - 8) / 2;
    const circ = 2 * Math.PI * r;
    const offset = circ - (score / 100) * circ;
    const col = score >= 70 ? "#34d399" : score >= 45 ? "#fbbf24" : "#f87171";

    return (
        <svg width={size} height={size} style={{ transform: "rotate(-90deg)", flexShrink: 0 }}>
            <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="5" />
            <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={col} strokeWidth="5"
                strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
                style={{ transition: "stroke-dashoffset 1.4s ease" }} />
            <text x={size / 2} y={size / 2 + 4} textAnchor="middle" fill={col} fontSize="11" fontWeight="700"
                fontFamily="'DM Mono',monospace"
                style={{ transform: `rotate(90deg)`, transformOrigin: `${size / 2}px ${size / 2}px` }}>{score}</text>
        </svg>
    );
};

export default MiniRing;
