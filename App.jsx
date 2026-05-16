import Mashq1 from "./Mashq1";
import Mashq2 from "./Mashq2";
import Mashq3 from "./Mashq3";
import Mashq4 from "./Mashq4";
import Mashq5 from "./Mashq5";
import ObHavo from "./ObHavo";

const uslub = {
  border: "1px solid #ddd",
  borderRadius: 8,
  padding: 16,
  marginBottom: 24,
};

export default function App() {
  return (
    <div style={{ maxWidth: 600, margin: "0 auto", padding: 20 }}>
      <h1>useEffect Topshiriqlari</h1>

      <div style={uslub}><Mashq1 /></div>
      <div style={uslub}><Mashq2 /></div>
      <div style={uslub}><Mashq3 /></div>
      <div style={uslub}><Mashq4 /></div>
      <div style={uslub}><Mashq5 /></div>
      <div style={uslub}><ObHavo /></div>
    </div>
  );
}
