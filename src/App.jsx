import { useState } from "react";

function App() {
  const [p, setP] = useState("");
  const [r, setR] = useState("");
  const [t, setT] = useState("");
  const [si, setSi] = useState("");

  const calculateSI = () => {
    const result = (p * r * t) / 100;
    setSi(result);
  };

  return (
    <div>
      <h1>Simple Interest Calculator</h1>

      <input
        type="number"
        placeholder="Principal Amount"
        value={p}
        onChange={(e) => setP(e.target.value)}
      />
      <br /><br />

      <input
        type="number"
        placeholder="Rate of Interest"
        value={r}
        onChange={(e) => setR(e.target.value)}
      />
      <br /><br />

      <input
        type="number"
        placeholder="Time (Years)"
        value={t}
        onChange={(e) => setT(e.target.value)}
      />
      <br /><br />

      <button onClick={calculateSI}>Calculate</button>

      <h2>Simple Interest = {si}</h2>
    </div>
  );
}

export default App;
