import { isServer } from "@solidjs/web";
import { createSignal, onCleanup } from "solid-js";

export function Timer() {
  const total = 600;
  const [left, setLeft] = createSignal(total);
  const [running, setRunning] = createSignal(false);
  let tick: ReturnType<typeof setInterval> | undefined;

  function stop() {
    if (tick) clearInterval(tick);
    tick = undefined;
    if (!isServer) setRunning(false);
  }

  function start() {
    if (running()) return stop();
    if (left() === 0) setLeft(total);
    setRunning(true);
    tick = setInterval(() => {
      if (left() <= 1) {
        setLeft(0);
        stop();
      } else {
        setLeft(left() - 1);
      }
    }, 1000);
  }

  function reset() {
    stop();
    setLeft(total);
  }

  onCleanup(stop);

  const label = () => {
    const m = Math.floor(left() / 60).toString().padStart(2, "0");
    const s = (left() % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <div class="timer">
      <div>
        <div class="timer-label">Warm-up timer</div>
        <div class="timer-clock">{label()}</div>
      </div>
      <button type="button" class="timer-btn" onClick={start}>
        {running() ? "暂停" : left() === 0 ? "再来一次" : "开始"}
      </button>
      <button type="button" class="timer-btn ghost" onClick={reset}>
        重置
      </button>
      <div class="timer-hint">按下开始，画到铃响就停。热身不需要“完成”，只需要发生。</div>
    </div>
  );
}
