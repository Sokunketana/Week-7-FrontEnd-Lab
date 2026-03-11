import React from "react";

function App() {
  /* You will need to use many state to keep the inut values and other needs */
  const [a, setA] = React.useState("");
  const [b, setB] = React.useState("");
  const [result, setResult] = React.useState("");

  /* You will need some function to handle the key pressed and button events */
  function onA(e) {
    const value = e.target.value;
    setA(value);
  }

  function onB(e) {
    const value = e.target.value;
    setB(value);
  }

  function onCompute() {
    if (isNaN(a) || isNaN(b)) {
      setResult("A and B shall be numbers!");
      return;
    }
    const sum = parseInt(a) + parseInt(b);
    setResult(sum);
  }

  function handleResultColor() {
    if (isNaN(a) || isNaN(b)) {
      return "error";
    }
  }

  return (
    <main>
      <h1>Calculator</h1>

      <label>A =</label>
      <input onKeyUp={onA} />

      <label>B =</label>
      <input onKeyUp={onB} />

      <label>A + B =</label>

      {/* When Compute buton is clicked, this input display the sum of the 2 numbers, or the error message in RED */}
      <input disabled value={result} className={handleResultColor()} />
      <button onClick={onCompute}>Compute</button>
    </main>
  );
}

export default App;
