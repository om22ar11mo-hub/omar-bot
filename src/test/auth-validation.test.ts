import { describe, expect, it } from "vitest";

import { isSignupPasswordValid } from "@/lib/auth-validation";

describe("signup password length", () => {
  it("requires at least eight characters", () => {
    expect(isSignupPasswordValid("1234567")).toBe(false);
    expect(isSignupPasswordValid("12345678")).toBe(true);
  });
});