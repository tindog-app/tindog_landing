// likes_screen.jsx — The redesigned Likes screen with 3 layout variants
const { useState, useMemo } = React;

// ————————————————————————————————————————————————————————————
// Status bar (iPhone-like)
// ————————————————————————————————————————————————————————————
const StatusBar = () => (
  <div className="statusbar">
    <span>9:41</span>
    <span className="right">
      <svg viewBox="0 0 18 12" fill="none"><path d="M1 6a8 8 0 0116 0" stroke="#281158" strokeWidth="1.4" strokeLinecap="round" opacity=".4"/><path d="M3.5 7.5a5 5 0 0111 0" stroke="#281158" strokeWidth="1.4" strokeLinecap="round" opacity=".7"/><path d="M6 9a2.5 2.5 0 016 0" stroke="#281158" strokeWidth="1.4" strokeLinecap="round"/></svg>
      <svg viewBox="0 0 24 12" fill="none"><rect x="1" y="2" width="20" height="8" rx="2" stroke="#281158" strokeWidth="1.2" opacity=".5"/><rect x="3" y="4" width="14" height="4" rx="1" fill="#281158"/><rect x="22" y="4.5" width="1.2" height="3" rx=".6" fill="#281158" opacity=".5"/></svg>
    </span>
  </div>
);

// ————————————————————————————————————————————————————————————
// Header
// ————————————————————————————————————————————————————————————
const LikesHeader = ({ total, fresh, sort, setSort, hasPremium, setHasPremium }) => (
  <div className="likes-hero">
    <div className="likes-title-row" style={{ justifyContent: "center", textAlign: "center" }}>
      <div>
        <div className="likes-title">
          <em>{total}</em> Likes
        </div>
        <div className="likes-sub">
          {fresh > 0
            ? <>✨ {fresh} new {fresh === 1 ? "person is" : "people are"} interested in you & your pup</>
            : <>New connections are just a moment away</>}
        </div>
      </div>
    </div>

    <div className="sort-tabs" style={{ margin: "14px auto 0" }}>
      {[
        { id: "recent", label: "Recent", count: total },
        { id: "nearby", label: "Nearby" },
      ].map(t => (
        <button
          key={t.id}
          className={`sort-tab ${sort === t.id ? "active" : ""}`}
          onClick={() => setSort(t.id)}
          type="button"
          aria-pressed={sort === t.id}
        >
          {t.label}
          {t.count !== undefined && <span className="count">{t.count}</span>}
        </button>
      ))}
    </div>
  </div>
);

// ————————————————————————————————————————————————————————————
// Small card (grid)
// ————————————————————————————————————————————————————————————
const LikeCard = ({ like, locked, density = "comfy" }) => {
  const imgH = density === "compact" ? 150 : 180;
  return (
    <div className="like-card" style={{ height: "fit-content" }} aria-label={`${locked ? "Locked like" : `${like.name}, ${like.age}, ${like.distance}`}`}>
      {like.isNew && !locked && (
        <div className="new-badge">
          <span className="dot" /> NEW
        </div>
      )}
      {like.superLike && !locked && !like.isNew && (
        <div className="new-badge" style={{ background: "linear-gradient(95deg,#E91E63,#6C4BA7)" }}>
          <span className="material-symbols-rounded" style={{fontSize:10, fontVariationSettings:'"FILL" 1'}}>star</span> SUPER
        </div>
      )}
      {!locked && !like.isNew && !like.superLike && (
        <div className="time-pill">{like.time}</div>
      )}

      <div style={{ position: "relative" }}>
        <img className="pair-img" src={like.pairPhoto} style={{ height: imgH }} alt={locked ? "" : `${like.name} with ${like.dogName}`} />
        {locked && (
          <div className="blur-overlay">
            <div className="lock-mark">
              <span className="material-symbols-rounded">lock</span>
            </div>
          </div>
        )}
        {!locked && (
          <div className="dog-avatar">
            <img src={like.dogPhoto} alt={`${like.dogName}, ${like.dogBreed}`} />
          </div>
        )}
      </div>

      {!locked ? (
        <div className="like-card-info">
          <div className="like-card-name">
            {like.name} <span className="age">, {like.age}</span>
          </div>
          <div className="like-card-meta">
            <span className="material-symbols-rounded" style={{fontVariationSettings:'"FILL" 1'}}>location_on</span>
            {like.distance}
          </div>
          <div className="breed-chip">
            <span className="material-symbols-rounded">pets</span>
            {like.dogName} · {like.dogBreed}
          </div>
        </div>
      ) : (
        <div className="like-card-info" style={{ filter: "blur(6px)", pointerEvents: "none" }}>
          <div className="like-card-name">█████ <span className="age">, 00</span></div>
          <div className="like-card-meta">██ km</div>
          <div className="breed-chip">████ · ██████</div>
        </div>
      )}
    </div>
  );
};

