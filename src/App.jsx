import React, { useState, useEffect } from "react";
import { useHealthAnalysis } from "./hooks/useHealthAnalysis";
import { useSmartEngine } from "./hooks/useSmartEngine";
import { useAudioReport } from "./hooks/useAudioReport";
import UploadZone from "./components/Analysis/UploadZone";

import CameraZone from "./components/Analysis/CameraZone";
import LoadingOverlay from "./components/Analysis/LoadingOverlay";
import HeroMascot from "./components/Analysis/HeroMascot";
import OverallScore from "./components/Dashboard/OverallScore";
import BadgeCard from "./components/Dashboard/BadgeCard";
import MetricTabs from "./components/Dashboard/MetricTabs";
import TabContent from "./components/Dashboard/TabContent";

function App() {
  const {
    image, result, loading, loadingMsg, error, dragOver, setDragOver, mode, setMode, cameraActive, countdown, facingMode,
    fileRef, videoRef, canvasRef,
    processFile, startCam, stopCam, flipCam, capturePhoto, setResult, setError
  } = useHealthAnalysis();

  const { analyzeWithSmartEngine, isProcessing } = useSmartEngine();

  const { speaking, audioProgress, speakResult, stopAudio, toggleAudio } = useAudioReport();
  const [activeTab, setActiveTab] = useState("vitals");

  useEffect(() => {
    return () => stopAudio();
  }, [stopAudio]);

  const handleAnalyze = async () => {
    // Use Smart Engine for REAL local scan
    const img = new Image();
    img.src = image;
    await img.decode();
    // Need a hidden canvas for processing
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = img.width;
    tempCanvas.height = img.height;

    try {
      const data = await analyzeWithSmartEngine(img, tempCanvas);
      if (data) {
        setResult(data);
        setActiveTab("vitals");
        setTimeout(() => speakResult(data), 800);
      }
    } catch (err) {
      setError("Analysis failed. Please try a clearer, well-lit photo.");
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#080b12", fontFamily: "'DM Sans',sans-serif", color: "#e2e8f0" }}>
      {/* Ambient backgrounds */}
      <div style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", background: "radial-gradient(ellipse 70% 50% at 50% -5%,rgba(52,211,153,0.07) 0%,transparent 55%),radial-gradient(ellipse 50% 40% at 90% 90%,rgba(99,102,241,0.05) 0%,transparent 55%),radial-gradient(ellipse 40% 30% at 10% 60%,rgba(96,165,250,0.04) 0%,transparent 50%)" }} />

      <div style={{ position: "relative", zIndex: 1, maxWidth: 1100, margin: "0 auto", padding: "32px 16px 60px" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "rgba(52,211,153,0.08)", border: "1px solid rgba(52,211,153,0.22)", borderRadius: 40, padding: "8px 20px", marginBottom: 20 }}>
            <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#34d399", display: "inline-block", boxShadow: "0 0 12px #34d399" }} />
            <span style={{ fontSize: 13, color: "#34d399", letterSpacing: 3, textTransform: "uppercase", fontFamily: "'DM Mono',monospace", fontWeight: 700 }}>Advanced Smart Health Scanner</span>
          </div>
          <h1 style={{ fontSize: "clamp(32px,6vw,56px)", fontWeight: 300, margin: "0 0 10px", letterSpacing: -2 }}>
            Health <span style={{ fontWeight: 800, color: "#34d399" }}>Analytics</span> <span style={{ fontSize: "0.5em", color: "#34d399", fontFamily: "'DM Mono',monospace", fontWeight: 400, verticalAlign: "middle", background: "rgba(52,211,153,0.1)", border: "1px solid rgba(52,211,153,0.25)", padding: "4px 14px", borderRadius: 20 }}>PRO</span>
          </h1>
          <p style={{ color: "#94a3b8", fontSize: 18, maxWidth: 650, margin: "0 auto", lineHeight: 1.6, fontWeight: 500 }}>
            Get 20+ real-time health indicators using local smart AI.
          </p>
        </div>

        {/* Mascot (shown when no result) */}
        {!result && !image && <HeroMascot />}

        <div style={{
          display: "grid",
          gridTemplateColumns: result ? "repeat(auto-fit, minmax(350px, 1fr))" : "minmax(260px, 450px)",
          gap: 24,
          alignItems: "start",
          justifyContent: "center"
        }}>

          {/* Left/Middle: Input Area */}
          <div style={{ animation: "fadeUp 0.4s ease", width: '100%' }}>

            <div style={{ display: "flex", gap: 5, marginBottom: 10, background: "rgba(255,255,255,0.03)", borderRadius: 12, padding: 4 }}>
              {[["upload", "📁 Upload"], ["camera", "📸 Camera"]].map(([m, l]) => (
                <button
                  key={m}
                  onClick={() => {
                    setMode(m);
                    if (m === "camera") {
                      stopAudio();
                      startCam();
                    } else stopCam();
                  }}
                  style={{
                    flex: 1, padding: "9px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 12, fontWeight: 500, transition: "all 0.2s",
                    background: mode === m ? "rgba(52,211,153,0.18)" : "transparent",
                    color: mode === m ? "#34d399" : "#64748b",
                    outline: mode === m ? "1px solid rgba(52,211,153,0.28)" : "none"
                  }}
                >{l}</button>
              ))}
            </div>

            {mode === "upload" && (
              <UploadZone
                image={image}
                fileRef={fileRef}
                dragOver={dragOver}
                setDragOver={setDragOver}
                processFile={processFile}
              />
            )}
            <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={e => processFile(e.target.files[0])} />

            {mode === "camera" && (
              <CameraZone
                videoRef={videoRef}
                canvasRef={canvasRef}
                countdown={countdown}
                cameraActive={cameraActive}
                facingMode={facingMode}
                flipCam={flipCam}
                capturePhoto={capturePhoto}
                stopCam={stopCam}
                setMode={setMode}
                startCam={startCam}
              />
            )}

            {image && (
              <div style={{ marginTop: 10, display: "flex", gap: 8 }}>
                {mode === "upload" && <button onClick={() => fileRef.current.click()} style={{ flex: 1, padding: "10px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.09)", background: "rgba(255,255,255,0.03)", color: "#64748b", cursor: "pointer", fontSize: 12 }}>Change</button>}
                <button
                  onClick={handleAnalyze}
                  disabled={loading}
                  style={{
                    flex: 3, padding: "11px", borderRadius: 10, border: "none",
                    background: loading ? "rgba(52,211,153,0.25)" : "linear-gradient(135deg,#34d399,#059669)",
                    color: "#fff", cursor: loading ? "not-allowed" : "pointer", fontSize: 13, fontWeight: 600,
                    boxShadow: loading ? "none" : "0 4px 18px rgba(52,211,153,0.3)"
                  }}
                >
                  {loading ? "⏳ Scanning..." : "🔬 Full Health Scan"}
                </button>
              </div>
            )}

            {error && <div style={{ marginTop: 10, padding: "10px 14px", borderRadius: 10, background: "rgba(248,113,113,0.08)", border: "1px solid rgba(248,113,113,0.25)", color: "#f87171", fontSize: 12 }}>{error}</div>}

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 6, marginTop: 12 }}>
              {[["20+", "Indicators"], ["🏆", "Fun Badges"], ["🔊", "Audio Vibe"]].map(([val, label]) => (
                <div key={label} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 10, padding: "10px 6px", textAlign: "center" }}>
                  <div style={{ fontSize: 16, fontWeight: 700, color: "#34d399", fontFamily: "'DM Mono',monospace" }}>{val}</div>
                  <div style={{ fontSize: 10, color: "#475569", marginTop: 2 }}>{label}</div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 10, padding: "10px 13px", borderRadius: 10, background: "rgba(251,191,36,0.05)", border: "1px solid rgba(251,191,36,0.16)" }}>
              <p style={{ margin: 0, fontSize: 10, color: "#78716c", lineHeight: 1.6 }}>⚠️ <strong style={{ color: "#a8a29e" }}>Medical Disclaimer:</strong> All readings are visual estimates only — not clinical measurements. Always consult a healthcare professional.</p>
            </div>
          </div>

          {/* Right: Results */}
          {result && (
            <div style={{ animation: "fadeUp 0.5s ease" }}>
              {/* Badge Card */}
              <BadgeCard score={result.overallScore} />

              <OverallScore
                result={result}
                speaking={speaking}
                toggleAudio={() => toggleAudio(result)}
                audioProgress={audioProgress}
              />
              <MetricTabs
                result={result}
                activeTab={activeTab}
                setActiveTab={setActiveTab}
              />
              <div style={{ animation: "fadeUp 0.3s ease" }} key={activeTab}>
                <TabContent activeTab={activeTab} result={result} />
              </div>
            </div>
          )}
        </div>
      </div>

      {loading && <LoadingOverlay loadingMsg={loadingMsg} />}
    </div>
  );
}

export default App;
