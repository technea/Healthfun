// Fun badge system based on health score
export const getBadge = (score) => {
    if (score >= 95) return { title: "👑 Health Royalty", emoji: "🤴", color: "#facc15", gradient: "linear-gradient(135deg, #facc15, #f59e0b)" };
    if (score >= 90) return { title: "🌟 Legendary Glow", emoji: "😎", color: "#facc15", gradient: "linear-gradient(135deg, #facc15, #f59e0b)" };
    if (score >= 80) return { title: "⚡ Energy Guru", emoji: "🏃‍♂️", color: "#34d399", gradient: "linear-gradient(135deg, #34d399, #059669)" };
    if (score >= 70) return { title: "😊 Smiley Star", emoji: "✨", color: "#60a5fa", gradient: "linear-gradient(135deg, #60a5fa, #3b82f6)" };
    if (score >= 60) return { title: "💪 Vibe Builder", emoji: "🏋️", color: "#a78bfa", gradient: "linear-gradient(135deg, #a78bfa, #8b5cf6)" };
    if (score >= 50) return { title: "🌱 Rising Bloom", emoji: "🪴", color: "#4ade80", gradient: "linear-gradient(135deg, #4ade80, #22c55e)" };
    if (score >= 40) return { title: "🔥 Spark Seeker", emoji: "🕯️", color: "#fb923c", gradient: "linear-gradient(135deg, #fb923c, #f97316)" };
    if (score >= 30) return { title: "🧘 Chill Warrior", emoji: "💤", color: "#c084fc", gradient: "linear-gradient(135deg, #c084fc, #a855f7)" };
    return { title: "🌈 Fresh Start", emoji: "🐣", color: "#f472b6", gradient: "linear-gradient(135deg, #f472b6, #ec4899)" };
};

// Fun audio narration builder
export const buildFunNarration = (result) => {
    const badge = getBadge(result.overallScore);
    const greetings = [
        "Hey there!",
        "Aadaab! Kaise hain aap?",
        "Yo, superstar!",
        "Check this out!",
        "Oh wow, look at you!",
        "Ready for your vibe report?",
        "Health scanner is online and loving your energy!"
    ];
    const greeting = greetings[Math.floor(Math.random() * greetings.length)];

    const personalityLines = [
        `You just scored a solid ${result.overallScore} out of 100!`,
        `My smart sensors are giving you a ${result.overallScore} today.`,
        `Wow, your health vibe index is at ${result.overallScore} percent!`
    ];
    const scoreIntro = personalityLines[Math.floor(Math.random() * personalityLines.length)];

    const vibeMessages = {
        "👑 Health Royalty": "You're basically a health god right now. Keep leading the way!",
        "🌟 Legendary Glow": "Is it hot in here or is that just your legendary glow? You're killing it!",
        "⚡ Energy Guru": "Your energy could power a small city! What's your secret?",
        "😊 Smiley Star": "That smile is contagious! Your face mesh is showing pure positive vibes.",
        "💪 Vibe Builder": "Solid work! You're on the right track, just keep that momentum going.",
        "🌱 Rising Bloom": "I see that potential! You're blooming into a health champion.",
        "🔥 Spark Seeker": "The spark is there! A bit more sleep and you'll be on fire!",
        "🧘 Chill Warrior": "You're a bit too chill, almost sleepy! Rest up, warrior.",
        "🌈 Fresh Start": "New day, new vibes! Let's turn this into a legendary comeback story."
    };

    const specificNote = result.summary.split('.')[0]; // Take the first bit of technical summary
    const tips = result.recommendations?.slice(0, 1).map(r => r.tip).join(". ") || "Just keep being awesome!";

    // Mixing it all up to feel "real"
    return `${greeting} ${scoreIntro}. You've earned the ${badge.title} badge! ${badge.emoji}. ${vibeMessages[badge.title]} ${specificNote}. For a quick win: ${tips}. Stay vibey!`;
};

// Twitter share text builder
export const buildTwitterShareUrl = (score, badge) => {
    const text = `🏥 Just scanned my Health Vibe! 🎯\n\n📊 Score: ${score}/100\n🏆 Badge: ${badge.title} ${badge.emoji}\n\nGet your own AI Health Vibe Score! ✨\n\n#HealthVibes #AIHealth #WellnessCheck`;
    return `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
};
