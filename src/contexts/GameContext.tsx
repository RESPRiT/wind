import { createContext, use, useState, type ReactNode } from "react";
import {
  useTodaysWeatherData,
  type Location,
} from "../hooks/useTodaysWeatherData";

type WeatherChoice = {
  temp?: boolean;
  wind?: boolean;
  humid?: boolean;
  precip?: boolean;
};

type GameContextValue = {
  score: number;
  locations: Location[];
  nextLocation: () => void;
  choices: {
    current: WeatherChoice;
    previous: Record<string, WeatherChoice>;
    index: number;
  };
  toggleChoice: (choice: "temp" | "wind" | "humid" | "precip") => void;
  isLoading: boolean;
};

const GameContext = createContext<GameContextValue | undefined>(undefined);

export const GameProvider = ({ children }: { children: ReactNode }) => {
  const [choices, setChoices] = useState({
    current: {
      temp: undefined,
      wind: undefined,
      humid: undefined,
      precip: undefined,
    },
    previous: {},
    index: 0,
  });

  const toggleChoice = (choice: "temp" | "wind" | "humid" | "precip") => {
    setChoices((prev) => ({
      ...prev,
      current: {
        ...prev.current,
        [choice]: !prev.current[choice],
      },
    }));
  };

  const nextLocation = () => {
    setChoices((prev) => ({
      current: {
        temp: undefined,
        wind: undefined,
        humid: undefined,
        precip: undefined,
      },
      previous: {
        ...prev.previous,
        [locations[prev.index].name]: choices.current,
      },
      index: prev.index + 1,
    }));
  };

  const { locations, isLoading } = useTodaysWeatherData();

  const value: GameContextValue = {
    score: 0,
    locations,
    nextLocation,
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
