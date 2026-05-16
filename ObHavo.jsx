import { useState, useEffect } from "react";

export default function ObHavo() {
  const [input, setInput] = useState("");
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);


  useEffect(() => {
    if (!city) return;

    setIsLoading(true);
    setError(null);
    setWeather(null);

    fetch(`https://wttr.in/${city}?format=j1`)
      .then((res) => {
        if (!res.ok) throw new Error("Shahar topilmadi");
        return res.json();
      })
      .then((data) => {
        setWeather(data);
        setIsLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setIsLoading(false);
      });
  }, [city]);

  
  useEffect(() => {
    if (city) {
      document.title = `${city} ob-havosi`;
    } else {
      document.title = "Ob-havo";
    }

    return () => {
      document.title = "Ob-havo"; 
    };
  }, [city]);

  function qidirish() {
    setCity(input.trim());
  }

  const joriy = weather?.current_condition?.[0];

  return (
    <div style={{ maxWidth: 400, margin: "40px auto", fontFamily: "sans-serif" }}>
      <h2>🌤 Ob-havo ilovasi</h2>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && qidirish()}
        placeholder="Shahar nomi kiriting..."
        style={{ width: "70%", padding: 8 }}
      />
      <button onClick={qidirish} style={{ padding: 8, marginLeft: 8 }}>
        Qidirish
      </button>

      {isLoading && <p>Yuklanmoqda...</p>}
      {error && <p style={{ color: "red" }}> {error}</p>}

      {joriy && (
        <div style={{ border: "1px solid #ccc", padding: 16, marginTop: 16, borderRadius: 8 }}>
          <h3>{city}</h3>
          <p> Harorat: {joriy.temp_C}</p>
          <p> Holat: {joriy.weatherDesc?.[0]?.value}</p>
          <p> Namlik: {joriy.humidity}%</p>
        </div>
      )}
    </div>
  );
}
