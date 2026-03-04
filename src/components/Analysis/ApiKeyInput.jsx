import React, { useState } from 'react';

const ApiKeyInput = ({ apiKey, saveApiKey }) => {
    const [showKey, setShowKey] = useState(false);
    const [editing, setEditing] = useState(!apiKey);
    const [tempKey, setTempKey] = useState(apiKey);

    const handleSave = () => {
        saveApiKey(tempKey.trim());
        setEditing(false);
    };

    if (!editing && apiKey) {
        return (
            <div style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "8px 12px",
                borderRadius: 10,
                background: "rgba(52,211,153,0.06)",
                border: "1px solid rgba(52,211,153,0.2)",
                marginBottom: 10
            }}>
                <span style={{ fontSize: 12 }}>🔑</span>
                <span style={{ flex: 1, fontSize: 11, color: "#34d399", fontFamily: "'DM Mono',monospace" }}>
                    {showKey ? apiKey : `sk-ant-...${apiKey.slice(-6)}`}
                </span>
                <button
                    onClick={() => setShowKey(!showKey)}
                    style={{ background: "none", border: "none", color: "#64748b", cursor: "pointer", fontSize: 11, padding: "2px 6px" }}
                >
                    {showKey ? "👁️‍🗨️" : "👁️"}
                </button>
                <button
                    onClick={() => { setEditing(true); setTempKey(apiKey); }}
                    style={{ background: "none", border: "none", color: "#64748b", cursor: "pointer", fontSize: 10, padding: "2px 6px" }}
                >
                    ✏️ Edit
                </button>
            </div>
        );
    }

    return (
        <div style={{
            padding: "12px",
            borderRadius: 12,
            background: "rgba(251,191,36,0.06)",
            border: "1px solid rgba(251,191,36,0.2)",
            marginBottom: 10
        }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
                <span style={{ fontSize: 14 }}>🔑</span>
                <span style={{ fontSize: 11, fontWeight: 600, color: "#fbbf24" }}>Anthropic API Key Required</span>
            </div>
            <p style={{ margin: "0 0 8px", fontSize: 10, color: "#78716c", lineHeight: 1.5 }}>
                Get your free key from{" "}
                <a
                    href="https://console.anthropic.com/settings/keys"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "#fbbf24", textDecoration: "underline" }}
                >
                    console.anthropic.com
                </a>
            </p>
            <div style={{ display: "flex", gap: 6 }}>
                <input
                    type="password"
                    value={tempKey}
                    onChange={e => setTempKey(e.target.value)}
                    placeholder="sk-ant-api03-..."
                    style={{
                        flex: 1,
                        padding: "8px 10px",
                        borderRadius: 8,
                        border: "1px solid rgba(255,255,255,0.1)",
                        background: "rgba(0,0,0,0.3)",
                        color: "#e2e8f0",
                        fontSize: 11,
                        fontFamily: "'DM Mono',monospace",
                        outline: "none"
                    }}
                    onFocus={e => e.target.style.borderColor = "rgba(52,211,153,0.4)"}
                    onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"}
                    onKeyDown={e => e.key === "Enter" && handleSave()}
                />
                <button
                    onClick={handleSave}
                    disabled={!tempKey.trim()}
                    style={{
                        padding: "8px 14px",
                        borderRadius: 8,
                        border: "none",
                        background: tempKey.trim() ? "linear-gradient(135deg, #34d399, #059669)" : "rgba(255,255,255,0.05)",
                        color: tempKey.trim() ? "#fff" : "#64748b",
                        cursor: tempKey.trim() ? "pointer" : "not-allowed",
                        fontSize: 11,
                        fontWeight: 600
                    }}
                >
                    Save
                </button>
            </div>
            <p style={{ margin: "6px 0 0", fontSize: 9, color: "#475569", lineHeight: 1.4 }}>
                🔒 Key is stored locally in your browser only. Never shared.
            </p>
        </div>
    );
};

export default ApiKeyInput;
