const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
}

function normalizeApplication(app) {
  return {
    ...app,
    id: app._id || app.id,
    applicationDate: app.applicationDate
      ? new Date(app.applicationDate).toISOString().split("T")[0]
      : "",
  };
}

export async function fetchApplications() {
  const data = await request("/applications");
  return data.map(normalizeApplication);
}

export async function createApplication(applicationData) {
  const data = await request("/applications", {
    method: "POST",
    body: JSON.stringify(applicationData),
  });
  return normalizeApplication(data);
}

export async function updateApplication(id, applicationData) {
  const data = await request(`/applications/${id}`, {
    method: "PUT",
    body: JSON.stringify(applicationData),
  });
  return normalizeApplication(data);
}

export async function deleteApplication(id) {
  return request(`/applications/${id}`, {
    method: "DELETE",
  });
}
