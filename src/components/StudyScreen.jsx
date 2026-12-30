import { useEffect, useState } from "react";
import CellFigure from "./CellFigure.jsx";
import NotesSheet from "./NotesSheet.jsx";
import ToxinScenes, { TOXIN_SCENES } from "./ToxinScenes.jsx";
import { useNotes } from "../useNotes.js";

const MODES = [
  { id: "map", label: "Map" },
  { id: "why", label: "Why" },
  { id: "connect", label: "Connect" },
  { id: "toxins", label: "Fails" },
];

const FLOOR_CAPTION =
  "The basal lamina is the thin sheet the cells sit on. The reticular lamina is the fibrous layer under it. Together they are the basement membrane.";

function ToxinCard({ toxin, startOpen = true }) {
  const [open, setOpen] = useState(startOpen);

  return (
    <article className={open ? "why-card toxin-card" : "why-card toxin-card is-shut"}>
      <button
        type="button"
        className="why-title"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
      >
        <span className="fold-title">{toxin.title}</span>
        <span className="fold-mark">{open ? "Hide" : "Show"}</span>
      </button>
      {open ? (
        <div className="toxin-body">
          {toxin.paragraphs.map((text, index) => (
            <div className="toxin-story" key={text.slice(0, 32)}>
              <ToxinScenes scene={TOXIN_SCENES[index]} />
              <p>{text}</p>
            </div>
          ))}
        </div>
      ) : null}
    </article>
  );
}

function BreakCard({ part }) {
  if (!part?.breaks) return null;
  return (
    <article className="why-card break-card">
      <p className="eyebrow">{part.name}</p>
      <p className="fold-title">{part.breaks.title}</p>
      <div className="toxin-body">
        {part.breaks.paragraphs.map((text) => (
          <p key={text.slice(0, 40)}>{text}</p>
        ))}
      </div>
    </article>
  );
}

