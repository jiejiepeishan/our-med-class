// Draft of the two ways a toxin opens the tight junction.
// Colors match the junction parts: seal, occludin, ZO-1, actin.

const SCENES = {
  pylori: {
    caption: "CagA pulls ZO-1 off the seal, and acid slips between the cells.",
    label:
      "Helicobacter pylori injects CagA. ZO-1 leaves the junction and gathers under the bacterium, so the seal opens and acid from the lumen reaches the tissue.",
  },
  difficile: {
    caption: "Toxins A and B drop the actin belt, and fluid leaks through.",
    label:
      "Clostridioides difficile toxins A and B inactivate Rho. The actin belt collapses, occludin and ZO-1 leave, and fluid leaks between the cells.",
  },
};

function Cells() {
  return (
    <g fill="#fbf8f3" stroke="#e4d8c8" strokeWidth="1.4">
      <path d="M8 56 Q8 36 28 36 H136 Q148 36 148 56 V150 H8 Z" />
      <path d="M172 56 Q172 36 184 36 H292 Q312 36 312 56 V150 H172 Z" />
    </g>
  );
}

function PyloriScene() {
  return (
    <svg viewBox="0 0 320 176" role="img" aria-label={SCENES.pylori.label}>
      <defs>
        <marker id="caga-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
          <path d="M0 0 L6 3 L0 6 Z" fill="#5c4038" />
        </marker>
      </defs>
      <text x="8" y="14" fill="#7d766c" fontSize="11">
        lumen
      </text>
      <Cells />
      <g>
        <path d="M108 16 Q96 6 86 14" fill="none" stroke="#5c4038" strokeWidth="1.4" />
        <ellipse cx="124" cy="20" rx="20" ry="8" fill="#5c4038" />
        <text x="148" y="18" fill="#5c4038" fontSize="11">
          CagA
        </text>
        <path
          d="M128 28 L112 64"
          fill="none"
          stroke="#5c4038"
          strokeWidth="1.4"
          strokeDasharray="3 2"
          markerEnd="url(#caga-arrow)"
        />
      </g>
      <g fill="#3e6a88">
        <rect x="78" y="70" width="12" height="7" rx="1.5" />
        <rect x="94" y="80" width="12" height="7" rx="1.5" />
        <rect x="70" y="86" width="12" height="7" rx="1.5" />
        <text x="78" y="108" fontSize="11">
          ZO-1
        </text>
      </g>
      <g fill="none" stroke="#3e6a88" strokeWidth="1.2" strokeDasharray="2 2" opacity="0.85">
        <rect x="134" y="58" width="11" height="6" rx="1.5" />
        <rect x="134" y="70" width="11" height="6" rx="1.5" />
      </g>
      <g stroke="#c4543c" fill="#c4543c" strokeWidth="2.2" strokeLinecap="round">
        <path d="M148 52 C154 44 158 44 160 52" fill="none" />
        <path d="M172 52 C166 44 162 44 160 52" fill="none" />
        <circle cx="160" cy="52" r="2.4" stroke="none" />
        <path d="M148 68 C150 64 152 70 146 78" fill="none" />
        <path d="M172 68 C170 64 168 70 174 78" fill="none" />
      </g>
      <path
        d="M160 84 C154 102 166 118 160 142"
        fill="none"
        stroke="#e4c15a"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <text x="160" y="164" fill="#8a6a20" fontSize="11" textAnchor="middle">
        acid
      </text>
    </svg>
  );
}

function DifficileScene() {
  return (
    <svg viewBox="0 0 320 168" role="img" aria-label={SCENES.difficile.label}>
      <defs>
        <marker id="toxin-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
          <path d="M0 0 L6 3 L0 6 Z" fill="#8d4b32" />
        </marker>
      </defs>
      <text x="8" y="14" fill="#7d766c" fontSize="11">
        lumen
      </text>
      <g fill="#8d4b32">
        <circle cx="230" cy="16" r="9" />
        <circle cx="256" cy="16" r="9" />
        <text x="226" y="20" fill="#fbf8f3" fontSize="11">
          A
        </text>
        <text x="252" y="20" fill="#fbf8f3" fontSize="11">
          B
        </text>
        <path
          d="M230 26 L214 40"
          fill="none"
          stroke="#8d4b32"
          strokeWidth="1.4"
          markerEnd="url(#toxin-arrow)"
        />
        <path
          d="M256 26 L270 40"
          fill="none"
          stroke="#8d4b32"
          strokeWidth="1.4"
          markerEnd="url(#toxin-arrow)"
        />
      </g>
      <Cells />
      <g fill="none" stroke="#6d7a3a" strokeWidth="3.2" strokeLinecap="round">
        <path d="M22 64 C40 66 48 90 66 96" />
        <path d="M82 84 C100 104 120 94 142 88" />
        <path d="M178 66 C196 88 214 78 232 98" />
        <path d="M246 80 C264 102 282 90 300 84" />
      </g>
      <g>
        <text x="186" y="122" fill="#8d4b32" fontSize="12">
          Rho
        </text>
        <line x1="184" y1="118" x2="210" y2="110" stroke="#8d4b32" strokeWidth="1.4" />
      </g>
      <g fill="#b86a2a">
        <circle cx="46" cy="116" r="4" />
        <circle cx="122" cy="112" r="4" />
        <text x="36" y="136" fontSize="11">
          occludin
        </text>
      </g>
      <g fill="#3e6a88">
        <rect x="58" y="124" width="12" height="7" rx="1.5" />
        <rect x="104" y="124" width="12" height="7" rx="1.5" />
        <text x="86" y="146" fontSize="11">
          ZO-1
        </text>
      </g>
      <g fill="none" stroke="#7aa0b8" strokeWidth="1.6" strokeLinecap="round">
        <path d="M156 58 q8 10 0 18 q-8 10 0 18 q8 10 0 18 q-8 10 0 18" />
        <path d="M164 58 q8 10 0 18 q-8 10 0 18 q8 10 0 18 q-8 10 0 18" />
      </g>
    </svg>
  );
}

const DRAW = {
  pylori: PyloriScene,
  difficile: DifficileScene,
};

export default function ToxinScenes({ scene }) {
  const copy = SCENES[scene];
  const Scene = DRAW[scene];
  if (!copy || !Scene) return null;

  return (
    <figure className="toxin-scene">
      <Scene />
      <figcaption>{copy.caption}</figcaption>
    </figure>
  );
}

export const TOXIN_SCENES = ["pylori", "difficile"];
