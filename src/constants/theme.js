export const COLORS = {
    good: {
        bg: "rgba(52,211,153,0.12)",
        border: "rgba(52,211,153,0.3)",
        text: "#34d399",
        bar: "#34d399"
    },
    fair: {
        bg: "rgba(251,191,36,0.12)",
        border: "rgba(251,191,36,0.3)",
        text: "#fbbf24",
        bar: "#fbbf24"
    },
    bad: {
        bg: "rgba(248,113,113,0.12)",
        border: "rgba(248,113,113,0.3)",
        text: "#f87171",
        bar: "#f87171"
    },
    blue: {
        bg: "rgba(96,165,250,0.12)",
        border: "rgba(96,165,250,0.3)",
        text: "#60a5fa",
        bar: "#60a5fa"
    },
    purple: {
        bg: "rgba(167,139,250,0.12)",
        border: "rgba(167,139,250,0.3)",
        text: "#a78bfa",
        bar: "#a78bfa"
    },
};

export const getScoreColor = (score) => {
    if (score >= 70) return COLORS.good;
    if (score >= 45) return COLORS.fair;
    return COLORS.bad;
};

export const PRIORITY_COLORS = {
    High: "#f87171",
    Medium: "#fbbf24",
    Low: "#34d399"
};
