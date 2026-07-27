import { useState, useEffect } from "react";
import { RefreshCw, Heart, Trash2 } from "lucide-react";


export default function QuoteGeneratorApp() {
  const [quote, setQuote] = useState(null); // { quote, author } or null
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Lazy initializer: this function only runs ONCE, on first render,
  // to read whatever was saved in localStorage last time.
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favoriteQuotes");
    return saved ? JSON.parse(saved) : [];
  });

  // --- Fetch a random quote from the API ---
  const fetchQuote = async () => {
    setLoading(true);
    setError(null);

    try {
      const res =  await fetch("https://dummyjson.com/quotes/random");
      if (!res.ok) throw new Error("Something went wrong fetching a quote.");
      const data = await res.json();
      setQuote({ text: data.quote, author: data.author });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Effect #1: run fetchQuote once, right when the component mounts.
 
  useEffect(() => {
    fetchQuote();
  }, []);

  // Effect #2: whenever `favorites` changes (add or remove), write
  // the updated array back to localStorage so it persists on refresh.
  useEffect(() => {
    localStorage.setItem("favoriteQuotes", JSON.stringify(favorites));
  }, [favorites]);

  const isFavorited =
    quote && favorites.some((fav) => fav.text === quote.text);

  const toggleFavorite = () => {
    if (!quote) return;

    if (isFavorited) {
      setFavorites((prev) => prev.filter((fav) => fav.text !== quote.text));
    } else {
      setFavorites((prev) => [...prev, quote]);
    }
  };

  const removeFavorite = (text) => {
    setFavorites((prev) => prev.filter((fav) => fav.text !== text));
  };

  return (
  <div className="min-h-screen w-full flex items-center justify-center bg-gray-900 p-4">
    <div className="w-full max-w-2xl rounded-3xl bg-gray-800 backdrop-blur-xl border border-white/20 shadow-2xl p-8">

      <p className="text-center uppercase tracking-[0.4em] text-purple-300 text-xs mb-3">
        React Hooks Practice
      </p>

      <h1 className="text-5xl font-extrabold text-center text-white mb-10">
        ✨ Quote Generator
      </h1>

      <div className="min-h-[180px] flex flex-col justify-center items-center text-center">

        {loading && (
          <p className="text-gray-300 animate-pulse">
            Fetching quote...
          </p>
        )}

        {!loading && error && (
          <p className="text-red-400">
            {error}
          </p>
        )}

        {!loading && !error && quote && (
          <>
            <p className="text-3xl text-white leading-relaxed italic font-light">
              ❝ {quote.text} ❞
            </p>

            <p className="mt-5 text-purple-300 text-lg font-semibold">
              — {quote.author}
            </p>
          </>
        )}
      </div>

      <div className="flex justify-center gap-4 mt-10 mb-10">

        <button
          onClick={fetchQuote}
          disabled={loading}
          className="flex items-center gap-2 bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-3 rounded-xl text-white font-semibold hover:scale-105 transition duration-300 shadow-lg"
        >
          <RefreshCw
            size={18}
            className={loading ? "animate-spin" : ""}
          />
          New Quote
        </button>

        <button
          onClick={toggleFavorite}
          disabled={!quote || loading}
          className={`w-12 h-12 rounded-xl flex items-center justify-center transition duration-300 ${
            isFavorited
              ? "bg-pink-600 text-white scale-110"
              : "bg-white/10 text-white hover:bg-pink-600 hover:scale-110"
          }`}
        >
          <Heart
            size={20}
            fill={isFavorited ? "currentColor" : "none"}
          />
        </button>

      </div>

      <div>

        <h2 className="text-center text-white text-lg font-semibold mb-4">
          ❤️ Favorites ({favorites.length})
        </h2>

        {favorites.length === 0 ? (

          <div className="text-center text-gray-400 py-8">
            No favorite quotes yet.
          </div>

        ) : (

          <div className="space-y-4 max-h-72 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-purple-500">

            {favorites.map((fav) => (

              <div
                key={fav.text}
                className="group bg-white/10 hover:bg-white/15 border border-white/10 rounded-2xl p-4 flex justify-between items-start transition-all duration-300"
              >

                <div className="flex-1">

                  <p className="text-white text-sm leading-6">
                    "{fav.text}"
                  </p>

                  <p className="text-purple-300 mt-2 text-sm">
                    — {fav.author}
                  </p>

                </div>

                <button
                  onClick={() => removeFavorite(fav.text)}
                  className="opacity-0 group-hover:opacity-100 transition text-gray-400 hover:text-red-500"
                >
                  <Trash2 size={18} />
                </button>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  </div>
);
}
