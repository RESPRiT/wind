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
              <div
                className="mt-[25dvh] flex h-full w-full flex-col items-center"
              >
                <div className="mb-8 max-w-md">
                  <div className="text-center text-xs opacity-50">
                    hi windborne :)
                  </div>
                  <div className="mb-2 text-center text-2xl font-bold">
                    Welcome to{" "}
                    <span className="text-green-400">Weather or Not!</span>
                  </div>
                  <div className="just max-w-sm">
                    A daily game where you guess if weather metrics are real or
                    fake. Source code is{" "}
                    <a
                      className="text-blue-200 underline decoration-blue-600
                        hover:bg-blue-800 hover:text-white
                        active:text-purple-300 active:decoration-purple-600"
                      href="https://github.com/RESPRiT/wind"
                    >
                      here on GitHub
                    </a>
                    .
                  </div>
                </div>
                <div
                  className="cursor-pointer rounded-xl border border-white p-2
                    text-base font-bold select-none hover:bg-white/20
                    active:bg-white/40"
                  onClick={handleContinue}
                >
                  CONTINUE
                </div>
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
