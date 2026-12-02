import { describe, it, expect } from "vitest";
import { canRegisterPwa } from "@/lib/pwa";
describe("PWA registration safety", () => {
  it("allows the published app", () =>
    expect(canRegisterPwa("lunaria-intuitive-tarot-guide.lovable.app", true, false, "")).toBe(
      true,
    ));
  it.each([
    "id-preview--986196e6.lovable.app",
    "preview-2--app.gpt-eng.com",
    "project--app-dev.lovable.app",
    "abc.lovableproject.com",
    "beta.lovable.dev",
  ])("blocks preview %s", (host) => expect(canRegisterPwa(host, true, false, "")).toBe(false));
  it("blocks development", () => expect(canRegisterPwa("localhost", false, false, "")).toBe(false));
  it("blocks frames", () => expect(canRegisterPwa("example.com", true, true, "")).toBe(false));
  it("supports the kill switch", () =>
    expect(canRegisterPwa("example.com", true, false, "?sw=off")).toBe(false));
});
