import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import AvatarUpload from "../components/AvatarUpload";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    await logout();
  };

  const joinedDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "—";

  return (
    <div className="min-h-screen relative z-10">
      {/* Top bar */}
      <header className="border-b border-white/5 bg-carbon/80 backdrop-blur-sm sticky top-0 z-20">
        <div className="max-w-4xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ background: "#e8a020" }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2L3 7v10l9 5 9-5V7L12 2z"
                  stroke="#0f0f0f"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                  fill="rgba(0,0,0,0.15)"
                />
              </svg>
            </div>
            <span className="font-display text-paper text-lg">Vaulted</span>
          </div>

          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="btn-ghost text-sm gap-1.5 px-3 py-1.5"
          >
            {loggingOut ? (
              "Signing out…"
            ) : (
              <>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <polyline
                    points="16 17 21 12 16 7"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <line
                    x1="21"
                    y1="12"
                    x2="9"
                    y2="12"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
                Sign out
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="animate-fade-up">
          <h1 className="font-display text-4xl text-paper mb-1">
            Hello, {user?.userName} 👋
          </h1>
          <p className="text-mist mb-10">Here's your profile overview</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* ── Avatar card ── */}
            <div className="card p-8 flex flex-col items-center gap-2">
              <AvatarUpload />
              <p className="font-medium text-paper mt-2">{user?.userName}</p>
              <span
                className="text-xs px-3 py-0.5 rounded-full font-medium"
                style={{
                  background:
                    user?.role === "admin"
                      ? "rgba(232,160,32,0.15)"
                      : "rgba(255,255,255,0.06)",
                  color: user?.role === "admin" ? "#e8a020" : "#9a9a9a",
                }}
              >
                {user?.role}
              </span>
            </div>

            {/* ── Details card ── */}
            <div className="card p-7 md:col-span-2 flex flex-col justify-between gap-6">
              <div>
                <h2 className="font-display text-xl text-paper mb-5">
                  Account details
                </h2>
                <div className="flex flex-col gap-5">
                  <InfoRow label="Email" value={user?.email} />
                  <InfoRow label="Username" value={user?.userName} />
                  <InfoRow label="Role" value={user?.role} />
                  <InfoRow label="Member since" value={joinedDate} />
                  <InfoRow label="Account ID" value={user?._id} mono />
                </div>
              </div>

              {/* Status badge */}
              <div className="flex items-center gap-2 pt-4 border-t border-white/5">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs text-mist">Session active</span>
              </div>
            </div>
          </div>

          {/* Stats strip */}
          <div className="grid grid-cols-3 gap-4 mt-6">
            {[
              { label: "Status", value: "Active" },
              { label: "Auth", value: "JWT" },
              { label: "Storage", value: "WebP" },
            ].map(({ label, value }) => (
              <div key={label} className="card px-5 py-4 text-center">
                <p className="text-xs text-mist uppercase tracking-widest mb-1">
                  {label}
                </p>
                <p className="font-medium text-paper">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

function InfoRow({ label, value, mono }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
      <span className="text-xs text-mist uppercase tracking-wider w-28 shrink-0">
        {label}
      </span>
      <span
        className={`text-paper text-sm break-all ${mono ? "font-mono text-xs text-mist" : ""}`}
      >
        {value || "—"}
      </span>
    </div>
  );
}
