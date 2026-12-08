import { For, onSettled } from "solid-js";
import { isDone, startProgress, toggleLesson } from "../lib/progress";

type LessonProps = {
  id: string;
  n: string;
  title: string;
  goal: string;
  steps: string[];
  practice: string;
  mistake: string;
  done: string;
};

export function Lesson(props: LessonProps) {
  onSettled(startProgress);

  return (
    <article class={["lesson", { done: isDone(props.id) }]} id={props.id}>
      <div class="lesson-head">
        <span class="ln">{props.n}</span>
        <h3>{props.title}</h3>
        <button
          type="button"
          class="check"
          onClick={() => toggleLesson(props.id)}
          aria-pressed={isDone(props.id) ? "true" : "false"}
          aria-label={`标记完成：${props.title}`}
        >
          {isDone(props.id) ? "✓" : ""}
        </button>
      </div>
      <p class="goal">{props.goal}</p>
      <ol class="steps">
        <For each={props.steps}>{(s) => <li>{s}</li>}</For>
      </ol>
      <dl class="meta">
        <div class="row">
          <dt>练习</dt>
          <dd>{props.practice}</dd>
        </div>
        <div class="row warn">
          <dt>容易错</dt>
          <dd>{props.mistake}</dd>
        </div>
        <div class="row">
          <dt>算完成</dt>
          <dd>{props.done}</dd>
        </div>
      </dl>
    </article>
  );
}
