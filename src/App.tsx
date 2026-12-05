import {
  useState,
  useEffect,
  useRef,
  ChangeEvent,
  CompositionEvent,
  Fragment,
} from "react";
import {
  allDecks,
  DECK_EMOJI,
  shuffleArray,
  symbolsInDecks,
  symbolsList,
  type CharacterData,
  type DeckName,
} from "./decks.ts";

type GameMode = "practice" | "challenge";

const TIMER_DURATION_MS = 5000;

const formatSequence = (sequence: string[]) => (
  <>
    <span key="compose" className="key">
      compose
    </span>
    {sequence.map((key, index) => (
      <Fragment key={`key-group-${index}`}>
        {" "}
        <span className="key-group">
          <span>+ </span>
          <span className="key">{key}</span>
        </span>
      </Fragment>
    ))}
  </>
);

function App() {
  const successSoundRef = useRef<HTMLAudioElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const isComposingRef = useRef(false);
  // The value committed by the last composition, used to drop the trailing
  // change event some browsers fire right after `compositionend`.
  const lastComposedRef = useRef<string | null>(null);

  useEffect(() => {
    successSoundRef.current = new Audio(
      import.meta.env.BASE_URL + "sounds/success-beep.mp3",
    );
  }, []);

  const [enabledDecks, setEnabledDecks] = useState<ReadonlySet<DeckName>>(
    () => new Set(allDecks),
  );

  // Shuffled in the initialiser, not an effect, so the first paint already
  // shows a character. An empty first frame that then grows shifts the
  // layout under a slow connection.
  const [shuffledSymbols, setShuffledSymbols] = useState<CharacterData[]>(() =>
    shuffleArray(symbolsList),
  );
  const [userInput, setUserInput] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [successStreak, setSuccessStreak] = useState(0);
  const [timeLeftMs, setTimeLeftMs] = useState(TIMER_DURATION_MS);
  const [gameMode, setGameMode] = useState<GameMode>("practice");
  const [isWrong, setIsWrong] = useState(false);

  useEffect(() => {
    if (currentIndex >= shuffledSymbols.length && shuffledSymbols.length > 0) {
      setShuffledSymbols((prev) => shuffleArray(prev));
      setCurrentIndex(0);
    }
  }, [currentIndex, shuffledSymbols]);

  useEffect(() => {
    setIsWrong(false);
    inputRef.current?.focus();
  }, [currentIndex, gameMode]);

  useEffect(() => {
    setTimeLeftMs(TIMER_DURATION_MS);

    if (gameMode !== "challenge" || shuffledSymbols.length === 0) {
      return;
    }

    const timerInterval = setInterval(() => {
      setTimeLeftMs((prevTime) => Math.max(0, prevTime - 100));
    }, 100);

    return () => clearInterval(timerInterval);
  }, [currentIndex, shuffledSymbols.length, gameMode]);

  useEffect(() => {
    if (
      gameMode === "challenge" &&
      timeLeftMs === 0 &&
      shuffledSymbols.length > 0
    ) {
      setSuccessStreak(0);
      setUserInput("");
      setCurrentIndex((prevIndex) => (prevIndex + 1) % shuffledSymbols.length);
    }
  }, [timeLeftMs, gameMode, shuffledSymbols.length]);

  const hasSymbols = shuffledSymbols.length > 0;
  const currentSymbol = hasSymbols ? shuffledSymbols[currentIndex] : undefined;
  const timeFraction = timeLeftMs / TIMER_DURATION_MS;

  const evaluateInput = (value: string) => {
    setUserInput(value);

    if (!currentSymbol) {
      return;
    }

    if (value === currentSymbol.character) {
      setIsWrong(false);

      if (successSoundRef.current) {
        successSoundRef.current.currentTime = 0;
        successSoundRef.current
          .play()
          .catch((error) => console.error("Error playing sound:", error));
      }

      if (gameMode === "challenge") {
        setSuccessStreak((prevStreak) => prevStreak + 1);
        setTimeLeftMs(TIMER_DURATION_MS);
      }

      setUserInput("");
      setCurrentIndex((prevIndex) => (prevIndex + 1) % shuffledSymbols.length);
    } else {
      setIsWrong(value.length > 0);
    }
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    // Mid-composition (compose key / IME): show the in-progress text but don't
    // judge it, since the intermediate keystrokes aren't the final character.
    if (isComposingRef.current) {
      setUserInput(value);
      return;
    }

    // Drop the trailing change event some browsers fire right after
    // `compositionend`; it just repeats the value we already handled.
    if (lastComposedRef.current !== null) {
      const composed = lastComposedRef.current;
      lastComposedRef.current = null;
      if (value === composed) {
        return;
      }
    }

    evaluateInput(value);
  };

  const handleCompositionStart = () => {
    isComposingRef.current = true;
    setIsWrong(false);
  };

  const handleCompositionEnd = (e: CompositionEvent<HTMLInputElement>) => {
    isComposingRef.current = false;
    lastComposedRef.current = e.currentTarget.value;
    evaluateInput(e.currentTarget.value);
  };

  const handleDeckToggle = (deckName: DeckName) => {
    const nextEnabledDecks = new Set(enabledDecks);
    if (!nextEnabledDecks.delete(deckName)) {
      nextEnabledDecks.add(deckName);
    }
    setEnabledDecks(nextEnabledDecks);
    setShuffledSymbols(shuffleArray(symbolsInDecks(nextEnabledDecks)));
    setCurrentIndex(0);
  };

  const toggleGameMode = () => {
    setGameMode((prevMode) =>
      prevMode === "practice" ? "challenge" : "practice",
    );
  };

  return (
    <div className="app-container">
      <div className="sidebar">
        <h3>Mode</h3>
        <div className="mode-toggle">
          <div className="mode-label">
            <span className="subtle-emoji">
              {gameMode === "practice" ? "🎓" : "🏆"}
            </span>{" "}
            {gameMode === "practice" ? "Practice" : "Challenge"}
          </div>
          <button
            type="button"
            onClick={toggleGameMode}
            className="mode-switch-link"
          >
            Switch to {gameMode === "practice" ? "Challenge" : "Practice"} Mode
          </button>
        </div>

        <h3>Decks</h3>
        {allDecks.map((deck) => (
          <div key={deck} className="deck-option">
            <label>
              <input
                type="checkbox"
                checked={enabledDecks.has(deck)}
                onChange={() => handleDeckToggle(deck)}
              />
              <span className="subtle-emoji">{DECK_EMOJI[deck]}</span> {deck}
            </label>
          </div>
        ))}
      </div>
      <div className="container">
        {currentSymbol ? (
          <>
            {gameMode === "challenge" && (
              <div className="streak">Streak: {successStreak}</div>
            )}
            <div className="character">{currentSymbol.character}</div>
            {gameMode === "practice" && (
              <div className="sequence">
                {formatSequence(currentSymbol.sequence)}
              </div>
            )}
            {gameMode === "challenge" && (
              <div className="timer-bar-container">
                <div
                  className="timer-bar"
                  style={{
                    width: `${timeFraction * 100}%`,
                    backgroundColor: `rgb(${255 - timeFraction * 105}, ${timeFraction * 204}, 0)`,
                  }}
                />
              </div>
            )}
            <input
              ref={inputRef}
              type="text"
              value={userInput}
              onChange={handleInputChange}
              onCompositionStart={handleCompositionStart}
              onCompositionEnd={handleCompositionEnd}
              className={isWrong ? "input-wrong" : undefined}
              placeholder="Type here..."
              aria-label="Type the character shown above"
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              autoFocus
            />
          </>
        ) : (
          <div className="empty-state">
            Select at least one deck to start practising.
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
