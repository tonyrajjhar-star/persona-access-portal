import { describe, expect, it } from "vitest";
import { canEnterCredentials, toggleProfile, validateLogin } from "@/lib/personas";

describe("Persona selection", () => {
  it("unlocks credentials only while at least one profile is selected", () => {
    expect(canEnterCredentials([])).toBe(false);
    expect(canEnterCredentials(["Business"])).toBe(true);
    expect(canEnterCredentials(toggleProfile(["Business"], "Business"))).toBe(false);
  });
  it("requires at least one profile before credential sign-in", () => {
    expect(validateLogin([], "someone@bankx.com", "password")).toBe("Select at least one profile for your persona.");
  });
  it("allows all four profiles in a single persona", () => {
    expect(toggleProfile(["Business", "Operations", "Data"], "Technology")).toEqual(["Business", "Operations", "Data", "Technology"]);
    expect(validateLogin(["Business", "Operations", "Data", "Technology"], "someone", "password")).toBeNull();
  });
  it("allows combining two profiles and independently removing either", () => {
    const combined = toggleProfile(["Business"], "Data");
    expect(combined).toEqual(["Business", "Data"]);
    expect(toggleProfile(combined, "Business")).toEqual(["Data"]);
  });
  it("requires a username and a password", () => {
    expect(validateLogin(["Business"], "  ", "password")).toBe("Enter your username or work email.");
    expect(validateLogin(["Data"], "someone", "")).toBe("Enter your password.");
  });
});