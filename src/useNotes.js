import { useEffect, useState } from "react";

export function useNotes(lectureId) {
  const key = `our-med-class:notes:${lectureId}`;
  const [text, setText] = useState(() => localStorage.getItem(key) ?? "");

  useEffect(() => {
    localStorage.setItem(key, text);
  }, [key, text]);

  return [text, setText];
}
