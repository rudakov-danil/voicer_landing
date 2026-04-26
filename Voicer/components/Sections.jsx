/* ROI Calculator — single "with Voicer" scenario */
const ROICalculator = () => {
  const [revenue, setRevenue] = React.useState(5);
  const uplift = 0.15;
  const monthly = (revenue * 1_000_000) * uplift;
  const yearly = monthly * 12;
  const fmt = n => new Intl.NumberFormat("ru-RU").format(Math.round(n));

  return (
    <section id="calculator" className="section">
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "center" }}>
          <div>
            <span className="eyebrow">Эффект для бизнеса</span>
            <h2 style={{ fontSize: "clamp(36px, 5vw, 56px)", marginTop: 24, marginBottom: 18 }}>
              Сколько вы заработаете дополнительно
            </h2>
            <p style={{ fontSize: 17, color: "var(--muted)", marginBottom: 0 }}>
              Подвиньте слайдер — и увидите, сколько даст одна точка с Войсером. Расчёт основан на отраслевых исследованиях речевой аналитики (171 компания, 1 000 000+ звонков).
            </p>

            <div style={{
              marginTop: 36, padding: "20px 24px",
              border: "1px solid var(--border)", borderRadius: 12,
              display: "flex", justifyContent: "space-between", alignItems: "center",
              background: "var(--surface)"
            }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 500 }}>С Войсером</div>
                <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>Скрипты, аналитика разговоров, контроль апсейла</div>
              </div>
              <div className="mono" style={{ fontSize: 28, color: "var(--accent)", fontWeight: 500, letterSpacing: "-0.02em" }}>
                +{Math.round(uplift * 100)}%
              </div>
            </div>
          </div>

          <div className="card" style={{ padding: 36, boxShadow: "var(--shadow-md)" }}>
            <div className="mono" style={{ fontSize: 11, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.1em" }}>
              Выручка одной точки в месяц
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginTop: 6 }}>
              <span className="mono" style={{ fontSize: 44, fontWeight: 500, letterSpacing: "-0.03em" }}>
                {fmt(revenue * 1_000_000)}
              </span>
              <span style={{ color: "var(--muted)" }}>₽</span>
            </div>
            <input type="range" min="1" max="50" step="0.5" value={revenue}
              onChange={e => setRevenue(Number(e.target.value))}
              style={{ width: "100%", marginTop: 18, accentColor: "var(--accent)" }}
            />
            <div className="mono" style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "var(--muted)", marginTop: 4 }}>
              <span>1 млн ₽</span><span>50 млн ₽</span>
            </div>

            <hr className="divider" style={{ margin: "28px 0" }} />

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
              <div>
                <div className="mono" style={{ fontSize: 11, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.1em" }}>в месяц</div>
                <div className="mono" style={{ fontSize: 32, fontWeight: 500, color: "var(--accent)", marginTop: 6, letterSpacing: "-0.02em" }}>
                  +{fmt(monthly)} ₽
                </div>
              </div>
              <div>
                <div className="mono" style={{ fontSize: 11, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.1em" }}>в год</div>
                <div className="mono" style={{ fontSize: 32, fontWeight: 500, color: "var(--ink)", marginTop: 6, letterSpacing: "-0.02em" }}>
                  +{fmt(yearly)} ₽
                </div>
              </div>
            </div>

            <div style={{ marginTop: 24, padding: 14, background: "var(--bg-2)", borderRadius: 8, fontSize: 12, color: "var(--muted)", lineHeight: 1.5 }}>
              Расчёт при текущем соблюдении скриптов ≈ 40%. Реальный результат зависит от отрасли и стартовой точки.
            </div>
          </div>
        </div>

        <div style={{ marginTop: 72, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
          {[
            { v: "+9–23%", l: "рост выручки при комплексной программе", src: "171 компания, 800+ точек" },
            { v: "+21%", l: "рост с речевой аналитикой", src: "1 000 000+ звонков, исследование платформы" },
            { v: "×2,5", l: "конверсия со скриптом vs без", src: "отраслевые данные" },
            { v: "14×", l: "возврат инвестиций", src: "программа эффективности продаж" }
          ].map((s, i) => (
            <div key={i} style={{ padding: "20px 0", borderTop: "1px solid var(--border)" }}>
              <div className="mono" style={{ fontSize: 32, fontWeight: 500, color: "var(--ink)", letterSpacing: "-0.02em" }}>{s.v}</div>
              <div style={{ fontSize: 13, marginTop: 6, color: "var(--ink-2)" }}>{s.l}</div>
              <div className="mono" style={{ fontSize: 11, color: "var(--muted)", marginTop: 6 }}>{s.src}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

window.ROICalculator = ROICalculator;
/* Cases / Compare removed from main landing per request */
window.Cases = () => null;
window.Compare = () => null;
