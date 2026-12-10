
import { useEffect, useState } from "react";

const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export default function App() {
  const [output, setOutput] = useState("");

  useEffect(() => {
    function handleKeyDown(event) {
      if (/^[a-z]$/i.test(event.key)) {
        setOutput((current) => current + event.key.toUpperCase());
      } else if (event.key === "Backspace") {
        event.preventDefault();
        setOutput((current) => current.slice(0, -1));
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  function appendLetter(letter) {
    setOutput((current) => current + letter);
  }

  function handleLetterClick(event) {
    if (!(event.target instanceof Element)) {
      return;
    }

    const letter = event.target.closest("[data-letter]")?.getAttribute("data-letter");
    if (letter) {
      appendLetter(letter);
    }
  }

  function removeLastLetter() {
    setOutput((current) => current.slice(0, -1));
  }

  return (
    <main className="app">
      <section className="keyboard-card" aria-labelledby="page-title">
        <h1 id="page-title">Alphabet Buttons</h1>
        <p className="description">Click letters (or use your keyboard) to build text.</p>

        <div className="output" aria-live="polite" aria-label="Typed letters">
          {output || <span className="placeholder">Your text will appear here...</span>}
        </div>

        <div className="actions">
          <button
            className="key backspace"
            type="button"
            onClick={removeLastLetter}
            aria-label="Backspace"
          >
            Backspace
          </button>
        </div>
        <div className="keys" aria-label="Alphabet keys" onClick={handleLetterClick}>
          {letters.map((letter) => (
            <button
              className="key"
              key={letter}
              type="button"
              data-letter={letter}
              aria-label={letter}
            >
              {letter}
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
