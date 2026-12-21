export const EMPTY_CONTACT = Object.freeze({ name: "", email: "", subject: "", message: "" });

export function normalizeContact(input) {
  return Object.fromEntries(Object.keys(EMPTY_CONTACT).map(key => [key, String(input[key] ?? "").trim()]));
}

export function isValidContact(data) {
  return data.name.length >= 2 && data.name.length <= 100 &&
    data.email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) &&
    data.subject.length >= 2 && data.subject.length <= 150 &&
    data.message.length >= 5 && data.message.length <= 3000;
}

export function isConfigured(formId) {
  return typeof formId === "string" && /^[a-zA-Z0-9]+$/.test(formId) && formId !== "YOUR_FORM_ID";
}

/** Returns accepted only after the provider explicitly confirms the submission. */
export async function sendContact(formId, input, fetchImpl = fetch) {
  const data = normalizeContact(input);
  if (!isConfigured(formId)) return "unconfigured";
  if (!isValidContact(data)) return "invalid";
  try {
    const response = await fetchImpl(`https://formspree.io/f/${formId}`, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, _gotcha: "" }),
      signal: AbortSignal.timeout(15000),
    });
    if (response.status === 429) return "rate-limited";
    if (!response.ok) return "rejected";
    const result = await response.json();
    return result.ok === true ? "accepted" : "rejected";
  } catch {
    return "unconfirmed";
  }
}
