const ALLOWED_ROLES = new Set(["user", "assistant"]);
const MAX_MESSAGES = 10;
const MAX_CONTENT_LENGTH = 1000;

/**
 * Filter and bound incoming chat messages so callers cannot inject system prompts
 * or send unbounded payloads.
 * @param {unknown} messages
 * @returns {Array<{ role: "user" | "assistant", content: string }> | null}
 */
export function sanitizeChatMessages(messages) {
  if (!Array.isArray(messages) || messages.length === 0) {
    return null;
  }

  const cleaned = messages
    .filter(
      (msg) =>
        msg &&
        typeof msg === "object" &&
        ALLOWED_ROLES.has(msg.role) &&
        typeof msg.content === "string" &&
        msg.content.trim().length > 0,
    )
    .slice(-MAX_MESSAGES)
    .map((msg) => ({
      role: msg.role,
      content: msg.content.trim().slice(0, MAX_CONTENT_LENGTH),
    }));

  return cleaned.length > 0 ? cleaned : null;
}
