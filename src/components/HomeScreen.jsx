import { lectures } from "../data/lectures.js";

export default function HomeScreen({ onOpen }) {
  return (
    <main className="screen home">
      <p className="eyebrow">A pocket class</p>
      <h1>Our med class</h1>
      <p className="lede">
        One picture stays up. Map the parts, ask why they exist, then connect
        them to a real problem.
      </p>

      <section className="course" aria-label="Cellular biology">
        <p className="eyebrow">Cellular biology</p>
        {lectures.map((lecture) => (
          <button
            key={lecture.id}
            type="button"
            className="lecture"
            onClick={() => onOpen(lecture.id)}
          >
            <span className="swatches" aria-hidden="true">
              {(lecture.junctions ?? []).map((item) => (
                <i key={item.id} style={{ background: item.color }} />
              ))}
            </span>
            <span className="lecture-title">{lecture.title}</span>
            <span className="lecture-summary">{lecture.summary}</span>
          </button>
        ))}
        <p className="next-lecture">The next lecture goes here as we go.</p>
      </section>

      <footer className="foot">
        <p>On iPhone, open this in Safari, tap Share, then Add to Home Screen.</p>
        <p>A study aid for class. Check clinical points against the lecture.</p>
      </footer>
    </main>
  );
}
