import { beforeEach, describe, expect, it, vi } from "vitest";
import { flush } from "solid-js";

async function fresh() {
  vi.resetModules();
  return import("./progress");
}

describe("progress", () => {
  beforeEach(() => localStorage.clear());

  it("toggles lessons and persists a versioned payload", async () => {
    const p = await fresh();
    p.startProgress();
    p.toggleLesson("w1l1");
    flush();
    expect(p.isDone("w1l1")).toBe(true);
    expect(p.doneCount()).toBe(1);
    expect(JSON.parse(localStorage.getItem("sketch-course")!)).toEqual({ v: 3, done: { w1l1: true } });
    p.toggleLesson("w1l1");
    flush();
    expect(p.isDone("w1l1")).toBe(false);
  });

  it("migrates the legacy v2 format", async () => {
    localStorage.setItem("sketch-course-v2", JSON.stringify({ w2l3: true }));
    const p = await fresh();
    p.startProgress();
    flush();
    expect(p.isDone("w2l3")).toBe(true);
  });

  it("survives corrupt storage", async () => {
    localStorage.setItem("sketch-course", "{oops");
    const p = await fresh();
    p.startProgress();
    flush();
    expect(p.doneCount()).toBe(0);
  });

  it("computes percent against all lessons", async () => {
    const p = await fresh();
    p.startProgress();
    ["w1l1", "w1l2", "w1l3"].forEach(p.toggleLesson);
    flush();
    expect(p.donePercent()).toBe(13);
  });
});
