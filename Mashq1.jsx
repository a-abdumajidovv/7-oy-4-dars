import { useState, useEffect } from "react";

export default function Mashq1() {
  const [name, setName] = useState("");

  useEffect(() => {
    document.title = name ? name : "Portfolio";
  }, [name]);

  return (
    <div>
      <h2>Mashq 1 — Sahifa sarlavhasi</h2>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Ism kiriting..."
      />
      <p>Sahifa yorlig'i: {name ? name : "Portfolio"}</p>
    </div>
  );
}
