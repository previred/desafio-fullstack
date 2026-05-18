const API_URL = "http://localhost:8080/api/users";

async function parseResponse(response) {
  if (response.status === 204) {
    return null;
  }

  const data = await response.json();
  if (!response.ok) {
    const message = data?.detail || "Error inesperado al consumir API";
    throw new Error(message);
  }

  return data;
}

export async function listUsers() {
  const response = await fetch(API_URL);
  return parseResponse(response);
}

export async function createUser(payload) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  return parseResponse(response);
}

export async function updateUser(id, payload) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  return parseResponse(response);
}

export async function deleteUser(id) {
  const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  return parseResponse(response);
}
