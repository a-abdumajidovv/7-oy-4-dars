import { useState, useEffect } from "react";

export default function Mashq2() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);

    return () => clearInterval(timer); 
  }, [isRunning]);

  function reset() {
    setIsRunning(false);
    setSeconds(0);
  }

  return (
    <div>
      <h2>Mashq 2 — Sekundomer</h2>
      <h1>{seconds} soniya</h1>
      <button onClick={() => setIsRunning(true)}>Boshlash</button>
      <button onClick={() => setIsRunning(false)}>To'xtatish</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}
