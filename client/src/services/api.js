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

function normalizeInterview(interview) {
  const populatedApp =
    interview.applicationId && typeof interview.applicationId === "object"
      ? interview.applicationId
      : null;

  return {
    ...interview,
    id: interview._id || interview.id,
    applicationId: populatedApp
      ? populatedApp._id || populatedApp.id
      : interview.applicationId,
    companyName: populatedApp?.companyName || interview.companyName || "",
    jobTitle: populatedApp?.jobTitle || interview.jobTitle || "",
    interviewDate: interview.interviewDate
      ? new Date(interview.interviewDate).toISOString().split("T")[0]
      : "",
  };
}

export async function fetchInterviews() {
  const data = await request("/interviews");
  return data.map(normalizeInterview);
}

export async function createInterview(interviewData) {
  const data = await request("/interviews", {
    method: "POST",
    body: JSON.stringify(interviewData),
  });
  return normalizeInterview(data);
}

export async function updateInterview(id, interviewData) {
  const data = await request(`/interviews/${id}`, {
    method: "PUT",
    body: JSON.stringify(interviewData),
  });
  return normalizeInterview(data);
}

export async function deleteInterview(id) {
  return request(`/interviews/${id}`, {
    method: "DELETE",
  });
}