// ————————————————————————————————————————————————————————————
// Premium upsell banner
// ————————————————————————————————————————————————————————————
const PremiumBanner = ({ hiddenCount, onUpgrade }) => (
  <button className="premium-banner" onClick={onUpgrade} type="button">
    <div style={{ width: 38, height: 38, borderRadius: "50%", background: "rgba(255,255,255,.2)", display: "grid", placeItems: "center", flexShrink: 0, border: "1px solid rgba(255,255,255,.3)" }}>
      <span className="material-symbols-rounded" style={{fontSize: 20, fontVariationSettings:'"FILL" 1'}}>workspace_premium</span>
    </div>
    <div style={{ flex: 1, minWidth: 0, position: "relative", zIndex: 1 }}>
      <div className="pb-title">
        {hiddenCount} pups like you 🐾
      </div>
      <div className="pb-sub">Unlock TinDog Gold to see them all</div>
    </div>
    <span className="pb-cta">Unlock</span>
  </button>
);

// ————————————————————————————————————————————————————————————
// Hero feed card (variant B)
// ————————————————————————————————————————————————————————————
const HeroLike = ({ like, onPass, onLike }) => (
  <div className="hero-like-card">
    <img className="hero-img" src={like.pairPhoto} alt={`${like.name} with ${like.dogName}`} />
    <div className="hero-grad" />

    <div className="hero-pair-badge">
      <span className="mini-av">
        <img src={like.dogPhoto} alt={`${like.dogName}, ${like.dogBreed}`} />
      </span>
      {like.dogName} · {like.dogBreed}
    </div>

    <div className="hero-actions">
      <button className="hero-action" onClick={onPass} aria-label={`Pass on ${like.name}`} type="button">
        <span className="material-symbols-rounded">close</span>
      </button>
      <button className="hero-action like" onClick={onLike} aria-label={`Like ${like.name} back`} type="button">
        <span className="material-symbols-rounded">favorite</span>
      </button>
    </div>

    <div className="hero-info">
      <div className="hero-name">
        {like.name}
        <span style={{fontWeight: 500, opacity: .8}}>, {like.age}</span>
        {like.isNew && (
          <span style={{
            fontSize: 10, fontWeight: 800, letterSpacing: ".06em",
            background: "rgba(255,255,255,.25)",
            border: "1px solid rgba(255,255,255,.35)",
            backdropFilter: "blur(6px)",
            padding: "3px 7px", borderRadius: 999, textTransform: "uppercase"
          }}>
            new
          </span>
        )}
      </div>
      <div className="hero-meta">
        <span style={{display:"inline-flex", alignItems:"center", gap:3}}>
          <span className="material-symbols-rounded" style={{fontSize:14, fontVariationSettings:'"FILL" 1'}}>location_on</span>
          {like.distance}
        </span>
        <span style={{opacity:.6}}>·</span>
        <span>{like.time}</span>
      </div>
    </div>
  </div>
);

// ————————————————————————————————————————————————————————————
// Story row (variant C)
// ————————————————————————————————————————————————————————————
const StoriesRow = ({ likes }) => (
  <div className="stories-row">
    <div className="story-item add">
      <div className="story-avatar-wrap">
        <div className="story-avatar">
          <span className="material-symbols-rounded" aria-hidden="true">add</span>
        </div>
      </div>
      <div className="story-name" style={{ color: "#63646E" }}>See all</div>
    </div>
    {likes.slice(0, 8).map((l, i) => (
      <div className="story-item" key={l.id}>
        <div className={`story-avatar-wrap ${i >= 3 ? "viewed" : ""}`}>
          <div className="story-avatar">
            <img src={l.pairPhoto} alt={l.name} />
          </div>
          <div className="story-pup"><img src={l.dogPhoto} alt={l.dogName} /></div>
        </div>
        <div className="story-name">{l.name}</div>
      </div>
    ))}
  </div>
);

// ————————————————————————————————————————————————————————————
// Tab bar
// ————————————————————————————————————————————————————————————
const TabBar = ({ active = "likes" }) => {
  const tabs = [
    { id: "home",   icon: "home" },
    { id: "chat",   icon: "chat_bubble" },
    { id: "likes",  icon: "favorite", badge: 3 },
    { id: "shop",   icon: "storefront" },
    { id: "profile",icon: "person" },
  ];
  return (
    <div className="tabbar">
      {tabs.map(t => (
        <button key={t.id} className={`tab ${active === t.id ? "active" : ""}`} type="button" aria-label={`${t.id}${t.badge ? `, ${t.badge} new` : ""}`} aria-current={active === t.id ? "page" : undefined}>
          <span style={{ position: "relative", display: "inline-flex" }}>
            <span className="material-symbols-rounded">{t.icon}</span>
            {t.badge && (
              <span style={{
                position:"absolute", top: -2, right: -8,
                background: "#E91E63", color: "#fff", fontSize: 9,
                fontWeight: 800, minWidth: 16, height: 16, borderRadius: 999,
                display: "grid", placeItems: "center", padding: "0 4px",
                border: "2px solid #fff",
              }}>
                {t.badge}
              </span>
            )}
          </span>
        </button>
      ))}
    </div>
  );
};

