// Side view, drawn as membrane structures rather than floating symbols.
// Tight junction: kissing points where the two membranes meet, at the top of the side wall.
// Adherens: cadherin links across the gap, tied to an actin belt inside each cell.
// Desmosome: dense plaques, a midline in the gap, keratin looping into the plaques.
// Gap junction: docked connexons along the side wall, each with a pore. Not a fourth belt.
// Hemidesmosome: a half-plaque on the basal membrane. Its linkers stop in the basal lamina.
// Basal lamina is the thin sheet under the cells. The reticular lamina is the fibrous
// layer beneath it. The basement membrane is those two layers together.

const VIEW = { w: 340, h: 460 };

const SPOT = {
  tight: { x: 170, y: 108 },
  adherens: { x: 170, y: 166 },
  desmosome: { x: 170, y: 229 },
  gap: { x: 170, y: 278 },
  hemi: { x: 170, y: 336 },
};

function Mark({ id, activeId, dimOthers, children }) {
  const on = activeId === id;
  const dim = Boolean(dimOthers && activeId && !on);
  return (
    <g className={on ? "mark is-on" : "mark"} opacity={dim ? 0.28 : 1}>
      {children}
    </g>
  );
}

function Cells() {
  return (
    <g className="cell">
      <path d="M46 86 Q46 34 96 34 L118 34 Q154 34 154 86 L154 340 L46 340 Z" />
      <path d="M186 86 L186 340 L294 340 L294 86 Q294 34 244 34 L222 34 Q186 34 186 86 Z" />
    </g>
  );
}

function TightSeal({ color }) {
  const kisses = [94, 108, 122];
  return (
    <g stroke={color} fill={color} strokeWidth="2.3" strokeLinecap="round">
      {kisses.map((y) => (
        <g key={y}>
          <path d={`M154 ${y} C161 ${y - 8} 166 ${y - 8} 170 ${y}`} fill="none" />
          <path d={`M186 ${y} C179 ${y - 8} 174 ${y - 8} 170 ${y}`} fill="none" />
          <circle cx="170" cy={y} r="2.7" stroke="none" />
        </g>
      ))}
    </g>
  );
}

function AdherensBelt({ color }) {
  const links = [150, 160, 170, 180];
  return (
    <g>
      <rect x="138" y="146" width="14" height="40" rx="3" fill={color} />
      <rect x="188" y="146" width="14" height="40" rx="3" fill={color} />
      {links.map((y) => (
        <line key={y} x1="154" y1={y} x2="186" y2={y} stroke={color} strokeWidth="1.7" />
      ))}
    </g>
  );
}

function DesmosomeWeld({ color }) {
  return (
    <g fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round">
      <path d="M148 214 C124 206 112 224 124 236" />
      <path d="M148 236 C122 244 116 226 128 214" />
      <path d="M192 214 C216 206 228 224 216 236" />
      <path d="M192 236 C218 244 224 226 212 214" />
      <rect x="136" y="210" width="16" height="36" rx="2" fill={color} stroke="none" />
      <rect x="188" y="210" width="16" height="36" rx="2" fill={color} stroke="none" />
      <line x1="154" y1="218" x2="186" y2="218" strokeWidth="1.3" />
      <line x1="154" y1="228" x2="186" y2="228" strokeWidth="1.3" />
      <line x1="154" y1="238" x2="186" y2="238" strokeWidth="1.3" />
      <line x1="170" y1="214" x2="170" y2="242" stroke="#8a6420" strokeWidth="2.4" />
    </g>
  );
}

function GapPlaque({ color }) {
  const pores = [252, 270, 288, 306];
  return (
    <g>
      <line x1="156" y1="242" x2="156" y2="316" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
      <line x1="184" y1="242" x2="184" y2="316" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
      {pores.map((y) => (
        <g key={y}>
          <path d={`M150 ${y - 7} h14 v14 h-14 z`} fill={color} />
          <path d={`M176 ${y - 7} h14 v14 h-14 z`} fill={color} />
          <rect x="163" y={y - 5} width="14" height="10" rx="5" fill="#f7f1e6" stroke={color} strokeWidth="1.6" />
        </g>
      ))}
    </g>
  );
}

function HemiAnchor({ x, color }) {
  return (
    <g stroke={color} fill={color} strokeLinecap="round">
      <path d={`M${x} 312 C${x - 10} 320 ${x + 8} 326 ${x} 334`} fill="none" strokeWidth="1.6" />
      <ellipse cx={x} cy="334" rx="8" ry="4.5" stroke="none" />
      <line x1={x} y1="338" x2={x} y2="356" strokeWidth="2.2" />
    </g>
  );
}

