import { useEffect, useMemo, useState } from "react";
import API from "../api/api";

export default function Dashboard() {
  const [flashcards, setFlashcards] = useState([]);
  const [search, setSearch] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState("All");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    question: "",
    answer: "",
    deck: "",
    difficulty: "Medium",
  });

  async function fetchFlashcards() {
    try {
      setLoading(true);
      const res = await API.get("/flashcards");
      setFlashcards(res.data);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to load flashcards");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchFlashcards();
  }, []);

  function resetForm() {
    setForm({
      question: "",
      answer: "",
      deck: "",
      difficulty: "Medium",
    });
    setEditingId(null);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!form.question.trim() || !form.answer.trim() || !form.deck.trim()) {
      alert("Question, answer, and deck are required.");
      return;
    }

    try {
      if (editingId) {
        await API.put(`/flashcards/${editingId}`, form);
      } else {
        await API.post("/flashcards", form);
      }

      resetForm();
      fetchFlashcards();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to save flashcard");
    }
  }

  function startEdit(card) {
    setEditingId(card._id);
    setForm({
      question: card.question,
      answer: card.answer,
      deck: card.deck,
      difficulty: card.difficulty,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function deleteFlashcard(id) {
    const confirmed = confirm("Are you sure you want to delete this flashcard?");
    if (!confirmed) return;

    try {
      await API.delete(`/flashcards/${id}`);
      fetchFlashcards();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete flashcard");
    }
  }

  const filteredFlashcards = useMemo(() => {
    return flashcards.filter((card) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        card.question.toLowerCase().includes(searchValue) ||
        card.answer.toLowerCase().includes(searchValue) ||
        card.deck.toLowerCase().includes(searchValue);

      const matchesDifficulty =
        difficultyFilter === "All" || card.difficulty === difficultyFilter;

      return matchesSearch && matchesDifficulty;
    });
  }, [flashcards, search, difficultyFilter]);

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <section className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-3xl p-8 mb-8 shadow-xl">
        <h1 className="text-4xl font-bold mb-2">Flashcard Dashboard</h1>
        <p className="text-blue-100">
          Create, manage, search, and edit your personal flashcard library.
        </p>
      </section>

      <section className="grid md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-2xl shadow p-5">
          <p className="text-slate-500">Total Cards</p>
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
          <p className="text-slate-500">Current Filter</p>
          <h2 className="text-3xl font-bold text-slate-900">
            {difficultyFilter}
          </h2>
        </div>
      </section>

      <section className="bg-white rounded-3xl shadow-xl p-6 mb-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">
          {editingId ? "Edit Flashcard" : "Create Flashcard"}
        </h2>

        <form onSubmit={handleSubmit} className="grid gap-4">
          <input
            className="border border-slate-300 rounded-xl px-4 py-3"
            placeholder="Question"
            value={form.question}
            onChange={(e) => setForm({ ...form, question: e.target.value })}
          />

          <textarea
            className="border border-slate-300 rounded-xl px-4 py-3 min-h-24"
            placeholder="Answer"
            value={form.answer}
            onChange={(e) => setForm({ ...form, answer: e.target.value })}
          />

          <div className="grid md:grid-cols-2 gap-4">
            <input
              className="border border-slate-300 rounded-xl px-4 py-3"
              placeholder="Deck / Topic"
              value={form.deck}
              onChange={(e) => setForm({ ...form, deck: e.target.value })}
            />

            <select
              className="border border-slate-300 rounded-xl px-4 py-3"
              value={form.difficulty}
              onChange={(e) =>
                setForm({ ...form, difficulty: e.target.value })
              }
            >
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>

          <div className="flex gap-3">
            <button className="bg-blue-600 text-white px-5 py-3 rounded-xl font-semibold hover:bg-blue-700">
              {editingId ? "Update Flashcard" : "Create Flashcard"}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="bg-slate-200 text-slate-800 px-5 py-3 rounded-xl font-semibold hover:bg-slate-300"
              >
                Cancel Edit
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="bg-white rounded-3xl shadow-xl p-6 mb-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">
          Search and Filter
        </h2>

        <div className="grid md:grid-cols-2 gap-4">
          <input
            className="border border-slate-300 rounded-xl px-4 py-3"
            placeholder="Live search by question, answer, or deck"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="border border-slate-300 rounded-xl px-4 py-3"
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value)}
          >
            <option value="All">All Difficulties</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-slate-900 mb-4">
          Your Flashcards
        </h2>

        {loading ? (
          <p className="text-slate-500">Loading flashcards...</p>
        ) : filteredFlashcards.length === 0 ? (
          <div className="bg-white border border-dashed border-slate-300 rounded-3xl p-8 text-center text-slate-500">
            No flashcards found. Try changing your filters or create a new card.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredFlashcards.map((card) => (
              <article
                key={card._id}
                className="bg-white rounded-3xl shadow p-6 border border-slate-100"
              >
                <div className="mb-4">
                  <span className="inline-block text-xs font-semibold bg-blue-100 text-blue-700 px-3 py-1 rounded-full mb-3">
                    {card.difficulty}
                  </span>

                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    {card.question}
                  </h3>

                  <p className="text-slate-600 mb-3">
                    <strong>Answer:</strong> {card.answer}
                  </p>

                  <p className="text-sm text-slate-500">
                    <strong>Deck:</strong> {card.deck}
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => startEdit(card)}
                    className="flex-1 bg-slate-900 text-white py-2 rounded-xl hover:bg-slate-700"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteFlashcard(card._id)}
                    className="flex-1 bg-red-600 text-white py-2 rounded-xl hover:bg-red-700"
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}