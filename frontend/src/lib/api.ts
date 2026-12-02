import { portfolioData } from "@/data/portfolio";
import { portfolioSchema } from "@/lib/portfolio-schema";
import type { PortfolioData } from "@/types/portfolio";

const API_URL = process.env.API_URL?.trim();

/**
 * Loads portfolio content during the static build. Uses the FastAPI service
 * when `API_URL` is set and falls back to bundled data if it is down or invalid.
 */
export async function getPortfolio(): Promise<PortfolioData> {
  if (!API_URL) return portfolioData;

  try {
    const apiUrl = new URL(API_URL);
    if (!["http:", "https:"].includes(apiUrl.protocol)) {
      throw new Error("API_URL must use HTTP or HTTPS");
    }

    const response = await fetch(new URL("/api/v1/portfolio", apiUrl.origin), {
      headers: { Accept: "application/json" },
      cache: "force-cache",
    });
    if (!response.ok) throw new Error(`Portfolio API responded with ${response.status}`);

    const payload: unknown = await response.json();
    const result = portfolioSchema.safeParse(payload);
    if (!result.success) {
      const issues = result.error.issues
        .map(({ path, message }) => `${path.join(".") || "<root>"}: ${message}`)
        .join("; ");
      throw new Error(`Portfolio API returned invalid data: ${issues}`);
    }
    return result.data;
  } catch (error) {
    console.error("[portfolio] Falling back to static data:", error);
    return portfolioData;
  }
}
