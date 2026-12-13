export function statusTone(label) {
  const key = String(label || "").trim().toLowerCase();
  if (!key) return "blue";
  if (key.includes("partly") || key.includes("partial")) return "blue";
  if (/(unpaid|overdue|lost|cancel|reject|fail|expired)/.test(key)) return "red";
  if (/(paid|received|complete|resolved|closed|converted|accepted|approved|active)/.test(key)) return "green";
  return "blue";
}

export function statusRing(label) {
  return {
    green: "focus-visible:focus-ring-green",
    red: "focus-visible:focus-ring-red",
    blue: "focus-visible:focus-ring-blue",
  }[statusTone(label)];
}

export function statusPill(label) {
  return {
    green: "bg-surface-green-2 text-ink-green-7",
    red: "bg-surface-red-1 text-ink-red-7",
    blue: "bg-surface-blue-1 text-ink-blue-7",
  }[statusTone(label)];
}

export function spokenDate(value) {
  if (!value) return "";
  const date = new Date(`${String(value).slice(0, 10)}T00:00:00`);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "long" });
}

export function statusSentence(badge, date, parts = []) {
  const label = badge || "Updated";
  let lead = label;
  if (date) {
    const tone = statusTone(label);
    if (tone === "green" && /receiv/i.test(label)) lead = `Received on ${date}`;
    else if (tone === "green" && /paid/i.test(label)) lead = `Paid on ${date}`;
    else if (tone === "red" && /unpaid|overdue/i.test(label)) lead = `${label} since ${date}`;
    else lead = `${label} on ${date}`;
  }
  let text = lead;
  for (const part of parts) {
    const piece = String(part || "").trim();
    if (!piece) continue;
    text += piece.toLowerCase().startsWith("by ") ? ` ${piece}` : ` · ${piece}`;
  }
  return text;
}
