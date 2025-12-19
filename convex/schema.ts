import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

// The schema is entirely optional.
// You can delete this file (schema.ts) and the
// app will continue to work.
// The schema provides more precise TypeScript types.
export default defineSchema({
  numbers: defineTable({
    value: v.number(),
  }),
  inventory: defineTable({
    name: v.string(),
    sku: v.string(),
    category: v.string(),
    quantity: v.number(),
    unitPrice: v.number(),
    description: v.optional(v.string()),
    createdAt: v.number(),
  }).index("by_sku", ["sku"]).index("by_category", ["category"]),
});
