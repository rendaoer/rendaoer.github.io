import { For } from "solid-js";
import { asset } from "../lib/paths";
import { Timer } from "./Timer";

const weeks = [
  { n: "01", title: "线条", sub: "先让手敢动", lessons: ["一条线画到底", "曲线与圆", "排线：用疏密做深浅"], out: "一片叶子" },
  { n: "02", title: "基本形", sub: "把世界装进盒子", lessons: ["圆与椭圆", "方体与圆柱", "杯子：三个部分"], out: "一只马克杯" },
  { n: "03", title: "光影", sub: "光从哪来", lessons: ["三大面：亮、灰、暗", "球体：让它鼓起来", "苹果与投影"], out: "一个苹果" },
  { n: "04", title: "自然", sub: "中轴与分叉", lessons: ["叶：一条中轴定形状", "树：先干后冠", "盆栽：把三样东西组合"], out: "一盆小植物" },
  { n: "05", title: "动物", sub: "先几何，再柔软", lessons: ["猫头：圆加十字", "猫身：一颗豆子", "完整的猫"], out: "猫 + 植物" },
  { n: "06", title: "人与生活", sub: "比例与关节", lessons: ["从火柴人到 7 头身", "关节与手", "桌面小物"], out: "桌面一角" },
  { n: "07", title: "透视", sub: "所有退线去同一个点", lessons: ["一点透视：盒子", "房间：地板缝", "街角小店"], out: "街角咖啡店" },
  { n: "08", title: "风格与完成", sub: "组装成一张画", lessons: ["线宽：让主线跳出来", "上色：三笔完成淡彩", "完整流程：毕业作品"], out: "窗边一角" },
];

const warmups = [
  { n: "01", name: "直线雨", time: "3 分钟", how: "30 条 8 cm 长线，横、竖、斜各 10 条。只看终点，不看笔尖。", why: "让手进入状态，找回速度。" },
  { n: "02", name: "圆滚滚", time: "3 分钟", how: "20 个圆，套进 4 cm 的方格。允许留缺口，不许来回修。", why: "练手臂的圆弧控制。" },
  { n: "03", name: "排线呼吸", time: "4 分钟", how: "4 个 5 cm 方块，从浅到深排 5 级。起笔轻、收笔轻。", why: "这是所有明暗的地基。" },
  { n: "04", name: "十个盒子", time: "4 分钟", how: "任意角度画 10 个方盒，先方后圆。画歪也算数。", why: "建立“体积”的直觉。" },
  { n: "05", name: "S 线", time: "3 分钟", how: "10 条等大的 S 线，弧度尽量一致。", why: "画植物、动物、衣褶都靠它。" },
];

const rules = [
  { n: "RULE 01", title: "一次只练一个动作", text: "这一课练线，就只管线。不要一边画线一边想着上色。注意力越窄，进步越快。" },
  { n: "RULE 02", title: "先画完，再对比", text: "画的时候别看示范，凭记忆画完，再回头对照。边看边描，学不到手上去。" },
  { n: "RULE 03", title: "允许丑，但不允许空", text: "前二十张都是草稿。画歪了不要撤销，接着画下一张。手是练出来的，不是想出来的。" },
];

export function Home() {
  return (
    <div class="home">
      <section class="home-hero">
        <div class="home-copy">
          <p class="eyebrow">Hand-drawn basics · 8 weeks</p>
          <h1>
            从一条线
            <br />
            画到<em>窗边一角</em>。
          </h1>
          <p class="lead">
            给零基础的你：一台 iPad mini，一支 Apple Pencil，每周三次，每次半小时。不追求“像”，先追求“敢画”。八周之后，你会有一张愿意发给朋友的画。
          </p>
          <div class="chips">
            <span><b>8</b> 周 · <b>24</b> 课</span>
            <span>每次 <b>30–45</b> 分钟</span>
            <span>iPad mini + Pencil</span>
            <span>免费 App 也能学</span>
          </div>
          <div class="home-actions">
            <a class="btn" href={asset("course/week-1")}>
              从第一周开始 <span aria-hidden="true">→</span>
            </a>
            <a class="btn ghost" href="#map">
              先看课程地图
            </a>
          </div>
          <p class="home-note">页面里的插图，都是课程里要画到的东西 · 练习纸可打印，也可导入 Procreate</p>
        </div>

        <div class="home-cover">
          <img src={asset("figs/cover.svg")} alt="iPad 上的猫的速写、铅笔与咖啡" />
          <p>「猫、杯子和一盆植物」— 第 8 周你会画的东西</p>
        </div>
      </section>

      <section class="home-section">
        <div class="section-head">
          <div>
            <p class="eyebrow">Before you start</p>
            <h2>先说清楚：这套课怎么用</h2>
          </div>
          <p class="side">建议节奏<br />周一 / 周三 / 周五 · 各一课<br />其余日子 10 分钟热身</p>
        </div>
        <p class="section-lead">
          它不是“21 天速成”。它是一条有顺序的路：先让手听话，再让形准确，最后让画完整。你只需要按顺序走，不用想下一步。
        </p>
        <div class="rules">
          <For each={rules}>
            {(r) => (
              <div class="rule">
                <div class="rn">{r.n}</div>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </div>
            )}
          </For>
        </div>
      </section>

      <section class="home-section" id="map">
        <div class="section-head">
          <div>
            <p class="eyebrow">The route</p>
            <h2>八周，一条不会迷路的路</h2>
          </div>
          <p class="side">共 24 课 · 约 20 小时<br />每课都有完成标准</p>
        </div>
        <p class="section-lead">每一周只解决一个问题，并且都有一个能拿出手的小产出。你可以随时停下来，但不要跳周。</p>
        <div class="map">
          <For each={weeks}>
            {(w) => (
              <a class="map-card" href={asset(`course/week-${Number(w.n)}`)}>
                <div class="wn">WEEK {w.n}</div>
                <h3>{w.title}</h3>
                <p class="wsub">{w.sub}</p>
                <ul>
                  <For each={w.lessons}>{(l) => <li>{l}</li>}</For>
                </ul>
                <div class="wout">
                  产出 <b>{w.out}</b>
                </div>
              </a>
            )}
          </For>
        </div>
      </section>

      <section class="home-section">
        <div class="section-head">
          <div>
            <p class="eyebrow">Daily 10</p>
            <h2>每天十分钟，把手叫醒</h2>
          </div>
          <p class="side">不画画的日子<br />做一组就够</p>
        </div>
        <p class="section-lead">正式画之前，先做一组热身。不用画好，只要让手进入“我在画”的状态。五个里任选一个。</p>
        <div class="warmups">
          <For each={warmups}>
            {(w) => (
              <div class="warm">
                <div class="wn">{w.n}</div>
                <div class="wt">{w.time}</div>
                <h3>{w.name}</h3>
                <p>{w.how}</p>
                <div class="why">{w.why}</div>
              </div>
            )}
          </For>
        </div>
        <Timer />
      </section>

      <section class="home-section home-cta">
        <div>
          <p class="eyebrow">Start today</p>
          <h2>今天只画 20 条线</h2>
          <p class="section-lead">不用画完整作品。打开第一课，画 20 条 10 cm 长线，画完打勾。这就是第一天。</p>
        </div>
        <div class="home-actions">
          <a class="btn" href={asset("course/start")}>
            看设备设置
          </a>
          <a class="btn ghost" href={asset("course/week-1")}>
            直接开始第 1 课
          </a>
        </div>
      </section>
    </div>
  );
}
