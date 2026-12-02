import siteConfig from "../../site-config.json";

export const siteUrl = siteConfig.siteUrl;
export const siteBasePath = new URL(siteUrl).pathname.replace(/\/$/, "");
