import { useEffect, useMemo, useState } from "react";
import API from "../api/api";

export default function Study() {
  const [flashcards, setFlashcards] = useState([]);
  const [history, setHistory] = useState([]);
  const [revealedId, setRevealedId] = useState(null);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  async function fetchFlashcards() {
    try {
      const res = await API.get("/flashcards");
      setFlashcards(res.data);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to load flashcards");
    }
  }

  async function fetchHistory() {
    try {
      const res = await API.get("/history/me");
      setHistory(res.data);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to load study history");
    }
  }

  useEffect(() => {
    fetchFlashcards();
    fetchHistory();
  }, []);

  const filteredFlashcards = useMemo(() => {
    return flashcards.filter((card) => {
      const value = search.toLowerCase();

      return (
        card.question.toLowerCase().includes(value) ||
        card.answer.toLowerCase().includes(value) ||
        card.deck.toLowerCase().includes(value)
      );
    });
  }, [flashcards, search]);

  async function markAsStudied(cardId) {
    try {
      await API.post(`/flashcards/${cardId}/study`);
      setMessage("Study history saved successfully.");
      setRevealedId(null);
      fetchHistory();

      setTimeout(() => {
        setMessage("");
      }, 2500);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to save study history");
    }
  }

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <section className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white rounded-3xl p-8 mb-8 shadow-xl">
        <h1 className="text-4xl font-bold mb-2">Study Mode</h1>
        <p className="text-indigo-100">
          Reveal answers, mark cards as studied, and build your learning history.
        </p>
      </section>

      {message && (
        <div className="mb-6 bg-green-100 text-green-800 px-5 py-3 rounded-2xl border border-green-200">
          {message}
        </div>
      )}

      <section className="grid md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-2xl shadow p-5">
          <p className="text-slate-500">Cards Available</p>
          <h2 className="text-3xl font-bold text-slate-900">
            {flashcards.length}
          </h2>
        </div>

        <div className="bg-white rounded-2xl shadow p-5">
          <p className="text-slate-500">Visible Cards</p>
          <h2 className="text-3xl font-bold text-slate-900">
            {filteredFlashcards.length}
          </h2>
        </div>

        <div className="bg-white rounded-2xl shadow p-5">
          <p className="text-slate-500">Study Records</p>
          <h2 className="text-3xl font-bold text-slate-900">
            {history.length}
          </h2>
        </div>
      </section>

      <section className="bg-white rounded-3xl shadow-xl p-6 mb-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">
          Search Flashcards
        </h2>

        <input
          className="w-full border border-slate-300 rounded-xl px-4 py-3"
          placeholder="Live search by question, answer, or deck"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">
          Flashcards
        </h2>

        {filteredFlashcards.length === 0 ? (
          <div className="bg-white border border-dashed border-slate-300 rounded-3xl p-8 text-center text-slate-500">
            No flashcards available. Create some in the dashboard first.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredFlashcards.map((card) => (
              <article
                key={card._id}
                className="bg-white rounded-3xl shadow p-6 border border-slate-100"
              >
                <span className="inline-block text-xs font-semibold bg-purple-100 text-purple-700 px-3 py-1 rounded-full mb-3">
                  {card.difficulty}
                </span>

                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {card.question}
                </h3>

                {revealedId === card._id ? (
                  <div className="bg-indigo-50 text-indigo-900 p-4 rounded-2xl mb-4">
                    <strong>Answer:</strong> {card.answer}
                  </div>
                ) : (
                  <div className="bg-slate-100 text-slate-500 p-4 rounded-2xl mb-4">
                    Answer hidden. Click reveal to study.
                  </div>
                )}

                <p className="text-sm text-slate-500 mb-4">
                  <strong>Deck:</strong> {card.deck}
                </p>

                <div className="flex gap-2">
                  <button
                    onClick={() => setRevealedId(card._id)}
                    className="flex-1 bg-slate-900 text-white py-2 rounded-xl hover:bg-slate-700"
                  >
                    Reveal
                  </button>

                  <button
                    onClick={() => markAsStudied(card._id)}
                    className="flex-1 bg-green-600 text-white py-2 rounded-xl hover:bg-green-700"
                  >
                    Studied
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="bg-white rounded-3xl shadow-xl p-6">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">
          Your Learning History
        </h2>

        {history.length === 0 ? (
          <p className="text-slate-500">No study history yet.</p>
        ) : (
          <div className="grid gap-3">
            {history.map((item) => (
              <div
                key={item._id}
                className="border border-slate-200 rounded-2xl p-4"
              >
                <p className="font-semibold text-slate-900">
                  {item.flashcard?.question || "Deleted flashcard"}
                </p>

                <p className="text-sm text-slate-500">
                  Deck: {item.flashcard?.deck || "N/A"} | Result:{" "}
                  {item.result}
                </p>

                <p className="text-sm text-slate-400">
                  {new Date(item.createdAt).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}