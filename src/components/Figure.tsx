import { createSignal, Show } from "solid-js";
import { asset } from "../lib/paths";

type FigureProps = {
  name: string;
  n?: string;
  title?: string;
  note?: string;
  large?: boolean;
};

export function Figure(props: FigureProps) {
  const [open, setOpen] = createSignal(false);
  const src = () => asset(`figs/${props.name}.svg`);

  return (
    <>
      <figure class={["course-fig", { "is-large": props.large }]}>
        <button
          type="button"
          class="course-fig-img"
          onClick={() => setOpen(true)}
          aria-label={`放大查看：${props.title ?? props.name}`}
        >
          <img src={src()} alt={props.title ?? ""} loading="lazy" />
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

      <Show when={open()}>
        <div class="course-lightbox" role="dialog" aria-modal="true" onClick={() => setOpen(false)}>
          <div class="course-lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <button type="button" class="course-lightbox-close" onClick={() => setOpen(false)} aria-label="关闭">
              ×
            </button>
            <img src={src()} alt={props.title ?? ""} />
            <p>
              {props.title}
              {props.note ? ` · ${props.note}` : ""}
            </p>
          </div>
        </div>
      </Show>
    </>
  );
}
