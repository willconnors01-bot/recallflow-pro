import { Link, NavLink } from "react-router-dom";

export default function Navbar({ user, logout }) {
  const linkClass = ({ isActive }) =>
    isActive
      ? "text-white bg-blue-600 px-4 py-2 rounded-xl"
      : "text-slate-600 hover:text-blue-600 px-4 py-2 rounded-xl";

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <Link to="/" className="text-2xl font-bold text-blue-700">
          RecallFlow Pro
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          {user ? (
            <>
              <NavLink to="/" className={linkClass}>
                Dashboard
              </NavLink>

              <NavLink to="/study" className={linkClass}>
                Study
              </NavLink>

              {user.role === "admin" && (
                <NavLink to="/admin" className={linkClass}>
                  Admin
                </NavLink>
              )}

              <span className="text-sm text-slate-500 px-2">
                {user.name} ({user.role})
              </span>

              <button
                onClick={logout}
                className="bg-slate-900 text-white px-4 py-2 rounded-xl hover:bg-slate-700"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={linkClass}>
                Login
              </NavLink>

              <NavLink to="/register" className={linkClass}>
                Register
              </NavLink>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}