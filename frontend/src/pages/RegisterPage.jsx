import { useState } from "react";
import { api } from "../api";
import { useAuth } from "../context/AuthContext";

export default function RegisterPage({ onSwitch }) {
  const { saveAuth } = useAuth();
  const [form, setForm] = useState({ userName: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const handleChange = (e) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    setBusy(true);
    try {
      const { token, user } = await api.register(form);
      saveAuth(token, user);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative z-10">
      <div className="w-full max-w-sm animate-fade-up">
        {/* Logo mark */}
        <div className="flex justify-center mb-8">
          <div
            className="w-12 h-12 rounded-xl amber-glow flex items-center justify-center"
            style={{ background: "#e8a020" }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2L3 7v10l9 5 9-5V7L12 2z"
                stroke="#0f0f0f"
                strokeWidth="2"
                strokeLinejoin="round"
                fill="rgba(0,0,0,0.15)"
              />
              <circle cx="12" cy="12" r="3" fill="#0f0f0f" />
            </svg>
          </div>
        </div>

        <h1 className="font-display text-3xl text-paper text-center mb-1">
          Create account
        </h1>
        <p className="text-mist text-sm text-center mb-8">
          Get started in seconds
        </p>

        <div className="card p-7">
          {error && (
            <div
              className="mb-5 px-4 py-3 rounded-lg bg-red-900/20 border border-red-700/30
                            text-red-400 text-sm animate-fade-in"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="block text-xs font-medium text-mist mb-1.5 uppercase tracking-wider">
                Username
              </label>
              <input
                name="userName"
                type="text"
                required
                minLength={3}
                maxLength={20}
                placeholder="johndoe"
                value={form.userName}
                onChange={handleChange}
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-mist mb-1.5 uppercase tracking-wider">
                Email
              </label>
              <input
                name="email"
                type="email"
                required
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-mist mb-1.5 uppercase tracking-wider">
                Password
              </label>
              <input
                name="password"
                type="password"
                required
                minLength={6}
                placeholder="Min. 6 characters"
                value={form.password}
                onChange={handleChange}
                className="input-field"
              />
              {/* Strength bar */}
              <StrengthBar password={form.password} />
            </div>

            <button type="submit" disabled={busy} className="btn-primary mt-2">
              {busy ? (
                <>
                  <Spinner /> Creating account…
                </>
              ) : (
                "Create account"
              )}
            </button>
          </form>
        </div>

        <p className="text-center text-mist text-sm mt-6">
          Already have an account?{" "}
          <button
            onClick={onSwitch}
            className="text-amber hover:text-amber-light font-medium transition-colors"
          >
            Sign in
          </button>
        </p>
      </div>
    </div>
  );
}

function StrengthBar({ password }) {
  const len = password.length;
  const score = len === 0 ? 0 : len < 6 ? 1 : len < 10 ? 2 : 3;
  const colors = ["", "#ef4444", "#e8a020", "#22c55e"];
  const labels = ["", "Weak", "Fair", "Strong"];
  return (
    <div className="mt-2 flex items-center gap-2">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="h-1 flex-1 rounded-full transition-all duration-300"
          style={{ background: score >= i ? colors[score] : "#333" }}
        />
      ))}
      {score > 0 && (
        <span className="text-xs font-medium" style={{ color: colors[score] }}>
          {labels[score]}
        </span>
      )}
    </div>
  );
}

function Spinner() {
  return (
    <svg
      className="animate-spin"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
    >
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="3"
        opacity="0.3"
      />
      <path
        d="M12 2a10 10 0 0 1 10 10"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
