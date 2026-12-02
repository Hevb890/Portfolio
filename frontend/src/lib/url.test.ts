import { describe, expect, it } from "vitest";
import { externalLinkProps, isSafeUrl } from "./url";

describe("isSafeUrl", () => {
  it.each([
    "https://example.com",
    "http://example.com",
    "mailto:hello@example.com",
    "tel:+9476381084",
  ])("allows %s", (url) => {
    expect(isSafeUrl(url)).toBe(true);
  });

  it.each(["javascript:alert(1)", "#section", "not a URL"])("rejects %s", (url) => {
    expect(isSafeUrl(url)).toBe(false);
  });
});

describe("externalLinkProps", () => {
  it("opens HTTP links in a protected new tab", () => {
    expect(externalLinkProps("HTTPS://example.com")).toEqual({
      target: "_blank",
      rel: "noopener noreferrer",
    });
  });

  it("keeps contact links in the current context", () => {
    expect(externalLinkProps("mailto:hello@example.com")).toEqual({});
  });
});
