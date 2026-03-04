import React from 'react';
import { getScoreColor } from '../../constants/theme';

const Bar = ({ score, color }) => (
    <div style={{ height: 4, background: "rgba(255,255,255,0.07)", borderRadius: 4, overflow: "hidden" }}>
        <div style={{
            height: "100%",
            width: `${score}%`,
            background: color || getScoreColor(score).bar,
            borderRadius: 4,
            transition: "width 1.4s ease"
        }} />
    </div>
);

export default Bar;
