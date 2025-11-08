import { query } from "./_generated/server";

// Simple test query to verify Convex connection
export const list = query({
  handler: async () => {
    return "Convex is connected! 🎉";
  },
});
