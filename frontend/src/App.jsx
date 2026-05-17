import { useState } from "react";
import { useAuth } from "./context/AuthContext";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import Dashboard from "./pages/Dashboard";

export default function App() {
  const { user, loading } = useAuth();
  const [view, setView] = useState("login"); // "login" | "register"

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div
            className="w-10 h-10 rounded-full border-2 border-t-transparent animate-spin"
            style={{ borderColor: "#e8a020 transparent #e8a020 #e8a020" }}
          />
          <p className="text-mist text-sm">Loading session…</p>
        </div>
      </div>
    );
  }

  if (user) return <Dashboard />;

  return view === "login" ? (
    <LoginPage onSwitch={() => setView("register")} />
  ) : (
    <RegisterPage onSwitch={() => setView("login")} />
  );
}
