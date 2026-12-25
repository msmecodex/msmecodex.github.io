export interface ClipboardAdapter {
  writeText(text: string): Promise<void>;
  fallbackCopy(text: string): boolean;
}

/** Copies text using primary async clipboard with deterministic fallback (DIP). */
export async function copyTextWithAdapter(
  text: string,
  adapter: ClipboardAdapter
): Promise<boolean> {
  try {
    await adapter.writeText(text);
    return true;
  } catch {
    return adapter.fallbackCopy(text);
  }
}

/** Creates a browser-bound ClipboardAdapter at runtime. */
export function createBrowserClipboardAdapter(): ClipboardAdapter {
  return {
    writeText: (text: string) => {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        return navigator.clipboard.writeText(text);
      }
      return Promise.reject(new Error("Clipboard API unavailable"));
    },
    fallbackCopy: (text: string) => {
      if (typeof document === "undefined") return false;
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "absolute";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      document.body.removeChild(ta);
      return ok;
    },
  };
}
