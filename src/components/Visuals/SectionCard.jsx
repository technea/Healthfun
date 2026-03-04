import React from 'react';
import MiniRing from './MiniRing';
import { getScoreColor } from '../../constants/theme';

const SectionCard = ({ title, icon, score, children }) => {
    const sc = getScoreColor(score);
    return (
        <div style={{ background: "rgba(255,255,255,0.02)", border: `1px solid rgba(255,255,255,0.07)`, borderRadius: 14, overflow: "hidden", marginBottom: 12 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 16px", borderBottom: "1px solid rgba(255,255,255,0.06)", background: sc.bg }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ fontSize: 22 }}>{icon}</span>
                    <span style={{ fontSize: 16, fontWeight: 700, color: sc.text }}>{title}</span>
                </div>
                <MiniRing score={score} size={48} />
            </div>
            <div style={{ padding: "14px 16px" }}>{children}</div>
        </div>
    );
};

export default SectionCard;
