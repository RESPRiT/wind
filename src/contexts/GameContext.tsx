import { createContext, use, type ReactNode } from "react";

type Location = {
  name: string;
  lat: number;
  long: number;
  temp: number;
  wind: {
    speed: number;
    angle: number;
  };
  humid: number;
  precip: number;
  startDate: Date;
  endDate: Date;
};

const GameContext = createContext({
  score: 0,
  prevLocations: [],
  nextLocations: [],
  choices: {
    temp: false,
    wind: false,
    humid: false,
    precip: false,
  },
});

export const GameProvider = ({ children }: { children: ReactNode }) => {
  const value = {
    score: 0,
    prevLocations: [],
    nextLocations: [],
    choices: {
      temp: false,
      wind: false,
      humid: false,
      precip: false,
    },
  };

  return <GameContext value={value}>{children}</GameContext>;
};

export const useGameState = () => {
  const context = use(GameContext);

  if (context === undefined)
    throw new Error("useGameState used outside of GameProvider");

  return context;
};
