const BASE_URL = "http://localhost:88/api/v1";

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
    window.location.href = "/login";
  }

  return response;
};

