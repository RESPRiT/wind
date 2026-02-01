import { createContext, use, useState, type ReactNode } from "react";
import { useTodaysWeatherData, type Location } from "../hooks/useTodaysWeatherData";

type GameContextValue = {
  score: number;
  prevLocations: Location[];
  nextLocations: Location[];
  locations: Location[];
  choices: {
    temp: boolean;
    wind: boolean;
    humid: boolean;
    precip: boolean;
  };
  toggleChoice: (choice: "temp" | "wind" | "humid" | "precip") => void;
  isLoading: boolean;
};

const GameContext = createContext<GameContextValue | undefined>(undefined);

export const GameProvider = ({ children }: { children: ReactNode }) => {
  const [choices, setChoices] = useState({
    temp: false,
    wind: false,
    humid: false,
    precip: false,
  });

  const toggleChoice = (choice: "temp" | "wind" | "humid" | "precip") => {
    setChoices((prev) => ({
      ...prev,
      [choice]: !prev[choice],
    }));
  };

  const { locations, isLoading } = useTodaysWeatherData();

  const value: GameContextValue = {
    score: 0,
    prevLocations: [],
    nextLocations: [],
    locations,
    choices,
    toggleChoice,
    isLoading,
  };

  return <GameContext value={value}>{children}</GameContext>;
};

export const useGameState = () => {
  const context = use(GameContext);

  if (context === undefined)
    throw new Error("useGameState used outside of GameProvider");

  return context;
};