export default function CellFigure({
  junctions,
  labelMode,
  activeId,
  dimOthers,
  interactive,
  prompt,
  missId,
  onPick,
  caption,
}) {
  const byId = Object.fromEntries(junctions.map((item) => [item.id, item]));
  const gap = byId.gap;

  function named(id) {
    if (labelMode === "all") return true;
    if (labelMode === "active") return id === activeId;
    return false;
  }

  return (
    <div className="figure-card">
      {prompt ? <p className="figure-prompt">{prompt}</p> : null}
      <div className="figure-stage">
        <svg viewBox={`0 0 ${VIEW.w} ${VIEW.h}`} aria-hidden="true">
          <Cells />
          <g className={activeId === "basal" ? "sheet is-on" : "sheet"}>
            <rect x="28" y="344" width="284" height="18" rx="2" className="basal-lamina" />
          </g>
          <g className={activeId === "reticular" ? "sheet is-on" : "sheet"}>
            <rect x="28" y="368" width="284" height="26" rx="2" className="reticular-lamina" />
            <path
              d="M40 376 C70 372 90 382 120 376 S170 370 200 378 S250 386 280 376"
              className="reticular-fiber"
            />
            <path
              d="M48 388 C80 384 110 392 150 386 S210 380 250 390 S290 392 304 386"
              className="reticular-fiber"
            />
          </g>

          <Mark id="tight" activeId={activeId} dimOthers={dimOthers}>
            {activeId === "tight" ? (
              <circle cx="170" cy="108" r="22" className="ring" stroke={byId.tight.color} />
            ) : null}
            <TightSeal color={byId.tight.color} />
          </Mark>

          <Mark id="adherens" activeId={activeId} dimOthers={dimOthers}>
            {activeId === "adherens" ? (
              <circle cx="170" cy="166" r="24" className="ring" stroke={byId.adherens.color} />
            ) : null}
            <AdherensBelt color={byId.adherens.color} />
          </Mark>

          <Mark id="desmosome" activeId={activeId} dimOthers={dimOthers}>
            {activeId === "desmosome" ? (
              <circle cx="170" cy="228" r="26" className="ring" stroke={byId.desmosome.color} />
            ) : null}
            <DesmosomeWeld color={byId.desmosome.color} />
          </Mark>

          <Mark id="gap" activeId={activeId} dimOthers={dimOthers}>
            {activeId === "gap" ? (
              <rect x="142" y="240" width="56" height="88" rx="12" fill={gap.color} opacity="0.12" />
            ) : null}
            <GapPlaque color={gap.color} />
          </Mark>

          <Mark id="hemi" activeId={activeId} dimOthers={dimOthers}>
            {[78, 118, 222, 262].map((x) => (
              <HemiAnchor key={x} x={x} color={byId.hemi.color} />
            ))}
          </Mark>

          {missId && SPOT[missId] ? (
            <circle
              cx={SPOT[missId].x}
              cy={SPOT[missId].y}
              r={missId === "gap" ? 30 : 22}
              className="ring miss-ring"
            />
          ) : null}
        </svg>

        <span className="landmark lumen">Lumen · apical side</span>
        <span className={activeId === "basal" ? "band-label lamina-label is-on" : "band-label lamina-label"}>
          Basal lamina
        </span>
        <span
          className={activeId === "reticular" ? "band-label reticular-label is-on" : "band-label reticular-label"}
        >
          Reticular lamina
        </span>

        {junctions.map((item) => {
          if (!named(item.id) || item.id === "hemi") return null;
          return (
            <span key={item.id} className={`pin pin-${item.id}`} style={{ color: item.color }}>
              {item.id === "gap" ? "Gap" : item.name.replace(" junction", "")}
            </span>
          );
        })}

        {named("hemi") ? (
          <span className="pin pin-hemi" style={{ color: byId.hemi.color }}>
            Hemidesmosome
          </span>
        ) : null}

        {interactive
          ? junctions.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`hit hit-${item.id}`}
                aria-label={`${item.name}, ${item.hook}`}
                aria-pressed={activeId === item.id}
                onClick={() => onPick(item.id)}
              />
            ))
          : null}
        <button
          type="button"
          className="hit hit-basal"
          aria-label="Basal lamina"
          aria-pressed={activeId === "basal"}
          onClick={() => onPick("basal")}
        />
        <button
          type="button"
          className="hit hit-reticular"
          aria-label="Reticular lamina"
          aria-pressed={activeId === "reticular"}
          onClick={() => onPick("reticular")}
        />
      </div>
      <p className="floor-key">{caption}</p>
    </div>
  );
}
