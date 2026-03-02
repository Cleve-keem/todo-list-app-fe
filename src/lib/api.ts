const BASE_URL = "http://localhost:88";

export const api = async (endpoint: string, options: any = {}) => {
  const token = localStorage.getItem("todo_token");

  const headers = {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (response.status === 401) {
    // Optional: Redirect to login if token expires
    window.location.href = "/login";
  }

  return response;
};
