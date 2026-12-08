import { onSettled } from "solid-js";
import { TOTAL_LESSONS } from "../data/course";
import { asset } from "../lib/paths";
import { doneCount, donePercent, startProgress } from "../lib/progress";

export function ProgressPill() {
  onSettled(startProgress);

  return (
    <a class="progress-pill" href={asset("course/week-1")} aria-label="查看课程进度">
      <span class="ring" style={{ "--p": `${donePercent()}%` }}>
        <span>{donePercent()}%</span>
      </span>
      <span>
        已画 <b>{doneCount()}</b> / {TOTAL_LESSONS} 课
      </span>
    </a>
  );
}
