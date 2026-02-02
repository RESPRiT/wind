import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Game from "./components/Game";
import { GameProvider } from "./contexts/GameContext";
import { useState } from "react";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: Infinity, // Data never becomes stale
      refetchOnWindowFocus: false, // Don't refetch on window focus
      refetchOnReconnect: false, // Don't refetch on reconnect
      refetchOnMount: false, // Don't refetch on component mount
    },
  },
});

function App() {
  const [help, setHelp] = useState(
    !!window && window.localStorage.getItem("firstVisit") === null,
  );

  const handleContinue = () => {
    window.localStorage.setItem("firstVisit", "hi!");
    setHelp(false);
  };

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex h-dvh w-full flex-col items-center">
        {/* <nav className="mb-1 h-10 w-full bg-blue-500"></nav> */}
        {/* <header className="mb-4 flex flex-col items-center">
          <div className="text-4xl font-medium tracking-tight">
            Weather Twins
          </div>
          <div className="text-sm">a weather-guessing daily game</div>
        </header> */}
        <main className="h-full w-full max-w-2xl p-2">
          <GameProvider>
            {help ? (
              <div>
                Hi! Welcome to Weather or Not!
                <div onClick={handleContinue}>CONTINUE</div>
              </div>
            ) : (
              <Game />
            )}
          </GameProvider>
        </main>
      </div>
    </QueryClientProvider>
  );
}

export default App;
