import { useEffect, useState } from "react";
import { getLecture } from "./data/lectures.js";
import HomeScreen from "./components/HomeScreen.jsx";
import StudyScreen from "./components/StudyScreen.jsx";

export default function App() {
  const [lectureId, setLectureId] = useState(null);
  const lecture = lectureId ? getLecture(lectureId) : null;

  useEffect(() => {
    document.title = lecture
      ? `${lecture.title} · Our med class`
      : "Our med class";
  }, [lecture]);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (!url.searchParams.has("updated")) return;
    url.searchParams.delete("updated");
    const next = `${url.pathname}${url.search}${url.hash}`;
    window.history.replaceState(null, "", next);
  }, []);

  return (
    <div className="scroll">
      {lecture ? (
        <StudyScreen lecture={lecture} onBack={() => setLectureId(null)} />
      ) : (
        <HomeScreen onOpen={setLectureId} />
      )}
    </div>
  );
}
