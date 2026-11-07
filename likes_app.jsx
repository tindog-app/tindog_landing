// likes_app.jsx — phone stage + Tweaks panel, with persistence

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "layout": "grid",
  "density": "comfy",
  "blur": true,
  "count": 10,
  "accent": "warm"
}/*EDITMODE-END*/;

const App = () => {
  const [tweaks, setTweaks] = React.useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("tindog:likes:tweaks") || "null");
      return { ...TWEAK_DEFAULTS, ...(saved || {}) };
    } catch { return TWEAK_DEFAULTS; }
  });
  const [tweaksOpen, setTweaksOpen] = React.useState(false);

  React.useEffect(() => {
    localStorage.setItem("tindog:likes:tweaks", JSON.stringify(tweaks));
  }, [tweaks]);

  // Edit-mode protocol. Same-origin only: the embed is framed by our own
  // landing page, and no other site should drive or observe it.
  React.useEffect(() => {
    const onMsg = (e) => {
      if (e.origin !== window.location.origin) return;
      const d = e.data || {};
      if (d.type === "__activate_edit_mode") setTweaksOpen(true);
      if (d.type === "__deactivate_edit_mode") setTweaksOpen(false);
    };
    window.addEventListener("message", onMsg);
    window.parent.postMessage({ type: "__edit_mode_available" }, window.location.origin);
    return () => window.removeEventListener("message", onMsg);
  }, []);

  const update = (k, v) => {
    setTweaks(prev => {
      const next = { ...prev, [k]: v };
      window.parent.postMessage({ type: "__edit_mode_set_keys", edits: { [k]: v } }, window.location.origin);
      return next;
    });
  };

  // Apply accent intensity via CSS var override
  const accentStyle = tweaks.accent === "bold"
    ? { "--accent-filter": "saturate(1.15)" }
    : tweaks.accent === "soft"
    ? { "--accent-filter": "saturate(.85)" }
    : { "--accent-filter": "saturate(1)" };

  return (
    <div className="stage" style={accentStyle}>
      <div style={{
        display: "flex", gap: 24, alignItems: "flex-start",
        flexWrap: "wrap", justifyContent: "center"
      }}>
        <div className="phone">
          <LikesScreen tweaks={tweaks} />
        </div>
      </div>

      {tweaksOpen && (
        <div className="tweaks-panel">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
            <div className="tweaks-title" style={{ margin: 0 }}>Tweaks</div>
            <button
              onClick={() => setTweaksOpen(false)}
              style={{ border: "none", background: "transparent", cursor: "pointer", color: "#63646E", padding: 2 }}
              aria-label="Close"
            >
              <span className="material-symbols-rounded" style={{ fontSize: 18 }}>close</span>
            </button>
          </div>

          <div className="tweak-row">
            <div className="tweak-label">Layout</div>
            <div className="tweak-options">
              {[
                { id: "grid",    label: "Grid" },
                { id: "hero",    label: "Hero" },
                { id: "stories", label: "Stories" },
              ].map(o => (
                <button
                  key={o.id}
                  className={`tweak-option ${tweaks.layout === o.id ? "active" : ""}`}
                  onClick={() => update("layout", o.id)}
                >{o.label}</button>
              ))}
            </div>
          </div>

          <div className="tweak-row">
            <div className="tweak-label">Density</div>
            <div className="tweak-options">
              {[
                { id: "compact", label: "Compact" },
                { id: "comfy",   label: "Comfy" },
              ].map(o => (
                <button
                  key={o.id}
                  className={`tweak-option ${tweaks.density === o.id ? "active" : ""}`}
                  onClick={() => update("density", o.id)}
                >{o.label}</button>
              ))}
            </div>
          </div>

          <div className="tweak-row">
            <div className="tweak-label">Accent</div>
            <div className="tweak-options">
              {[
                { id: "soft", label: "Soft" },
                { id: "warm", label: "Warm" },
                { id: "bold", label: "Bold" },
              ].map(o => (
                <button
                  key={o.id}
                  className={`tweak-option ${tweaks.accent === o.id ? "active" : ""}`}
                  onClick={() => update("accent", o.id)}
                >{o.label}</button>
              ))}
            </div>
          </div>

          <div className="tweak-row">
            <div className="tweak-switch">
              <div className="tweak-label" style={{ margin: 0 }}>Premium blur</div>
              <div
                className={`switch ${tweaks.blur ? "on" : ""}`}
                onClick={() => update("blur", !tweaks.blur)}
              />
            </div>
          </div>

          <div className="tweak-row">
            <div className="tweak-label">Likes count</div>
            <div className="tweak-slider-wrap">
              <input
                type="range" min={1} max={10} step={1}
                value={tweaks.count}
                onChange={(e) => update("count", parseInt(e.target.value, 10))}
              />
              <span className="val">{tweaks.count}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
