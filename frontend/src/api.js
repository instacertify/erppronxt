import { messageFromBody } from "./form-data";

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
  let response;
  try {
    response = await fetch(path, { credentials: "include", ...options, headers });
  } catch (cause) {
    const error = new Error("The site did not answer. Check the connection and try again.");
    error.status = 0;
    error.cause = cause;
    throw error;
  }
  const text = await response.text();
  let body = {};
  if (text) {
    try {
      body = JSON.parse(text);
    } catch {
      body = {};
    }
  }
  if (!response.ok) {
    const error = new Error(messageFromBody(body, response.status));
    error.status = response.status;
    throw error;
  }
  return body;
}

export function listDocs(doctype, fields, start = 0, limit = 50, filters, orderBy = "modified desc") {
  const params = new URLSearchParams({
    fields: JSON.stringify(fields),
    limit_page_length: String(limit),
    limit_start: String(start),
    order_by: orderBy,
  });
  if (filters) params.set("filters", JSON.stringify(filters));
  return request(`/api/resource/${encodeURIComponent(doctype)}?${params}`).then(
    (body) => body.data || []
  );
}

export function countDocs(doctype, filters) {
  const params = new URLSearchParams({ doctype });
  if (filters && Object.keys(filters).length) params.set("filters", JSON.stringify(filters));
  return request(`/api/method/frappe.client.get_count?${params}`).then((body) => {
    const count = Number(body.message);
    if (!Number.isFinite(count)) throw new Error("The site did not return a count.");
    return count;
  });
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
