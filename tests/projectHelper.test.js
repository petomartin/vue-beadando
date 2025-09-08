import { describe, it, expect } from "vitest";
import { isValidName, isValidBudget } from "@/utils/projectHelper";

describe("Project validation", () => {
  it("should validate project name correctly", () => {
    expect(isValidName("")).toBe(false);
    expect(isValidName(null)).toBe(false);
    expect(isValidName("Projekt 1")).toBe(true);
  });

  it("should validate budget correctly", () => {
    expect(isValidBudget(0)).toBe(false);
    expect(isValidBudget(-10)).toBe(false);
    expect(isValidBudget(100)).toBe(true);
  });
});
