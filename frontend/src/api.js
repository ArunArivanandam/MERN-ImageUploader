const BASE = "http://localhost:3000/api/users";

const authHeaders = (token) => ({
  Authorization: `Bearer ${token}`,
});

async function request(url, options = {}) {
  const res = await fetch(url, options);
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Request failed");
  return data;
}

export const api = {
  register: (body) =>
    request(`${BASE}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),

  login: (body) =>
    request(`${BASE}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),

  logout: (token) =>
    request(`${BASE}/logout`, {
      method: "POST",
      headers: authHeaders(token),
    }),

  getMe: (token) =>
    request(`${BASE}/me`, {
      headers: authHeaders(token),
    }),

  uploadAvatar: (token, file) => {
    const form = new FormData();
    form.append("avatar", file);
    return request(`${BASE}/me/avatar`, {
      method: "POST",
      headers: authHeaders(token),
      body: form,
    });
  },
};