// ————————————————————————————————————————————————————————————
// Main Likes screen
// ————————————————————————————————————————————————————————————
const LikesScreen = ({ tweaks }) => {
  const [sort, setSort] = useState("recent");
  const [hasPremium, setHasPremium] = useState(tweaks.premium === "off");

  // Filter/slice based on tweak
  const visible = useMemo(() => {
    let arr = [...window.LIKES];
    if (sort === "nearby") arr.sort((a,b)=>parseFloat(a.distance)-parseFloat(b.distance));
    else if (sort === "super") arr = arr.filter(l => l.superLike).concat(arr.filter(l=>!l.superLike));
    else arr.sort((a,b)=>a.timeMs-b.timeMs);
    return arr.slice(0, tweaks.count);
  }, [sort, tweaks.count]);

  const fresh = visible.filter(l => l.isNew).length;

  // For premium blur: first 1-2 clear, rest blurred (when premium off & blur on)
  const revealed = hasPremium ? visible.length : Math.min(2, visible.length);

  // Choose layout
  const renderBody = () => {
    if (tweaks.layout === "hero") {
      // Feed: hero + grid
      const [hero, ...rest] = visible;
      return (
        <>
          {hero && <HeroLike like={hero} onPass={()=>{}} onLike={()=>{}} />}
          <div style={{ padding: "0 16px 16px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {rest.map((l, i) => {
              const globalIdx = i + 1;
              const locked = !hasPremium && tweaks.blur && globalIdx >= revealed;
              return <LikeCard key={l.id} like={l} locked={locked} density={tweaks.density} />;
            })}
          </div>
        </>
      );
    }

    if (tweaks.layout === "stories") {
      return (
        <>
          <div style={{
            fontSize: 12, fontWeight: 800, color: "#63646E",
            letterSpacing: ".08em", textTransform: "uppercase",
            padding: "12px 16px 0"
          }}>
            New today
          </div>
          <StoriesRow likes={visible.filter(l => l.isNew)} />
          <div style={{ height: 1, background: "rgba(40,17,88,.06)", margin: "8px 16px" }} />
          <div style={{
            fontSize: 12, fontWeight: 800, color: "#63646E",
            letterSpacing: ".08em", textTransform: "uppercase",
            padding: "6px 16px 10px"
          }}>
            All likes
          </div>
          <div style={{ padding: "0 16px 16px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {visible.map((l, i) => {
              const locked = !hasPremium && tweaks.blur && i >= revealed;
              return <LikeCard key={l.id} like={l} locked={locked} density={tweaks.density} />;
            })}
          </div>
        </>
      );
    }

    // Default: signature 2-col grid
    return (
      <div style={{ padding: "12px 16px 16px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {visible.map((l, i) => {
          const locked = !hasPremium && tweaks.blur && i >= revealed;
          // Insert premium banner after first 2 cards when blur active
          const card = <LikeCard key={l.id} like={l} locked={locked} density={tweaks.density} />;
          return card;
        })}
      </div>
    );
  };

  const hiddenCount = !hasPremium && tweaks.blur ? Math.max(0, visible.length - revealed) : 0;

  return (
    <div className="screen app-bg" data-screen-label="01 Likes">
      <StatusBar />
      <div style={{ display: "flex", flexDirection: "column", height: "100%", paddingTop: 48 }}>
        <div className="likes-scroll" style={{ flex: 1, overflowY: "auto" }}>
          <LikesHeader
            total={visible.length}
            fresh={fresh}
            sort={sort}
            setSort={setSort}
            hasPremium={hasPremium}
            setHasPremium={setHasPremium}
          />

          {!hasPremium && tweaks.blur && hiddenCount > 0 && tweaks.layout !== "stories" && (
            <PremiumBanner hiddenCount={hiddenCount} onUpgrade={() => setHasPremium(true)} />
          )}

          {renderBody()}

          <div style={{ textAlign: "center", padding: "8px 16px 24px", fontSize: 11, color: "#9CA3B3", fontWeight: 500 }}>
            That's all for now 🐾 New connections are just a sniff away
          </div>
        </div>
        <TabBar active="likes" />
      </div>
    </div>
  );
};

window.LikesScreen = LikesScreen;
