import { isServer } from "@solidjs/web";
import { createSignal } from "solid-js";
import { TOTAL_LESSONS, lessonIds } from "../data/course";

/** 存储格式版本。课程 id 变更时，在 migrate() 里加一档即可。 */
const VERSION = 3;
const KEY = "sketch-course";
const LEGACY_KEY = "sketch-course-v2";

type Done = Record<string, true>;

function parse(raw: string | null): Done | undefined {
  if (!raw) return undefined;
  try {
    const data = JSON.parse(raw);
    if (data && typeof data === "object") return data as Done;
  } catch {}
  return undefined;
}

function load(): Done {
  try {
    const current = parse(localStorage.getItem(KEY)) as { v?: number; done?: Done } | undefined;
    if (current?.v === VERSION && current.done) return current.done;
    // v2：扁平的 { [id]: true }
    return parse(localStorage.getItem(LEGACY_KEY)) ?? {};
  } catch {
    return {};
  }
}

function save(done: Done) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ v: VERSION, done }));
  } catch {}
}

const [done, setDone] = createSignal<Done>({});
// signal 的读取要等到下一个微任务才反映写入；这里留一份同步镜像，连续切换不丢更新。
let latest: Done = {};
const commit = (next: Done) => {
  latest = next;
  setDone(next);
};
let started = false;

/** 在客户端调用一次：读取存储，并监听其他标签页的改动。重复调用无副作用。 */
export function startProgress() {
  if (isServer || started) return;
  started = true;
  commit(load());
  window.addEventListener("storage", (e) => {
    if (e.key === KEY || e.key === null) commit(load());
  });
}

export const isDone = (id: string) => !!done()[id];

export const doneCount = () => lessonIds.filter((id) => done()[id]).length;

export const donePercent = () => Math.round((doneCount() / TOTAL_LESSONS) * 100);

export function toggleLesson(id: string) {
  const next = { ...latest };
  if (next[id]) delete next[id];
  else next[id] = true;
  commit(next);
  save(next);
}
