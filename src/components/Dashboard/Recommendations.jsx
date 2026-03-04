import React from 'react';
import { PRIORITY_COLORS } from '../../constants/theme';

const Recommendations = ({ recommendations }) => {
    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {recommendations?.map((rec, i) => (
                <div key={i} style={{ display: "flex", gap: 14, padding: "16px 20px", borderRadius: 14, background: "rgba(255,255,255,0.02)", border: `1px solid ${PRIORITY_COLORS[rec.priority]}25` }}>
                    <div style={{ width: 8, borderRadius: 4, background: PRIORITY_COLORS[rec.priority], flexShrink: 0, alignSelf: "stretch" }} />
                    <div>
                        <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 6 }}>
                            <span style={{ fontSize: 13, fontWeight: 800, color: PRIORITY_COLORS[rec.priority], background: `${PRIORITY_COLORS[rec.priority]}25`, padding: "3px 12px", borderRadius: 8, letterSpacing: 1.5 }}>{rec.priority.toUpperCase()}</span>
                            <span style={{ fontSize: 14, color: "#94a3b8", fontWeight: 500 }}>{rec.category}</span>
                        </div>
                        <p style={{ margin: 0, fontSize: 15, color: "#e2e8f0", lineHeight: 1.7, fontWeight: 400 }}>{rec.tip}</p>
                    </div>
                </div>
            ))}
            <div style={{ padding: "16px 20px", borderRadius: 12, background: "rgba(99,102,241,0.08)", border: "1px solid rgba(99,102,241,0.2)", marginTop: 8 }}>
                <p style={{ margin: 0, fontSize: 13, color: "#818cf8", lineHeight: 1.7, fontWeight: 500 }}>These recommendations are based on visible observations only. Please consult a healthcare professional for any medical concerns.</p>
            </div>
        </div>
    );
};

export default Recommendations;
