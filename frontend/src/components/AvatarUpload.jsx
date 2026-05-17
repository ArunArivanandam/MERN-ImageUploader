import { useRef, useState } from "react";
import { api } from "../api";
import { useAuth } from "../context/AuthContext";

const BASE = "http://localhost:3000";

export default function AvatarUpload() {
  const { user, token, updateUser } = useAuth();
  const inputRef = useRef(null);
  const [preview, setPreview] = useState(
    user?.avatar ? `${BASE}${user.avatar}` : null,
  );
  const [status, setStatus] = useState("idle"); // idle | uploading | success | error
  const [error, setError] = useState("");
  const [pendingFile, setPendingFile] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file));
    setPendingFile(file);
    setStatus("idle");
    setError("");
  };

  const handleUpload = async () => {
    if (!pendingFile) return;
    setStatus("uploading");
    setError("");
    try {
      const data = await api.uploadAvatar(token, pendingFile);
      updateUser(data.user);
      setPreview(`${BASE}${data.avatar}?t=${Date.now()}`);
      setPendingFile(null);
      setStatus("success");
      if (inputRef.current) inputRef.current.value = "";
    } catch (err) {
      setStatus("error");
      setError(err.message);
    }
  };

  const handleCancel = () => {
    setPreview(user?.avatar ? `${BASE}${user.avatar}` : null);
    setPendingFile(null);
    setStatus("idle");
    setError("");
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Avatar ring */}
      <div
        className="relative cursor-pointer group"
        onClick={() => inputRef.current?.click()}
        title="Click to change photo"
      >
        <div
          className="w-28 h-28 rounded-full overflow-hidden flex items-center justify-center"
          style={{
            background: "#252525",
            boxShadow:
              "0 0 0 3px #e8a020, 0 0 0 5px #181818, 0 8px 32px rgba(0,0,0,0.5)",
          }}
        >
          {preview ? (
            <img
              src={preview}
              alt="avatar"
              className="w-full h-full object-cover"
            />
          ) : (
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="8" r="4" fill="#555" />
              <path
                d="M4 20c0-4 3.6-7 8-7s8 3 8 7"
                stroke="#555"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          )}
        </div>

        {/* Camera overlay */}
        <div
          className="absolute inset-0 rounded-full bg-black/50 opacity-0 group-hover:opacity-100
                        transition-opacity flex items-center justify-center"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"
              stroke="white"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <circle cx="12" cy="13" r="4" stroke="white" strokeWidth="2" />
          </svg>
        </div>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={handleFileChange}
      />

      {/* Pending upload actions */}
      {pendingFile && status !== "success" && (
        <div className="flex gap-2 animate-fade-in">
          <button
            onClick={handleUpload}
            disabled={status === "uploading"}
            className="px-4 py-1.5 rounded-lg text-sm font-medium transition-all
                       disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ background: "#e8a020", color: "#0f0f0f" }}
          >
            {status === "uploading" ? "Uploading…" : "Save photo"}
          </button>
          <button
            onClick={handleCancel}
            className="btn-ghost text-sm px-4 py-1.5"
          >
            Cancel
          </button>
        </div>
      )}

      {/* Feedback */}
      {status === "success" && (
        <p className="text-green-400 text-xs font-medium animate-fade-in">
          ✓ Photo updated
        </p>
      )}
      {status === "error" && (
        <p className="text-red-400 text-xs font-medium animate-fade-in">
          {error}
        </p>
      )}

      {!pendingFile && (
        <p className="text-mist text-xs">
          Click photo to change · JPEG, PNG, WebP · max 5 MB
        </p>
      )}
    </div>
  );
}
