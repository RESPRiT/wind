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

type WeatherCorrectness = {
  temp: boolean;
  wind: boolean;
  humid: boolean;
  precip: boolean;
};

type PreviousResult = {
  choices: WeatherChoice;
  correctness: WeatherCorrectness;
};

type GameContextValue = {
  score: number;
  locations: Location[];
  nextLocation: () => void;
  choices: {
    current: WeatherChoice;
    previous: Record<string, PreviousResult>;
    index: number;
  };
  correctness: WeatherCorrectness | undefined;
  toggleChoice: (choice: "temp" | "wind" | "humid" | "precip") => void;
  submitChoices: () => void;
  showResults: boolean;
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
  const [showResults, setShowResults] = useState(false);
  const [correctness, setCorrectness] = useState<
    WeatherCorrectness | undefined
  >(undefined);
  const [score, setScore] = useState(0);

  const toggleChoice = showResults
    ? () => {}
    : (choice: "temp" | "wind" | "humid" | "precip") => {
        setChoices((prev) => ({
          ...prev,
          current: {
            ...prev.current,
            [choice]: !prev.current[choice],
          },
        }));
      };

  const calculateCorrectness = (
    location: Location,
    choices: WeatherChoice,
  ): WeatherCorrectness => {
    const isCorrect = (
      fakeValue: number | undefined | { speed: number; angle: number },
      choice: boolean | undefined,
    ): boolean => {
      if (fakeValue === undefined) {
        return choice === true;
      } else {
        return choice === false || choice === undefined;
      }
    };

    return {
      temp: isCorrect(location.fakeTemp, choices.temp),
      wind: isCorrect(location.fakeWind, choices.wind),
      humid: isCorrect(location.fakeHumid, choices.humid),
      precip: isCorrect(location.fakePrecip, choices.precip),
    };
  };

  const submitChoices = () => {
    let lock = false;

    setTimeout(() => {
      if (lock) return;
      lock = true;

      const currentLocation = locations[choices.index];
      const correctnessResult = calculateCorrectness(
        currentLocation,
        choices.current,
      );
      setCorrectness(correctnessResult);

      const pointsEarned =
        Object.values(correctnessResult).filter(Boolean).length;
      setScore((prev) => prev + pointsEarned);

      setShowResults(true);
    }, 100);
  };

  const nextLocation = () => {
    let lock = false;

    setTimeout(() => {
      if (lock) return;
      lock = true;

      setChoices((prev) => ({
        current: {
          temp: undefined,
          wind: undefined,
          humid: undefined,
          precip: undefined,
        },
        previous: {
          ...prev.previous,
          [locations[prev.index].name]: {
            choices: choices.current,
            correctness: correctness!,
          },
        },
        index: prev.index + 1,
      }));
      setShowResults(false);
      setCorrectness(undefined);
    }, 175);
  };

  const { locations, isLoading } = useTodaysWeatherData();

  const value: GameContextValue = {
    score,
    locations,
    nextLocation,
    choices,
    correctness,
    toggleChoice,
    submitChoices,
    showResults,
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
