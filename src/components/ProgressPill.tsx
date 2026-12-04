import { isServer } from "@solidjs/web";
import { createSignal, onSettled } from "solid-js";
import { asset } from "../lib/paths";

const KEY = "sketch-course-v2";
const IDS = Array.from({ length: 8 }, (_, w) => [1, 2, 3].map((l) => `w${w + 1}l${l}`)).flat();

export function ProgressPill() {
  const [count, setCount] = createSignal(0);

  function refresh() {
    try {
      const state = JSON.parse(localStorage.getItem(KEY) || "{}") || {};
      setCount(IDS.filter((id) => state[id]).length);
    } catch {
      setCount(0);
    }
  }

  onSettled(() => {
    if (isServer) return;
    refresh();
    const handler = () => refresh();
    window.addEventListener("course-progress", handler);
    window.addEventListener("storage", handler);
    return () => {
      window.removeEventListener("course-progress", handler);
      window.removeEventListener("storage", handler);
    };
  });

  return (
    <a class="progress-pill" href={asset("course/week-1")} aria-label="查看课程进度">
      <span class="ring" style={{ "--p": `${Math.round((count() / 24) * 100)}%` }}>
        <span>{Math.round((count() / 24) * 100)}%</span>
      </span>
      <span>
        已画 <b>{count()}</b> / 24 课
      </span>
    </a>
  );
}
