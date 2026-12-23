import "@testing-library/jest-dom/vitest";
import { afterEach } from "vitest";
import { cleanup } from "@testing-library/react";

// Remove rendered components and saved data between tests,
// so one test can never affect another.
afterEach(() => {
  cleanup();
  localStorage.clear();
});
