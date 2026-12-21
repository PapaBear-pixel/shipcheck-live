import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  checks: defineTable({
    board: v.string(),
    title: v.string(),
    category: v.string(),
    severity: v.string(),
    owner: v.string(),
    status: v.string(),
    createdAt: v.number(),
  }).index("by_board", ["board"]),
  glitches: defineTable({
    board: v.string(),
    message: v.string(),
    createdAt: v.number(),
  }).index("by_board", ["board"]),
});
