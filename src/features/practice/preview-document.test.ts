import { describe, expect, it } from "vitest";
import { createPracticePreviewDocument } from "./preview-document";

describe("practice preview document", () => {
  it("opens preview links in a separate unsandboxed browser context", () => {
    const preview = createPracticePreviewDocument('<a href="https://example.com">Open example</a>');

    expect(preview).toContain('<base target="_blank">');
    expect(preview).toContain('<a href="https://example.com">Open example</a>');
  });
});
