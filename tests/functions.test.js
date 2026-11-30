import { describe, it, expect } from "vitest";
import { goToLostPage, goToFoundPage, validatePost } from "../frontend/functions.js";

// check if navigation functions work correctly
describe("Navigation Functions", () => {
    it("goToLostPage returns correct page", () => {
        expect(goToLostPage()).toBe("lostPage.html");
    });

    it("goToFoundPage returns correct page", () => {
        expect(goToFoundPage()).toBe("foundPage.html");
    });
});

// check if validatePost function works correctly
describe("Post Validation", () => {
    it("returns true if contactInfo and itemDescription are filled", () => {
        expect(validatePost("555-555-5555", "Black wallet")).toBe(true);
    });

    it("returns false if contactInfo is empty", () => {
        expect(validatePost("", "Black wallet")).toBe(false);
    });

    it("returns false if itemDescription is empty", () => {
        expect(validatePost("555-555-5555", "")).toBe(false);
    });

    it("returns false if both are empty", () => {
        expect(validatePost("", "")).toBe(false);
    });
});
