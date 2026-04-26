/* Features grid — each tile shows a live mini-visualization */
const Features = () => {
  const items = [
    {
      title: "Контроль скриптов",
      desc: "Скоринг каждого разговора по чек-листу: приветствие, потребности, презентация, закрытие.",
      viz: "checklist"
    },
    {
      title: "Анализ конверсии",
      desc: "Покупка, отказ, отложил — связь исхода с поведением продавца.",
      viz: "funnel"
    },
    {
      title: "Контроль апсейла",
      desc: "Отслеживание гарантий, аксессуаров, страховок. Алерты при пропусках.",
      viz: "upsell"
    },
    {
      title: "Анализ возражений",
      desc: "NLP-классификация: цена, качество, конкуренты, сроки.",
      viz: "objection"
    },
    {
      title: "Обучение и адаптация",
      desc: "Библиотека лучших разговоров, трекинг новичков, персональные рекомендации.",
      viz: "growth"
    },
    {
      title: "Рыночная разведка",
      desc: "Упоминания конкурентов, неудовлетворённый спрос, тренды из тысяч разговоров.",
      viz: "scope"
    }
  ];
  return (
    <section className="section">
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, marginBottom: 56, alignItems: "end" }}>
          <div>
            <span className="eyebrow">Возможности</span>
            <h2 style={{ fontSize: "clamp(36px, 5vw, 56px)", marginTop: 24 }}>
              Шесть направлений<br/>в одной платформе
            </h2>
          </div>
          <p style={{ fontSize: 16, color: "var(--muted)", maxWidth: 480, margin: 0 }}>
            Войсер закрывает полный цикл — от записи до решений. Не нужно собирать стек из пяти инструментов.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
          {items.map((it, i) => (
            <FeatureCard key={i} it={it} idx={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

const FeatureCard = ({ it, idx }) => {
  const ref = React.useRef(null);
  const [hover, setHover] = React.useState(false);
  const [visible, setVisible] = React.useState(false);
  React.useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.disconnect(); }
    }, { threshold: 0.15 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        position: "relative", overflow: "hidden",
        background: "var(--surface)",
        border: `1px solid ${hover ? "var(--accent)" : "var(--border)"}`,
        borderRadius: "var(--r-lg)",
        transition: "all 0.3s cubic-bezier(.2,.8,.2,1)",
        transform: visible ? `translateY(${hover ? -4 : 0}px)` : "translateY(20px)",
        opacity: visible ? 1 : 0,
        transitionDelay: `${idx * 50}ms`,
        boxShadow: hover ? "var(--shadow-md)" : "none",
        display: "flex", flexDirection: "column"
      }}
    >
      <div style={{
        height: 160,
        borderBottom: "1px solid var(--border)",
        background: "var(--bg-2)",
        position: "relative", overflow: "hidden"
      }}>
        <FeatureViz kind={it.viz} hover={hover} visible={visible} />
      </div>
      <div style={{ padding: "22px 24px 26px" }}>
        <h3 style={{ fontSize: 18, marginBottom: 8 }}>{it.title}</h3>
        <p style={{ fontSize: 13, color: "var(--muted)", margin: 0, lineHeight: 1.55 }}>{it.desc}</p>
      </div>
    </div>
  );
};

/* Mini-viz dispatcher — each is a self-running animated SVG/DOM scene */
const FeatureViz = ({ kind, hover, visible }) => {
  if (kind === "checklist") return <ChecklistViz hover={hover} visible={visible} />;
  if (kind === "funnel")    return <FunnelViz hover={hover} visible={visible} />;
  if (kind === "upsell")    return <UpsellViz hover={hover} visible={visible} />;
  if (kind === "objection") return <ObjectionViz hover={hover} visible={visible} />;
  if (kind === "growth")    return <GrowthViz hover={hover} visible={visible} />;
  if (kind === "scope")     return <ScopeViz hover={hover} visible={visible} />;
  return null;
};

