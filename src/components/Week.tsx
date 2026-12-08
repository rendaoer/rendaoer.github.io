import { For } from "solid-js";
import { lessonId, LESSONS_PER_WEEK, pad2, weeks } from "../data/course";
import { Figure } from "./Figure";
import { Lesson } from "./Lesson";

export function Week(props: { n: number }) {
  const week = () => weeks[props.n - 1];

  return (
    <>
      <div class="week-kicker">
        WEEK {pad2(week().n)} · 3 次 × {week().minutes} 分钟 · 产出：{week().deliverable}
      </div>
      <h1>{week().title}</h1>
      <p class="week-sub">{week().tagline}</p>
      <div class="week-only">
        <b>本周只练</b>
        {week().only}
      </div>
      <div class="figrow">
        <For each={week().figs}>{(f) => <Figure name={f.name} n={f.n} title={f.title} note={f.note} />}</For>
      </div>
      <div class="lessons">
        <For each={week().lessons} keyed={false}>
          {(l, i) => (
            <Lesson
              id={lessonId(week().n, i + 1)}
              n={pad2((week().n - 1) * LESSONS_PER_WEEK + i + 1)}
              title={l().title}
              goal={l().goal}
              steps={l().steps}
              practice={l().practice}
              mistake={l().mistake}
              done={l().done}
            />
          )}
        </For>
      </div>
      <div class="week-out">
        <span>10 分钟版</span>
        {week().quick}
      </div>
    </>
  );
}
