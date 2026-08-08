const API_BASE_URL = "http://localhost:3001/api";

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  let data;

  try {
    data = await response.json();
  } catch {
    throw new Error("Server returned an invalid response");
  }

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
}

export const api = {
  health: () => request("/health"),

  calculateJourney: ({ origin, destination }) =>
    request("/journey/calculate", {
      method: "POST",
      body: JSON.stringify({
        origin,
        destination,
      }),
    }),
};