/* 1. Checklist — items tick on one by one */
const ChecklistViz = ({ visible }) => {
  const [n, setN] = React.useState(0);
  React.useEffect(() => {
    if (!visible) return;
    const id = setInterval(() => setN(x => (x + 1) % 5), 700);
    return () => clearInterval(id);
  }, [visible]);
  const items = ["Приветствие", "Потребности", "Презентация", "Возражения", "Закрытие"];
  return (
    <div style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: 7, height: "100%", justifyContent: "center" }}>
      {items.map((label, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 12, opacity: i <= n ? 1 : 0.35, transition: "opacity 0.3s" }}>
          <span style={{
            width: 14, height: 14, borderRadius: 4, flexShrink: 0,
            background: i <= n ? "var(--accent)" : "transparent",
            border: i <= n ? "none" : "1.5px solid var(--border)",
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            transition: "all 0.3s"
          }}>
            {i <= n && <svg width="8" height="8" viewBox="0 0 8 8" fill="none"><path d="M1.5 4l1.8 1.8L6.5 2.5" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>}
          </span>
          <span style={{ color: "var(--ink-2)" }}>{label}</span>
        </div>
      ))}
    </div>
  );
};

/* 2. Funnel — three horizontal bars shrinking, with live counters */
const FunnelViz = ({ visible }) => {
  const [t, setT] = React.useState(0);
  React.useEffect(() => {
    if (!visible) return;
    const id = setInterval(() => setT(x => x + 1), 1500);
    return () => clearInterval(id);
  }, [visible]);
  const base = [1284, 612, 437];
  const jitter = (i) => Math.round(base[i] * (1 + (Math.sin(t + i) * 0.04)));
  const stages = [
    { label: "Зашли", w: 100, c: "var(--ink)" },
    { label: "Контакт", w: 70, c: "var(--accent)" },
    { label: "Покупка", w: 40, c: "var(--accent)" }
  ];
  return (
    <div style={{ padding: "22px 24px", display: "flex", flexDirection: "column", gap: 10, height: "100%", justifyContent: "center" }}>
      {stages.map((s, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span className="mono" style={{ fontSize: 10, color: "var(--muted)", width: 56, textTransform: "uppercase", letterSpacing: "0.06em" }}>{s.label}</span>
          <div style={{ flex: 1, height: 16, background: "rgba(0,0,0,0.04)", borderRadius: 3, overflow: "hidden" }}>
            <div style={{
              width: `${s.w}%`, height: "100%",
              background: i === 0 ? "var(--ink-2)" : "var(--accent)",
              opacity: i === 0 ? 0.6 : (i === 1 ? 0.85 : 1),
              transition: "width 0.6s cubic-bezier(.2,.8,.2,1)"
            }} />
          </div>
          <span className="mono" style={{ fontSize: 11, color: "var(--ink-2)", width: 40, textAlign: "right" }}>
            {jitter(i)}
          </span>
        </div>
      ))}
    </div>
  );
};

/* 3. Upsell — animated "+" badges popping above a base item */
const UpsellViz = ({ visible }) => {
  const [t, setT] = React.useState(0);
  React.useEffect(() => {
    if (!visible) return;
    const id = setInterval(() => setT(x => x + 1), 1100);
    return () => clearInterval(id);
  }, [visible]);
  const items = ["Гарантия 2 года", "Чехол", "Страховка"];
  const active = t % (items.length + 1);
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12, padding: "20px 24px" }}>
      <div style={{ display: "flex", gap: 6, height: 24, alignItems: "center" }}>
        {items.map((it, i) => (
          <span key={i} style={{
            fontSize: 11, padding: "4px 10px", borderRadius: 999,
            background: i < active ? "var(--accent-soft)" : "var(--bg)",
            color: i < active ? "var(--accent-ink)" : "var(--muted)",
            border: "1px solid var(--border)",
            opacity: i < active ? 1 : 0.5,
            transform: i === active - 1 ? "translateY(-2px) scale(1.04)" : "none",
            transition: "all 0.3s cubic-bezier(.2,.8,.2,1)",
            fontWeight: 500
          }}>+ {it}</span>
        ))}
      </div>
      <div style={{
        padding: "10px 16px",
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: 8, fontSize: 12,
        display: "flex", alignItems: "center", gap: 10
      }}>
        <span style={{ width: 24, height: 24, borderRadius: 4, background: "var(--bg-2)" }} />
        <span style={{ fontWeight: 500 }}>iPhone 15 Pro</span>
        <span className="mono" style={{ color: "var(--muted)", fontSize: 11 }}>119 990 ₽</span>
      </div>
      <div className="mono" style={{ fontSize: 10, color: "var(--accent)", letterSpacing: "0.08em", textTransform: "uppercase" }}>
        +{active * 8}% к чеку
      </div>
    </div>
  );
};

