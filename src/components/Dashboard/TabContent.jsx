import React from 'react';
import SectionCard from '../Visuals/SectionCard';
import MetricRow from '../Visuals/MetricRow';
import Recommendations from './Recommendations';
import { COLORS } from '../../constants/theme';

const TabContent = ({ activeTab, result }) => {
    if (!result) return null;
    const v = result.vitalSigns, e = result.eyeAnalysis, s = result.skinAnalysis, f = result.facialAnalysis, b = result.bodyLanguage, m = result.mentalWellness;

    switch (activeTab) {
        case "vitals":
            return (
                <div>
                    <SectionCard title="Blood Pressure" icon="🩺" score={v.bloodPressureScore} >
                        <MetricRow label="BP Estimate" value={v.bloodPressureEstimate} score={v.bloodPressureScore} note={v.bloodPressureNote} />
                        <MetricRow label="Heart Rate Zone" value={v.heartRateZone} score={v.heartRateScore} note={v.heartRateNote} />
                        <MetricRow label="Oxygen Level" value={v.oxygenLevel} score={v.oxygenScore} note={v.oxygenNote} />
                        <MetricRow label="Stress Level" value={v.stressLevel} score={v.stressScore} note={v.stressNote} color={v.stressScore >= 70 ? COLORS.good : v.stressScore >= 45 ? COLORS.fair : COLORS.bad} />
                    </SectionCard>
                    <div style={{ padding: "10px 14px", borderRadius: 10, background: "rgba(251,191,36,0.06)", border: "1px solid rgba(251,191,36,0.2)" }}>
                        <p style={{ margin: 0, fontSize: 11, color: "#92400e", lineHeight: 1.6 }}>⚠️ BP and oxygen estimates are based on visible facial color/vein cues only. Always use a certified medical device for accurate readings.</p>
                    </div>
                </div>
            );
        case "eyes":
            return (
                <div>
                    <SectionCard title="Sclera (White of Eye)" icon="👁️" score={e.scleraScore}>
                        <MetricRow label="Sclera Condition" value={e.scleraCondition} score={e.scleraScore} note={e.scleraNote} />
                    </SectionCard>
                    <SectionCard title="Pupil & Symmetry" icon="🔵" score={e.pupilScore}>
                        <MetricRow label="Pupil Symmetry" value={e.pupilSymmetry} score={e.pupilScore} note={e.pupilNote} />
                    </SectionCard>
                    <SectionCard title="Eye Spots & Marks" icon="🔍" score={e.eyeSpotsScore}>
                        <MetricRow label="Eye Spots" value={e.eyeSpots} score={e.eyeSpotsScore} note={e.eyeSpotsNote} />
                    </SectionCard>
                    <SectionCard title="Fatigue Indicators" icon="😴" score={Math.round((e.darkCirclesScore + e.puffinessScore) / 2)}>
                        <MetricRow label="Dark Circles" value={e.darkCircles} score={e.darkCirclesScore} note={e.darkCirclesNote} />
                        <MetricRow label="Eye Puffiness" value={e.eyePuffiness} score={e.puffinessScore} note={e.puffinessNote} />
                        <MetricRow label="Eye Moisture" value={e.eyeMoisture} score={e.moistureScore} />
                    </SectionCard>
                </div>
            );
        case "skin":
            return (
                <div>
                    <SectionCard title="Complexion & Tone" icon="🌟" score={Math.round((s.complexionScore + s.skinToneScore) / 2)}>
                        <MetricRow label="Complexion" value={s.complexion} score={s.complexionScore} />
                        <MetricRow label="Skin Tone" value={s.skinTone} score={s.skinToneScore} note={s.skinToneNote} />
                    </SectionCard>
                    <SectionCard title="Hydration & Health" icon="💧" score={s.hydrationScore}>
                        <MetricRow label="Hydration" value={s.hydrationLevel} score={s.hydrationScore} />
                    </SectionCard>
                    <SectionCard title="Blemishes & Marks" icon="🔬" score={Math.round((s.spotsScore + s.darkSpotsScore) / 2)}>
                        <MetricRow label="Acne/Spots" value={s.acneOrSpots} score={s.spotsScore} note={s.spotsNote} />
                        <MetricRow label="Dark Spots" value={s.darkSpots} score={s.darkSpotsScore} />
                    </SectionCard>
                    <SectionCard title="Aging Indicators" icon="⏳" score={s.wrinklesScore}>
                        <MetricRow label="Wrinkles / Lines" value={s.wrinklesLines} score={s.wrinklesScore} />
                    </SectionCard>
                </div>
            );
        case "face":
            return (
                <div>
                    <SectionCard title="Facial Symmetry" icon="⚖️" score={f.symmetryScore}>
                        <MetricRow label="Symmetry" value={f.symmetry} score={f.symmetryScore} />
                        <MetricRow label="Jaw Definition" value={f.jawlineDefinition} score={f.jawScore} />
                    </SectionCard>
                    <SectionCard title="Tension & Stress" icon="😤" score={f.tensionScore}>
                        <MetricRow label="Facial Tension" value={f.facialTension} score={f.tensionScore} note={f.tensionNote} />
                    </SectionCard>
                    <SectionCard title="Lip & Nasal Health" icon="👄" score={Math.round((f.lipScore + f.nasalScore) / 2)}>
                        <MetricRow label="Lip Color" value={f.lipColor} score={f.lipScore} note={f.lipNote} />
                        <MetricRow label="Nasal Appearance" value={f.nasalObservations} score={f.nasalScore} />
                    </SectionCard>
                </div>
            );
        case "posture":
            return (
                <div>
                    <SectionCard title="Spinal Alignment" icon="🦴" score={b.overallPostureScore}>
                        <MetricRow label="Posture Alignment" value={b.postureAlignment} score={b.overallPostureScore} note={b.postureNote} />
                    </SectionCard>
                    <SectionCard title="Neck & Shoulders" icon="💪" score={Math.round((b.shoulderScore + b.neckScore) / 2)}>
                        <MetricRow label="Shoulder Tension" value={b.shoulderTension} score={b.shoulderScore} />
                        <MetricRow label="Neck Posture" value={b.neckPosture} score={b.neckScore} />
                    </SectionCard>
                    <SectionCard title="Energy & Vitality" icon="⚡" score={b.energyScore}>
                        <MetricRow label="Energy Level" value={b.generalEnergyLevel} score={b.energyScore} note={b.energyNote} />
                    </SectionCard>
                </div>
            );
        case "mental":
            return (
                <div>
                    <SectionCard title="Mood Assessment" icon="😊" score={m.overallMoodScore}>
                        <MetricRow label="Apparent Mood" value={m.apparentMood} score={m.overallMoodScore} note={m.moodNote} color={COLORS.blue} />
                    </SectionCard>
                    <SectionCard title="Fatigue & Rest" icon="😴" score={m.fatigueScore}>
                        <MetricRow label="Fatigue Level" value={m.fatigueLevel} score={m.fatigueScore} note={m.fatigueNote} />
                    </SectionCard>
                    <SectionCard title="Alertness" icon="🧠" score={m.alertnessScore}>
                        <MetricRow label="Alertness" value={m.alertnessLevel} score={m.alertnessScore} color={COLORS.purple} />
                    </SectionCard>
                </div>
            );
        case "tips":
            return <Recommendations recommendations={result.recommendations} />;
        default:
            return null;
    }
};

export default TabContent;
