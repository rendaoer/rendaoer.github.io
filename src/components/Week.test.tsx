import { render, screen } from "@solidjs/testing-library";
import { expect, it } from "vitest";
import { lessonIds, TOTAL_LESSONS, weeks } from "../data/course";
import { Week } from "./Week";

it("data is consistent", () => {
  expect(weeks).toHaveLength(8);
  expect(lessonIds).toHaveLength(TOTAL_LESSONS);
  expect(new Set(lessonIds).size).toBe(TOTAL_LESSONS);
});

it("renders three lessons numbered across weeks", () => {
  const { container } = render(() => <Week n={3} />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("光影");
  expect([...container.querySelectorAll(".lesson")].map((e) => e.id)).toEqual(["w3l1", "w3l2", "w3l3"]);
  expect([...container.querySelectorAll(".ln")].map((e) => e.textContent)).toEqual(["07", "08", "09"]);
});
