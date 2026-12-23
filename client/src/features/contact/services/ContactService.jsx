const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT?.trim();

export const CONTACT_EMAIL = "info@carryb.in";

const REQUEST_TIMEOUT_MS = 15000;

export const submitContactInquiry = async (payload, { signal } = {}) => {
  if (!CONTACT_ENDPOINT) {
    throw new Error(
      `Contact service is not configured yet. Please email us directly at ${CONTACT_EMAIL}.`,
    );
  }

  let didTimeout = false;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => {
    didTimeout = true;
    controller.abort();
  }, REQUEST_TIMEOUT_MS);

  const handleExternalAbort = () => controller.abort();
  if (signal) {
    if (signal.aborted) {
      clearTimeout(timeoutId);
      const abortErr = new Error("Request aborted.");
      abortErr.name = "AbortError";
      throw abortErr;
    }
    signal.addEventListener("abort", handleExternalAbort, { once: true });
  }

  try {
    // text/plain avoids CORS preflight (OPTIONS), which Google Apps Script rejects
    const response = await fetch(CONTACT_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      redirect: "follow",
      signal: controller.signal,
    });

    const rawText = await response.text();
    let data = null;

    if (rawText) {
      try {
        data = JSON.parse(rawText);
      } catch {
        throw new Error(
          `Unexpected response from the server. Please email us directly at ${CONTACT_EMAIL}.`,
        );
      }
    }

    if (!response.ok || !data?.ok) {
      throw new Error(
        data?.error ||
          `We couldn't send your message right now. Please email us directly at ${CONTACT_EMAIL}.`,
      );
    }

    return data;
  } catch (err) {
    if (err?.name === "AbortError") {
      if (didTimeout) {
        throw new Error(
          `Request timed out. Please try again or email us directly at ${CONTACT_EMAIL}.`,
        );
      }
      throw err;
    }
    if (err instanceof TypeError) {
      throw new Error(
        `Network error. Please check your connection or email us at ${CONTACT_EMAIL}.`,
      );
    }
    throw err;
  } finally {
    clearTimeout(timeoutId);
    if (signal) {
      signal.removeEventListener("abort", handleExternalAbort);
    }
  }
};
