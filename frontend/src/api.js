const BASE_URL = "http://localhost:8000";

export async function fetchTasks(statusFilter) {
  let url = `${BASE_URL}/api/tasks/`;
  if (statusFilter && statusFilter !== "all") {
    url += `?status=${statusFilter}`;
  }

  const res = await fetch(url);
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || "Failed to load tasks.");
  }

  return data;
}

export async function createTask(task) {
  const res = await fetch(`${BASE_URL}/api/tasks/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(task),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(extractErrorMessage(data));
  }

  return data;
}

export async function updateTaskStatus(id, status) {
  const res = await fetch(`${BASE_URL}/api/tasks/${id}/`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(extractErrorMessage(data));
  }

  return data;
}

// DRF returns errors as { field: [messages] } or { error: "..." }, this just
// flattens whatever shape comes back into a single readable string.
function extractErrorMessage(data) {
  if (data.error) return data.error;

  const messages = Object.values(data).flat();
  return messages.length ? messages.join(" ") : "Something went wrong.";
}
