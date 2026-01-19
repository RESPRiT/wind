import Game from "./components/Game";

function App() {
  return (
    <div className="flex h-screen w-full flex-col items-center">
      <nav className="mb-4 h-10 w-full bg-blue-500"></nav>
      <header className="mb-4 flex flex-col items-center">
        <div className="text-4xl">Wherever the Weather</div>
        <div className="text-sm">a weather-guessing daily game</div>
      </header>
      <main className="h-full w-full max-w-2xl px-2 pb-6">
        <Game />
      </main>
    </div>
  );
}

export default App;
