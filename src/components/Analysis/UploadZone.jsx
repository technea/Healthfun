import React from 'react';

const UploadZone = ({ image, fileRef, dragOver, setDragOver, processFile }) => {
    return (
        <div
            onClick={() => !image && fileRef.current.click()}
            onDragOver={e => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={e => { e.preventDefault(); setDragOver(false); processFile(e.dataTransfer.files[0]); }}
            style={{
                border: `2px dashed ${dragOver ? "#34d399" : image ? "rgba(52,211,153,0.35)" : "rgba(255,255,255,0.09)"}`,
                borderRadius: 14, overflow: "hidden", cursor: image ? "default" : "pointer",
                background: dragOver ? "rgba(52,211,153,0.04)" : "rgba(255,255,255,0.015)", transition: "all 0.3s",
                minHeight: image ? 0 : 200, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center"
            }}>
            {image
                ? <img src={image} alt="" style={{ width: "100%", display: "block", maxHeight: 280, objectFit: "cover" }} />
                : <>
                    <div style={{ fontSize: 36, marginBottom: 10, opacity: 0.35 }}>📷</div>
                    <p style={{ margin: "0 0 3px", color: "#94a3b8", fontWeight: 500, fontSize: 13 }}>Drop photo here</p>
                    <p style={{ margin: 0, fontSize: 11, color: "#475569" }}>or click to browse · JPG, PNG, WEBP</p>
                </>}
        </div>
    );
};

export default UploadZone;
