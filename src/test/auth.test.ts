import { describe, it, expect } from "vitest";
import { hashPassword, verifyPassword } from "../../server/auth-utils";

describe("auth-utils", () => {
  it("should hash and verify password correctly", () => {
    const password = "password123";
    const hash = hashPassword(password);
    expect(hash).not.toBe(password);
    expect(verifyPassword(password, hash)).toBe(true);
  });

  it("should fail for incorrect password", () => {
    const password = "password123";
    const hash = hashPassword(password);
    expect(verifyPassword("wrong-password", hash)).toBe(false);
  });

  it("should produce different hashes for same password", () => {
    const password = "password123";
    const hash1 = hashPassword(password);
    const hash2 = hashPassword(password);
    expect(hash1).not.toBe(hash2);
  });
});
