import React from "react";

function App() {
  /* You will need to use a boolean state to manage the weather */
  const [isRaining, setIsRaining] = React.useState(false);
  const [isSunny, setIsSunny] = React.useState(false);

  function onSunClick() {
    // Complete this code when we click on Sunny Time
    setIsSunny(true);
    setIsRaining(false);
  }

  function onRainClick() {
    // Complete this code when we click on Rain Time
    setIsRaining(true);
    setIsSunny(false);
  }

  function getTitle() {
    // This function manage the H1 text, depending on the weather
    if (isSunny) {
      return "It's sunny time!";
    }
    if (isRaining) {
      return "It's raining time!";
    }
  }

  function getBackgroundColor() {
    // This function manage the main class value, depending on the weather
    if (isSunny) {
      return "sunny";
    }
    if (isRaining) {
      return "rainy";
    }
  }

  return (
    <main className={getBackgroundColor()}>
      <h1>{getTitle()}</h1>
      <button onClick={onSunClick}>Sunny Time</button>
      <button onClick={onRainClick}>Rain Time</button>
    </main>
  );
}

export default App;
