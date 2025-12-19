import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const create = mutation({
    args: {
        name: v.string(),
        sku: v.string(),
        category: v.string(),
        quantity: v.number(),
        unitPrice: v.number(),
        description: v.optional(v.string()),
    },
    handler: async (ctx, args) => {
        const inventoryId = await ctx.db.insert("inventory", {
            ...args,
            createdAt: Date.now(),
        });
        return inventoryId;
    },
});

export const list = query({
    args: {
        limit: v.optional(v.number()),
    },
    handler: async (ctx, args) => {
        const limit = args.limit ?? 50;
        const items = await ctx.db
            .query("inventory")
            .order("desc")
            .take(limit);
        return items;
    },
});

export const getByCategory = query({
    args: {
        category: v.string(),
    },
    handler: async (ctx, args) => {
        const items = await ctx.db
            .query("inventory")
            .withIndex("by_category", (q) => q.eq("category", args.category))
            .collect();
        return items;
    },
});
