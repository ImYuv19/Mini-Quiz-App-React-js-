import Quiz from "./components/Quiz.jsx";

function App() {
  return (
    <main className="app">
      <div className="background-pattern" aria-hidden="true"></div>
      <div className="floating-symbols" aria-hidden="true">
        <span>?</span>
        <span>A</span>
        <span>B</span>
        <span>C</span>
        <span>✓</span>
      </div>
      <Quiz />
    </main>
  );
}

export default App;
