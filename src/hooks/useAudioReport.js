import { useState, useCallback } from 'react';
import { buildFunNarration } from '../constants/badges';

export const useAudioReport = () => {
    const [speaking, setSpeaking] = useState(false);
    const [audioProgress, setAudioProgress] = useState(0);

    const stopAudio = useCallback(() => {
        window.speechSynthesis?.cancel();
        setSpeaking(false);
        setAudioProgress(0);
    }, []);

    const speakResult = useCallback((r) => {
        stopAudio();
        if (!window.speechSynthesis) return;

        const txt = buildFunNarration(r);
        const u = new SpeechSynthesisUtterance(txt);

        // Dynamic "Real" Voice Vibes
        u.rate = 0.9 + (Math.random() * 0.15); // Human-like speed variation
        u.pitch = 1.0 + (Math.random() * 0.2); // Pitch variation
        u.volume = 1;

        const voices = window.speechSynthesis.getVoices();
        const pref = voices.find(v => /Google US English|Google UK English Female|Samantha|Karen|Moira|Serena|Fiona/.test(v.name)) || voices.find(v => v.lang.startsWith("en"));
        if (pref) u.voice = pref;

        u.onboundary = e => setAudioProgress(Math.min(99, Math.round((e.charIndex / txt.length) * 100)));
        u.onstart = () => setSpeaking(true);
        u.onend = () => { setSpeaking(false); setAudioProgress(100); };
        u.onerror = () => { setSpeaking(false); setAudioProgress(0); };

        window.speechSynthesis.speak(u);
    }, [stopAudio]);

    const toggleAudio = useCallback((result) => {
        if (speaking) {
            stopAudio();
        } else if (result) {
            speakResult(result);
        }
    }, [speaking, stopAudio, speakResult]);

    return { speaking, audioProgress, speakResult, stopAudio, toggleAudio };
};
