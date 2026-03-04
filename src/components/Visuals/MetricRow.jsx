import React from 'react';
import Bar from './Bar';
import { getScoreColor } from '../../constants/theme';

const MetricRow = ({ label, value, score, note, color }) => {
    const c = color || getScoreColor(score);
    return (
        <div style={{ marginBottom: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                <div>
                    <span style={{ fontSize: 14, fontWeight: 600, color: "#e2e8f0" }}>{label}</span>
                    {value && <span style={{ fontSize: 12, color: c.text, marginLeft: 8, background: c.bg, padding: "2px 8px", borderRadius: 4, fontWeight: 700 }}>{value}</span>}
                </div>
                <span style={{ fontSize: 14, fontWeight: 700, color: c.text, fontFamily: "'DM Mono',monospace" }}>{score}</span>
            </div>
            <Bar score={score} color={c.bar} />
            {note && <div style={{ fontSize: 13, color: "#94a3b8", marginTop: 5, lineHeight: 1.5 }}>{note}</div>}
        </div>
    );
};

export default MetricRow;
