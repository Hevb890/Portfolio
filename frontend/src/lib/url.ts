const ALLOWED_PROTOCOLS = new Set(["http:", "https:", "mailto:", "tel:"]);

/** Guards against unsafe schemes such as `javascript:` when links come from an API. */
export function isSafeUrl(url: string): boolean {
  const protocol = getProtocol(url);
  return protocol !== null && ALLOWED_PROTOCOLS.has(protocol);
}

function getProtocol(url: string): string | null {
  try {
    return new URL(url).protocol;
  } catch {
    return null;
  }
}

/** Props for an external anchor: new tab for web links, default behaviour for mailto/tel. */
export function externalLinkProps(url: string): { target?: "_blank"; rel?: string } {
  return ["http:", "https:"].includes(getProtocol(url) ?? "")
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};
}