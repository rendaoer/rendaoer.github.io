import { Show } from "solid-js";
import { asset } from "../lib/paths";
import { openLightbox } from "../lib/lightbox";

type FigureProps = {
  name: string;
  n?: string;
  title?: string;
  note?: string;
  large?: boolean;
};

export function Figure(props: FigureProps) {
  return (
    <figure class={["course-fig", { "is-large": props.large }]}>
      <button
        type="button"
        class="course-fig-img"
        onClick={() => openLightbox({ name: props.name, title: props.title ?? props.name, note: props.note ?? "" })}
        aria-label={`放大查看：${props.title ?? props.name}`}
      >
        <img src={asset(`figs/${props.name}.svg`)} alt={props.title ?? ""} loading="lazy" />
      </button>
      <figcaption>
        <Show when={props.n}>
          <span class="fn">{props.n}</span>
        </Show>
        <span>
          <b>{props.title}</b>
          {props.note ? ` · ${props.note}` : ""}
        </span>
      </figcaption>
    </figure>
  );
}
