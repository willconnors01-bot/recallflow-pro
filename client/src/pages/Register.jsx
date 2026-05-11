import { useContext, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/api";
import { AuthContext } from "../context/AuthContext";

export default function Register() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/register", form);
      login(res.data.token, res.data.user);
      navigate("/");
    } catch (error) {
      alert(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <main className="min-h-[80vh] flex items-center justify-center px-4">
      <section className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">
          Create account
        </h1>
        <p className="text-slate-500 mb-6">
          Start building your personal flashcard library.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            className="w-full border border-slate-300 rounded-xl px-4 py-3"
            placeholder="Name"
            required
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            className="w-full border border-slate-300 rounded-xl px-4 py-3"
            placeholder="Email"
            type="email"
            required
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <input
            className="w-full border border-slate-300 rounded-xl px-4 py-3"
            placeholder="Password"
            type="password"
            required
            minLength="6"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700">
            Register
          </button>
        </form>

        <p className="text-sm text-slate-500 mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 font-semibold">
            Login here
          </Link>
        </p>
      </section>
    </main>
  );
}