export type DeckName =
  | "Arrows"
  | "Currencies"
  | "French"
  | "German"
  | "Math"
  | "Music"
  | "Portuguese"
  | "Spanish"
  | "Symbols";

export type CharacterData = {
  character: string;
  sequence: string[];
  decks: DeckName[];
};

export const DECK_EMOJI: Record<DeckName, string> = {
  Arrows: "➡️",
  Currencies: "💰",
  French: "🇫🇷",
  German: "🇩🇪",
  Math: "🧮",
  Music: "🎵",
  Portuguese: "🇵🇹",
  Spanish: "🇪🇸",
  Symbols: "🔣",
};

// https://help.ubuntu.com/community/GtkComposeTable
// prettier-ignore
export const symbolsList: CharacterData[] = [
  {character: "¡", sequence: ["!", "!"], decks: ["Symbols", "Spanish"]},
  {character: "¢", sequence: ["c", "/"], decks: ["Currencies"]},
  {character: "£", sequence: ["-", "L"], decks: ["Currencies"]},
  {character: "¤", sequence: ["o", "x"], decks: ["Currencies"]},
  {character: "¥", sequence: ["=", "Y"], decks: ["Currencies"]},
  {character: "§", sequence: ["s", "o"], decks: ["Symbols"]},
  {character: "©", sequence: ["o", "c"], decks: ["Symbols"]},
  {character: "«", sequence: ["<", "<"], decks: ["Arrows", "Symbols", "French", "Portuguese", "Spanish"]},
  {character: "®", sequence: ["o", "r"], decks: ["Symbols"]},
  {character: "°", sequence: ["o", "o"], decks: ["Math"]},
  {character: "±", sequence: ["+", "-"], decks: ["Math"]},
  {character: "·", sequence: [".", "-"], decks: ["Symbols"]},
  {character: "»", sequence: [">", ">"], decks: ["Arrows", "Symbols", "French", "Portuguese", "Spanish"]},
  {character: "¼", sequence: ["1", "4"], decks: ["Math"]},
  {character: "½", sequence: ["1", "2"], decks: ["Math"]},
  {character: "¾", sequence: ["3", "4"], decks: ["Math"]},
  {character: "¿", sequence: ["?", "?"], decks: ["Symbols", "Spanish"]},
  {character: "À", sequence: ["`", "A"], decks: ["French"]},
  {character: "Á", sequence: ["'", "A"], decks: ["Portuguese", "Spanish"]},
  {character: "Â", sequence: ["^", "A"], decks: ["Portuguese", "French"]},
  {character: "Ã", sequence: ["~", "A"], decks: ["Portuguese"]},
  {character: "Ä", sequence: ['"', "A"], decks: ["German"]},
  {character: "Æ", sequence: ["A", "E"], decks: ["French"]},
  {character: "Ç", sequence: [",", "C"], decks: ["Portuguese", "French", "Spanish"]},
  {character: "È", sequence: ["`", "E"], decks: ["French"]},
  {character: "É", sequence: ["'", "E"], decks: ["Portuguese", "French", "Spanish"]},
  {character: "Ê", sequence: ["^", "E"], decks: ["Portuguese", "French"]},
  {character: "Ë", sequence: ['"', "E"], decks: ["French"]},
  {character: "Í", sequence: ["'", "I"], decks: ["Portuguese", "Spanish"]},
  {character: "Î", sequence: ["^", "I"], decks: ["French"]},
  {character: "Ï", sequence: ['"', "I"], decks: ["French"]},
  {character: "Ñ", sequence: ["~", "N"], decks: ["Spanish"]},
  {character: "Ó", sequence: ["'", "O"], decks: ["Portuguese", "Spanish"]},
  {character: "Ô", sequence: ["^", "O"], decks: ["Portuguese", "French"]},
  {character: "Õ", sequence: ["~", "O"], decks: ["Portuguese"]},
  {character: "Ö", sequence: ['"', "O"], decks: ["German"]},
  {character: "×", sequence: ["x", "x"], decks: ["Math"]},
  {character: "Ù", sequence: ["`", "U"], decks: ["French"]},
  {character: "Ú", sequence: ["'", "U"], decks: ["Portuguese", "Spanish"]},
  {character: "Û", sequence: ["^", "U"], decks: ["French"]},
  {character: "Ü", sequence: ['"', "U"], decks: ["German"]},
  {character: "ß", sequence: ["s", "s"], decks: ["German"]},
  {character: "à", sequence: ["`", "a"], decks: ["French"]},
  {character: "á", sequence: ["'", "a"], decks: ["Portuguese", "Spanish"]},
  {character: "â", sequence: ["^", "a"], decks: ["Portuguese", "French"]},
  {character: "ã", sequence: ["~", "a"], decks: ["Portuguese"]},
  {character: "ä", sequence: ['"', "a"], decks: ["German"]},
  {character: "æ", sequence: ["a", "e"], decks: ["French"]},
  {character: "ç", sequence: [",", "c"], decks: ["French", "Portuguese", "Spanish"]},
  {character: "è", sequence: ["`", "e"], decks: ["French"]},
  {character: "é", sequence: ["'", "e"], decks: ["French", "Portuguese", "Spanish"]},
  {character: "ê", sequence: ["^", "e"], decks: ["Portuguese", "French"]},
  {character: "ë", sequence: ['"', "e"], decks: ["French", "German"]},
  {character: "ì", sequence: ["`", "i"], decks: ["French"]},
  {character: "í", sequence: ["'", "i"], decks: ["Portuguese", "Spanish"]},
  {character: "î", sequence: ["^", "i"], decks: ["French"]},
  {character: "ï", sequence: ['"', "i"], decks: ["French"]},
  {character: "ñ", sequence: ["~", "n"], decks: ["Spanish"]},
  {character: "ò", sequence: ["`", "o"], decks: ["French"]},
  {character: "ó", sequence: ["'", "o"], decks: ["Portuguese", "Spanish"]},
  {character: "ô", sequence: ["^", "o"], decks: ["Portuguese", "French"]},
  {character: "õ", sequence: ["~", "o"], decks: ["Portuguese"]},
  {character: "ö", sequence: ['"', "o"], decks: ["German"]},
  {character: "÷", sequence: [":", "-"], decks: ["Math"]},
  {character: "ù", sequence: ["`", "u"], decks: ["French"]},
  {character: "ú", sequence: ["'", "u"], decks: ["Portuguese", "Spanish"]},
  {character: "û", sequence: ["^", "u"], decks: ["French"]},
  {character: "ü", sequence: ['"', "u"], decks: ["German"]},
  {character: "Œ", sequence: ["O", "E"], decks: ["French"]},
  {character: "œ", sequence: ["o", "e"], decks: ["French"]},
  {character: "•", sequence: [".", "="], decks: ["Symbols"]},
  {character: "…", sequence: [".", "."], decks: ["Symbols"]},
  {character: "₤", sequence: ["=", "L"], decks: ["Currencies"]},
  {character: "€", sequence: ["=", "e"], decks: ["Currencies"]},
  {character: "™", sequence: ["t", "m"], decks: ["Symbols"]},
  {character: "←", sequence: ["<", "-"], decks: ["Arrows"]},
  {character: "↑", sequence: ["^", "|"], decks: ["Arrows"]},
  {character: "→", sequence: ["-", ">"], decks: ["Arrows"]},
  {character: "↓", sequence: ["v", "|"], decks: ["Arrows"]},
  {character: "⇐", sequence: ["=", "<"], decks: ["Arrows"]},
  {character: "⇑", sequence: ["=", "^"], decks: ["Arrows"]},
  {character: "⇒", sequence: ["=", ">"], decks: ["Arrows"]},
  {character: "∞", sequence: ["8", "8"], decks: ["Math"]},
  {character: "≠", sequence: ["/", "="], decks: ["Math"]},
  {character: "≤", sequence: ["<", "="], decks: ["Math"]},
  {character: "≥", sequence: [">", "="], decks: ["Math"]},
  {character: "♩", sequence: ["#", "q"], decks: ["Music"]},
  {character: "♪", sequence: ["#", "e"], decks: ["Music"]},
  {character: "♫", sequence: ["#", "E"], decks: ["Music"]},
  {character: "♬", sequence: ["#", "S"], decks: ["Music"]},
  {character: "♭", sequence: ["#", "b"], decks: ["Music"]},
  {character: "♮", sequence: ["#", "f"], decks: ["Music"]},
  {character: "♯", sequence: ["#", "#"], decks: ["Music"]},
];

export const allDecks = Array.from(
  new Set(symbolsList.flatMap((symbol) => symbol.decks)),
).sort();

export const shuffleArray = (array: CharacterData[]): CharacterData[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export const symbolsInDecks = (enabledDecks: ReadonlySet<DeckName>) =>
  symbolsList.filter((symbol) =>
    symbol.decks.some((deck) => enabledDecks.has(deck)),
  );
