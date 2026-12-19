#!/usr/bin/env node
"use strict";

// 今日随机运势：娱乐用途，不具备任何科学依据。
const pick = (items) => items[Math.floor(Math.random() * items.length)];

const colors = ["奶油白", "薄荷绿", "银河银", "好运橙", "摸鱼灰", "赛博紫"];
const advice = [
  "先喝一口水，再假装自己已经进入状态。",
  "复杂的事情先拆成三步，第一步可以是打开文件。",
  "今天适合清理桌面——数字桌面也算。",
  "遇到问题先搜索报错，不要和电脑互相生气。",
  "把最难的任务做五分钟，五分钟后再决定要不要继续。",
  "记得站起来活动一下，椅子不是人体的一部分。"
];
const excuses = [
  "我正在进行深度思考，暂时不方便被打断。",
  "这个问题需要一点异步处理时间。",
  "我在等灵感完成初始化。",
  "刚才在验证一个非常重要的边界情况。",
  "不是拖延，是任务正在后台排队。"
];

const score = Math.floor(Math.random() * 101);
const bar = (n) => "█".repeat(Math.round(n / 10)) + "░".repeat(10 - Math.round(n / 10));

console.log("\n✨ GPT 今日份玄学报告 ✨");
console.log("━━━━━━━━━━━━━━━━━━━━");
console.log(`🍀 幸运数字：${1 + Math.floor(Math.random() * 99)}`);
console.log(`🎨 幸运颜色：${pick(colors)}`);
console.log(`🛋️ 摸鱼指数：${score}/100  ${bar(score)}`);
console.log(`💬 今日建议：${pick(advice)}`);
console.log(`🫥 备用借口：${pick(excuses)}`);
console.log("━━━━━━━━━━━━━━━━━━━━");
console.log("免责声明：纯属随机娱乐，重要决定请相信自己。\n");
