import { fireEvent, render, screen } from "@solidjs/testing-library";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { flush } from "solid-js";
import { Timer } from "./Timer";

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

it("counts down from wall-clock time, even if ticks are skipped", () => {
  render(() => <Timer />);
  expect(screen.getByRole("timer")).toHaveTextContent("10:00");
  fireEvent.click(screen.getByText("开始"));
  vi.advanceTimersByTime(65_000);
  flush();
  expect(screen.getByRole("timer")).toHaveTextContent("08:55");
  fireEvent.click(screen.getByText("暂停"));
  flush();
  expect(screen.getByText("开始")).toBeInTheDocument();
});
