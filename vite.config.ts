import { createSolidBase, defineTheme } from "@kobalte/solidbase/config";
import defaultTheme from "@kobalte/solidbase/default-theme";
import solid from "@solidjs/vite-plugin";
import { defineConfig } from "vitest/config";

const theme = defineTheme({
  componentsPath: import.meta.resolve("./src/custom-theme"),
  extends: defaultTheme,
});

const solidBase = createSolidBase(theme);

export default defineConfig({
  base: process.env.BASE_PATH || "/",
  plugins: [
    solidBase.plugin({
      title: "手绘启蒙",
      titleTemplate: ":title · 手绘启蒙",
      description: "给零基础的手绘入门课：8 周 24 课，从一条线画到窗边一角。",
      lang: "zh-CN",
      themeConfig: {
        fonts: false,
        nav: [
          { text: "开始", link: "/course/start" },
          { text: "八周课程", link: "/course/week-1" },
          { text: "练习纸", link: "/course/sheets" },
          { text: "问答", link: "/course/faq" },
        ],
        sidebar: {
          "/course": [
            {
              title: "开始",
              items: [
                { title: "开始之前", link: "/start" },
              ],
            },
            {
              title: "八周课程",
              items: [
                { title: "第 1 周 · 线条", link: "/week-1" },
                { title: "第 2 周 · 基本形", link: "/week-2" },
                { title: "第 3 周 · 光影", link: "/week-3" },
                { title: "第 4 周 · 自然", link: "/week-4" },
                { title: "第 5 周 · 动物", link: "/week-5" },
                { title: "第 6 周 · 人与生活", link: "/week-6" },
                { title: "第 7 周 · 透视", link: "/week-7" },
                { title: "第 8 周 · 风格与完成", link: "/week-8" },
              ],
            },
            {
              title: "附录",
              items: [
                { title: "练习纸", link: "/sheets" },
                { title: "毕业作品", link: "/final" },
                { title: "问答与术语", link: "/faq" },
              ],
            },
          ],
        },
      },
    }),
    solid(solidBase.startConfig({ diagnostics: true })),
  ],
  test: {
    environment: "jsdom",
    globals: false,
    setupFiles: ["./vitest-setup.ts"],
    isolate: false,
  },
});
