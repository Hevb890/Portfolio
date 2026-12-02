const ALLOWED_PROTOCOLS = new Set(["http:", "https:", "mailto:", "tel:"]);

/** Guards against unsafe schemes such as `javascript:` when links come from an API. */
export function isSafeUrl(url: string): boolean {
  try {
    return ALLOWED_PROTOCOLS.has(new URL(url).protocol);
  } catch {
    return false;
  }
}

/** Props for an external anchor: new tab for web links, default behaviour for mailto/tel. */
export function externalLinkProps(url: string): { target?: "_blank"; rel?: string } {
  return url.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};
}