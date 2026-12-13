function csrfToken() {
  const match = document.cookie.match(/(?:^|; )csrf_token=([^;]+)/);
  return match ? decodeURIComponent(match[1]) : "";
}

async function request(path, options = {}) {
  const headers = {
    Accept: "application/json",
    ...(options.body ? { "Content-Type": "application/json" } : {}),
    ...options.headers,
  };
  const token = csrfToken();
  if (token && options.method && options.method !== "GET") {
    headers["X-Frappe-CSRF-Token"] = token;
  }
  const response = await fetch(path, {
    credentials: "include",
    ...options,
    headers,
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(body.exc_type || body.message || "Request failed");
    error.status = response.status;
    throw error;
  }
  return body;
}

export function listDocs(doctype, fields) {
  const params = new URLSearchParams({
    fields: JSON.stringify(fields),
    limit_page_length: "50",
    order_by: "modified desc",
  });
  return request(`/api/resource/${encodeURIComponent(doctype)}?${params}`).then(
    (body) => body.data || []
  );
}

export function getDoc(doctype, name) {
  return request(
    `/api/resource/${encodeURIComponent(doctype)}/${encodeURIComponent(name)}`
  ).then((body) => body.data);
}

export function createDoc(doctype, values) {
  return request(`/api/resource/${encodeURIComponent(doctype)}`, {
    method: "POST",
    body: JSON.stringify(values),
  }).then((body) => body.data);
}

export function saveDoc(doctype, name, values) {
  return request(
    `/api/resource/${encodeURIComponent(doctype)}/${encodeURIComponent(name)}`,
    { method: "PUT", body: JSON.stringify(values) }
  ).then((body) => body.data);
}

export function sessionUser() {
  return request("/api/method/frappe.auth.get_logged_user").then((body) => body.message);
}
