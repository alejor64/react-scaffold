import { describe, it, expect } from "vitest";
import { buildUrl } from "@/lib/api/build-url";

describe("buildUrl", () => {
  it("returns path when no params", () => {
    expect(buildUrl("/foo")).toBe("/foo");
  });

  it("omits undefined/null/empty values", () => {
    expect(buildUrl("/foo", { a: 1, b: undefined, c: null, d: "" })).toBe("/foo?a=1");
  });

  it("keeps falsy 0 and false", () => {
    expect(buildUrl("/foo", { a: 0, b: false })).toBe("/foo?a=0&b=false");
  });
});
