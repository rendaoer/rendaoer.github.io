import { Portal } from "@solidjs/web";
import { createEffect, Show } from "solid-js";
import { asset } from "../lib/paths";
import { closeLightbox, lightbox } from "../lib/lightbox";

/** 全站唯一的图片灯箱，挂在 Layout 里，由 Figure 通过 openLightbox 触发。 */
export function Lightbox() {
  createEffect(
    () => lightbox(),
    (item) => {
      if (!item) return;
      const opener = document.activeElement as HTMLElement | null;
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") closeLightbox();
        // 灯箱里只有一个可聚焦元素，Tab 不让焦点跑到背后
        else if (e.key === "Tab") e.preventDefault();
      };
      document.addEventListener("keydown", onKey);
      return () => {
        document.removeEventListener("keydown", onKey);
        document.body.style.overflow = prevOverflow;
        opener?.focus();
      };
    },
  );

  return (
    <Show when={lightbox()}>
      {(item) => (
        <Portal>
          <div class="course-lightbox" role="dialog" aria-modal="true" aria-label={item().title} onClick={closeLightbox}>
            <div class="course-lightbox-inner" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                class="course-lightbox-close"
                onClick={closeLightbox}
                aria-label="关闭"
                ref={(el) => queueMicrotask(() => el.focus())}
              >
                ×
              </button>
              <img src={asset(`figs/${item().name}.svg`)} alt={item().title} />
              <p>
                {item().title}
                {item().note ? ` · ${item().note}` : ""}
              </p>
            </div>
          </div>
        </Portal>
      )}
    </Show>
  );
}
