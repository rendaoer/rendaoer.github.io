import { isServer } from "@solidjs/web";
import { createSignal, onCleanup } from "solid-js";

const TOTAL = 600;

/** 铃响：短促的两声提示音；浏览器不允许时静默失败。 */
function ring() {
  try {
    navigator.vibrate?.([200, 100, 200]);
    const ctx = new AudioContext();
    [0, 0.35].forEach((at) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = 880;
      gain.gain.setValueAtTime(0.2, ctx.currentTime + at);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + at + 0.3);
      osc.connect(gain).connect(ctx.destination);
      osc.start(ctx.currentTime + at);
      osc.stop(ctx.currentTime + at + 0.3);
    });
    setTimeout(() => ctx.close(), 1000);
  } catch {}
}

export function Timer() {
  // 剩余毫秒。用结束时间戳计算，标签页在后台被节流也不会走慢。
  const [left, setLeft] = createSignal(TOTAL * 1000);
  const [running, setRunning] = createSignal(false);
  let tick: ReturnType<typeof setInterval> | undefined;
  let endAt = 0;

  function stop() {
    if (tick) clearInterval(tick);
    tick = undefined;
    if (!isServer) setRunning(false);
  }

  function start() {
    if (running()) {
      setLeft(Math.max(0, endAt - Date.now()));
      return stop();
    }
    if (left() === 0) setLeft(TOTAL * 1000);
    endAt = Date.now() + left();
    setRunning(true);
    tick = setInterval(() => {
      const remain = endAt - Date.now();
      if (remain <= 0) {
        setLeft(0);
        stop();
        ring();
      } else {
        setLeft(remain);
      }
    }, 250);
  }

  function reset() {
    stop();
    setLeft(TOTAL * 1000);
  }

  onCleanup(stop);

  const label = () => {
    const secs = Math.ceil(left() / 1000);
    const m = Math.floor(secs / 60).toString().padStart(2, "0");
    const s = (secs % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <div class="timer">
      <div>
        <div class="timer-label">Warm-up timer</div>
        <div class="timer-clock" role="timer" aria-live="off">
          {label()}
        </div>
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
