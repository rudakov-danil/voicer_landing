/* Voicer Logo — wordmark + minimal mark (animated dot/wave) */
const VoicerLogo = ({ size = 22, color = "currentColor", showMark = true, accent = "var(--accent)" }) => {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: size * 0.4,
      fontFamily: "var(--font-display)",
      fontSize: size, fontWeight: 500, letterSpacing: "-0.04em",
      color, lineHeight: 1
    }}>
      {showMark && (
        <span style={{
          display: "inline-flex", alignItems: "center", gap: 2,
          height: size, paddingRight: size * 0.1
        }}>
          <span style={{ width: 2, height: size * 0.32, background: color, borderRadius: 2, opacity: 0.5 }} />
          <span style={{ width: 2, height: size * 0.6, background: color, borderRadius: 2, opacity: 0.75 }} />
          <span style={{ width: 2, height: size * 0.95, background: accent, borderRadius: 2 }} />
          <span style={{ width: 2, height: size * 0.5, background: color, borderRadius: 2, opacity: 0.65 }} />
          <span style={{ width: 2, height: size * 0.25, background: color, borderRadius: 2, opacity: 0.4 }} />
        </span>
      )}
      <span>Войсер</span>
    </span>
  );
};

window.VoicerLogo = VoicerLogo;