function WhyCard({ junction }) {
  const [placeId, setPlaceId] = useState(null);
  const [open, setOpen] = useState(true);
  const place = junction.seenIn.find((item) => item.id === placeId) ?? null;

  useEffect(() => {
    setPlaceId(null);
    setOpen(true);
  }, [junction.id]);

  return (
    <>
    <article className={open ? "why-card" : "why-card is-shut"}>
      <button
        type="button"
        className="why-title"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
      >
        <i style={{ background: junction.color }} />
        <span className="fold-title">{junction.name}</span>
        <span className="fold-hook">{junction.hook}</span>
        <span className="fold-mark">{open ? "Hide" : "Show"}</span>
      </button>
      {open ? (
      <dl>
        <div>
          <dt>Need</dt>
          <dd>{junction.need}</dd>
        </div>
        <div>
          <dt>Does</dt>
          <dd>{junction.does}</dd>
        </div>
        {junction.apoptosis ? (
          <div>
            <dt>Apoptosis</dt>
            <dd>{junction.apoptosis}</dd>
          </div>
        ) : null}
        <div>
          <dt>Where</dt>
          <dd>{junction.where}</dd>
        </div>
        <div>
          <dt>If weak</dt>
          <dd>{junction.ifWeak}</dd>
        </div>
        <div>
          <dt>Seen in</dt>
          <dd>
            <div className="chips">
              {junction.seenIn.map((item) => {
                const open = item.id === placeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={open}
                    aria-controls={open ? `place-${junction.id}` : undefined}
                    onClick={() => setPlaceId(open ? null : item.id)}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
            {place ? (
              <p className="place-how" id={`place-${junction.id}`}>
                {place.how}
              </p>
            ) : null}
          </dd>
        </div>
      </dl>
      ) : null}
    </article>
    {junction.toxin ? <ToxinCard toxin={junction.toxin} startOpen={false} /> : null}
    </>
  );
}

export default function StudyScreen({ lecture, onBack }) {
  const [mode, setMode] = useState("map");
  const [labelsOn, setLabelsOn] = useState(true);
  const [peekId, setPeekId] = useState(null);
  const [mapFocusId, setMapFocusId] = useState(null);
  const [selectedId, setSelectedId] = useState(lecture.junctions[0].id);
  const [notesOpen, setNotesOpen] = useState(false);
  const [notes, setNotes] = useNotes(lecture.id);
  const [cueIndex, setCueIndex] = useState(0);
  const [solved, setSolved] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [missId, setMissId] = useState(null);
  const [missCount, setMissCount] = useState(0);

  const [layerId, setLayerId] = useState(null);
  const [breakId, setBreakId] = useState("tight");

  const cue = lecture.cues[cueIndex];
  const partById = (id) =>
    lecture.junctions.find((item) => item.id === id) ||
    lecture.layers.find((item) => item.id === id);
  const selected = lecture.junctions.find((item) => item.id === selectedId);
  const peeked = partById(peekId);
  const missed = lecture.junctions.find((item) => item.id === missId);
  const answer = lecture.junctions.find((item) => item.id === cue.junctionId);
  const toxinJunction = lecture.junctions.find((item) => item.toxin) ?? null;
  const modes = toxinJunction ? MODES : MODES.filter((item) => item.id !== "toxins");
  const focusId =
    mode === "map"
      ? mapFocusId
      : mode === "why"
        ? selectedId
        : mode === "toxins"
          ? breakId
          : layerId || (solved ? cue.junctionId : missId);
  const caption = partById(focusId)?.blurb ?? FLOOR_CAPTION;

  function changeMode(next) {
    setMode(next);
    setPeekId(null);
  }

  function pick(id) {
    if (mode === "toxins") {
      setBreakId(id);
      return;
    }
    const layer = lecture.layers.some((item) => item.id === id);
    if (mode === "map") {
      setMapFocusId(id);
      if (!labelsOn) setPeekId((current) => (current === id ? null : id));
      return;
    }
    if (mode === "why") {
      setSelectedId(id);
      return;
    }
    if (layer) {
      setLayerId(id);
      return;
    }
    setLayerId(null);
    if (solved) return;
    if (id === cue.junctionId) {
      setSolved(true);
      setMissId(null);
      setSelectedId(id);
      return;
    }
    setMissId(id);
    setMissCount((count) => count + 1);
  }

  function nextCue() {
    setCueIndex((index) => (index + 1) % lecture.cues.length);
    setSolved(false);
    setRevealed(false);
    setMissId(null);
    setMissCount(0);
    setLayerId(null);
  }

  function reveal() {
    setSolved(true);
    setRevealed(true);
    setSelectedId(cue.junctionId);
    setMissId(null);
  }

  let figure;
  if (mode === "map") {
    figure = {
      labelMode: labelsOn ? "all" : peekId ? "active" : "none",
      activeId: labelsOn ? mapFocusId : peekId,
      dimOthers: false,
      interactive: true,
      prompt: null,
      missId: null,
      showGapZone: labelsOn || peekId === "gap",
    };
  } else if (mode === "why") {
    figure = {
      labelMode: "active",
      activeId: selectedId,
      dimOthers: true,
      interactive: true,
      prompt: null,
      missId: null,
      showGapZone: selectedId === "gap",
    };
  } else if (mode === "toxins") {
    figure = {
      labelMode: "active",
      activeId: breakId,
      dimOthers: true,
      interactive: true,
      prompt: null,
      missId: null,
      showGapZone: breakId === "gap",
    };
  } else {
    figure = {
      labelMode: solved ? "active" : "none",
      activeId: layerId || (solved ? cue.junctionId : null),
      dimOthers: solved,
      interactive: !solved,
      prompt: solved ? null : "Tap the junction this points to",
      missId: solved ? null : missId,
      showGapZone: (solved && cue.junctionId === "gap") || missId === "gap",
    };
  }

  return (
    <main className="screen study">
      <button type="button" className="back" onClick={onBack}>
        Class
      </button>
      <header className="top-row">
        <div>
          <p className="eyebrow">{lecture.subject}</p>
          <h1>{lecture.title}</h1>
        </div>
        <button type="button" className="notes-btn" onClick={() => setNotesOpen(true)}>
          My notes
          {notes.trim() ? <span className="notes-dot" aria-label="Notes saved" /> : null}
        </button>
      </header>

      <div className="modes" role="tablist" aria-label="Study mode">
        {modes.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={mode === item.id}
            onClick={() => changeMode(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {mode === "connect" ? (
        <section className="cue" aria-live="polite">
          <div className="cue-kicker">
            <span>A real cue</span>
            <span>
              {cueIndex + 1} of {lecture.cues.length}
            </span>
          </div>
          <p>{cue.cue}</p>
        </section>
      ) : null}

      <CellFigure junctions={lecture.junctions} onPick={pick} caption={caption} {...figure} />

      {mode === "map" ? (
        <section className="map-panel">
          {labelsOn ? (
            <>
              <ul className="legend">
                {lecture.junctions.map((item) => (
                  <li key={item.id}>
                    <i style={{ background: item.color }} />
                    {item.legend}
                  </li>
                ))}
              </ul>
              <p className="mnemonic">{lecture.mnemonic}</p>
            </>
          ) : null}
          <div className="recall-row">
            <p>{labelsOn ? "Hide labels, then recall the spots." : "Labels hidden. Tap a spot to check."}</p>
            <button
              type="button"
              role="switch"
              className={labelsOn ? "switch" : "switch on"}
              aria-checked={!labelsOn}
              aria-label="Hide labels"
              onClick={() => {
                setLabelsOn((on) => !on);
                setPeekId(null);
              }}
            >
              <span />
            </button>
          </div>
          {!labelsOn && peeked ? (
            <p className="peek">
              {peeked.hook ? `${peeked.name} · ${peeked.hook}` : peeked.name}
            </p>
          ) : null}
        </section>
      ) : null}

      {mode === "why" ? (
        <section className="why-panel">
          <p className="hint">
            {selected
              ? "Tap a spot. The card follows the picture."
              : "The note under the picture explains this layer."}
          </p>
          {selected ? <WhyCard junction={selected} /> : null}
        </section>
      ) : null}

      {mode === "toxins" ? (
        <section className="why-panel">
          <p className="hint">
            {breakId === "tight"
              ? "Tap a spot. This note is what happens when the seal fails."
              : "Tap a spot. The note says what happens when that part fails."}
          </p>
          {breakId === "tight" && toxinJunction?.toxin ? (
            <ToxinCard toxin={toxinJunction.toxin} />
          ) : (
            <BreakCard part={partById(breakId)} />
          )}
        </section>
      ) : null}

      {mode === "connect" ? (
        <section className="connect-panel">
          {missed && !solved ? (
            <p className="miss">
              {missed.miss}
              {missCount >= 2 ? ` ${cue.nudge}` : ""}
            </p>
          ) : null}
          {missCount >= 2 && !solved ? (
            <button type="button" className="text-btn" onClick={reveal}>
              Show me this one
            </button>
          ) : null}
          {solved && answer ? (
            <>
              <article className="why-card">
                {revealed ? <p className="shown">Shown, so you can place it.</p> : null}
                <p className="after">{cue.after}</p>
              </article>
              <button type="button" className="next" onClick={nextCue}>
                {cueIndex === lecture.cues.length - 1 ? "Practice again" : "Next cue"}
              </button>
            </>
          ) : null}
        </section>
      ) : null}

      {notesOpen ? (
        <NotesSheet
          title={lecture.title}
          text={notes}
          onChange={setNotes}
          onClose={() => setNotesOpen(false)}
        />
      ) : null}
    </main>
  );
}
