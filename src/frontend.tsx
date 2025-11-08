import React, { useState } from "react";
import ReactDOM from "react-dom/client";

// Simple Counter component
function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ fontFamily: "sans-serif", textAlign: "center", marginTop: "2rem" }}>
      <h1>Counter: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

// Render to #root
const root = ReactDOM.createRoot(document.getElementById("root")!);
root.render(<Counter />);

