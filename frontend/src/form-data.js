export function clip(text) {
  return String(text || "")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 240);
}

export function readServerMessages(raw) {
  if (!raw) return "";
  let items = raw;
  if (typeof raw === "string") {
    try {
      items = JSON.parse(raw);
    } catch {
      return clip(raw);
    }
  }
  if (!Array.isArray(items)) return "";
  const parts = [];
  for (const item of items) {
    let parsed = item;
    if (typeof item === "string") {
      try {
        parsed = JSON.parse(item);
      } catch {
        parsed = item;
      }
    }
    const text = typeof parsed === "string" ? parsed : parsed && parsed.message;
    if (text) parts.push(text);
  }
  return clip(parts.join(" "));
}

export function messageFromBody(body, status) {
  const server = readServerMessages(body && body._server_messages);
  if (server) return server;
  const message = body && typeof body.message === "string" ? body.message : "";
  if (message && !/traceback/i.test(message)) return clip(message);
  if (status === 401 || status === 403) return "Sign in to the desk to load these records.";
  if (status === 0) return "The site did not answer. Check the connection and try again.";
  return `The site returned ${status}.`;
}

export function changedValues(form, baseline, fields, locked) {
  const values = {};
  for (const field of fields || []) {
    if (locked && locked.has(field)) continue;
    const next = form?.[field] ?? "";
    const prev = baseline?.[field] ?? "";
    if (String(next) !== String(prev)) values[field] = next;
  }
  return values;
}

export function createPayload(fields, draft) {
  const values = {};
  for (const field of fields || []) {
    values[field.fieldname] = String(draft?.[field.fieldname] ?? "").trim();
  }
  return values;
}
