import { useState, useEffect } from "react";

export default function Mashq3() {
  const [width, setWidth] = useState(window.innerWidth);
  const [height, setHeight] = useState(window.innerHeight);

  useEffect(() => {
    function handler() {
      setWidth(window.innerWidth);
      setHeight(window.innerHeight);
    }

    window.addEventListener("resize", handler);

    return () => window.removeEventListener("resize", handler); // cleanup
  }, []);

  return (
    <div>
      <h2>Mashq 3 — Oyna o'lchami</h2>
      <p>Kenglik: {width}px</p>
      <p>Balandlik: {height}px</p>
    </div>
  );
}
