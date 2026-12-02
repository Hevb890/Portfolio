import { describe, expect, it } from "vitest";
import { portfolioSchema } from "./portfolio-schema";

const validPortfolio = {
  owner: { name: "Example", initials: "EX", role: "Engineer" },
  nodes: [
    {
      id: "home",
      kind: "hub",
      label: "Home",
      title: "Welcome",
      summary: "Portfolio",
      position: { x: 0, y: 0 },
      links: [],
    },
  ],
};

describe("portfolioSchema", () => {
  it("accepts a portfolio without optional satellites", () => {
    expect(portfolioSchema.safeParse(validPortfolio).success).toBe(true);
  });

  it("rejects empty node lists and malformed node positions", () => {
    expect(portfolioSchema.safeParse({ ...validPortfolio, nodes: [] }).success).toBe(false);
    expect(
      portfolioSchema.safeParse({
        ...validPortfolio,
        nodes: [{ ...validPortfolio.nodes[0], position: { x: "0", y: 0 } }],
      }).success,
    ).toBe(false);
  });
});
