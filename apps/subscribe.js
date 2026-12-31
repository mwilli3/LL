// ═══════════════════════════════════════════════════════════════════════════════
// KLAVIYO SIGNUP — shared by the quiz and the free-app email gates.
//
// Browsers with privacy settings or ad blockers often block a.klaviyo.com, which
// used to lose signups silently. So the request goes through our own domain first
// (/ll/signup, rewritten to Klaviyo in netlify.toml), is retried once, and only
// then goes to Klaviyo directly. Subscribing the same email twice is harmless.
//
// Returns { ok, configured, status, via }. ok is true ONLY if Klaviyo accepted it.
// ═══════════════════════════════════════════════════════════════════════════════

const KLAVIYO_PUBLIC_KEY = import.meta.env.VITE_KLAVIYO_PUBLIC_KEY;
const TIMEOUT_MS = 8000;
const RETRY_DELAY_MS = 700;

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function post(url, body) {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "revision": "2024-10-15" },
      body,
      keepalive: true, // still sends if the visitor leaves the page right away
      signal: ctl.signal,
    });
    // Klaviyo answers 202 with an empty body. A 200 would be a web page from our
    // own site (a broken rewrite), so it must not count as a saved signup.
    return { ok: res.status === 202, status: res.status };
  } catch {
    return { ok: false, status: 0 };
  } finally {
    clearTimeout(timer);
  }
}

export async function subscribe({ email, listId, source, properties = {} }) {
  if (!KLAVIYO_PUBLIC_KEY || !listId) {
    console.warn("[signup] VITE_KLAVIYO_PUBLIC_KEY or list ID not set — not subscribed.");
    return { ok: false, configured: false, status: 0, via: null };
  }
  const query = `?company_id=${encodeURIComponent(KLAVIYO_PUBLIC_KEY)}`;
  const body = JSON.stringify({
    data: {
      type: "subscription",
      attributes: {
        profile: { data: { type: "profile", attributes: { email, properties: { source_app: source, ...properties } } } },
        custom_source: source,
      },
      relationships: { list: { data: { type: "list", id: listId } } },
    },
  });
  const attempts = [
    ["site", `/ll/signup${query}`],
    ["site", `/ll/signup${query}`],
    ["direct", `https://a.klaviyo.com/client/subscriptions/${query}`],
  ];
  let last = { ok: false, status: 0 };
  let via = null;
  for (let i = 0; i < attempts.length; i++) {
    if (i > 0) await wait(RETRY_DELAY_MS);
    via = attempts[i][0];
    last = await post(attempts[i][1], body);
    if (last.ok) break;
    if (last.status === 400) break; // Klaviyo rejected the email itself; retrying won't help
  }
  return { ...last, configured: true, via };
}
