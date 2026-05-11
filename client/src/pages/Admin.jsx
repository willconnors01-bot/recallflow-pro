import { useEffect, useState } from "react";
import API from "../api/api";

export default function Admin() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState("");

  async function fetchAdminData() {
    try {
      const [statsRes, usersRes, historyRes] = await Promise.all([
        API.get("/admin/stats"),
        API.get("/admin/users"),
        API.get("/admin/history"),
      ]);

      setStats(statsRes.data);
      setUsers(usersRes.data);
      setHistory(historyRes.data);
      setError("");
    } catch (error) {
      setError(error.response?.data?.message || "Admin data failed to load");
    }
  }

  useEffect(() => {
    fetchAdminData();
  }, []);

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <section className="bg-gradient-to-br from-slate-900 to-blue-900 text-white rounded-3xl p-8 mb-8 shadow-xl">
        <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-slate-200">
          View platform users, flashcard activity, and learning history.
        </p>
      </section>

      {error && (
        <div className="bg-red-100 text-red-800 border border-red-200 rounded-2xl px-5 py-4 mb-6">
          {error}. You must be logged in as an admin to view this page.
        </div>
      )}

      {stats && (
        <section className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-2xl shadow p-5">
            <p className="text-slate-500">Total Users</p>
            <h2 className="text-3xl font-bold text-slate-900">
              {stats.users}
            </h2>
          </div>

          <div className="bg-white rounded-2xl shadow p-5">
            <p className="text-slate-500">Total Flashcards</p>
            <h2 className="text-3xl font-bold text-slate-900">
              {stats.cards}
            </h2>
          </div>

          <div className="bg-white rounded-2xl shadow p-5">
            <p className="text-slate-500">History Records</p>
            <h2 className="text-3xl font-bold text-slate-900">
              {stats.history}
            </h2>
          </div>
        </section>
      )}

      <section className="bg-white rounded-3xl shadow-xl p-6 mb-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">All Users</h2>

        {users.length === 0 ? (
          <p className="text-slate-500">No users found or admin access denied.</p>
        ) : (
          <div className="grid gap-3">
            {users.map((user) => (
              <div
                key={user._id}
                className="border border-slate-200 rounded-2xl p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3"
              >
                <div>
                  <p className="font-semibold text-slate-900">{user.name}</p>
                  <p className="text-sm text-slate-500">{user.email}</p>
                </div>

                <div className="flex gap-3 items-center">
                  <span
                    className={
                      user.role === "admin"
                        ? "bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full"
                        : "bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full"
                    }
                  >
                    {user.role}
                  </span>

                  <span className="text-xs text-slate-400">
                    Joined {new Date(user.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="bg-white rounded-3xl shadow-xl p-6">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">
          All Learning History
        </h2>

        {history.length === 0 ? (
          <p className="text-slate-500">
            No learning history found or admin access denied.
          </p>
        ) : (
          <div className="grid gap-3">
            {history.map((item) => (
              <div
                key={item._id}
                className="border border-slate-200 rounded-2xl p-4"
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-3">
                  <div>
                    <p className="font-semibold text-slate-900">
                      {item.flashcard?.question || "Deleted flashcard"}
                    </p>

                    <p className="text-sm text-slate-500">
                      User:{" "}
                      {item.user
                        ? `${item.user.name} (${item.user.email})`
                        : "Deleted user"}
                    </p>

                    <p className="text-sm text-slate-500">
                      Deck: {item.flashcard?.deck || "N/A"} | Difficulty:{" "}
                      {item.flashcard?.difficulty || "N/A"}
                    </p>
                  </div>

                  <div className="text-left md:text-right">
                    <span className="inline-block bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full mb-2">
                      {item.result}
                    </span>

                    <p className="text-xs text-slate-400">
                      {new Date(item.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}