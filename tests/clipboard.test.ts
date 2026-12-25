import { describe, expect, it, vi } from "vitest";
import { copyTextWithAdapter, type ClipboardAdapter } from "../src/lib/clipboard";

describe("Clipboard Helper (DIP)", () => {
  it("copies text via primary async clipboard adapter", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    const adapter: ClipboardAdapter = {
      writeText,
      fallbackCopy: vi.fn(),
    };

    const result = await copyTextWithAdapter("brew install --cask msmecodex/tap/mobilev", adapter);

    expect(result).toBe(true);
    expect(writeText).toHaveBeenCalledWith("brew install --cask msmecodex/tap/mobilev");
    expect(adapter.fallbackCopy).not.toHaveBeenCalled();
  });

  it("falls back to fallbackCopy when primary clipboard rejects", async () => {
    const adapter: ClipboardAdapter = {
      writeText: vi.fn().mockRejectedValue(new Error("Clipboard denied")),
      fallbackCopy: vi.fn().mockReturnValue(true),
    };

    const result = await copyTextWithAdapter("brew install --cask msmecodex/tap/mobilev", adapter);

    expect(result).toBe(true);
    expect(adapter.fallbackCopy).toHaveBeenCalledWith("brew install --cask msmecodex/tap/mobilev");
  });
});
