import { describe, expect, it } from "vitest";
import { validateContact } from "./validateContact";

const valid = {
  name: "Hayley",
  email: "hayley@example.com",
  subject: "Hello",
  message: "I would like to work with you.",
};

describe("validateContact", () => {
  it("returns no errors for valid input", () => {
    expect(validateContact(valid)).toEqual({});
  });

  it("requires every field", () => {
    const errors = validateContact({ name: "", email: "", subject: "", message: "" });
    expect(Object.keys(errors)).toEqual(["name", "email", "subject", "message"]);
  });

  it("rejects a bad email and a too-short message", () => {
    const errors = validateContact({ ...valid, email: "not-an-email", message: "Hi" });
    expect(errors.email).toBe("Please enter a valid email address.");
    expect(errors.message).toBe("Message must be at least 10 characters.");
  });

  it("treats spaces-only as empty", () => {
    expect(validateContact({ ...valid, name: "   " }).name).toBe("Please enter your name.");
  });
});
