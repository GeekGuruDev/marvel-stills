import { CheckCircle2, Film, Search, XCircle } from "lucide-react";

function GuessInput() {
  const showSuggestions = false; // Placeholder for autocomplete dropdown state
  interface Movie {
    id: string;
    title: string;
    director: string;
    year: number;
    funFact: string;
  }
  const suggestions: { id: string; title: string }[] = []; // Placeholder for autocomplete suggestions
  const isCorrect = null; // Placeholder for guess result state
  const movie: Movie = {
    id: "1",
    title: "Example Movie",
    director: "Example Director",
    year: 2020,
    funFact: "This is an example fun fact.",
  };

  return (
    <div className="mx-auto max-w-3xl">
      {isCorrect === null ? (
        <div className="relative z-20 my-2 space-y-6">
          <div className="relative flex items-center">
            <Search className="absolute left-4 h-5 w-5 text-gray-500" />
            <input
              type="text"
              // value={guess}
              defaultValue=""
              // onChange={(e) => {
              //   setGuess(e.target.value);
              //   setShowSuggestions(true);
              // }}
              // onFocus={() => setShowSuggestions(true)}
              placeholder="Search movie titles..."
              className="focus:ring-marvel-red/50 focus:border-marvel-red font-inter w-full rounded-sm border border-white/10 bg-white/5 py-4 pr-32 pl-12 text-white placeholder-gray-500 transition-all focus:ring-2 focus:outline-none"
            />
            <button
              // onClick={handleGuessSubmit}
              className="bg-marvel-red hover-text-marvel-white/80 hover:bg-marvel-red/80 absolute right-2 rounded-sm px-6 py-2 font-bold text-white transition-colors"
            >
              GUESS
            </button>
          </div>

          {/* Autocomplete Dropdown */}
          {showSuggestions && suggestions.length > 0 && (
            <div className="bg-marvel-darkgray absolute top-full right-0 left-0 z-50 mt-2 overflow-hidden rounded-xl border border-white/10 shadow-2xl shadow-white">
              {suggestions.map((s) => (
                <button
                  key={s.id}
                  // onClick={() => selectSuggestion(s.title)}
                  className="hover:text-gold flex w-full items-center gap-3 border-b border-white/5 px-6 py-3 text-left text-gray-300 transition-colors last:border-0 hover:bg-white/5"
                >
                  <Film className="h-4 w-4" />
                  {s.title}
                </button>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="animate-fade-in-up space-y-8">
          {/* Result Banner */}
          <div
            className={`flex flex-col items-center justify-center rounded-xl border p-8 ${isCorrect ? "border-green-500/30 bg-green-900/20" : "border-crimson/30 bg-red-600/10"}`}
          >
            {isCorrect ? (
              <>
                <CheckCircle2 className="mb-4 h-16 w-16 text-green-500" />
                <h2 className="font-bebas text-5xl tracking-wider text-white">
                  Correct Answer
                </h2>
                <p className="font-inter mt-2 text-green-400">
                  You know your cinema.
                </p>
              </>
            ) : (
              <>
                <XCircle className="text-crimson mb-4 h-16 w-16" />
                <h2 className="font-bebas text-crimson text-5xl tracking-wider">
                  Incorrect
                </h2>
                <p className="font-inter mt-2 text-gray-400">
                  The correct movie was{" "}
                  <span className="text-gold font-bold">{movie.title}</span>.
                </p>
                <button
                  // onClick={() => setIsCorrect(null)}
                  className="mt-6 text-sm text-gray-400 underline hover:text-white"
                >
                  Try Again
                </button>
              </>
            )}
          </div>

          {/* Reveal Card (Metadata) */}
          <div className="glass-panel border-gold relative overflow-hidden rounded-xl border-l-4 p-8">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Film className="h-32 w-32 text-white" />
            </div>

            <h1 className="font-bebas mb-6 text-6xl leading-none text-white">
              {movie.title}
            </h1>

            <div className="mb-8 grid grid-cols-1 gap-8 md:grid-cols-2">
              <div>
                <h4 className="text-gold mb-1 text-sm font-bold tracking-widest uppercase">
                  Director
                </h4>
                <p className="font-inter text-2xl text-gray-200">
                  {movie.director}
                </p>
              </div>
              <div>
                <h4 className="text-gold mb-1 text-sm font-bold tracking-widest uppercase">
                  Year
                </h4>
                <p className="font-inter text-2xl text-gray-200">
                  {movie.year}
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-white/5 bg-white/5 p-6">
              <h4 className="text-gold mb-2 flex items-center gap-2 text-xs font-bold tracking-widest uppercase">
                <span className="h-2 w-2 rounded-full bg-red-600"></span>
                Fun Fact
              </h4>
              <p className="font-inter leading-relaxed text-gray-300 italic">
                {movie.funFact}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default GuessInput;