/* 4. Objection — pie-style donut with rotating highlight */
const ObjectionViz = ({ visible }) => {
  const [t, setT] = React.useState(0);
  React.useEffect(() => {
    if (!visible) return;
    const id = setInterval(() => setT(x => x + 1), 1400);
    return () => clearInterval(id);
  }, [visible]);
  const segs = [
    { name: "Цена", pct: 42, c: "var(--accent)" },
    { name: "Качество", pct: 23, c: "#9CA3AF" },
    { name: "Сроки", pct: 18, c: "#9CA3AF" },
    { name: "Конкуренты", pct: 17, c: "#9CA3AF" }
  ];
  const active = t % segs.length;
  // donut path generation
  let acc = 0;
  const r = 36, cx = 50, cy = 50;
  const arcs = segs.map(s => {
    const start = acc, end = acc + (s.pct / 100) * 360;
    acc = end;
    return { ...s, start, end };
  });
  const polar = (deg, rad) => {
    const a = (deg - 90) * Math.PI / 180;
    return [cx + rad * Math.cos(a), cy + rad * Math.sin(a)];
  };
  const arcPath = (start, end, rad) => {
    const [x1, y1] = polar(start, rad);
    const [x2, y2] = polar(end, rad);
    const large = end - start > 180 ? 1 : 0;
    return `M ${x1} ${y1} A ${rad} ${rad} 0 ${large} 1 ${x2} ${y2}`;
  };
  return (
    <div style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 18, padding: "0 24px" }}>
      <svg width="100" height="100" viewBox="0 0 100 100">
        {arcs.map((a, i) => (
          <path key={i} d={arcPath(a.start, a.end, r)}
            stroke={i === active ? "var(--accent)" : (i === 0 ? "var(--accent)" : "#D1D5DB")}
            strokeWidth={i === active ? 14 : 10}
            fill="none" strokeLinecap="butt"
            style={{ transition: "stroke-width 0.4s, stroke 0.4s" }}
          />
        ))}
        <text x="50" y="48" textAnchor="middle" fontSize="14" fontWeight="600" fill="var(--ink)" fontFamily="var(--font-mono)">
          {arcs[active].pct}%
        </text>
        <text x="50" y="62" textAnchor="middle" fontSize="8" fill="var(--muted)" fontFamily="var(--font-mono)" style={{ textTransform: "uppercase", letterSpacing: "0.1em" }}>
          {arcs[active].name}
        </text>
      </svg>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {segs.map((s, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, opacity: i === active ? 1 : 0.55, transition: "opacity 0.3s" }}>
            <span style={{ width: 8, height: 8, borderRadius: 2, background: i === active ? "var(--accent)" : "#9CA3AF" }} />
            <span style={{ color: "var(--ink-2)" }}>{s.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

/* 5. Growth — sparkline that draws + animated dot */
const GrowthViz = ({ visible }) => {
  const [progress, setProgress] = React.useState(0);
  React.useEffect(() => {
    if (!visible) return;
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / 1800);
      setProgress(p);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible]);
  const points = [10, 28, 22, 40, 38, 52, 58, 70, 68, 82];
  const w = 240, h = 80, pad = 12;
  const xs = points.map((_, i) => pad + (i * (w - pad * 2) / (points.length - 1)));
  const ys = points.map(v => h - pad - (v / 90) * (h - pad * 2));
  const visIdx = Math.floor(progress * (points.length - 1));
  const path = xs.map((x, i) => `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${ys[i].toFixed(1)}`).slice(0, visIdx + 1).join(" ");
  return (
    <div style={{ padding: "20px 24px", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center" }}>
      <div className="mono" style={{ fontSize: 10, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>
        Скоринг новичка · 30 дней
      </div>
      <svg width="100%" height="80" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
        <defs>
          <linearGradient id="grad-growth" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.25"/>
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0"/>
          </linearGradient>
        </defs>
        {visIdx > 0 && (
          <path d={`${path} L ${xs[visIdx].toFixed(1)} ${h - pad} L ${xs[0].toFixed(1)} ${h - pad} Z`} fill="url(#grad-growth)" />
        )}
        <path d={path} stroke="var(--accent)" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {visIdx > 0 && (
          <circle cx={xs[visIdx]} cy={ys[visIdx]} r="4" fill="var(--accent)">
            <animate attributeName="r" values="4;6;4" dur="1.4s" repeatCount="indefinite"/>
          </circle>
        )}
      </svg>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "var(--muted)", fontFamily: "var(--font-mono)", marginTop: 4 }}>
        <span>день 1 · 38%</span>
        <span style={{ color: "var(--accent)" }}>день 30 · 82%</span>
      </div>
    </div>
  );
};

/* 6. Scope — radar with rotating sweep */
const ScopeViz = ({ visible }) => {
  const [angle, setAngle] = React.useState(0);
  React.useEffect(() => {
    if (!visible) return;
    let raf;
    const tick = () => {
      setAngle(a => (a + 1.2) % 360);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible]);
  const blips = [
    { a: 30, r: 28, label: "М.Видео" },
    { a: 110, r: 36, label: "Эльдорадо" },
    { a: 200, r: 22, label: "DNS" },
    { a: 285, r: 32, label: "Ситилинк" }
  ];
  return (
    <div style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
      <svg width="120" height="120" viewBox="0 0 120 120">
        {[15, 28, 42].map(r => (
          <circle key={r} cx="60" cy="60" r={r} fill="none" stroke="var(--border)" strokeWidth="1"/>
        ))}
        <line x1="60" y1="18" x2="60" y2="102" stroke="var(--border)" strokeWidth="1"/>
        <line x1="18" y1="60" x2="102" y2="60" stroke="var(--border)" strokeWidth="1"/>
        {/* sweep */}
        <g transform={`rotate(${angle} 60 60)`}>
          <defs>
            <linearGradient id="sweep" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity="0"/>
              <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.5"/>
            </linearGradient>
          </defs>
          <path d={`M 60 60 L 102 60 A 42 42 0 0 0 ${60 + 42 * Math.cos(-Math.PI/3)} ${60 + 42 * Math.sin(-Math.PI/3)} Z`} fill="url(#sweep)" />
        </g>
        {blips.map((b, i) => {
          const rad = (b.a * Math.PI) / 180;
          const x = 60 + b.r * Math.cos(rad);
          const y = 60 + b.r * Math.sin(rad);
          const sweepDist = ((angle - b.a + 360) % 360);
          const recent = sweepDist < 60;
          return (
            <circle key={i} cx={x} cy={y} r="3"
              fill={recent ? "var(--accent)" : "var(--ink-2)"}
              opacity={recent ? 1 : 0.35}
              style={{ transition: "all 0.5s" }}
            />
          );
        })}
        <circle cx="60" cy="60" r="2" fill="var(--accent)"/>
      </svg>
    </div>
  );
};

window.Features = Features;
