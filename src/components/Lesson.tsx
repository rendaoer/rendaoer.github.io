import { isServer } from "@solidjs/web";
import { createSignal, For, onSettled } from "solid-js";

const KEY = "sketch-course-v2";

function read(): Record<string, boolean> {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}") || {};
  } catch {
    return {};
  }
}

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
  const [checked, setChecked] = createSignal(false);

  onSettled(() => {
    if (isServer) return;
    setChecked(!!read()[props.id]);
  });

  function toggle() {
    const state = read();
    if (checked()) delete state[props.id];
    else state[props.id] = true;
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {}
    setChecked(!checked());
    window.dispatchEvent(new Event("course-progress"));
  }

  return (
    <article class={["lesson", { done: checked() }]} id={props.id}>
      <div class="lesson-head">
        <span class="ln">{props.n}</span>
        <h3>{props.title}</h3>
        <button
          type="button"
          class="check"
          onClick={toggle}
          aria-pressed={checked() ? "true" : "false"}
          aria-label={`标记完成：${props.title}`}
        >
          {checked() ? "✓" : ""}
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
