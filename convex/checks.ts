import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

const CATEGORIES = ["Security", "QA", "Accessibility", "Performance", "Launch"];
const SEVERITIES = ["Blocker", "High", "Medium", "Low"];
const STATUSES = ["Open", "Checking", "Done"];

function clean(value: string, max: number) {
  return value.trim().slice(0, max);
}

export const list = query({
  args: { board: v.string() },
  handler: async (ctx, args) => {
    const board = clean(args.board, 40) || "demo";
    const rows = await ctx.db
      .query("checks")
      .withIndex("by_board", (q) => q.eq("board", board))
      .collect();
    return rows.sort((a, b) => b.createdAt - a.createdAt).slice(0, 200);
  },
});

export const add = mutation({
  args: {
    board: v.string(),
    title: v.string(),
    category: v.string(),
    severity: v.string(),
    owner: v.string(),
  },
  handler: async (ctx, args) => {
    const title = clean(args.title, 140);
    if (!title) throw new Error("Add a check title first.");
    return await ctx.db.insert("checks", {
      board: clean(args.board, 40) || "demo",
      title,
      category: CATEGORIES.includes(args.category) ? args.category : "QA",
      severity: SEVERITIES.includes(args.severity) ? args.severity : "Medium",
      owner: clean(args.owner, 40) || "Unassigned",
      status: "Open",
      createdAt: Date.now(),
    });
  },
});

export const setStatus = mutation({
  args: { id: v.id("checks"), status: v.string() },
  handler: async (ctx, args) => {
    if (!STATUSES.includes(args.status)) throw new Error("Unknown status.");
    await ctx.db.patch(args.id, { status: args.status });
  },
});

export const remove = mutation({
  args: { id: v.id("checks") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});

export const addStarter = mutation({
  args: { board: v.string() },
  handler: async (ctx, args) => {
    const board = clean(args.board, 40) || "demo";
    const starter: Array<[string, string, string]> = [
      ["No secrets or API keys in the public repo", "Security", "Blocker"],
      ["Sign-in, sign-out, and wrong-password flows tested", "QA", "High"],
      ["Forms reject empty and oversized input", "Security", "High"],
      ["Keyboard-only pass: every action reachable", "Accessibility", "Medium"],
      ["Mobile layout checked at 390px wide", "QA", "Medium"],
      ["Error monitoring receives a test event", "Launch", "High"],
      ["Empty, loading, and error states make sense", "QA", "Medium"],
      ["README explains setup in under five minutes", "Launch", "Low"],
    ];
    const now = Date.now();
    for (let i = 0; i < starter.length; i++) {
      await ctx.db.insert("checks", {
        board,
        title: starter[i][0],
        category: starter[i][1],
        severity: starter[i][2],
        owner: "Unassigned",
        status: "Open",
        createdAt: now + i,
      });
    }
    return starter.length;
  },
});

export const reportGlitch = mutation({
  args: { board: v.string(), message: v.string() },
  handler: async (ctx, args) => {
    const message = clean(args.message, 240);
    if (!message) throw new Error("Describe the glitch first.");
    return await ctx.db.insert("glitches", {
      board: clean(args.board, 40) || "demo",
      message,
      createdAt: Date.now(),
    });
  },
});

export const listGlitches = query({
  args: { board: v.string() },
  handler: async (ctx, args) => {
    const board = clean(args.board, 40) || "demo";
    const rows = await ctx.db
      .query("glitches")
      .withIndex("by_board", (q) => q.eq("board", board))
      .collect();
    return rows.sort((a, b) => b.createdAt - a.createdAt).slice(0, 20);
  },
});
