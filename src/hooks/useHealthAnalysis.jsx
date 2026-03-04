import React, { useState, useRef, useCallback } from 'react';

export const useHealthAnalysis = () => {
    const [image, setImage] = useState(null);
    const [imageBase64, setImageBase64] = useState(null);
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [loadingMsg, setLoadingMsg] = useState("");
    const [error, setError] = useState(null);
    const [dragOver, setDragOver] = useState(false);
    const [mode, setMode] = useState("upload");
    const [cameraActive, setCameraActive] = useState(false);
    const [countdown, setCountdown] = useState(null);
    const [facingMode, setFacingMode] = useState("user");

    const fileRef = useRef();
    const videoRef = useRef();
    const canvasRef = useRef();
    const streamRef = useRef();

    const processFile = useCallback((file) => {
        if (!file || !file.type.startsWith("image/")) return;
        const reader = new FileReader();
        reader.onload = e => {
            setImage(e.target.result);
            setImageBase64(e.target.result.split(",")[1]);
            setResult(null);
            setError(null);
        };
        reader.readAsDataURL(file);
    }, []);

    const startCam = async (fm = facingMode) => {
        try {
            streamRef.current?.getTracks().forEach(t => t.stop());
            const s = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: fm, width: { ideal: 1280 }, height: { ideal: 720 } }
            });
            streamRef.current = s;
            if (videoRef.current) {
                videoRef.current.srcObject = s;
                await videoRef.current.play();
            }
            setCameraActive(true);
        } catch {
            setError("Camera access denied.");
        }
    };

    const stopCam = () => {
        streamRef.current?.getTracks().forEach(t => t.stop());
        streamRef.current = null;
        setCameraActive(false);
    };

    const flipCam = () => {
        const n = facingMode === "user" ? "environment" : "user";
        setFacingMode(n);
        startCam(n);
    };

    const capturePhoto = () => {
        let c = 3; setCountdown(c);
        const t = setInterval(() => {
            c--;
            if (c === 0) {
                clearInterval(t);
                setCountdown(null);
                snap();
            } else {
                setCountdown(c);
            }
        }, 1000);
    };

    const loadMockData = () => {
        const mockResult = {
            "overallScore": 82,
            "overallStatus": "Good",
            "summary": "Visual analysis suggests a healthy, energetic profile with minor fatigue signs. Skin and eyes appear well-hydrated, though stress indicators are moderate.",
            "audioNarration": "Hey superstar! Your health vibe score is 82! You are an Energy Guru today! You are absolutely GLOWING today! Like, literally radiating health vibes. Your vitals look solid, though you might benefit from a bit more rest to clear those mild fatigue signs under the eyes. Overall, you've got a fantastic healthy vibe going on! Keep shining and stay amazing!",
            "vitalSigns": {
                "bloodPressureEstimate": "Normal (~118/78)",
                "bloodPressureScore": 88,
                "bloodPressureNote": "Natural skin tone and calm presence",
                "heartRateZone": "Normal",
                "heartRateScore": 90,
                "heartRateNote": "Steady rhythmic micro-movements detected",
                "oxygenLevel": "Appears Normal",
                "oxygenScore": 95,
                "oxygenNote": "Healthy lip and conjunctiva color",
                "stressLevel": "Moderate",
                "stressScore": 65,
                "stressNote": "Minor tension in brow and jaw"
            },
            "eyeAnalysis": {
                "overallEyeScore": 78,
                "scleraCondition": "Clear",
                "scleraScore": 90,
                "scleraNote": "Well-rested appearance",
                "pupilSymmetry": "Symmetric",
                "pupilScore": 100,
                "pupilNote": "Excellent balance",
                "darkCircles": "Mild",
                "darkCirclesScore": 70,
                "darkCirclesNote": "Slight shadows suggesting 6-7 hours sleep",
                "eyePuffiness": "None",
                "puffinessScore": 95,
                "eyeSpots": "None Visible",
                "eyeSpotsScore": 100,
                "eyeMoisture": "Well Hydrated",
                "moistureScore": 92
            },
            "skinAnalysis": {
                "overallSkinScore": 85,
                "complexion": "Even",
                "complexionScore": 88,
                "hydrationLevel": "Well Hydrated",
                "hydrationScore": 90,
                "acneOrSpots": "Minimal",
                "spotsScore": 85,
                "wrinklesLines": "Minimal",
                "wrinklesScore": 92,
                "skinTone": "Healthy Glow",
                "skinToneScore": 95,
                "darkSpots": "None",
                "darkSpotsScore": 100
            },
            "facialAnalysis": {
                "overallFacialScore": 84,
                "symmetry": "High",
                "symmetryScore": 90,
                "facialTension": "Mild Tension",
                "tensionScore": 75,
                "lipColor": "Healthy Pink",
                "lipScore": 92,
                "jawlineDefinition": "Well Defined",
                "jawScore": 88,
                "nasalObservations": "Normal",
                "nasalScore": 95
            },
            "bodyLanguage": {
                "overallPostureScore": 80,
                "postureAlignment": "Good",
                "postureNote": "Slight forward head tilt observed",
                "shoulderTension": "Relaxed",
                "shoulderScore": 85,
                "neckPosture": "Slightly Forward",
                "neckScore": 75,
                "generalEnergyLevel": "High",
                "energyScore": 88
            },
            "mentalWellness": {
                "overallMoodScore": 85,
                "apparentMood": "Content",
                "moodNote": "Genuine facial expression",
                "fatigueLevel": "Slightly Tired",
                "fatigueScore": 78,
                "alertnessLevel": "Alert",
                "alertnessScore": 90
            },
            "recommendations": [
                { "priority": "High", "category": "Rest", "tip": "Target 8 hours of sleep tonight to resolve mild eye circles." },
                { "priority": "Medium", "category": "Hydration", "tip": "Current hydration is good, maintain 2.5L daily intake." },
                { "priority": "Medium", "category": "Mindfulness", "tip": "Try a 5-minute jaw relaxation exercise to reduce facial tension." },
                { "priority": "Low", "category": "Activity", "tip": "Continue your current activity level, energy signs are excellent." }
            ]
        };
        setResult(mockResult);
        setError(null);
        return mockResult;
    };

    const snap = () => {
        const v = videoRef.current, cv = canvasRef.current;
        cv.width = v.videoWidth; cv.height = v.videoHeight;
        const ctx = cv.getContext("2d");
        if (facingMode === "user") {
            ctx.translate(cv.width, 0);
            ctx.scale(-1, 1);
        }
        ctx.drawImage(v, 0, 0);
        const d = cv.toDataURL("image/jpeg", 0.93);
        setImage(d);
        setImageBase64(d.split(",")[1]);
        setResult(null);
        setError(null);
        stopCam();
        setMode("upload");
    };

    return {
        image, setImage, imageBase64, result, loading, loadingMsg, error, dragOver, setDragOver, mode, setMode, cameraActive, countdown, facingMode,
        loadMockData,
        fileRef, videoRef, canvasRef,
        processFile, startCam, stopCam, flipCam, capturePhoto, setResult, setError
    };
};
