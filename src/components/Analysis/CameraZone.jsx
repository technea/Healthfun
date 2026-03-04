import React from 'react';

const CameraZone = ({
    videoRef,
    canvasRef,
    countdown,
    cameraActive,
    facingMode,
    flipCam,
    capturePhoto,
    stopCam,
    setMode,
    startCam
}) => {
    return (
        <div style={{ position: "relative", borderRadius: 14, overflow: "hidden", background: "#000", minHeight: 220 }}>
            <video
                ref={videoRef}
                style={{ width: "100%", maxHeight: 280, display: "block", objectFit: "cover", transform: facingMode === "user" ? "scaleX(-1)" : "none" }}
                playsInline
                muted
            />
            <canvas ref={canvasRef} style={{ display: "none" }} />

            {countdown && (
                <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.6)", fontSize: 96, fontWeight: 700, color: "#34d399", fontFamily: "'DM Mono',monospace", animation: "cd 1s ease" }}>
                    {countdown}
                </div>
            )}

            {cameraActive && (
                <div style={{ position: "absolute", bottom: 10, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 10 }}>
                    <button onClick={flipCam} style={{ padding: "8px 12px", borderRadius: 30, border: "1px solid rgba(255,255,255,0.2)", background: "rgba(0,0,0,0.7)", color: "#fff", cursor: "pointer", fontSize: 14 }}>🔄</button>
                    <button onClick={capturePhoto} style={{ width: 54, height: 54, borderRadius: "50%", border: "3px solid #34d399", background: "rgba(52,211,153,0.12)", cursor: "pointer", position: "relative" }}>
                        <span style={{ position: "absolute", inset: 7, borderRadius: "50%", background: "#34d399", display: "block" }} />
                    </button>
                    <button onClick={() => { stopCam(); setMode("upload"); }} style={{ padding: "8px 12px", borderRadius: 30, border: "1px solid rgba(255,255,255,0.2)", background: "rgba(0,0,0,0.7)", color: "#fff", cursor: "pointer", fontSize: 11 }}>✕</button>
                </div>
            )}

            {!cameraActive && (
                <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10 }}>
                    <div style={{ fontSize: 34 }}>📹</div>
                    <button onClick={() => startCam()} style={{ padding: "9px 20px", borderRadius: 30, border: "none", background: "#34d399", color: "#0a0d14", fontWeight: 600, cursor: "pointer", fontSize: 13 }}>Start Camera</button>
                </div>
            )}
        </div>
    );
};

export default CameraZone;
